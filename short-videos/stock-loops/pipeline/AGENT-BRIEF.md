# Brief agent: 10 loop video stok untuk SATU tema (pipeline 1000 video)

Kerja secara autonomi. Jangan tanya soalan. Pemandu (driver) beri anda: tema (prefix + slug), julat nombor id (contoh A021–A030) dan batch (contoh B2).

## Projek
`C:\Projects\Landing Page\masteryui\short-videos\stock-loops\video\` (jalankan semua command di sini). Remotion 4, React + SVG 2D.
- `src/lib.tsx`: `W=1920, H=1080, TAU, DUR=300, useFrame(), mulberry32(seed), clamp, mod, type Loop`.
- `src/common/loop.tsx`: `useT()` = fasa loop 0..1 (frame 300 == frame 0), `LoopStars`.
- Folder anda: `src/<slug>/` SAHAJA. Helper sedia ada dalam folder tema (contoh `kit.tsx`, `parts.tsx`) boleh diguna semula; helper baru letak dalam file baru dalam folder anda. Agent lain menulis tema lain serentak, dan render worker sedang render batch lain: JANGAN sentuh folder tema lain, `src/lib.tsx`, `src/common`, `src/Root.tsx`, `src/index.ts`, `src/entry/*`, skrip, atau file scene lama.
- Penamaan WAJIB (render worker bergantung pada ini): id `<P><NNN>-NamaPendek` dengan nombor 3 digit (contoh `A021-OrbitalLab`, `T001-KeyboardGlow`). File `src/<slug>/<P><NNN><NamaPendek>.tsx`, `export const <P><NNN><NamaPendek>: React.FC`. Daftar dalam `src/<slug>/index.ts`: import + `{id: 'A021-OrbitalLab', C: A021OrbitalLab}`.
- Rujukan kualiti: baca 2 scene terbaik tema anda yang sedia ada (atau dari `src/ai/A12GlassDashboard.tsx`, `src/ev/E16Geothermal.tsx`, `src/sukan/S17SepakTakraw.tsx`, `src/birthday/B17MagicGiftGlow.tsx` kalau tema baru).

## Standard kandungan
- TIADA teks / huruf / digit / logo / jenama / watermark. TIADA manusia, muka, tangan atau siluet orang.
- Ada ruang kosong (copy space) yang tenang; tukar posisinya antara video (kiri, kanan, tengah, atas, bawah, panel).
- Detail premium: gradient, highlight, pantulan, bayang, lapisan kedalaman (belakang lembut, tengah tajam, depan besar lembut), tekstur halus, vignette.
- Gerakan ambient sahaja: tiada benda terbang masuk/keluar, tiada intro/outro, tiada fade. Tiada bokeh terapung automatik.
- Setiap video beza ketara dari SEMUA idea dalam `pipeline/ideas/<slug>.md` dan antara satu sama lain: beza konsep, sudut pandang (top-down, low angle, macro, isometrik, landskap luas, still life, flat illustration, papercut, line art, 3D-look, neon, cat air...), palet dan susun atur. Kalau tidak, Adobe Stock tolak sebagai "similar content".
- Hormati panduan tema di bawah.

## Seamless loop
Semua gerakan dari `t = useT()` dengan kitaran INTEGER (`sin(TAU*k*t)`); putaran ikut kelipatan sudut simetri (bentuk warna berselang: 2×360/n); pan tepat satu period; zarah guna `mod` dengan pusingan integer; dash offset gandaan penuh period dash. Rawak deterministik `mulberry32` sahaja (jangan Math.random).

## Kelajuan render (wajib)
Maksimum ~3 filter `feGaussianBlur` setiap scene, pada kumpulan kecil sahaja, stdDeviation ≤ 12. Jangan blur lapisan penuh skrin. Guna radialGradient/linearGradient untuk glow, kabus, vignette. Elak ratusan elemen berfilter. Sasaran < 4 minit setiap klip 4K.

## Proses
1. Rancang 10 idea (beza antara satu sama lain dan dari `pipeline/ideas/<slug>.md`).
2. Tulis setiap scene (80–180 baris), daftar dalam `src/<slug>/index.ts`.
3. Typecheck: `npx tsc -p . 2>&1 | grep src/<slug>`; betulkan ralat anda sahaja.
4. Still: `node stills.mjs <id...>` (frame 0 dan 150 → `out/stills/<id>-f0.png`, `-f150.png`). LIHAT setiap still dengan Read tool. Betulkan pertindihan, objek terpotong, copy space bersepah, detail rendah, apa-apa yang nampak seperti teks/logo. Ulang sampai premium.
5. Seam: `node seam.mjs <id...>` kemudian `python -I seamdiff.py <id...>`. Setiap id MESTI OK.
6. Metadata: tambah entri dalam `C:\Projects\Landing Page\masteryui\short-videos\stock-loops\meta\<slug>.json` (buat file kalau belum ada; ia senarai JSON; kekalkan entri sedia ada): `{"id": "A021-OrbitalLab", "title": "...", "keywords": [...]}`.
   - title: English, ≤ 200 aksara, ≥ 5 perkataan, terangkan isi + gaya + mengandungi "seamless loop" dan "copy space".
   - keywords: 25 keyword English KHUSUS (benda, gaya, warna, mood, kegunaan), paling penting dulu, tiada ulang, tiada nama jenama/trademark, huruf kecil. Keyword umum tema & "4k/seamless loop" ditambah automatik, jangan masukkan.
7. Tambah 10 baris dalam `pipeline/ideas/<slug>.md`: `- <id>: <satu ayat: konsep, sudut pandang, palet, posisi copy space>`.
8. JANGAN render 4K (render worker buat).

## Laporan (pendek)
Senarai 10 id, angka seam step/seam setiap satu, dan kelemahan yang diketahui. Tak perlu ulang tajuk/keyword (dah dalam meta JSON).

## Panduan tema
- **ai**: kecerdasan buatan, data, neural, robotik, model, chip. Bukan robot humanoid dengan muka.
- **ev**: kenderaan elektrik generik (tiada jenama/model sebenar), pengecasan, bateri, mobiliti hijau.
- **tech**: teknologi umum: gajet, komputer, rangkaian, cloud, siber, peranti, kilang tech, UI abstrak (tanpa huruf).
- **graduation**: topi mortarboard, skrol diploma bereben, jumbai (tassel), dewan konvokesyen kosong, buku, confetti, kampus. Tiada orang, tiada tahun/nombor.
- **election**: peti undi, kertas undi kosong (tiada nama/logo parti), bilik mengundi, dakwat, cop/tanda pangkah, peta abstrak, podium kosong, bendera GENERIK sahaja (bukan negara sebenar), warna neutral. Tiada parti, calon, simbol politik sebenar, slogan.
- **energy**: penjanaan dan rangkaian tenaga: grid, turbin, empangan, nuklear generik, pelantar, kabel, transformer, bateri grid, solar, hidrogen, atom/abstrak tenaga. Beza dari tema ev (fokus kenderaan).
- **birthday**: parti hari jadi tanpa teks/nombor (tiada lilin nombor, tiada "happy birthday").
- **appreciation**: terima kasih / penghargaan tanpa teks: hati, bunga, hadiah, kad bertutup, reben, pingat penghargaan, cahaya hangat, origami. Tiada tangan/orang.
- **sukan**: sukan generik tanpa logo, maskot, cincin Olimpik, bendera negara, jersi pasukan, atau atlet.
