"""„Was passiert als Nächstes?“ – der nächste geplante Schritt der Alarmanlage in einem Satz.

Beispiele: „22:30 → Nacht (Zeitplan)“, „Alle weg → in 2 Min. Unterwegs“, „Mo 07:30 → Unterwegs (Wochenplan)“.
Berücksichtigt laufende Verzögerungen, Alarmdauer, Anwesenheits-Automatik, Nachtzeit, Wochenplan,
Zeitpläne der Teilbereiche und den Urlaubsmodus. Liefert den frühesten Schritt.
"""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.components.alarm_control_panel import AlarmControlPanelState as S
from homeassistant.util import dt as dt_util

from .i18n import is_german
from .const import CONF_NIGHT_END, CONF_NIGHT_ONLY_HOME, CONF_NIGHT_START, DEFAULTS, MODE_AWAY, MODE_NIGHT  # noqa: F401

if TYPE_CHECKING:
    from .controller import SafeHomeController

_DAYS_DE = ("Mo", "Di", "Mi", "Do", "Fr", "Sa", "So")
_DAYS_EN = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")


def _at(local: datetime, t) -> datetime:
    at = local.replace(hour=t.hour, minute=t.minute, second=t.second, microsecond=0)
    return at if at > local else at + timedelta(days=1)


def _clock(c: SafeHomeController, at: datetime, now: datetime) -> str:
    """„22:30“ heute/morgen, sonst mit Wochentag."""
    local = dt_util.as_local(at)
    hm = local.strftime("%H:%M")
    if local - dt_util.as_local(now) > timedelta(hours=20):
        days = _DAYS_DE if is_german(c.hass) else _DAYS_EN
        return f"{days[local.weekday()]} {hm}"
    return hm


def next_event(c: SafeHomeController) -> dict[str, Any] | None:
    """{"at": ISO-Zeit oder None, "text": Satz, "kind": Art} – oder None, wenn nichts geplant ist."""
    from .controller import _parse_time  # noqa: PLC0415

    now = dt_util.utcnow()
    local = dt_util.as_local(now)
    cands: list[tuple[datetime, str, str]] = []

    def add(at: datetime | None, text: str, kind: str) -> None:
        if at is not None:
            cands.append((at, text, kind))

    # 1) Laufende Verzögerungen und Alarm – immer zuerst
    if c.state == S.ARMING and c.delay_until:
        return {"at": c.delay_until.isoformat(), "kind": "arming",
                "text": c.t("{time} → {mode}", time=_clock(c, c.delay_until, now), mode=c.ml(c.arming_target))}
    if c.state == S.PENDING and c.delay_until:
        return {"at": c.delay_until.isoformat(), "kind": "pending",
                "text": c.t("{time} → Alarm, wenn nicht entschärft", time=_clock(c, c.delay_until, now))}
    if c.state == S.TRIGGERED:
        end = c.alarm_ends_at()
        if c.siren_active and c.siren_ends_at():
            return {"at": c.siren_ends_at().isoformat(), "kind": "siren",
                    "text": c.t("{time} → Sirene aus, Alarm läuft still weiter", time=_clock(c, c.siren_ends_at(), now))}
        if end:
            return {"at": end.isoformat(), "kind": "alarm_end",
                    "text": c.t("{time} → Alarm endet", time=_clock(c, end, now))
                    + (" · " + c.t("danach wieder {mode}", mode=c.ml(c.armed_mode)) if c.opt("rearm_after_trigger") and c.armed_mode else "")}
        return {"at": None, "kind": "alarm", "text": c.t("Alarm läuft bis zum Entschärfen")}

    # 2) Anwesenheits-Automatik: alle weg -> gleich Unterwegs
    if c.auto_arm_pending and c.auto_arm_at:
        add(c.auto_arm_at, c.t("Alle weg → {time} Unterwegs", time=_clock(c, c.auto_arm_at, now)), "auto_arm")
    if c.night_rearm_at:
        add(c.night_rearm_at, c.t("{time} → wieder Nacht", time=_clock(c, c.night_rearm_at, now)), "night_rearm")

    # 3) Nachtzeit nach Zeitplan
    if c.night_active:
        start = _parse_time(c.opt(CONF_NIGHT_START), DEFAULTS[CONF_NIGHT_START])
        end = _parse_time(c.opt(CONF_NIGHT_END), DEFAULTS[CONF_NIGHT_END])
        nobody = bool(c.persons) and c.people_home == 0
        if c.state == S.DISARMED:
            target = MODE_AWAY if nobody and c.opt(CONF_NIGHT_ONLY_HOME) else MODE_NIGHT
            if target == MODE_NIGHT or (c.auto_mode and c.opt("auto_arm")):
                add(_at(local, start), c.t("{time} → {mode} (Zeitplan)", time=_clock(c, _at(local, start), now), mode=c.ml(target)), "night_start")
        elif c.state == S.ARMED_NIGHT:
            add(_at(local, end), c.t("{time} → Zuhause (Zeitplan)", time=_clock(c, _at(local, end), now)), "night_end")
        elif c.state == S.ARMED_AWAY and c.armed_by_automation and not nobody:
            add(_at(local, start), c.t("{time} → Nacht (Zeitplan)", time=_clock(c, _at(local, start), now)), "night_start")

    # 4) Wochenplan (Kernzeiten)
    if c.week_active():
        starts, ends = c._week  # noqa: SLF001
        minute = local.weekday() * 1440 + local.hour * 60 + local.minute
        week = 7 * 1440
        best: tuple[int, str, str] | None = None
        for m, mode in starts.items():
            d = (m - minute) % week or week
            if best is None or d < best[0]:
                best = (d, "start", mode)
        if c.armed_by_week:
            for m in ends:
                d = (m - minute) % week or week
                if best is None or d < best[0]:
                    best = (d, "end", "")
        if best:
            at = (local.replace(second=0, microsecond=0) + timedelta(minutes=best[0]))
            label = c.t("{time} → {mode} (Wochenplan)", time=_clock(c, at, now), mode=c.ml(best[2])) if best[1] == "start" else c.t("{time} → Zuhause (Wochenplan)", time=_clock(c, at, now))
            add(at, label, "week")

    # 5) Teilbereiche mit Zeitplan
    for z in c.zones.values():
        if not z.cfg.get("schedule_enabled"):
            continue
        days = z.cfg.get("days") or []
        if z.state == S.DISARMED:
            t = _parse_time(z.cfg.get("arm_time"), "22:00:00")
            at = _at(local, t)
            for _ in range(8):
                if at.weekday() in days:
                    break
                at += timedelta(days=1)
            else:
                continue
            add(at, c.t("{zone}: {time} → scharf", zone=z.name, time=_clock(c, at, now)), "zone")
        elif z.state == S.ARMED_AWAY and not z.held_by_house:
            t = _parse_time(z.cfg.get("disarm_time"), "06:00:00")
            add(_at(local, t), c.t("{zone}: {time} → unscharf", zone=z.name, time=_clock(c, _at(local, t), now)), "zone")

    # 6) Urlaubsmodus
    vac = c.vacation.next_event(now) if getattr(c, "vacation", None) else None
    if vac:
        add(vac[0], f"{_clock(c, vac[0], now)} → {vac[1]}", "vacation")

    if not cands:
        return None
    at, text, kind = min(cands, key=lambda x: x[0])
    return {"at": at.isoformat(), "text": text, "kind": kind}

