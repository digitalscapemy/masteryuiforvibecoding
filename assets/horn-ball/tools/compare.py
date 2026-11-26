"""Compare a front-view render (page opened with ?cmp=1&ref=0) against ref/reference.png.

Both silhouettes are normalised by their own fitted ball circle, then compared on one grid.
Prints how well the horns overlap and writes tools/compare.png:
  grey = both, red = only in the reference (model too small there), blue = only in the render.

  python -I tools/compare.py <screenshot.png|jpg>
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from skimage import measure

HERE = Path(__file__).resolve().parent


def silhouette(path, crop_bottom=0):
    im = np.asarray(Image.open(path).convert("RGBA")).astype(float)
    if crop_bottom:
        im = im[: im.shape[0] - crop_bottom]
    if (im[..., 3] < 250).any():                    # transparent background
        m = im[..., 3] > 128
    else:                                           # white background
        m = (255 - im[..., :3]).max(axis=2) > 40
    lab, n = ndimage.label(m)
    big = np.argmax(ndimage.sum(m, lab, range(1, n + 1))) + 1
    return ndimage.binary_fill_holes(lab == big)


def fit_circle(m):
    c = max(measure.find_contours(m.astype(float), 0.5), key=len)
    cy0, _ = ndimage.center_of_mass(m)
    low = c[c[:, 0] > cy0 - 0.09 * m.shape[0] * 0 - 20]
    y, x = low[:, 0], low[:, 1]
    A = np.c_[2 * x, 2 * y, np.ones_like(x)]
    bx, by, k = np.linalg.lstsq(A, x * x + y * y, rcond=None)[0]
    return bx, by, np.sqrt(k + bx * bx + by * by)


def resample(m, N=600, span=1.6):
    cx, cy, R = fit_circle(m)
    g = np.linspace(-span, span, N)
    X, Y = np.meshgrid(g, -g)
    px, py = cx + X * R, cy - Y * R
    out = ndimage.map_coordinates(m.astype(float), [py, px], order=1, cval=0) > 0.5
    return out, X, Y


ref, X, Y = resample(silhouette(HERE.parent / "ref" / "reference.png"))
ren, _, _ = resample(silhouette(sys.argv[1], crop_bottom=int(sys.argv[2]) if len(sys.argv) > 2 else 70))

for name, sel in (("left horn", (X < 0)), ("right horn", (X > 0))):
    zone = sel & (np.hypot(X, Y) > 0.9) & (Y > 0.1)
    a, b = ref & zone, ren & zone
    iou = (a & b).sum() / max((a | b).sum(), 1)
    print(f"{name:10s}: IoU {iou:.3f}   ref-only {(a & ~b).sum():5d} px   render-only {(b & ~a).sum():5d} px")
all_iou = (ref & ren).sum() / (ref | ren).sum()
print(f"whole silhouette IoU {all_iou:.3f}")

img = np.full(ref.shape + (3,), 255, np.uint8)
img[ref & ren] = (170, 170, 170)
img[ref & ~ren] = (230, 40, 40)
img[ren & ~ref] = (40, 90, 230)
Image.fromarray(img).save(HERE / "compare.png")
print("wrote tools/compare.png")
