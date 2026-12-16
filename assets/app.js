const D = window.WIKI_DATA;
const app = document.getElementById("app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const NAV = [
  { group: null, items: [["#/","🏠","Home"]] },
  { group: "Database", items: [
    ["#/heroes","👥","Heroes"], ["#/items","🎒","Items"],
    ["#/runes","🔮","Runes"], ["#/badges","🏅","Badges"]
  ]},
  { group: "Tier Lists", items: [["#/tier","📊","Tier List"]] },
  { group: "Modes", items: D.modes.map(m => ["#/mode/"+m.slug,"⚔️",m.name]) }
];

function renderNav(){
  const here = location.hash || "#/";
  document.getElementById("nav").innerHTML = NAV.map(g =>
    (g.group ? `<div class="nav-group">${esc(g.group)}</div>` : "") +
    g.items.map(([href,icon,label]) =>
      `<a class="nav-link ${here===href?"active":""}" href="${href}"><span>${icon}</span>${esc(label)}</a>`).join("")
  ).join("");
}

const avatar = e => `<div class="avatar">${e.image_url
  ? `<img src="${esc(e.image_url)}" alt="${esc(e.name)}" loading="lazy">`
  : esc((e.name||"?")[0])}</div>`;

const card = (href,e,sub) => `<a class="card" href="${href}">${avatar(e)}
  <strong>${esc(e.name)}</strong><br><span class="muted">${esc(sub||"")}</span></a>`;

function home(){
  return `<section class="hero-banner"><h1>ISEKAI GATE Wiki</h1>
    <p class="muted">Fan wiki non-profit. Hero, item, rune, badge, tier list, dan mode.</p></section>
    <h2>Heroes</h2><div class="grid">
    ${D.heroes.map(h => card("#/hero/"+h.slug,h,h.rarity+" · "+h.tier)).join("")}</div>`;
}

function listPage(title, items, hrefFn, subFn){
  return `<h1>${esc(title)}</h1>` + (items.length
    ? `<div class="grid">${items.map(e => card(hrefFn(e),e,subFn(e))).join("")}</div>`
    : `<div class="panel muted">Belum ada data. Nanti diisi lewat Google Sheet / tombol Edit.</div>`);
}

function heroPage(slug){
  const h = D.heroes.find(x => x.slug === slug);
  if(!h) return `<h1>Tidak ketemu</h1><p class="muted">Hero ini belum ada di data.</p>`;
  const tab = (new URLSearchParams(location.hash.split("?")[1]||"")).get("tab") || "ba";
  const tabs = [["ba","Basic Attack"],["dash","Dash"],["ult","Ultimate"]];
  const skill = {ba:h.basic_attack, dash:h.dash, ult:h.ultimate}[tab];
  return `<div style="display:flex;gap:18px;align-items:center">${avatar(h)}
    <div><h1 style="margin:0">${esc(h.name)}</h1>
    <span class="tag">${esc(h.rarity)}</span><span class="tag">${esc(h.tier)}</span></div></div>
    <div class="panel"><p>${esc(h.description)}</p>
    <p><strong>Basic Attack:</strong> ${esc(h.basic_attack)}</p>
    <p><strong>Dash:</strong> ${esc(h.dash)}</p>
    <p><strong>Ultimate:</strong> ${esc(h.ultimate)}</p></div>
    <div class="tabs">${tabs.map(([k,label]) =>
      `<a class="tab ${tab===k?"active":""}" href="#/hero/${h.slug}?tab=${k}">${label}</a>`).join("")}</div>
    <div class="panel"><h3>Build rekomendasi</h3><p>${esc(h.builds[tab])}</p>
    <h3>Skill</h3><p>${esc(skill)}</p>
    <h3>Badge</h3><p class="muted">${h.badges.length ? h.badges.map(esc).join(", ") : "Belum diisi."}</p></div>
    ${h.skins.length ? `<h2>Skin</h2><div class="grid">${h.skins.map(s =>
      `<div class="card"><img src="${esc(s)}" alt="Skin ${esc(h.name)}" style="width:100%;border-radius:10px"></div>`).join("")}</div>` : ""}`;
}

