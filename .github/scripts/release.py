"""Prüft die hochgeladene Version und bereitet das Release vor (Zip und Versionshinweise)."""
import json
import os
import pathlib
import py_compile
import re
import subprocess
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
COMP = ROOT / "custom_components" / "safe_home"


def stop(msg: str) -> None:
    print(f"::error::{msg}")
    sys.exit(1)


def vkey(v: str) -> tuple:
    return tuple(int(x) for x in v.split("."))


def sections(name: str) -> list[tuple[str, str]]:
    """Abschnitte des Changelogs: (Version, Text mit Überschrift)."""
    text = (ROOT / name).read_text(encoding="utf-8")
    return [(m[1], m[0].strip()) for m in re.finditer(r"^## (\d+\.\d+\.\d+)\b.*?(?=^## |\Z)", text, re.S | re.M)]


version = json.loads((COMP / "manifest.json").read_text(encoding="utf-8"))["version"]
if not re.fullmatch(r"\d+\.\d+\.\d+", version):
    stop(f"Ungültige Versionsnummer in manifest.json: {version}")

# Alle Stellen müssen dieselbe Version nennen
for file, pattern in (
    ("const.py", r'^VERSION: Final = "([^"]+)"'),
    ("frontend/safe-home-card.js", r'SH_VERSION = "([^"]+)"'),
    ("frontend/safe-home-panel.js", r'PANEL_VERSION = "([^"]+)"'),
):
    m = re.search(pattern, (COMP / file).read_text(encoding="utf-8"), re.M)
    if not m or m[1] != version:
        stop(f"{file} nennt Version {m[1] if m else '?'}, manifest.json aber {version}. Wurden alle Dateien hochgeladen?")

for f in COMP.rglob("*.py"):
    try:
        py_compile.compile(str(f), cfile=os.devnull, doraise=True)
    except py_compile.PyCompileError as e:
        stop(f"Fehler in {f.name}: {e}")
for f in COMP.rglob("*.json"):
    try:
        json.loads(f.read_text(encoding="utf-8"))
    except ValueError as e:
        stop(f"Fehler in {f.name}: {e}")

tags = [t for t in subprocess.check_output(["git", "tag"], cwd=ROOT, text=True).split() if re.fullmatch(r"\d+\.\d+\.\d+", t)]
if version in tags:
    stop(f"Version {version} ist schon veröffentlicht. Lade zuerst eine neue Version hoch.")
last = max(tags, key=vkey, default="0.0.0")
if vkey(version) < vkey(last):
    stop(f"Version {version} ist älter als die zuletzt veröffentlichte {last}.")

# Hinweise zu allen Versionen seit der letzten Veröffentlichung
de = [s for v, s in sections("CHANGELOG.de.md") if vkey(last) < vkey(v) <= vkey(version)]
en = [s for v, s in sections("CHANGELOG.md") if vkey(last) < vkey(v) <= vkey(version)]
if not de or not en or not de[0].startswith(f"## {version}") or not en[0].startswith(f"## {version}"):
    stop(f"Im Changelog fehlt der Abschnitt zu {version}.")
notes = "\n\n".join(de) + "\n\n---\n\n<details>\n<summary><b>English</b></summary>\n\n" + "\n\n".join(en) + "\n\n</details>\n"

out = pathlib.Path(os.environ.get("RUNNER_TEMP", "/tmp"))
(out / "notes.md").write_text(notes, encoding="utf-8")
with zipfile.ZipFile(out / "safe_home.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted((ROOT / "custom_components").rglob("*")):
        if f.is_file() and "__pycache__" not in f.parts:
            z.write(f, f.relative_to(ROOT))

if os.environ.get("GITHUB_ENV"):
    with open(os.environ["GITHUB_ENV"], "a", encoding="utf-8") as env:
        env.write(f"VERSION={version}\n")
if os.environ.get("GITHUB_STEP_SUMMARY"):
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as s:
        s.write(f"### Version {version} ist in Ordnung\nZuletzt veröffentlicht: {last}\n")
print(f"Version {version} geprüft, zuletzt veröffentlicht: {last}")
