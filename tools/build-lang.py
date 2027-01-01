#!/usr/bin/env python3
"""Lampyva: builds js/lang/<code>.js from lang/<code>.json (the reviewed dictionaries).
Run it after changing any file in lang/ (the robot warns if they are not the same):
    python3 tools/build-lang.py
"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "js" / "lang"; out.mkdir(parents=True, exist_ok=True)
n = 0
for f in sorted((root / "lang").glob("*.json")):
    d = json.loads(f.read_text(encoding="utf-8"))
    d = {"code": f.stem, "strings": d.get("strings", {}), "patterns": d.get("patterns", {})}
    (out / (f.stem + ".js")).write_text("window.LAMPYVA_DICT=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    n += 1
print(f"{n} dictionaries built in js/lang/")
