const { db } = require("../lib/db");
const { readSession } = require("../lib/session");
const TYPES = ["hero","item","figure","badge","rune","tier_list","guide","mode"];
module.exports = async (req, res) => {
  res.setHeader("cache-control", "no-store");
  try {
    if (req.method === "GET") {
      const type = req.query.type;
      const q = type && TYPES.includes(type)
        ? await db().query("select type, slug, data, updated_at from isekai_gate.content where type=$1 order by slug", [type])
        : await db().query("select type, slug, data, updated_at from isekai_gate.content order by type, slug");
      return res.json({ content: q.rows });
    }
    const s = readSession(req);
    if (!s || !["admin","editor"].includes(s.role)) return res.status(401).json({ error: "Login editor diperlukan" });
    const { type, slug, data } = req.body || {};
    if (!TYPES.includes(type) || !slug) return res.status(400).json({ error: "type dan slug wajib valid" });
    const before = (await db().query("select data from isekai_gate.content where type=$1 and slug=$2", [type, slug])).rows[0];
    if (req.method === "DELETE") {
      await db().query("delete from isekai_gate.content where type=$1 and slug=$2", [type, slug]);
      await db().query("insert into isekai_gate.edit_log(user_id,username,role,action,content_type,content_slug,before_data) values($1,$2,$3,'delete',$4,$5,$6)", [s.id,s.username,s.role,type,slug,before?before.data:null]);
      return res.json({ ok: true });
    }
    if (req.method === "POST" || req.method === "PUT") {
      await db().query("insert into isekai_gate.content(type,slug,data,updated_by) values($1,$2,$3,$4) on conflict(type,slug) do update set data=excluded.data, updated_by=excluded.updated_by, updated_at=now()", [type,slug,data||{},s.id]);
      await db().query("insert into isekai_gate.edit_log(user_id,username,role,action,content_type,content_slug,before_data,after_data) values($1,$2,$3,$4,$5,$6,$7,$8)", [s.id,s.username,s.role,before?'update':'create',type,slug,before?before.data:null,data||{}]);
      return res.json({ ok: true });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) { return res.status(500).json({ error: "Database belum tersambung" }); }
};
