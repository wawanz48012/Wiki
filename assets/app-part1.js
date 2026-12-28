/* ISEKAI GATE Wiki — frontend app (snapshot from the Space preview).
   Viewer UI (read-only) vs editor UI (Discord login): Edit / + Add /
   delete controls only render for editors. Editor image uploads are
   converted to WebP in the browser, except splash art. */
/* ---------- normalisasi hero: semua field profil jadi data dinamis ---------- */
function defaultSkillDetails(){
  return [
    { cls:"ba", kind:"Basic Attack", name:"", pct:"", desc:"", cooldown:"", stacks:"" },
    { cls:"dash", kind:"Dash", name:"", pct:"", desc:"", cooldown:"", stacks:"" },
    { cls:"ult", kind:"Ultimate", name:"", pct:"", desc:"", cooldown:"", stacks:"" }
  ];
}
function normalizeHero(h){
  if (!h || typeof h !== "object") return h;
  h.name = String(h.name || "");
  h.rarity = h.rarity || "Epic";
  h.tier = h.tier || "";
  h.role = h.role || "";
  h.type = h.type || "";
  h.focus = h.focus || "";
  if (!h.focus && Array.isArray(h.guideTags)) {
    h.guideTags.forEach(function(t){
      if (t.cls === "ba") h.focus = "Basic Attack";
      if (t.cls === "ulti" || t.cls === "ultimate") h.focus = "Ultimate";
      if (t.cls === "dash") h.focus = "Dash";
    });
  }
  h.lede = h.lede || "";
  h.backstory = h.backstory || "";
  h.art = cleanIconSrc(h.art); h.pixel = cleanIconSrc(h.pixel);
  if (!Array.isArray(h.statsRows)) {
    h.statsRows = [];
    if (h.level) h.statsRows.push({ key:"Level", value:"Lv." + h.level });
    if (h.hp) h.statsRows.push({ key:"HP", value:String(h.hp) });
    if (h.atk) h.statsRows.push({ key:"ATK", value:String(h.atk) });
    if (h.speed) h.statsRows.push({ key:"Move Speed", value:String(h.speed) });
    if (h.skills) {
      [["Basic Attack",h.skills.ba],["Dash",h.skills.dash],["Ultimate",h.skills.ult]].forEach(function(pair){
        if (pair[1] && pair[1].name) h.statsRows.push({ key:pair[0], value:pair[1].name + (pair[1].value ? " " + pair[1].value : "") });
      });
    }
  }
  var defs = defaultSkillDetails();
  var existing = Array.isArray(h.skillDetails) ? h.skillDetails : [];
  h.skillDetails = defs.map(function(d, i){
    var s = existing.filter(function(x){ return x && x.cls === d.cls; })[0] || existing[i] || {};
    var meta = Array.isArray(s.meta) ? s.meta : [];
    function metaVal(label){
      var found = meta.filter(function(m){ return String(m[0]).toLowerCase().indexOf(label) !== -1; })[0];
      return found ? String(found[1]) : "";
    }
    return { cls:d.cls, kind:d.kind, name:s.name || "", pct:s.pct || "", desc:s.desc || "",
      cooldown:s.cooldown || metaVal("cooldown"), stacks:s.stacks || metaVal("stack") };
  });
  if (!Array.isArray(h.badgeChoices)) h.badgeChoices = [];
  if (!Array.isArray(h.badgeEquipped)) {
    h.badgeEquipped = [];
    if (Array.isArray(h.badges)) {
      h.badges.forEach(function(b){
        var match = BADGES.filter(function(x){ return x.name === b.name; })[0];
        if (match && h.badgeEquipped.indexOf(match.id) === -1) h.badgeEquipped.push(match.id);
      });
    }
  }
  if (!Array.isArray(h.skinsHero)) h.skinsHero = [];
  if (!Array.isArray(h.skinsWeapon)) h.skinsWeapon = [];
  if (!Array.isArray(h.runeRec)) h.runeRec = [];
  if (!h.builds || typeof h.builds !== "object") h.builds = {};
  ["ba","dash","ult"].forEach(function(k){
    if (!h.builds[k] || typeof h.builds[k] !== "object") h.builds[k] = { note:"", items:[] };
    if (!Array.isArray(h.builds[k].items)) h.builds[k].items = [];
    h.builds[k].note = h.builds[k].note || "";
  });
  if (!Array.isArray(h.gallery)) {
    h.gallery = [];
    if (h.art && h.galleryArt) h.gallery.push({ src:h.art, caption:h.name + " splash art" });
    if (h.info) h.gallery.push({ src:cleanIconSrc(h.info), caption:"Hero Info " + h.name + (h.level ? " — Lv." + h.level : "") });
    if (h.pixel) h.gallery.push({ src:h.pixel, caption:"Pixel " + h.name });
    if (Array.isArray(h.shots)) h.shots.forEach(function(s){
      h.gallery.push({ src:cleanIconSrc(s.src), caption:s.caption || "" });
    });
    h.gallery = h.gallery.filter(function(g){ return g.src; });
  }
  return h;
}
function normalizeFigure(f){
  f.level = f.level || ""; f.rarity = f.rarity || "";
  f.icon = cleanIconSrc(f.icon);
  return f;
}
function normalizeBadge(b){ b.icon = cleanIconSrc(b.icon); return b; }
function normalizeRune(r){
  r.level = r.level || ""; r.rarity = r.rarity || ""; r.total = r.total || "";
  r.icon = cleanIconSrc(r.icon);
  return r;
}
function normalizeUnit(u){
  u.cat = u.cat || ""; u.chapter = u.chapter || "";
  u.hp = u.hp || ""; u.atk = u.atk || ""; u.moveSpeed = u.moveSpeed || "";
  u.attackType = u.attackType || ""; u.attackRange = u.attackRange || ""; u.scaling = u.scaling || "";
  u.desc = u.desc || "";
  u.icon = cleanIconSrc(u.icon);
  return u;
}
HEROES.forEach(normalizeHero);
FIGURES.forEach(normalizeFigure);
BADGES.forEach(normalizeBadge);
RUNES.forEach(normalizeRune);
function normalizeBuff(b){
  b.cat = b.cat || ""; b.source = b.source || ""; b.duration = b.duration || "";
  b.desc = b.desc || ""; b.key = b.key || "";
  b.icon = cleanIconSrc(b.icon);
  return b;
}
function normalizeOther(b){
  normalizeBuff(b);
  /* Nama Others berasal dari nama aset game; angka ID/varian di nama tidak
     ditampilkan. Nama portrait resmi dipertahankan apa adanya (mis. A-7999,
     No. 4 Batter Mel), begitu pula jumlah dalam kurung seperti Rune Box (10x). */
  if (b.cat !== "portrait") {
    b.name = String(b.name || "")
      .replace(/(^|\s)\d+(?=\s|$)/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  b.source = String(b.source || "")
    .replace(/^Portrait for hero skin \d+\.?$/i, "Hero skin portrait.")
    .replace(/\bhero skin \d+\b/gi, "hero skin");
  return b;
}
if (typeof BLESSINGS !== "undefined") BLESSINGS.forEach(normalizeBuff);
LEGION.forEach(normalizeUnit);
BOSSES.forEach(normalizeUnit);
BUFFS.forEach(normalizeBuff);
FIELD_ITEMS.forEach(normalizeBuff);
OTHERS.forEach(normalizeOther);
TIER_ROWS.forEach(function(r){ r.note = r.note || ""; if (!Array.isArray(r.ids)) r.ids = []; });

/* ---------- tier list: definisi 8 warna + migrasi data lama ----------
   Store lama hanya punya T0/T0.5/T3 dengan warna gold/cyan/grey. Sekali saja
   (selama tierVersion belum 2) baris lama dilengkapi jadi MC..T5, warnanya
   diganti gradasi merah->biru, dan Player dipindah ke MC. Sesudah editor
   menyimpan, urutan/warna pilihannya dihormati apa adanya, termasuk kalau
   MC dihapus atau Player dipindah lagi. */
var TIER_DEFS = [
  ["MC","heat-1"],["T0","heat-2"],["T0.5","heat-3"],["T1","heat-4"],
  ["T2","heat-5"],["T3","heat-6"],["T4","heat-7"],["T5","heat-8"]
];
var TIER_COLORS = [
  ["heat-1","1 · Magenta-red — hottest (MC)"],
  ["heat-2","2 · Glowing red (T0)"],
  ["heat-3","3 · Orange (T0.5)"],
  ["heat-4","4 · Yellow (T1)"],
  ["heat-5","5 · Green (T2)"],
  ["heat-6","6 · Teal (T3)"],
  ["heat-7","7 · Blue (T4)"],
  ["heat-8","8 · Dim dark blue (T5)"]
];
function tierClsFor(label, cls){
  if (/^heat-[1-8]$/.test(cls || "")) return cls;
  if (cls === "t0") return "heat-2";
  if (cls === "t05") return "heat-3";
  if (cls === "t3") return "heat-6";
  var up = String(label || "").trim().toUpperCase();
  for (var i = 0; i < TIER_DEFS.length; i++) if (TIER_DEFS[i][0] === up) return TIER_DEFS[i][1];
  return "heat-8";
}
function tierClsStep(cls, delta){
  var n = Number(String(cls || "").replace("heat-", "")) || 8;
  n = Math.max(1, Math.min(8, n + delta));
  return "heat-" + n;
}
function normalizeTierFrame(v){
  return ["red","green","blue","yellow"].indexOf(v) !== -1 ? v : "";
}
function tierFrameLabel(v){
  return v === "red" ? "Red frame — Basic Attack build"
    : v === "green" ? "Green frame — Dash build"
    : v === "blue" ? "Blue frame — Ultimate build"
    : v === "yellow" ? "Yellow frame — Item/proc build" : "";
}
function normalizeTierRow(r){
  /* satu hero boleh muncul beberapa kali (build berbeda); frames adalah
     array sejajar ids, format lama objek {heroId:frame} tetap dibaca */
  var ids = [], frames = [];
  (Array.isArray(r.ids) ? r.ids : []).forEach(function(id, i){
    if (!heroById(id)) return;
    ids.push(id);
    frames.push(normalizeTierFrame(Array.isArray(r.frames) ? r.frames[i]
      : (r.frames && r.frames[id])));
  });
  return { tier:String(r.tier), cls:tierClsFor(r.tier, r.cls), note:r.note || "",
    ids:ids, frames:frames };
}
function tierFrameAt(r, i){
  return normalizeTierFrame(Array.isArray(r.frames) ? r.frames[i]
    : (r.frames && r.frames[(r.ids || [])[i]]));
}
function migrateTierRows(rows){
  var used = {}, byLabel = {};
  rows.forEach(function(r, i){
    var up = String(r.tier || "").trim().toUpperCase();
    var isDef = TIER_DEFS.some(function(d){ return d[0] === up; });
    if (isDef && byLabel[up] === undefined) { byLabel[up] = i; used[i] = true; }
  });
  var out = TIER_DEFS.map(function(d){
    var old = byLabel[d[0]] !== undefined ? rows[byLabel[d[0]]] : null;
    return normalizeTierRow({ tier:d[0], cls:d[1], note:old ? (old.note || "") : "",
      ids:old ? (old.ids || []).slice() : [], frames:old ? old.frames : {} });
  });
  rows.forEach(function(r, i){ if (!used[i]) out.push(normalizeTierRow(r)); });
  /* Player pindah ke MC, dari tier mana pun dia sebelumnya */
  out.forEach(function(r){
    var keep = [];
    (r.ids || []).forEach(function(id, i){ if (id !== "player") keep.push(i); });
    r.frames = keep.map(function(i){ return tierFrameAt(r, i); });
    r.ids = keep.map(function(i){ return r.ids[i]; });
  });
  if (heroById("player")) { out[0].ids.unshift("player"); out[0].frames.unshift("blue"); }
  return out;
}
function syncTierHeroLabels(){
  TIER_ROWS.forEach(function(r){
    (r.ids || []).forEach(function(id){
      var h = heroById(id);
      if (h) h.tier = r.tier;
    });
  });
}

/* ---------- tier list per mode: Gate Defense, Pinata Party, Boss Rush,
   Rift Raid. Tier list lama menjadi Gate Defense; mode lain mulai dari
   salinan struktur yang sama dan bisa diedit sendiri-sendiri. Tiap mode
   juga punya komentar editor per hero (alasan hero ada di tier itu). */
var TIER_MODES = [
  { key:"gate-defense", label:"Gate Defense" },
  { key:"pinata-party", label:"Pinata Party" },
  { key:"boss-rush", label:"Boss Rush" },
  { key:"rift-raid", label:"Rift Raid" }
];
function tierModeLabel(key){
  for (var i = 0; i < TIER_MODES.length; i++) if (TIER_MODES[i].key === key) return TIER_MODES[i].label;
  return "Gate Defense";
}
function isTierModeKey(key){
  return TIER_MODES.some(function(m){ return m.key === key; });
}
function cloneTierRows(rows){ return JSON.parse(JSON.stringify(rows || [])); }
function normalizeTierComments(list){
  if (!Array.isArray(list)) return [];
  return list.filter(function(c){
    return c && typeof c === "object" && c.id && heroById(c.heroId) && String(c.text || "").trim();
  }).map(function(c){
    return { id:String(c.id), heroId:c.heroId, text:String(c.text).trim(),
      author:String(c.author || ""), updatedAt:Number(c.updatedAt) || 0 };
  });
}
function normalizeTierRowsList(rows, tierVersion){
  var loaded = (Array.isArray(rows) ? rows : []).filter(function(r){
    return r && typeof r === "object" && typeof r.tier === "string";
  }).map(normalizeTierRow);
  return Number(tierVersion) >= 2 ? loaded : migrateTierRows(loaded);
}
/* bangun TIER_LISTS dari store: format baru tierLists, atau format lama
   tierRows (jadi Gate Defense, mode lain salinannya) */
function tierListsFromStore(store){
  var out = {};
  var src = store && store.tierLists && typeof store.tierLists === "object" && !Array.isArray(store.tierLists)
    ? store.tierLists : null;
  var gateRows = null;
  if (src && src["gate-defense"] && Array.isArray(src["gate-defense"].rows)) {
    gateRows = normalizeTierRowsList(src["gate-defense"].rows, 2);
  } else if (store && Array.isArray(store.tierRows)) {
    gateRows = normalizeTierRowsList(store.tierRows, store.tierVersion);
  } else {
    gateRows = cloneTierRows(TIER_ROWS).map(normalizeTierRow);
  }
  TIER_MODES.forEach(function(m){
    var entry = src ? src[m.key] : null;
    if (entry && Array.isArray(entry.rows)) {
      out[m.key] = { rows:normalizeTierRowsList(entry.rows, 2),
        comments:normalizeTierComments(entry.comments) };
    } else if (m.key === "gate-defense") {
      out[m.key] = { rows:gateRows, comments:normalizeTierComments(entry && entry.comments) };
    } else {
      out[m.key] = { rows:cloneTierRows(gateRows), comments:[] };
    }
  });
  return out;
}
var TIER_LISTS = tierListsFromStore(null);
TIER_ROWS = TIER_LISTS["gate-defense"].rows;
function currentTierModeKey(){
  return (typeof state !== "undefined" && state && isTierModeKey(state.tierMode))
    ? state.tierMode : "gate-defense";
}
function currentTierList(){ return TIER_LISTS[currentTierModeKey()]; }
function currentTierRows(){ return currentTierList().rows; }
function setTierRowsForMode(mode, rows){
  if (!TIER_LISTS[mode]) TIER_LISTS[mode] = { rows:[], comments:[] };
  TIER_LISTS[mode].rows = rows;
  if (mode === "gate-defense") { TIER_ROWS = rows; syncTierHeroLabels(); }
}
function tierLabelForHero(rows, heroId){
  for (var i = 0; i < (rows || []).length; i++) {
    if ((rows[i].ids || []).indexOf(heroId) !== -1) return rows[i].tier;
  }
  return "";
}

/* ---------- tips per mode: kartu editor di halaman Modes, bisa menempelkan
   ikon entitas terkait (hero/item/legion/boss/figure/rune/badge/buff/
   field item) supaya pembaca tahu persis yang dimaksud, mis. Queenata
   dan item Legendary Elos di Pinata Party ---------- */
var TIP_ENTITY_KINDS = [
  { key:"hero", label:"Hero" },
  { key:"item", label:"Item" },
  { key:"legion", label:"Legion" },
  { key:"boss", label:"Boss" },
  { key:"figure", label:"Figure" },
  { key:"rune", label:"Rune" },
  { key:"badge", label:"Badge" },
  { key:"buff", label:"Buff" },
  { key:"fieldItem", label:"Field Item" }
];
function tipEntityKindLabel(kind){
  for (var i = 0; i < TIP_ENTITY_KINDS.length; i++) if (TIP_ENTITY_KINDS[i].key === kind) return TIP_ENTITY_KINDS[i].label;
  return kind;
}
function tipEntityList(kind){
  return { hero:HEROES, item:ITEMS, legion:LEGION, boss:BOSSES, figure:FIGURES,
    rune:RUNES, badge:BADGES, buff:BUFFS, fieldItem:FIELD_ITEMS }[kind] || [];
}
function tipEntityByRef(kind, id){
  var list = tipEntityList(kind);
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function normalizeTipEntities(list){
  if (!Array.isArray(list)) return [];
  var seen = {}, out = [];
  list.forEach(function(ref){
    if (!ref || typeof ref !== "object" || !ref.kind || !ref.id) return;
    var key = ref.kind + ":" + ref.id;
    if (seen[key]) return;
    if (!TIP_ENTITY_KINDS.some(function(k){ return k.key === ref.kind; })) return;
    seen[key] = true;
    out.push({ kind:String(ref.kind), id:String(ref.id) });
  });
  return out;
}
function normalizeModeTips(src){
  var out = {};
  TIER_MODES.forEach(function(m){
    var list = (src && Array.isArray(src[m.key])) ? src[m.key] : [];
    out[m.key] = list.filter(function(t){
      return t && typeof t === "object" && t.id && String(t.text || "").trim();
    }).map(function(t){
      return { id:String(t.id), title:String(t.title || "").trim(), text:String(t.text).trim(),
        entities:normalizeTipEntities(t.entities),
        author:String(t.author || ""), updatedAt:Number(t.updatedAt) || 0 };
    });
  });
  return out;
}
var MODE_TIPS = normalizeModeTips(null);
function modeTipsFor(key){
  if (!MODE_TIPS[key]) MODE_TIPS[key] = [];
  return MODE_TIPS[key];
}

/* ---------- store lokal menyeluruh: hasil edit editor menimpa tampilan,
   data bawaan di kode tidak berubah dan tetap jadi isi awal ---------- */
var STORE_KEY = "isekai-gate-wiki-store-v2";
function loadStore(){
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    var data = JSON.parse(raw);
    return (data && typeof data === "object" && !Array.isArray(data)) ? data : null;
  } catch (e) { return null; }
}
function validList(list){ return Array.isArray(list) && list.every(function(x){ return x && typeof x === "object" && x.id && x.name; }); }
var WIKI_STORE = loadStore();
var SEASON10_UPDATES_SECTION = (GUIDES["about:updates"] && GUIDES["about:updates"].sections[0]) || null;
var SEASON10_UPDATES_DEC10 = (GUIDES["about:updates"] && GUIDES["about:updates"].sections[1]) || null;
var SEASON10_UPDATES_PREVIOUS = (GUIDES["about:updates"] && GUIDES["about:updates"].sections[2]) || null;
var SEASON10_EVENTS_SECTIONS = (GUIDES["about:events"] && GUIDES["about:events"].sections) || null;
var SEASON10_EVENTS_DESC = (GUIDES["about:events"] && GUIDES["about:events"].desc) || "";
var SEASON10_LOGIN_SECTION = null;
if (GUIDES["introduction"]) (GUIDES["introduction"].sections || []).forEach(function(sec){
  if (sec.title === "Login Reward") SEASON10_LOGIN_SECTION = sec;
});
var SECRET_BASEMENT_SECTION = null;
if (GUIDES["mode:gate-defense"]) (GUIDES["mode:gate-defense"].sections || []).forEach(function(sec){
  if (sec.title === "Secret Basement Boss") SECRET_BASEMENT_SECTION = sec;
});

/* ---------- Season 10 (24 Dec 2026) one-time migration ----------
   DB store lama menimpa data bawaan, jadi konten Season 10 digabung sekali
   ke store yang sudah ada tanpa menghapus editan editor (tier list, catatan
   Shiori, komentar). Penanda season10Applied ikut tersimpan saat editor
   menyimpan, sesudah itu penghapusan/editan editor dihormati apa adanya. */
var SEASON10_APPLIED = false;
var SEASON10_PATCH_DETAIL_APPLIED = false;
/* Detail Patch Note 24 Des 2026 (tabel balance/HP, event, bug fix) ditambah
   setelah migrasi Season 10 pertama. Migrasi sekali jalan terpisah: hanya
   mengganti section Dec 24 versi ringkasan lama, section/editor lain utuh. */
function applySeason10PatchDetail(store){
  if (!store || store.season10PatchDetailApplied) {
    SEASON10_PATCH_DETAIL_APPLIED = !!(store && store.season10PatchDetailApplied);
    return;
  }
  SEASON10_PATCH_DETAIL_APPLIED = true;
  var upd = GUIDES["about:updates"];
  if (!upd || !Array.isArray(upd.sections) || !SEASON10_UPDATES_SECTION) return;
  var idx = -1;
  upd.sections.forEach(function(sec, i){
    if (/December 24, 2026/.test(sec.title || "")) idx = i;
  });
  var fresh = JSON.parse(JSON.stringify(SEASON10_UPDATES_SECTION));
  if (idx < 0) { upd.sections.unshift(fresh); return; }
  if (JSON.stringify(upd.sections[idx]).indexOf("1,965,600") < 0)
    upd.sections[idx] = fresh;
}
var SEASON10_EVENTS_LOGIN_APPLIED = false;
/* Events Season 10 + Login Reward + revisi pasif item buff/nerf (25 Des 2026).
   Sekali jalan: mengisi Events bila masih placeholder, mengganti section
   Editor Note di Introduction dengan Login Reward (asli Shiori tetap utuh di
   Editor History), dan memperbarui pasif 4 item sesuai data 1.10.02. */
function applySeason10EventsLogin(store){
  if (!store || store.season10EventsLoginApplied) {
    SEASON10_EVENTS_LOGIN_APPLIED = !!(store && store.season10EventsLoginApplied);
    return;
  }
  SEASON10_EVENTS_LOGIN_APPLIED = true;
  var ev = GUIDES["about:events"];
  if (ev && SEASON10_EVENTS_SECTIONS
      && !(ev.sections || []).some(function(sec){ return /Bag Cleanup/.test(sec.title || ""); })) {
    ev.sections = JSON.parse(JSON.stringify(SEASON10_EVENTS_SECTIONS));
    if (SEASON10_EVENTS_DESC) ev.desc = SEASON10_EVENTS_DESC;
  }
  var intro = GUIDES["introduction"];
  if (intro && SEASON10_LOGIN_SECTION) {
    var secs = intro.sections || [];
    var hasLogin = secs.some(function(sec){ return sec.title === "Login Reward"; });
    if (!hasLogin) {
      var idx = -1;
      secs.forEach(function(sec, i){ if (/^Editor Note/.test(sec.title || "")) idx = i; });
      var fresh = JSON.parse(JSON.stringify(SEASON10_LOGIN_SECTION));
      if (idx >= 0) secs[idx] = fresh; else secs.push(fresh);
      intro.sections = secs;
    }
  }
  var passives = {
    "item-30027":"Create a spinning mace for 5s. Enemies hit take damage equal to 7% of your max HP (Cooldown 15s). Rotation speed increased by 50% in Season 10",
    "item-40027":"Create a spinning mace for 5s. Enemies hit take damage equal to 12% of your max HP (Cooldown 15s). Rotation speed increased in Season 10",
    "item-30033":"When an Ult deals damage to an enemy farther than 6 range, fire an explosive shot that deals extra damage equal to 90% of Ult Damage Amount (max 1 time per Ult)",
    "item-40033":"When an Ult deals damage to an enemy farther than 6 range, fire an explosive shot that deals extra damage equal to 150% of Ult Damage Amount (max 1 time per Ult)",
    "item-30034":"When using Ult, gain a shield equal to 15% of max HP for 3s. Then deal extra damage to nearby enemies equal to 65% of Ult Damage Amount",
    "item-40034":"When using Ult, gain a shield equal to 30% of max HP for 3s. Then deal extra damage to nearby enemies equal to 100% of Ult Damage Amount",
    "item-30043":"After using Dash, gain a shield equal to 5% of your max HP per nearby enemy for 3s",
    "item-40043":"After using Dash, gain a shield equal to 10% of your max HP per nearby enemy for 3s"
  };
  ITEMS.forEach(function(it){ if (passives[it.id]) it.passive = passives[it.id]; });
}
function applySeason10(store){
  if (!store || store.season10Applied) { SEASON10_APPLIED = !!(store && store.season10Applied); return; }
  SEASON10_APPLIED = true;
  function mergeById(list, additions){
    var seen = {};
    list.forEach(function(x){ seen[x.id] = true; });
    additions.forEach(function(x){ if (!seen[x.id]) list.push(JSON.parse(JSON.stringify(x))); });
  }
  if (typeof SEASON10_ITEMS !== "undefined") mergeById(ITEMS, SEASON10_ITEMS);
  if (typeof SEASON10_BOSSRUSH !== "undefined") mergeById(BOSSES, SEASON10_BOSSRUSH.map(normalizeUnit));
  var heroAtk = { player:"70", carrot:"50" };
  HEROES.forEach(function(h){
    if (heroAtk[h.id]) (h.statsRows || []).forEach(function(r){ if (r.key === "ATK") r.value = heroAtk[h.id]; });
    (h.skillDetails || []).forEach(function(sk){
      if (h.id === "carrot" && sk.kind === "Dash") sk.pct = "330%";
      if (h.id === "carrot" && sk.kind === "Ultimate") sk.pct = "360%";
      if (h.id === "carrot" && sk.kind === "Basic Attack") sk.stacks = "5 / 1.5s";
      if (h.id === "tippi" && sk.kind === "Dash") sk.pct = "170%";
      if (h.id === "mel" && sk.kind === "Ultimate") sk.cooldown = "20";
      if (h.id === "kanon" && sk.kind === "Ultimate") sk.cooldown = "21";
    });
    if (h.id === "miko") {
      h.skinsHero = h.skinsHero || [];
      [["Winter Forest Miko","https://res.cloudinary.com/fk0u6wco/image/upload/v1798174434/isekai-gate/heroes/fullbody/10704-miko-skin-10704.png"],
       ["Snow Blossom Miko","https://res.cloudinary.com/fk0u6wco/image/upload/v1798174435/isekai-gate/heroes/fullbody/10705-miko-skin-10705.png"]]
      .forEach(function(pair){
        if (!h.skinsHero.some(function(x){ return x.name === pair[0]; }))
          h.skinsHero.push({ icon:pair[1], name:pair[0], note:"Season 10 Aram Pass" });
      });
    }
  });
  var itemPassive = {
    "item-30034":"When using Ult, gain a shield equal to 15% of max HP for 3s. Then deal extra damage to nearby enemies equal to 65% of Ult Damage Amount",
    "item-40034":"When using Ult, gain a shield equal to 30% of max HP for 3s. Then deal extra damage to nearby enemies equal to 100% of Ult Damage Amount"
  };
  ITEMS.forEach(function(it){ if (itemPassive[it.id]) it.passive = itemPassive[it.id]; });
  FIGURES.forEach(function(f){
    if (f.id === "goddess-of-war") f.desc = "Adds Challenge Blessing to Level Up Blessings";
    if (f.id === "goddess-of-greed") f.desc = "Adds Core Silver Blessing to Level Up Blessings";
  });
  var bossHp = { "unit-20900":"34500", "unit-20910":"85000", "unit-20920":"210000",
    "unit-21900":"27500", "unit-21910":"80000", "unit-21920":"175000",
    "unit-22900":"80000", "unit-22910":"210000", "unit-22920":"675000",
    "unit-23900":"90000", "unit-23910":"210000", "unit-23920":"750000", "unit-23922":"750000" };
  BOSSES.forEach(function(b){ if (bossHp[b.id] && b.cat === "chapter") b.hp = bossHp[b.id]; });
  var upd = GUIDES["about:updates"];
  var fresh = null;
  try { fresh = JSON.parse(JSON.stringify(SEASON10_UPDATES_SECTION)); } catch (e) {}
  if (upd && fresh && !(upd.sections || []).some(function(sec){ return /December 24, 2026/.test(sec.title || ""); })) {
    var secs = (upd.sections || []).filter(function(sec){
      return sec.title !== "No patch notes yet" && sec.title !== "No updates yet";
    });
    if (!secs.some(function(sec){ return /December 10, 2026/.test(sec.title || ""); }) && typeof SEASON10_UPDATES_DEC10 !== "undefined")
      secs.unshift(JSON.parse(JSON.stringify(SEASON10_UPDATES_DEC10)));
    if (!secs.some(function(sec){ return sec.title === "Previous Announcements"; })
        && GUIDES["about:updates"] && SEASON10_UPDATES_PREVIOUS)
      secs.push(JSON.parse(JSON.stringify(SEASON10_UPDATES_PREVIOUS)));
    secs.unshift(fresh);
    upd.sections = secs;
  }
}
var SECRET_BASEMENT_APPLIED = false;
var SECRET_BASEMENT_CARDS_APPLIED = false;
var SECRET_BASEMENT_PLANK_APPLIED = false;
/* Secret Basement Boss (27 Des 2026, info komunitas Discord): section baru
   di halaman mode Gate Defense. Sekali jalan: ditambahkan ke guide DB yang
   sudah ada tanpa menimpa section/tips editor; sesudah penanda tersimpan,
   edit/hapus editor dihormati. Penanda kedua memastikan kartu boss/reward
   ikut masuk bila section versi awal sempat tersimpan editor. */
function applySecretBasementBoss(store){
  SECRET_BASEMENT_APPLIED = !!(store && store.secretBasementBossApplied);
  SECRET_BASEMENT_CARDS_APPLIED = !!(store && store.secretBasementCardsApplied);
  SECRET_BASEMENT_PLANK_APPLIED = !!(store && store.secretBasementPlankApplied);
  if (!store || (SECRET_BASEMENT_APPLIED && SECRET_BASEMENT_CARDS_APPLIED && SECRET_BASEMENT_PLANK_APPLIED)) return;
  SECRET_BASEMENT_APPLIED = true;
  SECRET_BASEMENT_CARDS_APPLIED = true;
  SECRET_BASEMENT_PLANK_APPLIED = true;
  var gd = GUIDES["mode:gate-defense"];
  if (!gd || !SECRET_BASEMENT_SECTION) return;
  gd.sections = gd.sections || [];
  var sec = null;
  gd.sections.forEach(function(s){ if (/basement boss/i.test(s.title || "")) sec = s; });
  if (!sec) {
    gd.sections.push(JSON.parse(JSON.stringify(SECRET_BASEMENT_SECTION)));
    return;
  }
  sec.blocks = sec.blocks || [];
  var freshCards = (SECRET_BASEMENT_SECTION.blocks || []).filter(function(b){ return b.t === "entityCards"; })[0];
  var cardsBlock = sec.blocks.filter(function(b){ return b.t === "entityCards"; })[0];
  if (!cardsBlock && freshCards) {
    sec.blocks.splice(1, 0, JSON.parse(JSON.stringify(freshCards)));
    cardsBlock = sec.blocks.filter(function(b){ return b.t === "entityCards"; })[0];
  }
  /* kartu plank/gate + fakta HP (27 Des 2026): ditambah sekali ke blok
     kartu yang sudah ada, tanpa menimpa editan editor lain */
  if (cardsBlock && freshCards) {
    cardsBlock.items = cardsBlock.items || [];
    var plank = (freshCards.items || []).filter(function(it){ return it.id === "optional-boss-gate"; })[0];
    if (plank && !cardsBlock.items.some(function(it){ return it.id === "optional-boss-gate"; }))
      cardsBlock.items.unshift(JSON.parse(JSON.stringify(plank)));
  }
  sec.blocks.forEach(function(b){
    if (b.t !== "ul") return;
    b.items = (b.items || []).map(function(it){
      if (/blocked by \*\*3 planks\*\*/.test(it) && it.indexOf("18,000") < 0)
        return it + " Each plank has **18,000 HP** on Impossible and **64,800 HP** on Nightmare.";
      return it;
    });
  });
}
var OTHERS_MAP_OBJECTS_APPLIED = false;
/* Others (27 Des 2026): kategori portrait/clan/treasure/stone/backpack/
   badge-extra/item-extra dihapus, diganti Map Objects. Sekali jalan:
   entri kategori terhapus dibuang dari store, lima Map Objects ditambah
   bila belum ada; kategori lain dan editan editor tidak disentuh.
   Sesudah penanda tersimpan, edit/hapus editor dihormati. */
function applyOthersMapObjects(store){
  OTHERS_MAP_OBJECTS_APPLIED = !!(store && store.othersMapObjectsApplied);
  if (!store || OTHERS_MAP_OBJECTS_APPLIED) return;
  OTHERS_MAP_OBJECTS_APPLIED = true;
  var removed = { portrait:1, clan:1, treasure:1, stone:1, backpack:1, "badge-extra":1, "item-extra":1 };
  OTHERS = OTHERS.filter(function(o){ return !removed[o.cat]; });
  (typeof MAP_OBJECT_OTHERS !== "undefined" ? MAP_OBJECT_OTHERS : []).forEach(function(entry){
    if (!OTHERS.some(function(o){ return o.id === entry.id; }))
      OTHERS.push(normalizeOther(JSON.parse(JSON.stringify(entry))));
  });
}
function applyWikiStore(store){
  if (!store || typeof store !== "object") return false;
  if (validList(store.heroes)) HEROES = store.heroes.map(normalizeHero);
  if (validList(store.items)) ITEMS = store.items;
  if (validList(store.figures)) FIGURES = store.figures.map(normalizeFigure);
  if (validList(store.badges)) BADGES = store.badges.map(normalizeBadge);
  if (validList(store.runes)) RUNES = store.runes.map(normalizeRune);
  if (validList(store.legion)) LEGION = store.legion.map(normalizeUnit);
  if (validList(store.bosses)) BOSSES = store.bosses.map(normalizeUnit);
  if (validList(store.buffs)) BUFFS = store.buffs.map(normalizeBuff);
  if (validList(store.fieldItems)) FIELD_ITEMS = store.fieldItems.map(normalizeBuff);
  if (validList(store.others)) OTHERS = store.others.map(normalizeOther);
  if (validList(store.blessings)) BLESSINGS = store.blessings.map(normalizeBuff);
  if (store.tierLists || Array.isArray(store.tierRows)) {
    TIER_LISTS = tierListsFromStore(store);
    TIER_ROWS = TIER_LISTS["gate-defense"].rows;
  }
  if (store.guides && typeof store.guides === "object") {
    Object.keys(GUIDES).forEach(function(key){
      var g = store.guides[key];
      /* Patch Notes digabung ke Updates (21 Des 2026): placeholder lama
         Updates jangan menimpa deskripsi gabungan bawaan. Isi editor
         sungguhan tetap dipakai. */
      if (key === "about:updates" && g && Array.isArray(g.sections) && g.sections.length === 1
          && g.sections[0] && g.sections[0].title === "No updates yet") return;
      if (g && typeof g === "object" && Array.isArray(g.sections)) GUIDES[key] = g;
    });
  }
  if (store.itemHeroes && typeof store.itemHeroes === "object" && !Array.isArray(store.itemHeroes)) {
    ITEM_HEROES = store.itemHeroes;
  }
  if (store.modeTips && typeof store.modeTips === "object" && !Array.isArray(store.modeTips)) {
    MODE_TIPS = normalizeModeTips(store.modeTips);
  }
  applySeason10(store);
  applySeason10PatchDetail(store);
  applySeason10EventsLogin(store);
  applySecretBasementBoss(store);
  applyOthersMapObjects(store);
  syncTierHeroLabels();
  return true;
}
if (WIKI_STORE) applyWikiStore(WIKI_STORE);
syncTierHeroLabels();
function wikiStoreSnapshot(){
  return {
    heroes:HEROES, items:ITEMS, figures:FIGURES, badges:BADGES, runes:RUNES, legion:LEGION, bosses:BOSSES,
    buffs:BUFFS, fieldItems:FIELD_ITEMS, others:OTHERS, blessings:BLESSINGS,
    season10Applied:SEASON10_APPLIED,
    season10PatchDetailApplied:SEASON10_PATCH_DETAIL_APPLIED,
    season10EventsLoginApplied:SEASON10_EVENTS_LOGIN_APPLIED,
    secretBasementBossApplied:SECRET_BASEMENT_APPLIED,
    secretBasementCardsApplied:SECRET_BASEMENT_CARDS_APPLIED,
    secretBasementPlankApplied:SECRET_BASEMENT_PLANK_APPLIED,
    othersMapObjectsApplied:OTHERS_MAP_OBJECTS_APPLIED,
    tierRows:TIER_LISTS["gate-defense"].rows, tierLists:TIER_LISTS, tierVersion:2,
    guides:GUIDES, itemHeroes:ITEM_HEROES, modeTips:MODE_TIPS
  };
}
var backendSaveTimer = null;
var backendSaveInFlight = false;
var backendSaveQueued = false;
var backendStoreLoaded = false;
/* Optimistic concurrency: version + snapshot terakhir yang sinkron dengan
   backend. Simpan dari sesi basi ditolak server (409), lalu dicoba merge
   per entitas (hero/item/dll per id); bila entitas yang sama diubah dua
   sesi, store terbaru dimuat ulang dan editor diminta mengulang editnya,
   bukan menimpa diam-diam. */
var STORE_VERSION_KEY = "isekai-gate-wiki-store-version";
var wikiStoreVersion = null;
try { var _v = parseInt(localStorage.getItem(STORE_VERSION_KEY), 10); if (!isNaN(_v)) wikiStoreVersion = _v; } catch (e) {}
var wikiStoreBase = WIKI_STORE ? JSON.parse(JSON.stringify(WIKI_STORE)) : null;
function rememberSyncedStore(version, snapshot){
  wikiStoreVersion = version;
  wikiStoreBase = snapshot ? JSON.parse(JSON.stringify(snapshot)) : null;
  try {
    if (version === null || version === undefined) localStorage.removeItem(STORE_VERSION_KEY);
    else localStorage.setItem(STORE_VERSION_KEY, String(version));
  } catch (e) {}
}
function storeEq(a, b){ return JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b); }
function mergeStoreList(baseList, localList, remoteList){
  function byId(list){ var m = {}; (list || []).forEach(function(x){ if (x && x.id) m[x.id] = x; }); return m; }
  var base = byId(baseList), local = byId(localList), remote = byId(remoteList);
  var ids = {};
  [base, local, remote].forEach(function(m){ Object.keys(m).forEach(function(id){ ids[id] = true; }); });
  var chosen = {};
  for (var id in ids) {
    if (storeEq(local[id], base[id])) chosen[id] = remote[id];
    else if (storeEq(remote[id], base[id])) chosen[id] = local[id];
    else if (storeEq(local[id], remote[id])) chosen[id] = local[id];
    else return null; /* entitas sama diubah dua sesi */
  }
  var orderSource = storeEq((localList||[]).map(function(x){return x.id;}), (baseList||[]).map(function(x){return x.id;})) ? remoteList : localList;
  var out = [], seen = {};
  (orderSource || []).forEach(function(x){ if (x && chosen[x.id] !== undefined && !seen[x.id]) { out.push(chosen[x.id]); seen[x.id] = true; } });
  Object.keys(chosen).forEach(function(id){ if (chosen[id] !== undefined && !seen[id]) out.push(chosen[id]); });
  return out;
}
/* tierLists mentah untuk merge: format lama tierRows dianggap Gate
   Defense dengan mode lain salinannya, tanpa normalisasi/filter hero */
function rawTierLists(store){
  var out = {};
  var src = store && store.tierLists && typeof store.tierLists === "object" && !Array.isArray(store.tierLists)
    ? store.tierLists : null;
  var gate = src && src["gate-defense"] && Array.isArray(src["gate-defense"].rows)
    ? src["gate-defense"]
    : { rows:(store && Array.isArray(store.tierRows)) ? store.tierRows : [], comments:[] };
  TIER_MODES.forEach(function(m){
    var entry = src ? src[m.key] : null;
    if (entry && Array.isArray(entry.rows)) {
      out[m.key] = { rows:entry.rows, comments:Array.isArray(entry.comments) ? entry.comments : [] };
    } else if (m.key === "gate-defense") {
      out[m.key] = { rows:gate.rows, comments:Array.isArray(gate.comments) ? gate.comments : [] };
    } else {
      out[m.key] = { rows:cloneTierRows(gate.rows), comments:[] };
    }
  });
  return out;
}
/* merge per mode: baris tier satu mode utuh, komentar per id komentar,
   jadi editor yang mengubah mode berbeda tidak saling menimpa */
function mergeTierLists(base, local, remote){
  var b = rawTierLists(base), l = rawTierLists(local), r = rawTierLists(remote);
  var out = {};
  for (var i = 0; i < TIER_MODES.length; i++) {
    var key = TIER_MODES[i].key;
    var rows;
    if (storeEq(l[key].rows, b[key].rows)) rows = r[key].rows;
    else if (storeEq(r[key].rows, b[key].rows)) rows = l[key].rows;
    else if (storeEq(l[key].rows, r[key].rows)) rows = l[key].rows;
    else return null;
    var comments = mergeStoreList(b[key].comments, l[key].comments, r[key].comments);
    if (!comments) return null;
    out[key] = { rows:rows, comments:comments };
  }
  return out;
}
function mergeWikiStores(base, local, remote){
  if (!base || !local || !remote) return null;
  var merged = JSON.parse(JSON.stringify(remote));
  var lists = ["heroes","items","figures","badges","runes","legion","bosses","buffs","fieldItems","others"];
  for (var i = 0; i < lists.length; i++) {
    var m = mergeStoreList(base[lists[i]], local[lists[i]], remote[lists[i]]);
    if (!m) return null;
    merged[lists[i]] = m;
  }
  var guides = {};
  var gkeys = {};
  [base.guides, local.guides, remote.guides].forEach(function(g){ Object.keys(g || {}).forEach(function(k){ gkeys[k] = true; }); });
  for (var k in gkeys) {
    var bg = base.guides && base.guides[k], lg = local.guides && local.guides[k], rg = remote.guides && remote.guides[k];
    if (storeEq(lg, bg)) guides[k] = rg;
    else if (storeEq(rg, bg)) guides[k] = lg;
    else if (storeEq(lg, rg)) guides[k] = lg;
    else return null;
  }
  merged.guides = guides;
  var mergedModeTips = {};
  for (var mi = 0; mi < TIER_MODES.length; mi++) {
    var mkey = TIER_MODES[mi].key;
    var mt = mergeStoreList(
      base.modeTips && base.modeTips[mkey],
      local.modeTips && local.modeTips[mkey],
      remote.modeTips && remote.modeTips[mkey]);
    if (!mt) return null;
    mergedModeTips[mkey] = mt;
  }
  merged.modeTips = mergedModeTips;
  var mergedTierLists = mergeTierLists(base, local, remote);
  if (!mergedTierLists) return null;
  merged.tierLists = mergedTierLists;
  merged.tierRows = mergedTierLists["gate-defense"].rows;
  var wholes = ["itemHeroes"];
  for (var j = 0; j < wholes.length; j++) {
    var key = wholes[j];
    if (storeEq(local[key], base[key])) merged[key] = remote[key];
    else if (storeEq(remote[key], base[key])) merged[key] = local[key];
    else if (!storeEq(local[key], remote[key])) return null;
  }
  merged.tierVersion = 2;
  delete merged._version;
  return merged;
}
function fetchLatestStore(){
  return fetch("/api/content?type=guide", { credentials:"same-origin", cache:"no-store" })
    .then(function(r){ if (!r.ok) throw new Error("no backend content"); return r.json(); })
    .then(function(d){
      var rows = (d && d.content) || [], row = null;
      for (var i = 0; i < rows.length; i++) if (rows[i].slug === "wiki-store") row = rows[i];
      return row;
    });
}
function applyRemoteStore(row){
  if (!row || !applyWikiStore(row.data)) return false;
  var version = Number.isInteger(row.data && row.data._version) ? row.data._version : 0;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(wikiStoreSnapshot())); } catch (e) {}
  rememberSyncedStore(version, wikiStoreSnapshot());
  if (typeof render === "function") render();
  if (typeof validateCurrentRouteAfterStoreLoad === "function") validateCurrentRouteAfterStoreLoad();
  return true;
}
function putStore(snapshot, version){
  return fetch("/api/content", {
    method:"PUT", credentials:"same-origin", cache:"no-store",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({ type:"guide", slug:"wiki-store", data:snapshot, base_version:version })
  });
}
function handleStoreConflict(localSnapshot){
  return fetchLatestStore().then(function(row){
    if (!row) throw new Error("no remote store");
    var remoteVersion = Number.isInteger(row.data && row.data._version) ? row.data._version : 0;
    var merged = mergeWikiStores(wikiStoreBase, localSnapshot, row.data);
    if (merged && applyWikiStore(merged)) {
      var mergedSnapshot = wikiStoreSnapshot();
      try { localStorage.setItem(STORE_KEY, JSON.stringify(mergedSnapshot)); } catch (e) {}
      if (typeof render === "function") render();
      return putStore(mergedSnapshot, remoteVersion).then(function(r){
        if (r.status === 409) {
          return fetchLatestStore().then(function(latest){
            applyRemoteStore(latest);
            if (typeof showToast === "function") showToast("Another editor saved again first. The latest version was reloaded; please redo your last edit.");
          });
        }
        if (!r.ok) throw new Error("backend save failed");
        return r.json().then(function(d){
          rememberSyncedStore(d.version, mergedSnapshot);
          if (typeof showToast === "function") showToast("Another editor saved first. Your changes were merged with theirs and saved.");
        });
      });
    }
    applyRemoteStore(row);
    if (typeof showToast === "function") showToast("Another editor changed the same content first. The latest version was reloaded; please redo your last edit so nothing is overwritten.");
  });
}
function saveStoreToBackend(){
  if (!window.fetch || location.protocol === "file:" || !document.body.classList.contains("logged-in")) return;
  if (!backendStoreLoaded) { scheduleBackendSave(); return; }
  if (backendSaveInFlight) { backendSaveQueued = true; return; }
  backendSaveInFlight = true;
  var snapshot = wikiStoreSnapshot();
  putStore(snapshot, wikiStoreVersion).then(function(r){
    if (r.status === 409) return handleStoreConflict(snapshot);
    if (!r.ok) throw new Error("backend save failed");
    return r.json().then(function(d){ rememberSyncedStore(d.version, snapshot); });
  }).catch(function(){
    if (typeof showToast === "function") showToast("Saved locally, but the backend save failed. Check your login and connection, then save again.");
  }).then(function(){
    backendSaveInFlight = false;
    if (backendSaveQueued) { backendSaveQueued = false; saveStoreToBackend(); }
  });
}
function scheduleBackendSave(){
  if (backendSaveTimer) clearTimeout(backendSaveTimer);
  backendSaveTimer = setTimeout(saveStoreToBackend, 350);
}
function loadStoreFromBackend(){
  if (!window.fetch || location.protocol === "file:") { backendStoreLoaded = true; return; }
  fetchLatestStore()
    .then(function(row){
      backendStoreLoaded = true;
      if (row) applyRemoteStore(row);
    })
    .catch(function(){ backendStoreLoaded = true; /* fallback: local store / bundled data already applied */ });
}
function persistStore(){
  var snapshot = wikiStoreSnapshot();
  var ok = true;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(snapshot)); }
  catch (e) { ok = false; }
  scheduleBackendSave();
  return ok;
}
function savedToast(name, saved){
  showToast(saved
    ? name + " saved."
    : name + " is shown for this session, but local storage is full; backend save was still attempted.");
}

