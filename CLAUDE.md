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
freebies/                    lead magnet percuma (PDF cheat sheet)
stock-images/                gambar stok Adobe Stock (Blender, flatlay techpreneur)
vibe-coding-fighter/slides/  slide pengenalan program Vibe Coding Fighter (seluruh program, bukan satu course): satu file index.html, 7 slide, launch config `vcf-slides` → http://localhost:8768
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
| VO (skrip) | `vo.md` | klip c1–c67, 66 klip (tiada c36; c40–c43 = README, c44–c60 = summary + case study; c61–c67 = sambungan klip panjang yang dipecah 1 Dis: c61–c62 card GitHub, c63–c64 agenda, c65–c66 README, c67 summary); ID ElevenLabs dalam `video/.vo-ids.txt` |
| VO (audio) | `video/assets/vo/cNN.mp3` | lepas tukar: `python -I tools/timing.py` |
| Video | `video/` (HyperFrames) | 11 video (01–11), 15.9 minit: 03 termasuk README, 11 = summary + case study + penutup `end`. LEAD 0.8 s, GAP 0.6 s, TAIL 1.4 s (`tools/build.py`) |

**Video dibina DARI slide.** `video/tools/build.py` baca `../slides` dan tulis `compositions/*.html`. Jadi:
1. Edit slide dalam `slides/` (jangan edit `compositions/` terus, ia akan ditimpa).
2. `cd courses/github-power-skills/video && python -I tools/build.py`
3. `python -I tools/export.py --render <no>` untuk render semula lesson tu sahaja (mis. `09`).

Peta scene → klip VO → masa: `tools/scenes.json`, `tools/layout.txt`. Peta lesson → scene: `tools/lessons.json`.
Timing VO masuk ikut `cues/<scene>.js`. Scene terminal `t1`–`t6` dan `end` dibuat tangan dalam `cues/*.html`.
Slide yang bina content guna JS (03C, 03D, 11, 11A–11C): scene dalam `scenes.json` ada `"js": ["<no>"]`, jadi skrip slide dijalankan dalam video dan cue panggil fungsi slide melalui `SJ["<no>"]("nama")`.
Export akhir: `video/export/NN-*.mp4` + `.png` + `youtube.txt`.

Gaya VO: BM, istilah teknikal English, "saya" / "Awak", tulis "file" bukan "fail", tiada caption. Pace MasteryUI (v3, 1 Dis): 123–144 perkataan seminit (sekarang 135), mp3 ElevenLabs raw tanpa tag pace / ffmpeg, satu klip setiap langkah 8–15 s (maks ~22 s). Klip terlalu laju: pendekkan atau tambah koma, jangan perlahankan audio. Versi calm lama dalam `_archive/github-power-skills/vo/calm-2026-11-27/`.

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
| VO (skrip) | `vo.md` | klip c1–c52 ikut susunan main (v3, 1 Dis: dijana semula ikut pace MasteryUI, tanpa tag pace); ID ElevenLabs dalam `video/.vo-ids.txt` |
| VO (audio) | `video/assets/vo/cNN.mp3` | mp3 ElevenLabs terus, tanpa ffmpeg (pace MasteryUI 123–144 perkataan seminit, sekarang 123.1); lepas tukar: `python -I tools/timing.py` |
| Video | `video/` (HyperFrames, pipeline sama dengan kelas GitHub) | 25 scene, 14.7 minit, 8 video. LEAD 0.8 s, GAP 0.6 s, TAIL 1.4 s (`tools/build.py`) |

Contoh tetap sepanjang kelas: domain `sample.com` (bukan lagi sitiscakes), IP `203.0.113.10`, registrar tempatan (jangan sebut nama jenama registrar), VPS + EasyPanel. Butang **PRO** kanan atas = nota developer pro (disorok dalam video).

**Video dibina DARI slide** (sama macam kelas GitHub): `cd courses/cloudflare/video && python -I tools/build.py`, kemudian `python -I tools/export.py --render <no>`. Jangan edit `compositions/`. Cue setiap scene: `cues/<scene>.js`. Page penerangan tambahan `x1`–`x6` (DNS lookup, gelung redirect, cache HIT/MISS, lapisan security, Tunnel, presigned URL) dan `end` dibuat tangan dalam `cues/<id>.html` + `.js`. Peta: `tools/scenes.json`, `tools/lessons.json`, `tools/layout.txt`. Hasil siap (8 mp4 + thumbnail png + `youtube.txt`) dipindah ke `courses/cloudflare/main/` (2 Dis); render baru keluar dalam `video/export/` dan perlu dipindah semula ke `main/`.

