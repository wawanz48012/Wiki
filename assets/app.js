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
HEROES.forEach(normalizeHero);
FIGURES.forEach(normalizeFigure);
BADGES.forEach(normalizeBadge);
RUNES.forEach(normalizeRune);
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
function normalizeTierRow(r){
  var seen = {};
  return { tier:String(r.tier), cls:tierClsFor(r.tier, r.cls), note:r.note || "",
    ids:(Array.isArray(r.ids) ? r.ids : []).filter(function(id){
      if (!heroById(id) || seen[id]) return false;
      seen[id] = true; return true;
    }) };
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
    return { tier:d[0], cls:d[1], note:old ? (old.note || "") : "",
      ids:old ? (old.ids || []).slice() : [] };
  });
  rows.forEach(function(r, i){ if (!used[i]) out.push(normalizeTierRow(r)); });
  /* Player pindah ke MC, dari tier mana pun dia sebelumnya */
  out.forEach(function(r){ r.ids = (r.ids || []).filter(function(id){ return id !== "player"; }); });
  if (heroById("player")) out[0].ids.unshift("player");
  var seen = {};
  out.forEach(function(r){
    r.ids = (r.ids || []).filter(function(id){
      if (!heroById(id) || seen[id]) return false;
      seen[id] = true; return true;
    });
  });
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
if (WIKI_STORE) {
  if (validList(WIKI_STORE.heroes)) HEROES = WIKI_STORE.heroes.map(normalizeHero);
  if (validList(WIKI_STORE.items)) ITEMS = WIKI_STORE.items;
  if (validList(WIKI_STORE.figures)) FIGURES = WIKI_STORE.figures.map(normalizeFigure);
  if (validList(WIKI_STORE.badges)) BADGES = WIKI_STORE.badges.map(normalizeBadge);
  if (validList(WIKI_STORE.runes)) RUNES = WIKI_STORE.runes.map(normalizeRune);
  if (Array.isArray(WIKI_STORE.tierRows)) {
    var loadedTiers = WIKI_STORE.tierRows.filter(function(r){
      return r && typeof r === "object" && typeof r.tier === "string";
    }).map(normalizeTierRow);
    TIER_ROWS = Number(WIKI_STORE.tierVersion) >= 2 ? loadedTiers : migrateTierRows(loadedTiers);
  }
  if (WIKI_STORE.guides && typeof WIKI_STORE.guides === "object") {
    Object.keys(GUIDES).forEach(function(key){
      var g = WIKI_STORE.guides[key];
      if (g && typeof g === "object" && Array.isArray(g.sections)) GUIDES[key] = g;
    });
  }
}
syncTierHeroLabels();
function persistStore(){
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      heroes:HEROES, items:ITEMS, figures:FIGURES, badges:BADGES, runes:RUNES,
      tierRows:TIER_ROWS, tierVersion:2, guides:GUIDES
    }));
    return true;
  } catch (e) { return false; }
}
function savedToast(name, saved){
  showToast(saved
    ? name + " saved in this preview's local browser."
    : name + " is shown for this session, but local storage is full so it could not be saved permanently in this preview.");
}

var view = document.getElementById("view");
/* dua versi UI: viewer (belum login, hanya baca) vs editor (login Discord preview).
   Status login preview disimpan lokal agar konsisten saat pindah halaman & reload. */
var EDITOR_PREVIEW_KEY = "isekai-gate-editor-preview-v1";
function isEditor(){ return document.body.classList.contains("logged-in"); }
function restoreEditorPreview(){
  var on = false;
  try { on = localStorage.getItem(EDITOR_PREVIEW_KEY) === "1"; } catch (e) {}
  document.body.classList.toggle("logged-in", on);
  document.body.classList.toggle("viewer", !on);
}
var state = { page:"introduction", hero:null, item:null, tab:"ba", skinTab:"hero", query:"", rarity:"All", itemRarity:"All", editing:false };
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
    + '<div class="owner-block"><span class="owner-label">Heroes with This Badge</span>'
    + ownerChipsHtml(b) + '</div>';
  return accItem(prefix, b.id, "", card, panel, "View badge effect: " + b.name, "badge");
}
function runeAccordion(r, prefix, heroCtx){
  /* card hanya ikon besar + nama; level/rarity/Equipped tampil di dalam dropdown */
  var icon = r.icon
    ? '<img src="'+escAttr(r.icon)+'" alt="">'
    : RUNE_GLYPH;
  var card = '<span class="acc-card-icon rune">'+icon+'</span>'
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
  return accItem(prefix, r.id, r.rarity ? r.rarity.toLowerCase() : "", card, panel, "View rune effect: " + r.name, "rune");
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
function guideBlockHtml(block){
  if (!block || typeof block !== "object") return '';
  if (block.t === "h3") return '<h3>'+guideText(block.text)+'</h3>';
  if (block.t === "ul") return '<ul>'+(block.items || []).map(function(it){
    return '<li>'+guideText(it)+'</li>'; }).join("")+'</ul>';
  if (block.t === "table") {
    return '<table class="guide-table"><thead><tr>'
      + (block.head || []).map(function(h){ return '<th>'+guideText(h)+'</th>'; }).join("")
      + '</tr></thead><tbody>'
      + (block.rows || []).map(function(r){
          return '<tr>'+(r || []).map(function(c){ return '<td>'+guideText(c)+'</td>'; }).join("")+'</tr>';
        }).join("")
      + '</tbody></table>';
  }
  if (block.t === "links") return '<div class="guide-links">'
    + (block.items || []).map(function(l){
        return '<button data-nav="'+escAttr(l.page)+'">'+esc(l.label)+'</button>'; }).join("") + '</div>';
  if (block.t === "callout") return '<div class="callout">'+guideText(block.text)+'</div>';
  return '<p>'+guideText(block.text)+'</p>';
}
function guideSectionsHtml(guide){
  return (guide.sections || []).map(function(sec){
    return '<section class="guide-sec"><h2>'+esc(sec.title)+'</h2>'
      + (sec.blocks || []).map(guideBlockHtml).join("") + '</section>';
  }).join("");
}
function rarityClass(r){ if (!r) return ""; r=String(r).toLowerCase(); if (r.indexOf("legend")===0) return "legendary"; if (r.indexOf("player")!==-1 || r==="mc") return "player"; return r; }
function typeClass(t){ t=String(t||"").toLowerCase(); if (t.indexOf("burst")!==-1) return "burst"; if (t.indexOf("dps")!==-1) return "dps"; if (t.indexOf("cover")!==-1) return "cover"; if (t.indexOf("sustain")!==-1) return "sustain"; return ""; }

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
    + guideSectionsHtml(guide)
    + '</article>';
}

function pageHeroes(){
  pageTitle = "Heroes";
  var q = state.query.trim().toLowerCase();
  var list = sortedHeroes(HEROES.filter(function(h){
    var rarityOk = state.rarity==="All" || h.rarity===state.rarity
      || (state.rarity==="Legendary" && h.rarity==="Legend");
    return rarityOk && h.name.toLowerCase().indexOf(q) !== -1;
  }));
  var chips = ["All","Player (MC)","Legendary","Epic","Rare"].map(function(r){
    return '<button class="chip'+(state.rarity===r?" active":"")+'" data-rarity="'+r+'">'+r+'</button>';
  }).join("");
  return pageHead("Heroes",
      'All '+HEROES.length+' heroes in ISEKAI GATE. Tap a card to view its profile.'
      + (isEditor() ? ' New hero released? Tap <b>+ Add Hero</b>, fill the full form, and its card + profile are created right away. Tap <b>✎ Edit</b> on any card to change it.' : ''),
      addBtn("hero", "Hero"))
    + '<div class="toolbar"><input class="search" id="heroSearch" type="search" placeholder="Search heroes…" value="'+esc(state.query)+'" aria-label="Search heroes">'+chips+'</div>'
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
    + statHero + skillSection + badgeSection + skinSection + runeSection + build + gallery;
}


