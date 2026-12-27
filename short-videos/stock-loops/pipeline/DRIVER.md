# Driver pipeline 1000 video stok (satu larian = satu batch 50 scene)

Arahan pengguna (Mikhail): buat 1000 video baharu, 50 setiap batch, tema EV, AI, Tech, Graduation, Election, Energy, Birthday, Appreciation, Sport. **Jangan tanya pengguna apa-apa. Kalau terhenti, sambung sendiri sampai siap semua 1000.** Ikut langkah di bawah dengan tepat. Semua path mutlak.

```
ROOT  = C:\Projects\Landing Page\masteryui\short-videos\stock-loops
VIDEO = ROOT\video            (projek Remotion; command node/npx/python dijalankan di sini)
PIPE  = ROOT\pipeline         (plan.json, scenes\, rendered\, failed\, ideas\, AGENT-BRIEF.md, log)
OUT   = C:\Projects\Landing Page\masteryui\short-videos\stock-batches\B<n>   (hasil akhir: mp4 + 2 CSV)
```

Bahagian kerja:
- **Render worker**: `VIDEO\render-worker.mjs` (program node, bukan Claude). Ia render batch yang ada `PIPE\scenes\<B>.json`, kemudian tulis `PIPE\rendered\<B>.done`. Ia dimulakan sendiri masa login.
- **Driver (anda)**: tulis scene satu batch melalui 5 agent, semak, kemudian tulis `PIPE\scenes\<B>.json`.

## Langkah

1. **Lock.** Baca `PIPE\driver.lock` kalau ada (JSON `{"batch","started","heartbeat"}`). Kalau `heartbeat` kurang dari 150 minit lalu, driver lain sedang jalan: berhenti terus (jawab satu baris). Kalau tiada atau basi, tulis lock baru dengan masa sekarang. Kemas kini `heartbeat` setiap kali sebelum menunggu agent dan selepas setiap langkah besar.

2. **Pastikan render worker hidup.** Baca pid dalam `PIPE\render-worker.lock`; semak dengan PowerShell `Get-Process -Id <pid>`. Kalau tiada / mati, mulakan secara detached:
   `Start-Process -FilePath cmd.exe -ArgumentList '/c','"C:\Projects\Landing Page\masteryui\short-videos\stock-loops\video\run-worker.cmd"' -WindowStyle Minimized` (penyelia: hidupkan semula worker kalau ia mati; berhenti bila kod 0)

3. **Betulkan kegagalan render.** Kalau ada file dalam `PIPE\failed\` (`<id>.txt` = ralat render), betulkan scene tu (sendiri atau melalui satu agent: baca ralat, betulkan file `src/<slug>/<comp>.tsx`, still + seam OK), kemudian padam `<id>.txt`. Worker cuba semula sendiri.

4. **Pilih batch.** Baca `PIPE\plan.json` (senarai `{batch, slots:[{prefix, slug, from, to}]}`).
   - Batch sasaran = batch pertama yang TIADA `PIPE\scenes\<B>.json`.
   - Kalau tiada (semua scene dah ditulis): kalau semua `PIPE\rendered\<B>.done` ada (20 batch), tulis `PIPE\DONE.md` (ringkasan: jumlah video, folder B2–B21) dan matikan scheduled task `stock-video-pipeline` (tool `update_scheduled_task`, enabled false) kalau tool tu ada. Padam lock, berhenti.
   - **Throttle:** kira batch yang ada `scenes\<B>.json` tetapi belum `rendered\<B>.done`. Kalau ≥ 2, render masih jauh ketinggalan: padam lock, berhenti (larian seterusnya akan sambung).

5. **Tulis scene (5 agent serentak).** Untuk setiap slot batch sasaran:
   - Id sedia ada slot = entri dalam `VIDEO\src\<slug>\index.ts` dengan prefix sama dan nombor dalam julat `from`–`to` (id baru 3 digit, contoh `A021-...`). Slot lengkap kalau ada 10 id, setiap satu ada file `.tsx` dan entri dalam `ROOT\meta\<slug>.json`.
   - Untuk setiap slot yang belum lengkap, lancarkan satu agent (subagent_type general-purpose, `run_in_background: true`) dengan prompt:
     > Baca dan ikut `C:\Projects\Landing Page\masteryui\short-videos\stock-loops\pipeline\AGENT-BRIEF.md`. Tema: slug `<slug>`, prefix `<P>`. Tulis id `<P><from 3 digit>` hingga `<P><to 3 digit>` (10 video) untuk batch `<B>`. Id dalam julat yang DAH ADA (jangan tulis semula, lengkapkan baki sahaja): `<senarai atau tiada>`.
   - Tunggu semua agent siap (anda akan dimaklumkan; jangan poll). Kemas kini heartbeat.

6. **Semak batch (50 id).** Kumpul id setiap slot dari `index.ts` (mesti tepat 10 setiap slot, 50 jumlah). Dalam `VIDEO`:
   - `npx tsc -p .` : tiada ralat untuk file batch ni.
   - setiap id ada entri dalam `ROOT\meta\<slug>.json` (title ≤ 200 aksara, ≥ 20 keyword).
   - `node seam.mjs <50 id>` kemudian `python -I seamdiff.py <50 id>` : semua OK.
   - `node stills.mjs <id slot>` kalau still f150 tiada; contact sheet setiap slot: `python -I sheet.py "out/stills/<P><nnn>*-f150.png" out/sheets/<B>-<slug>.jpg` (glob ikut julat) dan LIHAT dengan Read tool. Tolak kalau ada teks/huruf/logo, orang, objek terpotong, scene kosong/rosak, atau hampir sama dengan scene lain.
   - Ada masalah: hantar agent pembaiki (brief sama + senarai masalah), kemudian semak semula.

7. **Siap batch.** Tulis `PIPE\scenes\<B>.json`: `{"batch": "<B>", "ids": [50 id ikut turutan slot], "written": "<ISO>"}`. Tambah satu baris dalam `PIPE\progress.log`: `<ISO> <B> scenes siap (50)`. Render worker akan render sendiri.

8. Padam `PIPE\driver.lock`. Kalau throttle (langkah 4) membenarkan dan masih ada masa/had penggunaan, boleh ulang dari langkah 4 untuk batch seterusnya dalam larian yang sama; kalau tidak, berhenti. Scheduled task akan panggil semula setiap jam.

## Nota
- Jangan edit `plan.json`, `render-worker.mjs`, `themes.mjs`, `src/lib.tsx`, `src/common`, `src/Root.tsx` atau scene batch yang dah ada `scenes\<B>.json` (kecuali membetulkan kegagalan render, langkah 3).
- Kalau had penggunaan Claude habis di tengah jalan, tiada apa perlu dibuat: larian seterusnya (lepas reset) sambung dari langkah 5 (slot separuh siap dilengkapkan).
- Status cepat: `PIPE\progress.log`, `PIPE\render-worker.log`, folder `PIPE\scenes\` dan `PIPE\rendered\`.
