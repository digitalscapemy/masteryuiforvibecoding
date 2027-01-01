# Brief VM siri 3: 200 video stok (satu tema, 4 unit × 50)

Tiada orang memantau: jangan tanya soalan, jangan berhenti separuh, jangan guna subagent. Unit n = id `(n-1)*50+1` hingga `n*50`, **4 digit** (`sport-03` = P0101–P0150).

| Tema | Unit | Prefix | Folder scene | Nama file |
|---|---|---|---|---|
| Golf, pickleball, badminton, larian, basikal (event) | `sport-01`…`20` | `P` | `src/sport/` | `Sport-P0001-…` |
| Confetti, birthday, majlis, celebration | `party-01`…`20` | `C` | `src/party/` | `Party-C0001-…` |
| Christmas (01–10), Chinese New Year (11–20) | `festive-01`…`20` | `X` | `src/festive/` | `Festive-X0001-…` |
| Tahun Baru 2028 | `newyear-01`…`20` | `N` | `src/newyear/` | `NewYear-N0001-…` |
| Super Intelligence | `superai-01`…`20` | `Z` | `src/superai/` | `SuperAI-Z0001-…` |
| Agro farm | `agro-01`…`20` | `G` | `src/agro/` | `Agrofarm-G0001-…` |
| User interface, hosting, cloud | `interface-01`…`20` | `U` | `src/interface/` | `Interface-U0001-…` |

**Baca `BRIEF.md` bahagian "Standard scene" dan "Metadata"; semuanya terpakai** kecuali yang diubah di sini.

## Fail anda sahaja
`remotion/src/<tema>/<ID><Nama>.tsx` (id `P0101-GolfTee` → fail dan export `P0101GolfTee`), `ideas/<unit>.md`, `meta/<unit>.json`, `queue/<unit>.txt`. Jangan ubah alat atau fail VM lain. Repo PUBLIC: jangan commit atau cetak `.upload-token`. Jangan buka PR. Jangan padam apa-apa dalam R2.

## Langkah
1. `cd short-videos/stock-preview/remotion && npm ci`
2. **Idea semua 4 unit dahulu** (200), dalam `ideas/<unit>.md`: `- <id>: subjek | gerakan | tempat | sudut | teknik | palet | copy space`. Nama id = 2–3 kata English yang menamakan SUBJEK. Setiap unit: minimum 16 teknik, maksimum 4 setiap teknik, maksimum 2 blueprint, 2 neon, 2 benda bergantung, 2 sulaman, 2 kaca warna, 2 mozek. Commit + push.
3. **Semak bertindih SEBELUM menulis scene.** Tunggu 5 minit, kemudian `python3 ideas/dup.py <4 unit anda>` (banding dengan 3000 video siap dan semua VM). Subjek utama sama walaupun gaya/warna lain = bertindih. VM unit bernombor lebih kecil kekal; yang lebih besar ganti; dengan video yang dah siap, sentiasa ganti. Ulang hingga bersih, push.
4. Tulis 10 scene, `node check.mjs <10 id>`, LIHAT `out/sheet.jpg`; buka `out/<id>.jpg` hanya untuk yang meragukan. Baiki `BERAT`, `ELAK`, `RALAT`, `SEAM PUTUS` (kecuali gaya stop-motion/pixel yang memang berlangkah). Tambah metadata, tambah id lulus dalam queue, commit + push. Ulang.
5. Selepas id pertama masuk queue: `nohup node queue.mjs <unit> > queue-<unit>.log 2>&1 &`. SATU queue sahaja pada satu masa; bila `SIAP 50`, mulakan unit seterusnya. Kalau container restart, mulakan semula. `GAGAL` 3 kali = ringankan scene, buang id dari `failed.json`.
6. Setiap 50 scene: contact sheet semua, tulis semula yang nampak sekeluarga.
7. Siap semua: `python3 -I ../upload.py --list <batch>` menunjukkan 200 id anda. Mesej penutup ringkas: bilangan, idea diganti, kelemahan. Tak perlu mesej lain kepada penyelaras.

**Jimat token:** jangan baca file besar sepenuhnya, jangan papar semula kod, jangan semak queue berulang (guna satu tunggu latar yang panjang). Tulis beberapa scene dalam satu panggilan.

