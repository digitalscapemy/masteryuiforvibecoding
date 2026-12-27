"""Measure the mascot reference (ref/reference.png) so the 3D model can follow it exactly.

Units in the output: ball radius = 1, ball centre = (0, 0), +x = viewer's right, +y = up.

  body   : circle fitted to the lower outline (the part with no horns)
  horns  : medial axis (centre line) of each horn + the distance-to-edge at each point
           (= horn radius there). A union of spheres on that line rebuilds the silhouette exactly,
           so the 3D horn gets the same outline and round cross-sections.
  eyes   : centre, width, height of each black eye, and the white glint inside it

Run from assets/horn-ball:  python -I tools/measure.py   -> tools/measure.json (+ tools/measure.png)
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.interpolate import UnivariateSpline
from skimage import measure, morphology

HERE = Path(__file__).resolve().parent
REF = HERE.parent / "ref" / "reference.png"

im = np.asarray(Image.open(REF).convert("RGBA")).astype(float)
alpha = im[..., 3]
mask = ndimage.binary_fill_holes(alpha > 128)
H, W = mask.shape

# ---- body circle: fit to outline points below the horns ----
contour = max(measure.find_contours(mask.astype(float), 0.5), key=len)   # (row, col)
cy0, cx0 = ndimage.center_of_mass(mask)
low = contour[contour[:, 0] > cy0 - 20]           # lower part only: no horns there
y, x = low[:, 0], low[:, 1]
A = np.c_[2 * x, 2 * y, np.ones_like(x)]
bx, by, c = np.linalg.lstsq(A, x * x + y * y, rcond=None)[0]
R = float(np.sqrt(c + bx * bx + by * by))
cx, cy = float(bx), float(by)
res = np.hypot(x - cx, y - cy) - R
print(f"ball centre ({cx:.1f}, {cy:.1f}) px, R {R:.1f} px, fit residual rms {np.sqrt((res**2).mean()):.2f} px")


def norm(px, py):
    return (px - cx) / R, (cy - py) / R


# ---- horns: medial axis of the whole silhouette, keep the branches that leave the ball ----
skel, dist = morphology.medial_axis(mask, return_distance=True)
yy, xx = np.mgrid[0:H, 0:W]
rad_from_c = np.hypot(xx - cx, yy - cy)
# a skeleton point belongs to a horn when its disk pokes out of the ball disk
pokes = skel & (rad_from_c + dist > R * 1.02)
lab, n = ndimage.label(pokes, structure=np.ones((3, 3)))
sizes = ndimage.sum(pokes, lab, range(1, n + 1))
keep = [i + 1 for i in np.argsort(sizes)[::-1][:2]]


def order_path(comp):
    """Order skeleton pixels from the tip (farthest from ball centre) along the longest path."""
    pts = np.argwhere(comp)                        # (row, col)
    idx = {tuple(p): k for k, p in enumerate(pts)}
    nb = [[] for _ in pts]
    for k, (r, c_) in enumerate(pts):
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                j = idx.get((r + dr, c_ + dc))
                if j is not None and j != k:
                    nb[k].append(j)
    tip = int(np.argmax(np.hypot(pts[:, 1] - cx, pts[:, 0] - cy)))

    def bfs(s):
        prev = {s: None}
        q = [s]
        for u in q:
            for v in nb[u]:
                if v not in prev:
                    prev[v] = u
                    q.append(v)
        return prev, q[-1]

    prev, far = bfs(tip)
    path = []
    while far is not None:
        path.append(far)
        far = prev[far]
    path = path[::-1]                              # tip -> base
    return pts[path]


def smooth(a, w):
    k = np.ones(w) / w
    pad = np.pad(a, (w // 2, w - 1 - w // 2), mode="edge")
    return np.convolve(pad, k, mode="valid")


horns = {}
for i in keep:
    p = order_path(lab == i)
    r = dist[p[:, 0], p[:, 1]]
    X, Y = norm(p[:, 1].astype(float), p[:, 0].astype(float))
    Rr = r / R
    # smooth out pixel stair-steps, then resample by arc length (base -> tip)
    X, Y, Rr = X[::-1], Y[::-1], Rr[::-1]                     # base -> tip
    # smoothing splines over arc length: removes the pixel stair-steps from centre line AND
    # radius together, so the swept horn has no ripples, necks or knobs
    s = np.r_[0, np.cumsum(np.hypot(np.diff(X), np.diff(Y)))]
    keep_ = np.r_[True, np.diff(s) > 1e-6]
    s, X, Y, Rr = s[keep_], X[keep_], Y[keep_], Rr[keep_]
    sig = 1.0 / R                                              # ~1 px noise
    fx = UnivariateSpline(s, X, k=4, s=len(s) * sig ** 2)
    fy = UnivariateSpline(s, Y, k=4, s=len(s) * sig ** 2)
    fr = UnivariateSpline(s, Rr, k=4, s=len(s) * (1.5 * sig) ** 2)
    S = s[-1]
    # the medial axis stops short of the very tip: carry the line on along its end direction,
    # with the radius still tapering at its end rate, until the end sphere reaches the real tip
    tx, ty = fx.derivative()(S), fy.derivative()(S)
    tl = np.hypot(tx, ty); tx, ty = tx / tl, ty / tl
    dr = float(np.clip(fr.derivative()(S), -0.7, 0.0))
    ex, ey, er = float(fx(S)), float(fy(S)), float(fr(S))
    comp_mask = ndimage.binary_dilation(lab == i, iterations=int(R * 0.4)) & mask
    oy, ox = np.nonzero(comp_mask & ~ndimage.binary_erosion(mask))
    OX, OY = norm(ox.astype(float), oy.astype(float))
    reach = ((OX - ex) * tx + (OY - ey) * ty).max()          # farthest outline along the tip
    L = max(0.0, (reach - er) / (1 + dr))                      # centre moves L, radius shrinks |dr|L
    print(f"  tip extended by {L:.3f} (end taper {dr:.2f})")
    t = np.linspace(0, S + L, 30)
    inside = t <= S
    X = np.where(inside, fx(np.minimum(t, S)), ex + tx * (t - S))
    Y = np.where(inside, fy(np.minimum(t, S)), ey + ty * (t - S))
    Rr = np.where(inside, fr(np.minimum(t, S)), er + dr * (t - S))
    s = np.r_[0, np.cumsum(np.hypot(np.diff(X), np.diff(Y)))]
    t = np.linspace(0, s[-1], 28)
    X, Y, Rr = np.interp(t, s, X), np.interp(t, s, Y), np.interp(t, s, Rr)
    side = "left" if X.mean() < 0 else "right"
    horns[side] = [[round(a, 4), round(b, 4), round(c_, 4)] for a, b, c_ in zip(X, Y, Rr)]
    tipx, tipy, tipr = X[-1], Y[-1], Rr[-1]
    print(f"{side:5s} horn: {len(X)} pts, base r {Rr[0]:.3f}, tip ({tipx:.3f}, {tipy:.3f}) r {tipr:.3f}, "
          f"top of horn y {max(Y + Rr):.3f}, outer x {(min(X - Rr) if side == 'left' else max(X + Rr)):.3f}")

# ---- eyes: dark blobs inside the silhouette ----
rgb = im[..., :3]
lum = rgb @ np.array([0.299, 0.587, 0.114])
dark = (lum < 70) & mask
dl, dn = ndimage.label(dark)
dsz = ndimage.sum(dark, dl, range(1, dn + 1))
eyes = []
for i in sorted(np.argsort(dsz)[::-1][:2] + 1, key=lambda i: ndimage.center_of_mass(dl == i)[1]):
    e = ndimage.binary_fill_holes(dl == i)
    rows, cols = np.nonzero(e)
    ex, ey = norm((cols.min() + cols.max()) / 2, (rows.min() + rows.max()) / 2)
    w = (cols.max() - cols.min() + 1) / R
    h = (rows.max() - rows.min() + 1) / R
    # glint: bright pixels inside the eye's filled shape
    g = e & (lum > 180)
    gr, gc = np.nonzero(g)
    gx, gy = norm(gc.mean(), gr.mean()) if len(gr) else (ex, ey)
    gd = (np.sqrt(len(gr) / np.pi) * 2 / R) if len(gr) else 0
    eyes.append({"x": round(ex, 4), "y": round(ey, 4), "w": round(w, 4), "h": round(h, 4),
                 "glint": {"dx": round(gx - ex, 4), "dy": round(gy - ey, 4), "d": round(gd, 4)}})
    print(f"eye centre ({ex:.3f}, {ey:.3f}) w {w:.3f} h {h:.3f}, glint offset ({gx-ex:.3f}, {gy-ey:.3f}) d {gd:.3f}")

out = {"image": REF.name, "px": {"cx": round(cx, 2), "cy": round(cy, 2), "R": round(R, 2), "W": W, "H": H},
       "horns": horns, "eyes": eyes}
(HERE / "measure.json").write_text(json.dumps(out, indent=1))

# debug picture: reference + fitted circle + horn spheres
dbg = Image.open(REF).convert("RGBA")
bg = Image.new("RGBA", dbg.size, "white")
bg.alpha_composite(dbg)
d = ImageDraw.Draw(bg)
d.ellipse([cx - R, cy - R, cx + R, cy + R], outline=(0, 120, 255), width=2)
for side, pts in horns.items():
    for X, Y, Rr in pts:
        px, py, pr = cx + X * R, cy - Y * R, Rr * R
        d.ellipse([px - pr, py - pr, px + pr, py + pr], outline=(0, 160, 0))
        d.ellipse([px - 2, py - 2, px + 2, py + 2], fill=(200, 0, 0))
bg.convert("RGB").save(HERE / "measure.png")
print("wrote tools/measure.json, tools/measure.png")
