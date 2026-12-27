# -*- coding: utf-8 -*-
"""Jana cheat sheet "23 Term Wajib Vibe Coder" (HTML + PDF).

Edit teks dalam GROUPS di bawah, kemudian dari folder ni:
    python -I build.py
Output: cheatsheet.html dan Singkatan-Vibe-Coder.pdf (dirender guna Edge / Chrome headless).
"""
import html
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

# Link di muka akhir: (label, teks kecil, url). Url kosong = item tak dipaparkan.
# Link boleh diklik dalam PDF.
LINKS = [
    ("Kelas Mastering UI for Vibe Coding", "Bina UI yang nampak pro dengan AI", ""),
    ("Kelas GitHub Power Skills", "Repo, commit, branch dan PR untuk vibe coder", ""),
    ("Kelas Cloudflare Gatekeeper", "Domain, DNS, SSL dan security untuk app awak", ""),
    ("Threads", "Tip vibe coding setiap minggu", ""),
]

# (singkatan, maksud penuh, maksud BM, contoh ayat)
GROUPS = [
    {
        "key": "plan", "name": "Plan & Rupa", "color": "#4BF03C",
        "intro": "Term yang keluar masa awak rancang app dan susun apa yang user nampak.",
        "items": [
            ("MVP", "Minimum Viable Product",
             "Versi paling ringkas app yang dah boleh digunakan dan diuji oleh user sebenar.",
             "Buat MVP dulu: login, satu feature utama, bayaran. Yang lain kemudian."),
            ("PRD", "Product Requirements Document",
             "Dokumen yang terangkan app ni buat apa, untuk siapa, dan feature apa. Bagi AI baca sebelum mula code.",
             "Baca PRD.md dulu, kemudian bina feature pertama sahaja."),
            ("UI / UX", "User Interface / User Experience",
             "UI ialah rupa app. UX ialah pengalaman user bila guna app tu.",
             "UI cantik, tapi UX teruk: butang bayar susah nak cari."),
            ("CTA", "Call To Action",
             "Butang atau ayat yang suruh orang buat sesuatu.",
             "Tukar CTA jadi \u2018Cuba percuma 7 hari\u2019."),
            ("SEO", "Search Engine Optimization",
             "Usaha supaya website senang dijumpai di Google.",
             "Tambah meta title dan description pada setiap page untuk SEO."),
        ],
    },
    {
        "key": "ai", "name": "AI & Tool", "color": "#B98CFF",
        "intro": "Otak AI yang awak guna, dan tool tempat awak bekerja dengannya setiap hari.",
        "items": [
            ("AI", "Artificial Intelligence",
             "Sistem komputer yang boleh buat kerja yang biasanya perlukan otak manusia.",
             "Tambah feature AI untuk ringkaskan review pelanggan."),
            ("LLM", "Large Language Model",
             "Model AI yang faham dan tulis teks serta code. Otak di sebalik ChatGPT, Claude dan Gemini.",
             "Pilih LLM yang murah untuk chatbot FAQ, yang power untuk tulis code."),
            ("MCP", "Model Context Protocol",
             "Cara standard untuk sambung AI ke tool lain macam Gmail, database atau Figma.",
             "Pasang MCP Supabase supaya Claude boleh baca table terus."),
            ("IDE", "Integrated Development Environment",
             "App untuk tulis, baca dan jalankan code.",
             "Contoh: VS Code, Cursor."),
            ("CLI", "Command Line Interface",
             "Guna tool dengan menaip arahan dalam terminal, bukan klik butang.",
             "Install Vercel CLI, kemudian taip vercel deploy."),
            ("PR", "Pull Request",
             "Permintaan di GitHub untuk gabungkan code dari satu branch ke branch utama, selepas disemak.",
             "Buat branch baru, siapkan feature, kemudian buka PR."),
        ],
    },
    {
        "key": "dev", "name": "Code & Data", "color": "#4FA8FF",
        "intro": "Term yang AI guna bila terangkan code. Faham ni, prompt awak terus jadi lebih tepat.",
        "items": [
            ("HTML / CSS", "HyperText Markup Language / Cascading Style Sheets",
             "HTML ialah isi dan struktur page. CSS ialah warna, saiz dan susun atur.",
             "Jangan ubah HTML, baiki CSS untuk paparan mobile sahaja."),
            ("API", "Application Programming Interface",
             "Cara satu app minta data atau hantar arahan kepada app lain.",
             "Sambung API Stripe untuk terima bayaran kad."),
            ("SDK", "Software Development Kit",
             "Set tool dan code siap daripada sesebuah servis, supaya senang guna API dia.",
             "Guna SDK Supabase, jangan tulis fetch sendiri."),
            ("JSON", "JavaScript Object Notation",
             "Format teks yang paling biasa digunakan app untuk hantar data.",
             "Pulangkan senarai produk dalam bentuk JSON."),
            ("SQL", "Structured Query Language",
             "Bahasa untuk baca dan ubah data dalam database.",
             "Tulis SQL untuk senaraikan order bulan ni."),
            ("CRUD", "Create, Read, Update, Delete",
             "Empat operasi asas untuk data: tambah, baca, ubah, padam.",
             "Buat CRUD penuh untuk table produk."),
        ],
    },
    {
        "key": "host", "name": "Hosting & Security", "color": "#32E6E2",
        "intro": "Di mana app awak di-host, siapa yang urus server, dan macam mana data user dijaga.",
        "items": [
            ("VPS", "Virtual Private Server",
             "Server maya yang awak sewa. Install, setup dan jaga semuanya sendiri.",
             "Contoh: DigitalOcean Droplet, Hetzner Cloud."),
            ("PaaS", "Platform as a Service",
             "Awak hantar code, platform yang uruskan server, SSL dan deploy.",
             "Contoh: Vercel, Netlify, Render."),
            ("BaaS", "Backend as a Service",
             "Database, login dan storage siap pakai. Awak fokus pada app.",
             "Contoh: Supabase, Firebase."),
            ("SaaS", "Software as a Service",
             "App siap guna atas internet, biasanya bayar langganan. Ini yang ramai vibe coder bina dan jual.",
             "Contoh: Notion, Canva."),
            ("ENV", "Environment Variables",
             "Tempat simpan API key dan password di luar code, biasanya dalam file .env.",
             "Pindahkan API key ke .env dan masukkan .env dalam .gitignore."),
            ("RLS", "Row Level Security",
             "Peraturan dalam database yang tentukan baris data mana setiap user boleh baca atau ubah.",
             "Hidupkan RLS supaya user nampak order dia sendiri sahaja."),
        ],
    },
]