var view = document.getElementById("view");
/* dua versi UI: viewer (belum login, hanya baca) vs editor (login admin/editor).
   Sesi login backend memakai cookie; state editor lokal hanya cache tampilan. */
var EDITOR_PREVIEW_KEY = "isekai-gate-editor-preview-v1";
function isEditor(){ return document.body.classList.contains("logged-in"); }
function restoreEditorPreview(){
  var on = false;
  try { on = localStorage.getItem(EDITOR_PREVIEW_KEY) === "1"; } catch (e) {}
  document.body.classList.toggle("logged-in", on);
  document.body.classList.toggle("viewer", !on);
}
var state = { page:"introduction", hero:null, item:null, tab:"ba", skinTab:"hero", tierMode:"gate-defense", query:"", rarity:"All", heroType:"All", itemRarity:"All", runeCat:"All", runeTile:"All", badgeHero:"All", badgePrice:"All", figureCat:"All", figureRarity:"All", legionCat:"All", legionAttack:"All", bossCat:"All", bossAttack:"All", blessingCat:"All", challengeRarity:"All", editing:false };
/* UI komentar tier list: hero terpilih di kartu [+], picker terbuka,
   draft teks, dan komentar yang sedang diedit inline */
var tierCommentHeroId = null;
var tierCommentPickerOpen = false;
var tierCommentDraft = "";
var tierCommentEditId = null;
var tierCommentEditDraft = "";
/* UI tips mode: draft kartu baru + kartu yang sedang diedit inline,
   picker entitas (jenis + pencarian) untuk masing-masing form */
