const { sessionCookie } = require("../../lib/session");

// Discord mengembalikan user ke sini dengan ?code=...
// Code ditukar token, lalu profil diambil untuk sesi + log edit.
module.exports = async (req, res) => {
  const code = new URL(req.url, "https://x").searchParams.get("code");
  const origin = `https://${req.headers.host}`;
  if (!code) return res.status(400).send("Code tidak ada.");

  const tokenRes = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID || "",
      client_secret: process.env.DISCORD_CLIENT_SECRET || "",
      grant_type: "authorization_code",
      code,
      redirect_uri: `${origin}/api/auth/callback`
    })
  });
  if (!tokenRes.ok) return res.status(502).send("Tukar code ke Discord gagal.");
  const { access_token } = await tokenRes.json();

  const meRes = await fetch("https://discord.com/api/users/@me", {
    headers: { authorization: `Bearer ${access_token}` }
  });
  if (!meRes.ok) return res.status(502).send("Ambil profil Discord gagal.");
  const me = await meRes.json();

  res.writeHead(302, {
    Location: "/",
    "Set-Cookie": sessionCookie({ id: me.id, username: me.username })
  });
  res.end();
};