**v2 (gaya mengajar, 5 Dis, belum dipilih):** skrip `vo-v2.md` (+ audit `vo-v2-audit.md`), projek `video-v2/` (salinan `video/`; VO 99 bahagian `assets/vo_parts/` disambung guna `tools/join_parts.py`, timing guna `tools/align.py`), hasil `main-v2/` (8 mp4, 22.4 minit). Versi semasa (`vo.md`, `video/`, `main/`) tak disentuh. Upload YouTube/Kites hanya kalau v2 dipilih.

## 4b. Hosting Tools for Vibe Coders (DRAF) — `courses/hosting-tools/`

Fakta & harga: `slide-content.md`. Slide **dijana**: edit teks dalam `slides/tools/data.py` (atau susun atur dalam `slides/tools/build.py`), kemudian `python -I tools/build.py` dari `slides/`. Jangan edit `hosting-slide-*.html` terus, ia akan ditimpa. Deck: launch config `hosting-slides` → http://localhost:8766/hosting-deck.html. Tajuk kelas: "7 Hosting Tools Every Vibe Coder Should Know" (`COURSE` dalam `data.py`). Nombor slide berturutan macam Super Stack: `hosting-slide-00` (cover, nombor tak tertera) hingga `-40`, road map = 01, tiada lagi 01A/01B; dalam `build.py` id dalaman (`00a`, `01d`…) ditukar jadi nombor melalui `ORDER`/`SEQ`. Tiada jalur navigasi bawah slide. Kad bertanda `data-fit` auto-saiz teks ikut ruang (`slides/assets/fit.js`), jadi tak perlu tala saiz font satu-satu. Pembuka: 00 cover (gambar `slides/assets/cover.png`, kalau tiada guna cover HTML), 01 road map (butang lompat ke slide), 02 3 family + banner "pilih SATU, bukan semua", 03 9 soalan. Setiap tool 5 slide (Netlify 04–08 … Dokploy 34–38): apa, pros & cons, framework + scale, kos + resources, sesuai untuk siapa (free, student, pro, SaaS) + app paling kecil / paling power. Penutup: 39 jadual, 40 pilih yang mana. Teks slide "sesuai untuk siapa" dalam `FIT` di `data.py`. Logo sebenar tool: `slides/assets/logos/<key>.svg` (Simple Icons + ikon rasmi Easypanel/Dokploy), muncul di tajuk setiap slide tool, slide 00–02, jadual 39 dan 40.

**Video** (`video/`, HyperFrames, pipeline + gaya sama dengan kelas Cloudflare, dibina DARI slide): VO `vo.md` klip c1–c49, satu klip setiap scene (v2, 1 Dis: pace MasteryUI 125 perkataan seminit, mp3 raw tanpa tag/atempo, setiap klip = bahagian 8–18 s disambung dengan senyap 0.6 s; ID ElevenLabs `video/.vo-ids.txt`, audio lama dalam `assets/vo_calm/`). LEAD 0.8 s, GAP 0.6 s, TAIL 1.4 s (`tools/build.py`). Timing perkataan: `tools/align.py` (faster-whisper, perlu Python yang ada pakej `faster-whisper`), bukan `timing.py`. 50 scene, 9 video, DUA versi (5 Dis): **v1** = `vo.md` + `video/` + `main/` (25.9 minit, versi asal); **v2** = gaya mengajar (c1–c49 ditulis semula 2 Dis ikut `prompts/vo-repair-prompt.md`) dalam `vo-v2.md` + `video-v2/` (tools baca `../vo-v2.md`) + `main-v2/` (65.2 minit). v3 nanti: `vo-v3.md`, `video-v3/`, `main-v3/`. Dalam `video-v2/`: teks + audit per video `tools/vo_new/`, bahagian audio `assets/vo_parts/`, cantum `tools/join_parts.py`, semak cue `tools/check_cues.py`. Salinan lama yang masih ada: `vo-old-2026-12-02.md` (= vo.md), `main/_old/` (= main/ v1) (01 Welcome, 02–08 satu setiap tool, 09 Choose). Page penerangan buatan tangan `x1`–`x7` (satu setiap tool, gaya lain-lain: tangki credit, jam Active CPU, peta edge, bangunan shared, RAM VPS, timbangan kos, Docker Swarm) + `end` dalam `cues/<id>.html` + `.js`. Build: `python -I tools/build.py`, render: `python -I tools/export.py --render <no>`. Fit teks `data-fit` dijalankan dalam video oleh `tools/runtime.js`. Hasil akhir (9 MP4 + thumbnail PNG + `youtube.txt` tajuk/description) disimpan dalam `courses/hosting-tools/main/` (di-gitignore). Render baru keluar di `video/export/` dulu, kemudian pindahkan ke `main/`.

