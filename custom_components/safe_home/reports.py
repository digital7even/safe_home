"""Alarmberichte: Was ist bei einem Alarm in welcher Reihenfolge passiert?

Für jeden Alarm (Hauptbereich und/oder Teilbereiche) entsteht ein Bericht mit Zeitstempeln:
welcher Sensor zuerst und welche danach, Sirene an/stumm/aus, Benachrichtigungen, Ansagen,
wer entschärft hat und – falls eine Kamera eingestellt ist – ein Kamerabild vom Moment des Alarms.

Die letzten zehn Berichte werden mit dem Zustand gespeichert und überstehen einen Neustart.
Kamerabilder liegen in ``config/safe_home_reports`` und werden über eine Adresse mit zufälligem,
nicht erratbarem Namen ausgeliefert (wie die Kamera-Vorschau von Home Assistant).
"""

from __future__ import annotations

from collections import deque
from datetime import timedelta
import logging
from pathlib import Path
import secrets
from typing import TYPE_CHECKING, Any

from homeassistant.util import dt as dt_util

from .const import MAX_REPORTS

if TYPE_CHECKING:
    from .controller import SafeHomeController

_LOGGER = logging.getLogger(__name__)

IMAGE_DIR = "safe_home_reports"
IMAGE_URL = "/api/safe_home/report_image"
MAX_STEPS = 60
JOIN_WINDOW = timedelta(minutes=30)  # weiterer Bereich, solange der Alarm läuft = derselbe Bericht