var modeTipDraft = { title:"", text:"", entities:[] };
var modeTipPickerOpen = false;
var modeTipPickerKind = "hero";
var modeTipPickerQuery = "";
var modeTipEditId = null;
var modeTipEditDraft = null;
var modeTipEditPickerOpen = false;
var modeTipEditPickerKind = "hero";
var modeTipEditPickerQuery = "";
function resetModeTipUi(){
  modeTipDraft = { title:"", text:"", entities:[] };
  modeTipPickerOpen = false; modeTipPickerKind = "hero"; modeTipPickerQuery = "";
  modeTipEditId = null; modeTipEditDraft = null;
  modeTipEditPickerOpen = false; modeTipEditPickerKind = "hero"; modeTipEditPickerQuery = "";
}
var currentUsername = "";
var editDraft = null;
var cropState = null;
var pageTitle = "Introduction";

function heroById(id){ for (var i=0;i<HEROES.length;i++) if (HEROES[i].id===id) return HEROES[i]; return null; }
/* urutan Database Heroes: Player (MC) paling atas, lalu Legendary, Epic, Rare;
   di dalam rarity yang sama urut alfabet nama. Tier list tidak memakai urutan ini. */
function heroRarityRank(h){
  var cls = rarityClass(h.rarity);
  if (cls === "player") return 0;
  if (cls === "legendary") return 1;
  if (cls === "epic") return 2;
  if (cls === "rare") return 3;
  return 4;
}
function sortedHeroes(list){
  return list.slice().sort(function(a, b){
    var rankDiff = heroRarityRank(a) - heroRarityRank(b);
    if (rankDiff !== 0) return rankDiff;
    return String(a.name).localeCompare(String(b.name));
  });
}
function itemById(id){ for (var i=0;i<ITEMS.length;i++) if (ITEMS[i].id===id) return ITEMS[i]; return null; }
function badgeById(id){ for (var i=0;i<BADGES.length;i++) if (BADGES[i].id===id) return BADGES[i]; return null; }
function runeById(id){ for (var i=0;i<RUNES.length;i++) if (RUNES[i].id===id) return RUNES[i]; return null; }

/* ---------- badge & rune: card ringkas (ikon + nama) yang membuka dropdown efek ---------- */
var RUNE_GLYPH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l5.5 6L12 21 6.5 9Z"/><path d="M6.5 9h11"/></svg>';
function accItem(prefix, id, cls, cardInner, panelInner, label, editKind){
  var headId = prefix + "-" + id + "-head";
  var panelId = prefix + "-" + id + "-panel";
  return '<article class="acc-item'+(cls ? ' '+cls : '')+'">'
    + '<span class="acc-card-wrap"><button class="acc-card" id="'+headId+'" data-acc-toggle aria-expanded="false" aria-controls="'+panelId+'" aria-label="'+escAttr(label)+'">'
    + cardInner + '</button>'
    + (editKind ? entityEditBtn(editKind, id, label, 'card-edit-btn acc-edit-btn') : '')
    + '</span>'
    + '<div class="acc-panel" id="'+panelId+'" role="region" aria-labelledby="'+headId+'" hidden>'
    + panelInner + '</div></article>';
}
/* hero yang punya badge ini, diambil dari badgeChoices tiap hero */
function badgeOwners(b){
  return HEROES.filter(function(h){
    return h.badgeChoices && h.badgeChoices.indexOf(b.id) !== -1;
  });
}
function ownerChipsHtml(b){
  var owners = badgeOwners(b);
  if (!owners.length) return '<p class="acc-note" style="margin:0">Not filled yet</p>';
  return '<div class="owner-list">' + owners.map(function(h){
    return '<button class="owner-chip" data-hero="'+h.id+'" aria-label="View profile of '+escAttr(h.name)+'">'
      + '<span class="mini">'+thumbHtml(h)+'</span>'
      + '<span>'+esc(h.name)+' <small class="'+rarityClass(h.rarity)+'">'+esc(h.rarity)+'</small></span></button>';
  }).join("") + '</div>';
}
function filterSelectHtml(label, attr, value, options){
  return '<label class="filter-field"><span>'+esc(label)+'</span>'
    + '<select class="filter-select" '+attr+' aria-label="'+escAttr(label)+'">'
    + options.map(function(o){
        return '<option value="'+escAttr(o.value)+'"'+(String(value)===String(o.value)?' selected':'')+'>'+esc(o.label)+'</option>';
      }).join("")
    + '</select></label>';
}
/* Harga badge dalam Gold. Data lama menyimpan rarity (kode 1/2/3 atau
   nama Rare/Epic/Legendary); di game itu harga, bukan rarity:
   1/Rare = 10.000, 2/Epic = 15.000, 3/Legendary = 20.000 Gold
   (Constants.yaml PerkAllHaveFallBackReward: 10000,15000,20000).
   Field price eksplisit dari editor menang bila ada. */
function badgePrice(b){
  var direct = Number(String(b.price == null ? "" : b.price).replace(/[^0-9]/g, ""));
  if (direct) return direct;
  var r = String(b.rarity == null ? "" : b.rarity).toLowerCase();
  if (r === "1" || r === "rare") return 10000;
  if (r === "2" || r === "epic") return 15000;
  if (r === "3" || r === "legendary" || r === "legend") return 20000;
  return 0;
}
function badgePriceLabel(b){
  var price = badgePrice(b);
  return price ? price.toLocaleString("en-US") + " Gold" : "";
}
function badgeAccordion(b, prefix, heroCtx){
  /* card hanya ikon besar + nama; tanda Equipped tampil di dalam dropdown */
  var card = '<span class="acc-card-icon">'+(b.icon ? '<img src="'+escAttr(b.icon)+'" alt="">' : '<span aria-hidden="true" style="font-family:Rajdhani,sans-serif;font-size:40px;font-weight:700;color:#8a6d3b">'+esc(b.name.charAt(0))+'</span>')+'</span>'
    + '<span class="acc-name">'+esc(b.name)+'</span>';
  var equippedHere = heroCtx
    ? (heroCtx.badgeEquipped || []).indexOf(b.id) !== -1
    : HEROES.some(function(h){ return (h.badgeEquipped || []).indexOf(b.id) !== -1; });
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(b.name)+'</span>'
    + (equippedHere ? '<span class="equipped-pill">Equipped</span>' : '') + '</div>'
    + '<div class="acc-effect"><span class="acc-effect-label">Badge Effect</span>'
    + '<p>'+esc(b.desc)+'</p></div>'
    + (badgePriceLabel(b)
        ? '<div class="owner-block"><span class="owner-label">Price</span>'
          + '<p class="badge-price">'+esc(badgePriceLabel(b))+'</p></div>'
        : '')
    + '<div class="owner-block"><span class="owner-label">Heroes with This Badge</span>'
    + ownerChipsHtml(b) + '</div>';
  return accItem(prefix, b.id, "", card, panel, "View badge effect: " + b.name, "badge");
}
/* kategori rune dari warna ikon: merah Basic Attack, hijau Dash, biru Ulti;
   data master menuliskannya sebagai suffix nama (Attack)/(Dash)/(Ult) */
function runeCategory(r){
  var raw = String(r.category || r.skill || r.skillType || "").toLowerCase();
  if (raw.indexOf("dash") !== -1) return "Dash";
  if (raw.indexOf("ult") !== -1) return "Ultimate";
  if (raw.indexOf("attack") !== -1 || raw === "ba") return "Basic Attack";
  var m = /\((Attack|Dash|Ult)\)\s*$/.exec(String(r.name || ""));
  if (m) return m[1] === "Attack" ? "Basic Attack" : (m[1] === "Dash" ? "Dash" : "Ultimate");
  return "";
}
/* ukuran tile rune dari data master ("Size 1/2/3 rune slot") */
function runeSize(r){
  var direct = Number(r.size || r.tileSize || r.slotSize);
  if (direct === 1 || direct === 2 || direct === 3) return direct;
  var m = /Size\s*([123])/.exec(String(r.total || ""));
  return m ? Number(m[1]) : 0;
}
function runeAccordion(r, prefix, heroCtx){
  /* card hanya ikon besar + nama; level/rarity/Equipped tampil di dalam dropdown */
  var icon = r.icon
    ? '<img src="'+escAttr(r.icon)+'" alt="">'
    : RUNE_GLYPH;
  var sizeMatch = /Size\s*([123])/.exec(r.total || "");
  var card = '<span class="acc-card-icon rune'+(sizeMatch ? ' rune-size-'+sizeMatch[1] : '')+'">'+icon+'</span>'
    + '<span class="acc-name">'+esc(r.name)+'</span>';
  var meta = "";
  if (r.level) meta += '<span class="rune-lv">'+esc(r.level)+'</span>';
  if (r.rarity) meta += '<span class="rune-rarity">'+esc(r.rarity)+'</span>';
  var runeEquipped = heroCtx ? (heroCtx.runeRec || []).indexOf(r.id) !== -1
    : HEROES.some(function(h){ return (h.runeRec || []).indexOf(r.id) !== -1; });
  if (runeEquipped) meta += '<span class="equipped-pill">Equipped</span>';
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(r.name)+'</span>'+meta+'</div>'
    + '<div class="acc-effect"><span class="acc-effect-label">Rune Effect</span>'
    + '<p>'+esc(r.desc)+'</p>'
    + (r.total ? '<p class="rune-total">'+esc(r.total)+'</p>' : '')
    + '</div>'
    + (heroCtx && runeEquipped ? '<p class="acc-note">Recommended for '+esc(heroCtx.name)+'</p>' : '');
  return accItem(prefix, r.id, "rune-item" + (r.rarity ? " rarity-" + rarityClass(r.rarity) : ""), card, panel, "View rune effect: " + r.name, "rune");
}