function tierPage(){
  const bySlug = Object.fromEntries(D.heroes.map(h => [h.slug,h]));
  return `<h1>Tier List</h1>` + D.tier_lists.map(t =>
    `<h2>${esc(t.name)}</h2>` + t.rows.map(r =>
      `<div class="tier-row"><div class="tier-label">${esc(r.tier)}</div>
       <div class="tier-heroes">${r.heroes.map(s =>
         `<a href="#/hero/${s}">${esc(bySlug[s]?.name || s)}</a>`).join("")}</div></div>`).join("")
  ).join("");
}

function modePage(slug){
  const m = D.modes.find(x => x.slug === slug);
  return m ? `<h1>${esc(m.name)}</h1><div class="panel"><p>${esc(m.description)}</p></div>`
           : `<h1>Tidak ketemu</h1>`;
}

function route(){
  renderNav();
  const path = (location.hash || "#/").slice(2).split("?")[0];
  const [head, arg] = path.split("/");
  app.innerHTML =
    head === "" ? home() :
    head === "heroes" ? listPage("Heroes", D.heroes, h=>"#/hero/"+h.slug, h=>h.rarity+" · "+h.tier) :
    head === "hero" ? heroPage(arg) :
    head === "items" ? listPage("Items", D.items, e=>"#/items", e=>e.rarity||"") :
    head === "runes" ? listPage("Runes", D.runes, e=>"#/runes", e=>"") :
    head === "badges" ? listPage("Badges", D.badges, e=>"#/badges", e=>"") :
    head === "tier" ? tierPage() :
    head === "mode" ? modePage(arg) :
    `<h1>Tidak ketemu</h1>`;
  closeSidebar();
}
addEventListener("hashchange", route);

// Sidebar drawer (mobile)
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const menuBtn = document.getElementById("menuBtn");
function closeSidebar(){ sidebar.classList.remove("open"); backdrop.hidden = true; menuBtn.setAttribute("aria-expanded","false"); }
menuBtn.onclick = () => { const open = sidebar.classList.toggle("open");
  backdrop.hidden = !open; menuBtn.setAttribute("aria-expanded", String(open)); };
backdrop.onclick = closeSidebar;
addEventListener("keydown", e => { if(e.key === "Escape") closeSidebar(); });

// Login Discord + ikon edit titik tiga
let me = null;
async function loadMe(){
  try { me = await (await fetch("/api/me")).json(); } catch { me = { user: null }; }
  const loggedIn = Boolean(me?.user);
  document.getElementById("loginBtn").hidden = loggedIn;
  document.getElementById("logoutBtn").hidden = !loggedIn;
  document.getElementById("editWrap").hidden = !loggedIn; // tanpa login Discord, tidak ada ikon edit
  const chip = document.getElementById("userChip");
  chip.hidden = !loggedIn;
  chip.textContent = loggedIn ? me.user.username : "";
}
document.getElementById("logoutBtn").onclick = async () => {
  await fetch("/api/logout", { method: "POST" }); location.reload();
};

const editMenu = document.getElementById("editMenu");
const editMenuBtn = document.getElementById("editMenuBtn");
editMenuBtn.onclick = () => {
  const show = editMenu.hidden;
  editMenu.hidden = !show;
  editMenuBtn.setAttribute("aria-expanded", String(show));
};
document.addEventListener("click", e => {
  if(!e.target.closest(".edit-wrap")) editMenu.hidden = true;
});

const dialog = document.getElementById("editDialog");
document.getElementById("editBtn").onclick = () => {
  editMenu.hidden = true;
  document.getElementById("editTarget").textContent = "Halaman: " + (location.hash || "#/");
  document.getElementById("editStatus").textContent = "";
  dialog.showModal();
};
document.getElementById("editCancel").onclick = () => dialog.close();
document.getElementById("editForm").addEventListener("submit", async e => {
  e.preventDefault();
  const status = document.getElementById("editStatus");
  status.textContent = "Menyimpan...";
  const body = Object.fromEntries(new FormData(e.target));
  body.page = location.hash || "#/";
  try {
    const r = await fetch("/api/edit", { method: "POST",
      headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({}));
    status.textContent = r.ok ? "Tersimpan. Makasih sudah edit."
      : "Gagal: " + (data.error || r.status);
    if(r.ok) setTimeout(() => dialog.close(), 900);
  } catch { status.textContent = "Gagal: jaringan."; }
});

route();
loadMe();