N = sum(len(g["items"]) for g in GROUPS)
TITLE = f"{N} Term Wajib Vibe Coder"

CSS = r"""
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #000; }
body { font-family: Inter, system-ui, sans-serif; color: #E8E8EC;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; padding: 15mm 14mm 12mm; position: relative;
  overflow: hidden; page-break-after: always; display: flex; flex-direction: column;
  background: #000; }
.page:last-child { page-break-after: auto; }
.glow { position: absolute; width: 140mm; height: 140mm; border-radius: 50%;
  top: -70mm; right: -50mm; background: radial-gradient(circle, var(--c) 0%, transparent 65%);
  opacity: .16; pointer-events: none; }
.foot { margin-top: auto; padding-top: 5mm; display: flex; justify-content: space-between;
  font-size: 7.5pt; color: #6E6E78; letter-spacing: .04em; }
.foot b { color: #B9B9C2; font-weight: 600; }

/* cover */
.cover { --c: #4BF03C; }
.cover .kicker { font-size: 9pt; font-weight: 600; letter-spacing: .22em; color: #4BF03C;
  text-transform: uppercase; margin-top: 18mm; }
.cover h1 { font-size: 46pt; line-height: 1.02; font-weight: 700; color: #fff;
  letter-spacing: -.02em; margin-top: 6mm; }
.cover h1 em { font-style: normal; color: #4BF03C; }
.cover .sub { font-size: 12.5pt; line-height: 1.5; color: #B9B9C2; margin-top: 7mm; max-width: 150mm; }
.chips { display: flex; flex-wrap: wrap; gap: 2.4mm; margin-top: 11mm; max-width: 170mm; }
.chip { font-size: 10pt; font-weight: 700; color: #fff; padding: 2mm 3.6mm; border-radius: 2mm;
  border: .35mm solid #2A2A30; background: #0E0E11; }
.toc { margin-top: 14mm; display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm 6mm; }
.toc div { display: flex; align-items: baseline; gap: 3mm; padding: 3.5mm 4mm;
  border-left: 1mm solid var(--c); background: #0B0B0E; border-radius: 0 2mm 2mm 0; }
.toc .n { font-size: 9pt; font-weight: 700; color: var(--c); }
.toc .t { font-size: 11pt; font-weight: 600; color: #fff; flex: 1; }
.toc .k { font-size: 8.5pt; color: #8A8A94; }
.how { margin-top: 10mm; padding: 5mm 6mm; border: .35mm dashed #33333A; border-radius: 3mm;
  font-size: 9.5pt; line-height: 1.55; color: #B9B9C2; }
.how b { color: #fff; }

/* group page */
.head { display: flex; align-items: flex-end; justify-content: space-between; gap: 8mm;
  padding-bottom: 5mm; border-bottom: .35mm solid #222228; }
.head .no { font-size: 9pt; font-weight: 700; letter-spacing: .22em; color: var(--c); text-transform: uppercase; }
.head h2 { font-size: 27pt; font-weight: 700; color: #fff; letter-spacing: -.015em; margin-top: 2mm; }
.head p { font-size: 9.5pt; line-height: 1.5; color: #9A9AA4; max-width: 82mm; text-align: right; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; margin-top: 7mm; }
.card:last-child:nth-child(odd) { grid-column: 1 / -1; }
.card { background: #0C0C0F; border: .35mm solid #1F1F25; border-radius: 3mm; padding: 6mm 6mm 6.2mm;
  display: flex; flex-direction: column; break-inside: avoid; }
.card .ab { font-size: 25pt; font-weight: 700; color: var(--c); letter-spacing: -.01em; line-height: 1; }
.card .full { font-size: 9.5pt; font-weight: 600; color: #fff; margin-top: 1.8mm; letter-spacing: .01em; }
.card .mean { font-size: 11pt; line-height: 1.5; color: #C9C9D1; margin-top: 3.2mm; }
.card .ex { font-size: 10pt; line-height: 1.5; color: #9A9AA4; margin-top: 3.6mm; padding-left: 3mm;
  border-left: .7mm solid var(--c); font-style: italic; }
/* muka hosting ada tangga, jadi kad dipadatkan */
.host .grid { gap: 3.6mm; margin-top: 5mm; }
.host .card { padding: 4.2mm 5mm 4.4mm; }
.host .card .ab { font-size: 20pt; }
.host .card .mean { font-size: 10pt; margin-top: 2.2mm; }
.host .card .ex { font-size: 9.2pt; margin-top: 2.4mm; }
.host .tip { margin-top: 4mm; }

.tip { margin-top: 5mm; padding: 4mm 5mm; border-radius: 3mm; background: #0C0C0F;
  border: .35mm solid var(--c); font-size: 10.5pt; line-height: 1.5; color: #C9C9D1; }
.tip b { color: var(--c); }

/* ladder */
.ladder { margin-top: 6mm; display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.5mm; align-items: end; }
.step { border-radius: 2.5mm 2.5mm 0 0; padding: 3mm 3.2mm; background: #0C0C0F;
  border: .35mm solid #1F1F25; border-bottom: 1mm solid var(--c); }
.step b { display: block; font-size: 13pt; color: var(--c); }
.step span { display: block; font-size: 8pt; line-height: 1.4; color: #B9B9C2; margin-top: 1mm; }
.step i { display: block; font-size: 7.5pt; color: #6E6E78; font-style: normal; margin-top: 1.2mm; }
.ladder-cap { display: flex; justify-content: space-between; font-size: 7.8pt; color: #6E6E78; margin-top: 1.8mm; }

/* quick list */
.quick { --c: #4BF03C; }
.qcols { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm 9mm; margin-top: 8mm; }
.qg { break-inside: avoid; margin-bottom: 4.5mm; }
.qg h3 { font-size: 9.5pt; letter-spacing: .16em; text-transform: uppercase; color: var(--c);
  padding-bottom: 1.4mm; border-bottom: .35mm solid #222228; margin-bottom: 1.6mm; }
.qg div { display: flex; gap: 2mm; font-size: 10.5pt; line-height: 1.4; padding: 1.5mm 0; }
.qg div b { color: #fff; min-width: 27mm; font-weight: 700; }
.qg div span { color: #A9A9B2; }
.end { margin-top: 9mm; padding: 5mm 6mm; border-radius: 3mm; background: #0C0C0F;
  border: .35mm solid #4BF03C; font-size: 10pt; line-height: 1.55; color: #C9C9D1; }
.end b { color: #fff; }
.links { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; margin-top: 3.5mm; }
.links a { display: block; text-decoration: none; padding: 3.4mm 4.2mm; border-radius: 2.5mm;
  background: #0C0C0F; border: .35mm solid #26262C; }
.links a b { display: block; font-size: 9.5pt; color: #fff; }
.links a span { display: block; font-size: 8pt; color: #9A9AA4; margin-top: .8mm; }
.links a i { display: block; font-size: 8pt; font-style: normal; color: #4BF03C; margin-top: 1.4mm;
  word-break: break-all; }
"""

