"""Semak kesamaan antara gambar (risiko 'similar content' Adobe Stock).
python simcheck.py <folder>
Ukuran: dHash 16x16 (struktur / susun atur) + korelasi histogram warna HSV.
Skor gabungan 0..1; > 0.80 = terlalu serupa, 0.70-0.80 = semak.
"""
import sys, os, itertools
import numpy as np
from PIL import Image

folder = sys.argv[1]
files = sorted(f for f in os.listdir(folder) if f.startswith("TP") and f.endswith(".jpg"))


def dhash(im, n=16):
    g = np.asarray(im.convert("L").resize((n + 1, n), Image.LANCZOS), dtype=float)
    return (g[:, 1:] > g[:, :-1]).flatten()


def hist(im):
    h = np.asarray(im.convert("HSV").resize((128, 128)))
    H, _ = np.histogramdd(h.reshape(-1, 3), bins=(12, 4, 4), range=((0, 256), (0, 256), (0, 256)))
    H = H.flatten()
    return H / H.sum()


data = {}
for f in files:
    im = Image.open(os.path.join(folder, f))
    data[f] = (dhash(im), hist(im), im.size[0] / im.size[1])

rows = []
for a, b in itertools.combinations(files, 2):
    ha, ca, ra = data[a]
    hb, cb, rb = data[b]
    s_struct = 1 - np.mean(ha != hb) * 2  # 1 = sama, 0 = rawak
    s_col = float(np.minimum(ca, cb).sum())  # pertindihan histogram
    same_ar = abs(ra - rb) < 0.01
    score = 0.55 * max(s_struct, 0) + 0.45 * s_col
    if not same_ar:
        score *= 0.9
    rows.append((score, s_struct, s_col, a, b))
rows.sort(reverse=True)
print("Pasangan paling serupa:")
for sc, st, co, a, b in rows[:12]:
    flag = "TERLALU SERUPA" if sc > 0.8 else ("semak" if sc > 0.7 else "ok")
    print(f"{sc:.2f}  struktur {st:.2f}  warna {co:.2f}  {a[:30]:30s} {b[:30]:30s} {flag}")
print("max", f"{rows[0][0]:.2f}", "| pasangan > 0.70:", sum(1 for r in rows if r[0] > 0.7), "| jumlah pasangan:", len(rows))
