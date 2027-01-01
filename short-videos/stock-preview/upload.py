"""Upload video stok siap ke R2 melalui worker preview.

python -I upload.py video.mp4 --meta meta/batch-01-agrofarm.json     (boleh lebih dari satu mp4)
python -I upload.py --page                                     (kemas kini index.html sahaja)
python -I upload.py --list [31 | 31-40]                       (JSON video dalam R2, semua atau batch itu sahaja)

Token: env STOCK_UPLOAD_TOKEN atau file .upload-token (di-gitignore) dalam folder ni.
Nama mp4: <Tema>-<id>-4K60.mp4. meta.json: [{id, title, keywords[], adobe, shutterstock}]; min 20 keyword khusus, selebihnya diisi dari POOL.
Batch ikut id: F/M 50 setiap batch (1-10); D Medical 11-15, K Aidiladha 16-20, W Finance 21-25, Y Cyber 26-30 (100 setiap batch).
Id 4 digit, 1000 setiap tema: P Sport 31-40, C Party 41-50, X Festive 51-60 (0001-0500 Christmas, 0501-1000 CNY), N NewYear 61-70, Z SuperAI 71-80, G Agrofarm 81-90, U Interface 91-100.
"""
import argparse, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request, zlib
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
URL = os.environ.get("STOCK_PREVIEW_URL", "https://stock-video-preview.digitalscapeventure.workers.dev")
PART = 32 * 1024 * 1024
ADOBE_KW, SS_KW = 48, 49  # had platform tolak 1


POOL = {
    "F": ["agriculture", "farm", "farming", "agro", "agribusiness", "rural", "harvest", "nature", "organic", "food production", "sustainable", "crop", "countryside", "natural", "fresh", "growth", "farmland", "eco", "environment", "industry"],
    "M": ["ramadan", "ramadan kareem", "islamic", "eid mubarak", "eid al fitr", "muslim", "holy month", "iftar", "arabic", "middle east", "religion", "spiritual", "faith", "festive", "celebration", "culture", "tradition", "blessed", "greeting", "ornament"],
    "D": ["medical", "healthcare", "health", "medicine", "hospital", "emergency", "clinic", "treatment", "care", "medical background", "patient care", "diagnosis", "first aid", "science", "wellness", "rescue", "pharmacy", "medical technology", "life saving", "health care"],
    "K": ["eid al adha", "eid mubarak", "qurban", "sacrifice feast", "islamic", "hajj", "muslim", "bakra eid", "islamic holiday", "festive", "religion", "celebration", "faith", "arabic", "blessing", "sharing", "greeting", "tradition", "culture", "charity"],
    "W": ["financial crisis", "economy", "finance", "recession", "economic downturn", "business", "money", "inflation", "debt", "bankruptcy", "market crash", "loss", "risk", "investment", "banking", "economic crisis", "decline", "budget", "stock market", "crisis"],
    "Y": ["cyber security", "cyber attack", "hacking", "data breach", "malware", "network security", "technology", "data protection", "privacy", "digital", "information security", "threat", "computer", "firewall", "encryption", "internet", "protection", "cyber crime", "it security", "alert"],
    "P": ["sport", "sports event", "tournament", "competition", "championship", "sports equipment", "race day", "match", "training", "fitness", "active lifestyle", "recreation", "sports background", "healthy lifestyle", "athletic", "outdoor", "victory", "challenge", "sporting event", "league"],
    "C": ["celebration", "party", "event", "confetti", "festive", "birthday", "anniversary", "ceremony", "greeting", "congratulations", "happy", "fun", "joy", "decoration", "party background", "invitation", "surprise", "special occasion", "gala", "holiday"],
    "X": ["christmas", "merry christmas", "xmas", "winter", "holiday season", "festive", "christmas background", "december", "holiday", "celebration", "snow", "christmas decoration", "greeting", "seasonal", "cozy", "joy", "winter holiday", "noel", "tradition", "gift"],
    "X2": ["chinese new year", "lunar new year", "spring festival", "cny", "asian", "chinese culture", "festive", "prosperity", "good fortune", "red and gold", "tradition", "celebration", "oriental", "holiday", "greeting", "luck", "lunar calendar", "reunion", "asia", "happy new year"],
    "N": ["new year", "happy new year", "new year eve", "new years eve party", "new year countdown", "countdown", "celebration", "midnight", "festive", "party", "fireworks", "holiday", "january", "new beginning", "greeting", "december 31", "event", "resolution", "fresh start", "new year background"],
    "Z": ["artificial intelligence", "superintelligence", "ai", "agi", "machine learning", "neural network", "future technology", "deep learning", "technology", "futuristic", "innovation", "digital brain", "automation", "data", "computing", "algorithm", "robot", "science", "tech background", "intelligence"],
    "G": ["agriculture", "farm", "farming", "agro", "agribusiness", "rural", "harvest", "nature", "organic", "food production", "sustainable", "crop", "countryside", "natural", "fresh", "growth", "farmland", "eco", "environment", "industry"],
    "U": ["user interface", "ui", "ux", "cloud computing", "hosting", "web hosting", "server", "technology", "software", "app", "dashboard", "web design", "digital", "data center", "internet", "network", "saas", "website", "cloud storage", "development"],
}
GENERIC = ["seamless loop", "copy space", "background", "4k", "60fps", "loop", "animation", "motion graphics", "no people", "illustration", "animated background", "motion background", "looping", "backdrop", "design", "concept",
           "creative", "video background", "uhd", "ultra hd", "stock footage", "modern", "decorative", "presentation", "social media", "banner", "calm", "smooth", "ambient", "artistic", "colorful", "scene", "graphic", "template", "wallpaper"]


