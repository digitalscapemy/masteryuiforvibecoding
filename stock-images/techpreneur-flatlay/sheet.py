"""Contact sheet: python sheet.py <folder> <out.jpg> [cols] [ids...]"""
import sys, os, re
from PIL import Image, ImageDraw

folder, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4
ids = set(int(x) for x in sys.argv[4:])
files = sorted(f for f in os.listdir(folder) if f.endswith(".jpg") and f.startswith("TP"))
if ids:
    files = [f for f in files if int(re.match(r"TP(\d+)", f).group(1)) in ids]
cell = 480
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * cell, rows * cell), "white")
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(os.path.join(folder, f))
    im.thumbnail((cell - 10, cell - 30))
    x, y = (i % cols) * cell, (i // cols) * cell
    sheet.paste(im, (x + 5, y + 25))
    d.text((x + 6, y + 6), f[:40], fill="black")
sheet.save(out, quality=88)
