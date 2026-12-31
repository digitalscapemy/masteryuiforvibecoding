# Brief VM: 50 video stok (satu tema × satu batch)

Kerja autonomi hingga 50 video ada dalam R2. Tiada orang memantau: jangan tanya soalan, jangan berhenti separuh. Anda dapat `BATCH`, contoh `batch-03-ramadan`. Batch n: id `(n-1)*50+1` hingga `n*50`, prefix `F` (agrofarm) atau `M` (ramadan), 3 digit. Sasaran masa: siap dalam 6 jam, maksimum 10 jam.

## Fail anda (jangan sentuh yang lain)
- `short-videos/stock-preview/remotion/src/<agrofarm|ramadan>/<ID><Nama>.tsx`, contoh id `F051-MudBuffalo` → fail dan export `F051MudBuffalo`
- `short-videos/stock-preview/ideas/<BATCH>.md`, `meta/<BATCH>.json`, `queue/<BATCH>.txt`
- Jangan ubah alat (`*.mjs`, `upload.py`, `worker.js`, `lib.tsx`), `CLAUDE.md`, `IDEAS.md`, atau scene VM lain. VM lain bekerja serentak di branch lain.
- Jangan sekali-kali commit atau cetak `.upload-token`. Jangan buka PR. Jangan padam apa-apa dalam R2.

## Mula
```
cd short-videos/stock-preview/remotion && npm ci
nohup node queue.mjs <BATCH> > queue.log 2>&1 &
```
`queue.mjs` render 4K + upload setiap id dalam `queue/<BATCH>.txt` satu demi satu, sambil anda menulis scene lain. Selamat dimulakan semula: ia tengok R2 dulu. Kalau container restart, semak prosesnya (`pgrep -f queue.mjs`) dan mulakan semula. Jangan jalankan dua serentak.

## Langkah
1. **Idea.** Baca `IDEAS.md` (peraturan + idea Batch 1 yang dah diambil), wilayah anda di bawah, dan untuk Ramadan senarai L/R lama: `grep -oE '"[RL][0-9]+-[A-Za-z]+' ../../ramadan-greetings/metadata.py`. Tulis 50 idea dalam `ideas/<BATCH>.md` (Batch 1: guna senarai dalam `IDEAS.md`): `- <id>: subjek | gerakan | tempat | sudut | teknik | palet | copy space`. Semak: tiada dua idea yang sama subjek, minimum 14 teknik visual berbeza, maksimum 5 setiap teknik, maksimum 3 yang subjek utamanya matahari/bulan. Kekal dalam wilayah anda. Commit + push.
2. **Tulis 5 scene serentak** (70–160 baris setiap satu), kemudian `node check.mjs <5 id>`. LIHAT `out/<id>.jpg` setiap satu dengan Read. Baiki yang lemah, semak semula. Biasanya 1 pusingan pembaikan cukup; kalau idea tak jadi selepas 3 pusingan, ganti idea.
3. Tambah metadata 5 id tu, kemudian baru tambah id dalam `queue/<BATCH>.txt` (satu baris satu id). Hanya id yang lulus.
4. Commit + push setiap 5 scene (container boleh hilang bila-bila masa). Semak `tail queue.log`; ada `GAGAL` → baca ralat, baiki, buang id dari `failed.json`.
5. Ulang hingga 50. Setiap 10 scene, lihat contact sheet semua scene anda (`out/*-0.png`) dan tulis semula yang nampak sekeluarga.
6. Tunggu queue `SIAP 50`, kemudian lapor: bilangan dalam R2, idea yang diganti, kelemahan yang diketahui.

