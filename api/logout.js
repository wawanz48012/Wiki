const { clearCookie } = require("../lib/session");

module.exports = (req, res) => {
  res.setHeader("Set-Cookie", clearCookie);
  res.json({ ok: true });
};
