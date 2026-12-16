const crypto = require("crypto");
const { readSession } = require("../lib/session");

const FOLDERS = {
  icon: "isekai-gate/icons",
  gallery: "isekai-gate/gallery",
  splash: "isekai-gate/heroes/splash"
};
const TYPES = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };
const MAX_BYTES = 10 * 1024 * 1024;

module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const s = readSession(req);
  if (!s || !["admin", "editor"].includes(s.role)) {
    return res.status(401).json({ error: "Login editor diperlukan" });
  }
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(500).json({ error: "Cloudinary belum dikonfigurasi" });
  }
  const { kind, contentType, dataBase64 } = req.body || {};
  if (!FOLDERS[kind]) return res.status(400).json({ error: "Jenis gambar tidak valid" });
  if (!TYPES[contentType]) return res.status(400).json({ error: "Tipe gambar tidak valid" });
  if (kind !== "splash" && contentType !== "image/webp") {
    return res.status(400).json({ error: "Gambar selain splash art wajib WebP" });
  }
  if (!dataBase64 || typeof dataBase64 !== "string") {
    return res.status(400).json({ error: "Data gambar kosong" });
  }
  let buffer;
  try { buffer = Buffer.from(dataBase64, "base64"); } catch { buffer = null; }
  if (!buffer || !buffer.length) return res.status(400).json({ error: "Data gambar tidak valid" });
  if (buffer.length > MAX_BYTES) return res.status(413).json({ error: "Gambar lebih dari 10 MB" });

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = FOLDERS[kind];
  const signature = crypto.createHash("sha1")
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");
  const form = new FormData();
  form.append("file", new Blob([buffer], { type: contentType }), `wiki-${kind}.${TYPES[contentType]}`);
  form.append("api_key", apiKey);
  form.append("timestamp", String(timestamp));
  form.append("folder", folder);
  form.append("signature", signature);

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: form
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.secure_url) {
      return res.status(502).json({ error: "Upload Cloudinary gagal" });
    }
    return res.json({ secure_url: data.secure_url, public_id: data.public_id });
  } catch {
    return res.status(502).json({ error: "Upload Cloudinary gagal" });
  }
};