## Standard scene
- `import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib'`. `useT()` = fasa 0..1 untuk 10 saat. `wave(t, k, ph)` = sin dengan k INTEGER kitaran. Rawak hanya `mulberry32`. Setiap komponen dibuat dalam fail sendiri. Rujukan tahap detail (bukan untuk disalin susun aturnya): `src/agrofarm/F001CattlePasture.tsx`.
- Loop bersambung: semua gerakan berkala integer; putaran ikut sudut simetri; pan/dash tepat satu period; zarah `mod 1` dengan pusingan integer, muncul/hilang dengan skala atau opacity 0 di hujung.
- **Gerakan mesti nampak dan ada makna** untuk subjeknya (menuang, menenun, berputar, membuka, menetas), bukan sekadar getar halus. Objek pejal sentiasa bersambung secara fizikal: tangkai ke buah, tali ke loceng, kaki ke tanah.
- Komposisi: satu fokus jelas, kedalaman 3 lapis, cahaya ada arah, bayang sentuh, tekstur halus, dan ruang kosong yang tenang untuk teks. Bentuk mudah dikenali dalam 1 saat.
- Teknik bebas: SVG 2D, isometrik, papercut, line art, kolaj, cat air (gradient), pixel art, low-poly, blueprint, neon, claymation-look, stained glass, mozek, bordir, ukiran kayu, risograph, exploded view, keratan rentas, makro, top-down, siluet, CSS 3D transform, canvas 2D deterministik.
- TIADA: teks/huruf/digit/tulisan Arab, logo, jenama, watermark, orang, muka, tangan, siluet manusia, bendera negara. Mushaf boleh, tulisannya tidak.
- Kelajuan: maksimum 3 `feGaussianBlur` pada kumpulan kecil (stdDeviation ≤ 12); guna gradient untuk glow. `check.mjs` lapor `LAMBAT` → kurangkan. Tiada gambar, font atau URL luar.
- `check.mjs` lapor `MUNGKIN SERUPA`: lihat kedua-duanya. Sama susun atur/subjek → tulis semula. Hanya warna latar yang dekat → terima.

## Metadata (`meta/<BATCH>.json`, senarai JSON)
`{"id","title","keywords","adobe","shutterstock"}`. `title`: English, 70–200 aksara, terangkan isi + gaya, ada "seamless loop" dan "copy space". `keywords`: 22–26 keyword English khusus kepada video tu, huruf kecil, tiada jenama; selebihnya diisi automatik. `adobe`: 1 Animals, 2 Buildings, 4 Drinks, 7 Food, 8 Graphic Resources, 10 Industry, 11 Landscapes, 14 Plants and Flowers, 15 Culture and Religion, 16 Science, 19 Technology, 20 Transport. `shutterstock`: tepat 2 daripada Abstract, Animals/Wildlife, Backgrounds/Textures, Buildings/Landmarks, Food and drink, Holidays, Industrial, Nature, Objects, Religion, Science, Technology, Transportation, Vintage; dipisah koma tanpa ruang.

## Wilayah agrofarm
- 01: senarai F002–F050 dalam `IDEAS.md` (F001 dah siap)
- 02: haiwan ternakan dan unggas selain yang ada dalam Batch 1: kerbau, kuda, keldai, arnab, llama, angsa, ayam belanda, puyuh, burung unta, rusa, babi tidak; anak haiwan, tingkah laku, kandang, kelulut
- 03: buah tropika dan buah iklim lain, kebun buah, bunga jadi buah, belahan buah, jus dan jeruk
- 04: sayur, ubi, herba, rempah, bunga komersial, tanaman gentian (kapas, jut)
- 05: bijirin dan kekacang: padi, gandum, sorgum, soya, kacang; tanam, tuai, jemur, giling, simpan
- 06: jentera, alat tangan, bengkel, kenderaan dan bangunan ladang
- 07: akuakultur dan air: ikan, udang, tiram, rumpai laut, garam, empangan, parit, pam, hujan tadahan
- 08: agritech: sensor, satelit, robot, makmal, tisu kultur, genetik, tenaga ladang, data abstrak
- 09: tanah, mikrob, kulat, serangga, pendebungaan, cuaca, kompos, ekosistem, makro biologi
- 10: hiliran: kilang makanan, pembungkusan, logistik, pasar, dapur ladang, perayaan tuaian, corak dan abstrak agro

## Wilayah Ramadan
- 01: senarai M001–M050 dalam `IDEAS.md`
- 02: makanan dan minuman iftar, sahur dan raya dari pelbagai negara (bukan yang ada dalam Batch 1)
- 03: seni bina Islam dunia: setiap video negara, gaya, bahagian bangunan dan sudut yang berbeza
- 04: kraf: tekstil, batik, sulaman, seramik, kayu, logam, kaca, kulit, buku, proses membuatnya
- 05: geometri, corak, pembinaan matematik, mozek, abstrak
- 06: langit dan masa: astronomi, navigasi, jam, kalendar tanpa angka, rukyah, alat saintifik
- 07: alam dan perjalanan: gurun, oasis, sungai, laut, gunung, salji, unta, burung, kucing, kapal
- 08: kehidupan bandar dan kampung tanpa orang: bazar, dapur, lorong, kedai, kenderaan, pelabuhan, tradisi negara
- 09: objek ibadah, amal dan rumah: still life, sejadah, wuduk, sedekah, wangian, jenis lampu yang belum ada
- 10: raya dan eksperimen: hadiah, sampul, permainan, bunga api, kuih raya, mainan, kinetik, claymation, pixel, neon
