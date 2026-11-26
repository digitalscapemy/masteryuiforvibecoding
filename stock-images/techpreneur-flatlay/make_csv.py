"""Jana metadata stok:
  adobe-stock-metadata.csv   (Filename, Title, Keywords, Category, Releases)
  shutterstock-metadata.csv  (Filename, Description, Keywords, Categories, Editorial, Mature content, illustration)
python make_csv.py
Kategori Adobe: 3 = Business, 19 = Technology.
Kategori Shutterstock (maks 2, nama ikut senarai rasmi): Technology / Business/Finance / Objects.
Render 3D CGI -> Shutterstock "illustration" = yes.
"""
import csv, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

# concepts.py import lib (bpy) -> baca terus tanpa bpy
src = open(os.path.join(HERE, "concepts.py"), encoding="utf-8").read()
ns = {"hexc": lambda h, a=1.0: h}
exec(src.replace("from lib import hexc", ""), ns)
CONCEPTS = ns["CONCEPTS"]

PROP_KW = {
    "laptop": "laptop", "phone": "smartphone", "tablet": "tablet", "watch": "smartwatch", "cup": "coffee",
    "notebook": "notebook", "notebook_open": "notebook", "pen": "pen", "pencil": "pencil", "sticky": "sticky note",
    "glasses": "glasses", "headphones": "headphones", "mouse": "computer mouse", "keyboard": "keyboard",
    "rocket": "rocket", "bulb": "light bulb", "coins": "coins", "report": "report", "cards": "business card",
    "calculator": "calculator", "gear": "gear", "magnifier": "magnifying glass", "clipboard": "clipboard",
    "plant": "succulent", "sprig": "eucalyptus", "earbuds": "earbuds", "paperclips": "paper clip",
    "blocks": "wooden blocks", "tiles": "letter tiles", "letterboard": "letter board", "chalkboard": "chalkboard",
    "card": "card", "lettering": "3d text", "target": "target", "clock": "clock", "piggy": "piggy bank",
    "cloud": "cloud", "ssd": "hard drive", "charger": "wireless charger", "bank_card": "credit card",
    "cable": "cable", "dice_cube": "icons", "folder": "folder",
}
BG_KW = {"solid": "colored background", "paper": "paper background", "linen": "linen", "felt": "felt",
         "concrete": "concrete", "cork": "cork board", "wood_light": "wooden table", "wood_dark": "dark wood",
         "wood_honey": "wooden desk", "wood_white": "white wood", "marble": "marble", "terrazzo": "terrazzo",
         "split": "two tone background", "grid": "grid"}
LIGHT_KW = {"sun": "hard shadow", "blinds": "window shadow", "leaf": "leaf shadow", "warm": "warm light",
            "soft": "soft light", "top": "studio"}
BASE = ["flat lay", "top view", "overhead", "startup", "entrepreneur", "techpreneur", "business", "technology",
        "3d render", "3d illustration", "workspace", "desk", "concept", "minimal", "modern",
        "creative", "innovation", "success", "office", "founder", "small business", "digital", "still life",
        "nobody", "background", "flatlay", "tech", "work", "planning"]
COPY = {4, 10, 15, 21, 25, 29, 31, 35, 36, 38, 48}  # ada ruang kosong jelas
TECH = {2, 9, 14, 21, 22, 27, 32, 39, 42, 46, 49}

rows = []
ss_rows = []
for c in CONCEPTS:
    kws = []
    def add(k):
        k = k.strip().lower()
        if k and k not in kws:
            kws.append(k)
    for k in c["kw"].split(","):
        add(k)
    for name, _, _ in c["items"]:
        add(PROP_KW.get(name, name))
    add(BG_KW.get(c["bg"], c["bg"]))
    add(LIGHT_KW[c["light"]])
    if c["id"] in COPY:
        add("copy space")
    for k in BASE:
        add(k)
    kws = kws[:49]
    title = c["title"]
    if "3D" not in title:
        title = title + ", 3D render"
    title = title[:200]
    rows.append([f"TP{c['id']:02d}-{c['slug']}.jpg", title, ", ".join(kws), 19 if c["id"] in TECH else 3, ""])
    ss_cat = "Technology,Business/Finance" if c["id"] in TECH else "Business/Finance,Objects"
    ss_rows.append([rows[-1][0], title, ",".join(kws[:50]), ss_cat, "no", "no", "yes"])

out = os.path.join(HERE, "adobe-stock-metadata.csv")
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Filename", "Title", "Keywords", "Category", "Releases"])
    w.writerows(rows)
ss_out = os.path.join(HERE, "shutterstock-metadata.csv")
with open(ss_out, "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Filename", "Description", "Keywords", "Categories", "Editorial", "Mature content", "illustration"])
    w.writerows(ss_rows)
for r in ss_rows:
    assert len(r[1].split()) >= 5 and len(r[1]) <= 200, r[0]
    assert 7 <= len(r[2].split(",")) <= 50, r[0]
print("ok", ss_out)
titles = [r[1] for r in rows]
assert len(set(titles)) == 50
print("ok", out, "min kw", min(len(r[2].split(", ")) for r in rows), "max kw", max(len(r[2].split(", ")) for r in rows),
      "max title", max(len(t) for t in titles))