TIPS = {
    "plan": "<b>Tip prompt:</b> mulakan projek baru dengan PRD ringkas dan minta AI bina MVP sahaja. "
            "Skop yang kecil lebih senang untuk AI siapkan dengan betul.",
    "ai": "<b>Tip kerja:</b> minta AI buat perubahan besar dalam branch baru dan buka PR. "
          "Awak boleh semak dulu sebelum ia masuk ke code utama.",
    "dev": "<b>Tip prompt:</b> \u201cBuat CRUD untuk table orders guna SDK Supabase, pulangkan JSON\u201d jauh lebih "
           "tepat daripada \u201cbuat sistem order\u201d.",
    "host": "<b>Semak sebelum launch:</b> API key ada dalam .env, .env tak masuk GitHub, dan RLS hidup "
            "untuk setiap table yang app boleh capai terus dari browser.",
}

LADDER = [
    ("VPS", "Awak urus server, database dan app"),
    ("PaaS", "Host urus server, awak urus app"),
    ("BaaS", "Host urus database dan login"),
    ("SaaS", "Semua dah siap, awak cuma guna"),
]


def e(s):
    return html.escape(s, quote=False)


def foot(n):
    return (f'<div class="foot"><span><b>{e(TITLE)}</b></span>'
            f'<span>{n}</span></div>')