## 4c. Freebies — `freebies/`

`singkatan-vibe-coder/`: PDF "23 Term Wajib Vibe Coder" (6 muka A4, tema hitam; dipotong dari 50 term pada 21 Dis, versi lama dalam `_archive/freebies/singkatan-50-term/`). Teks dalam `GROUPS` di `build.py`, kemudian `python -I build.py` dari folder tu → `cheatsheet.html` + `Singkatan-Vibe-Coder.pdf` (render guna Edge headless, font Inter). Nombor dalam tajuk dikira automatik dari `GROUPS`. Link kelas/Threads di muka akhir: isi URL dalam `LINKS` (masih kosong).

## 5. Video pendek — `short-videos/`

| Video | Folder | Skrip / VO | Status |
|---|---|---|---|
| Stiker material | `stiker-material/video/` (v2, VO ElevenLabs), `video-original/` (suara asal) | `stiker-material/vo.md` | siap |
| Skrill microstock | `skrill-microstock/video/` (`scripts/build.py`, satu `assets/vo/vo.wav`) | `skrill-microstock/plan.md`, logo dalam `plan-assets/` | siap |
| FB ads Vibe Coding Fighter | `vibe-fbads/video/` (render terbaru `v3-60fps`), `video-square/` (belum render) | talking-head, tiada VO ElevenLabs | |
| Remotion test | `remotion-wow/video/` | | eksperimen |
| Trading 3D microstock (10 loop 10 s, 1080p + 4K, tanpa audio) | `trading-3d/video/` (Remotion + `@remotion/three`; scene `src/scenes/SNN*.tsx`; render `node render-all.mjs` → `export/T01…T10-*.mp4`, 4K: `SCALE=2 node render-all.mjs` → `export-4k/*-4K.mp4`) | `trading-3d/plan.md`, konsep Codex `trading-3d/concepts/`, metadata `trading-3d/microstock-metadata.csv` | siap v1 |
| Ucapan Ramadan (10 video, 10 s, landscape 1920×1080 30fps, tanpa audio) | `ramadan-greetings/video/` (Remotion 2D/SVG; scene `src/scenes/RNN*.tsx`, teks English + Arab dalam setiap scene (tiada tahun, tiada nama brand); still: `node stills.mjs [id]` → `out/stills/`, render: `node render-all.mjs [id]` → `export/Ramadan-RNN-*.mp4` (1080p30), 4K 60fps: `node render-4k.mjs [id]` → `export-4k/Ramadan-RNN-*-4K60.mp4` (komposisi `<id>-60`, scale 2; animasi guna `useFrame()` unit 30fps); **siri 2 loop tanpa teks** `L01`–`L40` (L31–L40: pintu riad, dallah, perahu laut, girih timbul, tingkap terbuka, masjid cat air, bulan sabit kristal, menara + burung, balang lilin taman, songket; L21–L30: tingkap kaca warna, rehal + tasbih, kebun kurma fajar, rukyah hilal, masjid Parsi di tasik, pulau terapung, marmar emas, bedug, bunting kertas, bulan sabit bunga; L11–L20 = idea: mashrabiya, iftar flat-lay, pancuran, neon, papercut, koridor gerbang, ketupat, pelita kampung, line art, kubah muqarnas; semak seam: `node seam.mjs <id>`) (seamless 10 s, copy space, ambient sahaja) dalam `src/loops/` (helper `loop.tsx`, `ornate.tsx`, `extra.tsx`), render `node render-4k.mjs L01-LanternGlow …` → `export-4k/Ramadan-L*-4K60.mp4`, preview 720p `node render-preview.mjs <id>`; hasil siap dalam `short-videos/stock-batches/B<n>/` (lihat baris Stock batches); tajuk + keyword dalam `metadata.py` (sumber sahaja); prompt guna semula `prompts/stock-video-loop-prompt.md`; font Google dimuat masa render, perlu internet) | teks dalam setiap scene | siap v1 |
| Loop stok 4 tema (AI, EV & teknologi hijau, temasya sukan, birthday; 10 s 4K60, tanpa teks/audio; sasaran 100 setiap tema) | `stock-loops/video/` (Remotion 2D, satu projek untuk semua tema; scene dalam `src/<ai|ev|sukan|birthday>/<P>NN*.tsx`, didaftar dalam `src/<tema>/index.ts`; id prefix `A`/`E`/`S`/`B` dipeta dalam `themes.mjs`; still: `node stills.mjs <ids>` (bundle satu tema sahaja), seam: `node seam.mjs <ids>` + `python -I seamdiff.py <ids>`, contact sheet: `python -I sheet.py "out/stills/A*-f150.png" out/sheets/ai.jpg`, render: `node render-4k.mjs <ids>` → `export-4k/<Tema>-<id>-4K60.mp4`, kemudian pindah ke `stock-batches/B<n>/`); tajuk + keyword: `ITEMS` dalam `stock-loops/metadata.py` (sumber sahaja; CSV dijana oleh `stock-batches/make_csv.py`) | batch 01 (`P01`–`P10`) + batch 02 (`P11`–`P20`) siap 10 Dis; render 4K batch 02 purata 2.1 minit/video (batch 01: 8.3 minit) sebab blur SVG dikurangkan | siap batch 01–02 |
| **Stock batches** (hasil siap semua video stok, untuk upload Adobe Stock / Shutterstock) | `stock-batches/B<n>/`: satu folder setiap SESI generate, semua tema bercampur, tiada subfolder: mp4 4K60 (di-gitignore) + `adobe-stock-metadata-4k.csv` + `shutterstock-metadata-4k.csv`. B1 = semua 130 video setakat 10 Dis (R01–R10, L01–L40, A/E/S/B 01–20). Sesi baru: buat `B<n+1>`, pindah mp4 dari `export-4k/` kedua-dua projek, tambah tajuk dalam `metadata.py` masing-masing, kemudian `python -I make_csv.py` dari `stock-batches/` (CSV ikut mp4 yang ada dalam folder) | | 130 video dalam B1 |
| **Pipeline 1000 video stok** (berjalan dari 14 Dis, auto sambung) | `stock-loops/pipeline/`: `plan.json` (20 batch B2–B21 × 50; 9 tema berputar: EV, AI, Tech `T`, Graduation `G`, Election `V`, Energy `N`, Birthday, Appreciation `H`, Sport; id baru 3 digit, contoh `A021-…`, `T001-…`), `DRIVER.md` (langkah satu batch, dijalankan scheduled task `stock-video-pipeline` setiap jam), `AGENT-BRIEF.md` (brief agent satu tema × 10), `ideas/<slug>.md` (idea dah guna), `scenes/<B>.json` (50 id lulus semakan), `rendered/<B>.done`, `failed/`, `progress.log`, `render-worker.log`. Skill `/stock-batch` (`.claude/skills/stock-batch/`): `run` satu batch, `status`, `fix`, `force`, `B<n>`. Render: `stock-loops/video/render-worker.mjs` (node sendiri, auto mula masa login melalui `Startup\stock-render-worker.cmd`, satu instance, tahan PC dari tidur melalui `keep-awake.ps1`) render terus ke `stock-batches/B<n>/` + CSV. Tajuk/keyword batch baru: `stock-loops/meta/<slug>.json`. Keyword CSV: Adobe 48, Shutterstock 49 (`make_csv.py` isi dari pool) Berhenti lepas B5 (arahan user 14 Dis): task dimatikan, `pipeline/stop-after.txt` = `B5` buat render worker keluar sendiri. | | B2–B5 (200 video), B6–B21 ditangguh |
| **Video stok baru (mulai 31 Dis: 500 Agrofarm `F###` + 500 Ramadan `M###`)** | Semua dalam `stock-preview/`. `BRIEF.md` = cara kerja setiap VM + wilayah idea, `IDEAS.md` = peraturan "tiada idea ulang" + Batch 1. 10 batch × 100 (50 F + 50 M), dibuat 31 Dis oleh 20 sesi cloud. Projek `remotion/` (`npm ci`; scene `src/<agrofarm|ramadan>/<ID><Nama>.tsx`, tiada daftar manual): `node check.mjs <ids>` (still, seam, kesamaan), `node queue.mjs <batch>` (render 4K + upload). Per batch: `ideas/`, `meta/`, `queue/`. `upload.py` → R2 bucket `stock-videos`; worker `stock-video-preview` (`https://stock-video-preview.digitalscapeventure.workers.dev`, perlu kata laluan) = satu tab setiap batch + butang ZIP (MP4 + CSV, distrim terus). `worker.js` = salinan kod live; `index.html` dikemas dengan `upload.py --page`; status: `upload.py --list`. Token dalam `.upload-token` (di-gitignore; hilang = tukar secret `UPLOAD_TOKEN` pada worker) | | 1000 video siap dalam R2 (31 Dis), sumber semua batch dah digabung |
| **Video stok siri 2 (mulai 31 Dis: 2000 video)** | Sistem sama dalam `stock-preview/`, brief `BRIEF2.md` (wilayah idea + peraturan 4K). 4 tema × 500: Perubatan `Medical-D###` (Batch 11–15), Aidiladha `Aidiladha-K###` (16–20), Krisis kewangan `Finance-W###` (21–25), Krisis siber `Cyber-Y###` (26–30). 40 unit × 50 (`medical-01` … `cyber-10`), branch `stock2-<unit>`, `node queue.mjs <unit>` (`ORDER=rev` = VM pembantu mula dari hujung). Elak rupa produk berjenama (Lego, Rubik, Tetris, Space Invaders, Monopoly, Windows). Cache `remotion/node_modules/.cache` membesar sampai ~50 GB: padam bila disk penuh | | 2000 video siap dalam R2 (1 Jan 2027 pagi) |
| **Video stok siri 3 (mulai 1 Jan 2027: 7000 video)** | Sistem sama dalam `stock-preview/`, brief `BRIEF3.md`. 7 tema × 1000, id 4 digit: `Sport-P####` event golf/pickleball/badminton/larian/basikal, 200 setiap sukan (Batch 31–40), `Party-C####` (41–50), `Festive-X####` Christmas 0001–0500 + CNY 0501–1000 (51–60), `NewYear-N####` 2028 (61–70), `SuperAI-Z####` (71–80), `Agrofarm-G####` (81–90), `Interface-U####` UI/hosting/cloud (91–100). 140 unit × 50 (`sport-01` … `interface-20`), 35 VM, branch `stock3-<tema>-<a>-<b>`; semak idea bertindih: `python3 ideas/dup.py <unit>` Semakan: loop `frame akhir → frame 0` diuji pada fail 4K, tiada nama jenama dalam tajuk/keyword | | 7000 video siap dalam R2 (2 Jan 2027 pagi), jumlah keseluruhan 10,000 (100 batch × 100) |
| Bulan 3D loop (10 s, 1920×1080 30fps, tanpa audio) | `moon-loop/video/` (Blender 5.3 headless, semua scene dalam `scene.py`: bulan prosedural + kawah voronoi, bintang berkelip, bloom compositor; still: `blender -b -P scene.py -- --still 150`, render: `blender -b -P scene.py -- --samples 64` → `frames/`, ffmpeg → `export/Moon-Loop-1080p30.mp4`; preview kasar: `-- --samples 8 --scale 50 --out preview_frames` → `preview.mp4`; `moon-loop.blend` dijana semula setiap kali, edit `scene.py` bukan .blend) | | siap v1 |
| AI bot balas WhatsApp bini (square, lawak) | `bini-ai-bot/video/` (HyperFrames; edit `CHAT` dalam `scripts/build.py` + gaya dalam `scripts/index.tpl.html`, kemudian `python -I scripts/build.py`; jangan edit `index.html` terus) | dialog dalam `CHAT`; VO `bini-ai-bot/vo.md` (Mikhail = bot/narator, Aisyah = bini), `video/assets/vo/` | siap v3 (VO dipendekkan, 68.6 s), `export/AI-Bot-Balas-Bini-square-VO.mp4` |
| **Zomeo**: siri ilmu + fakta bercerita (9:16, TikTok/Reels/Shorts + Threads) | projek berasingan di `C:\Projects\Video\Zomeo` (ada `CLAUDE.md` sendiri), bukan dalam repo ini | `ref/rujukan-agro-buff.md` di sana | baru mula |

