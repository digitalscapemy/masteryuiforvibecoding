"""CSV Adobe Stock + Shutterstock untuk setiap folder sesi generate (B1, B2, B3 ...).

python -I make_csv.py   (dari short-videos/stock-batches/)

Setiap folder B<n> = satu sesi generate, semua tema bercampur. CSV ikut mp4 yang ADA dalam folder:
  B<n>/adobe-stock-metadata-4k.csv + B<n>/shutterstock-metadata-4k.csv
Tajuk dan keyword diambil dari sumber metadata asal (edit di sana, bukan di sini):
  ../ramadan-greetings/metadata.py  (R01-R10, L01-...)
  ../stock-loops/metadata.py        (A, E, S, B)
Skrip tu dijalankan dalam folder sementara, kemudian baris dicantum ikut nama file.
Keyword: Adobe Stock tepat 48 (had 49 tolak 1), Shutterstock tepat 49 (had 50 tolak 1). Kalau sumber kurang,
ditambah dari POOL tema (ikut awalan nama file) + GENERIC, tanpa ulang.
python -I make_csv.py [B2 ...]  -> hanya folder yang disebut (default: semua).
Sesi baru: buat folder B<n+1>, pindahkan mp4 dari export-4k/ ke situ, tambah tajuk dalam metadata.py, jalankan skrip ni.
"""
import csv
import glob
import os
import subprocess
import sys
import tempfile

ADOBE_KW, SS_KW = 48, 49
POOL = {
    "Ramadan": ["ramadan kareem", "ramadan mubarak", "eid mubarak", "eid al fitr", "islamic", "muslim", "holy month", "iftar", "fasting", "crescent", "mosque", "lantern", "arabic", "middle east", "religion", "spiritual", "faith", "prayer", "festive", "celebration"],
    "AI": ["machine learning", "deep learning", "neural network", "data", "big data", "algorithm", "automation", "computing", "cyber", "digital transformation", "smart technology", "robotics", "future", "science", "network", "information", "virtual", "processing", "intelligence", "tech"],
    "EV": ["electric car", "charging", "battery", "eco friendly", "green energy", "zero emission", "sustainable", "environment", "ecology", "climate", "carbon neutral", "electricity", "power", "mobility", "transport", "future", "innovation", "nature", "renewable", "clean"],
    "Sports": ["sport", "athletics", "tournament", "match", "game", "team", "fitness", "active", "victory", "winner", "champion", "stadium", "arena", "training", "event", "multisport", "league", "sports background", "competition", "recreation"],
    "Birthday": ["birthday party", "celebrate", "party decoration", "anniversary", "festive", "fun", "joy", "happy", "holiday", "event", "surprise", "greeting", "congratulations", "kids", "colorful", "cheerful", "decor", "gift", "confetti", "occasion"],
    "Tech": ["technology background", "digital", "data", "network", "computer", "cyber", "electronics", "innovation", "future", "science", "information", "internet", "connection", "hardware", "software", "smart", "virtual", "modern technology", "high tech", "engineering"],
    "Graduation": ["graduation cap", "mortarboard", "diploma", "university", "college", "school", "student", "class of", "ceremony", "success", "academic", "degree", "celebration", "commencement", "learning", "knowledge", "future", "proud", "milestone", "certificate"],
    "Election": ["vote", "ballot box", "polling", "government", "politics", "civic", "citizen", "campaign", "choice", "decision", "public", "nation", "parliament", "freedom", "rights", "electoral", "poll", "referendum", "democratic", "society"],
    "Energy": ["power plant", "electricity", "renewable energy", "sustainable energy", "clean energy", "electric power", "power grid", "industry", "generation", "fuel", "environment", "infrastructure", "utility", "engineering", "resource", "efficiency", "climate", "future energy", "technology", "green power"],
    "Appreciation": ["thanks", "thankful", "gratitude", "appreciate", "kindness", "love", "heart", "warm", "gift", "recognition", "honor", "respect", "care", "friendship", "community", "celebration", "positive", "emotion", "greeting", "card"],
}
GENERIC = ["animated background", "motion background", "loopable", "looping", "endless", "cinematic", "2d animation", "vector",
           "graphic", "colorful", "decoration", "banner", "social media", "intro", "screen", "stock footage", "ultra hd",
           "high resolution", "beautiful", "artistic", "creative", "elegant", "smooth", "calm", "atmosphere", "ambient",
           "minimal", "copyspace", "blank space", "text space", "seamless", "background video", "visual", "scene", "art"]


def fill(fn, kw_text, n):
    out = []
    for k in [k.strip() for k in kw_text.split(",")] + POOL.get(fn.split("-")[0], []) + GENERIC:
        if k and k.lower() not in (x.lower() for x in out):
            out.append(k)
    assert len(out) >= n, (fn, len(out))
    return ", ".join(out[:n])


HERE = os.path.dirname(os.path.abspath(__file__))
SOURCES = [os.path.join(HERE, "..", "ramadan-greetings", "metadata.py"), os.path.join(HERE, "..", "stock-loops", "metadata.py")]


def load():
    adobe, ss = {}, {}
    hdr = {}
    with tempfile.TemporaryDirectory() as tmp:
        for src in SOURCES:
            subprocess.run([sys.executable, "-I", os.path.abspath(src)], cwd=tmp, check=True, stdout=subprocess.DEVNULL)
        for name, store in (("adobe-stock-metadata-4k.csv", adobe), ("shutterstock-metadata-4k.csv", ss)):
            for f in glob.glob(os.path.join(tmp, "**", name), recursive=True):
                with open(f, newline="", encoding="utf-8") as fh:
                    rows = list(csv.reader(fh))
                hdr[name] = rows[0]
                for r in rows[1:]:
                    store[r[0]] = r
    return adobe, ss, hdr


adobe, ss, hdr = load()
only = set(sys.argv[1:])
for d in sorted(glob.glob(os.path.join(HERE, "B*")), key=lambda p: int(os.path.basename(p)[1:])):
    if only and os.path.basename(d) not in only:
        continue
    vids = sorted(os.path.basename(f) for f in glob.glob(os.path.join(d, "*.mp4")))
    missing = [v for v in vids if v not in adobe or v not in ss]
    assert not missing, f"{os.path.basename(d)}: tiada metadata untuk {missing}"
    for name, store in (("adobe-stock-metadata-4k.csv", adobe), ("shutterstock-metadata-4k.csv", ss)):
        with open(os.path.join(d, name), "w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh)
            w.writerow(hdr[name])
            for v in vids:
                row = list(store[v])
                row[2] = fill(v, row[2], ADOBE_KW if store is adobe else SS_KW)
                w.writerow(row)
    print(os.path.basename(d), len(vids))
