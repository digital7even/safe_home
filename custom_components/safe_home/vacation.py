"""Urlaubsmodus: Anwesenheit vortäuschen, solange die Alarmanlage scharf ist.

Ist der Schalter „Urlaubsmodus“ an und die Anlage auf Unterwegs oder Nacht, schaltet Safe Home
ausgewählte Lichter im eingestellten Zeitfenster zufällig an und aus (jeweils 10–45 Minuten) und
fährt auf Wunsch Rollläden zu festen Zeiten hoch und runter. Am Ende des Zeitfensters und beim
Entschärfen gehen nur die Lichter aus, die Safe Home selbst eingeschaltet hat.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timedelta
import logging
import random
from typing import TYPE_CHECKING, Any

from homeassistant.const import ATTR_ENTITY_ID, STATE_OFF
from homeassistant.helpers.event import async_track_time_change, async_track_time_interval
from homeassistant.util import dt as dt_util

from .const import (
    CONF_VAC_COVER_CLOSE,
    CONF_VAC_COVER_OPEN,
    CONF_VAC_COVERS,
    CONF_VAC_END,
    CONF_VAC_LIGHTS,
    CONF_VAC_START,
    DEFAULTS,
)

if TYPE_CHECKING:
    from .controller import SafeHomeController

_LOGGER = logging.getLogger(__name__)


class Vacation:
    """Anwesenheitssimulation einer Safe-Home-Instanz."""

    def __init__(self, ctrl: SafeHomeController) -> None:
        self.ctrl = ctrl
        self.hass = ctrl.hass
        self.enabled: bool = False
        self._on_by_us: set[str] = set()
        self._next: dict[str, datetime] = {}
        self._unsubs: list[Callable[[], None]] = []

    # ------------------------------------------------------------------ Einstellungen
    @property
    def lights(self) -> list[str]:
        return list(self.ctrl.opt(CONF_VAC_LIGHTS) or [])

    @property
    def covers(self) -> list[str]:
        return list(self.ctrl.opt(CONF_VAC_COVERS) or [])

    def _t(self, key: str):
        from .controller import _parse_time  # noqa: PLC0415

        return _parse_time(self.ctrl.opt(key), DEFAULTS[key])

    @property
    def active(self) -> bool:
        """Simulation läuft gerade (Schalter an und Anlage scharf)."""
        return self.enabled and self.ctrl.state_mode_armed()

    def in_window(self, now: datetime | None = None) -> bool:
        start, end = self._t(CONF_VAC_START), self._t(CONF_VAC_END)
        t = dt_util.as_local(now or dt_util.utcnow()).time()
        if start == end:
            return False
        return start <= t < end if start < end else (t >= start or t < end)

    def attributes(self) -> dict[str, Any]:
        return {
            "enabled": self.enabled,
            "active": self.active,
            "lights": self.lights,
            "covers": self.covers,
            "window": f"{self._t(CONF_VAC_START).strftime('%H:%M')}–{self._t(CONF_VAC_END).strftime('%H:%M')}",
            "lights_on": sorted(self._on_by_us),
        }

    # ------------------------------------------------------------------ Start / Stopp
    def start(self, enabled: bool) -> None:
        self.enabled = enabled
        self._unsubs.append(async_track_time_interval(self.hass, self._tick, timedelta(minutes=1)))
        if self.covers:
            for key, action in ((CONF_VAC_COVER_OPEN, "open_cover"), (CONF_VAC_COVER_CLOSE, "close_cover")):
                t = self._t(key)
                self._unsubs.append(
                    async_track_time_change(
                        self.hass, lambda _now, a=action: self._covers(a), hour=t.hour, minute=t.minute, second=0
                    )
                )

    def stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()

    def set_enabled(self, enabled: bool) -> None:
        if enabled == self.enabled:
            return
        self.enabled = enabled
        self.ctrl._log("info", self.ctrl.t("Urlaubsmodus an") if enabled else self.ctrl.t("Urlaubsmodus aus"))  # noqa: SLF001
        if not enabled:
            self.lights_off()
        else:
            self._tick(dt_util.utcnow())
        self.ctrl._async_update()  # noqa: SLF001

    # ------------------------------------------------------------------ Licht
    def _tick(self, now: datetime) -> None:
        if not self.active or not self.lights:
            if self._on_by_us:
                self.lights_off()
            return
        if not self.in_window(now):
            if self._on_by_us:
                self.lights_off()
            self._next.clear()
            return
        alarm = set(self.ctrl.opt("alarm_lights") or []) if self.ctrl.alarm_active() else set()
        for light in self.lights:
            if light in alarm:
                continue  # leuchtet gerade für den Alarm
            due = self._next.get(light)
            if due is None:
                # Zu Beginn verteilt einschalten, nicht alle auf einmal
                self._next[light] = now + timedelta(minutes=random.randint(0, 30))
                continue
            if now < due:
                continue
            st = self.hass.states.get(light)
            if light in self._on_by_us:
                self._switch(light, False)
            elif st is None or st.state == STATE_OFF:
                self._switch(light, True)
            self._next[light] = now + timedelta(minutes=random.randint(10, 45))

    def _switch(self, light: str, on: bool) -> None:
        domain = light.split(".", 1)[0]
        domain = domain if domain in ("light", "switch") else "homeassistant"
        if on:
            self._on_by_us.add(light)
        else:
            self._on_by_us.discard(light)
        self.hass.async_create_task(
            self.hass.services.async_call(domain, "turn_on" if on else "turn_off", {ATTR_ENTITY_ID: light}, blocking=False)
        )

    def release(self, light: str) -> bool:
        """Licht an den Alarm abgeben. True = der Urlaubsmodus hatte es eingeschaltet."""
        ours = light in self._on_by_us
        self._on_by_us.discard(light)
        return ours

    def lights_off(self) -> None:
        """Nur die Lichter aus, die der Urlaubsmodus selbst eingeschaltet hat."""
        for light in list(self._on_by_us):
            self._switch(light, False)
        self._next.clear()

    # ------------------------------------------------------------------ Rollläden
    def _covers(self, action: str) -> None:
        if not self.active or not self.covers:
            return
        self.ctrl._log("info", self.ctrl.t("Urlaubsmodus: Rollläden hoch") if action == "open_cover" else self.ctrl.t("Urlaubsmodus: Rollläden runter"))  # noqa: SLF001
        self.hass.async_create_task(
            self.hass.services.async_call("cover", action, {ATTR_ENTITY_ID: self.covers}, blocking=False)
        )
        self.ctrl._async_update()  # noqa: SLF001

    def next_event(self, now: datetime) -> tuple[datetime, str] | None:
        """Nächster Schritt des Urlaubsmodus für „Was passiert als Nächstes?“."""
        if not self.active:
            return None
        local = dt_util.as_local(now)
        out: list[tuple[datetime, str]] = []
        if self.lights:
            key = CONF_VAC_END if self.in_window(now) else CONF_VAC_START
            t = self._t(key)
            at = local.replace(hour=t.hour, minute=t.minute, second=0, microsecond=0)
            if at <= local:
                at += timedelta(days=1)
            out.append((at, self.ctrl.t("Urlaubsmodus: Licht-Simulation endet") if key == CONF_VAC_END else self.ctrl.t("Urlaubsmodus: Licht-Simulation beginnt")))
        if self.covers:
            for key, text in ((CONF_VAC_COVER_OPEN, self.ctrl.t("Urlaubsmodus: Rollläden hoch")), (CONF_VAC_COVER_CLOSE, self.ctrl.t("Urlaubsmodus: Rollläden runter"))):
                t = self._t(key)
                at = local.replace(hour=t.hour, minute=t.minute, second=0, microsecond=0)
                if at <= local:
                    at += timedelta(days=1)
                out.append((at, text))
        return min(out, key=lambda x: x[0]) if out else None