def token():
    t = os.environ.get("STOCK_UPLOAD_TOKEN")
    return t or open(os.path.join(HERE, ".upload-token"), encoding="utf-8").read().strip()


def call(method, op, body, ctype="application/octet-stream", **query):
    url = f"{URL}/up/{op}?{urllib.parse.urlencode(query)}"
    for i in range(5):
        req = urllib.request.Request(url, body, {"Authorization": "Bearer " + token(), "Content-Type": ctype, "User-Agent": "stock-upload/1"}, method=method)
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code < 500 and e.code != 429:
                sys.exit(f"{op}: HTTP {e.code} {e.read()[:300]}")
            err = e
        except OSError as e:
            err = e
        time.sleep(2 ** i)
    sys.exit(f"{op}: gagal selepas 5 cubaan: {err}")


def upload(mp4, metas):
    name = os.path.basename(mp4)
    vid = re.fullmatch(r"[A-Za-z]+-(.+)-4K60\.mp4", name)[1]
    m = metas[vid]
    own = list(dict.fromkeys(k.strip().lower() for k in m["keywords"]))
    assert len(own) >= 20, f"{vid}: {len(own)} keyword khusus sahaja, perlu 20"
    kw = list(dict.fromkeys(own + GENERIC[:5] + POOL["X2" if vid[0] == "X" and int(vid[1:5]) > 500 else vid[0]] + GENERIC))
    assert len(kw) >= SS_KW, f"{vid}: {len(kw)} keyword sahaja, perlu {SS_KW}"
    assert len(m["title"]) <= 200, f"{vid}: tajuk melebihi 200 aksara"
    p = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=width,height,r_frame_rate,nb_read_packets", "-of", "json", mp4]))["streams"][0]
    assert (p["width"], p["height"], p["r_frame_rate"], p["nb_read_packets"]) == (3840, 2160, "60/1", "600"), f"{name}: format salah {p}"
    th = subprocess.check_output(["ffmpeg", "-v", "error", "-i", mp4, "-frames:v", "1", "-vf", "scale=12:8:flags=area,format=rgb24", "-f", "rawvideo", "-"]).hex()
    crc = 0
    with open(mp4, "rb") as f:
        while b := f.read(1 << 20):
            crc = zlib.crc32(b, crc)
    stem = name[:-4]
    with tempfile.TemporaryDirectory() as t:
        pv, jpg = os.path.join(t, "p.mp4"), os.path.join(t, "p.jpg")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-vf", "scale=1280:-2", "-r", "30", "-an", "-c:v", "libx264", "-crf", "25", "-preset", "fast", "-movflags", "+faststart", pv,
                        "-vf", "scale=960:-2", "-frames:v", "1", "-update", "1", "-q:v", "4", jpg], check=True)
        for f, ext, ct in ((pv, ".mp4", "video/mp4"), (jpg, ".jpg", "image/jpeg")):
            call("PUT", "small", open(f, "rb").read(), ct, key=f"preview/{stem}{ext}")
    meta = dict(title=m["title"], kwa=", ".join(kw[:ADOBE_KW]), kws=", ".join(kw[:SS_KW]), cata=str(m["adobe"]), cats=m["shutterstock"], crc=f"{crc:08x}", th=th)
    c = call("POST", "create", json.dumps({"name": name, "meta": meta}).encode(), "application/json")

    def part(n):
        with open(mp4, "rb") as f:
            f.seek((n - 1) * PART)
            return call("PUT", "part", f.read(PART), key=c["key"], id=c["id"], n=n)
    n = -(-os.path.getsize(mp4) // PART)
    with ThreadPoolExecutor(3) as ex:
        parts = list(ex.map(part, range(1, n + 1)))
    call("POST", "done", json.dumps(parts).encode(), "application/json", key=c["key"], id=c["id"])
    print("OK", c["key"], f"{os.path.getsize(mp4) / 1e6:.1f} MB", flush=True)


a = argparse.ArgumentParser()
a.add_argument("mp4", nargs="*"); a.add_argument("--meta"); a.add_argument("--page", action="store_true"); a.add_argument("--list", nargs="?", const="")
a = a.parse_args()
if a.list is not None:
    print(json.dumps(call("POST", "list", b"", b=a.list)))
if a.page:
    call("PUT", "small", open(os.path.join(HERE, "index.html"), "rb").read(), "text/html; charset=utf-8", key="_app/index.html"); print("page OK")
if a.mp4:
    metas = {x["id"]: x for x in json.load(open(a.meta, encoding="utf-8"))}
    for f in a.mp4:
        upload(f, metas)
