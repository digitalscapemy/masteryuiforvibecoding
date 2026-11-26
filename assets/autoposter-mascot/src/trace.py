"""Trace the AutoPoster character sheet into clean SVGs.

python -I trace.py <folder autoposter-mascot> [nama ...]

Langkah:
1. crop -> besarkan SCALE kali -> petakan ke palet tetap (tiada warna antialias)
2. bayang kelabu bawah kaki -> jadi latar (dibuang)
3. licinkan tepi: setiap warna jadi mask, mask di-blur, setiap piksel ambil warna
   yang mask-nya paling kuat. Tepi jadi lengkung licin (bukan tangga piksel),
   garis nipis & serpihan antialias hilang.
4. latar -> warna penanda magenta, vtracer (spline), buang path magenta -> lut sinar.
"""
import os, re, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import vtracer

base = sys.argv[1]
src = Image.open(os.path.join(base, "src", "character-sheet.webp")).convert("RGB")
SCALE = 6
PAD = 60                      # ruang kosong (px) keliling semasa trace, dipotong balik dalam viewBox
BLUR = 7                      # jejari blur (px selepas besarkan); besar = lebih licin
BLUR_FOR = {                  # butiran halus: blur kecil supaya tak hilang
    "expr-thinking": 4, "expr-surprised": 4, "action-multi-platform": 6,
}

SHADOW = "D4D4D4"
GREY_KEEP = {"action-multi-platform": (638, 905, 700, 1050)}  # kotak (koordinat sheet) garis penyambung: kelabu dikekalkan
KEY = (255, 0, 255, 255)      # warna penanda latar; path warna ni dibuang lepas trace
CORE = ["FFFFFF", "111111", "FF6A00", "FFE2C6", "FF8A9A", SHADOW]
EXTRA = {
    "expr-love": ["FF4D6D"],
    "action-success": ["FFC21A"],
    "action-multi-platform": ["1877F2", "D6249F", "FF0000"],
    "action-auto-publish": ["A8A8A8", "CFCFCF"],
}

REGIONS = {
    "mascot":               (165, 10, 545, 340),
    "view-front":           (95, 392, 310, 578),
    "view-3-4-left":        (330, 392, 530, 578),
    "view-side":            (570, 385, 735, 578),
    "view-3-4-right":       (770, 385, 975, 578),
    "view-back":            (990, 385, 1205, 578),
    "expr-happy":           (40, 684, 200, 810),
    "expr-wink":            (212, 684, 370, 810),
    "expr-excited":         (382, 655, 550, 810),
    "expr-surprised":       (552, 655, 720, 810),
    "expr-thinking":        (725, 660, 880, 810),
    "expr-cool":            (895, 660, 1050, 810),
    "expr-love":            (1065, 660, 1220, 810),
    "action-create-post":   (40, 915, 235, 1075),
    "action-schedule":      (270, 915, 470, 1075),
    "action-multi-platform":(495, 895, 750, 1075),
    "action-auto-publish":  (755, 905, 950, 1075),
    "action-success":       (985, 895, 1205, 1075),
}


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def palette_image(hexes):
    pal = Image.new("P", (1, 1))
    flat = [c for h in hexes for c in rgb(h)]
    pal.putpalette(flat + flat[:3] * (256 - len(hexes)))
    return pal


def clean(name, box):
    hexes = CORE + EXTRA.get(name, [])
    im = src.crop(box)
    im = im.resize((im.width * SCALE, im.height * SCALE), Image.LANCZOS)
    idx = np.asarray(im.quantize(palette=palette_image(hexes), dither=Image.Dither.NONE)).copy()
    # bayang bawah kaki -> latar putih. Kelabu yang sama juga dipakai untuk garis
    # penyambung (Multi Platform), jadi buang hanya di bahagian bawah gambar.
    grey = idx == hexes.index(SHADOW)
    if name in GREY_KEEP:
        kx0, ky0, kx1, ky1 = [(v - o) * SCALE for v, o in zip(GREY_KEEP[name], box[:2] * 2)]
        grey[ky0:ky1, kx0:kx1] = False
    idx[grey] = 0
    radius = BLUR_FOR.get(name, BLUR)
    score = np.stack([
        np.asarray(Image.fromarray(((idx == i) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius)))
        for i in range(len(hexes))
    ])
    idx = score.argmax(axis=0)
    colors = np.array([rgb(h) + (255,) for h in hexes], dtype=np.uint8)
    im = Image.fromarray(colors[idx][..., :3], "RGB")
    # ruang kosong keliling supaya watak tak sentuh tepi (latar jadi cincin berlubang)
    out = Image.new("RGB", (im.width + 2 * PAD, im.height + 2 * PAD), (255, 255, 255))
    out.paste(im, (PAD, PAD))
    ImageDraw.floodfill(out, (0, 0), KEY[:3], thresh=0)
    return out


