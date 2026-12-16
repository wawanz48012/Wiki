# ISEKAI GATE Wiki

Fan wiki non-profit ISEKAI GATE. Antarmuka bahasa Inggris (player beragam),
tampilan mobile-first: sidebar desktop / drawer mobile, tanpa tree.

## Stack

- **Hosting:** Vercel (target `isekai-gate.vercel.app`)
- **CMS:** Google Sheet, ditulis lewat Apps Script Web App (menyusul)
- **Gambar:** Cloudinary cloud `fk0u6wco`. Repo ini hanya berisi kode/teks
  dan URL gambar — **tidak ada file media biner dan tidak ada base64 gambar
  di repo**.
- **Edit:** dua versi UI. Viewer (belum login) hanya membaca. Editor
  (login Discord, akun apa pun, tidak wajib member server) melihat tombol
  Edit / + Add / Delete untuk semua konten: Introduction, hero, item,
  figure, badge, rune, tier list, dan mode. Endpoint simpan juga menolak
  tanpa sesi sah dan mencatat ID + username Discord di log edit.
- **Backup:** salinan Sheet di Drive pribadi admin.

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
                    konversi WebP, login Discord
api/auth/discord.js mulai OAuth Discord
api/auth/callback.js tukar code, buat sesi
api/me.js           status login
api/logout.js
api/edit.js         simpan edit ke Sheet (wajib sesi Discord)
lib/session.js      cookie sesi bertanda tangan HMAC
```

## Environment variables (Vercel)

| Nama | Isi |
|---|---|
| `DISCORD_CLIENT_ID` | Client ID aplikasi Discord |
| `DISCORD_CLIENT_SECRET` | Client Secret aplikasi Discord |
| `SESSION_SECRET` | String acak panjang untuk tanda tangan cookie |
| `SHEET_WEBHOOK_URL` | URL Apps Script Web App yang menulis ke Google Sheet |

Redirect URI di aplikasi Discord:
`https://isekai-gate.vercel.app/api/auth/callback`

## Google Sheet (rencana tab)

- `heroes` — slug, name, rarity, tier, image_url, description,
  basic_attack, dash, ultimate, badges, build_ba, build_dash, build_ult, skins
- `items`, `runes`, `badges` — slug, name, rarity, image_url, description
- `tier_lists` — mode, tier, hero_slug
- `modes` — slug, name, description
- `edit_log` — edited_at, editor_id, editor_username, page, title,
  description, image_url

## Status

Snapshot frontend dari Space preview (16 Des 2026): Introduction, 22 hero,
67 item, figures, badges, runes, tier list MC–T5 (8 tingkat, merah menyala
ke biru gelap padam, ikon kotak ala TierMaker, baris bisa digeser editor),
editor dua versi UI, konversi WebP kecuali splash art. Semua 143 gambar
frontend sudah di Cloudinary dan dirujuk lewat URL di `assets/data.js`.

Belum tersambung: database baru + penyimpanan edit ke backend (edit masih
tersimpan lokal di browser), upload hasil konversi ke Cloudinary lewat
backend, search, dan edit history. Login Discord memakai `api/` bila
terdeploy di Vercel; di preview statis tombol login masuk editor preview
lokal.
