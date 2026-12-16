# ISEKAI GATE Wiki

Fan wiki non-profit ISEKAI GATE. Struktur tampilan mirip fake library /
sidebar Prydwen (Home, Database, Tier Lists, Modes), tanpa tree.

## Stack

- **Hosting:** Vercel (target `isekai-gate.vercel.app`)
- **CMS:** Google Sheet, ditulis lewat Apps Script Web App
- **Gambar:** Cloudinary (URL `res.cloudinary.com`)
- **Edit:** inline dari ikon titik tiga transparan di pojok kanan atas.
  Ikon hanya muncul setelah **login Discord** (akun Discord apa pun,
  tidak wajib member server). Endpoint simpan juga menolak tanpa sesi sah.
  Setiap edit tercatat dengan ID + username Discord di log edit.
- **Backup:** salinan Sheet di Drive pribadi admin.

## Struktur

```
index.html          halaman utama (SPA hash-routing)
assets/app.js       router, sidebar, library grid, profil hero, tier list, dialog edit
assets/data.js      data contoh kerangka (nanti diganti baca Google Sheet)
assets/styles.css   tema gelap, sidebar desktop / drawer mobile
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

Kerangka awal. Data masih contoh di `assets/data.js`; baca Sheet,
upload Cloudinary, dan isi konten menyusul.