## Kelajuan 4K
- Jangan guna `mix-blend-mode`, CSS 3D, `opacity`/filter pada kumpulan besar yang bergerak. Kira unjuran 3D sendiri, lukis sebagai SVG/canvas.
- Blur: gradient dahulu. Maksimum 2 `feGaussianBlur`, kawasan kecil, pegun.
- Canvas: `getContext('2d', {willReadFrequently: true})`. Bawah ~1500 elemen SVG setiap frame (confetti banyak = canvas).

## Kandungan
- TIADA orang, muka, tangan, siluet manusia (watak haiwan/robot/objek boleh), logo, jenama, bendera negara, simbol mata wang, teks/huruf/tulisan. Digit hanya seperti di bawah.
- **Stok tolak rupa berjenama:** jangan tiru Lego (bata bertombol), kiub Rubik, Tetris, Space Invaders, Pac-Man, Monopoly, Windows/macOS/iOS/Android, app atau laman sebenar, Oscar, Olimpik (gelang), piala atau trofi sebenar, watak filem/kartun, robot filem, Santa minuman cola, bangunan moden berhak cipta (Opera House Sydney, lampu Eiffel malam, Burj). Mercu tanda lama boleh.
- Kalau copy space tak ada (corak penuh), tajuk jangan sebut "copy space"; tulis "full frame background".
- **sport:** keyword sukan (golf, running, cycling…) mesti anda tulis sendiri; keyword automatik hanya umum. Peralatan dan gelanggang mesti betul: bola pickleball berlubang dan paddle pejal tanpa tali; raket badminton bertali, bulu tangkis 16 bulu; bola golf berlekuk. Gelanggang ikut ukuran sebenar. Papan mata guna titik/bar, bukan digit.
- **party:** mesti sesuai untuk pelbagai majlis; umur pada lilin/belon hanya sekali-sekala dan dilukis sebagai path (1, 18, 21, 50), maksimum 4 setiap unit.
- **festive:** Christmas boleh suasana agama yang hormat (kandang, bintang) tanpa muka. CNY tanpa aksara Cina; corak awan, syiling lubang segi empat, bunga, haiwan zodiak boleh. CNY 2028 = tahun Monyet: maksimum 12 monyet setiap unit 14; unit lain malar segar. Hormat.
- **newyear:** tahun "2028" DIBENARKAN, digit dilukis sendiri sebagai path/bentuk (bukan `<text>`, bukan font). 60% video ada 2028 yang jelas dan betul dibaca (semak: 2-0-2-8, tidak terbalik), setiap satu bahan/pembinaan/gerakan berlainan; 40% tanpa tahun (malar segar). Tajuk DAN keyword ("2028", "new year 2028") sebut tahun hanya bila ia kelihatan; keyword automatik tiada tahun. Countdown 3-2-1 dan jam tanpa angka boleh.
- **superai:** konsep visual asli. Elak klise berulang: maksimum 2 otak bercahaya, 2 muka robot, 2 rangkaian nod setiap unit. Tiada robot filem. Nada kagum, bukan ngeri.
- **agro:** 500 video agrofarm `F###` dah ada. `grep -hE "F[0-9]{3}-" ideas/SEMUA.md` WAJIB dibaca sebelum menulis idea; pilih subjek, spesies, alat, proses dan negara yang belum ada.
- **interface:** UI rekaan sendiri; bar, titik, ikon, tiada tulisan. Jangan ulang video siber `Y###` (pertahanan/serangan); fokus produk, reka bentuk, hosting, cloud.
- Kategori Adobe tambahan: 3 Business, 9 Hobbies and Leisure, 12 Lifestyle, 18 Sports, 21 Travel. Shutterstock tambahan: Sports/Recreation, Business/Finance, Holidays, Signs/Symbols.

