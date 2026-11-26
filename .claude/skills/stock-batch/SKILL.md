---
name: stock-batch
description: Pipeline 1000 video stok loop (Remotion 4K60, tanpa teks/audio, B2–B21 × 50). Guna bila user taip /stock-batch, atau minta "jalan batch seterusnya", "sambung pipeline stok", "status video stok", "berapa video dah siap", "betulkan video stok gagal", atau tambah tema/batch video stok baru.
---

# /stock-batch — pipeline video stok

Semua fakta pipeline ada dalam file projek. Skill ni hanya pintu masuk; JANGAN salin peraturan dari sini, baca sumbernya.

```
ROOT  = C:\Projects\Landing Page\masteryui\short-videos\stock-loops
PIPE  = ROOT\pipeline     DRIVER.md (langkah satu batch), AGENT-BRIEF.md (brief agent), plan.json, scenes\, rendered\, failed\, progress.log, render-worker.log
VIDEO = ROOT\video        Remotion; render-worker.mjs, seam.mjs, seamdiff.py, stills.mjs, sheet.py
OUT   = C:\Projects\Landing Page\masteryui\short-videos\stock-batches\B<n>   (mp4 + adobe-stock-metadata-4k.csv + shutterstock-metadata-4k.csv)
```

## Pilih mod ikut argumen

| Argumen | Buat |
|---|---|
| (kosong) / `run` | Jalankan satu batch: baca `PIPE\DRIVER.md` dan ikut langkah 1–8 tepat-tepat (lock, worker hidup, betulkan `failed\`, pilih batch + throttle, 5 agent, semak, tulis `scenes\<B>.json`, lepas lock). Jangan tanya user. |
| `status` | Laporan sahaja, tiada perubahan (lihat bawah). |
| `fix` | Langkah 2–3 DRIVER.md sahaja: hidupkan render worker kalau mati, betulkan scene dalam `PIPE\failed\`. |
| `force` | Sama macam `run` tetapi abaikan throttle (langkah 4) — guna bila user minta tulis batch walaupun render ketinggalan. Lock tetap dihormati. |
| `B<n>` | Sasarkan batch tu (mesti ikut turutan plan; kalau batch sebelum belum ada `scenes\`, beritahu dan buat yang awal dulu). |

## Mod `status`

Kumpul dan lapor dalam satu jadual ringkas:
- `scenes\*.json` (batch ditulis), `rendered\*.done` (batch siap render), jumlah mp4 dalam setiap `OUT\B*` (B2–B21) berbanding 50.
- Worker: pid dalam `PIPE\render-worker.lock` hidup? (`Get-Process -Id`). 5 baris terakhir `render-worker.log` (kadar purata saat/video dari baris `ok`).
- `driver.lock` ada? (driver lain sedang jalan kalau heartbeat < 150 min).
- `failed\` kosong?
- Anggaran masa siap = baki video × purata saat/video.
- Scheduled task `stock-video-pipeline` aktif? (`list_scheduled_tasks` kalau tool ada).

## Peraturan tetap (ringkas; sumber penuh dalam AGENT-BRIEF.md)

- 10 s seamless loop, 3840×2160 60fps (komposisi `<id>-60`, scale 2), tanpa teks/huruf/nombor/logo/jenama/orang/tangan, ada copy space.
- Render laju: ≤3 `feGaussianBlur` kecil (stdDev ≤12), guna gradient.
- Keyword CSV: Adobe tepat 48, Shutterstock tepat 49 (`stock-batches\make_csv.py` isi dari pool). Tajuk/keyword sumber: `ROOT\meta\<slug>.json`.
- Satu batch = satu folder rata `B<n>`, tiada subfolder.
- Jangan edit `plan.json`, `render-worker.mjs`, `themes.mjs`, `src/lib.tsx`, `src/common`, `src/Root.tsx`, atau scene batch yang dah ada `scenes\<B>.json` (kecuali betulkan kegagalan render).

## Tambah tema / batch baru (di luar 1000 asal)

Bila user minta tema baru: tambah prefix huruf baru dalam `VIDEO\themes.mjs`, folder `VIDEO\src\<slug>\index.ts` + `src\entry\<slug>.ts`, import dalam `src\index.ts`, tema dalam `ROOT\metadata.py` (`THEMES`: kategori Adobe + Shutterstock), pool keyword dalam `make_csv.py` (`POOL`), dan fail `pipeline\ideas\<slug>.md`. Kemudian tambah batch dalam plan melalui `pipeline\make_plan.py` (jangan ubah batch yang dah ditulis). Tanya user dulu untuk perubahan plan ini — hanya untuk tambahan, bukan untuk menjalankan 1000 asal.

## Akhir

Bila semua 20 batch ada `rendered\*.done`: tulis `PIPE\DONE.md`, matikan scheduled task `stock-video-pipeline`, dan beritahu user "dah siap semua" dengan jumlah video dan folder B2–B21.