## 5b. Gambar stok — `stock-images/`

`techpreneur-flatlay/`: 50 gambar flatlay 3D tema techpreneur untuk Adobe Stock (Blender 5.3 headless, Cycles; semua prop dibina dengan kod, BUKAN AI generatif, jadi tak perlu tanda "generative AI"). Font OFL/Apache sahaja (Poppins, Montserrat, Inter, Roboto, Kalam, Bebas Neue, Anton, Cascadia), jangan guna font "personal/demo". Fail: `lib.py` (bahan, prop `P_*`, UI skrin, latar, cahaya, susun atur), `concepts.py` (50 konsep: setiap satu tulisan + hero + latar + palet + cahaya + nisbah sendiri, supaya tak kena flag "similar content"), `render.py`. Render: `blender -b --factory-startup -P render.py -- [--ids 1,5-9] [--scale 20 --samples 12 --out render_preview]` → `render/TP##-<slug>.jpg` (4K: L 3840×2560, P 2560×3840, S 3200×3200, W 3840×2160; render penuh 50 ≈ 87 minit, purata 105 s, TP09 grid paling lama ~10 minit). Cahaya dikalibrasi: `calibrate.py` → `light_meas.json` (view transform Standard, permukaan albedo a ≈ a×0.9). Semakan kesamaan: `python simcheck.py render` (dHash + histogram warna, had 0.70). Contact sheet: `python sheet.py render out.jpg 5 [ids]`. Metadata: `python make_csv.py` → `adobe-stock-metadata.csv` (kategori 3 Business / 19 Technology) + `shutterstock-metadata.csv` (kategori Business/Finance, Technology, Objects; illustration = yes). Folder `render*/` di-gitignore.

