# masteryui — peta projek

Folder ni pegang 3 kelas (satu masih draf), 1 tutorial dan beberapa video pendek. Setiap projek duduk dalam foldernya sendiri dengan susunan sama: skrip VO `vo.md` (atau `vo-*.md`, `plan.md`), `slides/` atau `deck/`, dan projek video dalam `video/` (atau `videos/`). Sebelum edit, pastikan edit **sumber** (bukan salinan / export / `_archive`).

```
Dockerfile, deploy/          deploy deck kelas UI (kekal di root sebab platform deploy cari Dockerfile di sini)
courses/ui-mastery/          kelas Mastering UI for Vibe Coding (deck dalam deck/)
courses/github-power-skills/ kelas GitHub Power Skills for Vibe Coders
tutorials/wsl-docker/        tutorial WSL + Docker
short-videos/                stiker-material, skrill-microstock, vibe-fbads, remotion-wow
courses/cloudflare/          kelas Cloudflare Gatekeeper for Vibe Coders (DRAF: content, slide, VO + video belum render)
courses/hosting-tools/       video hosting tools (Netlify…Dokploy) untuk kelas beginner (DRAF: content + 41 slide)
_archive/                    versi lama (ignored) — jangan edit, rujukan sahaja
OpenMontage/                 repo luar (ignored)
```

Semua VO: ElevenLabs voice "Mikhail" (`6olOdhsgLdwwt9DbIIyp`), model `eleven_v4`.

## 1. Kelas GitHub Power Skills for Vibe Coders (AKTIF) — `courses/github-power-skills/`

| Apa | Sumber (edit sini) | Nota |
|---|---|---|
| Slide | `slides/github-slide-XX.html` | 25 slide (03C, 03D = README; 11 = summary, 11A–11C = case study), susunan dalam `SLIDES` di `slides/github-deck.html` |
| Deck (tayang) | `slides/github-deck.html` | preview: launch config `github-slides` → http://localhost:8765/github-deck.html |
| Shared CSS/JS slide | `slides/assets/` (`base.css`, `base.js`, `dock.css`, `slide-no.js`) | lepas edit: `python tools/inline.py` dari `slides/` |
| VO (skrip) | `vo.md` | klip c1–c60 (tiada c36; c40–c43 = README, c44–c60 = summary + case study); ID ElevenLabs dalam `video/.vo-ids.txt` |
| VO (audio) | `video/assets/vo/cNN.mp3` | lepas tukar: `python -I tools/timing.py` |
| Video | `video/` (HyperFrames) | 11 video (01–11): 03 termasuk README, 11 = summary + case study + penutup `end` |

**Video dibina DARI slide.** `video/tools/build.py` baca `../slides` dan tulis `compositions/*.html`. Jadi:
1. Edit slide dalam `slides/` (jangan edit `compositions/` terus, ia akan ditimpa).
2. `cd courses/github-power-skills/video && python -I tools/build.py`
3. `python -I tools/export.py --render <no>` untuk render semula lesson tu sahaja (mis. `09`).

Peta scene → klip VO → masa: `tools/scenes.json`, `tools/layout.txt`. Peta lesson → scene: `tools/lessons.json`.
Timing VO masuk ikut `cues/<scene>.js`. Scene terminal `t1`–`t6` dan `end` dibuat tangan dalam `cues/*.html`.
Slide yang bina content guna JS (03C, 03D, 11, 11A–11C): scene dalam `scenes.json` ada `"js": ["<no>"]`, jadi skrip slide dijalankan dalam video dan cue panggil fungsi slide melalui `SJ["<no>"]("nama")`.
Export akhir: `video/export/NN-*.mp4` + `.png` + `youtube.txt`.

Gaya VO: BM, istilah teknikal English, "saya" / "Awak", tulis "file" bukan "fail", tiada caption.

## 2. Kelas Mastering UI for Vibe Coding (SIAP, Nov 2–4) — `courses/ui-mastery/`

| Apa | Sumber |
|---|---|
| Deck kelas | `courses/ui-mastery/deck/index.html` (satu file besar) + `deck/login.html` + gambar `deck/slides/01, 02, 21, 22.png` |
| Thumbnail | `courses/ui-mastery/thumbnails/NN-*.png` |
| Skrip video | `courses/ui-mastery/vo-draft.md` (rujukan) dan `videos/NN-*/VO.md` (sumber per video) |
| Video | `courses/ui-mastery/videos/01-welcome` … `20-ui-debugging`, helper `videos/_kit/` (`build.py`, `kit.js`, `index.tpl`, `AGENT-BRIEF.md`) |
| Deploy | `Dockerfile` + `deploy/` (nginx, password `DECK_PASSWORD`). `Dockerfile` di root COPY dari `courses/ui-mastery/deck/`. Kalau alih deck lagi, kemas `Dockerfile` sekali. |