function figureCatLabel(key){
  for (var i=0;i<FIGURE_CATS.length;i++) if (FIGURE_CATS[i].key===key) return FIGURE_CATS[i].label;
  return key;
}
function figureAccordion(f, prefix){
  var card = '<span class="acc-card-icon figure">'+(f.icon ? '<img src="'+escAttr(f.icon)+'" alt="">' : '<span aria-hidden="true" style="font-family:Rajdhani,sans-serif;font-size:40px;font-weight:700;color:#7c4a03">'+esc(f.name.charAt(0))+'</span>')+'</span>'
    + '<span class="acc-name">'+esc(f.name)+'</span>';
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(f.name)+'</span>'
    + '<span class="acc-cat '+f.cat+'">'+esc(figureCatLabel(f.cat))+'</span>'
    + (f.level ? '<span class="rune-lv">'+esc(f.level)+'</span>' : '')
    + (f.rarity ? '<span class="rune-rarity">'+esc(f.rarity)+'</span>' : '') + '</div>'
    + '<div class="acc-effect"><span class="acc-effect-label">Figure Effect</span>'
    + '<p>'+esc(f.desc)+'</p></div>'
    + (f.cat === "boss" ? '<p class="acc-note">Boss Rush reward Figures rotate when the mode resets; older ones enter the Figure gacha pool.</p>' : '')
    + (f.cat === "special" ? '<p class="acc-note">Limited Figure with a unique effect, obtained from the Figure gacha.</p>' : '');
  return accItem(prefix, f.id, "", card, panel, "View figure effect: " + f.name, "figure");
}
function itemAccordion(it, prefix){
  var icon = it.icon
    ? '<img src="'+it.icon+'" alt="">'
    : '<span class="initial" aria-hidden="true" style="font-family:Rajdhani,sans-serif;font-size:44px;font-weight:700;color:rgba(255,255,255,.3)">'+esc(it.name.charAt(0))+'</span>';
  var card = '<span class="acc-card-icon item">'+icon+'</span>'
    + '<span class="acc-name">'+esc(it.name)+(it.star ? ' <span style="color:#ffd34d">★</span>' : '')+'</span>';
  var stats = (it.stats && it.stats.length)
    ? '<div class="acc-stat-list">' + it.stats.map(function(st){
        return '<span>'+esc(st.key)+' <b>'+esc(st.value || "—")+(st.bonus ? ' +'+esc(st.bonus) : '')+'</b></span>';
      }).join("") + '</div>'
    : '<div class="acc-stat-list"><span>Stats <b>Not filled yet</b></span></div>';
  var meta = "";
  if (it.rarity) meta += '<span class="acc-cat item-'+it.rarity.toLowerCase()+'">'+esc(it.rarity)+'</span>';
  if (it.level) meta += '<span class="rune-lv">'+esc(it.level)+'</span>';
  if (it.price) meta += '<span class="acc-cat economy">'+esc(it.price)+' Silver</span>';
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(it.name)+(it.star ? ' <span style="color:#ffd34d">★</span>' : '')+'</span>'+meta+'</div>'
    + stats
    + '<div class="acc-effect"><span class="acc-effect-label">Passive Skill</span>'
    + '<p>'+esc(it.passive || "Not filled yet")+'</p></div>'
    + '<button class="acc-open-btn" data-item="'+it.id+'">Open full item page — build path →</button>'
    + (isEditor() ? ' ' + entityEditBtn("item", it.id, it.name, 'panel-edit-btn') : '');
  return accItem(prefix, it.id, "", card, panel, "View item: " + it.name + (it.rarity ? " (" + it.rarity + ")" : ""), "item");
}
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function escAttr(s){ return esc(s).replace(/"/g,"&quot;"); }
/* tombol Edit besar kanan atas konten; hanya dirender untuk editor yang sudah login */
function pageEditBtn(label){
  if (!isEditor()) return '';
  return '<button class="page-edit-btn editor-only" data-page-edit aria-label="Edit '+escAttr(label || "this page")+'">'
    + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3.5a2.8 2.8 0 0 1 4 4L8.5 20 3 21.5 4.5 16Z"/><path d="m14.5 6 3.5 3.5"/></svg>'
    + 'Edit</button>';
}
/* tombol Add besar berlabel, hanya editor */
function addBtn(kind, label){
  if (!isEditor()) return '';
  return '<button class="add-btn editor-only" data-add-entity="'+kind+'" aria-label="Add a new '+escAttr(label)+'">'
    + '<span class="plus" aria-hidden="true">+</span>Add '+esc(label)+'</button>';
}
function entityEditBtn(kind, id, label, cls){
  if (!isEditor()) return '';
  return '<button class="'+(cls || 'card-edit-btn')+' editor-only" data-edit-entity="'+kind+'" data-entity-id="'+escAttr(id)+'" '
    + 'aria-label="Edit '+escAttr(label)+'">✎ Edit</button>';
}
function pageHead(title, sub, actionsHtml){
  return '<div class="page-head-row"><h1 class="page-title">'+esc(title)+'</h1>'
    + '<span class="editor-actions">'+(actionsHtml || '')+'</span></div>'
    + (sub ? '<p class="page-sub">'+sub+'</p>' : '');
}
/* teks guide: **tebal** dan [[warna:Label]] swatch, sisanya di-escape */
function guideText(text){
  var html = esc(String(text == null ? "" : text));
  html = html.replace(/\[\[(epic|rare|legendary|player|burst|dps|cover|sustain|ba|dash|ult):([^\]]+)\]\]/g,
    '<span class="swatch $1" aria-hidden="true"></span>$2');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return html;
}
/* kartu entitas di guide (mis. boss + reward Secret Basement Boss):
   gambar + nama, tap membuka dropdown statistik dari data entitas live */
function entityCardStatsHtml(kind, ent){
  function row(k, v){ return v ? '<div class="entity-card-row"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>' : ''; }
  function num(v){ var n = Number(String(v).replace(/,/g, "")); return isNaN(n) ? String(v || "") : n.toLocaleString("en-US"); }
  var rows = "";
  if (kind === "boss") {
    rows += row("HP", num(ent.hp)) + row("ATK", num(ent.atk))
      + row("Move Speed", ent.moveSpeed) + row("Attack Type", ent.attackType)
      + row("Attack Range", ent.attackRange);
    if (ent.desc) rows += '<p class="entity-card-desc">'+guideText(ent.desc)+'</p>';
  } else if (kind === "item") {
    rows += row("Rarity", ent.rarity);
    (ent.stats || []).forEach(function(s){ rows += row(s.key, s.value); });
    if (ent.passive) rows += '<p class="entity-card-desc">'+guideText(ent.passive)+'</p>';
    if (ent.price) rows += row("Price", num(ent.price) + " Silver");
  } else if (kind === "custom") {
    (ent.rows || []).forEach(function(r){ rows += row(r[0], r[1]); });
    if (ent.desc) rows += '<p class="entity-card-desc">'+guideText(ent.desc)+'</p>';
  } else {
    rows += row("Type", tipEntityKindLabel(kind)) + row("Rarity", ent.rarity);
    if (ent.desc) rows += '<p class="entity-card-desc">'+guideText(ent.desc)+'</p>';
  }
  return rows || '<p class="entity-card-desc">No stats recorded yet.</p>';
}
function entityCardsHtml(block){
  var cards = (block.items || []).map(function(ref){
    var ent = ref.kind === "custom" ? ref : tipEntityByRef(ref.kind, ref.id);
    if (!ent) return '';
    var img = ent.icon
      ? '<img src="'+escAttr(ent.icon)+'" alt="'+escAttr(ent.name)+'">'
      : '<span class="entity-card-initial" aria-hidden="true">'+esc(ent.name.charAt(0))+'</span>';
    return '<div class="entity-card-wrap">'
      + '<button type="button" class="entity-card" data-entity-card aria-expanded="false"'
      + ' aria-label="View stats of '+escAttr(ent.name)+'">'
      + '<span class="entity-card-img">'+img+'</span>'
      + '<span class="entity-card-label">'+esc(ref.label || tipEntityKindLabel(ref.kind))+'</span>'
      + '<span class="entity-card-name">'+esc(ent.name)+'</span>'
      + '<span class="entity-card-hint">Tap for stats</span>'
      + '<span class="guide-sec-chevron entity-card-chevron" aria-hidden="true"></span></button>'
      + '<div class="entity-card-panel" hidden>'+entityCardStatsHtml(ref.kind, ent)+'</div></div>';
  }).join("");
  return cards ? '<div class="entity-cards">'+cards+'</div>' : '';
}
function guideBlockHtml(block){
  if (!block || typeof block !== "object") return '';
  if (block.t === "h3") return '<h3>'+guideText(block.text)+'</h3>';
  if (block.t === "ul") return '<ul>'+(block.items || []).map(function(it){
    return '<li>'+guideText(it)+'</li>'; }).join("")+'</ul>';
  if (block.t === "table") {
    var wide = (block.head || []).length > 3;
    return '<div class="guide-table-wrap'+(wide ? ' wide' : '')+'"><table class="guide-table"><thead><tr>'
      + (block.head || []).map(function(h){ return '<th>'+guideText(h)+'</th>'; }).join("")
      + '</tr></thead><tbody>'
      + (block.rows || []).map(function(r){
          return '<tr>'+(r || []).map(function(c){ return '<td>'+guideText(c)+'</td>'; }).join("")+'</tr>';
        }).join("")
      + '</tbody></table></div>';
  }
  if (block.t === "links") return '<div class="guide-links">'
    + (block.items || []).map(function(l){
        if (l.url && /^https:\/\//.test(l.url))
          return '<a href="'+escAttr(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+'</a>';
        return '<button data-nav="'+escAttr(l.page)+'">'+esc(l.label)+'</button>'; }).join("") + '</div>';
  if (block.t === "callout") return '<div class="callout">'+guideText(block.text)+'</div>';
  if (block.t === "entityCards") return entityCardsHtml(block);
  if (block.t === "image") {
    if (!block.src) return '';
    return '<figure class="guide-block-image"><img src="'+escAttr(block.src)+'" alt="'+escAttr(block.caption || "")+'">'
      + (block.caption ? '<figcaption>'+guideText(block.caption)+'</figcaption>' : '') + '</figure>';
  }
  return '<p>'+guideText(block.text)+'</p>';
}
function guideSectionsHtml(guide, defaultCollapsed){
  return (guide.sections || []).map(function(sec, i){
    var bodyId = "guide-sec-body-" + i;
    return '<section class="guide-sec'+(defaultCollapsed ? ' collapsed' : '')+'"><h2><button type="button" class="guide-sec-toggle" aria-expanded="'+(defaultCollapsed ? 'false' : 'true')+'" aria-controls="'+bodyId+'">'
      + '<span>'+esc(sec.title)+'</span><span class="guide-sec-chevron" aria-hidden="true"></span></button></h2>'
      + '<div class="guide-sec-body" id="'+bodyId+'">'
      + (sec.image ? '<img class="guide-sec-image" src="'+escAttr(sec.image)+'" alt="">' : '')
      + (sec.blocks || []).map(guideBlockHtml).join("") + '</div></section>';
  }).join("");
}
function rarityClass(r){ if (!r) return ""; r=String(r).toLowerCase(); if (r.indexOf("legend")===0) return "legendary"; if (r.indexOf("player")!==-1 || r==="mc") return "player"; return r; }
var HERO_TYPES = ["Strafing Melee","Strafing Range","Rooted Attack Melee","Rooted Attack Range","Hybrid (Rooted Attack Melee / Strafing Range AoE)"];
function typeClass(t){ t=String(t||"").toLowerCase(); if (t.indexOf("hybrid")!==-1) return "hybrid"; if (t.indexOf("rooted")!==-1) return t.indexOf("range")!==-1 ? "rooted-range" : "rooted-melee"; if (t.indexOf("strafing")!==-1) return t.indexOf("range")!==-1 ? "strafing-range" : "strafing-melee"; if (t==="range") return "range"; if (t==="melee") return "melee"; return ""; }

function tagsHtml(h){
  var t = h.rarity
    ? '<span class="tag '+rarityClass(h.rarity)+'">'+esc(h.rarity)+'</span>'
    : '<span class="tag">Not filled yet</span>';
  if (h.tier) t += '<span class="tag tier">'+esc(h.tier)+'</span>';
  if (h.level) t += '<span class="tag level">Lv.'+esc(h.level)+'</span>';
  return '<span class="tags">'+t+'</span>';
}
function thumbHtml(h){
  if (h.pixel) return '<img src="'+escAttr(h.pixel)+'" alt="Pixel art '+escAttr(h.name)+'"'+(h.pixelPos ? ' style="object-position:'+escAttr(h.pixelPos)+'"' : '')+'>';
  if (h.art) return '<img class="splash-thumb" src="'+escAttr(h.art)+'" alt="Splash art '+escAttr(h.name)+'"'+((h.thumbPos || h.artPos) ? ' style="object-position:'+escAttr(h.thumbPos || h.artPos)+'"' : '')+'>';
  return '<span class="initial" aria-hidden="true">'+esc(h.name.charAt(0))+'</span>';
}
function heroCard(h){
  return '<div class="card-wrap"><button class="hero-card '+(rarityClass(h.rarity) || 'unknown')+'" data-hero="'+h.id+'" aria-label="View profile of '+escAttr(h.name)+'">'
    + '<span class="hero-thumb">'+thumbHtml(h)+'</span>'
    + '<span class="hero-meta"><span class="name">'+esc(h.name)+'</span>'+tagsHtml(h)+'</span></button>'
    + entityEditBtn("hero", h.id, h.name) + '</div>';
}
function heroGrid(list){
  if (!list.length) return '<div class="empty-note"><strong>No results</strong>Try another keyword or filter.</div>';
  return '<div class="hero-grid">'+list.map(heroCard).join("")+'</div>';
}

/* ---------- pages ---------- */
function pageIntroduction(){
  pageTitle = "Introduction";
  var guide = GUIDES.introduction;
  return '<article class="guide-page">'
    + '<nav class="breadcrumb" aria-label="Breadcrumb"><button data-nav="introduction">Guides</button>'
    + '<span class="sep">/</span><span>Introduction to the game</span>'
    + pageEditBtn("Introduction guide") + '</nav>'
    + '<h1>'+esc(guide.title)+'</h1>'
    + '<p class="guide-desc">'+esc(guide.desc)+'</p>'
    + (guide.updated ? '<p class="guide-updated">Last updated: <b>'+esc(guide.updated)+'</b></p>' : '')
    + (guide.cover ? '<img class="guide-cover" src="'+escAttr(guide.cover)+'" alt="">' : '')
    + guideSectionsHtml(guide)
    + '</article>';
}

function pageHeroes(){
  pageTitle = "Heroes";
  var q = state.query.trim().toLowerCase();
  var list = sortedHeroes(HEROES.filter(function(h){
    var rarityOk = state.rarity==="All" || h.rarity===state.rarity
      || (state.rarity==="Legendary" && h.rarity==="Legend");
    var typeOk = state.heroType==="All" || h.type===state.heroType;
    return rarityOk && typeOk && h.name.toLowerCase().indexOf(q) !== -1;
  }));
  var rarityOptions = ["All","Player (MC)","Legendary","Epic","Rare"].map(function(r){
    var count = r === "All" ? HEROES.length : HEROES.filter(function(h){
      return h.rarity === r || (r === "Legendary" && h.rarity === "Legend");
    }).length;
    return { value:r, label:(r === "All" ? "All rarities" : r)+" ("+count+")" };
  });
  var typeOptions = ["All"].concat(HERO_TYPES).map(function(t){
    var count = t === "All" ? HEROES.length : HEROES.filter(function(h){ return h.type === t; }).length;
    return { value:t, label:(t === "All" ? "All attack types" : t)+" ("+count+")" };
  });
  return pageHead("Heroes",
      'All '+HEROES.length+' heroes in ISEKAI GATE. Tap a card to view its profile.'
      + (isEditor() ? ' New hero released? Tap <b>+ Add Hero</b>, fill the full form, and its card + profile are created right away. Tap <b>✎ Edit</b> on any card to change it.' : ''),
      addBtn("hero", "Hero"))
    + '<div class="toolbar"><input class="search" id="heroSearch" type="search" placeholder="Search heroes…" value="'+esc(state.query)+'" aria-label="Search heroes"></div>'
    + '<div class="toolbar filter-toolbar">'
    + filterSelectHtml("Rarity", 'data-filter-select="rarity"', state.rarity, rarityOptions)
    + filterSelectHtml("Attack Type", 'data-filter-select="heroType"', state.heroType, typeOptions)
    + '<span class="filter-count" aria-live="polite">'+list.length+' of '+HEROES.length+' heroes</span></div>'
    + heroGrid(list);
}

function pageProfile(h){
  if (!h) return pageEmpty("Hero");
  pageTitle = h.name;
  var splashBg = h.art
    ? '<img class="splash-img" src="'+escAttr(h.art)+'" alt="Splash art '+escAttr(h.name)+'"'+(h.artPos ? ' style="object-position:'+escAttr(h.artPos)+'"' : '')+'>'
    : '<span class="splash-initial" aria-hidden="true">'+esc(h.name.charAt(0))+'</span>';
  function guideChip(cls, text){
    return '<span class="guide-chip '+cls+'">'+esc(text)+'</span>';
  }
  var chips = guideChip(rarityClass(h.rarity), h.rarity || "Not filled yet");
  if (h.focus) chips += guideChip(h.focus === "Basic Attack" ? "ba" : (h.focus === "Dash" ? "dash" : "ulti"), h.focus);
  if (h.type) chips += guideChip(typeClass(h.type), h.type);
  if (h.tier) chips += guideChip("tier", h.tier);
  var lede = h.lede || ('Best '+h.name+' build, kit, badge, rune, item, and gameplay.');
  function kv(key, valueHtml, cls){
    return '<div class="kv-row'+(cls ? ' '+cls : '')+'"><span class="kv-key">'+esc(key)+'</span><span class="kv-val">'+valueHtml+'</span></div>';
  }
  var guideRows = kv("Role", esc(h.role || "Not filled yet"))
    + kv("Type", esc(h.type || "Not filled yet"), h.type ? "type-row "+typeClass(h.type) : "");
  var heroHead = '<div class="splash-inner">'
    + '<p class="guide-eyebrow">ISEKAI GATE HERO GUIDE</p>'
    + '<h1>'+esc(h.name)+' Build and Guide</h1>'
    + '<p class="guide-lede">'+esc(lede)+'</p>'
    + '<div class="guide-chips">'+chips+'</div>'
    + '<div class="kv-rows">'+guideRows+'</div>'
    + '</div>';
  var splash = '<section class="hero-splash'+(h.art ? '' : ' no-art')+'">'+splashBg+'<div class="splash-shade"></div>'+heroHead+'</section>';

  var backstorySection = '<section class="panel backstory-panel"><h2>Backstory</h2>'
    + (h.backstory
      ? '<p class="backstory-text">'+esc(h.backstory)+'</p>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</section>';

  var statRows = (h.statsRows || []).filter(function(r){ return r.key; });
  var statHero = '<div class="panel"><h2>Hero Stats</h2>'
    + (statRows.length
      ? '<div class="kv-rows stat-rows">' + statRows.map(function(r){
          return kv(r.key, esc(r.value || "—"), clsForStat(r.key) || (r.key === "Basic Attack" ? "stat-ba" : r.key === "Dash" ? "stat-dash" : r.key === "Ultimate" ? "stat-ult" : ""));
        }).join("") + '</div>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</div>';

  var hasSkills = (h.skillDetails || []).some(function(s){ return s.name || s.desc || s.pct; });
  var skillSection = '<div class="panel"><h2>Skills</h2>'
    + (hasSkills
      ? '<div class="skill-grid">' + h.skillDetails.map(function(s){
          var meta = "";
          if (s.cooldown) meta += '<div class="sm"><span>Cooldown</span><b>'+esc(s.cooldown)+'</b></div>';
          if (s.stacks) meta += '<div class="sm"><span>Stacks / Charge Time</span><b>'+esc(s.stacks)+'</b></div>';
          return '<article class="skill-card '+s.cls+'"><div class="skill-kind">'+esc(s.kind)+'</div>'
            + '<div class="skill-name">'+esc(s.name || "Not filled yet")+'</div>'
            + (s.pct ? '<span class="skill-pct">'+esc(s.pct)+'</span>' : '')
            + '<p class="skill-desc">'+esc(s.desc || "Not filled yet")+'</p>'
            + (meta ? '<div class="skill-meta">'+meta+'</div>' : '') + '</article>';
        }).join("") + '</div>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</div>';

  var badgeList = (h.badgeChoices || []).map(badgeById).filter(function(b){ return b; });
  var badgeSection = '<div class="panel"><div class="panel-title-row"><h2>Badges</h2>'
    + '<span class="panel-hint">Tap a card to view its effect</span></div>'
    + (badgeList.length
      ? '<div class="acc-grid">' + badgeList.map(function(b){ return badgeAccordion(b, "profile-badge", h); }).join("") + '</div>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</div>';

  var skinTabs = [["hero","Hero"],["weapon","Weapon"]].map(function(t){
    return '<button class="tab'+(state.skinTab===t[0]?" active":"")+'" data-skin-tab="'+t[0]+'" role="tab" aria-selected="'+(state.skinTab===t[0])+'">'+t[1]+'</button>';
  }).join("");
  var skinList = state.skinTab === "weapon" ? (h.skinsWeapon || []) : (h.skinsHero || []);
  var perks = state.skinTab === "weapon"
    ? '<div class="skin-perks"><span>Exclusive Look</span><span>Exclusive Effect</span><span>Exclusive Sound</span></div>' : '';
  var skinSection = '<div class="panel"><h2>Skins</h2>'
    + '<div class="tabs" role="tablist">'+skinTabs+'</div>' + perks
    + (skinList.length
      ? '<div class="skin-grid">' + skinList.map(function(s){
          return '<article class="skin-card'+(state.skinTab==="weapon" ? ' weapon' : '')+(s.equipped ? ' equipped' : '')+'">'
            + (s.icon ? '<img src="'+escAttr(s.icon)+'" alt="Skin '+escAttr(s.name)+'">' : '<div class="affil-thumb"><span class="initial" aria-hidden="true">'+esc((s.name || "?").charAt(0))+'</span></div>')
            + '<div class="skin-meta"><span class="name">'+esc(s.name)+'</span>'
            + (s.note ? '<span class="note">'+esc(s.note)+'</span>' : '')
            + (s.price ? '<span class="price">◆ '+esc(s.price)+'</span>' : '')
            + (s.equipped ? '<span class="equipped-pill">Equipped</span>' : '')
            + '</div></article>';
        }).join("") + '</div>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</div>';

  var runeList = (h.runeRec || []).map(runeById).filter(function(r){ return r; });
  var runeSection = '<div class="panel"><div class="panel-title-row"><h2>Recommended Runes</h2>'
    + '<span class="panel-hint">Tap a card to view its effect</span></div>'
    + (runeList.length
      ? '<div class="acc-grid">' + runeList.map(function(r){ return runeAccordion(r, "profile-rune", h); }).join("") + '</div>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</div>';

  var tabs = [["ba","BA"],["dash","Dash"],["ult","Ult"]].map(function(t){
    return '<button class="tab'+(state.tab===t[0]?" active":"")+'" data-tab="'+t[0]+'" role="tab" aria-selected="'+(state.tab===t[0])+'">'+t[1]+'</button>';
  }).join("");
  var tabName = { ba:"Basic Attack", dash:"Dash", ult:"Ultimate" }[state.tab];
  var buildData = (h.builds && h.builds[state.tab]) || { note:"", items:[] };
  var buildItems = (buildData.items || []).map(itemById).filter(function(it){ return it; });
  var buildBody = "";
  if (buildData.note) buildBody += '<p class="muted" style="margin:0 0 12px">'+esc(buildData.note)+'</p>';
  if (buildItems.length) {
    buildBody += '<div class="build-list">' + buildItems.map(function(it){
      return '<button class="build-item" data-item="'+it.id+'" aria-label="Open item '+escAttr(it.name)+'">'
        + (it.icon ? '<img src="'+escAttr(it.icon)+'" alt="">' : '')
        + '<span><span class="bname">'+esc(it.name)+'</span><br><small class="muted">'+esc(it.rarity || "")+(it.price ? ' · '+esc(it.price)+' Silver' : '')+'</small></span></button>';
    }).join("") + '</div>';
  }
  if (!buildBody) buildBody = '<p class="muted" style="margin:0">Not filled yet</p>';
  var build = '<div class="panel"><h2>Recommended Builds</h2>'
    + '<div class="tabs" role="tablist">'+tabs+'</div>'
    + '<div class="tab-body"><h3>Build '+tabName+'</h3>'+buildBody+'</div></div>';

  var gallery = '<div class="panel"><h2>Gallery</h2>'
    + ((h.gallery && h.gallery.length)
      ? '<div class="gallery">' + h.gallery.filter(function(g){ return g.src; }).map(function(g){
          return '<figure><img src="'+escAttr(g.src)+'" alt="'+escAttr(g.caption || h.name)+'">'
            + (g.caption ? '<figcaption>'+esc(g.caption)+'</figcaption>' : '') + '</figure>';
        }).join("") + '</div>'
      : '<p class="muted" style="margin:0">Not filled yet</p>')
    + '</div>';

  return '<div class="page-actions"><button class="back-btn" data-nav="heroes">← Back to Heroes</button>'
    + pageEditBtn(h.name) + '</div>'
    + splash
    + backstorySection + statHero + skillSection + badgeSection + skinSection + runeSection + build + gallery;
}


var ITEM_RARITIES = ["Legendary", "Epic", "Rare", "Normal"];
function pageItems(){
  pageTitle = "Items";
  var rarityOptions = [{ value:"All", label:"All rarities ("+ITEMS.length+")" }].concat(ITEM_RARITIES.map(function(r){
    return { value:r, label:r+" ("+ITEMS.filter(function(it){ return (it.rarity || "Normal")===r; }).length+")" };
  }));
  var filtered = ITEMS.filter(function(it){
    return state.itemRarity==="All" || (it.rarity || "Normal")===state.itemRarity;
  });
  var sections = ITEM_RARITIES.filter(function(r){
    return state.itemRarity==="All" || state.itemRarity===r;
  }).map(function(r){
    var list = filtered.filter(function(it){ return (it.rarity || "Normal")===r; });
    if (!list.length) return '';
    return '<div class="db-section-head"><h2>'+r+'</h2><span class="hint">'+list.length+' items</span></div>'
      + '<div class="acc-grid">'+list.map(function(it){ return itemAccordion(it, "db-item"); }).join("")+'</div>';
  }).join("");
  return pageHead("Items",
      ITEMS.length+' items currently listed, grouped by rarity: Legendary, Epic, Rare, and Normal. Use the dropdown filter to show one rarity. Tap a card to view its stats and passive, then open the full item page for its build path.'
      + (isEditor() ? ' Tap <b>+ Add Item</b> for a new item, or <b>✎ Edit</b> on any card — inside the edit form there is also <b>Delete</b> for items removed from the game.' : ''),
      addBtn("item", "Item"))
    + '<div class="toolbar filter-toolbar">'
    + filterSelectHtml("Rarity", 'data-filter-select="itemRarity"', state.itemRarity, rarityOptions)
    + '<span class="filter-count" aria-live="polite">'+filtered.length+' of '+ITEMS.length+' items</span></div>'
    + (sections || '<div class="empty-note"><strong>No items match this filter</strong>Try another rarity.</div>');
}

/* Cabang maksimum jalur build item adalah 4 anak per node.
   Renderer membatasi di sini, dan form/editor pohon nanti wajib
   memakai batas yang sama. */
var MAX_TREE_CHILDREN = 4;
function treeNode(node, cls){
  var icon = node.icon
    ? '<img src="'+node.icon+'" alt="Material icon '+esc(node.level || "")+'">'
    : '<span class="initial" aria-hidden="true">?</span>';
  return '<div class="tree-node'+(cls ? ' '+cls : '')+'">'
    + '<span class="node-icon">'+icon+(node.level ? '<span class="node-lv">'+esc(node.level)+'</span>' : '')+'</span>'
    + '<span class="node-name">'+esc(node.name || "Not filled yet")+'</span></div>';
}
/* Pohon fleksibel dari data node bersarang: bentuknya mengikuti data,
   tidak dipaksa pola tertentu. Garis penghubung digambar CSS .tree. */
function buildTreeHtml(node, isRoot){
  var children = (node.children || []).slice(0, MAX_TREE_CHILDREN);
  var html = '<li>' + treeNode(node, isRoot ? "final" : "");
  if (children.length) {
    html += '<ul>' + children.map(function(child){
      return buildTreeHtml(child, false);
    }).join("") + '</ul>';
  }
  return html + '</li>';
}

function pageItem(it){
  if (state.editing && editKind === "item" && editDraft) return pageItemEdit(editDraft);
  if (!it) return pageEmpty("Item");
  pageTitle = it.name;
  function kv(key, valueHtml, cls){
    return '<div class="kv-row'+(cls ? ' '+cls : '')+'"><span class="kv-key">'+esc(key)+'</span><span class="kv-val">'+valueHtml+'</span></div>';
  }

  /* 1 — atas: nama item dan statnya, mirip kepala profil hero */
  var headIcon = it.icon
    ? '<img src="'+it.icon+'" alt="Icon '+esc(it.name)+'">'
    : '<span class="initial" aria-hidden="true">'+esc(it.name.charAt(0))+'</span>';
  var chips = "";
  if (it.rarity) chips += '<span class="guide-chip '+(it.rarity==="Legendary" ? "legendary" : it.rarity.toLowerCase())+'">'+esc(it.rarity)+'</span>';
  if (it.level) chips += '<span class="guide-chip legendary">'+esc(it.level)+'</span>';
  if (it.price) chips += '<span class="guide-chip cover">'+esc(it.price)+' Silver</span>';
  if (it.progress) chips += '<span class="guide-chip tier">Progress '+esc(it.progress)+'</span>';
  var statRows = (it.stats && it.stats.length)
    ? it.stats.map(function(st){
        return kv(st.key, esc(st.value || "—") + (st.bonus ? '<span class="stat-bonus">+'+esc(st.bonus)+'</span>' : ""), st.cls || "");
      }).join("")
    : '<p class="muted" style="margin:0">Not filled yet</p>';
  var section1 = '<section class="item-head"><div class="item-head-inner">'
    + '<div class="item-head-icon">'+headIcon+'</div>'
    + '<div class="item-head-text">'
    + '<p class="guide-eyebrow">ISEKAI GATE ITEM GUIDE</p>'
    + '<h1>'+esc(it.name)+(it.star ? ' <span class="star">★</span>' : '')+'</h1>'
    + (chips ? '<div class="guide-chips">'+chips+'</div>' : '')
    + '</div></div></section>'
    + '<div class="item-section"><div class="panel"><h2><span class="section-num">1</span>Item Stats</h2>'
    + '<div class="kv-rows stat-rows" style="margin-top:0">'+statRows+'</div></div></div>';

  /* 2 — bawahnya: pasif skill */
  var passive = it.passive
    ? '<p class="passive-text">'+esc(it.passive)
        .replace(/After Dash/, "<strong>After Dash</strong>")
        .replace(/For each Basic Attack/, "<strong>For each Basic Attack</strong>")+'</p>'
    : '<p class="muted" style="margin:0">Not filled yet</p>';
  var section2 = '<div class="item-section"><div class="panel"><h2><span class="section-num">2</span>Passive Skill</h2>'
    + passive + '</div></div>';

  /* 3 — bawah lagi: jalur build / Combine Items */
  var buildBody;
  if (it.build) {
    var cs = (it.combineStats || []).map(function(c){
      /* sumbangan stat bisa 2 bagian, 3 bagian, dst: bagian kedua kuning,
         bagian berikutnya hijau seperti di screenshot */
      var parts = c.parts.map(function(p, i){
        if (i === 0) return esc(p);
        if (i === 1) return '<b>+'+esc(p)+'</b>';
        return '<i>+'+esc(p)+'</i>';
      }).join("");
      return '<div class="combine-stat"><span class="cs-key">'+esc(c.key)+'</span>'
        + '<span class="cs-val">'+parts+'</span></div>';
    }).join("");
    var tree = '<div class="tree-scroll"><div class="build-tree">'
      + '<ul class="tree">'+buildTreeHtml(it.build, true)+'</ul>'
      + '</div></div>';
    buildBody = (cs ? '<div class="combine-stats">'+cs+'</div>' : '') + tree
      + '<p class="muted" style="margin:14px 0 0;font-size:13.5px">Material names are not known yet; their icons come from in-game screenshots. The yellow and green numbers are the stat contributions from the combined materials. The tree can be swiped sideways if it is wider than the screen.</p>';
  } else {
    buildBody = '<p class="muted" style="margin:0">Not filled yet</p>';
  }
  var section3 = '<div class="item-section"><div class="panel"><h2><span class="section-num">3</span>Build Path — Combine Items</h2>'
    + buildBody + '</div></div>';

  /* 4 — bawahnya lagi: hero yang cocok / paling berafiliasi memakai item ini, diisi editor lewat [+] */
  var affil = affiliatedHeroes(it.id);
  var affilBody = affil.length
    ? '<div class="affil-grid">' + affil.map(function(h){
        return '<div class="affil-card '+(rarityClass(h.rarity) || 'unknown')+'">'
          + '<button class="affil-main" data-hero="'+h.id+'" aria-label="View profile of '+esc(h.name)+'">'
          + '<span class="affil-thumb">'+thumbHtml(h)+'</span>'
          + '<span class="affil-meta"><span class="name">'+esc(h.name)+'</span>'+tagsHtml(h)+'</span></button>'
          + (isEditor() ? '<button class="affil-remove editor-only" data-remove-affil="'+h.id+'" data-affil-item="'+it.id+'" aria-label="Remove '+esc(h.name)+' from recommended heroes" title="Remove from list">×</button>' : '')
          + '</div>';
      }).join("") + '</div>'
    : '<div class="affil-empty"><strong>No heroes yet</strong>'
      + (isEditor() ? 'Tap the [+] button to choose the heroes that fit this item best.' : 'Recommended heroes for this item have not been filled in yet.')
      + '</div>';
  var section4 = '<div class="item-section"><div class="panel">'
    + '<div class="affil-head"><h2><span class="section-num">4</span>Recommended Heroes</h2>'
    + (isEditor() ? '<button class="affil-add editor-only" data-add-affil="'+it.id+'" aria-label="Add a recommended hero for '+esc(it.name)+'" title="Add a recommended hero">+</button>' : '') + '</div>'
    + affilBody + '</div></div>';

  var gallery = it.screenshot
    ? '<div class="panel"><h2>Gallery</h2><div class="gallery"><figure><img src="'+escAttr(it.screenshot)+'" alt="Screenshot of item '+escAttr(it.name)+' in game"><figcaption>'+esc(it.screenshotCaption || ("Screenshot " + it.name + " — Combine Items"))+'</figcaption></figure></div></div>'
    : '';

  return '<div class="page-actions"><button class="back-btn" data-nav="items">← Back to Items</button>'
    + pageEditBtn(it.name) + '</div>'
    + section1 + section2 + section3 + section4 + gallery;
}


/* ---------- mode edit inline: lembar yang sama, kontrol di tempatnya ---------- */
var STAT_TYPES = ["Basic Atk Dmg","Dash Dmg","Dash Haste","Dash Stacks","Ult Dmg","Ult Haste","All Damage","Atk Speed","Attack Range","CRIT Rate","CRIT Damage","HP Increase","HP","ATK","Move Speed","Damage Reduction","Cooldown Reduction"];
function editTreeNode(node, path, isRoot){
  var icon = node.icon
    ? '<img src="'+escAttr(node.icon)+'" alt="">'
    : '<span class="initial" aria-hidden="true">?</span>';
  var kids = node.children || [];
  return '<div class="tree-node edit-node'+(isRoot ? ' final' : '')+'">'
    + '<span class="node-icon">'+icon+(node.level ? '<span class="node-lv">'+esc(node.level)+'</span>' : '')+'</span>'
    + '<input class="edit-input" data-node-name="'+path+'" value="'+escAttr(node.name || "")+'" placeholder="Material name" aria-label="Material name">'
    + '<input class="edit-input" data-node-level="'+path+'" value="'+escAttr(node.level || "")+'" placeholder="+1" aria-label="Material level">'
    + '<span class="node-btns">'
    + '<button class="node-add" data-add-child="'+path+'"'+(kids.length >= MAX_TREE_CHILDREN ? ' disabled title="Maximum 4 branches"' : '')+' aria-label="Add a child material">+ Child'+(kids.length ? ' ('+kids.length+'/4)' : '')+'</button>'
    + '<button class="node-del" data-del-node="'+path+'" aria-label="Remove this material node">Remove</button>'
    + '</span>'
    + '<button type="button" class="mini-btn" style="width:100%" data-upload-path="'+(path === "" ? "build.icon" : "build.children." + path.split(",").join(".children.") + ".icon")+'" data-upload-aspect="square">✎ Icon</button>'
    + '</div>';
}
function editTreeHtml(node, path, isRoot){
  var children = (node.children || []).slice(0, MAX_TREE_CHILDREN);
  var html = '<li>' + editTreeNode(node, path, isRoot);
  if (children.length) {
    html += '<ul>' + children.map(function(child, i){
      return editTreeHtml(child, path === "" ? String(i) : path + "," + i, false);
    }).join("") + '</ul>';
  }
  return html + '</li>';
}
function pageItemEdit(it){
  pageTitle = it.name;
  var headIcon = it.icon
    ? '<img src="'+escAttr(it.icon)+'" alt="Icon '+escAttr(it.name)+'">'
    : '<span class="initial" aria-hidden="true">'+esc(it.name.charAt(0))+'</span>';
  var cropPanel = cropPanelHtml();
  var section1 = '<section class="item-head"><div class="item-head-inner">'
    + '<div class="edit-icon-wrap">'
    + '<button class="item-head-icon" data-edit-icon aria-label="Upload and crop item icon">'+headIcon+'<span class="upload-badge">✎ Upload Icon</span></button>'
    + '<span class="edit-icon-hint">Tap the icon to upload from your device, then crop it square.</span></div>'
    + '<div class="item-head-text">'
    + '<p class="guide-eyebrow">EDIT MODE — ISEKAI GATE ITEM GUIDE</p>'
    + '<input class="edit-input edit-name" id="editItemName" data-edit-field="name" value="'+escAttr(it.name)+'" placeholder="Item name" aria-label="Item name">'
    + '<div class="edit-chip-row">'
    + '<label>Rarity<select class="edit-select" data-edit-field="rarity" aria-label="Item rarity">'
    + ITEM_RARITIES.map(function(r){
        return '<option value="'+r+'"'+(r === it.rarity ? ' selected' : '')+'>'+r+'</option>';
      }).join("") + '</select></label>'
    + '<label>Level<input class="edit-input" data-edit-field="level" value="'+escAttr(it.level || "")+'" placeholder="+15 Max Level"></label>'
    + '<label>Price (Silver)<input class="edit-input" data-edit-field="price" value="'+escAttr(it.price || "")+'" placeholder="1900" inputmode="numeric"></label>'
    + '<label>Progress (optional)<input class="edit-input" data-edit-field="progress" value="'+escAttr(it.progress || "")+'" placeholder="29/81"></label>'
    + '</div>'
    + '<div style="margin-top:12px"><button type="button" class="toggle-chip" data-item-star aria-pressed="'+(!!it.star)+'">★ Star mark '+(it.star ? 'on ✓' : 'off')+'</button></div>'
    + cropPanel
    + '<input type="file" id="editIconFile" accept="image/*" hidden>'
    + '</div></div></section>';

  var statRows = (it.stats || []).map(function(st, i){
    var types = STAT_TYPES.indexOf(st.key) === -1 ? [st.key].concat(STAT_TYPES) : STAT_TYPES;
    var opts = types.map(function(t){
      return '<option value="'+escAttr(t)+'"'+(t === st.key ? ' selected' : '')+'>'+esc(t)+'</option>';
    }).join("");
    return '<div class="stat-edit-row">'
      + '<select class="edit-select" data-stat-key="'+i+'" aria-label="Stat type">'+opts+'</select>'
      + '<input class="edit-input" data-stat-value="'+i+'" value="'+escAttr(st.value || "")+'" placeholder="39%" aria-label="Stat value">'
      + '<button class="row-del" data-del-stat="'+i+'" aria-label="Remove stat row '+escAttr(st.key)+'">×</button>'
      + (st.bonus ? '<span></span><input class="edit-input bonus-input" data-stat-bonus="'+i+'" value="'+escAttr(st.bonus)+'" placeholder="+bonus" aria-label="Bonus stat"><span></span>' : '')
      + '</div>';
  }).join("");
  var sectionStats = '<div class="item-section"><div class="panel"><h2><span class="section-num">1</span>Item Stats</h2>'
    + '<div class="stat-edit-rows">'+(statRows || '<p class="muted" style="margin:0">No stats yet. Tap [+] below to add one.</p>')+'</div>'
    + '<button class="add-row-btn" data-add-stat aria-label="Add a stat row">+ Add Stat</button>'
    + '</div></div>';

  var section2 = '<div class="item-section"><div class="panel"><h2><span class="section-num">2</span>Passive Skill</h2>'
    + '<textarea class="edit-textarea" data-edit-field="passive" placeholder="Write the passive description exactly as in the game…" aria-label="Passive skill">'+esc(it.passive || "")+'</textarea>'
    + '</div></div>';

  var combineRows = (it.combineStats || []).map(function(c, i){
    var partsText = typeof c.partsText === "string" ? c.partsText : (c.parts || []).join(" + ");
    var combineTypes = STAT_TYPES.indexOf(c.key) === -1 ? [c.key].concat(STAT_TYPES) : STAT_TYPES;
    var combineOpts = combineTypes.map(function(t){
      return '<option value="'+escAttr(t)+'"'+(t === c.key ? ' selected' : '')+'>'+esc(t)+'</option>';
    }).join("");
    return '<div class="dyn-row"><label class="f-field">Combine stat<select class="edit-select" data-combine-key="'+i+'" aria-label="Combine stat type">'+combineOpts+'</select></label>'
      + '<label class="f-field">Parts (separate with +)<input class="edit-input" data-combine-parts="'+i+'" value="'+escAttr(partsText)+'" placeholder="20% + 19%"></label>'
      + '<button type="button" class="row-del" data-del-combine="'+i+'" aria-label="Remove combine stat row">×</button></div>';
  }).join("");
  var combineEdit = '<p class="muted" style="margin:14px 0 8px;font-size:13.5px">Combine stat contributions (yellow/green numbers on the item page):</p>'
    + '<div class="dyn-rows">' + (combineRows || '<p class="muted" style="margin:0">No combine stats yet.</p>') + '</div>'
    + '<button type="button" class="add-row-btn" data-add-combine>+ Add Combine Stat</button>';
  var buildBody;
  if (it.build) {
    buildBody = '<p class="muted" style="margin:0 0 6px;font-size:13.5px">Change the name, level, and icon of each material on its node. [+ Child] adds a branch, up to 4 per node. The tree can be swiped sideways.</p>'
      + '<div class="tree-scroll"><div class="build-tree"><ul class="tree">'+editTreeHtml(it.build, "", true)+'</ul></div></div>'
      + combineEdit;
  } else {
    buildBody = '<p class="muted" style="margin:0">No build path yet.</p>'
      + '<button class="add-row-btn" data-create-build aria-label="Create build path">+ Create Build Path</button>'
      + combineEdit;
  }
  var section3 = '<div class="item-section"><div class="panel"><h2><span class="section-num">3</span>Build Path — Combine Items</h2>'
    + buildBody + '</div></div>';

  var affilChips = sortedHeroes(HEROES).map(function(h){
    return toggleChip("affilIds", h.id, h.name, (it.affilIds || []).indexOf(h.id) !== -1, "", h.pixel || h.art);
  }).join("");
  var section4 = '<div class="item-section"><div class="panel"><h2><span class="section-num">4</span>Recommended Heroes</h2>'
    + '<p class="muted" style="margin:0 0 12px;font-size:13.5px">Tap the heroes that fit this item best. Tap again to remove.</p>'
    + '<div class="toggle-row">' + affilChips + '</div></div></div>';

  var gallery = '<div class="panel"><h2>Gallery</h2><div class="f-grid">'
    + fUpload("Screenshot / gallery image", "screenshot", it.screenshot, "none", true)
    + fField("Caption", fText("screenshotCaption", it.screenshotCaption || "", "Screenshot caption"), true)
    + '</div></div>';

  return editingNote(editIsNew
      ? "New item — fill the full form, then Save. Its card and item page are created right away."
      : "Edit mode — everything on this item page can be changed here, including the build path and recommended heroes. Delete (for items removed from the game) is in the bar below.")
    + section1 + sectionStats + section2 + section3 + section4 + gallery
    + editBarHtml(editIsNew ? null : it.name);
}

function tierModeTabsHtml(){
  return '<div class="toolbar tier-mode-tabs" role="tablist" aria-label="Tier list mode">'
    + TIER_MODES.map(function(m){
        var active = currentTierModeKey() === m.key;
        return '<button type="button" class="chip'+(active ? " active" : "")+'" role="tab"'
          + ' aria-selected="'+active+'" data-tier-mode="'+m.key+'">'+esc(m.label)+'</button>';
      }).join("")
    + '</div>';
}
function tierCommentCardHtml(c, rows){
  var h = heroById(c.heroId);
  if (!h) return '';
  var tier = tierLabelForHero(rows, h.id);
  var editor = isEditor();
  var head = '<div class="tier-comment-head">'
    + '<button type="button" class="tier-comment-hero-name" data-hero="'+h.id+'"'
    + ' aria-label="View profile of '+escAttr(h.name)+'">'+esc(h.name)+'</button>'
    + (tier ? '<span class="tag tier">'+esc(tier)+'</span>' : '<span class="tag">Not in a tier yet</span>')
    + (c.author ? '<span class="tier-comment-author">by '+esc(c.author)+'</span>' : '')
    + '</div>';
  if (editor && tierCommentEditId === c.id) {
    return '<article class="tier-comment-card">'
      + '<span class="tier-comment-icon '+rarityClass(h.rarity)+'"><span class="mini">'+thumbHtml(h)+'</span></span>'
      + '<div class="tier-comment-main">' + head
      + '<textarea class="edit-textarea tier-comment-textarea" id="tierCommentEditText"'
      + ' aria-label="Edit comment for '+escAttr(h.name)+'"'
      + ' placeholder="Why is '+escAttr(h.name)+' in this tier in '+escAttr(tierModeLabel(currentTierModeKey()))+'?">'
      + esc(tierCommentEditDraft) + '</textarea>'
      + '<div class="tier-comment-actions">'
      + '<button type="button" class="mini-btn" data-tier-comment-save="'+escAttr(c.id)+'">Save Comment</button>'
      + '<button type="button" class="mini-btn" data-tier-comment-cancel-edit>Cancel</button>'
      + '</div></div></article>';
  }
  return '<article class="tier-comment-card">'
    + '<button type="button" class="tier-comment-icon '+rarityClass(h.rarity)+'" data-hero="'+h.id+'"'
    + ' aria-label="View profile of '+escAttr(h.name)+'"><span class="mini">'+thumbHtml(h)+'</span></button>'
    + '<div class="tier-comment-main">' + head
    + '<p class="tier-comment-text">'+esc(c.text).replace(/\n/g, "<br>")+'</p>'
    + (editor
        ? '<div class="tier-comment-actions editor-only">'
          + '<button type="button" class="mini-btn" data-tier-comment-edit="'+escAttr(c.id)+'">✎ Edit</button>'
          + '<button type="button" class="mini-btn del" data-tier-comment-delete="'+escAttr(c.id)+'">Delete</button>'
          + '</div>'
        : '')
    + '</div></article>';
}
function tierCommentAddCardHtml(modeLabel){
  var selected = tierCommentHeroId ? heroById(tierCommentHeroId) : null;
  var picker = tierCommentPickerOpen
    ? '<div class="tier-comment-picker" role="listbox" aria-label="Choose a hero">'
      + sortedHeroes(HEROES).map(function(h){
          var sel = selected && selected.id === h.id;
          return '<button type="button" class="tier-comment-pick'+(sel ? " selected" : "")+'"'
            + ' data-tier-comment-hero="'+h.id+'" role="option" aria-selected="'+(!!sel)+'"'
            + ' aria-label="Comment on '+escAttr(h.name)+'">'
            + '<span class="mini">'+thumbHtml(h)+'</span><span>'+esc(h.name)+'</span></button>';
        }).join("")
      + '</div>'
    : '';
  return '<article class="tier-comment-card tier-comment-add editor-only">'
    + '<button type="button" class="tier-comment-icon tier-comment-plus'
    + (selected ? ' '+rarityClass(selected.rarity) : '') + '" data-tier-comment-pick'
    + ' aria-expanded="'+tierCommentPickerOpen+'"'
    + ' aria-label="'+(selected ? "Change hero, currently " + escAttr(selected.name) : "Choose a hero to comment on")+'">'
    + (selected
        ? '<span class="mini">'+thumbHtml(selected)+'</span><span class="tier-comment-plus-badge" aria-hidden="true">+</span>'
        : '<span class="tier-comment-plus-sign" aria-hidden="true">+</span>')
    + '</button>'
    + '<div class="tier-comment-main">'
    + '<div class="tier-comment-head"><strong>Add editor comment</strong>'
    + '<span class="tier-comment-author">'
    + (selected ? esc(selected.name) : 'Tap [+] on the left to choose a hero')
    + '</span></div>'
    + picker
    + '<textarea class="edit-textarea tier-comment-textarea" id="tierCommentText"'
    + ' aria-label="New tier comment"'
    + ' placeholder="Why is this hero in this tier in '+escAttr(modeLabel)+'? e.g. Sion is T0.5 in Gate Defense but T3 in Pinata Party because…">'
    + esc(tierCommentDraft) + '</textarea>'
    + '<div class="tier-comment-actions">'
    + '<button type="button" class="mini-btn" data-tier-comment-add>+ Add Comment</button>'
    + '</div></div></article>';
}
function tierCommentsHtml(rows){
  var modeLabel = tierModeLabel(currentTierModeKey());
  var comments = currentTierList().comments || [];
  var cards = comments.map(function(c){ return tierCommentCardHtml(c, rows); }).join("");
  return '<section class="tier-comments" aria-label="Editor comments for '+escAttr(modeLabel)+'">'
    + '<h2 class="tier-comments-title">Editor Comments — '+esc(modeLabel)+'</h2>'
    + '<p class="page-sub">Why heroes sit in their tier in '+esc(modeLabel)
    + '. A hero can be strong in one mode and weak in another, so each mode has its own notes.</p>'
    + '<div class="tier-comment-list">'
    + (cards || '<div class="empty-note"><strong>No editor comments yet</strong>'
        + (isEditor() ? 'Use the [+] card below to add the first one.' : 'Editors will add notes here later.')
        + '</div>')
    + (isEditor() ? tierCommentAddCardHtml(modeLabel) : '')
    + '</div></section>';
}
function pageTierList(){
  pageTitle = "Tier List — " + tierModeLabel(currentTierModeKey());
  var editor = isEditor();
  var modeLabel = tierModeLabel(currentTierModeKey());
  var rowsList = currentTierRows();
  var rows = rowsList.map(function(r, ri){
    var heroes = (r.ids || []).map(function(id, hi){
      var h = heroById(id); if (!h) return "";
      var frame = tierFrameAt(r, hi);
      var frameText = frame ? " — " + tierFrameLabel(frame) : "";
      return '<button class="tier-hero '+rarityClass(h.rarity)+(frame ? ' frame-'+frame : '')+'" data-hero="'+h.id+'" title="'+escAttr(h.name+frameText)+'" aria-label="View profile of '+escAttr(h.name+frameText)+'"><span class="mini">'+thumbHtml(h)+'</span><span class="tier-hero-name" aria-hidden="true">'+esc(h.name)+'</span></button>';
    }).join("");
    /* viewer hanya melihat urutan + warna; handle dan tombol geser
       hanya dirender untuk editor yang sudah login */
    var controls = editor
      ? '<div class="tier-row-controls editor-only">'
        + '<button type="button" class="tier-drag-handle" data-tier-drag="view" data-tier-index="'+ri+'"'
        + ' aria-label="Drag '+escAttr(r.tier)+' tier to reorder" title="Drag to reorder">⠿</button>'
        + '<button type="button" class="tier-shift-btn" data-tier-shift="-1" data-tier-index="'+ri+'"'
        + (ri === 0 ? ' disabled' : '')+' aria-label="Move '+escAttr(r.tier)+' tier up">↑</button>'
        + '<button type="button" class="tier-shift-btn" data-tier-shift="1" data-tier-index="'+ri+'"'
        + (ri === rowsList.length - 1 ? ' disabled' : '')+' aria-label="Move '+escAttr(r.tier)+' tier down">↓</button>'
        + '</div>'
      : '';
    return '<div class="tier-row '+tierClsFor(r.tier, r.cls)+'" data-tier-row><div class="tier-label">'+esc(r.tier)+'</div>'
      + '<div class="tier-heroes">'+(heroes || '<span class="muted">No heroes in this tier yet</span>')
      + (r.note ? '<p class="muted tier-note">'+esc(r.note)+'</p>' : '')
      + '</div>' + controls + '</div>';
  }).join("");
  return pageHead("Tier List — " + modeLabel,
      'Hero rankings for '+esc(modeLabel)+' mode. Tap a hero icon to open their profile. '
      + 'Each mode has its own tier list and editor comments.'
      + (editor ? ' Drag the <b>⠿ handle</b> on a tier row to shift it up or down right here, or tap <b>✎ Edit Tier List</b> to add a tier above/below, edit labels and colors, delete a tier, and move heroes between tiers in '+esc(modeLabel)+'.' : ''),
      pageEditBtn(modeLabel + " Tier List"))
    + tierModeTabsHtml()
    + '<div class="tier-frame-legend" aria-label="Tier frame colors"><span><i class="frame-swatch frame-red"></i>Red frame — Basic Attack build</span><span><i class="frame-swatch frame-green"></i>Green frame — Dash build</span><span><i class="frame-swatch frame-blue"></i>Blue frame — Ultimate build</span><span><i class="frame-swatch frame-yellow"></i>Yellow frame — Item/proc build</span></div>'
    + '<div class="tier-rows">'+rows+'</div>'
    + tierCommentsHtml(rowsList);
}

function pageBadges(){
  pageTitle = "Badges";
  var heroOptions = [{ value:"All", label:"All heroes ("+BADGES.length+")" }].concat(sortedHeroes(HEROES).map(function(h){
    var count = BADGES.filter(function(b){
      return badgeOwners(b).some(function(owner){ return owner.id === h.id; }) || b.hero === h.name;
    }).length;
    return { value:h.id, label:h.name+" ("+count+")" };
  }));
  var priceOptions = [{ value:"All", label:"All prices" }].concat([10000, 15000, 20000].map(function(price){
    return { value:String(price), label:price.toLocaleString("en-US")+" Gold ("+BADGES.filter(function(b){ return badgePrice(b) === price; }).length+")" };
  }));
  var selectedHero = state.badgeHero === "All" ? null : heroById(state.badgeHero);
  var list = BADGES.filter(function(b){
    var heroMatch = !selectedHero
      || badgeOwners(b).some(function(owner){ return owner.id === selectedHero.id; })
      || b.hero === selectedHero.name;
    var priceMatch = state.badgePrice === "All" || badgePrice(b) === Number(state.badgePrice);
    return heroMatch && priceMatch;
  });
  var rows = list.map(function(b){ return badgeAccordion(b, "db-badge"); }).join("");
  return pageHead("Badges",
      'Badge choices and their effects. Use the dropdown filters to show badges for one hero or price. Tap a card to view its effect, price, and the heroes who have it.'
      + (isEditor() ? ' Tap <b>+ Add Badge</b> for a new badge, or <b>✎ Edit</b> on any card to change its name, icon, effect, and owners — Delete is inside the edit form.' : ''),
      addBtn("badge", "Badge"))
    + '<div class="toolbar filter-toolbar">'
    + filterSelectHtml("Hero", 'data-filter-select="badgeHero"', state.badgeHero, heroOptions)
    + filterSelectHtml("Price", 'data-filter-select="badgePrice"', state.badgePrice, priceOptions)
    + '<span class="filter-count" aria-live="polite">'+list.length+' of '+BADGES.length+' badges</span></div>'
    + (rows ? '<div class="acc-grid">'+rows+'</div>'
      : '<div class="empty-note"><strong>'+(BADGES.length ? 'No badges match these filters' : 'No badges yet')+'</strong>'
        +(BADGES.length ? 'Try another hero or price.' : (isEditor() ? 'Tap + Add Badge to add the first one.' : 'Editors will fill this in later.'))+'</div>');
}

function pageRunes(){
  pageTitle = "Runes";
  var categoryOptions = ["All", "Basic Attack", "Dash", "Ultimate"].map(function(c){
    var count = c === "All" ? RUNES.length : RUNES.filter(function(r){ return runeCategory(r) === c; }).length;
    return { value:c, label:(c === "All" ? "All colors" : ({ "Basic Attack":"Red — Basic Attack", "Dash":"Green — Dash", "Ultimate":"Blue — Ultimate" }[c] || c))+" ("+count+")" };
  });
  var tileOptions = [
    { value:"All", label:"All tile sizes ("+RUNES.length+")" },
    { value:"1", label:"1 tile — Normal ("+RUNES.filter(function(r){ return runeSize(r) === 1; }).length+")" },
    { value:"2", label:"2 tile — Large ("+RUNES.filter(function(r){ return runeSize(r) === 2; }).length+")" },
    { value:"3", label:"3 tile ("+RUNES.filter(function(r){ return runeSize(r) === 3; }).length+")" }
  ];
  var list = RUNES.filter(function(r){
    return (state.runeCat === "All" || runeCategory(r) === state.runeCat)
      && (state.runeTile === "All" || runeSize(r) === Number(state.runeTile));
  });
  var rows = list.map(function(r){ return runeAccordion(r, "db-rune"); }).join("");
  return pageHead("Runes",
      RUNES.length + ' runes and their effects. Card borders follow rarity — Normal brown, Rare blue, Epic gold, Legendary diamond. Use the dropdown filters for color (red Basic Attack, green Dash, blue Ultimate) and tile size/cost. Tap a card to view its effect.'
      + (isEditor() ? ' Tap <b>+ Add Rune</b> for a new rune, or <b>✎ Edit</b> on any card to change its name, icon, rarity, level, and effect — Delete is inside the edit form.' : ''),
      addBtn("rune", "Rune"))
    + '<div class="toolbar filter-toolbar">'
    + filterSelectHtml("Color", 'data-filter-select="runeCat"', state.runeCat, categoryOptions)
    + filterSelectHtml("Tile Size", 'data-filter-select="runeTile"', state.runeTile, tileOptions)
    + '<span class="filter-count" aria-live="polite">'+list.length+' of '+RUNES.length+' runes</span></div>'
    + (rows ? '<div class="acc-grid">'+rows+'</div>'
      : '<div class="empty-note"><strong>No runes match these filters</strong>Try another color or tile size.</div>');
}

function pageFigures(){
  pageTitle = "Figures";
  var catOptions = [{ value:"All", label:"All categories ("+FIGURES.length+")" }].concat(FIGURE_CATS.map(function(cat){
    return { value:cat.key, label:cat.label+" ("+FIGURES.filter(function(f){ return f.cat === cat.key; }).length+")" };
  }));
  var rarities = ["Limited", "Premium", "Normal"];
  FIGURES.forEach(function(f){
    if (f.rarity && rarities.indexOf(f.rarity) === -1) rarities.push(f.rarity);
  });
  var rarityOptions = [{ value:"All", label:"All rarities ("+FIGURES.length+")" }].concat(rarities.map(function(r){
    return { value:r, label:r+" ("+FIGURES.filter(function(f){ return f.rarity === r; }).length+")" };
  }));
  var filtered = FIGURES.filter(function(f){
    return (state.figureCat === "All" || f.cat === state.figureCat)
      && (state.figureRarity === "All" || f.rarity === state.figureRarity);
  });
  var sections = FIGURE_CATS.filter(function(cat){
    return state.figureCat === "All" || state.figureCat === cat.key;
  }).map(function(cat){
    var list = filtered.filter(function(f){ return f.cat === cat.key; });
    if (!list.length && (state.figureCat !== "All" || state.figureRarity !== "All")) return '';
    return '<div class="db-section-head"><h2>'+esc(cat.label)+'</h2><span class="hint">'+esc(cat.hint)+'</span></div>'
      + (list.length
        ? '<div class="acc-grid">'+list.map(function(f){ return figureAccordion(f, "db-figure"); }).join("")+'</div>'
        : '<div class="empty-note"><strong>No figures in this category yet</strong>'+(isEditor() ? 'Tap + Add Figure above and choose this category.' : 'Editors will fill this in later.')+'</div>');
  }).join("");
  return pageHead("Figures",
      'All Figures in ISEKAI GATE, grouped by kind: Special (Limited), Economy, Stat Up, and Boss Rush Reward. Use the dropdown filters for category and rarity. Tap a card to view its effect.'
      + (isEditor() ? ' Tap <b>+ Add Figure</b> for a new figure, or <b>✎ Edit</b> on any card to change its name, category, icon, effect, level, and rarity — Delete is inside the edit form.' : ''),
      addBtn("figure", "Figure"))
    + '<div class="toolbar filter-toolbar">'
    + filterSelectHtml("Category", 'data-filter-select="figureCat"', state.figureCat, catOptions)
    + filterSelectHtml("Rarity", 'data-filter-select="figureRarity"', state.figureRarity, rarityOptions)
    + '<span class="filter-count" aria-live="polite">'+filtered.length+' of '+FIGURES.length+' figures</span></div>'
    + (sections || '<div class="empty-note"><strong>No figures match these filters</strong>Try another category or rarity.</div>');
}

function unitCatLabel(cats, key){
  for (var i=0;i<cats.length;i++) if (cats[i].key===key) return cats[i].label;
  return key;
}
function unitAccordion(u, prefix, kind, cats){
  var card = '<span class="acc-card-icon unit">'+(u.icon ? '<img src="'+escAttr(u.icon)+'" alt="">' : '<span aria-hidden="true" style="font-family:Rajdhani,sans-serif;font-size:40px;font-weight:700;color:#7c4a03">'+esc(u.name.charAt(0))+'</span>')+'</span>'
    + '<span class="acc-name">'+esc(u.name)+'</span>';
  var stats = '<div class="acc-stat-list">'
    + '<span>ATK <b>'+esc(u.atk || "—")+'</b></span>'
    + '<span>HP <b>'+esc(u.hp || "—")+'</b></span>'
    + '<span>Move Speed <b>'+esc(u.moveSpeed || "—")+'</b></span>'
    + (u.attackType ? '<span>Attack Type <b>'+esc(u.attackType)+(u.attackRange ? ' (range '+esc(u.attackRange)+')' : '')+'</b></span>' : '')
    + '</div>';
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(u.name)+'</span>'
    + '<span class="acc-cat">'+esc(u.chapter || unitCatLabel(cats, u.cat))+'</span></div>'
    + stats
    + (u.scaling ? '<div class="acc-effect"><span class="acc-effect-label">Stat Scaling</span><p>'+esc(u.scaling)+'</p></div>' : '')
    + (u.desc ? '<div class="acc-effect"><span class="acc-effect-label">Notes</span><p>'+esc(u.desc)+'</p></div>' : '');
  return accItem(prefix, u.id, "", card, panel, "View " + (kind === "boss" ? "boss" : "legion monster") + ": " + u.name, kind);
}
function pageUnits(kind){
  var isBoss = kind === "boss";
  var list = isBoss ? BOSSES : LEGION;
  var cats = isBoss ? BOSS_CATS : LEGION_CATS;
  var title = isBoss ? "Bosses" : "Legion";
  var catKey = isBoss ? "bossCat" : "legionCat";
  var attackKey = isBoss ? "bossAttack" : "legionAttack";
  pageTitle = title;
  var catOptions = [{ value:"All", label:"All categories ("+list.length+")" }].concat(cats.map(function(cat){
    return { value:cat.key, label:cat.label+" ("+list.filter(function(u){ return u.cat === cat.key; }).length+")" };
  }));
  var attackOptions = [{ value:"All", label:"All attack types ("+list.length+")" }].concat(["Melee", "Ranged"].map(function(a){
    return { value:a, label:a+" ("+list.filter(function(u){ return u.attackType === a; }).length+")" };
  }));
  var filtered = list.filter(function(u){
    return (state[catKey] === "All" || u.cat === state[catKey])
      && (state[attackKey] === "All" || u.attackType === state[attackKey]);
  });
  var sections = cats.filter(function(cat){
    return state[catKey] === "All" || state[catKey] === cat.key;
  }).map(function(cat){
    var inCat = filtered.filter(function(u){ return u.cat === cat.key; });
    if (!inCat.length && (state[catKey] !== "All" || state[attackKey] !== "All")) return '';
    return '<div class="db-section-head"><h2>'+esc(cat.label)+'</h2><span class="hint">'+esc(cat.hint)+'</span></div>'
      + (inCat.length
        ? '<div class="acc-grid">'+inCat.map(function(u){ return unitAccordion(u, isBoss ? "db-boss" : "db-legion", kind, cats); }).join("")+'</div>'
        : '<div class="empty-note"><strong>No '+(isBoss ? "bosses" : "legion monsters")+' in this category yet</strong>'+(isEditor() ? 'Tap + Add '+(isBoss ? "Boss" : "Legion")+' above and choose this category.' : 'Editors will fill this in later.')+'</div>');
  }).join("");
  return pageHead(title,
      list.length + (isBoss
        ? ' bosses with their HP, ATK, and move speed from the game data. Use the dropdown filters for category and attack type. Tap a card to view its stats.'
        : ' legion monsters with their HP, ATK, and move speed from the game data, grouped by chapter. Use the dropdown filters for category and attack type. Tap a card to view its stats.')
      + (isEditor() ? ' Tap <b>+ Add '+(isBoss ? "Boss" : "Legion")+'</b> for a new entry, or <b>✎ Edit</b> on any card to change its name, category, sprite, stats, and notes — Delete is inside the edit form.' : ''),
      addBtn(kind, isBoss ? "Boss" : "Legion"))
    + '<div class="toolbar filter-toolbar">'
    + filterSelectHtml("Category", 'data-filter-select="'+catKey+'"', state[catKey], catOptions)
    + filterSelectHtml("Attack Type", 'data-filter-select="'+attackKey+'"', state[attackKey], attackOptions)
    + '<span class="filter-count" aria-live="polite">'+filtered.length+' of '+list.length+' '+(isBoss ? "bosses" : "legion monsters")+'</span></div>'
    + (sections || '<div class="empty-note"><strong>No '+(isBoss ? "bosses" : "legion monsters")+' match these filters</strong>Try another category or attack type.</div>');
}
var BLESSING_TYPE_SLUG = { "Basic Attack":"atk", "Dash":"dash", "Ult":"ult", "HP":"hp", "Silver":"silver", "Challenge":"challenge" };
var BLESSING_SYNERGY = { "Basic Attack":"atk", "Dash":"dash", "Ult":"ult", "HP":"hp" };
/* Standard/Core variants of the same effect (1/2/3 Star) share one card;
   the dropdown lists each tier. Grouping is display-only: the store keeps
   every entry, and editors can edit each tier from the dropdown. */
function blessingGameId(b){
  if (b.gameId != null && isFinite(Number(b.gameId))) return Number(b.gameId);
  var m = String(b.id || "").match(/(\d+)$/);
  return m ? Number(m[1]) : null;
}
function blessingGroupKey(b){
  var gid = blessingGameId(b);
  if (gid != null) return b.cat + "|" + (gid - (gid % 10));
  return b.cat + "|" + b.name + "|" + b.source + "|" + b.icon + "|"
    + String(b.desc || "").replace(/[+-]?\d+(?:\.\d+)?%?/g, "#");
}
function groupBlessings(list){
  var groups = [], byKey = {};
  list.forEach(function(b){
    var key = blessingGroupKey(b);
    if (!byKey[key]) { byKey[key] = { key:key, tiers:[] }; groups.push(byKey[key]); }
    byKey[key].tiers.push(b);
  });
  groups.forEach(function(g){
    g.tiers.sort(function(a, b){
      var ga = blessingGameId(a), gb = blessingGameId(b);
      if (ga != null && gb != null) return ga - gb;
      return 0;
    });
    g.rep = g.tiers[Math.min(1, g.tiers.length - 1)];
  });
  return groups;
}
/* Card face shows a short effect sentence without numbers; the exact
   1/2/3 Star values live in the dropdown. Keyed by base gameId. */
var BLESSING_CARD_TEXT = {
  10000:"Increase Basic Attack Damage", 11000:"Increase Basic Attack Damage",
  11010:"Increase Attack Speed", 11020:"Increase Basic Attack CRIT Hit",
  11030:"Increase Basic Attack Range",
  11040:"Extra damage on Basic Attack hit",
  11050:"Gain a shield every few Basic Attacks",
  11060:"Extra damage around the target on CRIT Hit",
  11070:"Fire a projectile on Basic Attack",
  20000:"Increase Dash Damage", 21000:"Increase Dash Damage",
  21010:"Increase Dash Haste", 21020:"Increase Move Speed",
  21030:"Gain extra Dash Charges",
  21040:"Damage spreads to nearby enemies after Dash hits",
  21050:"Move faster and gain a shield on Dash",
  21060:"Extra damage ahead at the end of Dash",
  21070:"Use all Dash stacks for extra nearby damage",
  30000:"Increase Ult Damage", 31000:"Increase Ult Damage",
  31010:"Increase Ult Haste", 31020:"Increase Ult CRIT Chance",
  31030:"Gain extra Ult Stacks",
  31040:"Build stacks for extra Basic Attack damage",
  31050:"Gain a shield on Ult use",
  31060:"Fire a projectile on Ult CRIT Hit",
  31070:"Consume all Ult Stacks for extra damage",
  40000:"Increase Max HP", 41000:"Increase Max HP",
  41010:"Reduce damage taken",
  41020:"Extra damage behind the nearest enemy on hit",
  41030:"Extra area damage when using Dash",
  41040:"Pull in enemies, then deal area damage",
  41050:"Share and reduce nearby allies' damage",
  50000:"Gain Silver", 51000:"Gain Silver",
  51010:"Get random normal gear items",
  51020:"Gain a shield at low HP",
  51030:"Gain stats, Silver, and random gear"
};
function blessingCardText(b){
  var gid = blessingGameId(b);
  if (gid != null && BLESSING_CARD_TEXT[gid - (gid % 10)]) return BLESSING_CARD_TEXT[gid - (gid % 10)];
  var text = String(b.desc || "").replace(/[+-]?\d+(?:\.\d+)?%?/g, "").replace(/\s+/g, " ").replace(/\s+([.,])/g, "$1").trim();
  return text || b.name;
}
/* Keyword phrases carry the type color; ordinary words stay white.
   Basic Attack orange, Dash mint, Ult blue, HP green, Silver copper. */
var BLESSING_KEYWORDS = [
  ["Basic Attack CRIT Hit","atk"],["Basic Attack Damage","atk"],
  ["Basic Attack Range","atk"],["Basic Attack damage","atk"],
  ["Basic Attacks","atk"],["Basic Attack","atk"],["Attack Speed","atk"],
  ["CRIT Hit","atk"],
  ["Dash Charges","dash"],["Dash Damage","dash"],["Dash Haste","dash"],
  ["Dash stacks","dash"],["Dash hits","dash"],["Move Speed","dash"],["Dash","dash"],
  ["Ult CRIT Chance","ult"],["Ult CRIT Hit","ult"],["Ult Damage","ult"],
  ["Ult Haste","ult"],["Ult Stacks","ult"],["Ult","ult"],
  ["Max HP","hp"],["HP","hp"],["Silver","silver"]
];
function blessingCardTextHtml(b){
  var html = esc(blessingCardText(b));
  var held = [];
  BLESSING_KEYWORDS.slice().sort(function(a,b){return b[0].length-a[0].length;}).forEach(function(kw){
    var phrase = kw[0];
    if (html.indexOf(phrase) === -1) return;
    html = html.split(phrase).join("\u0001" + held.length + "\u0002");
    held.push('<span class="kw-'+kw[1]+'">'+phrase+'</span>');
  });
  return html.replace(/\u0001(\d+)\u0002/g, function(m, i){ return held[Number(i)]; });
}
function blessingGameCard(b, tiers){
  var type = String(b.source || "").split(" \u00b7")[0].trim();
  var slug = BLESSING_TYPE_SLUG[type] || "challenge";
  var iconName = String(b.icon || "").split("/").pop().replace(/^main-/, "").replace(/\.png$/, "");
  var icon = iconName ? "https://res.cloudinary.com/fk0u6wco/image/upload/isekai-gate/blessings/" + slug + "-" + iconName + ".png" : b.icon;
  var value = blessingCardTextHtml(b);
  var syn = BLESSING_SYNERGY[type];
  var bars = "";
  for (var i = 0; i < 9; i++) bars += '<i class="'+(syn && i === 0 ? "on" : "")+'"></i>';
  return '<span class="blessing-card blessing-'+slug+'">'
    + '<span class="blessing-inner">'
    + '<span class="blessing-head">'+(icon ? '<img src="'+escAttr(icon)+'" alt="">' : '')+'<span class="blessing-name">'+esc(b.name)+'</span></span>'
    + '<span class="blessing-effect-text"><span>'+value+'</span></span>'
    + '<span class="blessing-foot">'
    + (syn ? '<img class="blessing-syn-icon" src="https://res.cloudinary.com/fk0u6wco/image/upload/isekai-gate/blessings/synergy-'+syn+'.png" alt=""><span class="blessing-bars" aria-hidden="true">'+bars+'</span>'
           : '<span class="blessing-no-synergy">'+(type === "Challenge" ? "Challenge" : "No Synergy")+'</span><span class="blessing-bars" aria-hidden="true">'+bars+'</span>')
    + '</span></span></span>';
}
function statusAccordion(b, prefix, kind, cats){
  var isBuff = kind === "buff";
  var isOther = kind === "other";
  var isBlessing = kind === "blessing";
  var card = isBlessing ? blessingGameCard(b)
    : '<span class="acc-card-icon '+(isBuff ? "buff" : isOther ? "other" : "field")+'">'
    + (b.icon ? '<img src="'+escAttr(b.icon)+'" alt="">'
      : '<span aria-hidden="true" style="font-family:Rajdhani,sans-serif;font-size:40px;font-weight:700;color:#7c4a03">'+esc(b.name.charAt(0))+'</span>')
    + '</span><span class="acc-name">'+esc(b.name)+'</span>';
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(b.name)+'</span>'
    + '<span class="acc-cat '+escAttr(b.cat)+'">'+esc(unitCatLabel(cats, b.cat))+'</span></div>'
    + (b.source ? '<div class="acc-effect"><span class="acc-effect-label">Source</span><p>'+esc(b.source)+'</p></div>' : '')
    + (b.duration ? '<div class="acc-stat-list"><span>Duration <b>'+esc(b.duration)+'</b></span></div>' : '')
    + '<div class="acc-effect"><span class="acc-effect-label">'+(isOther ? "Use / Description" : "Effect")+'</span><p>'+esc(b.desc || "Not filled yet")+'</p></div>';
  return accItem(prefix, b.id, "", card, panel,
    "View " + (isBuff ? "buff" : isOther ? "icon" : isBlessing ? "blessing" : "field item") + ": " + b.name, kind);
}
function blessingAccordion(group, cats){
  var b = group.rep;
  var stars = ["★", "★★", "★★★", "★★★★"];
  var tierRows = group.tiers.map(function(t, i){
    return '<li><span class="blessing-tier-star">'+(i + 1)+' Star '+(stars[i] || "")+'</span>'
      + '<span class="blessing-tier-desc">'+esc(t.desc || "Not filled yet")+'</span>'
      + entityEditBtn("blessing", t.id, b.name + " " + (i + 1) + " Star", "blessing-tier-edit")
      + '</li>';
  }).join("");
  var panel = '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(b.name)+'</span>'
    + '<span class="acc-cat '+escAttr(b.cat)+'">'+esc(unitCatLabel(cats, b.cat))+'</span></div>'
    + (b.source ? '<div class="acc-effect"><span class="acc-effect-label">Source</span><p>'+esc(b.source)+'</p></div>' : '')
    + (b.duration ? '<div class="acc-stat-list"><span>Duration <b>'+esc(b.duration)+'</b></span></div>' : '')
    + '<div class="acc-effect"><span class="acc-effect-label">Effect by Star</span>'
    + '<ul class="blessing-tier-list">'+tierRows+'</ul></div>';
  return accItem("db-blessing", b.id, "", blessingGameCard(b, group.tiers), panel,
    "View blessing: " + b.name, null);
}
function blessingSynergySection(){
  var rows = [
    { icon:"atk",  type:"Basic Attack", bonus:"Basic Atk" },
    { icon:"dash", type:"Dash",         bonus:"Final Dash Damage" },
    { icon:"ult",  type:"Ult",          bonus:"Final Ult Damage" },
    { icon:"hp",   type:"HP",           bonus:"Final HP Increase" }
  ];
  return '<div class="db-section-head"><h2>Blessing Synergy</h2>'
    + '<span class="hint">Collect Blessings of the same type to raise its Synergy Level.</span></div>'
    + '<div class="guide-table-wrap synergy-table-wrap"><table class="guide-table synergy-table">'
    + '<thead><tr><th>Type</th><th>Bonus</th><th>3 Blessings</th><th>6 Blessings</th><th>9 Blessings</th></tr></thead><tbody>'
    + rows.map(function(r){
        return '<tr><td><span class="synergy-type"><img src="https://res.cloudinary.com/fk0u6wco/image/upload/isekai-gate/blessings/synergy-'+r.icon+'.png" alt="">'+esc(r.type)+'</span></td>'
          + '<td>'+esc(r.bonus)+'</td><td class="synergy-val">+5%</td><td class="synergy-val">+10%</td><td class="synergy-val">+20%</td></tr>';
      }).join("")
    + '</tbody></table></div>'
    + '<p class="synergy-note">Only the highest bonus per type applies — for example, 6 Ult Blessings grant +10% Final Ult Damage, not +5% and +10% combined.</p>';
}
/* Challenge missions that can appear with Challenge Blessings
   (Goddess of War Figure). Grouped by rarity; numbers resolved. */
var CHALLENGE_LIST = [
  { rarity:"Rare", items:[
    "Within 10 sec., lose a total of 15% of max HP from hits",
    "Defeat 5 enemies in 20 sec.",
    "Survive 15s — HP -2% every second, Shield 5% of max HP on kill",
    "Defeat the Zone Boss 1 time (last hit only)",
    "Survive for 20 sec. with 30% less Max HP",
    "Survive 12s — Attack Speed +30%, Basic Attack: HP -1% of max HP",
    "Survive 12s — Dash Haste +30%, Dash: HP -3% of max HP",
    "Survive 12s — Ult Haste +30%, Ult: HP -7% of max HP",
    "Survive for 12 sec. — Dash/Ult Stacks +2, Dash/Ult Damage +50%, Dash/Ult recharge time +999%",
    "Survive 15s — Damage dealt +30%, Damage taken +15%"
  ]},
  { rarity:"Epic", items:[
    "Within 10 sec., lose a total of 20% of max HP from hits",
    "Defeat 10 enemies in 30 sec.",
    "Survive 15s — HP -4% every second, Shield 10% of max HP on kill",
    "Defeat the Zone Boss 2 times (last hit only)",
    "Survive for 20 sec. with 50% less Max HP",
    "Clear all Zones before Wave 6 (except Zone Boss)",
    "Reach rank 1 in kills when the next Wave starts",
    "Survive 12s — Attack Speed +45%, Basic Attack: HP -3% of max HP",
    "Survive 12s — Dash Haste +45%, Dash: HP -8% of max HP",
    "Survive 12s — Ult Haste +45%, Ult: HP -17% of max HP",
    "Survive for 12 sec. — Dash/Ult Stacks +2, Dash/Ult Damage +100%, Dash/Ult recharge time +999%",
    "Survive 15s — Damage dealt +40%, Damage taken +20%",
    "On selection: Have at least 3 categories with exactly 1 Synergy each"
  ]},
  { rarity:"Legendary", items:[
    "Within 10 sec., lose a total of 40% of max HP from hits",
    "Defeat 15 enemies in 30 sec.",
    "Survive 15s — HP -6% every second, Shield 20% of max HP on kill",
    "Defeat the Zone Boss 3 times (last hit only)",
    "Survive for 20 sec. with 70% less Max HP",
    "Clear all Zones before Wave 6 (including Zone Boss)",
    "Reach rank 1 in kills at the start of the next 2 Waves in a row",
    "Survive 12s — Attack Speed +60%, Basic Attack: HP -5% of max HP",
    "Survive 12s — Dash Haste +60%, Dash: HP -12% of max HP",
    "Survive 12s — Ult Haste +60%, Ult: HP -23% of max HP",
    "Survive for 12 sec. — Dash/Ult Stacks +2, Dash/Ult Damage +200%, Dash/Ult recharge time +999%",
    "Survive 15s — Damage dealt +80%, Damage taken +40%",
    "On selection: Have at least 2 categories with 4 or more Synergies each"
  ]}
];
/* Keyword colours matching the in-game challenge card */
function challengeTextHtml(t){
  var re = /(Attack Speed|Basic Attack|Dash Haste|Ult Haste|Dash|Ult|HP -[\d.]+%|lose)/g;
  return String(t).split(re).map(function(part){
    if (!part) return "";
    var cls = null;
    if (part === "Attack Speed" || part === "Basic Attack") cls = "kw-ba";
    else if (part === "Dash Haste" || part === "Dash") cls = "kw-dash";
    else if (part === "Ult Haste" || part === "Ult") cls = "kw-ult";
    else if (part === "lose" || /^HP -/.test(part)) cls = "kw-lose";
    return cls ? '<span class="'+cls+'">'+esc(part)+'</span>' : esc(part);
  }).join("");
}
var CHALLENGE_REWARDS = {
  Rare:      { syn:2, taken:"-7%",  dealt:"+10%", silver:"Silver +200–360" },
  Epic:      { syn:3, taken:"-10%", dealt:"+15%", silver:"Silver +300–540" },
  Legendary: { syn:4, taken:"-15%", dealt:"+20%", silver:"Silver +400–720" }
};
function challengeShortName(t){
  t = String(t || "");
  if (/lose a total/.test(t)) return "HP Loss";
  if (/Defeat \d+ enemies/.test(t)) return "Enemy Kills";
  if (/Shield .* on kill/.test(t)) return "Survival Shield";
  if (/Zone Boss \d/.test(t)) return "Zone Boss Kills";
  if (/less Max HP/.test(t)) return "Reduced Max HP Survival";
  if (/Clear all Zones/.test(t)) return "Clear All Zones";
  if (/rank 1 in kills/.test(t)) return "Kill Rank";
  if (/Attack Speed/.test(t)) return "Basic Attack Trial";
  if (/Dash Haste/.test(t)) return "Dash Trial";
  if (/Ult Haste/.test(t)) return "Ult Trial";
  if (/Stacks \+2/.test(t)) return "Stack Trial";
  if (/Damage dealt/.test(t)) return "Damage Trial";
  if (/exactly 1 Synergy/.test(t)) return "Recycling Condition";
  if (/4 or more Synergies/.test(t)) return "Balance Condition";
  return "Challenge Mission";
}
/* Detail panel styled like the Standard Blessing detail panel:
   title + rarity chip, then labelled Source / Condition / Reward boxes. */
function challengeDetailHtml(t, rarity){
  var r = CHALLENGE_REWARDS[rarity] || CHALLENGE_REWARDS.Rare;
  var rows = [
    ["kw-ba", "Basic Attack Synergy +"+r.syn],
    ["kw-dash", "Dash Synergy +"+r.syn],
    ["kw-ult", "Ult Synergy +"+r.syn],
    ["kw-hp", "HP Synergy +"+r.syn],
    ["", "Damage Taken "+r.taken],
    ["", "Damage Dealt "+r.dealt],
    ["", r.silver]
  ];
  return '<div class="challenge-detail">'
    + '<div class="acc-panel-head"><span class="acc-panel-name">'+esc(challengeShortName(t))+'</span>'
    + '<span class="acc-cat challenge-chip-'+String(rarity || "rare").toLowerCase()+'">'+esc(rarity)+' Challenge</span></div>'
    + '<div class="acc-effect"><span class="acc-effect-label">Source</span>'
    + '<p>Challenge Blessing — Goddess of War Figure required. '
    + 'When the challenge appears, accept it quickly: it disappears after about 5 seconds.</p></div>'
    + '<div class="acc-effect"><span class="acc-effect-label">Condition</span>'
    + '<p>'+challengeTextHtml(t)+'</p></div>'
    + '<div class="acc-effect challenge-reward"><span class="acc-effect-label">Reward — one of</span><ul>'
    + rows.map(function(row){ return '<li'+(row[0] ? ' class="'+row[0]+'"' : '')+'>'+esc(row[1])+'</li>'; }).join("")
    + '</ul></div></div>';
}
function challengeCardHtml(t, rarity, idx){
  var id = "challenge-" + String(rarity || "rare").toLowerCase() + "-" + (idx || 0);
  return '<article class="acc-item challenge-item">'
    + '<button type="button" class="challenge-card challenge-card-'+String(rarity || "rare").toLowerCase()+'"'
    + ' id="'+id+'-head" data-acc-toggle aria-expanded="false" aria-controls="'+id+'-panel"'
    + ' aria-label="View '+escAttr(rarity)+' challenge reward: '+escAttr(t)+'">'
    + '<span class="challenge-card-panel"><span>'+challengeTextHtml(t)+'</span></span>'
    + '<span class="challenge-timer" aria-hidden="true"><span class="challenge-timer-fill"></span>'
    + '<span class="challenge-clock"></span></span>'
    + '<span class="challenge-tap-hint">Tap for reward ▾</span></button>'
    + '<div class="acc-panel challenge-panel" id="'+id+'-panel" role="region" aria-labelledby="'+id+'-head" hidden>'
    + challengeDetailHtml(t, rarity) + '</div></article>';
}
function specialChallengeRewardSection(){
  var cards = [
    { name:"Balance", desc:"For each target category: Synergy +3",
      note:"On selection: have at least 2 categories with 4 or more Synergies each." },
    { name:"Recycling", desc:"Randomly redistribute target Synergies",
      note:"On selection: have at least 3 categories with exactly 1 Synergy each." }
  ];
  return '<div class="challenge-group"><h3 class="challenge-rarity challenge-legendary">'
    + '<img src="https://res.cloudinary.com/fk0u6wco/image/upload/isekai-gate/blessings/challenge-attack.png" alt="">'
    + 'Special Challenge Reward</h3>'
    + '<div class="challenge-grid">'
    + cards.map(function(c){
        return '<div class="challenge-card challenge-card-legendary"><div class="challenge-card-panel"><div>'
          + '<div class="challenge-special-name">'+esc(c.name)+'</div>'
          + '<div>'+esc(c.desc)+'</div>'
          + '<div class="challenge-special-note">'+esc(c.note)+'</div>'
          + '</div></div>'
          + '<div class="challenge-timer" aria-hidden="true"><div class="challenge-timer-fill"></div>'
          + '<span class="challenge-clock"></span></div></div>';
      }).join("")
    + '</div></div>';
}
function challengeListSection(){
  var groups = CHALLENGE_LIST.filter(function(g){
    return state.challengeRarity === "All" || state.challengeRarity === g.rarity;
  });
  var shown = groups.reduce(function(n,g){ return n + g.items.length; }, 0);
  var total = CHALLENGE_LIST.reduce(function(n,g){ return n + g.items.length; }, 0);
  return '<div class="db-section-head"><h2>Challenge List</h2>'
    + '<span class="hint">'+shown+' of '+total+' challenge missions</span></div>'
    + '<p class="synergy-note">Challenge Blessings only appear if you have the Goddess of War Figure. '
    + 'When a challenge appears, accept it quickly — community reports say it disappears after about 5 seconds. '
    + 'Complete the mission to earn a Challenge Blessing reward — tap a mission card to see its reward list. '
    + 'Self-inflicted HP loss from these challenges cannot drop you below 20% HP.</p>'
    + groups.map(function(g){
        return '<div class="challenge-group"><h3 class="challenge-rarity challenge-'+g.rarity.toLowerCase()+'">'
          + '<img src="https://res.cloudinary.com/fk0u6wco/image/upload/isekai-gate/blessings/challenge-attack.png" alt="">'
          + esc(g.rarity)+' Challenges ('+g.items.length+')</h3>'
          + '<div class="challenge-grid">'
          + g.items.map(function(t, i){ return challengeCardHtml(t, g.rarity, i); }).join("")
          + '</div></div>';
      }).join("")
    + specialChallengeRewardSection();
}
function pageStatusList(kind){
  var isBuff = kind === "buff";
  var isOther = kind === "other";
  var isBlessing = kind === "blessing";
  var list = isBuff ? BUFFS : isOther ? OTHERS : isBlessing ? BLESSINGS : FIELD_ITEMS;
  var cats = isBuff ? BUFF_CATS : isOther ? OTHER_CATS : isBlessing ? BLESSING_CATS : FIELD_CATS;
  var title = isBuff ? "Buffs" : isOther ? "Others" : isBlessing ? "Blessings" : "Field Items";
  pageTitle = title;
  /* Challenge reward cards are not shown as blessing cards; their rewards
     live in the Challenge List dropdowns. Data stays in the store. */
  var shownList = isBlessing ? list.filter(function(b){ return b.cat !== "challenge"; }) : list;
  /* Standard/Core star variants merge into one card per effect. */
  var shownGroups = isBlessing ? groupBlessings(shownList) : null;
  var shownCount = isBlessing ? shownGroups.length : shownList.length;
  var sections = cats.filter(function(cat){
    return (!isBlessing || cat.key !== "challenge")
      && (!isBlessing || state.blessingCat === "All" || state.blessingCat === cat.key);
  }).map(function(cat){
    var inCat = list.filter(function(b){ return b.cat === cat.key; });
    var inGroups = isBlessing ? groupBlessings(inCat) : null;
    return '<div class="db-section-head"><h2>'+esc(cat.label)+'</h2><span class="hint">'+esc(cat.hint)+'</span></div>'
      + (inCat.length
        ? '<div class="acc-grid'+(isBlessing ? ' blessing-grid' : '')+'">'
          + (isBlessing
            ? inGroups.map(function(g){ return blessingAccordion(g, cats); }).join("")
            : inCat.map(function(b){ return statusAccordion(b, isBuff ? "db-buff" : isOther ? "db-other" : "db-field", kind, cats); }).join(""))
          + '</div>'
        : '<div class="empty-note"><strong>No '+(isBuff ? "buffs" : isOther ? "icons" : isBlessing ? "blessings" : "field items")+' in this category yet</strong>'
          + (isEditor() ? 'Tap + Add '+(isBuff ? "Buff" : isOther ? "Other Icon" : isBlessing ? "Blessing" : "Field Item")+' above and choose this category.' : 'Editors will fill this in later.')+'</div>');
  }).join("");
  return pageHead(title,
      shownCount + (isBuff
        ? ' buffs and status effects from the game data, grouped by where they come from: hero skills, equip items, bosses/units, Figures, and general status. Tap a card to view its source, duration, and effect.'
        : isOther
        ? ' other icons and sprites from the game files — map objects, inventory items, profile frames, emojis, stat icons, and more. Tap a card to view its name, category, and use or source.'
        : isBlessing
        ? ' Level-Up Blessings offered when your hero levels up in Gate Defense: Standard choices, Core choices at Levels 3, 6, and 10, and Challenge missions from the Goddess of War Figure. Star variants of the same effect share one card — tap a card to view its 1, 2, and 3 Star effects.'
        : ' field items that drop in the arena, grouped by kind. Tap a card to view its effect.')
      + (isEditor() ? ' Tap <b>+ Add '+(isBuff ? "Buff" : isOther ? "Other Icon" : isBlessing ? "Blessing" : "Field Item")+'</b> for a new entry, or <b>✎ Edit</b> '+(isBlessing ? 'on any Star tier inside a card dropdown' : 'on any card')+' to change its name, category, source, icon, duration, and description — Delete is inside the edit form.' : ''),
      addBtn(kind, isBuff ? "Buff" : isOther ? "Other Icon" : isBlessing ? "Blessing" : "Field Item"))
    + (isBlessing ? blessingSynergySection() : '')
    + (isBlessing
      ? '<div class="toolbar filter-toolbar">'
        + filterSelectHtml("Type", 'data-filter-select="blessingCat"', state.blessingCat,
            [{ value:"All", label:"All types ("+shownCount+")" }].concat(cats.map(function(cat){
              return cat.key === "challenge"
                ? { value:cat.key, label:"Challenge List ("+CHALLENGE_LIST.reduce(function(n,g){ return n+g.items.length; },0)+")" }
                : { value:cat.key, label:cat.label+" ("+groupBlessings(list.filter(function(b){ return b.cat === cat.key; })).length+")" };
            })))
        + filterSelectHtml("Challenge", 'data-filter-select="challengeRarity"', state.challengeRarity,
            [{ value:"All", label:"All challenges ("+CHALLENGE_LIST.reduce(function(n,g){ return n+g.items.length; },0)+")" }]
            .concat(CHALLENGE_LIST.map(function(g){
              return { value:g.rarity, label:g.rarity+" challenges ("+g.items.length+")" };
            })))
        + '<span class="filter-count" aria-live="polite">'
        + shownGroups.filter(function(g){ return state.blessingCat === "All" || g.rep.cat === state.blessingCat; }).length
        + ' of '+shownCount+' blessings</span></div>'
      : '')
    + (isBlessing && (state.blessingCat === "All" || state.blessingCat === "challenge") ? challengeListSection() : '')
    + sections;
}
function pageEmpty(title){
  pageTitle = title;
  return '<h1 class="page-title">'+esc(title)+'</h1><p class="page-sub">The '+esc(title.toLowerCase())+' list in ISEKAI GATE.</p>'
    + '<div class="empty-note"><strong>No data yet</strong>This list is still empty; editors will fill it in later.</div>';
}


/* ---------- kartu Tips di halaman Modes ---------- */
function tipEntityIconHtml(kind, ent){
  if (kind === "hero") return '<span class="mini">'+thumbHtml(ent)+'</span>';
  if (ent.icon) return '<span class="mini"><img src="'+escAttr(ent.icon)+'" alt=""></span>';
  if (kind === "rune") return '<span class="mini tip-entity-glyph">'+RUNE_GLYPH+'</span>';
  return '<span class="mini"><span class="initial" aria-hidden="true">'+esc(ent.name.charAt(0))+'</span></span>';
}
function tipEntityMeta(kind, ent){
  var meta = tipEntityKindLabel(kind);
  if (kind === "badge") { if (badgePriceLabel(ent)) meta += " · " + badgePriceLabel(ent); }
  else if (ent.rarity) meta += " · " + ent.rarity;
  return meta;
}
/* chip entitas terkait di kartu tips: ikon + nama + jenis/rarity.
   Hero membuka profil, item membuka halaman item, sisanya membuka
   halaman database-nya. */
function tipEntityChipHtml(ref){
  var ent = tipEntityByRef(ref.kind, ref.id);
  if (!ent) return '';
  var navAttr = "";
  if (ref.kind === "hero") navAttr = ' data-hero="'+escAttr(ent.id)+'"';
  else if (ref.kind === "item") navAttr = ' data-item="'+escAttr(ent.id)+'"';
  else {
    var page = { legion:"legion", boss:"bosses", figure:"figures", rune:"runes",
      badge:"badges", buff:"buffs", fieldItem:"field-items" }[ref.kind];
    if (page) navAttr = ' data-nav="'+page+'"';
  }
  return '<button type="button" class="tip-entity-chip"'+navAttr
    + ' aria-label="View '+escAttr(tipEntityMeta(ref.kind, ent))+' '+escAttr(ent.name)+'">'
    + tipEntityIconHtml(ref.kind, ent)
    + '<span class="tip-entity-text"><span class="tip-entity-name">'+esc(ent.name)+'</span>'
    + '<span class="tip-entity-meta">'+esc(tipEntityMeta(ref.kind, ent))+'</span></span></button>';
}
function tipEntitiesHtml(entities){
  var chips = normalizeTipEntities(entities).map(tipEntityChipHtml).join("");
  return chips ? '<div class="tip-entities" aria-label="Related entries">'+chips+'</div>' : '';
}
/* picker entitas untuk form tips: tab jenis, pencarian nama, grid ikon
   yang bisa dicentang banyak. form = "add" atau "edit". */
function tipPickerHtml(form, draft, pickerKind, query){
  var selected = {};
  normalizeTipEntities(draft.entities).forEach(function(ref){ selected[ref.kind + ":" + ref.id] = true; });
  var tabs = TIP_ENTITY_KINDS.map(function(k){
    return '<button type="button" class="chip'+(pickerKind === k.key ? " active" : "")+'"'
      + ' data-tip-kind="'+k.key+'" data-tip-form="'+form+'" aria-pressed="'+(pickerKind === k.key)+'">'
      + esc(k.label)+'</button>';
  }).join("");
  var q = String(query || "").trim().toLowerCase();
  var list = tipEntityList(pickerKind).filter(function(ent){
    return !q || String(ent.name).toLowerCase().indexOf(q) !== -1;
  });
  var shown = list.slice(0, 60);
  var grid = shown.map(function(ent){
    var sel = !!selected[pickerKind + ":" + ent.id];
    return '<button type="button" class="tier-comment-pick tip-pick'+(sel ? " selected" : "")+'"'
      + ' data-tip-entity-kind="'+pickerKind+'" data-tip-entity-id="'+escAttr(ent.id)+'"'
      + ' data-tip-form="'+form+'" aria-pressed="'+sel+'"'
      + ' aria-label="'+(sel ? "Remove " : "Attach ")+escAttr(ent.name)+'">'
      + tipEntityIconHtml(pickerKind, ent)
      + '<span>'+esc(ent.name)
      + (ent.rarity ? ' <small>'+esc(ent.rarity)+'</small>' : '')
      + '</span></button>';
  }).join("");
  return '<div class="tip-picker">'
    + '<div class="toolbar tip-picker-tabs" role="group" aria-label="Related entry type">'+tabs+'</div>'
    + '<input class="edit-input tip-picker-search" id="'+(form === "edit" ? "modeTipEditSearch" : "modeTipSearch")+'"'
    + ' type="search" value="'+escAttr(query || "")+'" autocomplete="off"'
    + ' placeholder="Search '+escAttr(tipEntityKindLabel(pickerKind))+' by name…"'
    + ' aria-label="Search '+escAttr(tipEntityKindLabel(pickerKind))+' by name">'
    + '<div class="tier-comment-picker tip-picker-grid" role="group" aria-label="Choose related entries">'
    + (grid || '<p class="muted" style="margin:0">No matches.</p>')
    + '</div>'
    + (list.length > shown.length
        ? '<p class="muted tip-picker-note">Showing '+shown.length+' of '+list.length+' — search by name to narrow it down.</p>'
        : '')
    + '</div>';
}
function tipSelectedHtml(form, draft){
  var refs = normalizeTipEntities(draft.entities);
  if (!refs.length) return '<p class="muted tip-selected-empty">No related entries attached yet.</p>';
  return '<div class="tip-entities tip-selected" aria-label="Attached entries">'
    + refs.map(function(ref){
        var ent = ref.kind === "custom" ? ref : tipEntityByRef(ref.kind, ref.id);
        if (!ent) return '';
        return '<span class="tip-entity-chip tip-entity-attached">'
          + tipEntityIconHtml(ref.kind, ent)
          + '<span class="tip-entity-text"><span class="tip-entity-name">'+esc(ent.name)+'</span>'
          + '<span class="tip-entity-meta">'+esc(tipEntityMeta(ref.kind, ent))+'</span></span>'
          + '<button type="button" class="tip-entity-remove" data-tip-remove-kind="'+ref.kind+'"'
          + ' data-tip-remove-id="'+escAttr(ref.id)+'" data-tip-form="'+form+'"'
          + ' aria-label="Remove '+escAttr(ent.name)+' from this tip">×</button></span>';
      }).join("")
    + '</div>';
}
function tipFormHtml(form, draft, pickerOpen, pickerKind, query, modeLabel){
  var isEdit = form === "edit";
  return '<div class="tier-comment-head"><strong>'+(isEdit ? "Edit tip" : "Add a tip")+'</strong>'
    + '<span class="tier-comment-author">Attach the hero, item, boss, or other entries this tip is about.</span></div>'
    + '<input class="edit-input" id="'+(isEdit ? "modeTipEditTitle" : "modeTipTitle")+'" type="text"'
    + ' value="'+escAttr(draft.title || "")+'" autocomplete="off"'
    + ' placeholder="Tip title (optional) — e.g. Queenata takes 1 damage per hit" aria-label="Tip title">'
    + '<textarea class="edit-textarea tier-comment-textarea" id="'+(isEdit ? "modeTipEditText" : "modeTipText")+'"'
    + ' aria-label="Tip text" placeholder="Write the tip for '+escAttr(modeLabel)
    + ' — e.g. Queenata only takes 1 damage per hit, so use Legendary Elos to turn each hit into 5 hits.">'
    + esc(draft.text || "") + '</textarea>'
    + tipSelectedHtml(form, draft)
    + '<div class="tier-comment-actions">'
    + '<button type="button" class="mini-btn" data-tip-pick data-tip-form="'+form+'"'
    + ' aria-expanded="'+pickerOpen+'">'+(pickerOpen ? "Close entry picker" : "[+] Attach hero / item / boss…")+'</button>'
    + '</div>'
    + (pickerOpen ? tipPickerHtml(form, draft, pickerKind, query) : '')
    + '<div class="tier-comment-actions">'
    + (isEdit
        ? '<button type="button" class="mini-btn" data-tip-save>Save Tip</button>'
          + '<button type="button" class="mini-btn" data-tip-cancel-edit>Cancel</button>'
        : '<button type="button" class="mini-btn" data-tip-add>+ Add Tip</button>')
    + '</div>';
}
function modeTipCardHtml(tip, modeKey, modeLabel){
  var editor = isEditor();
  if (editor && modeTipEditId === tip.id && modeTipEditDraft) {
    return '<article class="tier-comment-card tip-card editor-only"><div class="tier-comment-main">'
      + tipFormHtml("edit", modeTipEditDraft, modeTipEditPickerOpen,
          modeTipEditPickerKind, modeTipEditPickerQuery, modeLabel)
      + '</div></article>';
  }
  return '<article class="tier-comment-card tip-card"><div class="tier-comment-main">'
    + '<div class="tier-comment-head">'
    + '<strong class="tip-title">'+esc(tip.title || "Tip")+'</strong>'
    + (tip.author ? '<span class="tier-comment-author">by '+esc(tip.author)+'</span>' : '')
    + '</div>'
    + tipEntitiesHtml(tip.entities)
    + '<p class="tier-comment-text">'+esc(tip.text).replace(/\n/g, "<br>")+'</p>'
    + (editor
        ? '<div class="tier-comment-actions editor-only">'
          + '<button type="button" class="mini-btn" data-tip-edit="'+escAttr(tip.id)+'">✎ Edit</button>'
          + '<button type="button" class="mini-btn del" data-tip-delete="'+escAttr(tip.id)+'">Delete</button>'
          + '</div>'
        : '')
    + '</div></article>';
}
function modeTipsHtml(modeKey){
  var modeLabel = MODES[modeKey] || tierModeLabel(modeKey);
  var tips = modeTipsFor(modeKey);
  var cards = tips.map(function(t){ return modeTipCardHtml(t, modeKey, modeLabel); }).join("");
  return '<section class="tier-comments mode-tips" aria-label="Tips for '+escAttr(modeLabel)+'">'
    + '<h2 class="tier-comments-title">Tips — '+esc(modeLabel)+'</h2>'
    + '<p class="page-sub">Editor tips for '+esc(modeLabel)
    + '. Each tip can show the hero, item, legion, boss, figure, rune, badge, buff, or field item it is about.</p>'
    + '<div class="tier-comment-list">'
    + (cards || '<div class="empty-note"><strong>No tips yet</strong>'
        + (isEditor() ? 'Use the card below to add the first one.' : 'Editors will add tips here later.')
        + '</div>')
    + (isEditor()
        ? '<article class="tier-comment-card tip-card editor-only"><div class="tier-comment-main">'
          + tipFormHtml("add", modeTipDraft, modeTipPickerOpen,
              modeTipPickerKind, modeTipPickerQuery, modeLabel)
          + '</div></article>'
        : '')
    + '</div></section>';
}

function pageMode(key){
  var guide = GUIDES["mode:" + key];
  if (!guide) return pageEmpty(MODES[key] || "Mode");
  pageTitle = guide.title;
  return '<article class="guide-page">'
    + '<nav class="breadcrumb" aria-label="Breadcrumb"><button data-nav="introduction">Modes</button>'
    + '<span class="sep">/</span><span>'+esc(guide.title)+'</span>'
    + pageEditBtn(guide.title + " guide") + '</nav>'
    + '<h1>'+esc(guide.title)+'</h1>'
    + '<p class="guide-desc">'+esc(guide.desc || "Not filled yet")+'</p>'
    + guideSectionsHtml(guide)
    + modeTipsHtml(key)
    + '</article>';
}



function pageAramPass(){
  var guide = GUIDES["aram-pass"];
  if (!guide) return pageEmpty("Aram Pass");
  pageTitle = guide.title;
  return '<article class="guide-page">'
    + '<nav class="breadcrumb" aria-label="Breadcrumb"><button data-nav="introduction">Modes</button>'
    + '<span class="sep">/</span><span>'+esc(guide.title)+'</span>'
    + pageEditBtn(guide.title + " guide") + '</nav>'
    + '<h1>'+esc(guide.title)+'</h1>'
    + '<p class="guide-desc">'+esc(guide.desc || "")+'</p>'
    + (guide.updated ? '<p class="guide-updated">Last updated: <b>'+esc(guide.updated)+'</b></p>' : '')
    + (guide.cover ? '<img class="guide-cover" src="'+escAttr(guide.cover)+'" alt="">' : '')
    + guideSectionsHtml(guide)
    + '</article>';
}

function pageGuidePage(key){
  var guide = GUIDES["guide:" + key];
  if (!guide) return pageEmpty("Guide");
  pageTitle = guide.title;
  return '<article class="guide-page">'
    + '<nav class="breadcrumb" aria-label="Breadcrumb"><span>Guides</span>'
    + '<span class="sep">/</span><span>'+esc(guide.title)+'</span>'
    + pageEditBtn(guide.title + " guide") + '</nav>'
    + '<h1>'+esc(guide.title)+'</h1>'
    + '<p class="guide-desc">'+esc(guide.desc || "")+'</p>'
    + (guide.updated ? '<p class="guide-updated">Last updated: <b>'+esc(guide.updated)+'</b></p>' : '')
    + (guide.cover ? '<img class="guide-cover" src="'+escAttr(guide.cover)+'" alt="">' : '')
    + guideSectionsHtml(guide)
    + '</article>';
}

function pageSummon(key){
  var guide = GUIDES["summon:" + key];
  if (!guide) return pageEmpty("Summon");
  pageTitle = guide.title;
  return '<article class="guide-page">'
    + '<nav class="breadcrumb" aria-label="Breadcrumb"><span>Summon</span>'
    + '<span class="sep">/</span><span>'+esc(guide.title)+'</span>'
    + pageEditBtn(guide.title + " guide") + '</nav>'
    + '<h1>'+esc(guide.title)+'</h1>'
    + '<p class="guide-desc">'+esc(guide.desc || "")+'</p>'
    + (guide.updated ? '<p class="guide-updated">Last updated: <b>'+esc(guide.updated)+'</b></p>' : '')
    + (guide.cover ? '<img class="guide-cover" src="'+escAttr(guide.cover)+'" alt="">' : '')
    + guideSectionsHtml(guide)
    + '</article>';
}

function pageAbout(key){
  var guide = GUIDES["about:" + key];
  if (!guide) return pageEmpty("About");
  pageTitle = guide.title;
  return '<article class="guide-page">'
    + '<nav class="breadcrumb" aria-label="Breadcrumb"><span>About</span>'
    + '<span class="sep">/</span><span>'+esc(guide.title)+'</span>'
    + pageEditBtn(guide.title) + '</nav>'
    + '<h1>'+esc(guide.title)+'</h1>'
    + '<p class="guide-desc">'+esc(guide.desc || "")+'</p>'
    + (guide.updated ? '<p class="guide-updated">Last updated: <b>'+esc(guide.updated)+'</b></p>' : '')
    + (guide.cover ? '<img class="guide-cover" src="'+escAttr(guide.cover)+'" alt="">' : '')
    + guideSectionsHtml(guide, key === "updates")
    + (key === "this-wiki"
      ? '<section class="guide-sec"><h2><button type="button" class="guide-sec-toggle" aria-expanded="true" aria-controls="guide-sec-body-contact"><span>Contact Admin</span><span class="guide-sec-chevron" aria-hidden="true"></span></button></h2><div class="guide-sec-body" id="guide-sec-body-contact">'
        + '<p>For corrections, editor requests, or content removal requests from the rights holder, contact the wiki admin <b>Feline</b> on Discord (<b>itsuki0142</b>).</p>'
        + '<p><a class="btn primary" style="display:inline-flex;align-items:center;text-decoration:none" href="https://discord.com/users/290773394952290305" target="_blank" rel="noopener">Contact Admin on Discord</a></p></div></section>'
      : '')
    + '</article>';
}

/* ---------- logika mode edit inline item ---------- */
function renderKeepScroll(focusSel){
  var y = window.scrollY;
  render();
  window.scrollTo(0, y);
  if (focusSel) {
    var el = document.querySelector(focusSel);
    if (el) { try { el.focus({ preventScroll:true }); } catch (e) { el.focus(); } }
  }
}
function ensureTreeChildren(node){
  if (!node) return;
  if (!Array.isArray(node.children)) node.children = [];
  node.children = node.children.slice(0, MAX_TREE_CHILDREN);
  node.children.forEach(ensureTreeChildren);
}
function nodeByPath(path){
  if (!editDraft || !editDraft.build) return null;
  if (path === "") return editDraft.build;
  var node = editDraft.build;
  var parts = path.split(",");
  for (var i = 0; i < parts.length; i++) {
    if (!node.children || !node.children[Number(parts[i])]) return null;
    node = node.children[Number(parts[i])];
  }
  return node;
}
function startItemEdit(){
  var it = itemById(state.item);
  if (!it) return;
  editKind = "item"; editId = it.id; editIsNew = false;
  editDraft = JSON.parse(JSON.stringify(it));
  if (!Array.isArray(editDraft.stats)) editDraft.stats = [];
  if (!Array.isArray(editDraft.combineStats)) editDraft.combineStats = [];
  editDraft.affilIds = (ITEM_HEROES[it.id] || []).slice();
  ensureTreeChildren(editDraft.build);
  cropState = null;
  state.editing = true;
  state.page = "item";
  render();
  window.scrollTo(0, 0);
  showToast("Edit mode is on. Name, rarity, price, level, icon, stats, passive, build path, and recommended heroes are all editable here. Delete is in the bar below.");
}
function cancelItemEdit(silent){ cancelAnyEdit(silent); }
function normalizeDraftTree(node){
  if (!node) return null;
  node.name = String(node.name || "").trim() || "Not filled yet";
  node.level = String(node.level || "").trim();
  node.children = (node.children || []).slice(0, MAX_TREE_CHILDREN);
  node.children.forEach(normalizeDraftTree);
  return node;
}
function saveItemEditInline(){
  if (!editDraft) return;
  editDraft.name = String(editDraft.name || "").trim();
  if (!editDraft.name) {
    showToast("Please enter an item name first.");
    var nameEl = document.getElementById("editItemName");
    if (nameEl) { nameEl.focus(); nameEl.scrollIntoView({ block:"center" }); }
    return;
  }
  editDraft.level = String(editDraft.level || "").trim();
  editDraft.price = String(editDraft.price || "").trim();
  editDraft.passive = String(editDraft.passive || "").trim();
  editDraft.stats = (editDraft.stats || []).filter(function(st){
    return String(st.key || "").trim();
  }).map(function(st){
    return { key:String(st.key).trim(), value:String(st.value || "").trim(),
             bonus:String(st.bonus || "").trim(), cls:clsForStat(st.key) };
  });
  editDraft.combineStats = (editDraft.combineStats || []).map(function(c){
    var parts = typeof c.partsText === "string"
      ? c.partsText.split("+").map(function(x){ return x.trim(); }).filter(Boolean)
      : (c.parts || []);
    return { key:String(c.key || "").trim(), parts:parts };
  }).filter(function(c){ return c.key && c.parts.length; });
  editDraft.build = normalizeDraftTree(editDraft.build);
  var affilIds = (editDraft.affilIds || []).filter(function(id){ return heroById(id); });
  delete editDraft.affilIds;
  var it = itemById(editDraft.id);
  var isNew = !it;
  if (isNew) {
    it = editDraft;
    ITEMS.push(it);
  } else {
    it.name = editDraft.name;
    if (ITEM_RARITIES.indexOf(editDraft.rarity) !== -1) it.rarity = editDraft.rarity;
    it.level = editDraft.level;
    it.price = editDraft.price;
    it.star = !!editDraft.star;
    it.progress = editDraft.progress || "";
    it.icon = editDraft.icon || "";
    it.stats = editDraft.stats;
    it.passive = editDraft.passive;
    it.combineStats = editDraft.combineStats;
    it.build = editDraft.build;
    it.screenshot = editDraft.screenshot || "";
    it.screenshotCaption = editDraft.screenshotCaption || "";
  }
  ITEM_HEROES[it.id] = affilIds;
  saveItemHeroes();
  var itemId = it.id, itemName = it.name;
  finishSave(itemName, function(){ state.item = itemId; state.page = "item"; });
}

/* crop persegi di tempat: geser dengan pointer, zoom dengan slider */
function cropMetrics(){
  var box = document.getElementById("cropBox");
  if (!box || !cropState) return null;
  var Vw = box.clientWidth, Vh = box.clientHeight;
  var base = Math.max(Vw / cropState.natW, Vh / cropState.natH);
  var scale = base * cropState.zoom;
  return { V:Vw, Vw:Vw, Vh:Vh, base:base, scale:scale, dispW:cropState.natW * scale, dispH:cropState.natH * scale };
}
function layoutCrop(){
  var img = document.getElementById("cropImg");
  var m = cropMetrics();
  if (!img || !m) return;
  if (cropState.x === null) {
    cropState.x = (m.Vw - m.dispW) / 2;
    cropState.y = (m.Vh - m.dispH) / 2;
  }
  cropState.x = Math.min(0, Math.max(m.Vw - m.dispW, cropState.x));
  cropState.y = Math.min(0, Math.max(m.Vh - m.dispH, cropState.y));
  img.style.width = m.dispW + "px";
  img.style.height = m.dispH + "px";
  img.style.transform = "translate(" + cropState.x + "px," + cropState.y + "px)";
}
function bindCrop(){
  var box = document.getElementById("cropBox");
  var zoom = document.getElementById("cropZoom");
  if (!box || !cropState) return;
  layoutCrop();
  var drag = null;
  box.addEventListener("pointerdown", function(e){
    drag = { px:e.clientX, py:e.clientY, x:cropState.x, y:cropState.y };
    try { box.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  box.addEventListener("pointermove", function(e){
    if (!drag) return;
    cropState.x = drag.x + (e.clientX - drag.px);
    cropState.y = drag.y + (e.clientY - drag.py);
    layoutCrop();
  });
  function endDrag(){ drag = null; }
  box.addEventListener("pointerup", endDrag);
  box.addEventListener("pointercancel", endDrag);
  if (zoom) zoom.addEventListener("input", function(){
    var m = cropMetrics();
    if (!m) return;
    var oldZoom = cropState.zoom;
    var newZoom = Number(zoom.value) || 1;
    var cx = m.Vw / 2, cy = m.Vh / 2;
    cropState.x = cx - (cx - cropState.x) * (newZoom / oldZoom);
    cropState.y = cy - (cy - cropState.y) * (newZoom / oldZoom);
    cropState.zoom = newZoom;
    layoutCrop();
  });
}
function applyCrop(){
  var m = cropMetrics();
  if (!m || !editDraft || !cropState) return;
  var kind = cropState.kind || "icon";
  var wide = cropState.aspect === "wide";
  var srcW = m.Vw / m.scale, srcH = m.Vh / m.scale;
  var outW, outH;
  if (kind === "splash") {
    /* Splash art exception: keep the cropped region at natural size
       (capped at 2400px wide), no forced resize, no WebP. */
    var cap = Math.min(1, 2400 / srcW);
    outW = Math.max(1, Math.round(srcW * cap));
    outH = Math.max(1, Math.round(srcH * cap));
  } else if (wide) { outW = 960; outH = 600; }
  else { outW = 256; outH = 256; }
  var canvas = document.createElement("canvas");
  canvas.width = outW; canvas.height = outH;
  var ctx = canvas.getContext("2d");
  ctx.fillStyle = "#141a2a";
  ctx.fillRect(0, 0, outW, outH);
  ctx.drawImage(cropState.img,
    -cropState.x / m.scale, -cropState.y / m.scale, srcW, srcH,
    0, 0, outW, outH);
  var target = cropState.targetPath || "icon";
  var originalBytes = cropState.originalBytes || 0;
  canvasToUpload(canvas, kind, originalBytes, function(previewUrl, outBytes, isWebp){
    if (!editDraft) return;
    setPath(editDraft, target, previewUrl);
    if (target === "icon" && editDraft.build) editDraft.build.icon = previewUrl;
    if (target === "build.icon") editDraft.icon = previewUrl;
    cropState = null;
    renderKeepScroll();
    showToast(kind === "splash"
      ? "Splash art in place at original quality (" + fmtBytes(outBytes) + "). Tap Save below to save it."
      : "Converted to " + (isWebp ? "WebP" : "image") + ": " + fmtBytes(originalBytes) + " → " + fmtBytes(outBytes) + ". Tap Save below to save it.");
  });
}

/* ---------- editor menyeluruh: form inline untuk semua konten ---------- */
var editKind = null;      /* guide | hero | item | figure | badge | rune | tier */
var editId = null;
var editIsNew = false;
var editReturnPage = "introduction";
var confirmCallback = null;
var pendingUpload = null;

function cloneData(x){ return JSON.parse(JSON.stringify(x)); }
function slugify(name){
  return String(name || "content").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "content";
}
function newId(name){ return slugify(name) + "-" + Date.now().toString(36); }
function getPath(obj, path){
  if (!path) return obj;
  var parts = path.split(".");
  var cur = obj;
  for (var i = 0; i < parts.length; i++) {
    if (cur == null) return undefined;
    cur = cur[parts[i]];
  }
  return cur;
}
function setPath(obj, path, value){
  var parts = path.split(".");
  var cur = obj;
  for (var i = 0; i < parts.length - 1; i++) {
    if (cur[parts[i]] == null) cur[parts[i]] = /^\d+$/.test(parts[i + 1]) ? [] : {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

/* ----- helper form ----- */
function fField(label, inner, full){
  return '<label class="f-field'+(full ? ' full' : '')+'">'+esc(label)+inner+'</label>';
}
function fText(path, value, placeholder){
  return '<input class="edit-input" data-bind="'+path+'" value="'+escAttr(value == null ? "" : value)+'"'
    + (placeholder ? ' placeholder="'+escAttr(placeholder)+'"' : '')+'>';
}
function fArea(path, value, placeholder){
  return '<textarea class="edit-textarea" data-bind="'+path+'"'
    + (placeholder ? ' placeholder="'+escAttr(placeholder)+'"' : '')+'>'+esc(value == null ? "" : value)+'</textarea>';
}
function fSelect(path, value, options){
  return '<select class="edit-select" data-bind="'+path+'">'
    + options.map(function(o){
        var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
        return '<option value="'+escAttr(v)+'"'+(String(v) === String(value == null ? "" : value) ? ' selected' : '')+'>'+esc(l)+'</option>';
      }).join("") + '</select>';
}
/* Upload kinds drive the image rules: splash art keeps its original
   quality (admin-generated, never force-converted); every other editor
   upload is converted to WebP in the browser before it goes anywhere —
   icons/pixel art max 256x256, gallery/screenshots max 1600px wide —
   so a lazy editor cannot stuff a multi-MB PNG into the wiki. */
function uploadKindFor(path, aspect){
  if (path === "art") return "splash";
  if (aspect === "none") return "gallery";
  return "icon";
}
function fUpload(label, path, value, aspect, wide){
  var kind = uploadKindFor(path, aspect);
  var hint = kind === "splash"
    ? "Splash art keeps its original quality — no WebP conversion."
    : kind === "gallery"
      ? "Auto-converted to WebP, max 1600px wide. Max file 10 MB."
      : "Auto-converted to WebP, max 256×256. Max file 10 MB.";
  return '<div class="f-field full">'+esc(label)
    + '<div class="upload-row" style="margin-top:6px">'
    + '<span class="upload-preview'+(wide ? ' wide' : '')+'">'
    + (value ? '<img src="'+escAttr(value)+'" alt="">' : 'No image yet') + '</span>'
    + '<button type="button" class="upload-btn" data-upload-path="'+path+'" data-upload-aspect="'+(aspect || "square")+'" data-upload-kind="'+kind+'">✎ Upload'+(aspect === "none" ? '' : ' & Crop')+'</button>'
    + (value ? '<button type="button" class="clear-img-btn" data-clear-path="'+path+'">Remove image</button>' : '')
    + '</div><p class="muted" style="margin:4px 0 0;font-size:12px">'+hint+'</p></div>';
}
var MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
function fmtBytes(n){
  if (!n && n !== 0) return "?";
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return Math.round(n / 1024) + " KB";
  return (n / (1024 * 1024)).toFixed(1) + " MB";
}
/* Convert a canvas to the upload payload. Non-splash kinds become a WebP
   File (kept in window.__wikiPendingUploads for the future backend upload
   endpoint) plus a preview value for the current save flow. Splash
   art is exported at natural crop size, high quality, never WebP. */
function canvasToUpload(canvas, kind, originalBytes, cb){
  var isSplash = kind === "splash";
  var type = isSplash ? "image/jpeg" : "image/webp";
  var quality = isSplash ? 0.95 : (kind === "gallery" ? 0.8 : 0.9);
  function done(blob){
    if (!blob) { showToast("That image could not be converted; try another file."); return; }
    if (blob.size > MAX_UPLOAD_BYTES) { showToast("That converted image is over 10 MB; shrink it first."); return; }
    var reader = new FileReader();
    reader.onload = function(){
      var dataUrl = String(reader.result || "");
      var base64 = dataUrl.split(",")[1] || "";
      fetch("/api/upload", {
        method:"POST", credentials:"same-origin",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({ kind:kind, contentType:blob.type, dataBase64:base64 })
      }).then(function(r){
        return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "Upload failed"); return d; });
      }).then(function(d){
        cb(d.secure_url, blob.size, blob.type === "image/webp");
      }).catch(function(e){
        showToast("Image upload failed: " + e.message + " Log in as editor and try again.");
      });
    };
    reader.onerror = function(){ showToast("That image could not be read; try another file."); };
    reader.readAsDataURL(blob);
  }
  if (canvas.toBlob) canvas.toBlob(done, type, quality);
  else showToast("This browser cannot convert images; try a newer browser.");
}
function toggleChip(arrayPath, value, label, pressed, cls, img){
  return '<button type="button" class="toggle-chip'+(cls ? ' '+cls : '')+'" data-toggle-array="'+arrayPath+'" '
    + 'data-toggle-value="'+escAttr(value)+'" aria-pressed="'+(!!pressed)+'">'
    + (img ? '<span class="mini-dot"><img src="'+escAttr(img)+'" alt="" loading="lazy"></span>' : '')
    + esc(label) + (pressed ? ' ✓' : '') + '</button>';
}
function rowDelBtn(arrayPath, index, label){
  return '<button type="button" class="row-del" data-arr-del="'+arrayPath+'" data-arr-index="'+index+'" '
    + 'aria-label="Remove '+escAttr(label || "row")+'">×</button>';
}
function addRowBtn(arrayPath, template, label){
  return '<button type="button" class="add-row-btn" data-arr-add="'+arrayPath+'" data-arr-template="'+template+'">+ '+esc(label)+'</button>';
}
