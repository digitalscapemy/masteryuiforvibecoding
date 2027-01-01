"""Cari idea bertindih. python3 ideas/dup.py <unit> [unit...]   contoh: sport-01 sport-02
Banding idea unit anda dengan SEMUA idea: folder ini + branch stock2-*/stock3-* di origin + idea pipeline lama.
Cetak pasangan paling serupa. Skor tinggi = baca kedua-duanya; subjek utama sama = ganti."""
import collections, glob, math, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
g = lambda *a: subprocess.run(["git", *a], capture_output=True, text=True).stdout
g("fetch", "-q", "origin", "+refs/heads/stock3-*:refs/remotes/origin/stock3-*")
T = {}
def baca(f, s):
    for l in s.splitlines():
        m = re.match(r"[-*|\s`]*([A-Z]\d{3,4})-(\w+)`?[:\s|]*(.*)", l)
        if m: T[m[1]] = (m[2], m[3].split("|")[0].strip(), f)
for f in glob.glob("*.md") + glob.glob("../../stock-loops/pipeline/ideas/*.md"): baca(os.path.basename(f)[:-3], open(f, encoding="utf-8").read())
P = "short-videos/stock-preview/ideas/"
for r in g("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/stock3-*").split():
    for f in g("ls-tree", "-r", "--name-only", "--full-tree", r, P).split():
        u = os.path.basename(f)[:-3]
        if re.fullmatch(r"(sport|party|festive|newyear|superai|agro|interface)-\d\d", u) and not os.path.exists(u + ".md"): baca(u, g("show", f"{r}:{f}"))
W = {k: {w[:6] for w in re.findall(r"[a-z]{4,}", (re.sub(r"([A-Z])", r" \1", n) + " " + s).lower())} for k, (n, s, _) in T.items()}
df = collections.Counter(w for v in W.values() for w in v); D = lambda s: sum(math.log(len(W) / df[w]) for w in s)
mine = [k for k in T if T[k][2] in sys.argv[1:]]; o = []
for a in mine:
    for b in T:
        if b == a or (b in mine and b < a): continue
        z = W[a] & W[b]
        if z and (s := D(z) / (math.sqrt(D(W[a]) * D(W[b])) or 1)) > .45: o.append((s, a, b))
print(f"{len(T)} idea dibanding, {len(mine)} milik anda, {len(o)} pasangan")
for s, a, b in sorted(o, reverse=True)[:80]: print(f"{s:.2f} {a}-{T[a][0]} [{T[a][1][:60]}] ~ {b}-{T[b][0]} ({T[b][2]}) [{T[b][1][:60]}]")