## Wilayah sport (fokus EVENT: kejohanan, hari perlumbaan, suasana venue)
Minimum 35 daripada 50 video setiap unit berlatar atau bertema event: venue, garisan mula/penamat, arena, podium, trofi dan pingat generik, lampu, tirai, sepanduk kosong, khemah, papan mata titik, confetti kemenangan, persediaan, siaran, laluan. Tempat duduk penonton kosong atau diisi objek/haiwan, bukan orang.
- 01 golf event: lubang kejohanan, tee pembukaan, pin akhir, grandstand, khemah kelab, papan kedudukan titik, pelbagai iklim dan negara
- 02 golf: gerakan dan fizik dalam saat penentu: putt akhir, hole-in-one, bunker, air, trajektori, drone view
- 03 golf: trofi, pingat, beg, bola, kayu, kereta golf, penyediaan padang, golf malam, mini golf, haiwan bertanding
- 04 golf: poster event, pas masuk, undangan, latar sepanduk, seni retro/papercut/isometrik/corak
- 05 pickleball event: gelanggang kejohanan, dalam dewan, tepi laut, bumbung, malam, garisan dilukis, arena
- 06 pickleball: rali, dink, lob, strobo, mesin bola, match point, fizik tanpa pemain
- 07 pickleball: trofi, peralatan, bahan, kilang, beg, papan mata titik, haiwan/objek bertanding, jeruk timun lucu
- 08 pickleball: poster event, seni, corak, pop art, riso, neon, festival komuniti
- 09 badminton event: dewan, lantai, lampu, jaring, arena akhir, kampung, pantai, tirai pembukaan
- 10 badminton: smash, drop, net shot, trajektori, aliran udara, strobo, mata kejohanan tanpa pemain
- 11 badminton: bulu tangkis dan raket (makro, anatomi, kilang, tali), trofi, pingat, haiwan/serangga bertanding
- 12 badminton: poster event, batik, woodblock, dakwat, papercut, pixel, corak
- 13 larian event: garisan mula, gerbang penamat kosong, pita penamat, laluan bandar/trail/pantai/gurun/malam, balapan stadium
- 14 larian: kasut berlari sendiri, jejak, pacer belon, stesen air, cip masa, jam, peta laluan, profil ketinggian, estafet baton, halangan, obor generik
- 15 larian: pingat, bib tanpa nombor, podium, fun run warna, larian amal, haiwan berlumba, ultra, hujan, musim, negara
- 16 larian: poster event, seni, isometrik, infografik, corak, abstrak kelajuan
- 17 basikal event: garisan mula, velodrom, pendakian gunung, pecut akhir, laluan batu, peloton basikal tanpa penunggang, gerbang penamat
- 18 basikal: basikal dan komponen (rantai, gear, roda, brek), bengkel event, mesin, aerodinamik, kenderaan sokongan, BMX, gunung, gravel
- 19 basikal: trofi, jersi kosong, helmet, botol, podium, haiwan berbasikal, pesta basikal komuniti, malam, musim, negara
- 20 basikal: poster event, seni, isometrik, corak, infografik laluan, retro
Tiada nama, jersi kuning/polka atau laluan perlumbaan sebenar. Basikal mesti betul: dua roda sama garis, rantai dari engkol ke gear belakang, jejari bersambung ke hab.

## Wilayah party
- 01 confetti jatuh/letup: bentuk, bahan dan fizik berlainan (kertas, kerajang, bintang, hati, daun, pita) latar kosong
- 02 confetti dalam suasana: meriam, popper, lantai, mesin, makro, slow motion, kaleidoskop
- 03 kek birthday: jenis, hiasan, lilin, potong, lapisan, kilang kek
- 04 cupcake, manisan, dessert table, aiskrim, coklat, gula-gula majlis
- 05 belon: jenis, haiwan belon, gerbang, pelepasan, belon udara, fizik
- 06 hadiah, kotak, reben, kad, sampul, kejutan
- 07 birthday kanak-kanak: haiwan, sarkas, dinosaur, angkasa, laut, kereta api, patung
- 08 birthday dewasa dan elegan: emas-hitam, mawar, kristal, jazz, makan malam
- 09 minuman dan makanan majlis: gelas, menara gelas, mocktail, buffet, barbeku, piza
- 10 majlis perkahwinan dan pertunangan (tanpa orang): cincin, dewan, pelamin, bunga, kerusi, kereta
- 11 majlis rasmi: pentas, podium, karpet, tirai, reben pembukaan, lampu sorot, dewan
- 12 graduasi, anugerah, kejayaan: topi, pingat dan trofi generik, tangga, mercun kertas
- 13 muzik dan tarian: DJ, bola disko, pembesar suara, alat muzik, lampu lantai, piring hitam
- 14 bunga api dan percikan: jenis, warna, tempat, air, percik api, tembikar api
- 15 pesta luar: taman, pantai, kolam, khemah, lampu rentang, piknik, festival
- 16 baby shower, cukur jambul, gender reveal, aqiqah, rumah baru
- 17 hiasan: bunting, pompom, kipas kertas, garland, topeng, topi, trompet pesta
- 18 permainan dan karnival: pinata, carousel, roda ria, gerai, silap mata, boneka
- 19 watak haiwan dan objek meraikan, lucu, comel, pelbagai gaya
- 20 abstrak perayaan: partikel, gelombang, bokeh, geometri, bingkai, corak ulang

