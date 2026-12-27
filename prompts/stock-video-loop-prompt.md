# Prompt: video stok loop (Remotion, 4K 60fps, Adobe Stock)

Copy semua di bawah garisan, tukar dua baris pertama sahaja.

---

TAJUK: <contoh: Ramadan & Islamic>
KUANTITI: <contoh: 10>

Buat video stok animasi ikut TAJUK di atas, sebanyak KUANTITI, untuk dijual di Adobe Stock. Ikut semua standard di bawah tanpa tanya saya lagi, kecuali ada benda yang betul-betul tak jelas.

## Format
- Remotion (React + SVG/CSS 2D), projek baru dalam `short-videos/<tajuk-slug>/video/` (salin setup `short-videos/ramadan-greetings/video/` sebagai rujukan: `lib.tsx` `useFrame()` unit 30fps, `loops/loop.tsx`, `loops/ornate.tsx`, `loops/extra.tsx`, skrip `stills.mjs`, `render-4k.mjs`).
- Setiap video tepat **10 saat**, landscape 1920×1080. Daftar dua komposisi: `<id>` (30fps, 300 frame) dan `<id>-60` (60fps, 600 frame). Hasil akhir: render `<id>-60` scale 2 → **3840×2160, 60fps**, h264 crf 16, tanpa audio, `export-4k/<Tajuk>-<id>-4K60.mp4`.
- ID: `L01-NamaPendek`, `L02-…`.

## Kandungan
- **Tiada tulisan langsung** (tiada teks, tahun, nama brand, logo, watermark). Tiada manusia / muka.
- Setiap video ada **ruang kosong (copy space)** yang tenang untuk pembeli letak tulisan sendiri. Tukar posisi ruang kosong antara video: kiri, kanan, tengah, atas, dalam bingkai/panel.
- Setiap video **gaya, palet warna dan komposisi berbeza** (contoh: gelap emas, terang gading, senja, malam biru, jubin, pemandangan, ornamen tergantung, bingkai gerbang). Jangan ulang layout yang sama.

## Tahap detail (wajib, jangan buat grafik "biasa")
- Objek utama dilukis dengan detail tinggi: gradient logam (gelap → terang → gelap), rim highlight, ukiran/corak kecil, rivet, rumbai, tingkap bercahaya, bayang, pantulan kaca.
- Ada **kedalaman**: lapisan belakang kabur + kecil, lapisan tengah tajam, satu objek depan besar kabur (out of focus).
- Ada **tekstur latar**: corak geometri halus / kertas / jubin pada opacity rendah, vignette, cahaya radial hangat di sekitar sumber cahaya.
- Elemen atmosfera ikut scene, jangan sama untuk semua: bintang berkelip, kabus, awan, sinar cahaya, kilauan emas. **Jangan letak bokeh/gelembung terapung secara automatik**; hanya debu cahaya halus (zarah kecil 1–3 px) di sekitar sumber cahaya hangat seperti lantern, dan tiada langsung untuk langit, landskap, jubin atau latar terang.
- Objek yang sama (contoh masjid, lantern, pokok) mesti ada **reka bentuk berbeza** antara video, contoh masjid gaya Uthmaniyyah, Mughal, Andalusia/Maghribi, Nusantara.
- Objek tergantung mesti **bersentuh dengan tali/rantai** pada titik sebenar bentuknya (contoh hujung tanduk bulan sabit + gelang kecil), bukan pada pusat kotak bentuk.

## Kelajuan render (wajib)
- Blur SVG (`feGaussianBlur`) ialah punca render 4K lambat (20–34 minit satu klip). Maksimum ~3 filter blur setiap scene, pada kumpulan kecil sahaja, stdDeviation ≤ 12. Jangan blur lapisan penuh skrin; guna radialGradient / linearGradient untuk glow, kabus dan vignette. Sasaran < 5 minit setiap klip 4K (batch yang ikut peraturan ni purata 2 minit).

## Gerakan
- **Ambient sahaja**: ayun perlahan, kelip api, bintang berkelip, kilauan bergerak sepanjang emas, putaran perlahan corak simetri, awan beralun di tempat, cahaya bernafas. **Tiada benda terbang masuk/keluar skrin**, tiada intro/outro, tiada fade in/out.
- **Seamless loop**: semua gerakan guna fasa `t = useFrame()/300` dengan bilangan kitaran integer (`sin(TAU*k*t)`), putaran ikut kelipatan sudut simetri (contoh 8 bucu → 45°/k), pan corak ikut tepat satu period, zarah naik guna `mod` dengan bilangan pusingan integer. Frame terakhir mesti bersambung terus ke frame pertama.
- Putaran bentuk berlapis mesti ikut simetri **penuh** termasuk susunan lapisan dan arah gradient: dua bintang bertindih (offset 22.5°) mesti diputar 45°, bukan 22.5°. Bentuk berputar guna warna padu atau radial gradient berpusat di titik putaran, bukan linear gradient.

## Proses
1. Rancang senarai KUANTITI video (id, gaya, palet, posisi copy space) dalam satu jadual ringkas, terus mula buat (jangan tunggu kelulusan).
2. Tulis scene, render still frame 0 dan 150 (`FRAME=0,150 node stills.mjs <ids>`), lihat sendiri setiap still, baiki pertindihan / objek terpotong / ruang kosong yang bersepah.
3. Semak loop: banding frame 0 dengan frame 599 (beza mesti sekecil dua frame bersebelahan).
4. Render semua dalam 4K 60fps (jalan di background, laporkan bila siap). Sahkan dengan ffprobe: 3840×2160, 60fps, 600 frame, 10.0 s.
5. Simpan hasil setiap sesi generate dalam SATU folder `short-videos/stock-batches/B<n>/` (B seterusnya, semua tema bercampur, tiada subfolder): mp4 akhir + `adobe-stock-metadata-4k.csv` + `shutterstock-metadata-4k.csv` (dijana `python -I make_csv.py` dari `stock-batches/`). Isi tajuk + keyword dalam `metadata.py` projek: `adobe-stock-metadata-4k.csv` (lajur Filename, Title, Keywords, Category, Releases): title English ≤ 200 aksara yang terangkan isi + "seamless loop" + "copy space"; 25–49 keyword ikut kepentingan (termasuk 4k, uhd, 60fps, seamless loop, copy space, background, no people); Category ikut senarai Adobe Stock (contoh 15 = Culture and Religion, 8 = Graphic Resources); Releases kosong. Jana juga `shutterstock-metadata-4k.csv` (lajur Filename, Description, Keywords, Categories, Editorial, Mature content, illustration): description = title yang sama, 7–50 keyword, 2 kategori Shutterstock (contoh `Religion,Backgrounds/Textures`), editorial/mature/illustration `no`.
6. Kemas kini `CLAUDE.md` root (baris dalam jadual video pendek), kemudian hantar semua MP4 + CSV dan bagitahu "dah siap semua".
