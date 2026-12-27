# Prompt: Upgrade pace dan cara bercakap VO (satu kelas)

Copy kotak di bawah ke chat baru. Isi bahagian SKOP sahaja. Satu prompt = satu kelas.
Peraturan penuh ada dalam `prompts/vo-repair-prompt.md` dan `prompts/vo-repair-all.md`; prompt ni fokus pada PACE dan CARA BERCAKAP.

```text
Aku nak upgrade pace dan cara bercakap VO untuk kelas di bawah, supaya bunyi macam cikgu
mengajar dalam kelas: tenang, jelas, mudah faham, tak laju dan tak meleret.
Baca dulu CLAUDE.md root, prompts/vo-repair-prompt.md dan vo.md kelas tu.

== SKOP ==
Kelas       : <folder kelas>
Video       : <semua, atau nombor video>
Contoh gaya : <klip yang dah lulus, kalau ada>
Had durasi  : <contoh: paling lama 2x durasi semasa setiap video, atau "tiada had">
HANYA kelas di atas. Jangan sentuh kelas lain.

== BUAT VERSI BARU (v2), JANGAN GANTI YANG SEMASA ==
Video dan VO semasa KEKAL. Jangan ubah, timpa atau pindah apa-apa file semasa:
vo.md, video/ (assets/vo, cues, compositions, tools, export), main/.
Semua kerja baru masuk tempat berasingan:
- Skrip baru  : <kelas>/vo-v2.md (salinan vo.md, kemudian ditulis semula)
- Projek video: <kelas>/video-v2/ = salinan penuh video/ (kecuali export/ dan
                renders/). Semua audio, timing, cue, build dan render buat di sini.
- Hasil akhir : <kelas>/main-v2/ (mp4 + png + youtube.txt), nama file sama dengan main/
- Kalau ada lebih dari satu versi baru, guna v3, v4... jangan timpa v2.
Pastikan tools dalam video-v2/ baca ../vo-v2.md, bukan ../vo.md (ubah path dalam salinan
sahaja). Tambah video-v2/ dan main-v2/ dalam .gitignore macam video/ dan main/.
Sebelum mula dan selepas siap, semak tarikh ubah file dalam video/ dan main/: mesti tak
berubah.

== CARA BERCAKAP ==
1. Buka setiap bahagian macam cikgu: "Okay, sekarang kita masuk bahagian seterusnya. Ada tiga perkara."
2. Umum bahagian dan berapa point, kemudian penanda setiap point ikut turutan:
   "Yang pertama" > "Seterusnya" > "Selain itu" > "Kemudian" > "Satu lagi" > "Akhir sekali".
   Jangan terus lompat ke point. "Akhir sekali" hanya untuk point terakhir.
3. Selepas fakta penting, terangkan maksudnya untuk Awak: "Maksudnya, ..."
4. Sekali-sekala tanya learner dan beri jeda: "Cuba fikir sekejap, Awak perlukan benda ni atau tidak?"
5. Tanda benda penting: "Yang ni penting, tolong ingat."
6. Pindah slide dengan ayat penghubung, dan tutup bahagian panjang dengan rumusan satu ayat.
7. Setiap item di skrin (baris jadual, kad, langkah, badge) disebut, ikut susunan ia muncul.
8. Ayat penuh (subjek + buat apa), satu ayat paling banyak dua idea, bawah 25 perkataan.
   Elak rentetan ayat 2–3 perkataan; ia buat nada robotik.
9. BM santai standard, istilah teknikal English, "saya" + "Awak". Tiada jargon tanpa
   penerangan, tiada perkataan pelik (fail, elemen, lega, bekas, rumah), tiada analogi baru.
   Nombor dalam perkataan, singkatan dieja ikut sebutan (contoh: S S H).
10. Fakta, harga dan nombor MESTI sama dengan slide. Jangan ubah fakta.

== PACE ==
- Sasaran 123–144 perkataan seminit setiap klip (kira termasuk jeda). Penutup ~135.
- Audio ElevenLabs raw: voice 6olOdhsgLdwwt9DbIIyp, model eleven_v4, teks bersih tanpa tag.
- Satu klip dipecah jadi bahagian 8–18 s, dijana satu panggilan setiap bahagian,
  dicantum dengan senyap 0.6 s.
- JANGAN perlahankan suara (tiada atempo). Kalau klip lebih 144 wpm, sisip senyap 0.4 s di
  sempadan ayat (ffmpeg silencedetect). Kalau bawah 123, ringkaskan ayat atau gabung bahagian.
- Intonasi datang dari tanda baca: koma = jeda pendek, noktah = turun, tanda soal = naik.
  Letak perkara penting di hujung ayat, lepas koma.
- Jaga durasi: gaya mengajar memang lebih panjang. Kalau video lepas had durasi di atas,
  buang ulangan dan ayat yang tak bawa maklumat baru dulu, bukan buang item skrin.

== CARA KERJA ==
A. Audit dulu (tiada audio):
   - Jadual setiap klip: OK / BAIKI + sebab (lompat point, ayat potong, jargon, item skrin
     tak disebut, terlalu laju / meleret, fakta salah).
   - Tulis versi baru dalam vo-v2.md sahaja (vo.md tak diubah).
   - Tunjuk LAMA vs BARU, anggaran wpm dan durasi setiap video, anggaran credit ElevenLabs.
   - BERHENTI dan tunggu aku lulus.
B. Lepas aku lulus:
   - Salin video/ ke video-v2/ (tanpa export/, renders/). Semua langkah di bawah dalam
     video-v2/ sahaja. ID ElevenLabs baru dalam video-v2/.vo-ids.txt.
   - Jana audio, cantum (tools/join_parts.py kalau ada), timing (tool yang kelas tu guna, lihat
     CLAUDE.md), semak match audio vs teks (bawah 0.75 = siasat).
   - Betulkan cue: W(klip, "perkataan", n) padan AWALAN, jadi pilih perkataan unik.
     Semak setiap W() jumpa perkataannya dalam teks baru (tools/check_cues.py kalau ada).
   - Build, render (loop PriorityClass=Normal pada node, lihat "Isu diketahui" CLAUDE.md),
     semak frame di titik cue: item tersembunyi sebelum disebut, muncul bila disebut.
   - Salin hasil ke main-v2/ (main/ tak disentuh).
   - Lapor: wpm setiap klip, durasi semasa vs v2 setiap video, lokasi v2, dan bukti
     video/ + main/ tak berubah. Upload YouTube / Kites hanya kalau aku pilih v2 nanti.
```

## Nota

- Mod A (audit) dulu supaya credit ElevenLabs tak terbazir.
- Kelas yang banyak video: buat audit dalam satu chat, jana dan render dalam chat lain.
- v2 dibuat di sebelah versi semasa supaya boleh banding. Versi semasa kekal sebagai yang
  di YouTube / Kites sehingga awak pilih v2.
- Kalau pilih v2: upload video dari main-v2/ ke YouTube, kemudian tukar link lesson Kites.