## Wilayah festive
- 01 pokok Christmas: bahan, gaya dan tempat luar biasa
- 02 hiasan: bebola, lonceng, kalungan, stoking, reben, lilin
- 03 salji dan alam musim sejuk: hutan, tasik beku, aurora, haiwan
- 04 kampung, rumah, pasar, tingkap, bandar Christmas negara berlainan
- 05 makanan: biskut halia, kek, coklat panas, ayam, gula-gula, dapur
- 06 hadiah, kilang mainan, kereta api mainan, kotak muzik, globe salji
- 07 giring, rusa kutub, cerobong, topi dan but merah (tanpa orang), penghantaran
- 08 suasana agama dan damai: bintang, kandang, lilin, gereja, merpati
- 09 Christmas tropika, gurun, angkasa, bawah laut, robot, fantasi; watak haiwan
- 10 corak, bingkai, abstrak, tekstil, papercut, pixel, neon Christmas
- 11 tanglung: bentuk, bahan, jalan, sungai, langit, pembuatan
- 12 tarian singa/naga (kostum tanpa orang nampak), dram, gong, mercun, bunga api
- 13 bunga dan buah: ceri, plum, peoni, limau, buluh, teratai, pokok kumquat
- 14 monyet (2028): gaya dan aksi berlainan; selebihnya 11 haiwan zodiak lain
- 15 makanan: dumpling, kuih bakul, yee sang, teh, ikan, steamboat, kuih nian gao
- 16 angpau, syiling lama, jongkong, kemakmuran, pokok duit, kucing bertuah generik
- 17 seni bina: pagoda, pintu bulan, halaman, jambatan, kuil, jalan lama, bumbung
- 18 seni: gunting kertas, porselin, sutera, sulaman, lacquer, dakwat, kipas, opera (topeng tanpa orang)
- 19 alam: bangau, naga awan, ikan koi, gunung, gerhana, pertukaran musim
- 20 corak, geometri, bingkai, abstrak, moden, neon, 3D CNY

## Wilayah newyear
- 01 2028 daripada makanan dan minuman; 02 2028 daripada tumbuhan, bunga, alam; 03 2028 daripada logam, kaca, permata; 04 2028 daripada kertas, kain, benang
- 05 2028 mekanikal: gear, domino, kereta api, mesin, robot; 06 2028 daripada cahaya: neon, drone, laser, lampu, lilin; 07 2028 cecair, asap, salji, pasir, api; 08 2028 isometrik, bandar, seni bina, landskap
- 09 pertukaran 2027 → 2028 (flip, kalendar, odometer, pintu, jambatan); 10 countdown 3-2-1, jam, jam pasir, tengah malam
- 11 bunga api tahun baru: kota, gunung, laut, desa, pelbagai gaya; 12 pesta tahun baru: gelas, confetti, bola cermin, topi, meja
- 13 2028 dengan haiwan dan watak comel; 14 2028 sukan, hobi, perjalanan, pengangkutan; 15 2028 perniagaan: graf, sasaran, pertumbuhan, pejabat; 16 2028 teknologi, angkasa, sains, masa depan
- 17 azam dan permulaan baru: matahari terbit, tunas, jalan, buku kosong, tangga, pintu; 18 tradisi tahun baru dunia (tanpa orang); 19 2028 retro, seni, typographic poster, pixel, mozek; 20 abstrak, corak, bingkai, 2028 minimal

