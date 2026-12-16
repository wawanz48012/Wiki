// Mulai login Discord (OAuth2). Syarat edit hanya login Discord,
// tidak wajib member server mana pun.
module.exports = (req, res) => {
  const id = process.env.DISCORD_CLIENT_ID;
  if (!id) return res.status(503).send("DISCORD_CLIENT_ID belum diatur.");
  const origin = `https://${req.headers.host}`;
  const url = new URL("https://discord.com/oauth2/authorize");
  url.searchParams.set("client_id", id);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("redirect_uri", `${origin}/api/auth/callback`);
  url.searchParams.set("scope", "identify");
  res.writeHead(302, { Location: url.toString() });
  res.end();
};