def cover():
    chips = "".join(f'<span class="chip">{e(i[0])}</span>'
                    for g in GROUPS for i in g["items"])
    toc = "".join(
        f'<div style="--c:{g["color"]}"><span class="n">{i + 1:02d}</span>'
        f'<span class="t">{e(g["name"])}</span><span class="k">{len(g["items"])} term</span></div>'
        for i, g in enumerate(GROUPS))
    return f"""
<section class="page cover"><div class="glow"></div>
  <div class="kicker">Cheat sheet percuma</div>
  <h1>{N} Term Wajib<br><em>Vibe Coder</em></h1>
  <p class="sub">Term yang paling kerap keluar bila awak bina app dengan AI.
  Yang betul-betul wajib sahaja. Setiap satu ada maksud penuh, maksud mudah dalam BM dan contoh ayat sebenar.</p>
  <div class="chips">{chips}</div>
  <div class="toc">{toc}</div>
  <div class="how"><b>Cara guna:</b> baca sekali dari depan, kemudian simpan muka surat terakhir
  (senarai pantas) sebagai rujukan. Bila AI guna term yang awak tak pasti, buka semula PDF ni.</div>
  {foot("01")}
</section>"""


def card(item):
    ab, full, mean, ex = item
    # "Contoh: ..." ialah senarai tool, bukan ayat sebenar, jadi tiada tanda petik
    ex_html = e(ex) if ex.startswith("Contoh:") else f"\u201c{e(ex)}\u201d"
    return (f'<div class="card"><div class="ab">{e(ab)}</div><div class="full">{e(full)}</div>'
            f'<div class="mean">{e(mean)}</div><div class="ex">{ex_html}</div></div>')


