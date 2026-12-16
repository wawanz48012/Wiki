const { clearCookie } = require("../lib/session");

module.exports = (req, res) => {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  res.setHeader("Set-Cookie", clearCookie);
  return res.json({ ok: true });
};
