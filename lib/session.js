const crypto = require("crypto");

// Sesi login Discord disimpan di cookie bertanda tangan HMAC.
// SESSION_SECRET wajib diisi di environment Vercel.
const COOKIE = "wiki_session";

function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", process.env.SESSION_SECRET || "")
    .update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verify(token) {
  if (!token || !process.env.SESSION_SECRET) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expect = crypto.createHmac("sha256", process.env.SESSION_SECRET)
    .update(body).digest("base64url");
  if (sig.length !== expect.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch { return null; }
}

function readSession(req) {
  const cookies = Object.fromEntries(
    (req.headers.cookie || "").split(";").map(s => s.trim().split("=").map(decodeURIComponent))
      .filter(p => p.length === 2));
  return verify(cookies[COOKIE]);
}

function sessionCookie(user) {
  // Masa sesi berdasarkan role: admin 30 hari, editor 6 jam.
  const maxAge = user && user.role === "admin" ? 30 * 24 * 3600 : 6 * 3600;
  const token = sign({ ...user, exp: Date.now() + maxAge * 1000 });
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

const clearCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT`;

module.exports = { readSession, sessionCookie, clearCookie };
