"""Render konsep flatlay.

blender -b --factory-startup -P render.py -- [--ids 1,2,5-9] [--scale 100] [--samples 96] [--out render] [--blend]
  --scale 25 --samples 16  -> preview pantas
  --blend                  -> simpan .blend setiap konsep (untuk buka dalam UI)
Hasil: <out>/TP##-<slug>.jpg
"""
import bpy, sys, os, math, random, importlib, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import lib, concepts
importlib.reload(lib)
importlib.reload(concepts)

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
def arg(name, default=None):
    return argv[argv.index(name) + 1] if name in argv else default

def parse_ids(s):
    if not s:
        return [c["id"] for c in concepts.CONCEPTS]
    out = []
    for part in s.split(","):
        if "-" in part:
            a, b = part.split("-")
            out += list(range(int(a), int(b) + 1))
        else:
            out.append(int(part))
    return out

IDS = parse_ids(arg("--ids"))
SCALE = int(arg("--scale", "100"))
SAMPLES = int(arg("--samples", "96"))
OUT = os.path.join(HERE, arg("--out", "render"))
SAVE_BLEND = "--blend" in argv
os.makedirs(OUT, exist_ok=True)

ASPECT = {"L": 1.5, "P": 2 / 3, "S": 1.0, "W": 16 / 9}


def build(c):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    lib._MATS.clear()
    lib._FONTS.clear()
    sc = bpy.context.scene
    rng = random.Random(c["id"] * 7919)
    P = c["pal"]
    W = c["W"]
    H = W / ASPECT[c["aspect"]]
    if c["aspect"] == "P":
        H = W / ASPECT["P"]
    lib.background(c["bg"], P, W, H, rng)
    lib.lighting(c["light"], W, H, rng, P)
    lib.camera(W, H, sc)
    lib.setup_render(sc, c["aspect"], SAMPLES, SCALE)

    items = []
    for name, opts, place in c["items"]:
        g = lib.PROPS[name](P, rng, **opts)
        w, d, ox, oy = lib.footprint(g)
        it = dict(g=g, w=w, d=d, off=(ox, oy), bleed=place.get("bleed", 0.0), z=place.get("z", 0.0))
        if "at" in place:
            fx, fy, deg = place["at"]
            it["fixed"] = (fx * W, fy * H, math.radians(deg))
        if "region" in place:
            x0, x1, y0, y1 = place["region"]
            it["region"] = (x0 * W, x1 * W, y0 * H, y1 * H)
        items.append(it)
    keep = [(k[0] * W, k[1] * H, k[2] * W, k[3] * H) for k in c["keep"]]  # (fx, fy, fw, fh)
    placed = lib.layout(items, W, H, rng, c["mode"], keepouts=keep, gap=c.get("gap", 0.018))
    return sc, len(placed), len(items)


for cid in IDS:
    c = next(x for x in concepts.CONCEPTS if x["id"] == cid)
    t0 = time.time()
    sc, n_ok, n_all = build(c)
    name = f"TP{cid:02d}-{c['slug']}"
    if SAVE_BLEND:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + ".blend"))
    sc.render.filepath = os.path.join(OUT, name + ".jpg")
    bpy.ops.render.render(write_still=True)
    print(f"DONE {name} props {n_ok}/{n_all} {time.time() - t0:.1f}s", flush=True)
