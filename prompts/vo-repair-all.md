# Prompt: Betulkan ayat VO untuk semua video dalam SATU kelas

Copy kotak di bawah ke chat baru dan isi bahagian SKOP. Satu prompt = satu kelas sahaja.
Prompt ni guna peraturan dalam `prompts/vo-repair-prompt.md`.

```text
Aku nak semua VO video dalam kelas di bawah guna ayat yang betul dan bunyi macam cikgu mengajar.
Baca dulu CLAUDE.md root dan prompts/vo-repair-prompt.md. SEMUA peraturan dalam file tu
terpakai (gaya kelas, umum bahagian dulu, penanda point, setiap item di skrin disebut,
tiada jargon, intonasi, pace, cue, render, semakan frame).

== SKOP ==
Kelas  : <contoh: courses/cloudflare>
Video  : <semua video dalam kelas ni, atau contoh: 01–05>
Contoh gaya : <klip yang dah lulus, contoh: Hosting c47–c49>
HANYA kelas di atas. Jangan sentuh kelas, tutorial atau video pendek lain.

== PERATURAN AYAT (tambahan, fokus ketepatan bahasa) ==
1. Ayat lengkap: ada siapa / apa (subjek) dan buat apa (predikat).
   SALAH: "Tiada PHP, jadi WordPress tak boleh."   BETUL: "Netlify tak sokong PHP, jadi WordPress tak boleh run di sini."
2. Tiada ayat tergantung atau potongan senarai:
   SALAH: "Kos Netlify. Plan Free, kosong dolar."  BETUL: "Sekarang kita tengok kos Netlify. Plan Free tak bayar apa-apa, dan Awak dapat tiga ratus credit sebulan."
3. Kata hubung yang betul dan berpatutan: "jadi", "sebab", "tapi", "kalau", "bila", "supaya".
   Jangan sambung dua idea tanpa kata hubung.
4. Satu ayat paling banyak dua idea. Ayat lebih 25 perkataan, pecahkan.
5. Rujuk benda dengan jelas: elak "ia", "ni", "tu" kalau tak jelas merujuk apa. Sebut nama tool.
6. Istilah konsisten dalam satu kelas: pilih satu (contoh "self-hosted", bukan bertukar
   ganti dengan "hos sendiri"), dan ikut ejaan sebutan TTS dalam vo.md kelas tu.
7. Bahasa lisan yang sopan dan standard: "tak", "nak", "dah" boleh; jangan slanga kasar,
   jangan campur aduk Inggeris dalam ayat kecuali istilah teknikal.
8. Nombor, harga dan fakta MESTI sama dengan slide. Jangan ubah fakta semasa baiki ayat.
   Kalau slide dan VO bercanggah, ikut slide dan senaraikan percanggahan dalam laporan.
9. Kekalkan panjang lebih kurang sama atau lebih pendek kalau boleh, kecuali perlu
   tambah untuk item di skrin yang belum disebut.

== CARA KERJA ==
A. Audit dulu (tiada audio dijana):
   - Untuk setiap klip, beri markah ringkas: OK / BAIKI, dan sebab (ayat potong, lompat
     point, jargon, item skrin tak disebut, penanda berulang, fakta salah).
   - Tulis versi baru dalam vo.md untuk klip BAIKI sahaja. Klip OK jangan diubah.
   - Tunjuk jadual LAMA vs BARU, anggaran durasi baru, dan anggaran credit ElevenLabs.
   - BERHENTI dan tunggu aku lulus.
B. Lepas aku lulus:
   - Jana audio untuk klip yang berubah sahaja (bahagian 8–18 s, jeda 0.6 s), betulkan
     cue, align/timing, build, render video yang terkesan sahaja, semak frame, pindah ke
     main/ (kalau kelas guna main/), simpan versi lama.
   - Lapor: klip berubah, wpm setiap klip, durasi lama vs baru setiap video, dan senarai
     video yang aku perlu upload semula ke YouTube dan tukar link di Kites.
Kalau kelas terlalu banyak untuk satu chat, berhenti selepas audit (A) dan beri
aku ringkasan supaya aku boleh sambung dalam chat baru.
```

## Nota

- Kelas lain guna prompt yang sama dalam chat berasingan. Tukar bahagian SKOP sahaja.
- UI Mastery dan WSL/Docker guna pipeline lain (lihat CLAUDE.md). Lepas tukar audio dalam video rakaman, semak sync dengan skrin.
- Setiap video yang dirender semula perlu di-upload semula ke YouTube. Kemudian tukar link lesson dalam Kites.
