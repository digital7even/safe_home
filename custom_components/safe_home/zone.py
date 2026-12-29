"""Teilbereiche (z. B. Garage, Nebengebäude) – beliebig viele je Safe-Home-Instanz.

Ein Teilbereich kennt nur „Scharf“ und „Unscharf“, hat eigene Sensoren, eigene Ein- und
Ausgangsverzögerung und wird von Hand, zusammen mit der Wohnung, nach Zeitplan (Kernzeiten mit
Wochentagen) oder nach Anwesenheit eigener Personen geschaltet – beliebig kombinierbar. Ein Sensor darf zusätzlich zum Hauptbereich und zu weiteren Teilbereichen
gehören – er löst nur in den Bereichen aus, die gerade scharf sind. Alarme laufen über die gemeinsamen Ausgänge der Alarmanlage
(Sirene, Push, WhatsApp, Licht) und nennen immer den Namen des Teilbereichs.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timedelta
import logging
import re
from typing import TYPE_CHECKING, Any

from homeassistant.components.alarm_control_panel import AlarmControlPanelState
from homeassistant.const import STATE_HOME, STATE_OFF, STATE_ON, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Event, EventStateChangedData, callback
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
    async_track_time_change,
)
from homeassistant.util import dt as dt_util

if TYPE_CHECKING:
    from .controller import SafeHomeController

_LOGGER = logging.getLogger(__name__)

S = AlarmControlPanelState
INVALID = {None, STATE_UNAVAILABLE, STATE_UNKNOWN}
ZONE_ID_RE = re.compile(r"^z[1-9][0-9]{0,3}$")


def next_zone_id(used: set[str]) -> str:
    """Nächste freie ID (z1, z2, …)."""
    n = 1
    while f"z{n}" in used:
        n += 1
    return f"z{n}"

ZONE_DEFAULTS: dict[str, Any] = {
    "name": "",
    "sensors": [],
    "delayed_sensors": [],
    "exit_delay": 30,
    "entry_delay": 15,
    "follow_enabled": False,  # zusammen mit der Wohnung (Hauptbereich) scharf und unscharf
    "follow_modes": ["away", "night"],  # bei welchen Modi der Wohnung
    "schedule_enabled": False,
    "arm_time": "22:00:00",
    "disarm_time": "06:00:00",
    "days": [0, 1, 2, 3, 4, 5, 6],  # 0 = Montag
    "presence_enabled": False,
    "persons": [],
    "siren_mode": "shared",  # shared = Sirenen des Hauptbereichs, own = eigene Auswahl, off = keine Sirene
    "sirens": [],
}


def _parse(value: str, fallback: str):
    from .controller import _parse_time  # noqa: PLC0415 – Hilfsfunktion der Alarmanlage

    return _parse_time(value, fallback)


class SafeHomeZone:
    """Ein Teilbereich mit eigenem Zustand."""

    def __init__(self, ctrl: SafeHomeController, cfg: dict[str, Any]) -> None:
        self.ctrl = ctrl
        self.hass = ctrl.hass
        self.cfg = {**ZONE_DEFAULTS, **cfg}
        self.id: str = str(cfg["id"])
        self.name: str = str(self.cfg["name"] or self.id)
        self.state: AlarmControlPanelState = S.DISARMED
        self.delay_until: datetime | None = None
        self.delay_total: int = 0
        self.trigger_cause: str | None = None
        self.trigger_sensors: list[str] = []
        self.triggered_at: datetime | None = None
        self.bypassed: set[str] = set()
        self.armed_by_automation: bool = False
        self.armed_by: str | None = None  # manual | follow | schedule | presence – wer scharf geschaltet hat
        self._resume_state: dict[str, Any] | None = None  # Alarm bzw. Countdown nach einem Neustart fortsetzen
        self.last_changed_by: str | None = None
        self.silent_reason: str | None = None
        self._persons_home: dict[str, bool] = {}
        self._unsubs: list[Callable[[], None]] = []
        self._timer_delay: Callable[[], None] | None = None
        self._timer_alarm: Callable[[], None] | None = None
        self._timer_siren: Callable[[], None] | None = None
        self._timer_auto_arm: Callable[[], None] | None = None

    # ------------------------------------------------------------------ Eigenschaften
    @property
    def sensors(self) -> list[str]:
        return list(self.cfg["sensors"] or [])

    @property
    def delayed(self) -> list[str]:
        return [s for s in self.cfg["delayed_sensors"] or [] if s in self.sensors]

    @property
    def persons(self) -> list[str]:
        return list(self.cfg["persons"] or []) if self.cfg["presence_enabled"] else []

    @property
    def follow_modes(self) -> list[str]:
        """Modi der Wohnung, bei denen dieser Teilbereich mitgeht (leer = geht nicht mit)."""
        if not self.cfg.get("follow_enabled"):
            return []
        return [m for m in ("away", "night") if m in (self.cfg.get("follow_modes") or [])]

    @property
    def held_by_house(self) -> bool:
        """Die Wohnung steht gerade in einem Modus, bei dem dieser Teilbereich scharf sein soll."""
        return self.ctrl.active_mode in self.follow_modes

    @property
    def people_home(self) -> int:
        return sum(1 for v in self._persons_home.values() if v)

    def t(self, de: str, **kw) -> str:
        return self.ctrl.t(de, **kw)

    def _log(self, kind: str, message: str) -> None:
        self.ctrl._log(kind, f"{self.name}: {message}")  # noqa: SLF001

    def _update(self) -> None:
        self.ctrl._async_update()  # noqa: SLF001

    def open_sensors(self) -> list[str]:
        return [s for s in self.sensors if (st := self.hass.states.get(s)) is not None and st.state == STATE_ON]

    def attributes(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "name": self.name,
            "state": str(self.state),
            "delay_until": self.delay_until.isoformat() if self.delay_until else None,
            "delay_total": self.delay_total,
            "trigger_cause": self.trigger_cause,
            "triggered_sensors": list(self.trigger_sensors),
            "open_sensors": self.open_sensors(),
            "bypassed_sensors": sorted(self.bypassed),
            "sensors": self.sensors,
            "silent_alarm": bool(self.silent_reason) and self.state == S.TRIGGERED,
            "changed_by": self.last_changed_by,
            "schedule": (
                f"{str(self.cfg['arm_time'])[:5]}–{str(self.cfg['disarm_time'])[:5]}" if self.cfg["schedule_enabled"] else None
            ),
            "people_home": self.people_home if self.persons else None,
            "follow": self.follow_modes,
            "armed_by": self.armed_by,
        }

    def save_data(self) -> dict[str, Any]:
        state: Any = self.state
        drill = self.ctrl.drill
        if drill and drill.get("zone") == self.id:
            # Test-Alarm nie über einen Neustart retten – gespeichert wird der Zustand davor
            state = S.ARMED_AWAY if drill.get("prev") in (S.ARMED_AWAY, S.ARMING) else S.DISARMED
        return {
            "state": str(state),
            "armed_by_automation": self.armed_by_automation,
            "armed_by": self.armed_by,
            "delay_until": self.delay_until.isoformat() if self.delay_until else None,
            "delay_total": self.delay_total,
            "cause": self.trigger_cause,
            "sensors": list(self.trigger_sensors),
            "triggered_at": self.triggered_at.isoformat() if self.triggered_at else None,
            "silent_reason": self.silent_reason,
            "bypassed": sorted(self.bypassed),
            "persons_home": dict(self._persons_home),
        }

    # ------------------------------------------------------------------ Start / Stopp
    @callback
    def start(self, stored: dict[str, Any] | None) -> None:
        stored = stored or {}
        self._restore(stored)
        known = stored.get("persons_home") or {}
        for p in self.persons:
            st = self.hass.states.get(p)
            # Beim Start noch unbekannt: letzten Stand nehmen, sonst sähe „zuhause“ gleich wie eine Heimkehr aus
            self._persons_home[p] = bool(known.get(p)) if st is None or st.state in INVALID else st.state == STATE_HOME
        if self.sensors:
            self._unsubs.append(async_track_state_change_event(self.hass, self.sensors, self._handle_sensor))
        if self.persons:
            self._unsubs.append(async_track_state_change_event(self.hass, self.persons, self._handle_person))
        if self.cfg["schedule_enabled"]:
            arm = _parse(self.cfg["arm_time"], ZONE_DEFAULTS["arm_time"])
            off = _parse(self.cfg["disarm_time"], ZONE_DEFAULTS["disarm_time"])
            self._unsubs.append(
                async_track_time_change(self.hass, self._schedule_arm, hour=arm.hour, minute=arm.minute, second=arm.second)
            )
            self._unsubs.append(
                async_track_time_change(self.hass, self._schedule_disarm, hour=off.hour, minute=off.minute, second=off.second)
            )

    @callback
    def _restore(self, stored: dict[str, Any]) -> None:
        """Zustand vor dem Neustart übernehmen – laufende Countdowns und Alarme gehen weiter."""
        state = stored.get("state")
        if state not in (S.ARMED_AWAY, S.ARMING, S.PENDING, S.TRIGGERED):
            return
        self.armed_by_automation = bool(stored.get("armed_by_automation"))
        self.armed_by = stored.get("armed_by")
        self.bypassed = set(stored.get("bypassed") or []) & set(self.sensors)
        if state == S.ARMING:
            until = self.ctrl.parse_dt(stored.get("delay_until"))
            left = int((until - dt_util.utcnow()).total_seconds()) if until else 0
            if left > 0:
                self.state = S.ARMING
                self._start_delay(left, self._finish_arming)
                self.delay_total = max(left, int(stored.get("delay_total") or 0))
                self._log("info", self.t("Nach Neustart: Ausgangsverzögerung läuft weiter"))
                return
        if state in (S.PENDING, S.TRIGGERED):
            self.state = S.PENDING if state == S.PENDING else S.TRIGGERED
            self.trigger_cause = stored.get("cause")
            self.trigger_sensors = list(stored.get("sensors") or [])
            self.triggered_at = self.ctrl.parse_dt(stored.get("triggered_at"))
            self._resume_state = stored
            return
        self.state = S.ARMED_AWAY
        self._log("info", self.t("Nach Neustart wiederhergestellt: scharf"))

    @callback
    def resume(self) -> None:
        """Nach dem Start von Home Assistant: Alarm bzw. Eingangsverzögerung fortsetzen."""
        stored, self._resume_state = self._resume_state, None
        if stored is None:
            return
        if self.state == S.PENDING:
            entry = int(self.cfg["entry_delay"] or 0)
            self._log("info", self.t("Nach Neustart: Eingangsverzögerung beginnt von vorn"))
            if entry <= 0:
                self._entry_elapsed()
                return
            self._start_delay(entry, self._entry_elapsed)
            self._announce_entry()
            self._update()
            return
        if self.state != S.TRIGGERED:
            return
        elapsed = self.ctrl.seconds_since(self.triggered_at)
        self._log("info", self.t("Nach Neustart: Alarm läuft weiter"))
        self.silent_reason = stored.get("silent_reason")
        alarm = self.ctrl.alarm_duration()
        if 0 < alarm <= elapsed:
            self._alarm_elapsed()
            return
        if self.silent_reason is None and self.ctrl.siren_time_left(elapsed) and not self.ctrl.silenced:
            self.hass.async_create_task(self.ctrl._async_sirens(True, self.id))  # noqa: SLF001
        self._start_alarm_timers(elapsed)
        self._update()

    @callback
    def stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        self._cancel_delay()
        self._cancel_alarm_timers()
        self._cancel_auto_arm()

    # ------------------------------------------------------------------ Schalten
    async def async_follow_house(self, mode: str | None, previous: str | None, delay: int = 0, skip_delay: bool = False) -> None:
        """Die Wohnung wurde geschaltet (mode None = Zuhause) – „zusammen mit der Wohnung“ mitgehen."""
        modes = self.follow_modes
        if not modes:
            return
        source = self.t("zusammen mit der Wohnung")
        if mode in modes:
            if self.state == S.DISARMED:
                wait = max(int(self.cfg["exit_delay"] or 0), int(delay or 0))
                await self.async_arm(source, skip_delay=skip_delay, auto=True, by="follow", delay=wait)
            return
        if self.state == S.DISARMED:
            return
        if mode is not None and self.state in (S.TRIGGERED, S.PENDING):
            return  # Moduswechsel beendet keinen laufenden Alarm
        if self.armed_by == "follow" or (previous in modes and self.armed_by != "schedule"):
            await self.async_disarm(source)

    async def async_arm(
        self, source: str | None = None, skip_delay: bool = False, auto: bool = False, by: str = "manual", delay: int | None = None
    ) -> bool:
        source = source or self.t("Manuell")
        if self.state in (S.TRIGGERED, S.PENDING):
            return False
        if self.state in (S.ARMED_AWAY, S.ARMING):
            return True
        self._cancel_auto_arm()
        open_now = self.open_sensors()
        if open_now:
            names = ", ".join(self.ctrl.friendly(e) for e in open_now)
            if self.ctrl.opt("open_sensor_policy") == "block":
                self._log("warning", self.t("Scharfschalten blockiert – offen: {names}", names=names))
                vals = {"zone": self.name, "mode": self.name, "names": names, "source": source}
                await self.ctrl._async_notify(  # noqa: SLF001
                    self.ctrl.tpl("push_blocked_title", self.t("⚠️ {zone}: Scharfschalten blockiert", zone=self.name), **vals),
                    self.ctrl.tpl("push_blocked", self.t("Offen: {names} ({source})", names=names, source=source), **vals),
                    event="warning",
                )
                self._update()
                return False
            self.bypassed = set(open_now)
            self._log("bypass", self.t("Überbrückt (offen): {names}", names=names))
        else:
            self.bypassed = set()
        self.armed_by_automation = auto
        self.armed_by = by
        self.last_changed_by = source
        delay = 0 if skip_delay else int((self.cfg["exit_delay"] if delay is None else delay) or 0)
        if delay > 0:
            self.state = S.ARMING
            self._start_delay(delay, self._finish_arming)
            self._log("arming", self.t("wird in {delay} s scharf ({source})", delay=delay, source=source))
            self._update()
        else:
            self._set_armed(source)
        return True

    @callback
    def _finish_arming(self, _now: datetime | None = None) -> None:
        self._timer_delay = None
        self._set_armed(self.last_changed_by or self.t("Manuell"))

    @callback
    def _set_armed(self, source: str) -> None:
        self.state = S.ARMED_AWAY
        self.delay_until = None
        self.delay_total = 0
        self._log("armed", self.t("scharf ({source})", source=source))
        self._update()

    async def async_skip_exit_delay(self, source: str | None = None) -> bool:
        if self.state != S.ARMING:
            return False
        self._cancel_delay()
        self._log("info", self.t("Ausgangsverzögerung übersprungen ({source})", source=source or self.t("Manuell")))
        self._set_armed(source or self.t("Manuell"))
        return True

    async def async_disarm(self, source: str | None = None) -> None:
        source = source or self.t("Manuell")
        previous = self.state
        self._cancel_delay()
        self._cancel_alarm_timers()
        self._cancel_auto_arm()
        self.state = S.DISARMED
        self.trigger_cause = None
        self.trigger_sensors = []
        self.silent_reason = None
        self.bypassed = set()
        self.armed_by_automation = False
        self.armed_by = None
        self._resume_state = None
        self.last_changed_by = source
        await self.ctrl.async_zone_alarm_end(self, source, was_alarm=previous in (S.TRIGGERED, S.PENDING))
        if previous != S.DISARMED:
            self._log("disarmed", self.t("unscharf ({source})", source=source))
        self._update()

    async def async_trigger(self, cause: str) -> None:
        if self.state == S.TRIGGERED:
            return
        self._cancel_delay()
        self.state = S.TRIGGERED
        self.trigger_cause = cause
        self.triggered_at = dt_util.utcnow()
        self._log("triggered", self.t("ALARM: {cause}", cause=cause))
        self._update()
        await self.ctrl.async_zone_alarm(self, cause)
        self._start_alarm_timers()

    # ------------------------------------------------------------------ Alarmdauer / Sirene
    @callback
    def _start_alarm_timers(self, elapsed: int = 0) -> None:
        self._cancel_alarm_timers()
        alarm = self.ctrl.alarm_duration()
        siren = self.ctrl.siren_duration()
        if alarm > 0:
            self._timer_alarm = async_call_later(self.hass, max(1, alarm - elapsed), self._alarm_elapsed)
        if siren > elapsed and (alarm == 0 or siren < alarm):
            self._timer_siren = async_call_later(self.hass, siren - elapsed, self._siren_elapsed)

    @callback
    def _siren_elapsed(self, _now: datetime | None = None) -> None:
        self._timer_siren = None
        if self.state == S.TRIGGERED:
            self._log("info", self.t("Akustischer Alarm beendet – Alarm bleibt still bestehen"))
            self.hass.async_create_task(self.ctrl._async_sirens(False, self.id))  # noqa: SLF001
            self._update()

    @callback
    def _alarm_elapsed(self, _now: datetime | None = None) -> None:
        self._timer_alarm = None
        self._cancel_alarm_timers()
        if self.state != S.TRIGGERED:
            return
        if self.ctrl.drill and self.ctrl.drill.get("zone") == self.id:
            self.hass.async_create_task(self.ctrl.async_drill_reset())
            return
        self.hass.async_create_task(self.ctrl._async_sirens(False, self.id))  # noqa: SLF001
        if self.ctrl.opt("rearm_after_trigger"):
            self.bypassed |= set(self.open_sensors())
            self.state = S.ARMED_AWAY
            self.trigger_cause = None
            self._log("armed", self.t("Alarmzeit abgelaufen – wieder scharf"))
            self.ctrl.reports.end(self.id, self.t("Alarmzeit abgelaufen – wieder scharf"))
        else:
            self._log("info", self.t("Alarmzeit abgelaufen – Sirene aus, Alarm bleibt bestehen"))
        self._update()

    @callback
    def _cancel_alarm_timers(self) -> None:
        for name in ("_timer_alarm", "_timer_siren"):
            unsub = getattr(self, name)
            if unsub:
                unsub()
                setattr(self, name, None)

    # ------------------------------------------------------------------ Verzögerung
    @callback
    def _start_delay(self, seconds: int, action: Callable[[datetime], None]) -> None:
        self._cancel_delay()
        self.delay_total = seconds
        self.delay_until = dt_util.utcnow() + timedelta(seconds=seconds)
        self._timer_delay = async_call_later(self.hass, seconds, action)

    @callback
    def _cancel_delay(self) -> None:
        if self._timer_delay:
            self._timer_delay()
            self._timer_delay = None
        self.delay_until = None
        self.delay_total = 0

    @callback
    def _cancel_auto_arm(self) -> None:
        if self._timer_auto_arm:
            self._timer_auto_arm()
            self._timer_auto_arm = None

    # ------------------------------------------------------------------ Sensoren
    @callback
    def _handle_sensor(self, event: Event[EventStateChangedData]) -> None:
        entity_id = event.data["entity_id"]
        old = event.data.get("old_state")
        new = event.data.get("new_state")
        old_state = old.state if old else None
        new_state = new.state if new else None
        if new_state == STATE_UNAVAILABLE and old_state not in INVALID and self.state == S.ARMED_AWAY:
            name = self.ctrl.friendly(entity_id)
            self._log("warning", self.t("Sensor nicht erreichbar: {name}", name=name))
            if self.ctrl.channels("tamper") and self.ctrl.tamper_once(entity_id):
                self.hass.async_create_task(
                    self.ctrl._async_notify(  # noqa: SLF001
                        self.ctrl.tpl("push_tamper_title", self.t("📡 {zone}: Sensor nicht erreichbar", zone=self.name), sensor=name, zone=self.name),
                        self.ctrl.tpl(
                            "push_tamper",
                            self.t("{name} meldet sich nicht mehr, während {zone} scharf ist.", name=name, zone=self.name),
                            sensor=name,
                            zone=self.name,
                        ),
                        event="tamper",
                    )
                )
            self._update()
            return
        if new_state == STATE_OFF and entity_id in self.bypassed:
            self.bypassed.discard(entity_id)
            self._update()
            return
        if not (old_state == STATE_OFF and new_state == STATE_ON) or entity_id in self.bypassed:
            self._update()
            return
        if self.state == S.TRIGGERED:
            if entity_id not in self.trigger_sensors:
                self.trigger_sensors = [*self.trigger_sensors, entity_id]
            self.ctrl.reports.sensor(entity_id)
            self._update()
            return
        if self.state == S.PENDING and entity_id not in self.delayed:
            # Melder ohne Verzögerung während der Eingangsverzögerung -> sofort Alarm
            self._log("info", self.t("{name} während der Eingangsverzögerung – sofortiger Alarm", name=self.ctrl.friendly(entity_id)))
            self.trigger_sensors = [entity_id, *(e for e in self.trigger_sensors if e != entity_id)]
            self.hass.async_create_task(self.async_trigger(self.ctrl.sensor_cause(entity_id)))
            return
        if self.state != S.ARMED_AWAY:
            return
        name = self.ctrl.friendly(entity_id)
        self.trigger_sensors = [entity_id]
        cause = self.ctrl.sensor_cause(entity_id)
        entry = int(self.cfg["entry_delay"] or 0)
        if entity_id in self.delayed and entry > 0:
            self.state = S.PENDING
            self.trigger_cause = cause
            self._start_delay(entry, self._entry_elapsed)
            self._log("pending", self.t("Eingangsverzögerung {delay} s: {name}", delay=entry, name=name))
            self._update()
            self._announce_entry()
            return
        self.hass.async_create_task(self.async_trigger(cause))

    @callback
    def _announce_entry(self) -> None:
        self.ctrl.start_entry_announcements(
            f"zone_{self.id}",
            lambda: self.state == S.PENDING,
            lambda: self.delay_until,
            lambda n, first: self.ctrl.tpl(
                "tts_zone_entry_first", self.t("{zone}: Bitte innerhalb von {delay} Sekunden ausschalten.", zone=self.name, delay=n), zone=self.name, delay=n
            )
            if first
            else self.ctrl.tpl("tts_zone_entry_repeat", self.t("{zone}: Bitte ausschalten – noch {n} Sekunden.", zone=self.name, n=n), zone=self.name, n=n),
        )

    @callback
    def _entry_elapsed(self, _now: datetime | None = None) -> None:
        self._timer_delay = None
        if self.state == S.PENDING:
            self.hass.async_create_task(self.async_trigger(self.trigger_cause or self.t("Eingangsverzögerung abgelaufen")))

    # ------------------------------------------------------------------ Anwesenheit
    @callback
    def _handle_person(self, event: Event[EventStateChangedData]) -> None:
        new = event.data.get("new_state")
        if new is None or new.state in INVALID:
            return
        before = self.people_home
        self._persons_home[event.data["entity_id"]] = new.state == STATE_HOME
        after = self.people_home
        name = self.ctrl.friendly(event.data["entity_id"])
        if after == 0 and before > 0 and self.state == S.DISARMED:
            delay = int(self.ctrl.opt("auto_arm_delay") or 0)
            self._cancel_auto_arm()
            self._log("info", self.t("Alle haben die Wohnung verlassen (zuletzt {name})", name=name))
            if delay > 0:
                self._timer_auto_arm = async_call_later(self.hass, delay, self._auto_arm_elapsed)
            else:
                self.hass.async_create_task(self.async_arm(self.t("Automatik: Alle unterwegs"), skip_delay=True, auto=True, by="presence"))
        elif after > before:
            self._cancel_auto_arm()
            if self.state in (S.ARMED_AWAY, S.ARMING, S.PENDING, S.TRIGGERED):
                self.hass.async_create_task(self.async_disarm(self.t("Automatik: {name} ist zuhause", name=name)))
        self._update()

    @callback
    def _auto_arm_elapsed(self, _now: datetime | None = None) -> None:
        self._timer_auto_arm = None
        if self.people_home == 0 and self.state == S.DISARMED:
            self.hass.async_create_task(self.async_arm(self.t("Automatik: Alle unterwegs"), skip_delay=True, auto=True, by="presence"))

    # ------------------------------------------------------------------ Zeitplan (Kernzeiten)
    @callback
    def _schedule_arm(self, now: datetime) -> None:
        day = dt_util.as_local(now or dt_util.utcnow()).weekday()
        if day not in (self.cfg["days"] or []) or self.state != S.DISARMED:
            return
        if self.persons and self.people_home > 0:
            self._log("info", self.t("Zeitplan: jemand ist da – bleibt unscharf"))
            self._update()
            return
        self.hass.async_create_task(self.async_arm(self.t("Zeitplan"), auto=True, by="schedule"))

    @callback
    def _schedule_disarm(self, _now: datetime) -> None:
        if self.state in (S.ARMED_AWAY, S.ARMING):
            if self.held_by_house:
                self.armed_by = "follow"
                self._log("info", self.t("Zeitplan zu Ende – bleibt scharf, solange die Wohnung scharf ist"))
                self._update()
                return
            self.hass.async_create_task(self.async_disarm(self.t("Zeitplan")))
