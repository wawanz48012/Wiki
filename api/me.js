const { readSession } = require("../lib/session");

module.exports = (req, res) => {
  const s = readSession(req);
  res.setHeader("cache-control", "no-store");
  res.json({ user: s ? { id: s.id, username: s.username, role: s.role } : null });
};
