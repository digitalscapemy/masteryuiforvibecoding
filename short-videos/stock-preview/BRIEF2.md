# Brief VM siri 2: 50 video stok (satu tema × satu unit)

Unit anda contohnya `medical-03`. Unit n = id `(n-1)*50+1` hingga `n*50`, 3 digit. Tiada orang memantau: jangan tanya soalan, jangan berhenti separuh, jangan guna subagent.

| Tema | Prefix | Folder scene | Nama file |
|---|---|---|---|
| medical | `D` | `src/medical/` | `Medical-D001-…` |
| aidiladha | `K` | `src/aidiladha/` | `Aidiladha-K001-…` |
| finance | `W` | `src/finance/` | `Finance-W001-…` |
| cyber | `Y` | `src/cyber/` | `Cyber-Y001-…` |

**Baca `BRIEF.md` bahagian "Standard scene" dan "Metadata"; semuanya terpakai.** Fail di sini menggantikan bahagian fail, langkah dan wilayah. Kategori Adobe tambahan: 3 Business, 17 Social Issues. Kategori Shutterstock tambahan: Business/Finance, Healthcare/Medical, Signs/Symbols.

## Fail anda sahaja
`remotion/src/<tema>/<ID><Nama>.tsx` (id `D101-HeartEcho` → fail dan export `D101HeartEcho`), `ideas/<unit>.md`, `meta/<unit>.json`, `queue/<unit>.txt`. Jangan ubah alat atau fail VM lain. Jangan commit `.upload-token`, `done.json`, atau node_modules. Jangan buka PR. Jangan padam apa-apa dalam R2.

## Langkah
1. `cd short-videos/stock-preview/remotion && npm ci`
2. **50 idea** dalam `ideas/<unit>.md`: `- <id>: subjek | gerakan | tempat | sudut | teknik | palet | copy space`. Kekal dalam wilayah anda. Minimum 16 teknik, maksimum 4 setiap teknik, maksimum 2 blueprint, 2 neon, 2 benda bergantung. Baca juga `ideas/SEMUA.md` (1000 video siri 1). Commit + push.
3. **Semak bertindih SEBELUM menulis scene.** Tunggu 4 minit selepas push, kemudian `git fetch origin '+refs/heads/stock2-*:refs/remotes/origin/stock2-*'` dan baca `ideas/*.md` semua branch `stock2-*` tema anda (juga tema lain yang berdekatan). Subjek utama sama, walaupun gaya atau warna berbeza = bertindih. Unit bernombor lebih kecil kekal, yang lebih besar ganti; antara tema, urutan medical, aidiladha, finance, cyber. Push versi akhir.
4. Tulis 5–10 scene serentak → `node check.mjs <ids>` → LIHAT setiap `out/<id>.jpg` → baiki. Tambah metadata, tambah id lulus dalam queue. Commit + push setiap 10 scene.
5. Selepas id pertama masuk queue: `nohup node queue.mjs <unit> > queue.log 2>&1 &` (satu sahaja). Ia render + upload, dan cuba semula yang gagal dengan CONC=1. Semasa menulis, jangan jalankan kerja berat serentak yang tak perlu.
6. Selepas 50 ditulis: lihat contact sheet kesemua 50, tulis semula yang sekeluarga. Kemudian tunggu `SIAP 50`. Kalau container restart, mulakan semula queue.mjs. `GAGAL` 3 kali = ringankan scene, buang id dari `failed.json`.
7. Lapor sekali sahaja di akhir (ringkas) sebagai mesej penutup. Tak perlu hantar mesej kepada penyelaras kecuali ada masalah yang menghalang semua VM.

## Kelajuan 4K (punca kebanyakan kegagalan siri 1)
- Jangan guna `mix-blend-mode`, CSS 3D (`perspective`, `translateZ`, `rotateX/Y`), atau `opacity`/filter pada kumpulan besar yang bergerak. Kira unjuran 3D sendiri dan lukis sebagai SVG/canvas.
- Blur: gradient dahulu. Maksimum 2 `feGaussianBlur`, kawasan kecil, objek pegun.
- Canvas: `getContext('2d', {willReadFrequently: true})`. Bawah ~1500 elemen SVG setiap frame.
- `check.mjs` lapor `BERAT` atau `ELAK` = mesti dibaiki sebelum queue.

## Kandungan khas
- Tiada teks, huruf, digit, simbol mata wang ($, €, RM), logo, jenama, bendera negara, orang, muka, tangan, siluet manusia. Skrin guna bar, titik, garis dan ikon. Jam tanpa angka.
- **medical:** JANGAN palang merah atas putih atau bulan sabit merah (lambang dilindungi) dan jangan Star of Life. Guna palang hijau/biru/putih atas warna, atau hati. Tiada darah berlebihan, luka terbuka, mayat atau adegan ngeri. Organ digayakan bersih. Kenderaan generik.
- **aidiladha:** hormat. Haiwan sihat dan tenang; TIADA sembelihan, darah, pisau pada haiwan atau daging mentah yang ngeri. Kaabah boleh digambarkan dengan hormat tanpa orang dan tanpa tulisan pada kiswah. Tiada ayat atau kaligrafi. Beza daripada 500 video Ramadan siri 1.
- **finance:** syiling dan wang kertas generik tanpa simbol, angka atau wajah. Tiada nama bank atau syarikat.
- **cyber:** sudut pertahanan dan kesedaran. Tiada kod boleh baca, tiada jenama OS/app, tiada penggodam bertopeng (itu orang).

