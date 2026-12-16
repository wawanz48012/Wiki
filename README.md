# ISEKAI GATE Wiki

Fan wiki non-profit ISEKAI GATE. Antarmuka bahasa Inggris (player beragam),
tampilan mobile-first: sidebar desktop / drawer mobile, tanpa tree.

## Stack

- **Hosting:** Vercel (target `isekai-gate.vercel.app`)
- **Database:** Supabase PostgreSQL, schema terpisah `isekai_gate`
- **Gambar:** Cloudinary cloud `fk0u6wco`. Repo ini hanya berisi kode/teks
  dan URL gambar — **tidak ada file media biner dan tidak ada base64 gambar
  di repo**.
- **Edit:** dua versi UI. Viewer (belum login) hanya membaca. Admin/editor
  login lokal ID + password bcrypt cost 10. Sementara 1 akun admin dan
  1 akun editor. Discord belum dipakai.
- **Database:** schema `isekai_gate` dengan tabel `users`, `content`,
  `edit_log`. Baris user: id 1 username `admin` role `admin`, id 2
  username `editor` role `editor`. `password_hash` sengaja kosong,
  diisi manual oleh admin dengan hash bcrypt cost 10.

## Aturan upload gambar editor

Konversi dilakukan di frontend sebelum gambar dikirim ke mana pun, supaya
editor tidak asal memasukkan file raksasa:

| Jenis | Aturan |
|---|---|
| Ikon item/figure/badge/rune, pixel hero, skin | WebP, maks 256×256, kualitas 0.9 |
| Screenshot galeri / item | WebP, maks lebar 1600px, kualitas 0.8 |
| Splash art hero | **Pengecualian:** kualitas asli, tidak dikonversi ke WebP, tidak diperkecil paksa |
| File asli > 10 MB | Ditolak dengan pesan jelas |

Editor melihat ukuran sebelum → sesudah konversi. Hero baru dari editor
normalnya tanpa splash art (official tidak menyediakannya); splash
menyusul dari admin.

## Struktur

```
index.html          shell SPA (topbar, sidebar, modal)
assets/styles.css   tema gelap, viewer vs editor UI, tier list MC–T5
assets/data.js      IMAGE_URLS (Cloudinary) + data wiki: Introduction,
                    22 hero, 67 item, figure, badge, rune, tier list, mode
assets/app.js       router, render halaman, editor inline, crop,
                    konversi WebP, login lokal
api/auth/login.js   login lokal ID + password bcrypt
api/me.js           status login
api/logout.js
api/content.js      CRUD konten + edit_log (wajib sesi admin/editor)
lib/session.js      cookie sesi bertanda tangan HMAC
```

## Environment variables (Vercel)

| Nama | Isi |
|---|---|
| `DATABASE_URL` | Connection string PostgreSQL Supabase |
| `SESSION_SECRET` | String acak panjang untuk tanda tangan cookie |

## Status

Snapshot frontend dari Space preview (16 Des 2026): Introduction, 22 hero,
67 item, figures, badges, runes, tier list MC–T5 (8 tingkat, merah menyala
ke biru gelap padam, ikon kotak ala TierMaker, baris bisa digeser editor),
editor dua versi UI, konversi WebP kecuali splash art. Semua 143 gambar
frontend sudah di Cloudinary dan dirujuk lewat URL di `assets/data.js`.

Database schema dan baris admin/editor sudah disiapkan. Belum tersambung:
deploy Vercel + environment variable, pengisian password_hash manual,
penyimpanan edit frontend ke `api/content.js`, dan upload hasil konversi
ke Cloudinary lewat backend.