def tidy_svg(path):
    txt = open(path, encoding="utf-8").read()
    txt = re.sub(r"<\?xml[^>]*\?>\s*|<!--.*?-->\s*", "", txt)
    m = re.search(r'<svg[^>]*width="(\d+)" height="(\d+)"[^>]*>', txt)
    w, h = int(m.group(1)), int(m.group(2))
    txt = txt.replace(m.group(0),
                      f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{PAD} {PAD} {w - 2 * PAD} {h - 2 * PAD}" '
                      f'width="{(w - 2 * PAD) // SCALE}" height="{(h - 2 * PAD) // SCALE}">', 1)
    txt = re.sub(r"(\d+\.\d)\d+", r"\1", txt)
    txt = remove_background(txt, w, h)
    # lapisan latar warna penanda (magenta) yang tinggal -> buang
    txt = re.sub(r'<path[^>]*fill="#F[C-F]0[0-3]F[C-F]"[^>]*/>\s*', "", txt, flags=re.I)
    open(path, "w", encoding="utf-8").write(txt)


def _subpaths(d):
    return [p for p in re.split(r"(?=M)", d) if p.strip()]


def _covers_canvas(sub, tx, ty, w, h):
    nums = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", sub)]
    xs, ys = [x + tx for x in nums[0::2]], [y + ty for y in nums[1::2]]
    return max(xs) - min(xs) >= 0.95 * w and max(ys) - min(ys) >= 0.95 * h


def remove_background(txt, w, h):
    """vtracer (stacked) lukis: [lapisan bawah sebesar kanvas] + [latar dengan lubang
    bentuk watak] + isi. Kita jadikan lapisan bawah = bentuk lubang (siluet watak)
    dan buang latar. Hasil: latar lut sinar, tiada garis di bucu kanvas."""
    rx = re.compile(r'<path d="([^"]*)"([^>]*?)transform="translate\(([-\d.]+),([-\d.]+)\)"\s*/>')
    paths = list(rx.finditer(txt))
    base_i = bg_i = None
    for i, m in enumerate(paths[:4]):
        subs = _subpaths(m.group(1))
        tx, ty = float(m.group(3)), float(m.group(4))
        if not _covers_canvas(subs[0], tx, ty, w, h):
            continue
        if len(subs) == 1 and base_i is None:
            base_i = i
        elif len(subs) > 1 and bg_i is None:
            bg_i = i
    if bg_i is None:
        return txt
    bg = paths[bg_i]
    holes = "".join(_subpaths(bg.group(1))[1:])
    out, pos = [], 0
    for i, m in enumerate(paths):
        out.append(txt[pos:m.start()])
        if i == bg_i:
            pass                                    # buang latar
        elif i == base_i:
            out.append(f'<path d="{holes}"{m.group(2)}transform="translate({bg.group(3)},{bg.group(4)})"/>')
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(txt[pos:])
    return "".join(out)


out_dir = os.path.join(base, "traced")
os.makedirs(out_dir, exist_ok=True)
only = sys.argv[2:]
for name, box in REGIONS.items():
    if only and name not in only:
        continue
    png = os.path.join(out_dir, name + ".png")
    clean(name, box).save(png)
    svg = os.path.join(out_dir, name + ".svg")
    vtracer.convert_image_to_svg_py(
        png, svg,
        colormode="color", hierarchical="stacked", mode="spline",
        filter_speckle=10, color_precision=8, layer_difference=8,
        corner_threshold=120,   # tinggi = kurang bucu tajam, lebih lengkung
        length_threshold=10.0,  # segmen panjang = kurang gerigi
        max_iterations=10, splice_threshold=90, path_precision=1,
    )
    os.remove(png)
    tidy_svg(svg)
    print(f"{name:24s} {os.path.getsize(svg) // 1024:4d} KB  {open(svg).read().count('<path'):4d} path")
