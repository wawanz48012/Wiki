const { readSession } = require("../lib/session");

// Simpan edit ke Google Sheet lewat Apps Script Web App (SHEET_WEBHOOK_URL).
// Keamanan ditegakkan di sini, bukan cuma menyembunyikan ikon edit:
// tanpa sesi Discord yang sah, request ditolak.
// Setiap edit dikirim bersama ID + username Discord untuk log edit.
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  const s = readSession(req);
  if (!s) return res.status(401).json({ error: "login Discord dulu" });

  const { page, title, description, image_url } = req.body || {};
  if (!page || !title) return res.status(400).json({ error: "page/title wajib" });
  if (image_url && !/^https:\/\/res\.cloudinary\.com\//.test(image_url))
    return res.status(400).json({ error: "gambar harus dari Cloudinary" });

  const payload = {
    page: String(page).slice(0, 200),
    title: String(title).slice(0, 120),
    description: String(description || "").slice(0, 4000),
    image_url: String(image_url || ""),
    editor_id: s.id,
    editor_username: s.username,
    edited_at: new Date().toISOString()
  };

  if (!process.env.SHEET_WEBHOOK_URL)
    return res.status(503).json({ error: "SHEET_WEBHOOK_URL belum diatur" });

  const r = await fetch(process.env.SHEET_WEBHOOK_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!r.ok) return res.status(502).json({ error: "tulis ke Sheet gagal" });
  res.json({ ok: true });
};