var ITEM_RARITIES = ["Legendary", "Epic", "Rare", "Normal"];
function pageItems(){
  pageTitle = "Items";
  var chips = ["All"].concat(ITEM_RARITIES).map(function(r){
    return '<button class="chip'+(state.itemRarity===r?" active":"")+'" data-item-rarity="'+r+'">'+r+'</button>';
  }).join("");
  var sections = ITEM_RARITIES.filter(function(r){
    return state.itemRarity==="All" || state.itemRarity===r;
  }).map(function(r){
    var list = ITEMS.filter(function(it){ return (it.rarity || "Normal")===r; });
    if (!list.length) return '';
    return '<div class="db-section-head"><h2>'+r+'</h2><span class="hint">'+list.length+' items</span></div>'
      + '<div class="acc-grid">'+list.map(function(it){ return itemAccordion(it, "db-item"); }).join("")+'</div>';
  }).join("");
  return pageHead("Items",
      ITEMS.length+' items currently listed, grouped by rarity: Legendary, Epic, Rare, and Normal. Tap a card to view its stats and passive, then open the full item page for its build path.'
      + (isEditor() ? ' Tap <b>+ Add Item</b> for a new item, or <b>✎ Edit</b> on any card — inside the edit form there is also <b>Delete</b> for items removed from the game.' : ''),
      addBtn("item", "Item"))
    + '<div class="toolbar">'+chips+'</div>'
    + (sections || '<div class="empty-note"><strong>No results</strong>Try another rarity filter.</div>');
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
var STAT_TYPES = ["Basic Atk Dmg","Dash Dmg","Dash Haste","Ult Dmg","Atk Speed","CRIT Rate","CRIT Damage","HP","ATK","Move Speed","Damage Reduction","Cooldown Reduction"];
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
    return '<div class="dyn-row"><label class="f-field">Combine stat<input class="edit-input" data-combine-key="'+i+'" value="'+escAttr(c.key)+'" placeholder="e.g. Basic Atk Dmg"></label>'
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

function pageTierList(){
  pageTitle = "Tier List";
  var editor = isEditor();
  var rows = TIER_ROWS.map(function(r, ri){
    var heroes = (r.ids || []).map(heroById).filter(function(h){ return h; }).map(function(h){
      return '<button class="tier-hero '+rarityClass(h.rarity)+'" data-hero="'+h.id+'" title="'+escAttr(h.name)+'" aria-label="View profile of '+escAttr(h.name)+'"><span class="mini">'+thumbHtml(h)+'</span><span class="tier-hero-name" aria-hidden="true">'+esc(h.name)+'</span></button>';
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
        + (ri === TIER_ROWS.length - 1 ? ' disabled' : '')+' aria-label="Move '+escAttr(r.tier)+' tier down">↓</button>'
        + '</div>'
      : '';
    return '<div class="tier-row '+tierClsFor(r.tier, r.cls)+'" data-tier-row><div class="tier-label">'+esc(r.tier)+'</div>'
      + '<div class="tier-heroes">'+(heroes || '<span class="muted">No heroes in this tier yet</span>')
      + (r.note ? '<p class="muted tier-note">'+esc(r.note)+'</p>' : '')
      + '</div>' + controls + '</div>';
  }).join("");
  return pageHead("Tier List",
      'Hero rankings for Gate Defense mode. Tap a hero icon to open their profile.'
      + (editor ? ' Drag the <b>⠿ handle</b> on a tier row to shift it up or down right here, or tap <b>✎ Edit Tier List</b> to add a tier above/below, edit labels and colors, delete a tier, and move heroes between tiers.' : ''),
      pageEditBtn("Tier List"))
    + '<div class="tier-rows">'+rows+'</div>';
}

function pageBadges(){
  pageTitle = "Badges";
  var rows = BADGES.map(function(b){ return badgeAccordion(b, "db-badge"); }).join("");
  return pageHead("Badges",
      'Badge choices and their effects. Tap a card to view its effect and the heroes who have it.'
      + (isEditor() ? ' Tap <b>+ Add Badge</b> for a new badge, or <b>✎ Edit</b> on any card to change its name, icon, effect, and owners — Delete is inside the edit form.' : ''),
      addBtn("badge", "Badge"))
    + (rows ? '<div class="acc-grid">'+rows+'</div>'
      : '<div class="empty-note"><strong>No badges yet</strong>'+(isEditor() ? 'Tap + Add Badge to add the first one.' : 'Editors will fill this in later.')+'</div>');
}

function pageRunes(){
  pageTitle = "Runes";
  var rows = RUNES.map(function(r){ return runeAccordion(r, "db-rune"); }).join("");
  return pageHead("Runes",
      'Runes and their effects, with levels as shown in the screenshots. Tap a card to view its effect.'
      + (isEditor() ? ' Tap <b>+ Add Rune</b> for a new rune, or <b>✎ Edit</b> on any card to change its name, icon, rarity, level, and effect — Delete is inside the edit form.' : ''),
      addBtn("rune", "Rune"))
    + (rows ? '<div class="acc-grid">'+rows+'</div>'
      : '<div class="empty-note"><strong>No runes yet</strong>'+(isEditor() ? 'Tap + Add Rune to add the first one.' : 'Editors will fill this in later.')+'</div>');
}

function pageFigures(){
  pageTitle = "Figures";
  var sections = FIGURE_CATS.map(function(cat){
    var list = FIGURES.filter(function(f){ return f.cat === cat.key; });
    return '<div class="db-section-head"><h2>'+esc(cat.label)+'</h2><span class="hint">'+esc(cat.hint)+'</span></div>'
      + (list.length
        ? '<div class="acc-grid">'+list.map(function(f){ return figureAccordion(f, "db-figure"); }).join("")+'</div>'
        : '<div class="empty-note"><strong>No figures in this category yet</strong>'+(isEditor() ? 'Tap + Add Figure above and choose this category.' : 'Editors will fill this in later.')+'</div>');
  }).join("");
  return pageHead("Figures",
      'All Figures in ISEKAI GATE, grouped by kind: Special (Limited), Economy, Stat Up, and Boss Rush Reward. Tap a card to view its effect.'
      + (isEditor() ? ' Tap <b>+ Add Figure</b> for a new figure, or <b>✎ Edit</b> on any card to change its name, category, icon, effect, level, and rarity — Delete is inside the edit form.' : ''),
      addBtn("figure", "Figure"))
    + sections;
}

function pageEmpty(title){
  pageTitle = title;
  return '<h1 class="page-title">'+esc(title)+'</h1><p class="page-sub">The '+esc(title.toLowerCase())+' list in ISEKAI GATE.</p>'
    + '<div class="empty-note"><strong>No data yet</strong>This list is still empty; editors will fill it in later.</div>';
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
   endpoint) plus a preview value for the current local-save flow. Splash
   art is exported at natural crop size, high quality, never WebP. */
function canvasToUpload(canvas, kind, originalBytes, cb){
  var isSplash = kind === "splash";
  var type = isSplash ? "image/jpeg" : "image/webp";
  var quality = isSplash ? 0.95 : (kind === "gallery" ? 0.8 : 0.9);
  function done(blob){
    if (!blob) { showToast("That image could not be converted; try another file."); return; }
    var ext = blob.type === "image/webp" ? "webp" : (blob.type === "image/png" ? "png" : "jpg");
    var file = null;
    try { file = new File([blob], "wiki-" + kind + "." + ext, { type: blob.type }); } catch (e) {}
    if (file) {
      window.__wikiPendingUploads = window.__wikiPendingUploads || {};
      window.__wikiPendingUploads[kind + ":" + Date.now()] = file;
    }
    var reader = new FileReader();
    reader.onload = function(){
      cb(reader.result, blob.size, blob.type === "image/webp");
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
function editPanel(title, sub, body){
  return '<section class="edit-panel"><h2>'+esc(title)+'</h2>'
    + (sub ? '<p class="panel-sub">'+esc(sub)+'</p>' : '') + body + '</section>';
}
function editBarHtml(deleteLabel){
  return '<div class="edit-spacer"></div>'
    + '<div class="edit-bar" role="group" aria-label="Save or cancel editing">'
    + '<button class="cancel" data-edit-cancel>Cancel</button>'
    + (deleteLabel ? '<button class="delete" data-entity-delete>Delete</button>' : '')
    + '<button class="save" data-edit-save>Save</button></div>';
}
function cropPanelHtml(){
  if (!cropState) return '';
  return '<div class="crop-panel"><h3>Crop Image</h3>'
    + '<p>Drag the image with your finger, adjust the zoom, then tap Apply Crop.</p>'
    + '<div class="crop-box'+(cropState.aspect === "wide" ? ' wide' : '')+'" id="cropBox"><img id="cropImg" src="'+escAttr(cropState.url)+'" alt="Image to crop"></div>'
    + '<label class="crop-zoom">Zoom <input type="range" id="cropZoom" min="1" max="3" step="0.01" value="'+cropState.zoom+'" aria-label="Crop zoom"></label>'
    + '<div class="crop-actions"><button class="btn" data-crop-cancel>Cancel Crop</button>'
    + '<button class="btn primary" data-crop-apply>Apply Crop</button></div></div>';
}
function editingNote(text){
  return '<p class="editing-note"><span class="dot" aria-hidden="true"></span>'+esc(text)+'</p>';
}

/* ----- konfirmasi hapus (in-page, bukan alert) ----- */
function askConfirm(title, text, yesLabel, cb){
  document.getElementById("confirmTitle").textContent = title;
  document.getElementById("confirmText").textContent = text;
  document.getElementById("confirmYes").textContent = yesLabel || "Delete";
  confirmCallback = cb;
  document.getElementById("confirmBack").classList.add("open");
  document.getElementById("confirmCancel").focus();
}
function closeConfirm(){
  document.getElementById("confirmBack").classList.remove("open");
  confirmCallback = null;
}
document.getElementById("confirmCancel").addEventListener("click", closeConfirm);
document.getElementById("confirmBack").addEventListener("click", function(e){
  if (e.target === this) closeConfirm();
});
document.getElementById("confirmYes").addEventListener("click", function(){
  var cb = confirmCallback;
  closeConfirm();
  if (cb) cb();
});

/* ----- mulai edit / tambah ----- */
function blankHero(){
  return normalizeHero({
    id:newId("hero"), name:"", rarity:"Epic", tier:"", role:"", type:"Burst", focus:"Basic Attack",
    lede:"", art:"", pixel:"",
    statsRows:[{key:"Level",value:""},{key:"HP",value:""},{key:"ATK",value:""},{key:"Move Speed",value:""}],
    skillDetails:defaultSkillDetails(), badgeChoices:[], badgeEquipped:[],
    skinsHero:[], skinsWeapon:[], runeRec:[],
    builds:{ ba:{note:"",items:[]}, dash:{note:"",items:[]}, ult:{note:"",items:[]} },
    gallery:[], custom:true
  });
}
function blankFigure(){
  return { id:newId("figure"), name:"", cat:"economy", icon:"", desc:"", level:"", rarity:"", custom:true };
}
function blankBadge(){
  return { id:newId("badge"), name:"", icon:"", desc:"", ownerIds:[], custom:true };
}
function blankRune(){
  return { id:newId("rune"), name:"", icon:"", desc:"", level:"", rarity:"", total:"", custom:true };
}
function collectionFor(kind){
  return { hero:HEROES, item:ITEMS, figure:FIGURES, badge:BADGES, rune:RUNES }[kind] || null;
}
function entityFor(kind, id){
  var list = collectionFor(kind) || [];
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function listPageFor(kind){
  return { hero:"heroes", item:"items", figure:"figures", badge:"badges", rune:"runes" }[kind] || "introduction";
}
function beginEdit(kind, id, draft, isNew){
  editKind = kind; editId = id; editDraft = draft; editIsNew = !!isNew;
  editReturnPage = state.page;
  cropState = null;
  state.editing = true;
  render();
  window.scrollTo(0, 0);
}
function startEntityEdit(kind, id){
  if (!isEditor()) { showToast("Log in to edit this content."); return; }
  if (state.editing) { showToast("Finish editing first — tap Save or Cancel below."); return; }
  if (kind === "guide") {
    if (!GUIDES[id]) return;
    beginEdit("guide", id, cloneData(GUIDES[id]), false);
    showToast("Edit mode: change the title, description, and every section, paragraph, bullet, and table in place.");
    return;
  }
  if (kind === "tier") {
    beginEdit("tier", "tierlist", { rows:cloneData(TIER_ROWS) }, false);
    showToast("Edit mode: drag a tier row by its ⠿ handle, add a tier above or below, edit labels and colors, delete tiers, and move heroes between tiers.");
    return;
  }
  var entity = entityFor(kind, id);
  if (!entity) return;
  var draft = cloneData(entity);
  if (kind === "hero") normalizeHero(draft);
  if (kind === "badge") {
    draft.ownerIds = HEROES.filter(function(h){
      return (h.badgeChoices || []).indexOf(id) !== -1;
    }).map(function(h){ return h.id; });
  }
  if (kind === "item") {
    state.item = id;
    editReturnPage = state.page;
    startItemEdit();
    return;
  }
  beginEdit(kind, id, draft, false);
  showToast("Edit mode: change everything in place, then Save. Delete is in the bar below.");
}
function startAddEntity(kind){
  if (!isEditor()) { showToast("Log in to add content."); return; }
  if (state.editing) { showToast("Finish editing first — tap Save or Cancel below."); return; }
  if (kind === "item") {
    var item = { id:newId("item"), name:"", rarity:"Legendary", level:"", price:"", star:false,
      icon:"", stats:[], passive:"", combineStats:[], build:null, screenshot:"", custom:true };
    editReturnPage = state.page;
    state.item = item.id;
    editKind = "item"; editId = item.id; editIsNew = true;
    editDraft = cloneData(item);
    editDraft.affilIds = [];
    cropState = null;
    state.editing = true;
    state.page = "item";
    render();
    window.scrollTo(0, 0);
    showToast("New item: fill the full form, then Save — its card and item page are created right away.");
    return;
  }
  var draft = kind === "hero" ? blankHero()
    : kind === "figure" ? blankFigure()
    : kind === "badge" ? blankBadge()
    : blankRune();
  beginEdit(kind, draft.id, draft, true);
  showToast(kind === "hero"
    ? "New hero: fill the full form, then Save — its card and profile are created right away."
    : "Fill the form, then Save to add it to the wiki.");
}
function cancelAnyEdit(silent){
  var returnPage = editReturnPage;
  var wasItem = editKind === "item";
  state.editing = false;
  editDraft = null; editKind = null; editId = null; editIsNew = false;
  cropState = null;
  if (wasItem && returnPage && returnPage !== "item") state.page = returnPage;
  else if (returnPage && state.page !== returnPage && returnPage !== "profile" && returnPage !== "item") state.page = returnPage;
  render();
  if (!silent) showToast("Changes discarded; the page is back to how it was.");
}

/* ----- simpan ----- */
function finishSave(name, navigate){
  var saved = persistStore();
  state.editing = false;
  editDraft = null; editKind = null; editId = null; editIsNew = false;
  cropState = null;
  if (navigate) navigate();
  render();
  window.scrollTo(0, 0);
  savedToast(name, saved);
}
function requireName(value, label){
  if (String(value || "").trim()) return true;
  showToast("Please enter a " + label + " first.");
  var el = document.querySelector('[data-bind="name"], [data-bind="title"], #editItemName');
  if (el) { el.focus(); el.scrollIntoView({ block:"center" }); }
  return false;
}
function saveAnyEdit(){
  if (!editDraft || !editKind) return;
  if (editKind === "item") { saveItemEditInline(); return; }
  var draft = editDraft;
  if (editKind === "guide") {
    if (!requireName(draft.title, "guide title")) return;
    draft.title = draft.title.trim();
    draft.desc = String(draft.desc || "").trim();
    draft.sections = (draft.sections || []).map(function(sec){
      sec.title = String(sec.title || "").trim() || "New Section";
      sec.blocks = (sec.blocks || []).map(function(b){
        if (b.t === "ul") b.items = (b.items || []).map(function(x){ return String(x).trim(); }).filter(Boolean);
        else if (b.t === "table") {
          b.head = (b.head || []).map(function(x){ return String(x).trim(); });
          b.rows = (b.rows || []).map(function(r){ return (r || []).map(function(c){ return String(c).trim(); }); })
            .filter(function(r){ return r.some(Boolean); });
        }
        else if (b.t === "links") b.items = (b.items || []).filter(function(l){ return l.label && l.page; });
        else b.text = String(b.text || "").trim();
        return b;
      });
      return sec;
    });
    GUIDES[editId] = draft;
    var guideKey = editId;
    finishSave(draft.title, function(){
      state.page = guideKey === "introduction" ? "introduction" : guideKey;
    });
    return;
  }
  if (editKind === "tier") {
    var bad = draft.rows.some(function(r){ return !String(r.tier || "").trim(); });
    if (bad) { showToast("Every tier row needs a label, e.g. T0."); return; }
    TIER_ROWS = draft.rows.map(function(r){
      return { tier:r.tier.trim(), cls:tierClsFor(r.tier, r.cls), note:String(r.note || "").trim(),
        ids:(r.ids || []).filter(function(id){ return heroById(id); }) };
    });
    syncTierHeroLabels();
    finishSave("Tier List", function(){ state.page = "tierlist"; });
    return;
  }
  if (!requireName(draft.name, editKind + " name")) return;
  draft.name = draft.name.trim();
  if (editKind === "hero") {
    draft.statsRows = (draft.statsRows || []).filter(function(r){ return String(r.key || "").trim(); })
      .map(function(r){ return { key:r.key.trim(), value:String(r.value || "").trim() }; });
    draft.skinsHero = (draft.skinsHero || []).filter(function(s){ return String(s.name || "").trim() || s.icon; });
    draft.skinsWeapon = (draft.skinsWeapon || []).filter(function(s){ return String(s.name || "").trim() || s.icon; });
    draft.gallery = (draft.gallery || []).filter(function(g){ return g.src; });
    draft.badgeEquipped = (draft.badgeEquipped || []).filter(function(id){
      return (draft.badgeChoices || []).indexOf(id) !== -1;
    });
    draft.guideTags = [
      { label:draft.rarity, cls:rarityClass(draft.rarity) },
      ...(draft.focus ? [{ label:draft.focus, cls:draft.focus === "Basic Attack" ? "ba" : draft.focus === "Dash" ? "dash" : "ulti" }] : []),
      ...(draft.type ? [{ label:draft.type, cls:typeClass(draft.type) }] : [])
    ];
    draft.notFilled = false;
    normalizeHero(draft);
    var heroId = draft.id, heroName = draft.name;
    if (editIsNew) HEROES.push(draft);
    else {
      var hi = HEROES.findIndex(function(h){ return h.id === heroId; });
      if (hi !== -1) HEROES[hi] = draft;
    }
    finishSave(heroName, function(){ state.hero = heroId; state.page = "profile"; });
    return;
  }
  if (editKind === "badge") {
    var ownerIds = draft.ownerIds || [];
    delete draft.ownerIds;
    HEROES.forEach(function(h){
      var has = (h.badgeChoices || []).indexOf(draft.id) !== -1;
      var should = ownerIds.indexOf(h.id) !== -1;
      if (should && !has) h.badgeChoices.push(draft.id);
      if (!should && has) {
        h.badgeChoices = h.badgeChoices.filter(function(id){ return id !== draft.id; });
        h.badgeEquipped = (h.badgeEquipped || []).filter(function(id){ return id !== draft.id; });
      }
    });
  }
  var list = collectionFor(editKind);
  var kindName = editKind;
  if (editIsNew) list.push(draft);
  else {
    var idx = list.findIndex(function(x){ return x.id === draft.id; });
    if (idx !== -1) list[idx] = draft; else list.push(draft);
  }
  finishSave(draft.name, function(){ state.page = listPageFor(kindName); });
}

/* ----- hapus entitas + bersihkan referensi ----- */
function deleteEntity(kind, id){
  var entity = entityFor(kind, id);
  var name = entity ? entity.name : kind;
  askConfirm("Delete " + name + "?",
    "This removes " + name + " from the wiki in this preview. References to it (tier list, recommended lists, builds) are removed too. This cannot be undone here.",
    "Delete " + name,
    function(){
      if (kind === "hero") {
        HEROES = HEROES.filter(function(h){ return h.id !== id; });
        TIER_ROWS.forEach(function(r){ r.ids = (r.ids || []).filter(function(x){ return x !== id; }); });
        Object.keys(ITEM_HEROES).forEach(function(k){
          ITEM_HEROES[k] = (ITEM_HEROES[k] || []).filter(function(x){ return x !== id; });
        });
        saveItemHeroes();
      } else if (kind === "item") {
        ITEMS = ITEMS.filter(function(it){ return it.id !== id; });
        delete ITEM_HEROES[id]; saveItemHeroes();
        HEROES.forEach(function(h){
          ["ba","dash","ult"].forEach(function(k){
            if (h.builds && h.builds[k]) h.builds[k].items = (h.builds[k].items || []).filter(function(x){ return x !== id; });
          });
        });
      } else if (kind === "badge") {
        BADGES = BADGES.filter(function(b){ return b.id !== id; });
        HEROES.forEach(function(h){
          h.badgeChoices = (h.badgeChoices || []).filter(function(x){ return x !== id; });
          h.badgeEquipped = (h.badgeEquipped || []).filter(function(x){ return x !== id; });
        });
      } else if (kind === "rune") {
        RUNES = RUNES.filter(function(r){ return r.id !== id; });
        HEROES.forEach(function(h){ h.runeRec = (h.runeRec || []).filter(function(x){ return x !== id; }); });
      } else if (kind === "figure") {
        FIGURES = FIGURES.filter(function(f){ return f.id !== id; });
      }
      var saved = persistStore();
      state.editing = false;
      editDraft = null; editKind = null; editId = null; editIsNew = false;
      cropState = null;
      state.page = listPageFor(kind);
      render();
      window.scrollTo(0, 0);
      savedToast(name + " deleted", saved);
    });
}

/* ----- form: guide (Introduction & tiap mode) ----- */
var BLOCK_LABELS = { p:"Paragraph", h3:"Subheading", ul:"Bullet List", table:"Table", links:"Link Buttons", callout:"Callout" };
function guideBlockEdit(secIdx, block, blockIdx){
  var base = "sections." + secIdx + ".blocks." + blockIdx;
  var body = "";
  if (block.t === "ul") {
    body = '<div class="dyn-rows">' + (block.items || []).map(function(item, i){
      return '<div class="dyn-row single">' + fField("Bullet " + (i + 1), fText(base + ".items." + i, item, "Bullet text — **bold** works"))
        + rowDelBtn(base + ".items", i, "bullet") + '</div>';
    }).join("") + '</div>' + addRowBtn(base + ".items", "text", "Add Bullet");
  } else if (block.t === "table") {
    var cols = (block.head || []).length || 2;
    body = '<div class="dyn-rows">'
      + '<div class="table-edit-row" style="--cols:'+cols+'">'
      + (block.head || []).map(function(h, ci){
          return '<input class="edit-input" data-bind="'+base+'.head.'+ci+'" value="'+escAttr(h)+'" placeholder="Column header" aria-label="Column header '+(ci+1)+'">';
        }).join("")
      + '<span></span></div>'
      + (block.rows || []).map(function(row, ri){
          return '<div class="table-edit-row" style="--cols:'+cols+'">'
            + row.map(function(cell, ci){
                return '<input class="edit-input" data-bind="'+base+'.rows.'+ri+'.'+ci+'" value="'+escAttr(cell)+'" placeholder="Cell" aria-label="Table cell row '+(ri+1)+' column '+(ci+1)+'">';
              }).join("")
            + rowDelBtn(base + ".rows", ri, "table row") + '</div>';
        }).join("")
      + '</div>'
      + '<div class="add-block-row">'
      + '<button type="button" class="mini-btn" data-arr-add="'+base+'.rows" data-arr-template="tableRow">+ Add Table Row</button>'
      + '<button type="button" class="mini-btn" data-table-col-add="'+base+'">+ Add Column</button>'
      + (cols > 1 ? '<button type="button" class="mini-btn del" data-table-col-del="'+base+'">− Remove Last Column</button>' : '')
      + '</div>';
  } else if (block.t === "links") {
    var pageOptions = [["introduction","Introduction"],["heroes","Heroes"],["items","Items"],["runes","Runes"],
      ["badges","Badges"],["figures","Figures"],["tierlist","Tier List"],
      ["mode:gate-defense","Gate Defense"],["mode:pinata-party","Pinata Party"],
      ["mode:boss-rush","Boss Rush"],["mode:rift-raid","Rift Raid"]];
    body = '<div class="dyn-rows">' + (block.items || []).map(function(l, i){
      return '<div class="dyn-row">' + fField("Button label", fText(base + ".items." + i + ".label", l.label, "e.g. Browse Heroes →"))
        + fField("Opens page", fSelect(base + ".items." + i + ".page", l.page, pageOptions))
        + rowDelBtn(base + ".items", i, "link button") + '</div>';
    }).join("") + '</div>' + addRowBtn(base + ".items", "link", "Add Link Button");
  } else if (block.t === "h3") {
    body = fField("Subheading", fText(base + ".text", block.text, "Subheading text"), true);
  } else {
    body = fField(BLOCK_LABELS[block.t] || "Text",
      fArea(base + ".text", block.text, "Write here. **bold** works for emphasis."), true);
  }
  return '<div class="block-edit"><div class="block-head">'
    + '<span class="block-kind">'+esc(BLOCK_LABELS[block.t] || block.t)+'</span>'
    + '<button type="button" class="mini-btn" data-arr-move="sections.'+secIdx+'.blocks" data-arr-index="'+blockIdx+'" data-arr-dir="-1" aria-label="Move block up">↑</button>'
    + '<button type="button" class="mini-btn" data-arr-move="sections.'+secIdx+'.blocks" data-arr-index="'+blockIdx+'" data-arr-dir="1" aria-label="Move block down">↓</button>'
    + '<button type="button" class="mini-btn del" data-arr-del="sections.'+secIdx+'.blocks" data-arr-index="'+blockIdx+'">Delete Block</button>'
    + '</div>' + body + '</div>';
}
function pageGuideEdit(){
  var d = editDraft;
  pageTitle = "Edit " + d.title;
  var sections = (d.sections || []).map(function(sec, si){
    var addBlocks = ["p","h3","ul","table","callout","links"].map(function(t){
      return '<button type="button" class="mini-btn" data-guide-add-block="'+si+'" data-block-type="'+t+'">+ '+BLOCK_LABELS[t]+'</button>';
    }).join("");
    return '<div class="guide-edit-sec">'
      + '<div class="sec-head">' + fField("Section heading", fText("sections." + si + ".title", sec.title, "Section heading"))
      + '<button type="button" class="mini-btn" data-arr-move="sections" data-arr-index="'+si+'" data-arr-dir="-1" aria-label="Move section up">↑</button>'
      + '<button type="button" class="mini-btn" data-arr-move="sections" data-arr-index="'+si+'" data-arr-dir="1" aria-label="Move section down">↓</button>'
      + '<button type="button" class="mini-btn del" data-guide-del-section="'+si+'">Delete Section</button></div>'
      + (sec.blocks || []).map(function(b, bi){ return guideBlockEdit(si, b, bi); }).join("")
      + '<div class="add-block-row">' + addBlocks + '</div>'
      + '</div>';
  }).join("");
  return editingNote("Edit mode — every heading, paragraph, bullet, and table row on this guide can be changed, added, or deleted here. **bold** works in text.")
    + '<div class="edit-form">'
    + editPanel("Guide Title & Description", "",
        '<div class="f-grid">'
        + fField("Guide title", fText("title", d.title, "Guide title"), true)
        + fField("Description", fArea("desc", d.desc, "Short description under the title"), true)
        + fField("Last updated (optional)", fText("updated", d.updated || "", "e.g. December 16, 2026"))
        + '</div>')
    + editPanel("Sections", "Add a section, or add paragraphs, bullets, and tables inside a section.",
        '<div class="dyn-rows">' + sections + '</div>'
        + addRowBtn("sections", "section", "Add Section"))
    + cropPanelHtml()
    + '</div>' + editBarHtml(null);
}

/* ----- form: hero lengkap ----- */
function skinRowsEdit(path, list, label){
  var rows = (list || []).map(function(s, i){
    return '<div class="block-edit"><div class="block-head"><span class="block-kind">'+esc(label)+' '+(i+1)+'</span>'
      + '<button type="button" class="mini-btn del" data-arr-del="'+path+'" data-arr-index="'+i+'">Delete Skin</button></div>'
      + '<div class="f-grid">'
      + fField("Skin name", fText(path + "." + i + ".name", s.name, "Skin name"))
      + fField("Price (optional)", fText(path + "." + i + ".price", s.price || "", "e.g. 3000"))
      + fField("Note (optional)", fText(path + "." + i + ".note", s.note || "", "e.g. Default Skin"))
      + '<div class="f-field">Equipped<div style="margin-top:6px">'
      + toggleChip(path + "." + i + ".equippedFlag", "1", s.equipped ? "Equipped ✓" : "Mark Equipped", !!s.equipped, "equipped")
      + '</div></div>'
      + fUpload("Skin image", path + "." + i + ".icon", s.icon, "square")
      + '</div></div>';
  }).join("");
  return '<div class="dyn-rows">' + (rows || '<p class="muted" style="margin:0">No skins yet.</p>') + '</div>'
    + addRowBtn(path, "skin", "Add " + label);
}
function pageHeroEdit(){
  var d = editDraft;
  pageTitle = (editIsNew ? "Add Hero" : "Edit " + d.name);
  var statRows = (d.statsRows || []).map(function(r, i){
    return '<div class="dyn-row">' + fField("Stat name", fText("statsRows." + i + ".key", r.key, "e.g. HP"))
      + fField("Value", fText("statsRows." + i + ".value", r.value, "e.g. 1650"))
      + rowDelBtn("statsRows", i, "stat row") + '</div>';
  }).join("");
  var skillCards = (d.skillDetails || []).map(function(s, i){
    return '<div class="block-edit"><div class="block-head"><span class="block-kind">'+esc(s.kind)+'</span></div>'
      + '<div class="f-grid">'
      + fField("Skill name", fText("skillDetails." + i + ".name", s.name, "Skill name"))
      + fField("Percent / value", fText("skillDetails." + i + ".pct", s.pct, "e.g. 100%"))
      + fField("Description", fArea("skillDetails." + i + ".desc", s.desc, "Skill description"), true)
      + fField("Cooldown", fText("skillDetails." + i + ".cooldown", s.cooldown, "e.g. 0,8"))
      + fField("Stacks / Charge Time", fText("skillDetails." + i + ".stacks", s.stacks, "e.g. 2 / 7,0"))
      + '</div></div>';
  }).join("");
  var badgeChoiceChips = BADGES.map(function(b){
    return toggleChip("badgeChoices", b.id, b.name, (d.badgeChoices || []).indexOf(b.id) !== -1, "", b.icon);
  }).join("");
  var badgeEquippedChips = BADGES.filter(function(b){
    return (d.badgeChoices || []).indexOf(b.id) !== -1;
  }).map(function(b){
    return toggleChip("badgeEquipped", b.id, b.name, (d.badgeEquipped || []).indexOf(b.id) !== -1, "equipped", b.icon);
  }).join("");
  var runeChips = RUNES.map(function(r){
    return toggleChip("runeRec", r.id, r.name, (d.runeRec || []).indexOf(r.id) !== -1, "", r.icon);
  }).join("");
  var buildSections = [["ba","Basic Attack Build"],["dash","Dash Build"],["ult","Ultimate Build"]].map(function(pair){
    var key = pair[0];
    var selected = (d.builds[key].items || []).length;
    var chips = ITEMS.map(function(it){
      return toggleChip("builds." + key + ".items", it.id, it.name,
        (d.builds[key].items || []).indexOf(it.id) !== -1, "", "");
    }).join("");
    return '<div class="block-edit"><div class="block-head"><span class="block-kind">'+pair[1]+'</span></div>'
      + fField("Build note", fArea("builds." + key + ".note", d.builds[key].note, "Why this build, item order, tips…"), true)
      + '<details><summary style="cursor:pointer;font-weight:800;padding:10px 0">Choose items for this build ('+selected+' selected) — tap to open</summary>'
      + '<div class="toggle-row">' + chips + '</div></details></div>';
  }).join("");
  var galleryRows = (d.gallery || []).map(function(g, i){
    return '<div class="block-edit"><div class="block-head"><span class="block-kind">Gallery image '+(i+1)+'</span>'
      + '<button type="button" class="mini-btn del" data-arr-del="gallery" data-arr-index="'+i+'">Delete Image</button></div>'
      + '<div class="f-grid">'
      + fUpload("Image", "gallery." + i + ".src", g.src, "none", true)
      + fField("Caption", fText("gallery." + i + ".caption", g.caption || "", "Caption"), true)
      + '</div></div>';
  }).join("");
  return editingNote(editIsNew
      ? "New hero — fill everything you know, Save, and the hero card + profile appear right away. Empty parts show as Not filled yet."
      : "Edit mode — name, rarity, role, type, focus, tier, art, stats, skills, badges, skins, runes, builds, and gallery are all editable here.")
    + '<div class="edit-form">'
    + editPanel("Hero Basics", "",
        '<div class="f-grid">'
        + fField("Hero name", fText("name", d.name, "e.g. Liora"), true)
        + fField("Rarity", fSelect("rarity", d.rarity, ["Legendary","Epic","Rare","Player (MC)"]))
        + fField("Tier", fText("tier", d.tier, "e.g. MC / T0 / T0.5 / T5"))
        + fField("Role", fText("role", d.role, "e.g. Damage Dealer"))
        + fField("Type", fSelect("type", d.type, [["","Not filled yet"],"Burst","DPS","Cover","Sustain","Burst Damage"]))
        + fField("Skill focus", fSelect("focus", d.focus, [["","Not filled yet"],"Basic Attack","Dash","Ultimate"]))
        + fField("Guide intro line (optional)", fText("lede", d.lede, "Best … build, kit, badge, rune, item, and gameplay."), true)
        + fUpload("Splash art (profile background)", "art", d.art, "wide", true)
        + fUpload("Pixel art (card icon)", "pixel", d.pixel, "square")
        + '</div>')
    + editPanel("Hero Stats", "Add or remove stat rows freely — Level, HP, ATK, Move Speed, skill values, anything.",
        '<div class="dyn-rows">' + (statRows || '<p class="muted" style="margin:0">No stat rows yet.</p>') + '</div>'
        + addRowBtn("statsRows", "statRow", "Add Stat Row"))
    + editPanel("Skills", "Basic Attack, Dash, and Ultimate: name, percent, description, cooldown, and stacks.",
        '<div class="dyn-rows">' + skillCards + '</div>')
    + editPanel("Badges", "Tap badges this hero can choose, then mark which ones are equipped.",
        '<p class="panel-sub" style="margin-top:0">Badge choices</p><div class="toggle-row">'
        + (badgeChoiceChips || '<span class="muted">No badges in the wiki yet — add one from the Badges page.</span>') + '</div>'
        + '<p class="panel-sub" style="margin-top:16px">Equipped badges</p><div class="toggle-row">'
        + (badgeEquippedChips || '<span class="muted">Choose badge choices above first.</span>') + '</div>')
    + editPanel("Hero Skins", "Name, price, equipped mark, and image per skin.",
        skinRowsEdit("skinsHero", d.skinsHero, "Hero Skin"))
    + editPanel("Weapon Skins", "Name, price, equipped mark, and image per weapon skin.",
        skinRowsEdit("skinsWeapon", d.skinsWeapon, "Weapon Skin"))
    + editPanel("Recommended Runes", "Tap the runes recommended for this hero.",
        '<div class="toggle-row">' + (runeChips || '<span class="muted">No runes in the wiki yet — add one from the Runes page.</span>') + '</div>')
    + editPanel("Recommended Builds", "One build per skill focus: a note plus the items in the build.",
        '<div class="dyn-rows">' + buildSections + '</div>')
    + editPanel("Gallery", "Upload screenshots or art, add captions, or delete images.",
        '<div class="dyn-rows">' + (galleryRows || '<p class="muted" style="margin:0">No gallery images yet.</p>') + '</div>'
        + addRowBtn("gallery", "galleryItem", "Add Gallery Image"))
    + cropPanelHtml()
    + '</div>' + editBarHtml(editIsNew ? null : d.name);
}

/* ----- form: figure / badge / rune ----- */
function pageFigureEdit(){
  var d = editDraft;
  pageTitle = (editIsNew ? "Add Figure" : "Edit " + d.name);
  return editingNote(editIsNew ? "New figure — fill the form and Save to add it to the Figures page."
      : "Edit mode — name, category, icon, effect, level, and rarity are all editable here.")
    + '<div class="edit-form">'
    + editPanel("Figure", "",
        '<div class="f-grid">'
        + fField("Figure name", fText("name", d.name, "Figure name"), true)
        + fField("Category", fSelect("cat", d.cat, FIGURE_CATS.map(function(c){ return [c.key, c.label]; })))
        + fField("Level (optional)", fText("level", d.level, "e.g. Lv.5"))
        + fField("Rarity (optional)", fText("rarity", d.rarity, "e.g. Legendary"))
        + fUpload("Figure icon", "icon", d.icon, "square")
        + fField("Effect", fArea("desc", d.desc, "Figure effect description"), true)
        + '</div>')
    + cropPanelHtml()
    + '</div>' + editBarHtml(editIsNew ? null : d.name);
}
function pageBadgeEdit(){
  var d = editDraft;
  pageTitle = (editIsNew ? "Add Badge" : "Edit " + d.name);
  var ownerChips = sortedHeroes(HEROES).map(function(h){
    return toggleChip("ownerIds", h.id, h.name, (d.ownerIds || []).indexOf(h.id) !== -1, "", h.pixel || h.art);
  }).join("");
  return editingNote(editIsNew ? "New badge — fill the form and Save to add it to the Badges page."
      : "Edit mode — name, icon, effect, and which heroes own this badge are all editable here.")
    + '<div class="edit-form">'
    + editPanel("Badge", "",
        '<div class="f-grid">'
        + fField("Badge name", fText("name", d.name, "Badge name"), true)
        + fUpload("Badge icon", "icon", d.icon, "square")
        + fField("Effect", fArea("desc", d.desc, "Badge effect description"), true)
        + '</div>')
    + editPanel("Heroes with This Badge", "Tap every hero who can choose this badge. It appears in their profile Badges section.",
        '<div class="toggle-row">' + ownerChips + '</div>')
    + cropPanelHtml()
    + '</div>' + editBarHtml(editIsNew ? null : d.name);
}
function pageRuneEdit(){
  var d = editDraft;
  pageTitle = (editIsNew ? "Add Rune" : "Edit " + d.name);
  return editingNote(editIsNew ? "New rune — fill the form and Save to add it to the Runes page."
      : "Edit mode — name, icon, rarity, level, and effect are all editable here.")
    + '<div class="edit-form">'
    + editPanel("Rune", "",
        '<div class="f-grid">'
        + fField("Rune name", fText("name", d.name, "Rune name"), true)
        + fField("Rarity", fText("rarity", d.rarity, "e.g. Legendary"))
        + fField("Level", fText("level", d.level, "e.g. Lv.11"))
        + fUpload("Rune icon", "icon", d.icon, "square")
        + fField("Effect", fArea("desc", d.desc, "Rune effect description"), true)
        + fField("Total / equipped effect note (optional)", fArea("total", d.total, "e.g. Equipped effect shown: …"), true)
        + '</div>')
    + cropPanelHtml()
    + '</div>' + editBarHtml(editIsNew ? null : d.name);
}

/* ----- form: tier list ----- */
function pageTierEdit(){
  var d = editDraft;
  pageTitle = "Edit Tier List";
  var rows = (d.rows || []).map(function(r, ri){
    var cls = tierClsFor(r.tier, r.cls);
    var inTier = (r.ids || []).map(heroById).filter(function(h){ return h; });
    var heroRows = inTier.map(function(h){
      var moveOptions = d.rows.map(function(other, oi){
        return '<option value="'+oi+'"'+(oi === ri ? ' selected' : '')+'>Move to '+esc(other.tier || ("Row " + (oi + 1)))+'</option>';
      }).join("");
      return '<div class="tier-hero-edit"><span class="tname"><span class="mini">'+thumbHtml(h)+'</span>'+esc(h.name)+'</span>'
        + '<select data-tier-move="'+h.id+'" data-tier-from="'+ri+'" aria-label="Move '+escAttr(h.name)+' to another tier">'+moveOptions+'</select>'
        + '<button type="button" class="mini-btn del" data-tier-remove="'+h.id+'" data-tier-from="'+ri+'">Remove</button></div>';
    }).join("");
    var notInAny = HEROES.filter(function(h){
      return !d.rows.some(function(row){ return (row.ids || []).indexOf(h.id) !== -1; });
    });
    var addSelect = notInAny.length
      ? '<div class="tier-hero-edit"><select id="tierAddSelect'+ri+'" aria-label="Hero to add to '+escAttr(r.tier)+'">'
        + notInAny.map(function(h){ return '<option value="'+h.id+'">'+esc(h.name)+'</option>'; }).join("")
        + '</select><button type="button" class="mini-btn" data-tier-add-hero="'+ri+'">+ Add Hero to '+esc(r.tier || "this tier")+'</button></div>'
      : '<p class="muted" style="margin:0;font-size:13.5px">Every hero is already in a tier. Use “Move to” on a hero to move them here.</p>';
    return '<div class="tier-edit-row" data-tier-row>'
      + '<div class="tier-edit-head">'
      + '<button type="button" class="tier-drag-handle" data-tier-drag="edit" data-tier-index="'+ri+'"'
      + ' aria-label="Drag '+escAttr(r.tier || "this tier")+' tier to reorder" title="Drag to reorder">⠿</button>'
      + '<span class="tier-edit-chip '+cls+'">'+esc(r.tier || "Tier")+'</span>'
      + '<span class="tier-edit-pos">Row '+(ri + 1)+' of '+d.rows.length
      + '<small>Hold the ⠿ handle and drag up or down</small></span>'
      + '</div>'
      + '<div class="f-grid">'
      + fField("Tier label", fText("rows." + ri + ".tier", r.tier, "e.g. MC / T0"))
      + fField("Label color (red → blue)", fSelect("rows." + ri + ".cls", cls, TIER_COLORS))
      + fField("Tier note (optional)", fText("rows." + ri + ".note", r.note || "", "Why these heroes are here"), true)
      + '</div>'
      + '<div class="dyn-rows">' + (heroRows || '<p class="muted" style="margin:0">No heroes in this tier yet.</p>') + addSelect + '</div>'
      + '<div class="add-block-row">'
      + '<button type="button" class="mini-btn" data-arr-move="rows" data-arr-index="'+ri+'" data-arr-dir="-1"'
      + (ri === 0 ? ' disabled' : '')+' aria-label="Move '+escAttr(r.tier || "this tier")+' row up">↑ Move Row Up</button>'
      + '<button type="button" class="mini-btn" data-arr-move="rows" data-arr-index="'+ri+'" data-arr-dir="1"'
      + (ri === d.rows.length - 1 ? ' disabled' : '')+' aria-label="Move '+escAttr(r.tier || "this tier")+' row down">↓ Move Row Down</button>'
      + '<button type="button" class="mini-btn" data-tier-add-row="above" data-tier-index="'+ri+'">+ Add Tier Above</button>'
      + '<button type="button" class="mini-btn" data-tier-add-row="below" data-tier-index="'+ri+'">+ Add Tier Below</button>'
      + '<button type="button" class="mini-btn del" data-tier-del-row="'+ri+'">Delete Tier Row</button>'
      + '</div></div>';
  }).join("");
  return editingNote("Edit mode — drag a tier row by its ⠿ handle to shift it, or use Move Row Up/Down. Add a tier above or below any row, edit its label and color, delete a tier, and move heroes between tiers with “Move to”.")
    + '<div class="edit-form">'
    + editPanel("Tier Rows", "Colors run from 1 (magenta-red, hottest) to 8 (dim dark blue). A row keeps its color when you drag it.",
        '<div class="dyn-rows tier-edit-rows">' + rows + '</div>'
        + addRowBtn("rows", "tierRow", "Add Tier Row at Bottom"))
    + '</div>' + editBarHtml(null);
}

function pageEditForm(){
  if (editKind === "guide") return pageGuideEdit();
  if (editKind === "hero") return pageHeroEdit();
  if (editKind === "figure") return pageFigureEdit();
  if (editKind === "badge") return pageBadgeEdit();
  if (editKind === "rune") return pageRuneEdit();
  if (editKind === "tier") return pageTierEdit();
  return pageEmpty("Edit");
}

/* ---------- routing ---------- */
function render(){
  var html;
  if (state.editing && editKind && editKind !== "item" && editDraft) html = pageEditForm();
  else if (state.page === "introduction") html = pageIntroduction();
  else if (state.page === "heroes") html = pageHeroes();
  else if (state.page === "profile") html = pageProfile(heroById(state.hero));
  else if (state.page === "tierlist") html = pageTierList();
  else if (state.page === "items") html = pageItems();
  else if (state.page === "item") html = pageItem(itemById(state.item));
  else if (state.page === "runes") html = pageRunes();
  else if (state.page === "badges") html = pageBadges();
  else if (state.page === "figures") html = pageFigures();
  else if (state.page.indexOf("mode:") === 0) html = pageMode(state.page.slice(5));
  else html = pageIntroduction();
  view.innerHTML = html;

  document.querySelectorAll(".nav-item").forEach(function(el){
    var key = el.getAttribute("data-nav");
    if (key && key.indexOf("mode:") === 0 && GUIDES[key]) {
      var label = GUIDES[key].title;
      var svg = el.querySelector("svg");
      el.textContent = "";
      if (svg) el.appendChild(svg);
      el.appendChild(document.createTextNode(label));
    }
  });
  var navKey = state.page === "profile" ? "heroes" : (state.page === "item" ? "items" : state.page);
  document.querySelectorAll(".nav-item").forEach(function(el){
    el.classList.toggle("active", el.getAttribute("data-nav") === navKey);
  });

  if (state.editing && cropState) bindCrop();
  var search = document.getElementById("heroSearch");
  if (search) search.addEventListener("input", function(){
    state.query = search.value;
    var pos = search.selectionStart;
    render();
    var s2 = document.getElementById("heroSearch");
    s2.focus(); s2.setSelectionRange(pos, pos);
  });
}
function go(page){
  if (state.editing) { showToast("Finish editing first — tap Save or Cancel below."); return; }
  state.page = page;
  closeDrawer();
  render();
  window.scrollTo(0, 0);
}

/* ----- aksi editor menyeluruh ----- */
function templateFor(key, arrayPath){
  if (key === "text") return "";
  if (key === "statRow") return { key:"", value:"" };
  if (key === "skin") return { name:"", price:"", note:"", equipped:false, icon:"" };
  if (key === "galleryItem") return { src:"", caption:"" };
  if (key === "section") return { title:"New Section", blocks:[{ t:"p", text:"" }] };
  if (key === "link") return { label:"", page:"heroes" };
  if (key === "tierRow") {
    var lastRow = editDraft && Array.isArray(editDraft.rows) && editDraft.rows.length
      ? editDraft.rows[editDraft.rows.length - 1] : null;
    return { tier:"New Tier", cls:tierClsStep(lastRow ? tierClsFor(lastRow.tier, lastRow.cls) : "heat-7", 1), note:"", ids:[] };
  }
  if (key === "tableRow") {
    var blockPath = arrayPath.replace(/\.rows$/, "");
    var block = getPath(editDraft, blockPath);
    var cols = block && block.head ? block.head.length : 2;
    var row = [];
    for (var i = 0; i < cols; i++) row.push("");
    return row;
  }
  return {};
}
function blockTemplate(type){
  if (type === "ul") return { t:"ul", items:[""] };
  if (type === "table") return { t:"table", head:["Column 1","Column 2"], rows:[["",""]] };
  if (type === "links") return { t:"links", items:[{ label:"", page:"heroes" }] };
  return { t:type, text:"" };
}
function handleEditorClick(e){
  var el;
  if ((el = e.target.closest("[data-add-entity]"))) { startAddEntity(el.getAttribute("data-add-entity")); return true; }
  if ((el = e.target.closest("[data-edit-entity]"))) {
    startEntityEdit(el.getAttribute("data-edit-entity"), el.getAttribute("data-entity-id")); return true;
  }
  if (e.target.closest("[data-entity-delete]")) {
    if (editKind && editId && !editIsNew) deleteEntity(editKind, editId);
    return true;
  }
  if ((el = e.target.closest("[data-upload-path]"))) {
    if (!editDraft) return true;
    pendingUpload = { path:el.getAttribute("data-upload-path"), aspect:el.getAttribute("data-upload-aspect") || "square", kind:el.getAttribute("data-upload-kind") || "icon" };
    document.getElementById("genericUpload").click();
    return true;
  }
  if ((el = e.target.closest("[data-clear-path]"))) {
    if (editDraft) { setPath(editDraft, el.getAttribute("data-clear-path"), ""); renderKeepScroll(); }
    return true;
  }
  if ((el = e.target.closest("[data-toggle-array]"))) {
    if (!editDraft) return true;
    var arrayPath = el.getAttribute("data-toggle-array");
    var value = el.getAttribute("data-toggle-value");
    if (/\.equippedFlag$/.test(arrayPath)) {
      var skinPath = arrayPath.replace(/\.equippedFlag$/, "");
      var skin = getPath(editDraft, skinPath);
      if (skin) {
        skin.equipped = !skin.equipped;
        el.setAttribute("aria-pressed", String(!!skin.equipped));
        el.textContent = skin.equipped ? "Equipped ✓" : "Mark Equipped";
      }
      return true;
    }
    var arr = getPath(editDraft, arrayPath);
    if (!Array.isArray(arr)) { arr = []; setPath(editDraft, arrayPath, arr); }
    var idx = arr.indexOf(value);
    if (idx === -1) arr.push(value); else arr.splice(idx, 1);
    if (arrayPath === "badgeChoices") {
      /* daftar equipped di bawahnya ikut berubah */
      editDraft.badgeEquipped = (editDraft.badgeEquipped || []).filter(function(id){
        return arr.indexOf(id) !== -1;
      });
      renderKeepScroll();
    } else {
      var pressed = idx === -1;
      el.setAttribute("aria-pressed", String(pressed));
      var label = el.textContent.replace(/\s*✓\s*$/, "");
      el.childNodes.forEach(function(n){ if (n.nodeType === 3) n.textContent = ""; });
      el.appendChild(document.createTextNode(label + (pressed ? " ✓" : "")));
    }
    return true;
  }
  if ((el = e.target.closest("[data-arr-add]"))) {
    if (!editDraft) return true;
    var addPath = el.getAttribute("data-arr-add");
    var addArr = getPath(editDraft, addPath);
    if (!Array.isArray(addArr)) { addArr = []; setPath(editDraft, addPath, addArr); }
    addArr.push(templateFor(el.getAttribute("data-arr-template"), addPath));
    renderKeepScroll();
    return true;
  }
  if ((el = e.target.closest("[data-arr-del]"))) {
    if (!editDraft) return true;
    var delArr = getPath(editDraft, el.getAttribute("data-arr-del"));
    if (Array.isArray(delArr)) delArr.splice(Number(el.getAttribute("data-arr-index")), 1);
    renderKeepScroll();
    return true;
  }
  if ((el = e.target.closest("[data-arr-move]"))) {
    if (!editDraft) return true;
    var moveArr = getPath(editDraft, el.getAttribute("data-arr-move"));
    var mi = Number(el.getAttribute("data-arr-index"));
    var mj = mi + Number(el.getAttribute("data-arr-dir"));
    if (Array.isArray(moveArr) && mj >= 0 && mj < moveArr.length) {
      var tmp = moveArr[mi]; moveArr[mi] = moveArr[mj]; moveArr[mj] = tmp;
      renderKeepScroll();
    }
    return true;
  }
  if ((el = e.target.closest("[data-guide-add-block]"))) {
    if (!editDraft) return true;
    var sec = editDraft.sections[Number(el.getAttribute("data-guide-add-block"))];
    if (sec) { sec.blocks.push(blockTemplate(el.getAttribute("data-block-type"))); renderKeepScroll(); }
    return true;
  }
  if ((el = e.target.closest("[data-guide-del-section]"))) {
    if (!editDraft) return true;
    var secIdx = Number(el.getAttribute("data-guide-del-section"));
    var secTitle = (editDraft.sections[secIdx] || {}).title || "this section";
    askConfirm("Delete section “" + secTitle + "”?",
      "The whole section with its paragraphs, bullets, and tables is removed from this guide when you Save. You can still Cancel editing to keep it.",
      "Delete Section",
      function(){ editDraft.sections.splice(secIdx, 1); renderKeepScroll(); });
    return true;
  }
  if ((el = e.target.closest("[data-table-col-add]"))) {
    if (!editDraft) return true;
    var tbl = getPath(editDraft, el.getAttribute("data-table-col-add"));
    if (tbl) {
      tbl.head.push("New Column");
      (tbl.rows || []).forEach(function(r){ r.push(""); });
      renderKeepScroll();
    }
    return true;
  }
  if ((el = e.target.closest("[data-table-col-del]"))) {
    if (!editDraft) return true;
    var tbl2 = getPath(editDraft, el.getAttribute("data-table-col-del"));
    if (tbl2 && tbl2.head.length > 1) {
      tbl2.head.pop();
      (tbl2.rows || []).forEach(function(r){ r.pop(); });
      renderKeepScroll();
    }
    return true;
  }
  if ((el = e.target.closest("[data-tier-shift]"))) {
    if (!isEditor() || state.editing) return true;
    var shiftFrom = Number(el.getAttribute("data-tier-index"));
    var shiftTo = shiftFrom + Number(el.getAttribute("data-tier-shift"));
    if (shiftTo >= 0 && shiftTo < TIER_ROWS.length) {
      var shiftTmp = TIER_ROWS[shiftFrom];
      TIER_ROWS[shiftFrom] = TIER_ROWS[shiftTo];
      TIER_ROWS[shiftTo] = shiftTmp;
      syncTierHeroLabels();
      var shiftSaved = persistStore();
      renderKeepScroll('[data-tier-shift="'+el.getAttribute("data-tier-shift")+'"][data-tier-index="'+shiftTo+'"]');
      showToast(shiftSaved ? "Tier order saved in this preview's local browser."
        : "Tier order changed for this session, but local storage is full so it could not be saved.");
    }
    return true;
  }
  if ((el = e.target.closest("[data-tier-add-row]"))) {
    if (!editDraft || editKind !== "tier") return true;
    var addAt = Number(el.getAttribute("data-tier-index"));
    var addWhere = el.getAttribute("data-tier-add-row");
    var baseRow = editDraft.rows[addAt];
    if (!baseRow) return true;
    var insertAt = addWhere === "above" ? addAt : addAt + 1;
    editDraft.rows.splice(insertAt, 0, {
      tier:"New Tier",
      cls:tierClsStep(tierClsFor(baseRow.tier, baseRow.cls), addWhere === "above" ? -1 : 1),
      note:"", ids:[]
    });
    renderKeepScroll('[data-bind="rows.'+insertAt+'.tier"]');
    var newLabelInput = document.querySelector('[data-bind="rows.'+insertAt+'.tier"]');
    if (newLabelInput) newLabelInput.select();
    return true;
  }
  if ((el = e.target.closest("[data-tier-del-row]"))) {
    if (!editDraft) return true;
    var rowIdx = Number(el.getAttribute("data-tier-del-row"));
    var rowLabel = (editDraft.rows[rowIdx] || {}).tier || "this tier";
    askConfirm("Delete tier row “" + rowLabel + "”?",
      "The row is removed when you Save. Heroes in it are not deleted — they just leave the tier list until placed again. You can still Cancel editing to keep it.",
      "Delete Tier Row",
      function(){ editDraft.rows.splice(rowIdx, 1); renderKeepScroll(); });
    return true;
  }
  if ((el = e.target.closest("[data-tier-add-hero]"))) {
    if (!editDraft) return true;
    var targetRow = Number(el.getAttribute("data-tier-add-hero"));
    var select = document.getElementById("tierAddSelect" + targetRow);
    if (select && select.value) {
      editDraft.rows.forEach(function(r){
        r.ids = (r.ids || []).filter(function(id){ return id !== select.value; });
      });
      editDraft.rows[targetRow].ids.push(select.value);
      renderKeepScroll();
    }
    return true;
  }
  if ((el = e.target.closest("[data-tier-remove]"))) {
    if (!editDraft) return true;
    var fromRow = editDraft.rows[Number(el.getAttribute("data-tier-from"))];
    if (fromRow) {
      fromRow.ids = (fromRow.ids || []).filter(function(id){ return id !== el.getAttribute("data-tier-remove"); });
      renderKeepScroll();
    }
    return true;
  }
  if (e.target.closest("[data-item-star]")) {
    if (editDraft) { editDraft.star = !editDraft.star; renderKeepScroll(); }
    return true;
  }
  if (e.target.closest("[data-add-combine]")) {
    if (editDraft) {
      if (!Array.isArray(editDraft.combineStats)) editDraft.combineStats = [];
      editDraft.combineStats.push({ key:"", parts:[], partsText:"" });
      renderKeepScroll();
    }
    return true;
  }
  if ((el = e.target.closest("[data-del-combine]"))) {
    if (editDraft && editDraft.combineStats) {
      editDraft.combineStats.splice(Number(el.getAttribute("data-del-combine")), 1);
      renderKeepScroll();
    }
    return true;
  }
  return false;
}

/* geser baris tier dengan drag handle: bekerja dengan sentuhan di HP dan
   mouse, di halaman tier list (editor, langsung tersimpan lokal) maupun di
   form edit (masuk draft, tersimpan saat Save). Viewer tidak punya handle. */
var tierDrag = null;
function moveTierRowTo(context, from, to){
  var list = context === "edit" ? (editDraft && editDraft.rows) : TIER_ROWS;
  if (!Array.isArray(list) || from === to || to < 0 || to >= list.length) return false;
  var moved = list.splice(from, 1)[0];
  list.splice(to, 0, moved);
  if (context === "view") {
    syncTierHeroLabels();
    var saved = persistStore();
    renderKeepScroll('[data-tier-drag="view"][data-tier-index="'+to+'"]');
    showToast(saved ? "Tier order saved in this preview's local browser."
      : "Tier order changed for this session, but local storage is full so it could not be saved.");
  } else {
    renderKeepScroll('[data-tier-drag="edit"][data-tier-index="'+to+'"]');
  }
  return true;
}
function updateTierDrag(clientY){
  if (!tierDrag) return;
  var d = tierDrag;
  var minDy = d.rects[0].top - d.rects[d.index].top;
  var maxDy = d.rects[d.rects.length - 1].bottom - d.rects[d.index].bottom;
  var dy = Math.max(minDy, Math.min(maxDy, clientY - d.startY));
  d.row.style.transform = "translateY(" + dy + "px)";
  var center = d.rects[d.index].top + d.height / 2 + dy;
  var target = d.index;
  d.rows.forEach(function(rowEl, i){
    if (i === d.index) return;
    var mid = d.rects[i].top + d.rects[i].height / 2;
    if (i < d.index && center < mid) target = Math.min(target, i);
    if (i > d.index && center > mid) target = Math.max(target, i);
  });
  d.target = target;
  d.rows.forEach(function(rowEl, i){
    if (i === d.index) return;
    var shift = 0;
    if (d.index < target && i > d.index && i <= target) shift = -(d.height + d.gap);
    if (target < d.index && i >= target && i < d.index) shift = d.height + d.gap;
    rowEl.style.transform = shift ? "translateY(" + shift + "px)" : "";
  });
}
function finishTierDrag(commit){
  if (!tierDrag) return;
  var d = tierDrag;
  tierDrag = null;
  if (d.timer) clearInterval(d.timer);
  document.body.classList.remove("tier-dragging-body");
  d.container.classList.remove("tier-drag-active");
  d.rows.forEach(function(rowEl){
    rowEl.classList.remove("tier-dragging");
    rowEl.style.transform = "";
  });
  if (commit) moveTierRowTo(d.context, d.index, d.target);
}
document.addEventListener("pointerdown", function(e){
  var handle = e.target.closest && e.target.closest("[data-tier-drag]");
  if (!handle || !isEditor() || tierDrag) return;
  var context = handle.getAttribute("data-tier-drag");
  if (context === "edit" && !(state.editing && editKind === "tier")) return;
  if (context === "view" && state.editing) return;
  var row = handle.closest("[data-tier-row]");
  if (!row || !row.parentElement) return;
  var container = row.parentElement;
  var rows = Array.prototype.slice.call(container.querySelectorAll(":scope > [data-tier-row]"));
  var index = rows.indexOf(row);
  if (index < 0 || rows.length < 2) return;
  e.preventDefault();
  var rects = rows.map(function(rowEl){ return rowEl.getBoundingClientRect(); });
  var gap = parseFloat(window.getComputedStyle(container).rowGap) || 10;
  tierDrag = { context:context, index:index, target:index, row:row, rows:rows, rects:rects,
    container:container, gap:gap, height:rects[index].height,
    startY:e.clientY, lastY:e.clientY, pointerId:e.pointerId, timer:null };
  row.classList.add("tier-dragging");
  container.classList.add("tier-drag-active");
  document.body.classList.add("tier-dragging-body");
  try { handle.setPointerCapture(e.pointerId); } catch (err) {}
  /* tahan di tepi atas/bawah layar untuk scroll sambil drag di HP */
  tierDrag.timer = setInterval(function(){
    if (!tierDrag) return;
    var delta = tierDrag.lastY < 84 ? -14
      : (tierDrag.lastY > window.innerHeight - 84 ? 14 : 0);
    if (!delta) return;
    var before = window.scrollY;
    window.scrollBy(0, delta);
    tierDrag.startY -= (window.scrollY - before);
    updateTierDrag(tierDrag.lastY);
  }, 16);
});
document.addEventListener("pointermove", function(e){
  if (!tierDrag || e.pointerId !== tierDrag.pointerId) return;
  e.preventDefault();
  tierDrag.lastY = e.clientY;
  updateTierDrag(e.clientY);
}, { passive:false });
document.addEventListener("pointerup", function(e){
  if (tierDrag && e.pointerId === tierDrag.pointerId) finishTierDrag(true);
});
document.addEventListener("pointercancel", function(e){
  if (tierDrag && e.pointerId === tierDrag.pointerId) finishTierDrag(false);
});
/* keyboard: fokus handle lalu panah atas/bawah */
document.addEventListener("keydown", function(e){
  var handle = e.target.closest && e.target.closest("[data-tier-drag]");
  if (!handle || !isEditor()) return;
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
  e.preventDefault();
  var context = handle.getAttribute("data-tier-drag");
  var from = Number(handle.getAttribute("data-tier-index"));
  moveTierRowTo(context, from, from + (e.key === "ArrowUp" ? -1 : 1));
});

document.addEventListener("click", function(e){
  if (handleEditorClick(e)) return;
  if (e.target.closest("[data-page-edit]")) { openPageEdit(); return; }
  if (e.target.closest("[data-edit-save]")) { saveAnyEdit(); return; }
  if (e.target.closest("[data-edit-cancel]")) { cancelAnyEdit(false); return; }
  if (e.target.closest("[data-edit-icon]")) {
    pendingUpload = { path:"icon", aspect:"square", kind:"icon" };
    document.getElementById("genericUpload").click();
    return;
  }
  if (e.target.closest("[data-crop-apply]")) { applyCrop(); return; }
  if (e.target.closest("[data-crop-cancel]")) { cropState = null; renderKeepScroll(); return; }
  if (e.target.closest("[data-add-stat]") && editDraft) {
    editDraft.stats.push({ key:"Basic Atk Dmg", value:"", bonus:"", cls:"stat-ba" });
    renderKeepScroll('[data-stat-value="' + (editDraft.stats.length - 1) + '"]');
    return;
  }
  var delStat = e.target.closest("[data-del-stat]");
  if (delStat && editDraft) {
    editDraft.stats.splice(Number(delStat.getAttribute("data-del-stat")), 1);
    renderKeepScroll();
    return;
  }
  if (e.target.closest("[data-create-build]") && editDraft) {
    editDraft.build = { name:editDraft.name || "Item", level:editDraft.level || "+1",
      icon:cleanIconSrc(editDraft.icon), children:[] };
    renderKeepScroll('[data-node-name=""]');
    return;
  }
  var addChild = e.target.closest("[data-add-child]");
  if (addChild && editDraft) {
    var parent = nodeByPath(addChild.getAttribute("data-add-child"));
    if (parent) {
      if (!Array.isArray(parent.children)) parent.children = [];
      if (parent.children.length >= MAX_TREE_CHILDREN) {
        showToast("Maximum 4 branches per node.");
      } else {
        parent.children.push({ name:"Not filled yet", level:"+1", icon:"", children:[] });
        renderKeepScroll();
      }
    }
    return;
  }
  var delNode = e.target.closest("[data-del-node]");
  if (delNode && editDraft) {
    var delPath = delNode.getAttribute("data-del-node");
    if (delPath === "") {
      editDraft.build = null;
    } else {
      var parts = delPath.split(",");
      var idx = Number(parts.pop());
      var par = nodeByPath(parts.join(","));
      if (par && par.children) par.children.splice(idx, 1);
    }
    renderKeepScroll();
    return;
  }
  if (e.target.closest("[data-add-hero]")) { startAddEntity("hero"); return; }
  if (e.target.closest("[data-add-item]")) { startAddEntity("item"); return; }
  var addAffil = e.target.closest("[data-add-affil]");
  if (addAffil) { if (isEditor()) openPickHero(addAffil.getAttribute("data-add-affil")); return; }
  var removeAffil = e.target.closest("[data-remove-affil]");
  if (removeAffil && isEditor()) {
    var affilItemId = removeAffil.getAttribute("data-affil-item");
    var affilHeroId = removeAffil.getAttribute("data-remove-affil");
    var removedHero = heroById(affilHeroId);
    ITEM_HEROES[affilItemId] = (ITEM_HEROES[affilItemId] || []).filter(function(id){ return id !== affilHeroId; });
    saveItemHeroes();
    render();
    showToast((removedHero ? removedHero.name : "Hero") + " removed from the recommended heroes list.");
    return;
  }
  var pickHero = e.target.closest("[data-pick-hero]");
  if (pickHero && !pickHero.disabled && isEditor()) { chooseAffilHero(pickHero.getAttribute("data-pick-hero")); return; }
  /* dropdown badge/rune: ketuk card membuka, ketuk lagi menutup;
     membuka card lain menutup yang sebelumnya biar grid tetap ringkas */
  var accHead = e.target.closest("[data-acc-toggle]");
  if (accHead) {
    var accItemEl = accHead.closest(".acc-item");
    var accListEl = accHead.closest(".acc-grid");
    var wasOpen = accItemEl.classList.contains("open");
    if (accListEl) accListEl.querySelectorAll(".acc-item.open").forEach(function(item){
      item.classList.remove("open");
      var head = item.querySelector("[data-acc-toggle]");
      var panel = item.querySelector(".acc-panel");
      if (head) head.setAttribute("aria-expanded", "false");
      if (panel) panel.hidden = true;
    });
    if (!wasOpen) {
      accItemEl.classList.add("open");
      accHead.setAttribute("aria-expanded", "true");
      var openPanel = accItemEl.querySelector(".acc-panel");
      if (openPanel) {
        openPanel.hidden = false;
        /* dropdown muncul di bawah baris card; geser seperlunya biar kelihatan di HP */
        openPanel.scrollIntoView({ block:"nearest" });
      }
    }
    return;
  }
  var nav = e.target.closest("[data-nav]");
  if (nav) { go(nav.getAttribute("data-nav")); return; }
  var card = e.target.closest("[data-hero]");
  if (card) { state.hero = card.getAttribute("data-hero"); state.tab = "ba"; state.skinTab = "hero"; go("profile"); return; }
  var itemCardEl = e.target.closest("[data-item]");
  if (itemCardEl) { state.item = itemCardEl.getAttribute("data-item"); go("item"); return; }
  var itemChip = e.target.closest("[data-item-rarity]");
  if (itemChip) { state.itemRarity = itemChip.getAttribute("data-item-rarity"); render(); return; }
  var chip = e.target.closest("[data-rarity]");
  if (chip) { state.rarity = chip.getAttribute("data-rarity"); render(); return; }
  var skinTab = e.target.closest("[data-skin-tab]");
  if (skinTab) { state.skinTab = skinTab.getAttribute("data-skin-tab"); render(); return; }
  var tab = e.target.closest("[data-tab]");
  if (tab) { state.tab = tab.getAttribute("data-tab"); render(); return; }
});


/* ketikan di lembar edit langsung masuk draft, tanpa render ulang biar fokus tidak hilang */
function onEditInput(e){
  if (!state.editing || !editDraft) return;
  var t = e.target;
  if (t.id === "editIconFile" || t.id === "genericUpload") return;
  var bind = t.getAttribute && t.getAttribute("data-bind");
  if (bind) {
    setPath(editDraft, bind, t.value);
    var tierBind = editKind === "tier" && bind.match(/^rows\.(\d+)\.(tier|cls)$/);
    if (tierBind) {
      var editRowEl = document.querySelectorAll(".tier-edit-row")[Number(tierBind[1])];
      var chip = editRowEl && editRowEl.querySelector(".tier-edit-chip");
      if (chip && tierBind[2] === "cls") chip.className = "tier-edit-chip " + t.value;
      if (chip && tierBind[2] === "tier") chip.textContent = t.value || "Tier";
    }
    return;
  }
  var ck = t.getAttribute && t.getAttribute("data-combine-key");
  if (ck !== null && ck !== undefined && editDraft.combineStats && editDraft.combineStats[Number(ck)]) {
    editDraft.combineStats[Number(ck)].key = t.value; return;
  }
  var cp = t.getAttribute && t.getAttribute("data-combine-parts");
  if (cp !== null && cp !== undefined && editDraft.combineStats && editDraft.combineStats[Number(cp)]) {
    editDraft.combineStats[Number(cp)].partsText = t.value; return;
  }
  var field = t.getAttribute && t.getAttribute("data-edit-field");
  if (field) { editDraft[field] = t.value; if (field === "name") pageTitle = t.value; return; }
  var sk = t.getAttribute && t.getAttribute("data-stat-key");
  if (sk !== null && sk !== undefined && editDraft.stats[Number(sk)]) {
    editDraft.stats[Number(sk)].key = t.value;
    editDraft.stats[Number(sk)].cls = clsForStat(t.value);
    return;
  }
  var sv = t.getAttribute && t.getAttribute("data-stat-value");
  if (sv !== null && sv !== undefined && editDraft.stats[Number(sv)]) { editDraft.stats[Number(sv)].value = t.value; return; }
  var sb = t.getAttribute && t.getAttribute("data-stat-bonus");
  if (sb !== null && sb !== undefined && editDraft.stats[Number(sb)]) { editDraft.stats[Number(sb)].bonus = t.value; return; }
  var nn = t.getAttribute && t.getAttribute("data-node-name");
  if (nn !== null && nn !== undefined) { var n1 = nodeByPath(nn); if (n1) n1.name = t.value; return; }
  var nl = t.getAttribute && t.getAttribute("data-node-level");
  if (nl !== null && nl !== undefined) { var n2 = nodeByPath(nl); if (n2) n2.level = t.value; return; }
}
document.addEventListener("input", onEditInput);
document.addEventListener("change", function(e){
  var tierMove = e.target.getAttribute && e.target.getAttribute("data-tier-move");
  if (tierMove && editDraft && editKind === "tier") {
    var fromIdx = Number(e.target.getAttribute("data-tier-from"));
    var toIdx = Number(e.target.value);
    if (toIdx !== fromIdx && editDraft.rows[toIdx]) {
      editDraft.rows.forEach(function(r){
        r.ids = (r.ids || []).filter(function(id){ return id !== tierMove; });
      });
      editDraft.rows[toIdx].ids.push(tierMove);
      renderKeepScroll();
    }
    return;
  }
  if (e.target.id === "genericUpload") {
    var file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file || !pendingUpload || !editDraft) return;
    if (file.type.indexOf("image/") !== 0) { showToast("That file is not an image."); return; }
    if (file.size > MAX_UPLOAD_BYTES) {
      showToast("That image is " + fmtBytes(file.size) + " — the limit is 10 MB. Shrink it first, then upload again.");
      return;
    }
    var upload = pendingUpload;
    pendingUpload = null;
    var reader = new FileReader();
    reader.onload = function(){
      var img = new Image();
      img.onload = function(){
        if (upload.aspect === "none") {
          /* Gallery / screenshot: max 1600px wide, WebP quality 0.8. */
          var scale = Math.min(1, 1600 / img.naturalWidth);
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          canvasToUpload(canvas, upload.kind || "gallery", file.size, function(previewUrl, outBytes, isWebp){
            if (!editDraft) return;
            setPath(editDraft, upload.path, previewUrl);
            renderKeepScroll();
            showToast("Converted to " + (isWebp ? "WebP" : "image") + ": " + fmtBytes(file.size) + " → " + fmtBytes(outBytes) + ". Tap Save below to save it.");
          });
          return;
        }
        cropState = { url:reader.result, img:img, natW:img.naturalWidth, natH:img.naturalHeight,
          zoom:1, x:null, y:null, targetPath:upload.path, aspect:upload.aspect,
          kind:upload.kind || "icon", originalBytes:file.size };
        renderKeepScroll();
        var box = document.getElementById("cropBox");
        if (box) box.scrollIntoView({ block:"center" });
      };
      img.onerror = function(){ showToast("That image could not be opened; try another file."); };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    return;
  }
  onEditInput(e);
});

/* ---------- drawer ---------- */
var sidebar = document.getElementById("sidebar");
var scrim = document.getElementById("scrim");
var menuBtn = document.getElementById("menuBtn");
function closeDrawer(){
  sidebar.classList.remove("open"); scrim.classList.remove("show");
  menuBtn.setAttribute("aria-expanded", "false");
}
menuBtn.addEventListener("click", function(){
  var open = sidebar.classList.toggle("open");
  scrim.classList.toggle("show", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});
scrim.addEventListener("click", closeDrawer);

/* ---------- login + kebab + edit (UI preview) ---------- */
var toast = document.getElementById("toast");
var toastTimer = null;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 3200);
}
var backendAuth = false; /* true once /api/me answers (Vercel deployment) */
function setEditorMode(on, username){
  document.body.classList.toggle("logged-in", on);
  document.body.classList.toggle("viewer", !on);
  if (username) {
    var uname = document.querySelector(".user-chip .uname");
    var ava = document.querySelector(".user-chip .ava");
    if (uname) uname.textContent = username;
    if (ava) ava.textContent = username.charAt(0).toUpperCase();
  }
  try {
    if (on && !backendAuth) localStorage.setItem(EDITOR_PREVIEW_KEY, "1");
    else localStorage.removeItem(EDITOR_PREVIEW_KEY);
  } catch (e) {}
  kebabMenu.classList.remove("open");
  render();
}
document.getElementById("loginBtn").addEventListener("click", function(){
  document.getElementById("loginError").textContent = "";
  document.getElementById("loginBack").classList.add("open");
  document.getElementById("loginId").focus();
});
document.getElementById("loginCancel").addEventListener("click", function(){ document.getElementById("loginBack").classList.remove("open"); });
document.getElementById("loginSubmit").addEventListener("click", function(){
  var username = document.getElementById("loginId").value.trim();
  var password = document.getElementById("loginPassword").value;
  fetch("/api/auth/login", { method:"POST", credentials:"same-origin", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ username:username, password:password }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "Login failed"); return d; }); })
    .then(function(d){ backendAuth = true; document.getElementById("loginBack").classList.remove("open"); document.getElementById("loginPassword").value=""; setEditorMode(true, d.user.username); showToast("Logged in as " + d.user.username + " (" + d.user.role + ")."); })
    .catch(function(e){ document.getElementById("loginError").textContent = e.message; });
});
function checkBackendSession(){
  if (!window.fetch || location.protocol === "file:") return;
  fetch("/api/me", { credentials:"same-origin" }).then(function(r){
    if (!r.ok) throw new Error("no api");
    return r.json();
  }).then(function(d){
    backendAuth = true;
    if (d && d.user) setEditorMode(true, d.user.username);
    else if (isEditor()) setEditorMode(false);
  }).catch(function(){ /* static preview: keep local editor preview */ });
}
var kebabMenu = document.getElementById("kebabMenu");
var kebabBtn = document.getElementById("kebabBtn");
kebabBtn.addEventListener("click", function(e){
  e.stopPropagation();
  var open = kebabMenu.classList.toggle("open");
  kebabBtn.setAttribute("aria-expanded", String(open));
});
document.addEventListener("click", function(e){
  if (!e.target.closest(".kebab-wrap")) kebabMenu.classList.remove("open");
});
document.getElementById("logoutBtn").addEventListener("click", function(){
  if (state.editing) cancelAnyEdit(true);
  closeModal(); closeAddHero(); closeAddItem(); closePickHero();
  if (backendAuth && window.fetch) fetch("/api/logout", { credentials:"same-origin" }).catch(function(){});
  setEditorMode(false);
  showToast("Logged out. You are viewing the wiki as a reader.");
});

var modalBack = document.getElementById("modalBack");
var modalEditTarget = null;
/* pintu edit utama: tombol Edit besar kanan atas konten, titik tiga tetap jalan */
function openPageEdit(){
  kebabMenu.classList.remove("open");
  if (!isEditor()) { showToast("Log in to edit this page."); return; }
  if (state.editing) { showToast("Edit mode is already active on this page."); return; }
  if (state.page === "introduction") { startEntityEdit("guide", "introduction"); return; }
  if (state.page.indexOf("mode:") === 0) { startEntityEdit("guide", state.page); return; }
  if (state.page === "profile" && state.hero) { startEntityEdit("hero", state.hero); return; }
  if (state.page === "item" && state.item) { editReturnPage = "item"; startItemEdit(); return; }
  if (state.page === "tierlist") { startEntityEdit("tier", "tierlist"); return; }
  var hints = {
    heroes:"Tap + Add Hero for a new hero, or ✎ Edit on any hero card.",
    items:"Tap + Add Item for a new item, or ✎ Edit on any item card.",
    figures:"Tap + Add Figure for a new figure, or ✎ Edit on any figure card.",
    badges:"Tap + Add Badge for a new badge, or ✎ Edit on any badge card.",
    runes:"Tap + Add Rune for a new rune, or ✎ Edit on any rune card."
  };
  showToast(hints[state.page] || "Open a guide, hero, item, or tier list page — the Edit button is at the top right there.");
}
document.getElementById("editBtn").addEventListener("click", openPageEdit);
function closeModal(){ modalBack.classList.remove("open"); }
document.getElementById("cancelEdit").addEventListener("click", closeModal);
modalBack.addEventListener("click", function(e){ if (e.target === modalBack) closeModal(); });
document.addEventListener("keydown", function(e){
  if (e.key !== "Escape") return;
  closeModal(); closeAddHero(); closeAddItem(); closePickHero(); closeDrawer(); kebabMenu.classList.remove("open");
  if (document.getElementById("confirmBack").classList.contains("open")) closeConfirm();
  else if (cropState) { cropState = null; renderKeepScroll(); }
  else if (state.editing) cancelAnyEdit(false);
});
document.getElementById("saveEdit").addEventListener("click", function(){
  if (!modalEditTarget) { closeModal(); return; }
  var title = cleanText(document.getElementById("editTitle").value);
  if (!title) {
    showToast("Please enter a name/title first.");
    document.getElementById("editTitle").focus();
    return;
  }
  var body = cleanText(document.getElementById("editBody").value);
  var saved = true;
  if (modalEditTarget.kind === "hero") {
    var h = heroById(modalEditTarget.id);
    if (!h) { closeModal(); return; }
    var ed = { name:title, rarity:document.getElementById("editRarity").value, role:body };
    applyHeroEdit(h, ed);
    saved = persistStore();
  } else {
    if (GUIDES[modalEditTarget.id]) { GUIDES[modalEditTarget.id].title = title; GUIDES[modalEditTarget.id].desc = body; }
    saved = persistStore();
  }
  modalEditTarget = null;
  closeModal();
  render();
  window.scrollTo(0, 0);
  showToast(saved
    ? title + " saved in this preview's local browser."
    : title + " is shown for this session, but local storage is full so it could not be saved permanently in this preview.");
});

/* ---------- tambah hero baru ---------- */
var addHeroBack = document.getElementById("addHeroBack");
var addHeroForm = document.getElementById("addHeroForm");
var addHeroError = document.getElementById("addHeroError");
function openAddHero(){
  addHeroForm.reset();
  addHeroError.classList.remove("show");
  addHeroBack.classList.add("open");
  document.getElementById("newHeroName").focus();
}
function closeAddHero(){ addHeroBack.classList.remove("open"); }
document.getElementById("cancelAddHero").addEventListener("click", closeAddHero);
addHeroBack.addEventListener("click", function(e){ if (e.target === addHeroBack) closeAddHero(); });
addHeroForm.addEventListener("submit", function(e){
  e.preventDefault();
  var name = cleanText(document.getElementById("newHeroName").value);
  if (!name) {
    addHeroError.classList.add("show");
    document.getElementById("newHeroName").focus();
    return;
  }
  var rarity = document.getElementById("newHeroRarity").value;
  var tier = cleanText(document.getElementById("newHeroTier").value);
  var role = cleanText(document.getElementById("newHeroRole").value);
  var type = document.getElementById("newHeroType").value;
  var focus = document.getElementById("newHeroFocus").value;
  var focusCls = focus === "Basic Attack" ? "ba" : focus.toLowerCase();
  var slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "hero";
  var hero = {
    id: slug + "-" + Date.now().toString(36),
    name: name,
    rarity: rarity,
    tier: tier,
    role: role,
    type: type,
    guideTags: [
      { label: rarity, cls: rarityClass(rarity) },
      { label: focus, cls: focusCls },
      { label: type, cls: typeClass(type) }
    ],
    custom: true
  };
  HEROES.push(normalizeHero(hero));
  persistStore();
  closeAddHero();
  state.page = "heroes";
  state.rarity = "All";
  state.query = "";
  render();
  window.scrollTo(0, 0);
  showToast("Hero " + name + " added. Tap its card to open its guide profile.");
});


/* ---------- tambah item baru ---------- */
var addItemBack = document.getElementById("addItemBack");
var addItemForm = document.getElementById("addItemForm");
var addItemError = document.getElementById("addItemError");
function openAddItem(){
  addItemForm.reset();
  addItemError.classList.remove("show");
  addItemBack.classList.add("open");
  document.getElementById("newItemName").focus();
}
function closeAddItem(){ addItemBack.classList.remove("open"); }
document.getElementById("cancelAddItem").addEventListener("click", closeAddItem);
addItemBack.addEventListener("click", function(e){ if (e.target === addItemBack) closeAddItem(); });
addItemForm.addEventListener("submit", function(e){
  e.preventDefault();
  var name = cleanText(document.getElementById("newItemName").value);
  if (!name) {
    addItemError.classList.add("show");
    document.getElementById("newItemName").focus();
    return;
  }
  var stats = document.getElementById("newItemStats").value.split("\n").map(function(line){
    var idx = line.indexOf(":");
    if (idx === -1) return null;
    var key = cleanText(line.slice(0, idx)), value = cleanText(line.slice(idx + 1));
    return key ? { key: key, value: value } : null;
  }).filter(function(st){ return st; });
  var slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item";
  var item = {
    id: slug + "-" + Date.now().toString(36),
    name: name,
    rarity: document.getElementById("newItemRarity").value,
    level: cleanText(document.getElementById("newItemLevel").value),
    price: cleanText(document.getElementById("newItemPrice").value),
    stats: stats,
    passive: cleanText(document.getElementById("newItemPassive").value),
    custom: true
  };
  ITEMS.push(item);
  persistStore();
  closeAddItem();
  state.page = "items";
  state.itemRarity = item.rarity;
  render();
  window.scrollTo(0, 0);
  showToast("Item " + name + " added. Tap its card to open its item page.");
});

/* ---------- pilih hero yang cocok memakai item (tanpa upload, dari daftar hero wiki) ---------- */
var pickHeroBack = document.getElementById("pickHeroBack");
var pickHeroGrid = document.getElementById("pickHeroGrid");
var pickItemId = null;
function renderPickHeroGrid(){
  var chosen = ITEM_HEROES[pickItemId] || [];
  pickHeroGrid.innerHTML = HEROES.map(function(h){
    var selected = chosen.indexOf(h.id) !== -1;
    return '<button class="pick-hero '+(rarityClass(h.rarity) || 'unknown')+(selected ? ' selected' : '')+'" data-pick-hero="'+h.id+'"'
      + (selected ? ' disabled aria-label="'+esc(h.name)+' already selected"' : ' aria-label="Choose '+esc(h.name)+'"') + '>'
      + '<span class="affil-thumb">'+thumbHtml(h)+'</span>'
      + (selected ? '<span class="pick-check" aria-hidden="true">✓</span>' : '')
      + '<span class="pick-meta"><span class="pick-name">'+esc(h.name)+'</span>'
      + '<span class="pick-rarity '+rarityClass(h.rarity)+'">'+esc(h.rarity || 'Not filled yet')+(selected ? ' · Already selected' : '')+'</span></span></button>';
  }).join("");
}
function openPickHero(itemId){
  pickItemId = itemId;
  var it = itemById(itemId);
  document.getElementById("pickHeroSub").textContent =
    "Tap the profile icon of the hero that fits " + (it ? it.name : "this item") + " best. You can choose more than one.";
  renderPickHeroGrid();
  pickHeroBack.classList.add("open");
  var first = pickHeroGrid.querySelector(".pick-hero:not(:disabled)");
  if (first) first.focus();
}
function closePickHero(){ pickHeroBack.classList.remove("open"); pickItemId = null; }
function chooseAffilHero(heroId){
  if (!pickItemId) return;
  var h = heroById(heroId);
  if (!h) return;
  if (!ITEM_HEROES[pickItemId]) ITEM_HEROES[pickItemId] = [];
  if (ITEM_HEROES[pickItemId].indexOf(heroId) === -1) ITEM_HEROES[pickItemId].push(heroId);
  saveItemHeroes();
  renderPickHeroGrid();
  render();
  showToast(h.name + " added to the recommended heroes. Tap Done when you are finished.");
}
document.getElementById("donePickHero").addEventListener("click", closePickHero);
pickHeroBack.addEventListener("click", function(e){ if (e.target === pickHeroBack) closePickHero(); });

restoreEditorPreview();
render();
checkBackendSession();