## Wilayah medical (perubatan dan kecemasan)
- 01 ambulans dan pengangkutan kecemasan: ambulans, helikopter, bot, dron, siren, jalan, garaj, usungan, laluan
- 02 alat bilik kecemasan dan ICU: defibrilator, monitor, ventilator, infusi, tong oksigen, troli, lampu bedah
- 03 jantung, darah dan salur: organ, sel darah, tekanan darah, ECG, stent, derma darah
- 04 otak, saraf, mata, telinga, deria, tidur, kesihatan mental (metafora)
- 05 paru-paru, pencernaan, buah pinggang, hati, tulang, otot, kulit, gigi
- 06 ubat dan farmasi: kapsul, sirap, kilang, dispenser, herba, balang, bungkusan, titisan
- 07 vaksin, virus, bakteria, imun, wabak, kebersihan, topeng, pencegahan
- 08 makmal, mikroskop, DNA, pengimejan (MRI, X-ray, ultrabunyi), robot bedah, teleperubatan, wearable
- 09 bangunan dan suasana: hospital, klinik, wad, bilik bersalin, pediatrik, veterinar, klinik bergerak, kerusi roda, tongkat, rehabilitasi
- 10 bencana dan pertolongan cemas: kotak kecemasan, banjir, kebakaran, gempa, pusat pemindahan, tali, pelampung, kit survival, isyarat; serta simbol dan corak perubatan abstrak

## Wilayah aidiladha
- 01 kambing dan biri-biri: rupa, baka, kelakuan, kandang, gaya seni berbeza
- 02 lembu, kerbau, unta dan pengangkutannya: lori, padang, pasar haiwan, loceng, tali
- 03 Makkah dan haji: Kaabah, Mina, Arafah, Muzdalifah, Safa-Marwah, Zamzam, batu jamrah, khemah, ihram, bagasi, bas, kereta api
- 04 masjid dan kubah pagi raya: seni bina (berbeza dari siri 1), takbir, pembesar suara, saf, halaman, sejadah
- 05 agihan daging dan kongsi: bungkusan, bakul, peti sejuk, penimbang, van, beg, jiran, dapur jalanan, derma
- 06 masakan: kebab, rendang, sup tulang, briyani, sate, bakar, ketuhar tanah, sos, rempah, periuk (bukan dari siri 1)
- 07 hiasan, kad, belon, bunting, lampu, pintu, hadiah, baju, kuih, permainan haiwan mainan
- 08 lambang dan metafora: ketaatan, korban, padang pasir, bintang, jalan, neraca, pokok, cahaya, gunung, tali
- 09 corak, geometri, jubin, tekstil, papercut, bingkai bertema haiwan dan haji
- 10 kampung dan bandar pagi Aidiladha pelbagai negara tanpa orang: jalan, pasar, dermaga, stesen, rumah, dapur luar

## Wilayah finance (krisis kewangan)
- 01 pasaran jatuh: carta, lilin, papan saham, graf sebagai landskap, gunung, air terjun, roller coaster
- 02 wang dan syiling: runtuh, cair, terbakar, bocor, tenggelam, lubang, pusaran, karat, syiling domino
- 03 hutang dan beban: rantai, bebola besi, bil, kad kredit generik, resit panjang, tali, timbunan, perangkap
- 04 inflasi dan kos sara hidup: troli, bahan bakar, roti, elektrik, belon mengembang, tangga harga, termometer
- 05 bank dan institusi: bangunan retak, peti besi, mesin tunai, tiang, domino bank, penyelamatan
- 06 perumahan dan hartanah: rumah kad, rumah tenggelam, papan tanda kosong, gadai janji, bandar terbiar, pagar
- 07 perniagaan dan kerja: kilang tutup, kedai tutup, kerusi kosong, kotak pejabat, mesin berhenti, rantaian bekalan, kontena
- 08 metafora alam: ribut, aisberg, tsunami, kemarau, gempa, kapal karam, jambatan putus, tebing, paya, musim sejuk
- 09 risiko, dasar dan pemulihan: neraca, kompas, payung, tunas, pelampung, tali keselamatan, papan catur, jambatan dibaiki
- 10 abstrak dan dunia: glob, rangkaian dagangan putus, mata wang digital generik, jam pasir, puzzle, labirin, gear, corak

## Wilayah cyber (krisis keselamatan siber)
- 01 kunci, mangga, kata laluan, kunci fizikal, peti besi digital, biometrik (cap jari tanpa tangan, imbasan)
- 02 malware dan ransomware sebagai makhluk/objek: pepijat, cacing, kuda kayu, virus, fail dikunci, jam detik
- 03 pancingan data dan penipuan: mata kail, umpan, e-mel, topeng objek, laman palsu, kod QR abstrak, telefon
- 04 rangkaian dan pelayan: pusat data, kabel, router, satelit, kabel dasar laut, menara, DDoS sebagai banjir
- 05 kebocoran dan data: paip bocor, titisan data, fail terbang, cloud retak, pangkalan data, sandaran, pemusnah
- 06 pertahanan: perisai, tembok api, istana, robot penjaga, radar, imbasan, vaksin digital, penapis, umpan
- 07 peranti dan IoT: telefon, laptop, kamera, rumah pintar, kereta, jam, bayi monitor, printer, USB
- 08 infrastruktur kritikal: grid elektrik, air, hospital, lapangan terbang, kereta api, kilang, trafik, bank bawah serangan
- 09 bilik operasi dan tindak balas: konsol, penggera, peta ancaman, jejak forensik, kaca pembesar, pemulihan, pasukan robot
- 10 abstrak: enkripsi, mozek data, glitch, blockchain generik, kuantum, AI lawan AI, identiti, privasi, labirin, corak
