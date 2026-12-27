# Prompt: tambah upload gambar terus dalam MCP Kites

Copy-paste prompt di bawah kepada AI agent (Claude Code / Codex) dalam repo Kites.

---

## Masalah

Tool MCP `upload_image` sekarang cuma terima dua input:

- `url`: link https awam
- `data_base64`: isi gambar dalam base64

AI agent yang jalan dalam laptop user (Claude Code, Codex CLI, Cursor) tak boleh guna mana-mana satu untuk gambar sebenar:

- File dalam laptop tiada URL awam.
- Gambar 1–3 MB jadi ratusan ribu aksara bila tukar ke base64. Ini terlalu panjang untuk tool call, dan satu aksara silap akan rosakkan gambar.

Akibatnya, agent terpaksa cari tempat hos sementara (tunnel, servis lain) semata-mata untuk dapatkan URL. Cara ni lambat dan tak selamat.

## Apa yang perlu dibina

Tambah aliran upload 2 langkah guna **presigned PUT URL**, sama macam S3 / R2. Byte gambar terus dihantar oleh `curl` dari laptop, tanpa melalui tool call.

### 1. Tool baru: `create_image_upload`

Input:

| Medan | Jenis | Nota |
|---|---|---|
| `purpose` | enum | sama dengan `upload_image`: `course_thumbnail`, `lesson_thumbnail`, `program_cover`, `instructor_headshot`, `content_image` |
| `filename` | string | contoh `01-problem.png` |
| `content_type` | enum | `image/png`, `image/jpeg`, `image/webp` |
| `size` | integer, optional | saiz dalam byte, untuk semak had awal |

Output:

```json
{
  "upload_id": "upl_...",
  "put_url": "https://<storage>/...?X-Signature=...",
  "put_headers": { "Content-Type": "image/png" },
  "expires_at": "2026-12-02T16:00:00+08:00",
  "max_bytes": 15728640,
  "browser_upload_url": "https://kites.my/upload/<token>",
  "next": "PUT the file bytes to put_url with put_headers (curl -X PUT -H 'Content-Type: image/png' --data-binary @file \"<put_url>\"), then call finish_image_upload with upload_id."
}
```

- `put_url` ialah presigned URL ke storage (R2/S3), sah 15 minit, untuk satu objek dan satu kali guna sahaja.
- `browser_upload_url` ialah fallback untuk client yang tiada shell (Claude.ai web, ChatGPT). User buka link, pilih file, dan tak perlu login semula sebab token dah terikat pada akaun.

### 2. Tool baru: `finish_image_upload`

Input: `upload_id`.

Server buat:

1. Semak objek dah sampai. Kalau belum, pulangkan `status: "pending"`.
2. Semak **magic bytes** (bukan percaya `Content-Type` sahaja). Tolak kalau bukan PNG/JPEG/WebP sebenar, atau saiz lebih `max_bytes`.
3. Resize ikut `purpose`, sama dengan `upload_image` sekarang (thumbnail 1280×720, cover 2400×1200, headshot 512×512, content 1920×1080), dan tukar ke WebP.
4. Simpan di CDN (`cdn.kites.my/...`), padam objek mentah.
5. Pulangkan:

```json
{ "status": "ready", "url": "https://cdn.kites.my/....webp", "width": 1920, "height": 1280 }
```

URL tu terus boleh dipakai dalam `update_program` (`cover_url`), `update_course`, `update_lesson`, atau sebagai `<img src>` dalam `upsert_program_tab` / `set_program_tabs`.

### 3. Kekalkan `upload_image`

Jangan buang `url` dan `data_base64`. Tambah satu baris dalam description: *"For a file on the user's computer, use create_image_upload + finish_image_upload instead of base64."*

### 4. Kemas kini MCP server instructions

Tambah dalam instructions server:

> Images on the user's machine: call create_image_upload, PUT the bytes to put_url with curl, then finish_image_upload. Never paste base64 you reconstructed. Without a shell, give the user browser_upload_url and call finish_image_upload after they say it is done.

## Keselamatan

- Presigned URL: expiry 15 minit, satu objek, satu kali tulis, tiada akses baca/senarai.
- Token API / session user **tidak** boleh ada dalam `put_url` atau `browser_upload_url`. Guna signature atau token rawak yang terikat pada `upload_id`.
- `upload_id` terikat pada akaun yang panggil tool. Akaun lain tak boleh `finish` upload orang lain.
- Had saiz (cadangan 15 MB) dikuatkuasakan di storage (content-length condition) dan disemak semula di `finish`.
- Rate limit: cadangan 30 upload sejam bagi setiap akaun.
- Upload yang tak di-`finish` dalam 1 jam dipadam automatik.

## Ujian penerimaan

1. `create_image_upload` → `curl -X PUT --data-binary @test.png` → `finish_image_upload` pulangkan `status: "ready"` dan URL CDN yang boleh dibuka.
2. Panggil `finish` sebelum PUT: pulangkan `pending`, bukan error.
3. PUT file `.exe` yang dinamakan semula jadi `.png`: `finish` tolak dengan mesej jelas.
4. PUT file lebih 15 MB: ditolak.
5. Guna `put_url` selepas 15 minit, atau kali kedua: ditolak.
6. Akaun B panggil `finish` dengan `upload_id` akaun A: ditolak.
7. URL hasil boleh terus dipakai dalam `upsert_program_tab` sebagai `<img src>` dan muncul di page program.
8. `browser_upload_url` berfungsi tanpa login dan tamat bersama `expires_at`.

## Bila siap

Tunjukkan contoh satu aliran penuh (3 langkah di atas) dengan output sebenar, dan senaraikan file yang diubah.