class ReportBook:
    """Laufender Bericht und die letzten zehn abgeschlossenen."""

    def __init__(self, ctrl: SafeHomeController) -> None:
        self.ctrl = ctrl
        self.items: deque[dict[str, Any]] = deque(maxlen=MAX_REPORTS)
        self.current: dict[str, Any] | None = None
        self._active: set[str] = set()  # Bereiche, die im laufenden Bericht noch im Alarm sind

    # ------------------------------------------------------------------ Laden / Speichern
    def load(self, stored: Any, *running: set[str]) -> None:
        """Gespeicherte Berichte. running = Bereiche, deren Alarm nach dem Neustart weiterläuft."""
        active = set().union(*running)
        for item in stored if isinstance(stored, list) else []:
            if isinstance(item, dict) and item.get("id"):
                areas = {a.get("id") for a in item.get("areas", [])}
                if not item.get("end") and areas & active:
                    self.current = item
                    self._active = areas & active
                    continue
                if not item.get("end"):
                    # Alarm lief beim Neustart noch – Bericht trotzdem abschließen
                    item["end"] = item.get("start")
                    item["ended_by"] = item.get("ended_by") or self.ctrl.t("Neustart")
                self.items.append(item)

    def drop_missing(self, zones: set[str]) -> None:
        """Teilbereich im Alarm inzwischen gelöscht: seinen Bericht abschließen."""
        for area in [a for a in self._active if a != "main" and a not in zones]:
            self.end(area, self.ctrl.t("Neustart"))

    def save_data(self) -> list[dict[str, Any]]:
        out = list(self.items)
        if self.current:
            out.append(self.current)
        return out[-MAX_REPORTS:]

    def all(self) -> list[dict[str, Any]]:
        """Neueste zuerst, der laufende Bericht ganz oben."""
        out = list(reversed(self.items))
        if self.current:
            out.insert(0, self.current)
        return out[:MAX_REPORTS]

    def summary(self) -> list[dict[str, Any]]:
        """Kompakte Fassung für die Attribute der Alarmanlage (App und Karten)."""
        return [
            {
                "id": r["id"],
                "start": r["start"],
                "end": r.get("end"),
                "areas": [a["name"] for a in r.get("areas", [])],
                "cause": r.get("cause"),
                "test": bool(r.get("test")),
                "ended_by": r.get("ended_by"),
                "image": r.get("image"),
                "steps": [{"t": s["t"], "k": s["k"], "x": s["x"], **({"ok": s["ok"]} if s.get("ok") is not None else {})} for s in r.get("steps", [])][:25],
            }
            for r in self.all()
        ]

    # ------------------------------------------------------------------ Ablauf
    def start(self, area: str, area_name: str, cause: str, mode: str | None, sensors: list[str], test: bool = False) -> bool:
        """Bericht für einen ausgelösten Bereich. True = neuer Bericht, False = an laufenden angehängt."""
        now = dt_util.utcnow()
        cur = self.current
        if cur is not None:
            started = dt_util.parse_datetime(cur["start"]) or now
            if self._active and (now - started) <= JOIN_WINDOW:
                if area not in {a["id"] for a in cur["areas"]}:
                    cur["areas"].append({"id": area, "name": area_name, "mode": mode})
                    self.step("area", self.ctrl.t("Alarm auch im Bereich {zone}: {cause}", zone=area_name, cause=cause))
                self._active.add(area)
                for e in sensors:
                    self.sensor(e)
                return False
            self._close(self.ctrl.t("Neuer Alarm"))
        self.current = {
            "id": secrets.token_hex(6),
            "start": now.isoformat(),
            "end": None,
            "areas": [{"id": area, "name": area_name, "mode": mode}],
            "cause": cause,
            "test": test,
            "ended_by": None,
            "image": None,
            "steps": [],
        }
        self._active = {area}
        self.step("alarm", self.ctrl.t("Alarm im Bereich {zone}: {cause}", zone=area_name, cause=cause))
        for e in sensors:
            self.sensor(e)
        return True

    def sensor(self, entity_id: str) -> None:
        cur = self.current
        if cur is None:
            return
        seen = cur.setdefault("sensors", [])
        if entity_id in seen:
            return
        seen.append(entity_id)
        self.step("sensor", self.ctrl.friendly(entity_id) + (f" ({self.ctrl.t('zuerst')})" if len(seen) == 1 else ""))

    def step(self, kind: str, text: str, ok: bool | None = None) -> None:
        cur = self.current
        if cur is None:
            return
        steps = cur["steps"]
        if len(steps) >= MAX_STEPS:
            return
        item: dict[str, Any] = {"t": dt_util.utcnow().isoformat(), "k": kind, "x": str(text)[:200]}
        if ok is not None:
            item["ok"] = ok
        steps.append(item)

    def end(self, area: str, source: str) -> None:
        """Ein Bereich ist nicht mehr im Alarm. Sind alle durch, wird der Bericht abgeschlossen."""
        if self.current is None or area not in self._active:
            return
        self._active.discard(area)
        names = {a["id"]: a["name"] for a in self.current["areas"]}
        if self._active:
            self.step("disarm", self.ctrl.t("{zone} entschärft ({source})", zone=names.get(area, area), source=source))
            return
        self._close(source)

    def _close(self, source: str) -> None:
        cur = self.current
        if cur is None:
            return
        self.step("disarm", self.ctrl.t("Beendet ({source})", source=source))
        cur["end"] = dt_util.utcnow().isoformat()
        cur["ended_by"] = source
        self.items.append(cur)
        self.current = None
        self._active = set()
        self.ctrl.hass.async_create_task(self._async_cleanup_images())

    # ------------------------------------------------------------------ Kamerabild
    async def async_snapshot(self, camera: str) -> None:
        cur = self.current
        if cur is None or cur.get("image"):
            return
        try:
            from homeassistant.components.camera import async_get_image  # noqa: PLC0415

            image = await async_get_image(self.ctrl.hass, camera, timeout=10)
        except Exception as err:  # noqa: BLE001
            self.step("camera", self.ctrl.t("Kamerabild nicht verfügbar: {err}", err=err), ok=False)
            return
        name = f"{secrets.token_hex(16)}.jpg"
        path = Path(self.ctrl.hass.config.path(IMAGE_DIR)) / name

        def _write() -> None:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(image.content)

        try:
            await self.ctrl.hass.async_add_executor_job(_write)
        except OSError as err:
            _LOGGER.warning("Kamerabild für den Alarmbericht konnte nicht gespeichert werden: %s", err)
            return
        cur["image"] = f"{IMAGE_URL}/{name}"
        self.step("camera", self.ctrl.t("Kamerabild gespeichert"), ok=True)
        self.ctrl._async_update()  # noqa: SLF001

    async def _async_cleanup_images(self) -> None:
        """Bilder löschen, die zu keinem der gespeicherten Berichte mehr gehören."""
        keep = {str(r.get("image") or "").rsplit("/", 1)[-1] for r in self.save_data()}
        # Bilder anderer Instanzen liegen im selben Ordner – deren Namen ebenfalls behalten
        for entry in self.ctrl.hass.config_entries.async_entries(self.ctrl.entry.domain):
            other = getattr(entry, "runtime_data", None)
            if other is not None and other is not self.ctrl and hasattr(other, "reports"):
                keep |= {str(r.get("image") or "").rsplit("/", 1)[-1] for r in other.reports.save_data()}
        folder = Path(self.ctrl.hass.config.path(IMAGE_DIR))

        def _clean() -> None:
            if not folder.is_dir():
                return
            for f in folder.glob("*.jpg"):
                if f.name not in keep:
                    f.unlink(missing_ok=True)

        try:
            await self.ctrl.hass.async_add_executor_job(_clean)
        except OSError:
            pass


def register_view(hass: Any) -> None:
    """Kamerabilder der Berichte ausliefern. Der Name ist zufällig (128 Bit) und nicht erratbar."""
    from aiohttp import web  # noqa: PLC0415
    from homeassistant.components.http import HomeAssistantView  # noqa: PLC0415

    folder = Path(hass.config.path(IMAGE_DIR))

    class ReportImageView(HomeAssistantView):
        url = IMAGE_URL + "/{name}"
        name = "api:safe_home:report_image"
        requires_auth = False

        async def get(self, request: web.Request, name: str) -> web.StreamResponse:
            if len(name) != 36 or not name.endswith(".jpg") or not all(c in "0123456789abcdef" for c in name[:32]):
                return web.Response(status=404)
            path = folder / name
            exists = await hass.async_add_executor_job(path.is_file)
            if not exists:
                return web.Response(status=404)
            return web.FileResponse(path, headers={"Cache-Control": "private, max-age=86400"})

    hass.http.register_view(ReportImageView())
