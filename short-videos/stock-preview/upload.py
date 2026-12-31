"""Upload video stok siap ke R2 melalui worker preview.

python -I upload.py video.mp4 --meta ../agrofarm/meta.json     (boleh lebih dari satu mp4)
python -I upload.py --page                                     (kemas kini index.html sahaja)

Token: env STOCK_UPLOAD_TOKEN atau file .upload-token (di-gitignore) dalam folder ni.
Nama mp4: <Tema>-<id>-4K60.mp4. meta.json: [{id, title, keywords[], adobe, shutterstock}]. Batch (100 video) dipilih oleh worker.
"""
import argparse, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request, zlib
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
URL = os.environ.get("STOCK_PREVIEW_URL", "https://stock-video-preview.digitalscapeventure.workers.dev")
PART = 32 * 1024 * 1024
ADOBE_KW, SS_KW = 48, 49  # had platform tolak 1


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
    kw = list(dict.fromkeys(k.strip().lower() for k in m["keywords"]))
    assert len(kw) >= SS_KW, f"{vid}: {len(kw)} keyword sahaja, perlu {SS_KW}"
    assert len(m["title"]) <= 200, f"{vid}: tajuk melebihi 200 aksara"
    p = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=width,height,r_frame_rate,nb_read_packets", "-of", "json", mp4]))["streams"][0]
    assert (p["width"], p["height"], p["r_frame_rate"], p["nb_read_packets"]) == (3840, 2160, "60/1", "600"), f"{name}: format salah {p}"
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
    meta = dict(title=m["title"], kwa=", ".join(kw[:ADOBE_KW]), kws=", ".join(kw[:SS_KW]), cata=str(m["adobe"]), cats=m["shutterstock"], crc=f"{crc:08x}")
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
a.add_argument("mp4", nargs="*"); a.add_argument("--meta"); a.add_argument("--page", action="store_true")
a = a.parse_args()
if a.page:
    call("PUT", "small", open(os.path.join(HERE, "index.html"), "rb").read(), "text/html; charset=utf-8", key="_app/index.html"); print("page OK")
if a.mp4:
    metas = {x["id"]: x for x in json.load(open(a.meta, encoding="utf-8"))}
    for f in a.mp4:
        upload(f, metas)
