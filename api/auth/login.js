const bcrypt = require("bcryptjs");
const { db } = require("../../lib/db");
const { sessionCookie } = require("../../lib/session");
// Login lokal ID + password. Hash bcrypt cost 10 diisi manual di isekai_gate.users.password_hash.
module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const username = String((req.body || {}).username || "").trim();
  const password = String((req.body || {}).password || "");
  if (!username || !password) return res.status(400).json({ error: "ID dan password wajib diisi" });
  try {
    const { rows } = await db().query(
      "select id, username, password_hash, role from isekai_gate.users where username=$1 and is_active=true", [username]);
    const user = rows[0];
    const ok = user && user.password_hash && await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "ID atau password salah" });
    res.setHeader("Set-Cookie", sessionCookie({ id: user.id, username: user.username, role: user.role }));
    return res.json({ user: { id: user.id, username: user.username, role: user.role } });
  } catch (e) { return res.status(500).json({ error: "Login belum siap: database belum tersambung" }); }
};
