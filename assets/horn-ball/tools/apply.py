"""Copy the numbers from tools/measure.json into app.js (horns, eyes, reference circle).

  python -I tools/measure.py && python -I tools/apply.py
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
page = HERE.parent / "app.js"
m = json.loads((HERE / "measure.json").read_text())
s = page.read_text(encoding="utf-8")


def pts(a):
    return "[\n" + "\n".join("    [%.4f, %.4f, %.4f]," % tuple(p) for p in a) + "\n  ]"


s = re.sub(r"const HORN_DATA = \{.*?\n\};",
           "const HORN_DATA = {\n  left: %s,\n  right: %s,\n};" % (pts(m["horns"]["left"]), pts(m["horns"]["right"])),
           s, flags=re.S)
e = m["eyes"]
w = (e[0]["w"] + e[1]["w"]) / 2
h = (e[0]["h"] + e[1]["h"]) / 2
g = e[0]["glint"]
s = re.sub(r"const EYE = \{.*?\};",
           "const EYE = { r: %.4f, len: %.4f, glint: [%.4f, %.4f, %.4f] };" % (w / 2, h - w, g["dx"], g["dy"], g["d"] / 2), s)
calls = iter(["makeEye(%.4f, %.4f);" % (q["x"], q["y"]) for q in e])
s = re.sub(r"makeEye\(-?[\d.]+, -?[\d.]+\);", lambda _: next(calls), s)
px = m["px"]
s = re.sub(r"const REF_PX = \{.*?\};",
           "const REF_PX = { cx: %s, cy: %s, R: %s, W: %s };" % (px["cx"], px["cy"], px["R"], px["W"]), s)
page.write_text(s, encoding="utf-8")
print("app.js updated from measure.json")