## 6. Maskot 3D horn-ball — `assets/horn-ball/`

Maskot oren bertanduk dalam Three.js (badan + tanduk satu bentuk SDF, ukuran dari `ref/reference.png` melalui `tools/measure.py` → `tools/apply.py`). Semua kod dalam `app.js` (+ `style.css`); page nipis: `index.html` (dengan logo media sosial), `plain.html` (tanpa logo), `loop.html` (animasi 15 s looping, square; ekspresi biasa / senyum "^ ^" / mata love, tanpa lompat dan tanpa ubah saiz). Preview: launch config `horn-ball` → http://localhost:8771/loop.html. Render: `npm install` sekali, kemudian `node tools/render.mjs` dari folder tu → `export/horn-ball-loop-1080-60fps.mp4` (Edge headless + ffmpeg, frame-exact, 2x supersample). Latar hitam: `node tools/render.mjs --bg 000000` → `export/horn-ball-loop-1080-60fps-black.mp4` (preview: `loop.html?bg=000000`). `node_modules/`, `export/`, `_backup/` di-gitignore.

## Prompt repair VO
`prompts/vo-repair-prompt.md`: prompt copy-paste untuk tulis semula VO mana-mana video ikut gaya mengajar (umum bahagian, penanda point, tiada jargon, intonasi ikut tanda baca).
`prompts/stock-video-loop-prompt.md`: prompt video stok loop (isi tajuk + kuantiti sahaja), standard kualiti siri Ramadan loop.
`prompts/vo-upgrade-pace-style.md`: prompt satu kelas untuk upgrade pace (123–144 wpm, senyap 0.4 s, tiada atempo, had durasi) dan cara bercakap gaya cikgu.

## Jangan edit
- `_archive/`, `renders/`, `export/` (hasil render), `OpenMontage/` (repo luar).
- Folder `video/`, `videos/`, `_archive/`, `OpenMontage/` di-gitignore; skrip, slide dan thumbnail masuk git.

## Isu diketahui
- Render HyperFrames tersangkut di "GPU: browser GPU (auto-detect)" tanpa kemajuan: langkah lint (`renderSetupWorker.js lint`) diletak priority idle, jadi bila CPU penuh (CapCut, DJI Studio, Defender) ia tak jalan langsung. Jalankan loop PowerShell yang set `PriorityClass=Normal` pada semua proses `node` setiap 0.7 s semasa render, atau tutup app berat dulu.
- Nama file export ikut kedudukan dalam `lessons.json` (01, 02…) + `file[3:]`, bukan medan `no`. Jadi lesson `no: "00"` jadi `01-Welcome-...mp4`. Ini normal. Tanpa `--render`, export skip lesson yang file dia dah ada.
- Python `http.server` (preview slide) boleh bagi slide lama dari cache browser; reload dengan `?v=` kalau edit tak nampak.
