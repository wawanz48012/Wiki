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
    id:newId("hero"), name:"", rarity:"Epic", tier:"", role:"", type:"Melee", focus:"Basic Attack",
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
  return { id:newId("badge"), name:"", icon:"", desc:"", price:"10000", ownerIds:[], custom:true };
}
function blankRune(){
  return { id:newId("rune"), name:"", icon:"", desc:"", level:"", rarity:"", total:"", custom:true };
}
function blankUnit(kind){
  return { id:newId(kind), name:"", cat:(kind === "boss" ? BOSS_CATS : LEGION_CATS)[0].key,
    chapter:"", icon:"", hp:"", atk:"", moveSpeed:"", attackType:"", attackRange:"", scaling:"", desc:"", custom:true };
}
function blankBuff(kind){
  return { id:newId(kind), name:"", cat:(kind === "buff" ? BUFF_CATS : kind === "other" ? OTHER_CATS : kind === "blessing" ? BLESSING_CATS : FIELD_CATS)[0].key,
    source:"", duration:"", icon:"", desc:"", key:"", custom:true };
}
function collectionFor(kind){
  return { hero:HEROES, item:ITEMS, figure:FIGURES, badge:BADGES, rune:RUNES, legion:LEGION, boss:BOSSES,
    buff:BUFFS, fieldItem:FIELD_ITEMS, other:OTHERS, blessing:BLESSINGS }[kind] || null;
}
function entityFor(kind, id){
  var list = collectionFor(kind) || [];
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function listPageFor(kind){
  return { hero:"heroes", item:"items", figure:"figures", badge:"badges", rune:"runes", legion:"legion", boss:"bosses",
    buff:"buffs", fieldItem:"field-items", other:"others", blessing:"blessings" }[kind] || "introduction";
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
    beginEdit("tier", "tierlist", { mode:currentTierModeKey(), rows:cloneData(currentTierRows()) }, false);
    showToast("Edit mode (" + tierModeLabel(currentTierModeKey()) + "): drag a tier row by its ⠿ handle, add a tier above or below, edit labels and colors, delete tiers, and move heroes between tiers.");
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
    : (kind === "legion" || kind === "boss") ? blankUnit(kind)
    : (kind === "buff" || kind === "fieldItem" || kind === "other" || kind === "blessing") ? blankBuff(kind)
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
    draft.cover = String(draft.cover || "").trim();
    draft.sections = (draft.sections || []).map(function(sec){
      sec.title = String(sec.title || "").trim() || "New Section";
      sec.image = String(sec.image || "").trim();
      sec.blocks = (sec.blocks || []).map(function(b){
        if (b.t === "ul") b.items = (b.items || []).map(function(x){ return String(x).trim(); }).filter(Boolean);
        else if (b.t === "table") {
          b.head = (b.head || []).map(function(x){ return String(x).trim(); });
          b.rows = (b.rows || []).map(function(r){ return (r || []).map(function(c){ return String(c).trim(); }); })
            .filter(function(r){ return r.some(Boolean); });
        }
        else if (b.t === "links") b.items = (b.items || []).map(function(l){
          l.label = String(l.label || "").trim();
          l.url = String(l.url || "").trim();
          if (!/^https:\/\//.test(l.url)) delete l.url;
          return l;
        }).filter(function(l){ return l.label && (l.page || l.url); });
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
    var tierMode = isTierModeKey(draft.mode) ? draft.mode : currentTierModeKey();
    setTierRowsForMode(tierMode, draft.rows.map(function(r){
      return normalizeTierRow({ tier:r.tier.trim(), cls:tierClsFor(r.tier, r.cls),
        note:String(r.note || "").trim(), ids:r.ids || [], frames:r.frames || {} });
    }));
    finishSave(tierModeLabel(tierMode) + " Tier List", function(){
      state.page = "tierlist"; state.tierMode = tierMode;
    });
    return;
  }
  if (!requireName(draft.name, editKind + " name")) return;
  draft.name = draft.name.trim();
  if (editKind === "other") {
    normalizeOther(draft);
    if (!requireName(draft.name, "other name")) return;
  }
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
    "This removes " + name + " from the wiki. References to it (tier list, recommended lists, builds) are removed too. This cannot be undone.",
    "Delete " + name,
    function(){
      if (kind === "hero") {
        HEROES = HEROES.filter(function(h){ return h.id !== id; });
        TIER_MODES.forEach(function(m){
          var list = TIER_LISTS[m.key];
          if (!list) return;
          list.rows.forEach(function(r){ r.ids = (r.ids || []).filter(function(x){ return x !== id; }); });
          list.comments = (list.comments || []).filter(function(c){ return c.heroId !== id; });
        });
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
      } else if (kind === "legion") {
        LEGION = LEGION.filter(function(u){ return u.id !== id; });
      } else if (kind === "boss") {
        BOSSES = BOSSES.filter(function(u){ return u.id !== id; });
      } else if (kind === "buff") {
        BUFFS = BUFFS.filter(function(b){ return b.id !== id; });
      } else if (kind === "fieldItem") {
        FIELD_ITEMS = FIELD_ITEMS.filter(function(b){ return b.id !== id; });
      } else if (kind === "other") {
        OTHERS = OTHERS.filter(function(b){ return b.id !== id; });
      } else if (kind === "blessing") {
        BLESSINGS = BLESSINGS.filter(function(b){ return b.id !== id; });
      }
      var saved = persistStore();
      state.editing = false;
      editDraft = null; editKind = null; editId = null; editIsNew = false;
      cropState = null;
      state.page = listPageFor(kind);
      replaceNextRouteSync = true; /* back tidak boleh menghidupkan entitas terhapus */
      render();
      window.scrollTo(0, 0);
      savedToast(name + " deleted", saved);
    });
}

/* ----- form: guide (Introduction & tiap mode) ----- */
var BLOCK_LABELS = { p:"Paragraph", h3:"Subheading", ul:"Bullet List", table:"Table", links:"Link Buttons", callout:"Callout", image:"Image", entityCards:"Entity Cards" };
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
    var pageOptions = [["introduction","Introduction"],["guide:backstory","Backstory"],["guide:build-cost","Build Cost"],["guide:map-and-difficulty","Map and Difficulty"],["heroes","Heroes"],["items","Items"],["runes","Runes"],
      ["badges","Badges"],["blessings","Blessings"],["figures","Figures"],["legion","Legion"],["bosses","Bosses"],
      ["buffs","Buffs"],["field-items","Field Items"],["others","Others"],
      ["tierlist:gate-defense","Tier List — Gate Defense"],["tierlist:pinata-party","Tier List — Pinata Party"],
      ["tierlist:boss-rush","Tier List — Boss Rush"],["tierlist:rift-raid","Tier List — Rift Raid"],
      ["mode:gate-defense","Gate Defense"],["mode:pinata-party","Pinata Party"],
      ["mode:boss-rush","Boss Rush"],["mode:rift-raid","Rift Raid"],["aram-pass","Aram Pass"],["summon:isekai","ISEKAI Summon"],["summon:figure","Figure Summon"],
      ["about:redeem-code","Redeem Code"],["about:updates","Updates"],["about:events","Events"],["about:editor-history","Editor History"],["about:this-wiki","About This Wiki"]];
    body = '<div class="dyn-rows">' + (block.items || []).map(function(l, i){
      return '<div class="dyn-row">' + fField("Button label", fText(base + ".items." + i + ".label", l.label, "e.g. Browse Heroes →"))
        + fField("Opens page", fSelect(base + ".items." + i + ".page", l.page, pageOptions))
        + fField("External URL (optional, overrides page)", fText(base + ".items." + i + ".url", l.url || "", "https://…"))
        + rowDelBtn(base + ".items", i, "link button") + '</div>';
    }).join("") + '</div>' + addRowBtn(base + ".items", "link", "Add Link Button");
  } else if (block.t === "image") {
    body = fUpload("Image", base + ".src", block.src || "", "none", true)
      + fField("Caption (optional)", fText(base + ".caption", block.caption || "", "Short caption under the image"), true);
  } else if (block.t === "entityCards") {
    body = '<p class="edit-note">Entity cards: '
      + (block.items || []).map(function(ref){
          var ent = ref.kind === "custom" ? ref : tipEntityByRef(ref.kind, ref.id);
          return esc((ref.label || ref.kind) + " — " + (ent ? ent.name : ref.id));
        }).join(", ")
      + '. Stats are pulled live from the database entry (custom cards keep their own rows); move or delete this block to change placement.</p>';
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
    var addBlocks = ["p","h3","ul","table","callout","links","image"].map(function(t){
      return '<button type="button" class="mini-btn" data-guide-add-block="'+si+'" data-block-type="'+t+'">+ '+BLOCK_LABELS[t]+'</button>';
    }).join("");
    return '<div class="guide-edit-sec">'
      + '<div class="sec-head">' + fField("Section heading", fText("sections." + si + ".title", sec.title, "Section heading"))
      + '<button type="button" class="mini-btn" data-arr-move="sections" data-arr-index="'+si+'" data-arr-dir="-1" aria-label="Move section up">↑</button>'
      + '<button type="button" class="mini-btn" data-arr-move="sections" data-arr-index="'+si+'" data-arr-dir="1" aria-label="Move section down">↓</button>'
      + '<button type="button" class="mini-btn del" data-guide-del-section="'+si+'">Delete Section</button></div>'
      + fUpload("Section image (optional, shown under the heading)", "sections." + si + ".image", sec.image || "", "none", true)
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
        + fUpload("Cover image (shown above the first section)", "cover", d.cover || "", "none", true)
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
        + fField("Type", fSelect("type", d.type, [["","Not filled yet"]].concat(HERO_TYPES)))
        + fField("Skill focus", fSelect("focus", d.focus, [["","Not filled yet"],"Basic Attack","Dash","Ultimate"]))
        + fField("Guide intro line (optional)", fText("lede", d.lede, "Best … build, kit, badge, rune, item, and gameplay."), true)
        + fField("Backstory", fArea("backstory", d.backstory, "Hero backstory"), true)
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
      : "Edit mode — name, icon, price, effect, and which heroes own this badge are all editable here.")
    + '<div class="edit-form">'
    + editPanel("Badge", "",
        '<div class="f-grid">'
        + fField("Badge name", fText("name", d.name, "Badge name"), true)
        + fUpload("Badge icon", "icon", d.icon, "square")
        + fField("Price", fSelect("price", String(badgePrice(d) || 10000), [["10000","10,000 Gold"],["15000","15,000 Gold"],["20000","20,000 Gold"]]))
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

function pageUnitEdit(kind){
  var d = editDraft;
  var isBoss = kind === "boss";
  var label = isBoss ? "Boss" : "Legion";
  var cats = isBoss ? BOSS_CATS : LEGION_CATS;
  pageTitle = (editIsNew ? "Add " + label : "Edit " + d.name);
  return editingNote(editIsNew ? "New " + label.toLowerCase() + " entry — fill the form and Save to add it to the " + (isBoss ? "Bosses" : "Legion") + " page."
      : "Edit mode — name, category, sprite, stats, and notes are all editable here.")
    + '<div class="edit-form">'
    + editPanel(label, "",
        '<div class="f-grid">'
        + fField(label + " name", fText("name", d.name, label + " name"), true)
        + fField("Category", fSelect("cat", d.cat, cats.map(function(c){ return [c.key, c.label]; })))
        + fField("Chapter (optional)", fText("chapter", d.chapter, "e.g. Dangerous Grassland"))
        + fField("HP", fText("hp", d.hp, "e.g. 30000"))
        + fField("ATK", fText("atk", d.atk, "e.g. 180"))
        + fField("Move Speed", fText("moveSpeed", d.moveSpeed, "e.g. 60"))
        + fField("Attack Type", fSelect("attackType", d.attackType, [["","—"],["Melee","Melee"],["Ranged","Ranged"]]))
        + fField("Attack Range", fText("attackRange", d.attackRange, "e.g. 20"))
        + fField("Stat Scaling (optional)", fArea("scaling", d.scaling, "How HP/ATK scale by region level and difficulty"), true)
        + fUpload("Sprite", "icon", d.icon, "square")
        + fField("Notes", fArea("desc", d.desc, "Skills, variants, where it appears…"), true)
        + '</div>')
    + cropPanelHtml()
    + '</div>' + editBarHtml(editIsNew ? null : d.name);
}

function pageStatusEdit(kind){
  var d = editDraft;
  var isBuff = kind === "buff";
  var isOther = kind === "other";
  var isBlessing = kind === "blessing";
  var label = isBuff ? "Buff" : isOther ? "Other Icon" : isBlessing ? "Blessing" : "Field Item";
  var cats = isBuff ? BUFF_CATS : isOther ? OTHER_CATS : isBlessing ? BLESSING_CATS : FIELD_CATS;
  pageTitle = (editIsNew ? "Add " + label : "Edit " + d.name);
  return editingNote(editIsNew ? "New " + label.toLowerCase() + " entry — fill the form and Save to add it to the " + (isBuff ? "Buffs" : isOther ? "Others" : isBlessing ? "Blessings" : "Field Items") + " page."
      : "Edit mode — name, category, source, icon, duration, and description are all editable here.")
    + '<div class="edit-form">'
    + editPanel(label, "",
        '<div class="f-grid">'
        + fField(label + " name", fText("name", d.name, label + " name"), true)
        + fField("Category", fSelect("cat", d.cat, cats.map(function(c){ return [c.key, c.label]; })))
        + fField("Source", fText("source", d.source, isBuff ? "e.g. Mel — Ultimate" : "e.g. Pickup"), true)
        + fField("Duration (optional)", fText("duration", d.duration, "e.g. 3s · max 3 stacks"))
        + fUpload("Icon", "icon", d.icon, "square")
        + fField(isOther ? "Use / Description" : "Effect", fArea("desc", d.desc, isOther ? "What this icon is used for" : "Effect description"), true)
        + '</div>')
    + cropPanelHtml()
    + '</div>' + editBarHtml(editIsNew ? null : d.name);
}

/* ----- form: tier list ----- */
function pageTierEdit(){
  var d = editDraft;
  pageTitle = "Edit Tier List — " + tierModeLabel(d.mode || currentTierModeKey());
  var rows = (d.rows || []).map(function(r, ri){
    var cls = tierClsFor(r.tier, r.cls);
    var heroRows = (r.ids || []).map(function(id, hi){
      var h = heroById(id); if (!h) return "";
      var moveOptions = d.rows.map(function(other, oi){
        return '<option value="'+oi+'"'+(oi === ri ? ' selected' : '')+'>Move to '+esc(other.tier || ("Row " + (oi + 1)))+'</option>';
      }).join("");
      var frame = tierFrameAt(r, hi);
      var frameOptions = [["", "Frame: No frame"], ["red", "Frame: Red — Basic Attack build"],
        ["green", "Frame: Green — Dash build"], ["blue", "Frame: Blue — Ultimate build"], ["yellow", "Frame: Yellow — Item/proc build"]]
        .map(function(o){ return '<option value="'+o[0]+'"'+(o[0] === frame ? ' selected' : '')+'>'+o[1]+'</option>'; }).join("");
      return '<div class="tier-hero-edit"><span class="tname"><span class="mini'+(frame ? ' frame-'+frame : '')+'">'+thumbHtml(h)+'</span>'+esc(h.name)+'</span>'
        + '<span class="tier-hero-controls">'
        + '<select data-tier-move="'+hi+'" data-tier-from="'+ri+'" aria-label="Move '+escAttr(h.name)+' to another tier">'+moveOptions+'</select>'
        + '<select data-tier-frame="'+hi+'" data-tier-from="'+ri+'" aria-label="Frame for '+escAttr(h.name)+'">'+frameOptions+'</select>'
        + '</span>'
        + '<button type="button" class="mini-btn del" data-tier-remove="'+hi+'" data-tier-from="'+ri+'">Remove</button></div>';
    }).join("");
    var notInAny = HEROES.slice();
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
  return editingNote("Edit mode (" + tierModeLabel(d.mode || currentTierModeKey()) + ") — drag a tier row by its ⠿ handle to shift it, or use Move Row Up/Down. Add a tier above or below any row, edit its label and color, delete a tier, and move heroes between tiers with “Move to”. Other modes keep their own tier lists.")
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
  if (editKind === "legion" || editKind === "boss") return pageUnitEdit(editKind);
  if (editKind === "buff" || editKind === "fieldItem" || editKind === "other" || editKind === "blessing") return pageStatusEdit(editKind);
  if (editKind === "tier") return pageTierEdit();
  return pageEmpty("Edit");
}

/* ---------- routing ----------
   Path routing adalah sumber kebenaran halaman: refresh memulihkan halaman
   dari URL bersih, dan tombol kembali HP/browser menelusuri riwayat yang sama.
   Bentuk kanonis:
     /introduction             /heroes              /heroes/<hero-id>
     /items                    /items/<item-id>     /runes /badges /figures
     /tier-list/<mode>         /modes/<mode>        /about/<page>
   URL hash lama (mis. #/heroes/arian, #heroes, #mode:gate-defense) tetap
   diterima lalu dinormalkan ke path bersih tanpa menambah entri riwayat. */
var ROUTE_PAGES = {
  "introduction":"introduction", "heroes":"heroes", "items":"items",
  "runes":"runes", "badges":"badges", "blessings":"blessings", "figures":"figures", "legion":"legion", "bosses":"bosses",
  "buffs":"buffs", "field-items":"field-items", "fielditems":"field-items", "others":"others", "aram-pass":"aram-pass",
  "tierlist":"tierlist", "tier-list":"tierlist", "tier_list":"tierlist"
};
var currentRoute = null;
var currentRouteIndex = 0;
var applyingRoute = false;
var replaceNextRouteSync = false;

function routeForTarget(page, heroId, itemId, tierMode){
  if (page === "profile") return heroId ? "/heroes/" + encodeURIComponent(heroId) : "/heroes";
  if (page === "item") return itemId ? "/items/" + encodeURIComponent(itemId) : "/items";
  if (page === "tierlist") return "/tier-list/" + (isTierModeKey(tierMode) ? tierMode : "gate-defense");
  if (page && page.indexOf("tierlist:") === 0) {
    var tm = page.slice(9);
    return "/tier-list/" + (isTierModeKey(tm) ? tm : "gate-defense");
  }
  if (page && page.indexOf("mode:") === 0) return "/modes/" + encodeURIComponent(page.slice(5));
  if (page && page.indexOf("summon:") === 0) return "/summon/" + encodeURIComponent(page.slice(7));
  if (page && page.indexOf("guide:") === 0) return "/guides/" + encodeURIComponent(page.slice(6));
  if (page && page.indexOf("about:") === 0) return "/about/" + encodeURIComponent(page.slice(6));
  if (ROUTE_PAGES[page]) return "/" + page;
  return "/introduction";
}
function routeForState(){
  return routeForTarget(state.page, state.hero, state.item, state.tierMode);
}
function decodeRoutePart(part){
  try { return decodeURIComponent(part); } catch (e) { return part; }
}
function parseRoute(input){
  var raw = String(input || "").replace(/^#\/?/, "").replace(/^\/+/, "").replace(/\/+$/, "");
  if (!raw) return { page:"introduction", hero:null, item:null, route:"/introduction" };
  var parts = raw.split("/").filter(function(x){ return x !== ""; }).map(decodeRoutePart);
  var head = parts[0] || "";
  var target = null;
  if (head.indexOf("guide:") === 0 && parts.length === 1) {
    target = { page:head, hero:null, item:null };
  } else if (head.indexOf("summon:") === 0 && parts.length === 1) {
    target = { page:head, hero:null, item:null };
  } else if (head.indexOf("mode:") === 0 && parts.length === 1) {
    target = { page:head, hero:null, item:null };
  } else if (head.indexOf("about:") === 0 && parts.length === 1) {
    target = { page:head, hero:null, item:null };
  } else if ((head === "heroes" || head === "hero" || head === "profile") && parts.length >= 2) {
    target = { page:"profile", hero:parts.slice(1).join("/"), item:null };
  } else if ((head === "items" || head === "item") && parts.length >= 2) {
    target = { page:"item", hero:null, item:parts.slice(1).join("/") };
  } else if (head === "summon" && parts.length >= 2) {
    target = { page:"summon:" + parts.slice(1).join("/"), hero:null, item:null };
  } else if ((head === "modes" || head === "mode") && parts.length >= 2) {
    target = { page:"mode:" + parts.slice(1).join("/"), hero:null, item:null };
  } else if (head === "about" && parts.length >= 2) {
    target = { page:"about:" + parts.slice(1).join("/"), hero:null, item:null };
  } else if ((head === "guides" || head === "guide") && parts.length >= 2) {
    if (parts[1] === "introduction") target = { page:"introduction", hero:null, item:null };
    else if (GUIDES["guide:" + parts[1]]) target = { page:"guide:" + parts[1], hero:null, item:null };
    else if (GUIDES["summon:" + parts[1]]) target = { page:"summon:" + parts[1], hero:null, item:null };
    else if (GUIDES["mode:" + parts[1]]) target = { page:"mode:" + parts[1], hero:null, item:null };
    else if (GUIDES["about:" + parts[1]]) target = { page:"about:" + parts[1], hero:null, item:null };
  } else if ((head === "tier-list" || head === "tierlist" || head === "tier_list") && parts.length >= 2) {
    if (isTierModeKey(parts[1])) target = { page:"tierlist", hero:null, item:null, tierMode:parts[1] };
  } else if (head.indexOf("tierlist:") === 0 && parts.length === 1) {
    var tm2 = head.slice(9);
    if (isTierModeKey(tm2)) target = { page:"tierlist", hero:null, item:null, tierMode:tm2 };
  } else if (parts.length === 1 && ROUTE_PAGES[head]) {
    target = { page:ROUTE_PAGES[head], hero:null, item:null };
    if (target.page === "tierlist") target.tierMode = "gate-defense";
  }
  /* Patch Notes digabung ke Updates: link lama tetap membuka page gabungan. */
  if (target && target.page === "about:patch-notes") target.page = "about:updates";
  if (!target) return { page:"introduction", hero:null, item:null, route:"/introduction", invalid:true };
  if ((target.page.indexOf("mode:") === 0 || target.page.indexOf("guide:") === 0 || target.page.indexOf("summon:") === 0 || target.page.indexOf("about:") === 0) && !GUIDES[target.page]) {
    return { page:"introduction", hero:null, item:null, route:"/introduction", invalid:true };
  }
  target.route = routeForTarget(target.page, target.hero, target.item, target.tierMode);
  return target;
}
function parentRouteFor(target){
  if (!target || target.page === "introduction") return null;
  if (target.page === "profile") return parseRoute("/heroes");
  if (target.page === "item") return parseRoute("/items");
  if (target.page === "tierlist" && target.tierMode && target.tierMode !== "gate-defense") {
    return parseRoute("/tier-list/gate-defense");
  }
  return parseRoute("/introduction");
}
function routeUrl(route){
  return route + location.search;
}
function currentLocationTarget(){
  /* Hash lama menang atas path agar tautan lama tetap membuka halaman yang
     dimaksud, lalu init/popstate/hashchange menormalkannya ke path bersih. */
  return parseRoute(location.hash ? location.hash : location.pathname);
}
function locationNeedsNormalization(target){
  return !!location.hash || location.pathname !== target.route;
}
function makeRouteState(target, index, prevRoute, scrollY){
  return { wikiRoute:true, route:target.route, page:target.page,
    hero:target.hero || null, item:target.item || null, tierMode:target.tierMode || null,
    index:index, prevRoute:prevRoute || null, scrollY:scrollY || 0 };
}
function writeRouteHistory(method, target, index, prevRoute, scrollY){
  try {
    history[method](makeRouteState(target, index, prevRoute, scrollY), "", routeUrl(target.route));
  } catch (e) {
    if (method === "pushState") location.assign(routeUrl(target.route));
    else location.replace(routeUrl(target.route));
  }
  currentRoute = target.route;
  currentRouteIndex = index;
}
function rememberCurrentScroll(){
  if (!currentRoute || !history.state || !history.state.wikiRoute) return;
  var st = history.state;
  st.scrollY = window.scrollY || 0;
  try { history.replaceState(st, "", routeUrl(currentRoute)); } catch (e) {}
}
function applyRouteTarget(target, scrollY){
  applyingRoute = true;
  if (target.page.indexOf("mode:") === 0 && state.page !== target.page
      && typeof resetModeTipUi === "function") resetModeTipUi();
  state.page = target.page;
  if (target.page === "profile") {
    if (state.hero !== target.hero) { state.tab = "ba"; state.skinTab = "hero"; }
    state.hero = target.hero;
  }
  if (target.page === "item") state.item = target.item;
  if (target.page === "tierlist") {
    var nextMode = isTierModeKey(target.tierMode) ? target.tierMode : "gate-defense";
    if (state.tierMode !== nextMode) {
      tierCommentHeroId = null; tierCommentPickerOpen = false;
      tierCommentDraft = ""; tierCommentEditId = null; tierCommentEditDraft = "";
    }
    state.tierMode = nextMode;
  }
  closeDrawer();
  render();
  applyingRoute = false;
  window.scrollTo(0, scrollY || 0);
}
function pushRouteTarget(target){
  if (target.route === currentRoute) {
    applyRouteTarget(target, 0);
    return;
  }
  rememberCurrentScroll();
  writeRouteHistory("pushState", target, currentRouteIndex + 1, currentRoute, 0);
  applyRouteTarget(target, 0);
}
/* Transisi lama yang langsung mengubah state.page lalu render() (simpan,
   hapus, tambah) ikut masuk riwayat dari sini. Saat editing URL tidak
   digeser: draft belum tersimpan dan refresh tidak boleh menunjuk entitas
   yang belum ada. */
function syncRouteAfterRender(){
  if (applyingRoute || state.editing || !currentRoute) return;
  var target = parseRoute(routeForState());
  if (target.route === currentRoute) {
    if (locationNeedsNormalization(target)) {
      var st = history.state && history.state.wikiRoute ? history.state
        : makeRouteState(target, currentRouteIndex, null, window.scrollY || 0);
      try { history.replaceState(st, "", routeUrl(target.route)); } catch (e) {}
    }
    return;
  }
  if (replaceNextRouteSync) {
    replaceNextRouteSync = false;
    var prev = history.state && history.state.wikiRoute ? history.state.prevRoute : null;
    writeRouteHistory("replaceState", target, currentRouteIndex, prev, 0);
    return;
  }
  rememberCurrentScroll();
  writeRouteHistory("pushState", target, currentRouteIndex + 1, currentRoute, 0);
}
function validateCurrentRouteAfterStoreLoad(){
  if (state.editing) return;
  var fallback = null;
  if (state.page === "profile" && state.hero && !heroById(state.hero)) fallback = parseRoute("/heroes");
  if (state.page === "item" && state.item && !itemById(state.item)) fallback = parseRoute("/items");
  if (!fallback) return;
  var prev = history.state && history.state.wikiRoute ? history.state.prevRoute : null;
  writeRouteHistory("replaceState", fallback, currentRouteIndex, prev, 0);
  applyRouteTarget(fallback, 0);
}
function initRouter(){
  var target = currentLocationTarget();
  var saved = history.state && history.state.wikiRoute ? history.state : null;
  var savedTarget = saved && saved.route ? parseRoute(saved.route) : null;
  if (savedTarget && savedTarget.route === target.route) {
    /* Refresh (termasuk entri hash lama): riwayat sudah milik router,
       jangan seed parent lagi; cukup normalkan URL ke path bersih. */
    currentRoute = target.route;
    currentRouteIndex = Number(saved.index) || 0;
    if (locationNeedsNormalization(target)) {
      try { history.replaceState(makeRouteState(target, currentRouteIndex, saved.prevRoute, saved.scrollY || 0), "", routeUrl(target.route)); } catch (e) {}
    }
    applyRouteTarget(target, saved.scrollY || 0);
    return;
  }
  var parent = parentRouteFor(target);
  if (parent) {
    /* Direct link / URL hash lama: tanam parent dulu, lalu halaman ini,
       supaya tombol kembali HP dari profil hero mendarat di Heroes
       (dan profil item di Items), bukan keluar wiki. */
    writeRouteHistory("replaceState", parent, 0, null, 0);
    writeRouteHistory("pushState", target, 1, parent.route, 0);
  } else {
    writeRouteHistory("replaceState", target, 0, null, 0);
  }
  applyRouteTarget(target, 0);
}
window.addEventListener("popstate", function(e){
  var target = currentLocationTarget();
  if (state.editing) {
    if (target.route === currentRoute) return; /* pantulan dari guard di bawah */
    showToast("Finish editing first — tap Save or Cancel below.");
    var targetIndex = e.state && e.state.wikiRoute && typeof e.state.index === "number"
      ? e.state.index : null;
    /* Kembali ke entri halaman yang sedang diedit tanpa membuat entri baru. */
    if (targetIndex !== null && targetIndex !== currentRouteIndex) {
      history.go(targetIndex < currentRouteIndex ? 1 : -1);
    } else {
      var current = parseRoute(currentRoute || routeForState());
      writeRouteHistory("pushState", current, currentRouteIndex + 1, target.route, window.scrollY || 0);
    }
    return;
  }
  var saved = e.state && e.state.wikiRoute ? e.state : null;
  currentRoute = target.route;
  currentRouteIndex = saved && typeof saved.index === "number" ? saved.index : currentRouteIndex;
  if (locationNeedsNormalization(target)) {
    var st = saved && parseRoute(saved.route || "").route === target.route
      ? makeRouteState(target, currentRouteIndex, saved.prevRoute, saved.scrollY || 0)
      : makeRouteState(target, currentRouteIndex, null, 0);
    try { history.replaceState(st, "", routeUrl(target.route)); } catch (err) {}
  }
  applyRouteTarget(target, saved ? (saved.scrollY || 0) : 0);
});
window.addEventListener("hashchange", function(){
  var target = parseRoute(location.hash);
  if (target.route === currentRoute) return; /* sudah ditangani popstate/go */
  if (state.editing) {
    showToast("Finish editing first — tap Save or Cancel below.");
    var current = parseRoute(currentRoute || routeForState());
    writeRouteHistory("replaceState", current, currentRouteIndex,
      history.state && history.state.wikiRoute ? history.state.prevRoute : null,
      window.scrollY || 0);
    return;
  }
  /* Hash lama diubah manual: browser sudah membuat entri riwayatnya,
     router mengadopsi entri itu lalu menormalkannya ke path bersih. */
  var prevRoute = currentRoute;
  writeRouteHistory("replaceState", target, currentRouteIndex + 1, prevRoute, 0);
  applyRouteTarget(target, 0);
});

function setMeta(selector, attr, value){
  var el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.indexOf("link") === 0 ? "link" : "meta");
    if (selector.indexOf("name=") !== -1) el.setAttribute("name", selector.split('"')[1]);
    if (selector.indexOf("property=") !== -1) el.setAttribute("property", selector.split('"')[1]);
    if (selector.indexOf("rel=") !== -1) el.setAttribute("rel", selector.split('"')[1]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
function updatePageMeta(){
  var title = document.title;
  var desc = "ISEKAI GATE Wiki — fan wiki: heroes, items, figures, badges, runes, tier list, and modes.";
  var hero = state.page === "profile" ? heroById(state.hero) : null;
  var item = state.page === "item" ? itemById(state.item) : null;
  var guide = state.page === "introduction" ? GUIDES.introduction : GUIDES[state.page];
  if (hero) desc = hero.lede || ("Best " + hero.name + " build and guide for ISEKAI GATE — stats, skills, badges, runes, items, and gameplay.");
  else if (item) desc = item.passive || (item.name + " item guide for ISEKAI GATE — stats, passive skill, build path, and recommended heroes.");
  else if (guide && guide.desc) desc = guide.desc;
  else if (state.page === "heroes") desc = "All heroes in ISEKAI GATE — builds, guides, stats, skills, badges, and runes.";
  else if (state.page === "items") desc = "All items in ISEKAI GATE — stats, passive skills, build paths, and recommended heroes.";
  else if (state.page === "tierlist") desc = "ISEKAI GATE " + tierModeLabel(state.tierMode) + " hero tier list — hero rankings by tier with editor comments.";
  else if (state.page === "runes") desc = "All runes in ISEKAI GATE — effects, levels, and rarity.";
  else if (state.page === "badges") desc = "All badges in ISEKAI GATE — effects and the heroes that own them.";
  else if (state.page === "blessings") desc = "All Level-Up Blessings in ISEKAI GATE — Standard, Core, and Challenge Blessings with Blessing Synergy.";
  else if (state.page === "figures") desc = "All figures in ISEKAI GATE — categories and effects.";
  else if (state.page === "legion") desc = "All legion monsters in ISEKAI GATE — HP, ATK, and move speed by chapter.";
  else if (state.page === "bosses") desc = "All bosses in ISEKAI GATE — chapter, elite, and Rift Raid bosses with HP, ATK, and move speed.";
  else if (state.page === "buffs") desc = "All buffs and status effects in ISEKAI GATE — hero, item, boss, and Figure buffs with source, duration, and effect.";
  else if (state.page === "field-items") desc = "All field items in ISEKAI GATE — arena drops and pickups with their effects.";
  else if (state.page === "others") desc = "Other icons and sprites in ISEKAI GATE — map objects, inventory items, profile frames, emojis, stat icons, and more.";
  var canonical = location.origin + routeForState();
  setMeta('meta[name="description"]', "content", desc);
  setMeta('link[rel="canonical"]', "href", canonical);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", desc);
  setMeta('meta[property="og:url"]', "content", canonical);
  setMeta('meta[property="og:type"]', "content", "website");
}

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
  else if (state.page === "blessings") html = pageStatusList("blessing");
  else if (state.page === "figures") html = pageFigures();
  else if (state.page === "legion") html = pageUnits("legion");
  else if (state.page === "bosses") html = pageUnits("boss");
  else if (state.page === "buffs") html = pageStatusList("buff");
  else if (state.page === "field-items") html = pageStatusList("fieldItem");
  else if (state.page === "others") html = pageStatusList("other");
  else if (state.page === "aram-pass") html = pageAramPass();
  else if (state.page.indexOf("guide:") === 0) html = pageGuidePage(state.page.slice(6));
  else if (state.page.indexOf("summon:") === 0) html = pageSummon(state.page.slice(7));
  else if (state.page.indexOf("mode:") === 0) html = pageMode(state.page.slice(5));
  else if (state.page.indexOf("about:") === 0) html = pageAbout(state.page.slice(6));
  else html = pageIntroduction();
  view.innerHTML = html;
  document.title = pageTitle ? pageTitle + " — ISEKAI GATE Wiki" : "ISEKAI GATE Wiki";
  updatePageMeta();

  document.querySelectorAll(".nav-item").forEach(function(el){
    var key = el.getAttribute("data-nav");
    if (key && (key.indexOf("mode:") === 0 || key.indexOf("guide:") === 0 || key.indexOf("summon:") === 0 || key.indexOf("about:") === 0 || key === "aram-pass") && GUIDES[key]) {
      var label = GUIDES[key].title;
      var svg = el.querySelector("svg");
      el.textContent = "";
      if (svg) el.appendChild(svg);
      el.appendChild(document.createTextNode(label));
    }
  });
  var navKey = state.page === "profile" ? "heroes"
    : (state.page === "item" ? "items"
    : (state.page === "tierlist" ? "tierlist:" + currentTierModeKey() : state.page));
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
  syncRouteAfterRender();
}
function go(page, opts){
  if (state.editing) { showToast("Finish editing first — tap Save or Cancel below."); return; }
  opts = opts || {};
  var target;
  if (page === "profile") target = parseRoute(routeForTarget("profile", opts.hero || state.hero));
  else if (page === "item") target = parseRoute(routeForTarget("item", null, opts.item || state.item));
  else target = parseRoute(routeForTarget(page));
  /* routeForTarget memetakan halaman tak dikenal ke Introduction; untuk
     link guide hasil editan yang salah ketik, beri tahu editornya. */
  if (page && page !== "introduction" && target.page === "introduction"
      && !ROUTE_PAGES[page] && page.indexOf("mode:") !== 0 && page.indexOf("about:") !== 0
      && page.indexOf("tierlist:") !== 0) {
    showToast("That link points to an unknown page: " + page);
    return;
  }
  if ((page && (page.indexOf("mode:") === 0 || page.indexOf("guide:") === 0 || page.indexOf("summon:") === 0 || page.indexOf("about:") === 0)) && !GUIDES[page]) {
    showToast("That link points to an unknown page: " + page);
    return;
  }
  pushRouteTarget(target);
}

/* ----- aksi editor menyeluruh ----- */
function templateFor(key, arrayPath){
  if (key === "text") return "";
  if (key === "statRow") return { key:"", value:"" };
  if (key === "skin") return { name:"", price:"", note:"", equipped:false, icon:"" };
  if (key === "galleryItem") return { src:"", caption:"" };
  if (key === "section") return { title:"New Section", image:"", blocks:[{ t:"p", text:"" }] };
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
  if (type === "image") return { t:"image", src:"", caption:"" };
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
    var shiftRows = currentTierRows();
    if (shiftTo >= 0 && shiftTo < shiftRows.length) {
      var shiftTmp = shiftRows[shiftFrom];
      shiftRows[shiftFrom] = shiftRows[shiftTo];
      shiftRows[shiftTo] = shiftTmp;
      if (currentTierModeKey() === "gate-defense") syncTierHeroLabels();
      var shiftSaved = persistStore();
      renderKeepScroll('[data-tier-shift="'+el.getAttribute("data-tier-shift")+'"][data-tier-index="'+shiftTo+'"]');
      showToast(shiftSaved ? "Tier order saved."
        : "Tier order changed for this session, but local storage is full; backend save was still attempted.");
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
      var tRow = editDraft.rows[targetRow];
      tRow.frames = (tRow.ids || []).map(function(id, i){ return tierFrameAt(tRow, i); });
      tRow.ids.push(select.value);
      tRow.frames.push("");
      renderKeepScroll();
    }
    return true;
  }
  if ((el = e.target.closest("[data-tier-remove]"))) {
    if (!editDraft) return true;
    var fromRow = editDraft.rows[Number(el.getAttribute("data-tier-from"))];
    if (fromRow) {
      var removeAt = Number(el.getAttribute("data-tier-remove"));
        fromRow.frames = fromRow.ids.map(function(id, i){ return tierFrameAt(fromRow, i); });
        fromRow.ids.splice(removeAt, 1);
        fromRow.frames.splice(removeAt, 1);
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
   mouse, di halaman tier list (editor, langsung tersimpan ke backend) maupun di
   form edit (masuk draft, tersimpan saat Save). Viewer tidak punya handle. */
var tierDrag = null;
function moveTierRowTo(context, from, to){
  var list = context === "edit" ? (editDraft && editDraft.rows) : currentTierRows();
  if (!Array.isArray(list) || from === to || to < 0 || to >= list.length) return false;
  var moved = list.splice(from, 1)[0];
  list.splice(to, 0, moved);
  if (context === "view") {
    if (currentTierModeKey() === "gate-defense") syncTierHeroLabels();
    var saved = persistStore();
    renderKeepScroll('[data-tier-drag="view"][data-tier-index="'+to+'"]');
    showToast(saved ? "Tier order saved."
      : "Tier order changed for this session, but local storage is full; backend save was still attempted.");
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

var footerYearEl = document.getElementById("footerYear");
if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();

document.addEventListener("click", function(e){
  var entityCard = e.target.closest("[data-entity-card]");
  if (entityCard) {
    var wrap = entityCard.closest(".entity-card-wrap");
    var panel = wrap && wrap.querySelector(".entity-card-panel");
    if (panel) {
      var open = panel.hidden;
      panel.hidden = !open;
      wrap.classList.toggle("open", open);
      entityCard.setAttribute("aria-expanded", open ? "true" : "false");
    }
    return;
  }
  var secToggle = e.target.closest(".guide-sec-toggle");
  if (secToggle) {
    var sec = secToggle.closest(".guide-sec");
    var collapsed = sec.classList.toggle("collapsed");
    secToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    return;
  }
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
    /* kartu challenge tinggal di .challenge-grid (bukan .acc-grid) dan
       tersebar di beberapa grup rarity, jadi cakupannya semua challenge;
       tanpa ini kartu yang sudah terbuka tidak pernah tertutup lagi */
    var openItems = accListEl
      ? accListEl.querySelectorAll(".acc-item.open")
      : document.querySelectorAll(".challenge-item.open");
    openItems.forEach(function(item){
      item.classList.remove("open");
      var head = item.querySelector("[data-acc-toggle]");
      var panel = item.querySelector(".acc-panel");
      var hint = item.querySelector(".challenge-tap-hint");
      if (head) head.setAttribute("aria-expanded", "false");
      if (panel) panel.hidden = true;
      if (hint) hint.textContent = "Tap for reward ▾";
    });
    if (!wasOpen) {
      accItemEl.classList.add("open");
      accHead.setAttribute("aria-expanded", "true");
      var openHint = accItemEl.querySelector(".challenge-tap-hint");
      if (openHint) openHint.textContent = "Tap to close ▴";
      var openPanel = accItemEl.querySelector(".acc-panel");
      if (openPanel) {
        openPanel.hidden = false;
        /* dropdown muncul di bawah baris card; geser seperlunya biar kelihatan di HP */
        openPanel.scrollIntoView({ block:"nearest" });
      }
    }
    return;
  }
  var tierModeTab = e.target.closest("[data-tier-mode]");
  if (tierModeTab) {
    if (state.editing) { showToast("Finish editing first — tap Save or Cancel below."); return; }
    go("tierlist:" + tierModeTab.getAttribute("data-tier-mode"));
    return;
  }
  if (e.target.closest("[data-tier-comment-pick]")) {
    if (!isEditor()) { showToast("Log in to add a comment."); return; }
    tierCommentPickerOpen = !tierCommentPickerOpen;
    renderKeepScroll(tierCommentPickerOpen ? "[data-tier-comment-hero]" : "[data-tier-comment-pick]");
    return;
  }
  var tierCommentHeroBtn = e.target.closest("[data-tier-comment-hero]");
  if (tierCommentHeroBtn) {
    if (!isEditor()) return;
    tierCommentHeroId = tierCommentHeroBtn.getAttribute("data-tier-comment-hero");
    tierCommentPickerOpen = false;
    renderKeepScroll("#tierCommentText");
    return;
  }
  if (e.target.closest("[data-tier-comment-add]")) {
    if (!isEditor()) { showToast("Log in to add a comment."); return; }
    var addTextEl = document.getElementById("tierCommentText");
    var addText = String((addTextEl && addTextEl.value) || tierCommentDraft || "").trim();
    if (!tierCommentHeroId || !heroById(tierCommentHeroId)) {
      tierCommentPickerOpen = true;
      renderKeepScroll("[data-tier-comment-hero]");
      showToast("Tap [+] and choose a hero first.");
      return;
    }
    if (!addText) {
      showToast("Write the comment first — why is this hero in this tier?");
      if (addTextEl) addTextEl.focus();
      return;
    }
    currentTierList().comments.push({
      id:newId("tier-comment"), heroId:tierCommentHeroId, text:addText,
      author:currentUsername || "Editor", updatedAt:Date.now()
    });
    var addedHero = heroById(tierCommentHeroId);
    tierCommentHeroId = null; tierCommentPickerOpen = false; tierCommentDraft = "";
    var addSaved = persistStore();
    renderKeepScroll();
    savedToast((addedHero ? addedHero.name : "Hero") + " comment", addSaved);
    return;
  }
  var tierCommentEditBtn = e.target.closest("[data-tier-comment-edit]");
  if (tierCommentEditBtn) {
    if (!isEditor()) return;
    var editComment = (currentTierList().comments || []).filter(function(c){
      return c.id === tierCommentEditBtn.getAttribute("data-tier-comment-edit");
    })[0];
    if (!editComment) return;
    tierCommentEditId = editComment.id;
    tierCommentEditDraft = editComment.text;
    renderKeepScroll("#tierCommentEditText");
    return;
  }
  if (e.target.closest("[data-tier-comment-cancel-edit]")) {
    tierCommentEditId = null; tierCommentEditDraft = "";
    renderKeepScroll();
    return;
  }
  var tierCommentSaveBtn = e.target.closest("[data-tier-comment-save]");
  if (tierCommentSaveBtn) {
    if (!isEditor()) return;
    var saveComment = (currentTierList().comments || []).filter(function(c){
      return c.id === tierCommentSaveBtn.getAttribute("data-tier-comment-save");
    })[0];
    if (!saveComment) return;
    var editTextEl = document.getElementById("tierCommentEditText");
    var editText = String((editTextEl && editTextEl.value) || tierCommentEditDraft || "").trim();
    if (!editText) {
      showToast("The comment cannot be empty — write something or Delete it.");
      if (editTextEl) editTextEl.focus();
      return;
    }
    saveComment.text = editText;
    saveComment.author = currentUsername || saveComment.author || "Editor";
    saveComment.updatedAt = Date.now();
    tierCommentEditId = null; tierCommentEditDraft = "";
    var commentSaved = persistStore();
    renderKeepScroll();
    savedToast("Comment", commentSaved);
    return;
  }
  var tierCommentDeleteBtn = e.target.closest("[data-tier-comment-delete]");
  if (tierCommentDeleteBtn) {
    if (!isEditor()) return;
    var deleteId = tierCommentDeleteBtn.getAttribute("data-tier-comment-delete");
    var deleteComment = (currentTierList().comments || []).filter(function(c){ return c.id === deleteId; })[0];
    if (!deleteComment) return;
    var deleteHero = heroById(deleteComment.heroId);
    askConfirm("Delete this comment?",
      "The editor comment for " + (deleteHero ? deleteHero.name : "this hero") + " in "
        + tierModeLabel(currentTierModeKey()) + " is removed. This cannot be undone here.",
      "Delete Comment",
      function(){
        var list = currentTierList();
        list.comments = (list.comments || []).filter(function(c){ return c.id !== deleteId; });
        if (tierCommentEditId === deleteId) { tierCommentEditId = null; tierCommentEditDraft = ""; }
        var delSaved = persistStore();
        renderKeepScroll();
        savedToast("Comment deleted", delSaved);
      });
    return;
  }

  /* ----- tips halaman Modes: tambah/edit/hapus kartu + picker entitas ----- */
  function currentModeKey(){
    return state.page.indexOf("mode:") === 0 ? state.page.slice(5) : null;
  }
  var tipPickBtn = e.target.closest("[data-tip-pick]");
  if (tipPickBtn) {
    if (!isEditor()) { showToast("Log in to add a tip."); return; }
    if (tipPickBtn.getAttribute("data-tip-form") === "edit") {
      modeTipEditPickerOpen = !modeTipEditPickerOpen;
      renderKeepScroll(modeTipEditPickerOpen ? "#modeTipEditSearch" : "[data-tip-pick][data-tip-form='edit']");
    } else {
      modeTipPickerOpen = !modeTipPickerOpen;
      renderKeepScroll(modeTipPickerOpen ? "#modeTipSearch" : "[data-tip-pick][data-tip-form='add']");
    }
    return;
  }
  var tipKindBtn = e.target.closest("[data-tip-kind]");
  if (tipKindBtn) {
    if (!isEditor()) return;
    if (tipKindBtn.getAttribute("data-tip-form") === "edit") {
      modeTipEditPickerKind = tipKindBtn.getAttribute("data-tip-kind");
      modeTipEditPickerQuery = "";
      renderKeepScroll("#modeTipEditSearch");
    } else {
      modeTipPickerKind = tipKindBtn.getAttribute("data-tip-kind");
      modeTipPickerQuery = "";
      renderKeepScroll("#modeTipSearch");
    }
    return;
  }
  var tipEntityBtn = e.target.closest("[data-tip-entity-kind]");
  if (tipEntityBtn) {
    if (!isEditor()) return;
    var tipForm = tipEntityBtn.getAttribute("data-tip-form");
    var tipDraft = tipForm === "edit" ? modeTipEditDraft : modeTipDraft;
    if (!tipDraft) return;
    var refKind = tipEntityBtn.getAttribute("data-tip-entity-kind");
    var refId = tipEntityBtn.getAttribute("data-tip-entity-id");
    var refs = normalizeTipEntities(tipDraft.entities);
    var at = -1;
    refs.forEach(function(ref, i){ if (ref.kind === refKind && ref.id === refId) at = i; });
    if (at === -1) refs.push({ kind:refKind, id:refId });
    else refs.splice(at, 1);
    tipDraft.entities = refs;
    renderKeepScroll(tipForm === "edit" ? "#modeTipEditSearch" : "#modeTipSearch");
    return;
  }
  var tipRemoveBtn = e.target.closest("[data-tip-remove-kind]");
  if (tipRemoveBtn) {
    if (!isEditor()) return;
    var removeDraft = tipRemoveBtn.getAttribute("data-tip-form") === "edit" ? modeTipEditDraft : modeTipDraft;
    if (!removeDraft) return;
    var removeKind = tipRemoveBtn.getAttribute("data-tip-remove-kind");
    var removeId = tipRemoveBtn.getAttribute("data-tip-remove-id");
    removeDraft.entities = normalizeTipEntities(removeDraft.entities).filter(function(ref){
      return !(ref.kind === removeKind && ref.id === removeId);
    });
    renderKeepScroll();
    return;
  }
  if (e.target.closest("[data-tip-add]")) {
    if (!isEditor()) { showToast("Log in to add a tip."); return; }
    var modeKey = currentModeKey();
    if (!modeKey) return;
    var titleEl = document.getElementById("modeTipTitle");
    var textEl = document.getElementById("modeTipText");
    var tipTitle = String((titleEl && titleEl.value) || modeTipDraft.title || "").trim();
    var tipText = String((textEl && textEl.value) || modeTipDraft.text || "").trim();
    if (!tipText) {
      showToast("Write the tip first.");
      if (textEl) textEl.focus();
      return;
    }
    modeTipsFor(modeKey).push({
      id:newId("mode-tip"), title:tipTitle, text:tipText,
      entities:normalizeTipEntities(modeTipDraft.entities),
      author:currentUsername || "Editor", updatedAt:Date.now()
    });
    resetModeTipUi();
    var tipSaved = persistStore();
    renderKeepScroll();
    savedToast("Tip", tipSaved);
    return;
  }
  var tipEditBtn = e.target.closest("[data-tip-edit]");
  if (tipEditBtn) {
    if (!isEditor()) return;
    var editModeKey = currentModeKey();
    if (!editModeKey) return;
    var editTip = modeTipsFor(editModeKey).filter(function(t){
      return t.id === tipEditBtn.getAttribute("data-tip-edit");
    })[0];
    if (!editTip) return;
    modeTipEditId = editTip.id;
    modeTipEditDraft = { title:editTip.title || "", text:editTip.text,
      entities:normalizeTipEntities(editTip.entities) };
    modeTipEditPickerOpen = false; modeTipEditPickerKind = "hero"; modeTipEditPickerQuery = "";
    renderKeepScroll("#modeTipEditText");
    return;
  }
  if (e.target.closest("[data-tip-cancel-edit]")) {
    modeTipEditId = null; modeTipEditDraft = null; modeTipEditPickerOpen = false;
    renderKeepScroll();
    return;
  }
  if (e.target.closest("[data-tip-save]")) {
    if (!isEditor()) return;
    var saveModeKey = currentModeKey();
    if (!saveModeKey || !modeTipEditDraft) return;
    var saveTip = modeTipsFor(saveModeKey).filter(function(t){ return t.id === modeTipEditId; })[0];
    if (!saveTip) return;
    var editTitleEl = document.getElementById("modeTipEditTitle");
    var editTextEl2 = document.getElementById("modeTipEditText");
    var newTitle = String((editTitleEl && editTitleEl.value) || modeTipEditDraft.title || "").trim();
    var newText = String((editTextEl2 && editTextEl2.value) || modeTipEditDraft.text || "").trim();
    if (!newText) {
      showToast("The tip cannot be empty — write something or Delete it.");
      if (editTextEl2) editTextEl2.focus();
      return;
    }
    saveTip.title = newTitle;
    saveTip.text = newText;
    saveTip.entities = normalizeTipEntities(modeTipEditDraft.entities);
    saveTip.author = currentUsername || saveTip.author || "Editor";
    saveTip.updatedAt = Date.now();
    modeTipEditId = null; modeTipEditDraft = null; modeTipEditPickerOpen = false;
    var saveSaved = persistStore();
    renderKeepScroll();
    savedToast("Tip", saveSaved);
    return;
  }
  var tipDeleteBtn = e.target.closest("[data-tip-delete]");
  if (tipDeleteBtn) {
    if (!isEditor()) return;
    var deleteModeKey = currentModeKey();
    if (!deleteModeKey) return;
    var deleteTipId = tipDeleteBtn.getAttribute("data-tip-delete");
    var deleteTip = modeTipsFor(deleteModeKey).filter(function(t){ return t.id === deleteTipId; })[0];
    if (!deleteTip) return;
    askConfirm("Delete this tip?",
      "The tip" + (deleteTip.title ? " “" + deleteTip.title + "”" : "") + " in "
        + (MODES[deleteModeKey] || deleteModeKey) + " is removed. This cannot be undone here.",
      "Delete Tip",
      function(){
        MODE_TIPS[deleteModeKey] = modeTipsFor(deleteModeKey).filter(function(t){ return t.id !== deleteTipId; });
        if (modeTipEditId === deleteTipId) { modeTipEditId = null; modeTipEditDraft = null; }
        var delSaved = persistStore();
        renderKeepScroll();
        savedToast("Tip deleted", delSaved);
      });
    return;
  }
  var nav = e.target.closest("[data-nav]");
  if (nav) {
    var navPage = nav.getAttribute("data-nav");
    /* Tombol "Back to Heroes/Items" di dalam halaman: bila entri riwayat
       sebelumnya memang daftar itu, mundur beneran supaya tombol kembali
       HP sesudahnya tidak memantul balik ke profil. */
    if (nav.classList.contains("back-btn") && !state.editing
        && history.state && history.state.wikiRoute
        && history.state.prevRoute === routeForTarget(navPage)
        && currentRouteIndex > 0) {
      history.back();
      return;
    }
    go(navPage);
    return;
  }
  var card = e.target.closest("[data-hero]");
  if (card) { go("profile", { hero:card.getAttribute("data-hero") }); return; }
  var itemCardEl = e.target.closest("[data-item]");
  if (itemCardEl) { go("item", { item:itemCardEl.getAttribute("data-item") }); return; }
  var runeChip = e.target.closest("[data-rune-cat]");
  if (runeChip) { state.runeCat = runeChip.getAttribute("data-rune-cat"); render(); return; }
  var skinTab = e.target.closest("[data-skin-tab]");
  if (skinTab) { state.skinTab = skinTab.getAttribute("data-skin-tab"); render(); return; }
  var tab = e.target.closest("[data-tab]");
  if (tab) { state.tab = tab.getAttribute("data-tab"); render(); return; }
});


/* ketikan di lembar edit langsung masuk draft, tanpa render ulang biar fokus tidak hilang */
function onEditInput(e){
  if (e.target && e.target.id === "tierCommentText") { tierCommentDraft = e.target.value; return; }
  if (e.target && e.target.id === "tierCommentEditText") { tierCommentEditDraft = e.target.value; return; }
  if (e.target && e.target.id === "modeTipTitle") { modeTipDraft.title = e.target.value; return; }
  if (e.target && e.target.id === "modeTipText") { modeTipDraft.text = e.target.value; return; }
  if (e.target && e.target.id === "modeTipEditTitle" && modeTipEditDraft) { modeTipEditDraft.title = e.target.value; return; }
  if (e.target && e.target.id === "modeTipEditText" && modeTipEditDraft) { modeTipEditDraft.text = e.target.value; return; }
  if (e.target && (e.target.id === "modeTipSearch" || e.target.id === "modeTipEditSearch")) {
    var searchId = e.target.id;
    if (searchId === "modeTipSearch") modeTipPickerQuery = e.target.value;
    else modeTipEditPickerQuery = e.target.value;
    renderKeepScroll("#" + searchId);
    var searchEl = document.getElementById(searchId);
    if (searchEl) {
      var end = searchEl.value.length;
      try { searchEl.setSelectionRange(end, end); } catch (err) {}
    }
    return;
  }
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
  var filterKey = e.target.getAttribute && e.target.getAttribute("data-filter-select");
  if (filterKey && ["rarity", "heroType", "badgeHero", "badgePrice", "runeCat", "runeTile", "itemRarity", "figureCat", "figureRarity", "legionCat", "legionAttack", "bossCat", "bossAttack", "blessingCat", "challengeRarity"].indexOf(filterKey) !== -1) {
    state[filterKey] = e.target.value;
    renderKeepScroll();
    return;
  }
  var tierMove = e.target.getAttribute && e.target.getAttribute("data-tier-move");
  if (tierMove && editDraft && editKind === "tier") {
    var fromIdx = Number(e.target.getAttribute("data-tier-from"));
    var toIdx = Number(e.target.value);
    if (toIdx !== fromIdx && editDraft.rows[toIdx]) {
      var moveAt = Number(tierMove);
      var fromRowM = editDraft.rows[fromIdx];
      if (fromRowM && fromRowM.ids[moveAt] !== undefined) {
        var movedId = fromRowM.ids[moveAt];
        var movedFrame = tierFrameAt(fromRowM, moveAt);
        fromRowM.frames = fromRowM.ids.map(function(id, i){ return tierFrameAt(fromRowM, i); });
        fromRowM.ids.splice(moveAt, 1);
        fromRowM.frames.splice(moveAt, 1);
        var toRowM = editDraft.rows[toIdx];
        toRowM.frames = (toRowM.ids || []).map(function(id, i){ return tierFrameAt(toRowM, i); });
        toRowM.ids.push(movedId);
        toRowM.frames.push(movedFrame);
        renderKeepScroll();
      }
    }
    return;
  }
  var tierFrame = e.target.getAttribute && e.target.getAttribute("data-tier-frame");
  if (tierFrame && editDraft && editKind === "tier") {
    var frameRow = editDraft.rows[Number(e.target.getAttribute("data-tier-from"))];
    if (frameRow) {
      frameRow.frames = frameRow.ids.map(function(id, i){ return tierFrameAt(frameRow, i); });
      frameRow.frames[Number(tierFrame)] = normalizeTierFrame(e.target.value);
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
/* grup sidebar bisa disembunyikan: Database, Tier Lists, Modes, Summon, About */
(function initNavGroups(){
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem("isekai-gate-wiki-nav-groups") || "{}") || {}; } catch (e) {}
  document.querySelectorAll("[data-nav-group]").forEach(function(btn){
    var key = btn.getAttribute("data-nav-group");
    var items = [];
    var el = btn.nextElementSibling;
    while (el && !el.classList.contains("nav-group")) {
      if (el.classList.contains("nav-item")) items.push(el);
      el = el.nextElementSibling;
    }
    function apply(open){
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.classList.toggle("collapsed", !open);
      items.forEach(function(item){ item.hidden = !open; });
    }
    apply(saved[key] !== false);
    btn.addEventListener("click", function(){
      var open = btn.getAttribute("aria-expanded") !== "true";
      saved[key] = open;
      try { localStorage.setItem("isekai-gate-wiki-nav-groups", JSON.stringify(saved)); } catch (e) {}
      apply(open);
    });
  });
})();
var sidebar = document.getElementById("sidebar");
var scrim = document.getElementById("scrim");
var menuBtn = document.getElementById("menuBtn");
/* Non-HP (>=769px): sidebar selalu tampil sebagai rail icon;
   hamburger melebarkannya (label muncul, body terdorong, tanpa
   scrim) atau mengecilkannya lagi ke rail.
   HP (<=768px): drawer lama, sidebar melayang + scrim. */
document.querySelectorAll(".nav-item").forEach(function(el){
  var label = el.textContent.trim();
  if (label) { el.title = label; el.setAttribute("aria-label", label); }
});
function setDrawerExpanded(open){
  var isPhone = window.innerWidth <= 768;
  document.body.classList.toggle("sidebar-expanded", open && !isPhone);
  sidebar.classList.toggle("open", open);
  scrim.classList.toggle("show", open && isPhone);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", isPhone
    ? (open ? "Close menu" : "Open menu")
    : (open ? "Collapse menu" : "Expand menu"));
}
function closeDrawer(){ setDrawerExpanded(false); }
function openDrawer(){ setDrawerExpanded(true); }
setDrawerExpanded(false);
menuBtn.addEventListener("click", function(){
  setDrawerExpanded(!sidebar.classList.contains("open"));
});
scrim.addEventListener("click", closeDrawer);
var lastIsPhone = window.innerWidth <= 768;
window.addEventListener("resize", function(){
  var isPhone = window.innerWidth <= 768;
  if (isPhone !== lastIsPhone) { lastIsPhone = isPhone; closeDrawer(); }
});
/* gesture HP (<768px): swipe kanan dari tepi kiri membuka menu,
   swipe kiri menutupnya. Swipe yang mulai di tabel lebar tidak
   membuka menu agar geser tabel tetap berfungsi. */
(function initDrawerGesture(){
  var startX = null, startY = null, startInTable = false;
  document.addEventListener("touchstart", function(e){
    if (window.innerWidth >= 768 || e.touches.length !== 1) { startX = null; return; }
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startInTable = !!(e.target.closest && e.target.closest(".guide-table-wrap"));
  }, { passive:true });
  document.addEventListener("touchend", function(e){
    if (startX === null || window.innerWidth >= 768) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    var fromEdge = startX <= 32;
    var wasInTable = startInTable;
    startX = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx > 0 && fromEdge && !wasInTable && !sidebar.classList.contains("open")) openDrawer();
    else if (dx < 0 && sidebar.classList.contains("open")) closeDrawer();
  }, { passive:true });
  document.addEventListener("touchcancel", function(){
    startX = null; startY = null; startInTable = false;
  }, { passive:true });
})();

/* ---------- login + kebab + edit ---------- */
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
  currentUsername = on ? (username || "") : "";
  document.body.classList.toggle("logged-in", on);
  document.body.classList.toggle("viewer", !on);
  var uname = document.querySelector(".user-chip .uname");
  var ava = document.querySelector(".user-chip .ava");
  if (uname) uname.textContent = username || "";
  if (ava) ava.textContent = username ? username.charAt(0).toUpperCase() : "";
  try {
    if (on && !backendAuth) localStorage.setItem(EDITOR_PREVIEW_KEY, "1");
    else localStorage.removeItem(EDITOR_PREVIEW_KEY);
  } catch (e) {}
  kebabMenu.classList.remove("open");
  render();
}
function setLoginPasswordVisible(visible){
  var input = document.getElementById("loginPassword");
  var toggle = document.getElementById("loginPasswordToggle");
  input.type = visible ? "text" : "password";
  toggle.setAttribute("aria-pressed", String(visible));
  toggle.setAttribute("aria-label", visible ? "Hide password" : "Show password");
  toggle.title = visible ? "Hide password" : "Show password";
}
document.getElementById("loginPasswordToggle").addEventListener("click", function(){
  var input = document.getElementById("loginPassword");
  setLoginPasswordVisible(input.type === "password");
  input.focus();
});
document.getElementById("loginBtn").addEventListener("click", function(){
  document.getElementById("loginError").textContent = "";
  setLoginPasswordVisible(false);
  document.getElementById("loginBack").classList.add("open");
  document.getElementById("loginId").focus();
});
document.getElementById("loginCancel").addEventListener("click", function(){ setLoginPasswordVisible(false); document.getElementById("loginBack").classList.remove("open"); });
document.getElementById("loginSubmit").addEventListener("click", function(){
  var username = document.getElementById("loginId").value.trim();
  var password = document.getElementById("loginPassword").value;
  fetch("/api/auth/login", { method:"POST", credentials:"same-origin", cache:"no-store", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ username:username, password:password }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "Login failed"); return d; }); })
    .then(function(d){ backendAuth = true; document.getElementById("loginBack").classList.remove("open"); document.getElementById("loginPassword").value=""; setLoginPasswordVisible(false); setEditorMode(true, d.user.username); showToast("Logged in as " + d.user.username + " (" + d.user.role + ")."); })
    .catch(function(e){ document.getElementById("loginError").textContent = e.message; });
});
function checkBackendSession(){
  if (!window.fetch || location.protocol === "file:") return;
  fetch("/api/me", { credentials:"same-origin", cache:"no-store" }).then(function(r){
    if (!r.ok) throw new Error("no api");
    return r.json();
  }).then(function(d){
    backendAuth = true;
    if (d && d.user) setEditorMode(true, d.user.username);
    else setEditorMode(false);
  }).catch(function(){ /* backend unreachable: keep the locally cached editor state */ });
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
  var btn = this;
  if (btn.disabled) return;
  btn.disabled = true;
  if (state.editing) cancelAnyEdit(true);
  closeModal(); closeAddHero(); closeAddItem(); closePickHero();
  try { localStorage.removeItem(EDITOR_PREVIEW_KEY); } catch (e) {}
  var done = function(ok){
    backendAuth = true;
    setEditorMode(false);
    btn.disabled = false;
    showToast(ok ? "Logged out. You are viewing the wiki as a reader." : "Logout failed. Please try again.");
  };
  if (!window.fetch || location.protocol === "file:") { done(true); return; }
  fetch("/api/logout", { method:"POST", credentials:"same-origin", cache:"no-store" })
    .then(function(r){ if (!r.ok) throw new Error("logout failed"); return r.json(); })
    .then(function(){ done(true); })
    .catch(function(){ done(false); });
});

var modalBack = document.getElementById("modalBack");
var modalEditTarget = null;
/* pintu edit utama: tombol Edit besar kanan atas konten, titik tiga tetap jalan */
function openPageEdit(){
  kebabMenu.classList.remove("open");
  if (!isEditor()) { showToast("Log in to edit this page."); return; }
  if (state.editing) { showToast("Edit mode is already active on this page."); return; }
  if (state.page === "introduction") { startEntityEdit("guide", "introduction"); return; }
  if (state.page.indexOf("mode:") === 0 || state.page.indexOf("guide:") === 0 || state.page.indexOf("summon:") === 0 || state.page.indexOf("about:") === 0 || state.page === "aram-pass") { startEntityEdit("guide", state.page); return; }
  if (state.page === "profile" && state.hero) { startEntityEdit("hero", state.hero); return; }
  if (state.page === "item" && state.item) { editReturnPage = "item"; startItemEdit(); return; }
  if (state.page === "tierlist") { startEntityEdit("tier", "tierlist"); return; }
  var hints = {
    heroes:"Tap + Add Hero for a new hero, or ✎ Edit on any hero card.",
    items:"Tap + Add Item for a new item, or ✎ Edit on any item card.",
    figures:"Tap + Add Figure for a new figure, or ✎ Edit on any figure card.",
    badges:"Tap + Add Badge for a new badge, or ✎ Edit on any badge card.",
    blessings:"Tap + Add Blessing for a new blessing, or ✎ Edit on any blessing card.",
    runes:"Tap + Add Rune for a new rune, or ✎ Edit on any rune card.",
    legion:"Tap + Add Legion for a new legion monster, or ✎ Edit on any legion card.",
    bosses:"Tap + Add Boss for a new boss, or ✎ Edit on any boss card.",
    buffs:"Tap + Add Buff for a new buff, or ✎ Edit on any buff card.",
    "field-items":"Tap + Add Field Item for a new field item, or ✎ Edit on any field item card.",
    others:"Tap + Add Other Icon for a new icon, or ✎ Edit on any Others card."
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
    ? title + " saved."
    : title + " is shown for this session, but local storage is full; backend save was still attempted.");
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
  state.heroType = "All";
  state.query = "";
  render();
  window.scrollTo(0, 0);
  showToast("Hero " + name + " added. Tap its card to open its guide profile.");
});


/* ---------- tambah item baru ---------- */
var addItemBack = document.getElementById("addItemBack");
var addItemForm = document.getElementById("addItemForm");
var addItemError = document.getElementById("addItemError");
var newItemStatRows = document.getElementById("newItemStatRows");
function addNewItemStatRow(key, value){
  var row = document.createElement("div");
  row.className = "stat-edit-row";
  var select = document.createElement("select");
  select.className = "edit-select";
  select.setAttribute("aria-label", "Stat type");
  STAT_TYPES.forEach(function(t){
    var option = document.createElement("option");
    option.value = t;
    option.textContent = t;
    select.appendChild(option);
  });
  select.value = STAT_TYPES.indexOf(key) !== -1 ? key : STAT_TYPES[0];
  var input = document.createElement("input");
  input.className = "edit-input";
  input.placeholder = "39%";
  input.setAttribute("aria-label", "Stat value");
  input.value = value || "";
  var remove = document.createElement("button");
  remove.className = "row-del";
  remove.type = "button";
  remove.textContent = "×";
  remove.setAttribute("aria-label", "Remove stat row");
  remove.addEventListener("click", function(){ row.remove(); });
  row.appendChild(select);
  row.appendChild(input);
  row.appendChild(remove);
  newItemStatRows.appendChild(row);
  return input;
}
function resetNewItemStatRows(){
  newItemStatRows.innerHTML = "";
  addNewItemStatRow("Basic Atk Dmg", "");
}
document.getElementById("addNewItemStat").addEventListener("click", function(){
  addNewItemStatRow("Basic Atk Dmg", "").focus();
});
function openAddItem(){
  addItemForm.reset();
  resetNewItemStatRows();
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
  var stats = Array.prototype.map.call(newItemStatRows.querySelectorAll(".stat-edit-row"), function(row){
    var key = row.querySelector("select").value;
    var value = cleanText(row.querySelector("input").value);
    return value ? { key: key, value: value, bonus: "", cls: clsForStat(key) } : null;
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
initRouter();
loadStoreFromBackend();
checkBackendSession();