Video ambil slide terus dari `deck/index.html`: dalam folder video, `python -I ../_kit/build.py` (video 05: `python -I build.py`). Jangan tukar `data-name` section tanpa kemas `video.json`.
Gaya VO: "Coach" + "Awak"; jangan guna "elemen", "lega", "bekas"; jangan sebut tab "AI Prompt"; nombor ditulis dalam perkataan.

## 3. Tutorial WSL + Docker — `tutorials/wsl-docker/`

| Video | Build (dalam `video/`) | Skrip / VO |
|---|---|---|
| WSL + Docker | `python -I build.py` → `export/WSL-Docker-VO.mp4` (`vo/vNN.mp3`) | `vo.md` |
| Sambungan Docker | `python -I build.py sambungan_cfg.py` → `export/Sambungan-Docker-VO.mp4` (`vo/sNN.mp3`) | `vo-sambungan.md` |
| Intro WSL | `video/intro/` (HyperFrames, launch config `wsl-intro`), guna `v01b.mp3` | sedang dibuat |

`export/WSL-Docker-Full-VO.mp4` = dua video di atas digabung. Sumber rakaman: `video/src/wsl-docker-original.mp4` (salinan dari `Downloads/WSL Dockers.mp4`), sambungan: `video/src/sambungan-blur.mp4`.
Versi VO yang dipakai: `v08b`, `v13b` (`v08`, `v13` lama dalam `_archive/`). `v01` dalam video penuh, `v01b` dalam intro.

## 4. Kelas Cloudflare Gatekeeper for Vibe Coders (DRAF) — `courses/cloudflare/`

| Apa | Sumber (edit sini) | Nota |
|---|---|---|
| Content | `slide-content.md` (v4.1, fakta disemak 25 Nov 2026) | 4 part: Domain & DNS, Proxy & SSL, Security, R2 cloud storage (tiada bahagian email). Fokus: Cloudflare di DEPAN app (VPS + EasyPanel), bukan host app di Cloudflare |
| Slide | `slides/cf-slide-XX.html` | 19 slide (00–09 + A–D, 00 = cover, 01 = agenda, 02 = apa itu Cloudflare + servis, 08 = case study "The real setup", 09 = checklist). Bar bawah = "Remember" sahaja (AI Prompt dibuang), content 324–916px, susunan dalam `SLIDES` di `slides/cf-deck.html`. Setiap slide layout lain-lain |
| Deck (tayang) | `slides/cf-deck.html` | launch config `cloudflare-slides` → http://localhost:8767/cf-deck.html |
| Shared CSS/JS | `slides/assets/` (`base.css` tema hitam-oren, `dock.css`, `cf.js` ikon + butang PRO, `base.js`, `slide-no.js`) | lepas edit: `python -I tools/inline.py` dari `slides/` |
| VO (skrip) | `vo.md` | klip c1–c52 ikut susunan main (v2, 26 Nov: ditulis semula untuk slide baru, rentak tenang, tag `[calm, unhurried pace]`); ID ElevenLabs dalam `video/.vo-ids.txt` |
| VO (audio) | `video/assets/vo/cNN.mp3` | klip ElevenLabs diperlahankan 8% (`atempo=0.92`) + senyap awal dibuang; lepas tukar: `python -I tools/timing.py` |
| Video | `video/` (HyperFrames, pipeline sama dengan kelas GitHub) | 25 scene, 15.6 minit, 8 video. Jeda antara klip 1.0 s (`GAP` dalam `tools/build.py`) |

Contoh tetap sepanjang kelas: domain `sample.com` (bukan lagi sitiscakes), IP `203.0.113.10`, registrar tempatan (jangan sebut nama jenama registrar), VPS + EasyPanel. Butang **PRO** kanan atas = nota developer pro (disorok dalam video).

**Video dibina DARI slide** (sama macam kelas GitHub): `cd courses/cloudflare/video && python -I tools/build.py`, kemudian `python -I tools/export.py --render <no>`. Jangan edit `compositions/`. Cue setiap scene: `cues/<scene>.js`. Page penerangan tambahan `x1`–`x6` (DNS lookup, gelung redirect, cache HIT/MISS, lapisan security, Tunnel, presigned URL) dan `end` dibuat tangan dalam `cues/<id>.html` + `.js`. Peta: `tools/scenes.json`, `tools/lessons.json`, `tools/layout.txt`. Tajuk YouTube: `video/export/youtube.txt`.

