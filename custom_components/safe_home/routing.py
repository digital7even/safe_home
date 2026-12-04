"""Benachrichtigungen als Tabelle: Ereignisse × Kanäle.

Jedes Ereignis (Zeile) geht an die angehakten Kanäle (Spalten). Kanäle sind die einzelnen
Smartphones (Name des Benachrichtigungsdienstes, z. B. ``mobile_app_pixel``), ``whatsapp`` und
``speech`` (Ansage über Lautsprecher bzw. Alexa).

Gespeichert wird die Tabelle in der Option ``notify_matrix`` ({Ereignis: [Kanäle]}). Fehlt sie
(ältere Installationen), wird sie aus den bisherigen Einzel-Schaltern abgeleitet – das Verhalten
bleibt also nach dem Update gleich. Beim Speichern werden die alten Schalter aus der Tabelle
nachgeführt, damit beides zusammenpasst.
"""

from __future__ import annotations

from typing import Any

from .const import DEFAULTS

CONF_NOTIFY_MATRIX = "notify_matrix"

WHATSAPP = "whatsapp"
SPEECH = "speech"
PUSH = "push"  # Platzhalter für „alle Smartphones“ in EVENTS

# Ereignis -> mögliche Kanalarten
EVENTS: dict[str, tuple[str, ...]] = {
    "alarm": (PUSH, WHATSAPP, SPEECH),
    "entry": (SPEECH,),
    "state": (PUSH, WHATSAPP),
    "all_clear": (PUSH, WHATSAPP),
    "warning": (PUSH, WHATSAPP),
    "tamper": (PUSH, WHATSAPP),
    "pin": (PUSH, WHATSAPP),
    "battery": (PUSH, WHATSAPP),
    "household": (PUSH, WHATSAPP, SPEECH),
    "household_ok": (PUSH, WHATSAPP),
}


def _o(opts: dict[str, Any], key: str) -> Any:
    value = opts.get(key, DEFAULTS.get(key))
    return DEFAULTS.get(key) if value is None else value


def phones(opts: dict[str, Any]) -> list[str]:
    return [str(s).removeprefix("notify.") for s in (_o(opts, "notify_services") or []) if str(s).strip()]


def tts_on(opts: dict[str, Any]) -> bool:
    if "tts_enabled" in opts:
        return bool(opts["tts_enabled"])
    return bool(opts.get("tts_entity")) and bool(opts.get("media_players"))


def legacy_matrix(opts: dict[str, Any]) -> dict[str, list[str]]:
    """Tabelle aus den bisherigen Schaltern (für Installationen vor 1.27.0)."""
    ph = phones(opts)
    wa_other = [WHATSAPP] if _o(opts, "whatsapp_other_messages") else []
    speech = [SPEECH]
    hh_resolved = bool(_o(opts, "household_resolved"))
    hh = {
        "push": ph if _o(opts, "household_notify") else [],
        "wa": [WHATSAPP] if _o(opts, "whatsapp_household") else [],
    }
    return {
        "alarm": [*ph, WHATSAPP, *speech],
        "entry": speech if _o(opts, "tts_entry_warning") else [],
        "state": [*(ph if _o(opts, "notify_state_changes") else []), *wa_other],
        "all_clear": [*ph, *([WHATSAPP] if _o(opts, "whatsapp_all_clear") else [])],
        "warning": [*ph, *wa_other],
        "tamper": [*(ph if _o(opts, "tamper_notify") else []), *wa_other],
        "pin": [*(ph if _o(opts, "notify_wrong_code") else []), *wa_other],
        "battery": [*(ph if _o(opts, "battery_notify") else []), *wa_other],
        "household": [*hh["push"], *hh["wa"], *(speech if _o(opts, "tts_household") else [])],
        "household_ok": [*hh["push"], *hh["wa"]] if hh_resolved else [],
    }


def matrix(opts: dict[str, Any]) -> dict[str, list[str]]:
    """Gespeicherte Tabelle – oder die aus den alten Schaltern abgeleitete."""
    stored = opts.get(CONF_NOTIFY_MATRIX)
    base = legacy_matrix(opts)
    if not isinstance(stored, dict):
        return base
    return {ev: list(stored[ev]) if isinstance(stored.get(ev), list) else base[ev] for ev in EVENTS}


def channels(opts: dict[str, Any], event: str) -> set[str]:
    """Wirksame Kanäle eines Ereignisses (nur eingerichtete Smartphones, WhatsApp und Ansage nur, wenn an)."""
    allowed = EVENTS.get(event, ())
    chosen = set(matrix(opts).get(event, []))
    out: set[str] = set()
    if PUSH in allowed:
        out |= chosen & set(phones(opts))
    if WHATSAPP in allowed and WHATSAPP in chosen and _o(opts, "whatsapp_enabled"):
        out.add(WHATSAPP)
    if SPEECH in allowed and SPEECH in chosen and tts_on(opts):
        out.add(SPEECH)
    return out


def clean_matrix(value: Any, opts: dict[str, Any]) -> dict[str, list[str]] | None:
    """Eingabe der Einstellungsseite prüfen. None = keine Tabelle gespeichert (alte Schalter gelten)."""
    if not isinstance(value, dict):
        return None
    ph = set(phones(opts))
    out: dict[str, list[str]] = {}
    base = legacy_matrix(opts)
    for ev, kinds in EVENTS.items():
        raw = value.get(ev)
        if not isinstance(raw, list):
            out[ev] = base[ev]
            continue
        keep: list[str] = []
        for ch in raw:
            ch = str(ch).removeprefix("notify.")
            ok = (ch == WHATSAPP and WHATSAPP in kinds) or (ch == SPEECH and SPEECH in kinds) or (PUSH in kinds and ch in ph)
            if ok and ch not in keep:
                keep.append(ch)
        out[ev] = keep
    return out


def sync_flags(opts: dict[str, Any]) -> None:
    """Alte Einzel-Schalter aus der Tabelle nachführen (für alles, was sie noch liest)."""
    m = opts.get(CONF_NOTIFY_MATRIX)
    if not isinstance(m, dict):
        return
    ph = set(phones(opts))

    def has_push(ev: str) -> bool:
        return bool(set(m.get(ev) or []) & ph)

    def has(ev: str, ch: str) -> bool:
        return ch in (m.get(ev) or [])

    opts["notify_state_changes"] = has_push("state")
    opts["tamper_notify"] = has_push("tamper") or has("tamper", WHATSAPP)
    opts["notify_wrong_code"] = has_push("pin") or has("pin", WHATSAPP)
    opts["battery_notify"] = has_push("battery") or has("battery", WHATSAPP)
    opts["whatsapp_all_clear"] = has("all_clear", WHATSAPP)
    opts["whatsapp_other_messages"] = any(has(ev, WHATSAPP) for ev in ("state", "warning", "tamper", "pin", "battery"))
    opts["household_notify"] = has_push("household")
    opts["whatsapp_household"] = has("household", WHATSAPP)
    opts["household_resolved"] = bool(m.get("household_ok"))
    opts["tts_household"] = has("household", SPEECH)
    opts["tts_entry_warning"] = has("entry", SPEECH)
