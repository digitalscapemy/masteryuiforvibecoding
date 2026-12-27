# Prompt: Repair VO video kelas

Copy semua dalam kotak di bawah ke chat baru. Tukar dulu bahagian `<...>`.

```text
Tolong repair VO untuk video berikut, ikut gaya MENGAJAR yang aku tetapkan di bawah.

Kelas / folder : <contoh: courses/hosting-tools>
Video / klip   : <contoh: video 05 cPanel, klip c23–c28>  (atau "semua video")
Mod            : <A = tulis semula skrip sahaja, tunggu aku lulus>
                 <B = tulis semula, jana audio, build dan render>

Baca dulu CLAUDE.md root dan bahagian kelas tu, kemudian vo.md kelas tu, slide setiap
scene (slides/), dan cues/<scene>.js supaya Awak tahu perkataan mana yang cue guna.

== MATLAMAT ==
VO mesti bunyi macam cikgu yang sedang mengajar, bukan macam orang baca senarai.
Learner kena RASA MACAM DUDUK DALAM KELAS: cikgu bercakap terus dengan dia,
tanya soalan, bagi masa berfikir, dan bawa dia langkah demi langkah.
Fokus: learner beginner FAHAM dan tak terpinga-pinga. Bukan nak nampak pandai.

Ciri suasana kelas:
- Buka topik macam cikgu masuk kelas: "Okay, sekarang kita masuk topik terakhir."
- Tanya learner sebelum jawab: "Cuba fikir sekejap, app Awak perlukan PHP atau tidak?"
- Ulang benda penting sekali dengan cara lain: "Maksudnya, ..." / "Dalam erti kata lain, ..."
- Beri tanda bila sesuatu itu penting: "Yang ni penting, tolong ingat."
- Pindah slide dengan ayat penghubung: "Okay, dah faham bahagian ni. Jom kita tengok..."

== PERATURAN GAYA MENGAJAR ==
1. Umum dulu, baru masuk point.
   Setiap kali tukar bahagian, sebut bahagian apa sekarang dan berapa point.
   Contoh: "Sekarang, kita tengok kelemahan cPanel. Ada empat perkara."
2. Penanda untuk setiap point, ikut turutan:
   "Yang pertama, ..." "Seterusnya, ..." "Selain itu, ..." "Akhir sekali, ..."
   Jangan terus lompat ke point tanpa penanda.
3. Satu idea satu ayat. Ayat penuh dan lengkap, bukan potongan.
   SALAH: "Apa dia. Kelebihan. Kelemahan. Boleh scale, atau tidak."
   BETUL: "Kita akan tanya apa tool tu, apa kelebihan dan kelemahannya, dan boleh scale atau tidak."
4. Terang KENAPA, bukan sekadar APA. Selepas fakta, tambah maksudnya untuk Awak.
   Contoh: "Plan Free cuma bagi sepuluh milisaat CPU. Maksudnya, kerja berat macam proses gambar akan gagal."
5. Hubungkan dengan skrin: "Tengok kotak hijau di sebelah kiri", "Dalam jadual ni...".
   Susunan VO MESTI ikut susunan item muncul di slide.
6. Tutup bahagian dengan rumusan pendek satu ayat kalau bahagian tu panjang.
   Contoh: "Jadi ringkasnya, cPanel paling sesuai untuk WordPress dan PHP."
7. SETIAP item di skrin mesti disebut. Tiada baris / kad / bullet yang muncul senyap.
   Sebelum tulis, senaraikan semua item yang nampak di slide (baris jadual, kad,
   langkah, kotak) dan padankan setiap satu dengan ayat VO. Contoh silap lama:
   baris "Long-term scale" dan "Bill type" di jadual muncul tanpa diterangkan.
8. Penanda jangan berulang dalam satu senarai. Guna turutan:
   "Yang pertama" > "Seterusnya" > "Selain itu" > "Kemudian" > "Satu lagi" > "Akhir sekali".
   "Akhir sekali" HANYA untuk point yang betul-betul terakhir.
9. Sapaan ikut kelas (lihat vo.md kelas):
   GitHub, Cloudflare, Hosting = "saya" + "Awak" (jangan sebut nama / Coach).
   UI Mastery = "Coach" + "Awak". WSL/Docker = "saya" + "anda".

== BAHASA: MUDAH, TIADA PERKATAAN PELIK ==
- BM santai standard. Istilah teknikal kekal English (deploy, server, database, file).
- Setiap jargon yang PERTAMA kali muncul, terang dalam satu ayat mudah.
  Contoh: "Egress fee, iaitu caj bila orang download file dari storage Awak."
  Kalau jargon tu tak penting untuk faham, buang terus.
- Jangan guna perkataan pelik / terlalu formal / terjemahan paksa:
  fail (guna file), elemen, lega, bekas, rumah (untuk hosting), sebarang perkataan
  BM yang orang biasa tak guna seharian.
- Jangan tambah analogi baru. Analogi yang dah ada di slide boleh kekal.
- Nombor dan unit ditulis dalam perkataan: "dua puluh dolar", "sepuluh gigabait".
- Singkatan dieja ikut sebutan: "Next JS", "R two", "My S Q L", "N P M", "S S H".
- Tiada em dash, tiada emoji, tiada caption.

== INTONASI (untuk ElevenLabs eleven_v4, voice Mikhail) ==
- Intonasi datang dari tanda baca. Guna dengan sengaja:
  koma = jeda pendek, noktah = turun nada, tanda soal = naik nada.
- Soalan retorik betul-betul ditulis sebagai soalan: "Apa maksud Active CPU?"
- Ayat penting: letak di hujung ayat, lepas koma. "Tapi ingat satu perkara, Awak cuma perlu satu."
- Elak rentetan ayat 2–3 perkataan berturut-turut. Ia buat nada tersekat-sekat dan robotik.
- Elak HURUF BESAR, tag [pace] atau tag emosi. Hantar teks bersih.
- Satu klip = satu langkah / fokus, 8–15 s (maks ~22 s). Klip panjang dipecah jadi
  bahagian cNa, cNb... (8–18 s) dan dicantum dengan senyap 0.6 s jadi cN.mp3.
- Pace kelas: 123–144 perkataan seminit (kira setiap klip, termasuk jeda 0.6 s).
  JANGAN perlahankan suara (tiada atempo). Voice Mikhail hampir tak perlahan walaupun
  ditambah koma. Kalau klip masih lebih 144, tambah senyap 0.4 s di sempadan ayat
  (cari jeda dengan ffmpeg silencedetect, potong di situ, sisip senyap). Ini cuma
  tambah jeda, bukan ubah laju suara. Klip penutup patut lebih tenang (~135).

== CARA KERJA ==
1. Senaraikan masalah setiap klip lama (lompat point, jargon tak diterang, ayat
   tersekat, susunan tak ikut slide) dalam jadual ringkas.
2. Tulis semula dalam vo.md (kekalkan ID klip cN dan susunan scene).
   Tunjuk jadual LAMA vs BARU untuk klip yang berubah.
3. Semak cues/<scene>.js: kalau cue cari perkataan tertentu (word lookup) dan
   perkataan tu dah tiada, betulkan cue supaya trigger pada perkataan baru.
   - W(klip, "perkataan", n) padan AWALAN perkataan dan kira kejadian ke-n.
     Hati-hati: "bil" juga padan "bila", "satu" padan "satu perkara". Pilih perkataan
     yang unik, atau betulkan nombor n.
   - Setiap item di skrin (lihat peraturan 7) mesti ada cue pada perkataan yang
     menyebutnya. Item yang dulu "not spoken" kini dapat perkataan sendiri.
4. Mod A: berhenti di sini dan tunggu aku lulus. Mod B: teruskan:
   - Jana audio ElevenLabs (voice 6olOdhsgLdwwt9DbIIyp, model eleven_v4), satu
     panggilan setiap bahagian, simpan ID dalam video/.vo-ids.txt. Jangan jana
     semula klip yang dah berjaya "saja cuba".
   - Timing perkataan (Hosting: tools/align.py; GitHub/Cloudflare: tools/timing.py).
   - Simpan audio lama dulu (video/assets/vo_pre_teach/) dan mp4 lama (main/_old/).
   - python -I tools/build.py, kemudian python -I tools/export.py --render <no>.
   - Kalau render tersangkut di "GPU: browser GPU (auto-detect)" lebih 3 minit:
     CPU penuh (CapCut, DJI Studio, Defender) dan langkah lint HyperFrames jalan pada
     priority idle. Jalankan loop PowerShell yang set PriorityClass=Normal pada semua
     proses node setiap 0.7 s semasa render (lihat "Isu diketahui" dalam CLAUDE.md).
     Pantau log render; kalau tiada kemajuan 6 minit, hentikan dan cuba semula.
   - Semak wpm setiap klip dan durasi video. Ambil frame di titik cue, terutamanya
     item yang baru disebut, dan pastikan ia muncul tepat bila disebut.
   - Pindah hasil ke main/ (Hosting, Cloudflare) kalau kelas tu guna main/.
5. Lapor bila siap: senarai klip yang berubah, wpm, durasi lama vs baru, dan
   apa yang perlu aku upload semula ke YouTube / Kites.
```

## Nota

- Mod A dulu kalau nak semak skrip sebelum guna credit ElevenLabs.
- Lepas render semula, video di YouTube dan Kites masih versi lama. Upload semula video dan kemas kini link lesson Kites kalau ID video berubah.