## 4b. Hosting Tools for Vibe Coders (DRAF) — `courses/hosting-tools/`

Fakta & harga: `slide-content.md`. Slide **dijana**: edit teks dalam `slides/tools/data.py` (atau susun atur dalam `slides/tools/build.py`), kemudian `python -I tools/build.py` dari `slides/`. Jangan edit `hosting-slide-*.html` terus, ia akan ditimpa. Deck: launch config `hosting-slides` → http://localhost:8766/hosting-deck.html. Tajuk kelas: "7 Hosting Tools Every Vibe Coder Should Know" (`COURSE` dalam `data.py`). Nombor slide berturutan macam Super Stack: `hosting-slide-00` (cover, nombor tak tertera) hingga `-40`, road map = 01, tiada lagi 01A/01B; dalam `build.py` id dalaman (`00a`, `01d`…) ditukar jadi nombor melalui `ORDER`/`SEQ`. Tiada jalur navigasi bawah slide. Kad bertanda `data-fit` auto-saiz teks ikut ruang (`slides/assets/fit.js`), jadi tak perlu tala saiz font satu-satu. Pembuka: 00 cover (gambar `slides/assets/cover.png`, kalau tiada guna cover HTML), 01 road map (butang lompat ke slide), 02 3 family + banner "pilih SATU, bukan semua", 03 9 soalan. Setiap tool 5 slide (Netlify 04–08 … Dokploy 34–38): apa, pros & cons, framework + scale, kos + resources, sesuai untuk siapa (free, student, pro, SaaS) + app paling kecil / paling power. Penutup: 39 jadual, 40 pilih yang mana. Teks slide "sesuai untuk siapa" dalam `FIT` di `data.py`. Logo sebenar tool: `slides/assets/logos/<key>.svg` (Simple Icons + ikon rasmi Easypanel/Dokploy), muncul di tajuk setiap slide tool, slide 00–02, jadual 39 dan 40.

**Video** (`video/`, HyperFrames, pipeline + gaya sama dengan kelas Cloudflare, dibina DARI slide): VO `vo.md` klip c1–c49, satu klip setiap scene (ID ElevenLabs `video/.vo-ids.txt`, atempo 0.92, gap 1 s). Timing perkataan: `tools/align.py` (faster-whisper, perlu Python yang ada pakej `faster-whisper`), bukan `timing.py`. 50 scene, 23.9 minit, 9 video (01 Welcome, 02–08 satu setiap tool, 09 Choose). Page penerangan buatan tangan `x1`–`x7` (satu setiap tool, gaya lain-lain: tangki credit, jam Active CPU, peta edge, bangunan shared, RAM VPS, timbangan kos, Docker Swarm) + `end` dalam `cues/<id>.html` + `.js`. Build: `python -I tools/build.py`, render: `python -I tools/export.py --render <no>`. Fit teks `data-fit` dijalankan dalam video oleh `tools/runtime.js`. Tajuk YouTube: `video/export/youtube.txt`.

## 5. Video pendek — `short-videos/`

| Video | Folder | Skrip / VO | Status |
|---|---|---|---|
| Stiker material | `stiker-material/video/` (v2, VO ElevenLabs), `video-original/` (suara asal) | `stiker-material/vo.md` | siap |
| Skrill microstock | `skrill-microstock/video/` (`scripts/build.py`, satu `assets/vo/vo.wav`) | `skrill-microstock/plan.md`, logo dalam `plan-assets/` | siap |
| FB ads Vibe Coding Fighter | `vibe-fbads/video/` (render terbaru `v3-60fps`), `video-square/` (belum render) | talking-head, tiada VO ElevenLabs | |
| Remotion test | `remotion-wow/video/` | | eksperimen |

## Jangan edit
- `_archive/`, `renders/`, `export/` (hasil render), `OpenMontage/` (repo luar).
- Folder `video/`, `videos/`, `_archive/`, `OpenMontage/` di-gitignore; skrip, slide dan thumbnail masuk git.

## Isu diketahui
- Nama file export ikut kedudukan dalam `lessons.json` (01, 02…) + `file[3:]`, bukan medan `no`. Jadi lesson `no: "00"` jadi `01-Welcome-...mp4`. Ini normal. Tanpa `--render`, export skip lesson yang file dia dah ada.
- Python `http.server` (preview slide) boleh bagi slide lama dari cache browser; reload dengan `?v=` kalau edit tak nampak.