def group_page(i, g, page_no):
    extra = ""
    if g["key"] == "host":
        steps = "".join(
            f'<div class="step" style="padding-top:{3 + k * 4}mm"><b>{a}</b><span>{e(b)}</span></div>'
            for k, (a, b) in enumerate(LADDER))
        extra = (f'<div class="ladder">{steps}</div>'
                 '<div class="ladder-cap"><span>\u2190 lebih kawalan, lebih kerja</span>'
                 '<span>lebih senang, kurang kawalan \u2192</span></div>')
    tip = f'<div class="tip">{TIPS[g["key"]]}</div>' if g["key"] in TIPS else ""
    cards = "".join(card(it) for it in g["items"])
    return f"""
<section class="page {g['key']}" style="--c:{g['color']}"><div class="glow"></div>
  <div class="head"><div><div class="no">Bahagian {i + 1:02d}</div><h2>{e(g['name'])}</h2></div>
  <p>{e(g['intro'])}</p></div>
  {extra}
  <div class="grid">{cards}</div>
  {tip}
  {foot(f"{page_no:02d}")}
</section>"""


def links_html():
    items = [(a, b, u) for a, b, u in LINKS if u]
    if not items:
        return ""
    cards = "".join(
        f'<a href="{html.escape(u)}"><b>{e(a)}</b><span>{e(b)}</span>'
        f'<i>{e(u.split("://", 1)[-1].rstrip("/"))} →</i></a>'
        for a, b, u in items)
    return f'<div class="links">{cards}</div>'


def quick_page(page_no):
    cols = ""
    for g in GROUPS:
        rows = "".join(f'<div><b>{e(a)}</b><span>{e(f)}</span></div>' for a, f, *_ in g["items"])
        cols += f'<div class="qg" style="--c:{g["color"]}"><h3>{e(g["name"])}</h3>{rows}</div>'
    return f"""
<section class="page quick"><div class="glow"></div>
  <div class="head"><div><div class="no">Rujukan</div><h2>Senarai Pantas</h2></div>
  <p>Semua {N} term dalam satu muka. Print atau screenshot, letak tepi skrin.</p></div>
  <div class="qcols">{cols}</div>
  <div class="end"><b>Dah faham semua term ni? Sekarang bina sesuatu.</b> Mula dengan PRD satu muka surat,
  minta AI bina MVP, deploy, dan dapatkan pelanggan pertama awak.</div>
  {links_html()}
  {foot(f"{page_no:02d}")}
</section>"""


def build():
    pages = [cover()]
    for i, g in enumerate(GROUPS):
        pages.append(group_page(i, g, len(pages) + 1))
    pages.append(quick_page(len(pages) + 1))
    doc = (f'<!doctype html><html lang="ms"><head><meta charset="utf-8"><title>{e(TITLE)}</title>'
           f'<style>{CSS}</style></head><body>{"".join(pages)}</body></html>')
    out = os.path.join(HERE, "cheatsheet.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(doc)
    return out


def find_browser():
    for p in (r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
              r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
              r"C:\Program Files\Google\Chrome\Application\chrome.exe"):
        if os.path.exists(p):
            return p
    sys.exit("Edge / Chrome tak dijumpai")


def render(src):
    pdf = os.path.join(HERE, "Singkatan-Vibe-Coder.pdf")
    tmp = os.path.join(HERE, "_tmp.pdf")
    url = "file:///" + src.replace("\\", "/").replace(" ", "%20")
    subprocess.run([find_browser(), "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={tmp}", url], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not os.path.exists(tmp):
        sys.exit("Render gagal: browser tak hasilkan PDF")
    try:
        os.replace(tmp, pdf)
    except PermissionError:
        sys.exit(f"PDF lama tengah dibuka dalam app lain, tutup dulu. Versi baru ada di {tmp}")
    return pdf


if __name__ == "__main__":
    src = build()
    print("HTML:", src)
    if "--html" not in sys.argv:
        print("PDF :", render(src))
