// Data contoh kerangka. Nanti diganti hasil baca Google Sheet (CMS).
// Kolom Sheet mengikuti bentuk objek di bawah ini.
window.WIKI_DATA = {
  heroes: [
    { slug: "arian", name: "Arian", rarity: "Epic", tier: "T3", image_url: "",
      description: "Belum diisi.",
      basic_attack: "Belum diisi.", dash: "Belum diisi.", ultimate: "Belum diisi.",
      badges: [], builds: { ba: "Belum diisi.", dash: "Belum diisi.", ult: "Belum diisi." }, skins: [] },
    { slug: "sion", name: "Sion", rarity: "Epic", tier: "T0.5", image_url: "",
      description: "Belum diisi.",
      basic_attack: "Belum diisi.", dash: "Belum diisi.", ultimate: "Belum diisi.",
      badges: [], builds: { ba: "Belum diisi.", dash: "Belum diisi.", ult: "Belum diisi." }, skins: [] },
    { slug: "tanya", name: "Tanya", rarity: "Legend", tier: "T0", image_url: "",
      description: "Belum diisi.",
      basic_attack: "Belum diisi.", dash: "Belum diisi.", ultimate: "Belum diisi.",
      badges: [], builds: { ba: "Belum diisi.", dash: "Belum diisi.", ult: "Belum diisi." }, skins: [] },
    { slug: "narae", name: "Narae", rarity: "Legend", tier: "T0", image_url: "",
      description: "Belum diisi.",
      basic_attack: "Belum diisi.", dash: "Belum diisi.", ultimate: "Belum diisi.",
      badges: [], builds: { ba: "Belum diisi.", dash: "Belum diisi.", ult: "Belum diisi." }, skins: [] },
    { slug: "carrot", name: "Carrot", rarity: "Epic", tier: "T3", image_url: "",
      description: "Belum diisi.",
      basic_attack: "Belum diisi.", dash: "Belum diisi.", ultimate: "Belum diisi.",
      badges: [], builds: { ba: "Belum diisi.", dash: "Belum diisi.", ult: "Belum diisi." }, skins: [] },
    { slug: "bardrey", name: "Bardrey", rarity: "Epic", tier: "T3", image_url: "",
      description: "Belum diisi.",
      basic_attack: "Belum diisi.", dash: "Belum diisi.", ultimate: "Belum diisi.",
      badges: [], builds: { ba: "Belum diisi.", dash: "Belum diisi.", ult: "Belum diisi." }, skins: [] }
  ],
  items: [],
  runes: [],
  badges: [],
  tier_lists: [
    { slug: "gate-defense", name: "Gate Defense", rows: [
      { tier: "T0", heroes: ["tanya", "narae"] },
      { tier: "T0.5", heroes: ["sion"] },
      { tier: "T3", heroes: ["arian", "carrot", "bardrey"] }
    ] }
  ],
  modes: [
    { slug: "gate-defense", name: "Gate Defense", description: "Belum diisi." },
    { slug: "pinata-party", name: "Pinata Party", description: "Belum diisi." },
    { slug: "boss-rush", name: "Boss Rush", description: "Belum diisi." },
    { slug: "rift-raid", name: "Rift Raid", description: "Belum diisi." }
  ]
};
