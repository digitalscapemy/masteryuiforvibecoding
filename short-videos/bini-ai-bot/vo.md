# VO — AI bot balas WhatsApp bini

- Lelaki (hook, semua balasan bot, penutup): ElevenLabs "Mikhail" `6olOdhsgLdwwt9DbIIyp`, `eleven_v4`
- Perempuan (bini): ElevenLabs "Aisyah – Expressive Conversational Malay Voice" `qAJVXEQ6QgjOQ25KuoU8`, `eleven_v4`
- Flow ElevenLabs: `wgeY7hbPsyI66smuR4Y1`
- File: `video/assets/vo/<id>.mp3` (mp3 raw). `id` = `hook`, `m<N>` ikut indeks `CHAT` dalam `video/scripts/build.py`, `end`. Tiada VO untuk `m7` (pil panggilan tak berjawab).
- v3 (2 Dis): hook, m1, m4, m6, m9 dipendekkan dan dijana semula (versi panjang dalam `video/assets/vo_old/`). Video 68.6 s.
- Lepas tukar mp3: `python -I scripts/build.py` dari `video/`, masa chat ikut panjang VO secara automatik.

| id | suara | teks TTS |
|---|---|---|
| hook | Mikhail | [excited] P O V, aku set AI bot balas WhatsApp bini, sebab sibuk vibe coding. |
| m0 | Aisyah | Abang, balik pukul berapa? |
| m1 | Mikhail | [formal] Terima kasih kerana menghubungi Abang. Abang akan balas dalam tiga hingga lima hari bekerja. |
| m2 | Aisyah | [confused] Haa?? |
| m3 | Aisyah | Malam ni nak makan apa? |
| m4 | Mikhail | [cheerful] Sila pilih. Satu, nasi goreng. Dua, mee goreng. Tiga, kuey teow goreng. |
| m5 | Aisyah | [sweetly] Abang sayang saya tak? |
| m6 | Mikhail | [formal] Sebagai model AI, saya tiada perasaan. |
| m8 | Aisyah | [shouting] SIAPA NI?! |
| m9 | Mikhail | [cheerful] Saya AI Abang. Abang tengah vibe coding. Ada apa-apa lagi? |
| m10 | Aisyah | [angry, cold] Bagitahu Abang. Malam ni, tidur luar. |
| m11 | Mikhail | [cheerful] Baik! Tidur luar, dah ditambah ke kalendar Abang. |
| m12 | Aisyah | [sarcastic] Hmm. Okay. |
| end | Mikhail | Moral of the story. Jangan bagi AI balas mesej bini. |