## Wilayah superai
- 01 kelahiran kecerdasan: percikan, benih, telur, big bang data; 02 otak dan neuron versi baru; 03 cip, wafer, pemproses, pengiraan; 04 pusat data, tenaga AI, penyejukan, fusion
- 05 robot dan tangan mekanikal (bukan tangan manusia) bekerja; 06 robot comel dan haiwan robot; 07 angkasa, galaksi, bola Dyson, planet berfikir; 08 alam + AI: hutan, lautan, kulit kayu, lebah, kulat
- 09 bahasa, pengetahuan, perpustakaan, buku, peta ilmu; 10 penglihatan, pendengaran, deria mesin; 11 latihan dan pembelajaran: labirin, tangga, permainan papan generik, evolusi; 12 rangkaian ejen, kawanan, kerjasama
- 13 sains: protein, ubat, kuantum, makmal, kimia; 14 bandar, pengangkutan, kilang, rumah AI; 15 seni dan kreativiti mesin; 16 keselamatan, penjajaran, imbangan, kompas, etika
- 17 singulariti, portal, masa, dimensi, fraktal; 18 kaca, cecair, kristal, orb dan inti AI; 19 UI hologram, aliran data, gelombang, partikel; 20 retro-futurism, woodcut, papercut, dongeng, pelbagai gaya seni

## Wilayah agro (baru sahaja, bukan `F###`)
- 01 baka lembu, kambing, biri-biri, kerbau dunia yang belum ada; 02 unggas, arnab, lebah, ulat sutera, haiwan ternak luar biasa; 03 anjing ladang, kucing bangsal, haiwan liar di ladang, hubungan haiwan
- 04 buah jarang; 05 sayur dan ubi jarang; 06 bijirin, kekacang, biji minyak; 07 herba, rempah, teh, kopi, koko; 08 bunga dan tanaman hiasan; 09 sawit, getah, kelapa, buluh, kayu, gaharu
- 10 jentera dan teknologi pintar baru; 11 alat tradisional dunia; 12 rumah hijau, hidroponik, menegak, akuaponik; 13 air, pengairan, empangan, cuaca; 14 tanah, mikrob, akar, kompos, baja
- 15 akuakultur dan laut; 16 perosak, penyakit, perlindungan, serangga berguna; 17 pasca tuai, pemprosesan, kilang, pembungkusan; 18 pasar, eksport, logistik, harga, perniagaan tani; 19 landskap ladang negara berlainan; 20 seni, corak, abstrak, papercut, pixel, masa depan agro

## Wilayah interface
- 01 butang, suis, slider, input, mikro-interaksi; 02 kad, grid, layout, wireframe, design system; 03 dashboard dan carta; 04 app telefon: aliran skrin generik (makanan, kesihatan, peta, muzik); 05 laman web: hero, e-dagang, blog, borang, responsif
- 06 loading, progress, skeleton, pemberitahuan, toast, empty state; 07 gaya UI: glass, neumorphic, brutalist, retro, clay, bento, aurora; 08 warna, tipografi tanpa huruf, ikon, grid, pen tool, kursor; 09 UI ruang: VR, jam, kereta, rumah, TV, kiosk; 10 aksesibiliti, mod gelap/terang, tema, animasi
- 11 pelayan dan rak (bukan siber): pemasangan, hosting, VPS, kolam; 12 pusat data: bangunan, penyejukan, tenaga, pulau, kutub, angkasa; 13 cloud: migrasi, storan, awan sebagai objek; 14 deploy: roket, kontena, pipeline, CI/CD, kapal, kilang; 15 domain, DNS, CDN, peta edge, kelajuan
- 16 pangkalan data, API, kabel, integrasi, webhook, mikroservis; 17 skala: auto-scaling, beban, trafik, imbangan, uptime; 18 kod dan pembangunan: editor abstrak, blok, cabang git, bug fix, ujian; 19 metafora hosting: rumah, hotel, taman, kampung, kereta api, lebah; 20 abstrak, corak, isometrik, neon, latar teknologi
