/* ISEKAI GATE Wiki — frontend data (snapshot from the Space preview).
   Images are hosted on Cloudinary (cloud fk0u6wco); this repo stores only
   URLs, never image binaries or embedded base64. Keys keep the old local
   file names so saved local edits migrate cleanly. */
var IMAGE_URLS = {
  "arian-art.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797398875/isekai-gate/heroes/arian/art.jpg",
  "arian-pixel.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797389499/isekai-gate/heroes/arian/pixel.jpg",
  "badge-archmage.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417740/isekai-gate/badges/archmage.jpg",
  "badge-chain-slash.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-chain-slash.jpg",
  "badge-eternity.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-eternity.jpg",
  "badge-hostile-intent.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-hostile-intent.jpg",
  "badge-thunderclap-flash.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-thunderclap-flash.jpg",
  "fangtian-build-14.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-14.jpg",
  "fangtian-build-base1.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-base1.jpg",
  "fangtian-build-base2.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-base2.jpg",
  "fangtian-build-base3.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-base3.jpg",
  "fangtian-build-base4.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-build-base4.jpg",
  "fangtian-build-mid1.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-build-mid1.jpg",
  "fangtian-build-mid2.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-build-mid2.jpg",
  "fangtian-halberd-icon.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-halberd-icon.jpg",
  "fangtian-screenshot.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797390430/isekai-gate/items/fangtian-halberd/screenshot.jpg",
  "figure-aram-rangers-blue.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417769/isekai-gate/frontend/figure-aram-rangers-blue.jpg",
  "figure-aram-rangers-green.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417769/isekai-gate/frontend/figure-aram-rangers-green.jpg",
  "figure-aram-rangers-purple.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417769/isekai-gate/frontend/figure-aram-rangers-purple.jpg",
  "figure-aram-rangers-red.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417770/isekai-gate/frontend/figure-aram-rangers-red.jpg",
  "figure-aram-rangers-yellow.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417770/isekai-gate/frontend/figure-aram-rangers-yellow.jpg",
  "figure-bandage.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417771/isekai-gate/frontend/figure-bandage.jpg",
  "figure-bounty-hunter.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417771/isekai-gate/frontend/figure-bounty-hunter.jpg",
  "figure-champion-belt.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417771/isekai-gate/frontend/figure-champion-belt.jpg",
  "figure-cheerleader.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-cheerleader.jpg",
  "figure-chicken.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-chicken.jpg",
  "figure-cleaner.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-cleaner.jpg",
  "figure-defense-soldier.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-defense-soldier.jpg",
  "figure-delivery.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-delivery.jpg",
  "figure-field-shovel.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-field-shovel.jpg",
  "figure-goddess-of-blessings.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-goddess-of-blessings.jpg",
  "figure-goddess-of-greed.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-goddess-of-greed.jpg",
  "figure-goddess-of-war.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417774/isekai-gate/frontend/figure-goddess-of-war.jpg",
  "figure-golden-spoon.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417774/isekai-gate/frontend/figure-golden-spoon.jpg",
  "figure-hero-landing.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-hero-landing.jpg",
  "figure-hero.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-hero.jpg",
  "figure-mathematician.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-mathematician.jpg",
  "figure-mr-ho.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-mr-ho.jpg",
  "figure-ninja.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-ninja.jpg",
  "figure-pickaxe.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-pickaxe.jpg",
  "figure-scientist.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-scientist.jpg",
  "figure-security-guard.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-security-guard.jpg",
  "figure-skateboard.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/figure-skateboard.jpg",
  "figure-surfing-joe.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/figure-surfing-joe.jpg",
  "figure-vault-keeper.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/figure-vault-keeper.jpg",
  "item-epic-01.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/item-epic-01.jpg",
  "item-epic-02.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417778/isekai-gate/frontend/item-epic-02.jpg",
  "item-epic-03.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417778/isekai-gate/frontend/item-epic-03.jpg",
  "item-epic-04.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417778/isekai-gate/frontend/item-epic-04.jpg",
  "item-epic-05.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417778/isekai-gate/frontend/item-epic-05.jpg",
  "item-epic-06.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417779/isekai-gate/frontend/item-epic-06.jpg",
  "item-legendary-01.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417779/isekai-gate/frontend/item-legendary-01.jpg",
  "item-legendary-02.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417779/isekai-gate/frontend/item-legendary-02.jpg",
  "item-legendary-03.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417780/isekai-gate/frontend/item-legendary-03.jpg",
  "item-legendary-04.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417780/isekai-gate/frontend/item-legendary-04.jpg",
  "item-legendary-05.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417780/isekai-gate/frontend/item-legendary-05.jpg",
  "item-legendary-06.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417780/isekai-gate/frontend/item-legendary-06.jpg",
  "item-legendary-07.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417781/isekai-gate/frontend/item-legendary-07.jpg",
  "item-legendary-08.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417781/isekai-gate/frontend/item-legendary-08.jpg",
  "item-legendary-09.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417781/isekai-gate/frontend/item-legendary-09.jpg",
  "item-legendary-10.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417781/isekai-gate/frontend/item-legendary-10.jpg",
  "item-legendary-11.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417782/isekai-gate/frontend/item-legendary-11.jpg",
  "item-legendary-12.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417782/isekai-gate/frontend/item-legendary-12.jpg",
  "item-legendary-13.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417782/isekai-gate/frontend/item-legendary-13.jpg",
  "item-legendary-14.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417783/isekai-gate/frontend/item-legendary-14.jpg",
  "item-legendary-15.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417783/isekai-gate/frontend/item-legendary-15.jpg",
  "item-legendary-16.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417784/isekai-gate/frontend/item-legendary-16.jpg",
  "item-legendary-17.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417784/isekai-gate/frontend/item-legendary-17.jpg",
  "item-legendary-18.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417784/isekai-gate/frontend/item-legendary-18.jpg",
  "item-legendary-19.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417784/isekai-gate/frontend/item-legendary-19.jpg",
  "item-legendary-20.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417785/isekai-gate/frontend/item-legendary-20.jpg",
  "item-legendary-21.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417785/isekai-gate/frontend/item-legendary-21.jpg",
  "item-legendary-22.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417785/isekai-gate/frontend/item-legendary-22.jpg",
  "item-legendary-23.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417785/isekai-gate/frontend/item-legendary-23.jpg",
  "item-legendary-24.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417786/isekai-gate/frontend/item-legendary-24.jpg",
  "item-legendary-25.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417786/isekai-gate/frontend/item-legendary-25.jpg",
  "item-legendary-26.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417786/isekai-gate/frontend/item-legendary-26.jpg",
  "item-legendary-27.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417786/isekai-gate/frontend/item-legendary-27.jpg",
  "item-legendary-28.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417787/isekai-gate/frontend/item-legendary-28.jpg",
  "item-legendary-29.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417787/isekai-gate/frontend/item-legendary-29.jpg",
  "item-legendary-30.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417787/isekai-gate/frontend/item-legendary-30.jpg",
  "item-legendary-31.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417787/isekai-gate/frontend/item-legendary-31.jpg",
  "item-legendary-32.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417788/isekai-gate/frontend/item-legendary-32.jpg",
  "item-legendary-33.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417788/isekai-gate/frontend/item-legendary-33.jpg",
  "item-legendary-34.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417789/isekai-gate/frontend/item-legendary-34.jpg",
  "item-legendary-35.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417789/isekai-gate/frontend/item-legendary-35.jpg",
  "item-legendary-36.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417790/isekai-gate/frontend/item-legendary-36.jpg",
  "item-legendary-37.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417790/isekai-gate/frontend/item-legendary-37.jpg",
  "item-legendary-38.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417790/isekai-gate/frontend/item-legendary-38.jpg",
  "item-legendary-39.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417790/isekai-gate/frontend/item-legendary-39.jpg",
  "item-legendary-40.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417791/isekai-gate/frontend/item-legendary-40.jpg",
  "item-normal-01.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417791/isekai-gate/frontend/item-normal-01.jpg",
  "item-normal-02.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417791/isekai-gate/frontend/item-normal-02.jpg",
  "item-normal-03.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417791/isekai-gate/frontend/item-normal-03.jpg",
  "item-normal-04.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417792/isekai-gate/frontend/item-normal-04.jpg",
  "item-normal-05.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417792/isekai-gate/frontend/item-normal-05.jpg",
  "item-normal-06.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417792/isekai-gate/frontend/item-normal-06.jpg",
  "item-piggy-bank.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417792/isekai-gate/frontend/item-piggy-bank.jpg",
  "item-rare-01.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417793/isekai-gate/frontend/item-rare-01.jpg",
  "item-rare-02.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417793/isekai-gate/frontend/item-rare-02.jpg",
  "item-rare-03.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417793/isekai-gate/frontend/item-rare-03.jpg",
  "item-rare-04.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417793/isekai-gate/frontend/item-rare-04.jpg",
  "item-rare-05.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417794/isekai-gate/frontend/item-rare-05.jpg",
  "item-rare-06.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417794/isekai-gate/frontend/item-rare-06.jpg",
  "item-rare-07.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417794/isekai-gate/frontend/item-rare-07.jpg",
  "item-rare-08.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417794/isekai-gate/frontend/item-rare-08.jpg",
  "item-rare-09.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417795/isekai-gate/frontend/item-rare-09.jpg",
  "item-rare-10.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417795/isekai-gate/frontend/item-rare-10.jpg",
  "item-rare-11.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417796/isekai-gate/frontend/item-rare-11.jpg",
  "item-rare-12.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417796/isekai-gate/frontend/item-rare-12.jpg",
  "narae-art.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797398876/isekai-gate/heroes/narae/art.jpg",
  "rune-mastery.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417796/isekai-gate/frontend/rune-mastery.jpg",
  "sion-art.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797388097/isekai-gate/heroes/sion/art.jpg",
  "sion-hero-info.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797388094/isekai-gate/heroes/sion/hero-info.jpg",
  "sion-pixel.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797388095/isekai-gate/heroes/sion/pixel.jpg",
  "sion-shot-badge-eternity.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417796/isekai-gate/frontend/sion-shot-badge-eternity.jpg",
  "sion-shot-rune-mastery.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417797/isekai-gate/frontend/sion-shot-rune-mastery.jpg",
  "sion-shot-runes.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417797/isekai-gate/frontend/sion-shot-runes.jpg",
  "sion-shot-skills.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417797/isekai-gate/frontend/sion-shot-skills.jpg",
  "sion-shot-skin-hero.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417798/isekai-gate/frontend/sion-shot-skin-hero.jpg",
  "sion-shot-skin-weapon.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417798/isekai-gate/frontend/sion-shot-skin-weapon.jpg",
  "sion-skin-blue-sea.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-blue-sea.jpg",
  "sion-skin-cherry-blossom.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-cherry-blossom.jpg",
  "sion-skin-commander.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-commander.jpg",
  "sion-skin-default.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-default.jpg",
  "sion-skin-general.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-skin-general.jpg",
  "sion-weapon-amethyst-blade.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-weapon-amethyst-blade.jpg",
  "sion-weapon-blue-moon.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-weapon-blue-moon.jpg",
  "sion-weapon-cherry-blossom-sword.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-weapon-cherry-blossom-sword.jpg",
  "sion-weapon-katana.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417801/isekai-gate/frontend/sion-weapon-katana.jpg",
  "sion-weapon-light-purple-parasol.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417801/isekai-gate/frontend/sion-weapon-light-purple-parasol.jpg",
  "sion-weapon-red-lotus.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417801/isekai-gate/frontend/sion-weapon-red-lotus.jpg",
  "tanya-art.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797398877/isekai-gate/heroes/tanya/art.jpg",
  "tippi-art.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797398879/isekai-gate/heroes/tippi/art.jpg",
  "war-gods-blade-build-11.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-11.jpg",
  "war-gods-blade-build-base1.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-base1.jpg",
  "war-gods-blade-build-base2.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-base2.jpg",
  "war-gods-blade-build-base3.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-base3.jpg",
  "war-gods-blade-build-center.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417803/isekai-gate/frontend/war-gods-blade-build-center.jpg",
  "war-gods-blade-build-left.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417803/isekai-gate/frontend/war-gods-blade-build-left.jpg",
  "war-gods-blade-build-right.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417803/isekai-gate/frontend/war-gods-blade-build-right.jpg",
  "war-gods-blade-icon.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797417804/isekai-gate/frontend/war-gods-blade-icon.jpg",
  "war-gods-blade-screenshot.jpg": "https://res.cloudinary.com/fk0u6wco/image/upload/v1797390730/isekai-gate/items/war-gods-blade/screenshot.jpg"
};

var HEROES = [
  { id:"tanya",   name:"Tanya",   rarity:"Legendary", tier:"T0", notFilled:true,
    art:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797398877/isekai-gate/heroes/tanya/art.jpg", artPos:"61% 0%", thumbPos:"61% 18%", galleryArt:true },
  { id:"narae",   name:"Narae",   rarity:"Legendary", tier:"T0", notFilled:true,
    art:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797398876/isekai-gate/heroes/narae/art.jpg", artPos:"68% 0%", thumbPos:"68% 18%", galleryArt:true },
  { id:"sion",    name:"Sion",    rarity:"Epic",   tier:"T0.5",
    guideTags:[{label:"Epic",cls:"epic"},{label:"Ulti",cls:"ulti"},{label:"Rooted Attack Melee",cls:"rooted-melee"}],
    role:"Damage Dealer", type:"Rooted Attack Melee",
    level:100, hp:"1650", atk:"225", speed:"Normal",
    skills:{ ba:{name:"Katana", value:"225"}, dash:{name:"Lightning", value:"450"}, ult:{name:"Infinite", value:"337,5"} },
    badges:[{name:"Eternity"},{name:"Archmage"},{name:"Hostile Intent", green:true}],
    skillDetails:[
      { cls:"ba", kind:"Basic Attack", name:"Katana", pct:"100%",
        desc:"Swing a katana to deal damage to enemies in front.",
        meta:[["Cooldown","0,8"]] },
      { cls:"dash", kind:"Dash", name:"Lightning", pct:"200%",
        desc:"Slash a straight line fast with a super-speed quick draw.",
        meta:[["Cooldown","0,8"],["Stacks / Charge Time","2 / 7,0"]] },
      { cls:"ult", kind:"Ultimate", name:"Infinite", pct:"150%",
        desc:"Attack a straight line many times in a row. Each time you attack, you find the nearest enemy again.",
        meta:[["Stacks / Charge Time","4 / 6,0"]] }
    ],
    badgeChoices:["chain-slash","thunderclap-and-flash","archmage","hostile-intent","eternity"],
    skinsHero:[
      { name:"Sion", note:"Default Skin", equipped:true, icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-default.jpg" },
      { name:"Cherry Blossom Sion", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-cherry-blossom.jpg" },
      { name:"Commander Sion", price:"3000", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-commander.jpg" },
      { name:"General Sion", price:"3000", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-skin-general.jpg" },
      { name:"Blue Sea Sion", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417799/isekai-gate/frontend/sion-skin-blue-sea.jpg" }
    ],
    skinsWeapon:[
      { name:"Katana", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417801/isekai-gate/frontend/sion-weapon-katana.jpg" },
      { name:"Cherry Blossom Sword", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-weapon-cherry-blossom-sword.jpg" },
      { name:"Blue Moon", price:"3000", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-weapon-blue-moon.jpg" },
      { name:"Red Lotus", price:"3000", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417801/isekai-gate/frontend/sion-weapon-red-lotus.jpg" },
      { name:"Amethyst Blade", equipped:true, icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417800/isekai-gate/frontend/sion-weapon-amethyst-blade.jpg" },
      { name:"Light Purple Parasol", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417801/isekai-gate/frontend/sion-weapon-light-purple-parasol.jpg" }
    ],
    runeRec:["mastery","left-handed","monster-hunter","boss-hunter"],
    shots:[
      { src:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417797/isekai-gate/frontend/sion-shot-skills.jpg", caption:"Sion skills — Katana, Lightning, Infinite (Lv.100)" },
      { src:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417798/isekai-gate/frontend/sion-shot-skin-hero.jpg", caption:"Sion hero skins" },
      { src:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417798/isekai-gate/frontend/sion-shot-skin-weapon.jpg", caption:"Sion weapon skins — Amethyst Blade equipped" },
      { src:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417796/isekai-gate/frontend/sion-shot-badge-eternity.jpg", caption:"Sion badges — Eternity equipped" },
      { src:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417797/isekai-gate/frontend/sion-shot-runes.jpg", caption:"Sion equipped runes" },
      { src:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417797/isekai-gate/frontend/sion-shot-rune-mastery.jpg", caption:"Mastery rune details Lv.11/20" }
    ],
    art:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797388097/isekai-gate/heroes/sion/art.jpg", pixel:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797388095/isekai-gate/heroes/sion/pixel.jpg", pixelPos:"50% 40%", info:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797388094/isekai-gate/heroes/sion/hero-info.jpg" },
  { id:"tippi",   name:"Tippi",   rarity:"Epic", tier:"T0.5", notFilled:true,
    art:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797398879/isekai-gate/heroes/tippi/art.jpg", artPos:"62% 0%", thumbPos:"62% 22%", galleryArt:true },
  { id:"arian",   name:"Arian",   rarity:"Epic",   tier:"T3",
    guideTags:[{label:"Epic",cls:"epic"},{label:"Basic Attack",cls:"ba"},{label:"Strafing Range",cls:"strafing-range"}],
    role:"Damage Dealer", type:"Strafing Range",
    art:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797398875/isekai-gate/heroes/arian/art.jpg", artPos:"58% 0%", thumbPos:"58% 18%", galleryArt:true,
    pixel:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797389499/isekai-gate/heroes/arian/pixel.jpg", pixelPos:"50% 30%" },
  { id:"carrot",  name:"Carrot",  rarity:"Epic",   tier:"T3", notFilled:true },
  { id:"bardrey", name:"Bardrey", rarity:"Rare",   tier:"T3", notFilled:true },
  /* roster lengkap dari screenshot menu Hero; rarity dari warna frame.
     Detail hero baru sengaja kosong (notFilled) untuk diisi editor —
     role, type, tier, stat, skill, badge, dan rune tidak dikarang.
     Ikon memakai inisial: crop kepala dari screenshot tidak bersih
     (medal/badge menimpa rambut dan ada angka level pribadi). */
  { id:"rumi",    name:"Rumi",    rarity:"Epic",        notFilled:true },
  { id:"miko",    name:"Miko",    rarity:"Rare",        notFilled:true },
  { id:"fla",     name:"Fla",     rarity:"Epic",        notFilled:true },
  { id:"mel",     name:"Mel",     rarity:"Epic",        notFilled:true },
  { id:"summer",  name:"Summer",  rarity:"Epic",        notFilled:true },
  { id:"windel",  name:"Windel",  rarity:"Rare",        notFilled:true },
  { id:"kanon",   name:"Kanon",   rarity:"Legendary",   notFilled:true },
  { id:"olivia",  name:"Olivia",  rarity:"Epic",        notFilled:true },
  { id:"rai",     name:"Rai",     rarity:"Rare",        notFilled:true },
  { id:"sheffer", name:"Sheffer", rarity:"Rare",        notFilled:true },
  { id:"zuo-ryu", name:"Zuo Ryu", rarity:"Legendary",   notFilled:true },
  { id:"player",  name:"Player",  rarity:"Player (MC)", tier:"MC", notFilled:true },
  { id:"gun-e",   name:"Gun.E",   rarity:"Epic",        notFilled:true },
  { id:"hez",     name:"Hez",     rarity:"Legendary",   notFilled:true },
  { id:"feiling", name:"Feiling", rarity:"Epic",        notFilled:true }
];
var MODES = {
  "gate-defense":"Gate Defense",
  "pinata-party":"Pinata Party",
  "boss-rush":"Boss Rush",
  "rift-raid":"Rift Raid"
};
/* badge pilihan Sion dari screenshot; equipped = yang dipakai Sion */
var BADGES = [
  { id:"chain-slash", name:"Chain Slash", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-chain-slash.jpg",
    desc:"Every 4th Basic Attack: attack 2 times." },
  { id:"thunderclap-and-flash", name:"Thunderclap and Flash", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-thunderclap-flash.jpg",
    desc:"When you Dash, you attack with lightning and deal 30% extra damage along the path." },
  { id:"archmage", name:"Archmage", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417740/isekai-gate/badges/archmage.jpg", sionEquipped:true,
    desc:"Ult Stacks +2" },
  { id:"hostile-intent", name:"Hostile Intent", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-hostile-intent.jpg", sionEquipped:true,
    desc:"When you defeat an enemy with Dash, Dash Cooldown -30%" },
  { id:"eternity", name:"Eternity", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417766/isekai-gate/frontend/badge-eternity.jpg", sionEquipped:true,
    desc:"Defeat an enemy with Ult: use Ult 1 more time(s) (max 3)" }
];
/* rune equipped Sion dari screenshot; efek Boss Hunter dari koreksi user */
var RUNES = [
  { id:"mastery", name:"Mastery", level:"Lv.11", rarity:"Legendary", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417796/isekai-gate/frontend/rune-mastery.jpg", sionEquipped:true,
    desc:"Mastery Lv.11/20 — Basic Attack Damage -33(+6,6)%, Dash Damage -33(+6,6)%, Ult CRIT Chance 33(+6,6)%, Ult CRIT Hit Damage 33(+6,6)% increase",
    total:"Equipped effect shown: Basic Attack Damage -65,74%, Dash Damage -65,74%, Ult CRIT Chance 65,74%, Ult CRIT Hit Damage 65,74% increase" },
  { id:"left-handed", name:"Left-Handed", level:"Lv.11", sionEquipped:true,
    desc:"Enhance the adjacent rune on the left by 33%" },
  { id:"monster-hunter", name:"Monster Hunter", level:"Lv.6", sionEquipped:true,
    desc:"Ult Damage to normal monsters +21%" },
  { id:"boss-hunter", name:"Boss Hunter", level:"Lv.6", sionEquipped:true,
    desc:"Ult Damage to boss +21%" }
];

/* figure dari screenshot menu Figure; efek Economy diisi editor sendiri */
var FIGURE_CATS = [
  { key:"special", label:"Special — Limited", hint:"Unique effects, obtained from the Figure gacha." },
  { key:"economy", label:"Economy", hint:"Effects are filled in by editors." },
  { key:"stat", label:"Stat Up", hint:"Figures that raise your hero's stats." },
  { key:"boss", label:"Boss Rush Reward", hint:"The Boss Rush reward Figure changes every time the mode resets; older Boss Rush Figures then enter the Figure gacha pool." }
];
/* legion & boss: isi dari backend store (data master game), kategori tetap di kode */
var LEGION_CATS = [
  { key:"grassland", label:"Dangerous Grassland", hint:"Chapter 1 legion monsters." },
  { key:"wasteland", label:"Wasteland", hint:"Chapter 2 legion monsters." },
  { key:"frozen", label:"Frozen Land", hint:"Chapter 3 legion monsters." },
  { key:"beach", label:"Safety First Beach", hint:"Chapter 4 legion monsters." },
  { key:"pinata", label:"Piñata Party", hint:"Piñata units from Piñata Party waves, including the special piñatas." }
];
var BOSS_CATS = [
  { key:"chapter", label:"Chapter Bosses", hint:"Bosses at the end of each chapter's defense waves. Grassland and Wasteland bosses also appear in Boss Rush." },
  { key:"elite", label:"Elite Bosses", hint:"Optional secret bosses behind the secret tunnel on Impossible and Nightmare." },
  { key:"rift", label:"Rift Raid Bosses", hint:"Endgame Rift Raid bosses." },
  { key:"pinata", label:"Piñata Party Boss", hint:"Kingnyata, the final-wave boss of Piñata Party." },
  { key:"bossrush", label:"Boss Rush Bosses", hint:"Elite pool bosses in waves 1–3 and final bosses in waves 4–6 of Boss Rush." }
];
var LEGION = [];
var BOSSES = [];
/* buff & field item: isi dari backend store (data master game), kategori tetap di kode */
var BUFF_CATS = [
  { key:"hero", label:"Hero Buffs", hint:"Buffs and states from hero skills and badges." },
  { key:"item", label:"Equip Item Buffs", hint:"Buffs granted by equip items (Epic and Legendary versions listed separately)." },
  { key:"boss", label:"Boss / Unit Buffs", hint:"Marks, pattern states, and debuffs from bosses and legion units." },
  { key:"figure", label:"Figure Buffs", hint:"Buffs granted by Figures." },
  { key:"status", label:"Status Effects", hint:"General status effects." }
];
var FIELD_CATS = [
  { key:"drops", label:"Currency & EXP Drops", hint:"Drops that grant EXP, Silver, or Gold when picked up." },
  { key:"pickups", label:"Pickups", hint:"Instant pickups found in the arena: speed, cooldown reset, heal, shield, and buff." },
  { key:"special", label:"Special Drops", hint:"Generic item/rune drops and boss-pattern pickups." }
];
var BUFFS = [];
var FIELD_ITEMS = [];
/* others: ikon/sprite lain dari file game, isi dari backend store */
var OTHER_CATS = [
  { key:"map-objects", label:"Map Objects", hint:"Interactive objects found on Gate Defense maps." },
  { key:"inventory", label:"Inventory Items", hint:"Icons for items and currencies held in the inventory." },
  { key:"profile-frame", label:"Profile Frames", hint:"Decorative frames for the player profile icon." },
  { key:"emoji", label:"Emojis", hint:"Hero and special chat emojis." },
  { key:"stat", label:"Stat Icons", hint:"Icons representing hero and item stats." },
  { key:"level-up", label:"Level-Up Rewards", hint:"Bonus choices offered when leveling up during a match." },
  { key:"rune-extra", label:"Legacy Rune Artwork", hint:"Icons and frames from the inactive legacy rune set." },
  { key:"buff-extra", label:"Extra Buff Icons", hint:"Buff icons not attached to a listed buff." },
  { key:"field-extra", label:"Extra Field Item Artwork", hint:"Field pickup sprite variants." }
];
var MAP_OBJECT_OTHERS = [
  { id:"other-map-objects-anvil", cat:"map-objects", key:"MapObject_2010", name:"Anvil", desc:"Forge station where equip items are bought and upgraded during a match.", source:"Gate Defense map object.", duration:"", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1798342591/isekai-gate/others/map-objects/anvil.png" },
  { id:"other-map-objects-jump-pad", cat:"map-objects", key:"MapObject_1040", name:"Jump Pad", desc:"Launches the hero across the map to reach another area.", source:"Gate Defense map object.", duration:"", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1798342592/isekai-gate/others/map-objects/jump-pad.png" },
  { id:"other-map-objects-jump-pad-coop", cat:"map-objects", key:"MapObject_1041", name:"Jump Pad (Co-op)", desc:"Co-op jump pad that needs all players to interact before it launches the team.", source:"Gate Defense map object.", duration:"", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1798342593/isekai-gate/others/map-objects/jump-pad-coop.png" },
  { id:"other-map-objects-chest-delivery-booth", cat:"map-objects", key:"MapObject_2030", name:"Chest Delivery Booth", desc:"Booth for delivering a treasure chest during a match.", source:"Gate Defense map object.", duration:"", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1798342595/isekai-gate/others/map-objects/chest-delivery-booth.png" },
  { id:"other-map-objects-healing-zone", cat:"map-objects", key:"MapObject_1000", name:"Healing Zone", desc:"Zone that restores HP while heroes stand inside it.", source:"Gate Defense map object.", duration:"", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1798342596/isekai-gate/others/map-objects/healing-zone.png" }
];
var OTHERS = [];
var FIGURES = [
  { id:"goddess-of-blessings", name:"Goddess of Blessings", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-goddess-of-blessings.jpg",
    desc:"At the start of the game, gain a bonus level up." },
  { id:"goddess-of-war", name:"Goddess of War", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417774/isekai-gate/frontend/figure-goddess-of-war.jpg",
    desc:"Adds Challenge Blessing to Level Up Blessings." },
  { id:"goddess-of-greed", name:"Goddess of Greed", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-goddess-of-greed.jpg",
    desc:"Adds Core Silver Blessing to Level Up Blessings." },
  { id:"aram-rangers-blue", name:"Aram Rangers Blue", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417769/isekai-gate/frontend/figure-aram-rangers-blue.jpg",
    desc:"Clear wave 1 and defeat its boss to drop a random item." },
  { id:"aram-rangers-purple", name:"Aram Rangers Purple", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417769/isekai-gate/frontend/figure-aram-rangers-purple.jpg",
    desc:"Clear wave 2 and defeat its boss to drop a random item." },
  { id:"aram-rangers-red", name:"Aram Rangers Red", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417770/isekai-gate/frontend/figure-aram-rangers-red.jpg",
    desc:"Clear wave 3 and defeat its boss to drop a random item." },
  { id:"aram-rangers-green", name:"Aram Rangers Green", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417769/isekai-gate/frontend/figure-aram-rangers-green.jpg",
    desc:"Clear wave 4 and defeat its boss to drop a random item." },
  { id:"aram-rangers-yellow", name:"Aram Rangers Yellow", cat:"special", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417770/isekai-gate/frontend/figure-aram-rangers-yellow.jpg",
    desc:"Clear wave 5 and defeat its boss to drop a random item." },
  { id:"golden-spoon", name:"Golden Spoon", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417774/isekai-gate/frontend/figure-golden-spoon.jpg", desc:"Not filled yet" },
  { id:"cleaner", name:"Cleaner", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-cleaner.jpg", desc:"Not filled yet" },
  { id:"hero-figure", name:"Hero", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-hero.jpg", desc:"Not filled yet" },
  { id:"field-shovel", name:"Field Shovel", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-field-shovel.jpg", desc:"Not filled yet" },
  { id:"bounty-hunter", name:"Bounty Hunter", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417771/isekai-gate/frontend/figure-bounty-hunter.jpg", desc:"Not filled yet" },
  { id:"champion-belt", name:"Champion Belt", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417771/isekai-gate/frontend/figure-champion-belt.jpg", desc:"Not filled yet" },
  { id:"vault-keeper", name:"Vault Keeper", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/figure-vault-keeper.jpg", desc:"Not filled yet" },
  { id:"security-guard", name:"Security Guard", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-security-guard.jpg", desc:"Not filled yet" },
  { id:"defense-soldier", name:"Defense Soldier", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-defense-soldier.jpg", desc:"Not filled yet" },
  { id:"delivery", name:"Delivery", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417773/isekai-gate/frontend/figure-delivery.jpg", desc:"Not filled yet" },
  { id:"pickaxe", name:"Pickaxe", cat:"economy", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-pickaxe.jpg", desc:"Not filled yet" },
  { id:"bandage", name:"Bandage", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417771/isekai-gate/frontend/figure-bandage.jpg",
    desc:"Out of combat, recover +1.1% of Max HP per second (base recovery is 2% per second)." },
  { id:"cheerleader", name:"Cheerleader", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-cheerleader.jpg",
    desc:"While not in combat near the Gate, recover 2.75% of Max HP per second (base Gate recovery is 7% per second)." },
  { id:"skateboard", name:"Skateboard", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/figure-skateboard.jpg", desc:"Not filled yet" },
  { id:"chicken", name:"Chicken", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417772/isekai-gate/frontend/figure-chicken.jpg", desc:"Not filled yet" },
  { id:"hero-landing", name:"Hero Landing", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-hero-landing.jpg", desc:"Not filled yet" },
  { id:"scientist", name:"Scientist", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-scientist.jpg",
    desc:"CRIT Chance +3.5%." },
  { id:"mathematician", name:"Mathematician", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-mathematician.jpg",
    desc:"CRIT Damage Amount +32.5% (base CRIT Damage is 150%)." },
  { id:"ninja", name:"Ninja", cat:"stat", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417776/isekai-gate/frontend/figure-ninja.jpg",
    desc:"Dodge Chance +3%." },
  { id:"mr-ho", name:"Mr.HO", cat:"boss", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417775/isekai-gate/frontend/figure-mr-ho.jpg",
    desc:"Raises the chance for a bonus level up to upgrade to 1–3 stars; higher stars give a bigger bonus. The chance is 5% at Lv.1 and rises to 25% at Lv.5." },
  { id:"surfing-joe", name:"Surfing Joe", cat:"boss", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417777/isekai-gate/frontend/figure-surfing-joe.jpg",
    desc:"Grants damage immunity for 0.2–1 second (Lv.1–5)." }
];
/* 8 tingkat: MC di atas T0, warna heat-1 (paling menyala) sampai
   heat-8 (biru gelap padam). Hero yang sudah ada dipertahankan apa adanya,
   Player masuk tier MC, tingkat baru mulai kosong untuk diisi editor. */
var TIER_ROWS = [
  { tier:"MC",   cls:"heat-1", ids:["player"], frames:["blue"] },
  { tier:"T0",   cls:"heat-2", ids:["tanya"], frames:["red"] },
  { tier:"T0.5", cls:"heat-3", ids:["sion","narae"], frames:["blue","red"] },
  { tier:"T1",   cls:"heat-4", ids:["sheffer","olivia","fla","rumi","tippi"],
    frames:["blue","red","yellow","blue","green"] },
  { tier:"T2",   cls:"heat-5", ids:["hez","kanon","zuo-ryu","feiling","carrot","rumi","summer","windel"],
    frames:["red","red","red","blue","green","red","red","red"] },
  { tier:"T3",   cls:"heat-6", ids:["arian","carrot","gun-e","mel","bardrey","miko","rai","rai","rai"],
    frames:["red","blue","red","yellow","red","green","green","blue","yellow"] },
  { tier:"T4",   cls:"heat-7", ids:[] },
  { tier:"T5",   cls:"heat-8", ids:[] }
];

/* hero tambahan dari tombol [+] — tersimpan di wiki-store backend */
var CUSTOM_KEY = "isekai-gate-custom-heroes-v1";
function cleanText(s){ return String(s == null ? "" : s).replace(/[<>&"]/g, "").trim(); }
function loadCustomHeroes(){
  try {
    var raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return [];
    var list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter(function(h){ return h && cleanText(h.name); }).map(function(h){
      return {
        id: cleanText(h.id) || ("custom-" + cleanText(h.name).toLowerCase().replace(/[^a-z0-9]+/g, "-")),
        name: cleanText(h.name),
        rarity: cleanText(h.rarity) || "Epic",
        tier: cleanText(h.tier),
        role: cleanText(h.role),
        type: cleanText(h.type),
        guideTags: Array.isArray(h.guideTags) ? h.guideTags.filter(function(t){ return t && cleanText(t.label); }).map(function(t){
          return { label: cleanText(t.label), cls: cleanText(t.cls).replace(/[^a-z-]/g, "") };
        }) : [],
        custom: true
      };
    });
  } catch (e) { return []; }
}
function saveCustomHeroes(){
  try {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(HEROES.filter(function(h){ return h.custom; })));
  } catch (e) { /* penyimpanan lokal tidak tersedia; hero tetap tampil selama sesi ini */ }
}
HEROES = HEROES.concat(loadCustomHeroes());


var ITEMS = [
  { id:"fangtian-halberd", name:"Fangtian Halberd", rarity:"Legendary", star:true,
    level:"+15 Max Level", price:"1900",
    icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-halberd-icon.jpg", screenshot:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797390430/isekai-gate/items/fangtian-halberd/screenshot.jpg",
    stats:[
      { key:"Basic Atk Dmg", value:"39%", cls:"stat-ba" },
      { key:"Dash Dmg", value:"195%", cls:"stat-dash" },
      { key:"Dash Haste", value:"57,6%", cls:"stat-dash" }
    ],
    passive:"After Dash, Move Speed +30% for 3s and deal area damage in a wider area around you equal to 160% of Basic Attack Damage Amount",
    combineStats:[
      { key:"Basic Atk Dmg", parts:["20%","19%"] },
      { key:"Dash Dmg", parts:["100%","95%"] },
      { key:"Dash Haste", parts:["30%","27,6%"] }
    ],
    /* pohon bersarang: tiap node boleh punya anak berapa pun, maksimal 4 */
    build:{ name:"Fangtian Halberd", level:"+14", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-14.jpg", children:[
      { name:"Not filled yet", level:"+12", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-build-mid1.jpg", children:[
        { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-base1.jpg" },
        { name:"Not filled yet", level:"+12", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-base2.jpg" }
      ] },
      { name:"Not filled yet", level:"+12", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-build-mid2.jpg", children:[
        { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417767/isekai-gate/frontend/fangtian-build-base3.jpg" },
        { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417768/isekai-gate/frontend/fangtian-build-base4.jpg" }
      ] }
    ] } },
  { id:"war-gods-blade", name:"War God's Blade", rarity:"Legendary", star:true,
    level:"+14", price:"1900", progress:"29/81",
    icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417804/isekai-gate/frontend/war-gods-blade-icon.jpg", screenshot:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797390730/isekai-gate/items/war-gods-blade/screenshot.jpg",
    stats:[
      { key:"Basic Atk Dmg", value:"37,6%", bonus:"0,8%", cls:"stat-ba" },
      { key:"Atk Speed", value:"55,2%", bonus:"1,2%" },
      { key:"Dash Dmg", value:"94%", bonus:"2%", cls:"stat-dash" },
      { key:"Ult Dmg", value:"131,6%", bonus:"2,8%", cls:"stat-ult" },
      { key:"CRIT Rate", value:"20%" }
    ],
    passive:"For each Basic Attack: Move Speed +4%, CRIT Damage Amount +3% (Up to 25 times)",
    combineStats:[
      { key:"Basic Atk Dmg", parts:["19,2%","18,4%","0,8%"] },
      { key:"Atk Speed", parts:["28,8%","26,4%","1,2%"] },
      { key:"Dash Dmg", parts:["48%","46%","2%"] },
      { key:"Ult Dmg", parts:["67,2%","64,4%","2,8%"] }
    ],
    /* 3 cabang, cabang tengah bercabang lagi jadi 3 bahan */
    build:{ name:"War God's Blade", level:"+11", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-11.jpg", children:[
      { name:"Not filled yet", level:"+13", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417803/isekai-gate/frontend/war-gods-blade-build-left.jpg" },
      { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417803/isekai-gate/frontend/war-gods-blade-build-center.jpg", children:[
        { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-base1.jpg" },
        { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-base2.jpg" },
        { name:"Not filled yet", level:"+15", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417802/isekai-gate/frontend/war-gods-blade-build-base3.jpg" }
      ] },
      { name:"Not filled yet", level:"+13", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417803/isekai-gate/frontend/war-gods-blade-build-right.jpg" }
    ] } }
];


/* Daftar item dari screenshot Items: ikon terlihat utuh per rarity,
   nama/stat/passive masih polosan untuk diisi editor. Fangtian Halberd
   dan War God's Blade memakai data yang sudah ada di posisi ikonnya,
   tidak diduplikat. Piggy Bank (Epic) dari screenshot detailnya. */
function blankItem(id, rarity){
  return { id:id, name:"Not filled yet", rarity:rarity,
    icon:IMAGE_URLS["item-"+id+".jpg"] || "", stats:[], passive:"" };
}
function blankItemRange(prefix, from, to, rarity){
  var list = [];
  for (var i=from;i<=to;i++) list.push(blankItem(prefix+"-"+(i<10?"0":"")+i, rarity));
  return list;
}
var NAMED_ITEMS = {};
ITEMS.forEach(function(it){ NAMED_ITEMS[it.id] = it; });
ITEMS = [].concat(
  blankItemRange("legendary", 1, 31, "Legendary"),
  [NAMED_ITEMS["war-gods-blade"]],
  blankItemRange("legendary", 32, 35, "Legendary"),
  [NAMED_ITEMS["fangtian-halberd"]],
  blankItemRange("legendary", 36, 40, "Legendary"),
  [{ id:"piggy-bank", name:"Piggy Bank", rarity:"Epic", price:"500",
     icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797417792/isekai-gate/frontend/item-piggy-bank.jpg", stats:[],
     passive:"After buying the Piggy Bank, gain 800 Silver after 80 kills" }],
  blankItemRange("epic", 1, 6, "Epic"),
  blankItemRange("rare", 1, 12, "Rare"),
  blankItemRange("normal", 1, 6, "Normal")
);

/* Sanitise image sources from local edits. Images live on Cloudinary and
   only their URLs are stored in this repo — never binary files and never
   embedded base64 payloads. A runtime data:/blob: value can only come from
   an editor upload in this browser (already converted to WebP, except
   splash art) while the backend upload endpoint is not connected yet.
   Old preview paths like "assets/item-....jpg" migrate via IMAGE_URLS. */
function cleanIconSrc(v){
  v = String(v == null ? "" : v).trim();
  if (/^https:\/\//.test(v)) return v;
  if (v.indexOf("data:") === 0 || v.indexOf("blob:") === 0) return v;
  var m = v.match(/^assets\/([A-Za-z0-9._-]+)$/);
  if (m && IMAGE_URLS[m[1]]) return IMAGE_URLS[m[1]];
  return "";
}
function cleanTree(node, depth){
  if (!node || typeof node !== "object" || depth > 6) return null;
  var kids = Array.isArray(node.children) ? node.children.slice(0, 4) : [];
  return {
    name: cleanText(node.name) || "Not filled yet",
    level: cleanText(node.level),
    icon: cleanIconSrc(node.icon),
    children: kids.map(function(k){ return cleanTree(k, depth + 1); }).filter(function(k){ return k; })
  };
}
function cleanStats(list){
  if (!Array.isArray(list)) return [];
  return list.filter(function(st){ return st && cleanText(st.key); }).map(function(st){
    return { key: cleanText(st.key), value: cleanText(st.value), bonus: cleanText(st.bonus), cls: clsForStat(st.key) };
  });
}
function cleanCombine(list){
  if (!Array.isArray(list)) return [];
  return list.filter(function(c){ return c && cleanText(c.key) && Array.isArray(c.parts); }).map(function(c){
    return { key: cleanText(c.key), parts: c.parts.map(cleanText).filter(function(x){ return x; }) };
  }).filter(function(c){ return c.parts.length; });
}
function clsForStat(key){
  key = String(key || "").toLowerCase();
  if (key.indexOf("basic") !== -1) return "stat-ba";
  if (key.indexOf("dash") !== -1) return "stat-dash";
  if (key.indexOf("ult") !== -1) return "stat-ult";
  return "";
}

/* item tambahan dari tombol [+] di Items — tersimpan di wiki-store backend */
var CUSTOM_ITEM_KEY = "isekai-gate-custom-items-v1";
function loadCustomItems(){
  try {
    var raw = localStorage.getItem(CUSTOM_ITEM_KEY);
    if (!raw) return [];
    var list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter(function(it){ return it && cleanText(it.name); }).map(function(it){
      return {
        id: cleanText(it.id) || ("custom-item-" + cleanText(it.name).toLowerCase().replace(/[^a-z0-9]+/g, "-")),
        name: cleanText(it.name),
        rarity: cleanText(it.rarity) || "Normal",
        level: cleanText(it.level),
        price: cleanText(it.price),
        star: !!it.star,
        progress: cleanText(it.progress),
        icon: cleanIconSrc(it.icon),
        screenshot: cleanIconSrc(it.screenshot),
        stats: cleanStats(it.stats),
        passive: String(it.passive == null ? "" : it.passive).trim().slice(0, 1200),
        combineStats: cleanCombine(it.combineStats),
        build: cleanTree(it.build, 0),
        custom: true
      };
    });
  } catch (e) { return []; }
}
function saveCustomItems(){
  try {
    localStorage.setItem(CUSTOM_ITEM_KEY, JSON.stringify(ITEMS.filter(function(it){ return it.custom; })));
  } catch (e) { /* penyimpanan lokal tidak tersedia; item tetap tampil selama sesi ini */ }
}
ITEMS = ITEMS.concat(loadCustomItems());

/* afiliasi hero per item dari tombol [+] bagian 4 — tersimpan di wiki-store backend */
var AFFIL_KEY = "isekai-gate-item-heroes-v1";
function loadItemHeroes(){
  try {
    var raw = localStorage.getItem(AFFIL_KEY);
    if (!raw) return {};
    var map = JSON.parse(raw);
    if (!map || typeof map !== "object" || Array.isArray(map)) return {};
    var clean = {};
    Object.keys(map).forEach(function(itemId){
      if (Array.isArray(map[itemId])) {
        clean[cleanText(itemId)] = map[itemId].map(cleanText).filter(function(id, i, arr){
          return id && arr.indexOf(id) === i;
        });
      }
    });
    return clean;
  } catch (e) { return {}; }
}
var ITEM_HEROES = loadItemHeroes();
function saveItemHeroes(){
  try {
    localStorage.setItem(AFFIL_KEY, JSON.stringify(ITEM_HEROES));
  } catch (e) { /* penyimpanan lokal tidak tersedia; pilihan tetap tampil selama sesi ini */ }
  if (typeof persistStore === "function") persistStore();
}
function affiliatedHeroes(itemId){
  return (ITEM_HEROES[itemId] || []).map(heroById).filter(function(h){ return h; });
}


/* hasil edit inline per item — tersimpan di wiki-store backend;
   versi Vercel nanti ikonnya upload Cloudinary dan datanya ke Sheet */
var ITEM_EDIT_KEY = "isekai-gate-item-edits-v1";
function loadItemEdits(){
  try {
    var raw = localStorage.getItem(ITEM_EDIT_KEY);
    if (!raw) return {};
    var map = JSON.parse(raw);
    return (map && typeof map === "object" && !Array.isArray(map)) ? map : {};
  } catch (e) { return {}; }
}
var ITEM_EDITS = loadItemEdits();
ITEMS.forEach(function(it){
  var ed = ITEM_EDITS[it.id];
  if (!ed || typeof ed !== "object") return;
  if (cleanText(ed.name)) it.name = cleanText(ed.name);
  if (["Legendary","Epic","Rare","Normal"].indexOf(ed.rarity) !== -1) it.rarity = ed.rarity;
  it.level = cleanText(ed.level);
  it.price = cleanText(ed.price);
  if (cleanIconSrc(ed.icon)) it.icon = cleanIconSrc(ed.icon);
  it.stats = cleanStats(ed.stats);
  it.passive = String(ed.passive == null ? "" : ed.passive).trim().slice(0, 1200);
  if (Array.isArray(ed.combineStats)) it.combineStats = cleanCombine(ed.combineStats);
  it.build = cleanTree(ed.build, 0);
});
function saveItemEdit(it){
  ITEM_EDITS[it.id] = {
    name: it.name, rarity: it.rarity, level: it.level, price: it.price, icon: cleanIconSrc(it.icon),
    stats: it.stats, passive: it.passive,
    combineStats: it.combineStats || [], build: it.build || null
  };
  try {
    localStorage.setItem(ITEM_EDIT_KEY, JSON.stringify(ITEM_EDITS));
    return true;
  } catch (e) { return false; }
}

/* hasil edit tombol Edit di halaman hero & guide — tersimpan di wiki-store backend */
var HERO_EDIT_KEY = "isekai-gate-hero-edits-v1";
var GUIDE_EDIT_KEY = "isekai-gate-guide-edits-v1";
function loadEditMap(key){
  try {
    var raw = localStorage.getItem(key);
    if (!raw) return {};
    var map = JSON.parse(raw);
    return (map && typeof map === "object" && !Array.isArray(map)) ? map : {};
  } catch (e) { return {}; }
}
var HERO_EDITS = loadEditMap(HERO_EDIT_KEY);
var GUIDE_EDITS = loadEditMap(GUIDE_EDIT_KEY);
function applyHeroEdit(h, ed){
  if (cleanText(ed.name)) h.name = cleanText(ed.name);
  if (["Legendary","Epic","Rare","Player (MC)"].indexOf(ed.rarity) !== -1) {
    h.rarity = ed.rarity;
    if (Array.isArray(h.guideTags)) h.guideTags = h.guideTags.map(function(t){
      return ["legendary","epic","rare","player"].indexOf(t.cls) !== -1
        ? { label: ed.rarity, cls: rarityClass(ed.rarity) } : t;
    });
  }
  if (typeof ed.role === "string") h.role = cleanText(ed.role);
}
HEROES.forEach(function(h){
  var ed = HERO_EDITS[h.id];
  if (ed && typeof ed === "object") applyHeroEdit(h, ed);
});
function saveEditMap(key, map){
  try { localStorage.setItem(key, JSON.stringify(map)); return true; }
  catch (e) { return false; }
}

/* ---------- konten guide terstruktur: tiap bagian/paragraf/bullet/tabel
   bisa diedit editor di lembar halaman. **teks** = tebal,
   [[epic:Epic]] = swatch warna + label. ---------- */
function gSec(title, blocks){ return { title:title, blocks:blocks }; }
function gP(text){ return { t:"p", text:text }; }
function gH(text){ return { t:"h3", text:text }; }
function gUl(items){ return { t:"ul", items:items }; }
function gTable(head, rows){ return { t:"table", head:head, rows:rows }; }
function gLinks(items){ return { t:"links", items:items.map(function(x){ return { label:x[0], page:x[1] }; }) }; }
function gCallout(text){ return { t:"callout", text:text }; }

var GUIDES = {
  introduction: {
    title:"Introduction to the Game",
    desc:"Everything a new player needs to know about ISEKAI GATE: game modes, Gate Defense, heroes and their stats, currency, character progression, and how combat works.",
    updated:"December 16, 2026",
    sections:[
      gSec("Overview", [
        gP("**ISEKAI GATE** is built around **Gate Defense**, the standard game mode: a team of heroes holds the Gate against waves of monsters. This introduction focuses on Gate Defense, since it is where heroes, items, badges, runes, and figures all come together."),
        gTable(["Mode","What it is"], [
          ["Gate Defense","The standard mode. Three players defend the Gate through alternating farming and defense waves."],
          ["Pinata Party","A side mode with limited weekly entries."],
          ["Boss Rush","A side mode with limited weekly entries. Its reward Figure changes every time the mode resets."],
          ["Rift Raid","An endgame rank challenge with no rewards — played for rank."]
        ])
      ]),
      gSec("Gate Defense", [
        gH("Team Setup"),
        gUl([
          "Gate Defense is played by **3 players**. You can form your own party or use matchmaking and let the system build the party.",
          "Each player brings **1 hero**. Duplicate heroes are allowed — the team composition is completely free.",
          "If nobody joins matchmaking within **20 seconds**, you are paired with **2 bots**.",
          "Players can still join a match in progress during **wave 1 and wave 2**."
        ]),
        gH("Difficulty"),
        gTable(["Difficulty","Notes"], [
          ["Normal","The entry difficulty."],
          ["Hard","A step up from Normal."],
          ["Impossible","A secret tunnel appears in defense wave 4."],
          ["Nightmare","The highest difficulty. A secret tunnel appears in defense wave 4."]
        ]),
        gH("The Secret Tunnel and Secret Boss"),
        gP("On **Impossible** and **Nightmare**, a **secret tunnel** appears during **defense wave 4**. One player can enter it to fight the **secret boss** while the other two keep defending the Gate. Once the defense-wave boss is defeated, the two defenders can also come and help with the secret boss."),
        gP("Defeating the secret boss rewards an item — for example **The Z Claw** (All Damage Amount Dealt +20%) — along with Silver, extra EXP, and bonus Gold for the match."),
        gTable(["Nightmare, 6 stamina, all clear","Gold","Hero Mastery"], [
          ["Without defeating the secret boss","750","1,550"],
          ["With the secret boss defeated","900","2,550"]
        ])
      ]),
      gSec("Heroes", [
        gP("Every hero has a **rarity**, a **type**, and three skills: **Basic Attack**, **Dash**, and **Ultimate**. Colors are used consistently across the game and this wiki."),
        gH("Rarity"),
        gTable(["Rarity","Color"], [
          ["[[epic:Epic]]","Orange"],
          ["[[rare:Rare]]","Blue"],
          ["[[legendary:Legendary]]","Pale glowing purple"],
          ["[[player:Player (MC)]]","Brown"]
        ]),
        gH("Type"),
        gTable(["Type","Color"], [
          ["[[range:Range]]","Sky blue"],
          ["[[melee:Melee]]","Red-orange"],
          ["[[strafing-melee:Strafing Melee]]","Magenta pink"],
          ["[[strafing-range:Strafing Range]]","Teal"],
          ["[[rooted-melee:Rooted Attack Melee]]","Gold"],
          ["[[rooted-range:Rooted Attack Range]]","Violet"],
          ["[[hybrid:Hybrid]]","Pink-violet"]
        ]),
        gH("Skills"),
        gTable(["Skill","Color"], [
          ["[[ba:Basic Attack]]","Red"],
          ["[[dash:Dash]]","Green"],
          ["[[ult:Ultimate]]","Blue"]
        ]),
        gLinks([["Browse Heroes →","heroes"],["Tier List →","tierlist"]])
      ]),
      gSec("Hero Stats", [
        gP("These are the base stats every hero is built from. Leveling up raises Base HP and Base ATK; badges, runes, items, and figures add on top of them."),
        gTable(["Stat","Notes"], [
          ["Base Attack","The hero's base attack power. Skill damage is based on it."],
          ["Base HP","The hero's base health."],
          ["Base Speed","Shown as a label only: Slow, Normal, Fast, or Very Fast."],
          ["Crit Chance","Base 2.25%."],
          ["Crit Damage","Base 150%."],
          ["Haste","Base 100%. Higher Haste reduces skill cooldowns."],
          ["Evasion","Chance to evade enemy attacks."],
          ["Base Healing","Out of combat, recover 2% of Max HP per second."],
          ["Healing at Gate","While not in combat near the Gate, recover 7% of Max HP per second."]
        ])
      ]),
      gSec("Currency", [
        gTable(["Currency","Used for","Where it comes from"], [
          ["Gold","Upgrading heroes and items.","The Pass, ISEKAI Summon, and quests."],
          ["Gems","Spending in the Shop.","Summon rewards, or bought with cash."],
          ["Seal","Costumes.","The Pass."],
          ["Figure Ticket","Figure Draw (Figure gacha).","The Shop and the Pass."],
          ["Silver","Buying items during a match.","Earned in-match by killing monsters and defending the Gate."],
          ["EXP Book","Leveling up heroes, together with Gold.","Sometimes sold in the Shop for Gold; also from gacha, as a fallback when you pull a hero you already own, and from events."]
        ]),
        gH("Stamina"),
        gP("Stamina is spent to claim the **Gold and summon scroll rewards** after finishing a match. You can keep playing without stamina, but then you receive no Gold and no scrolls. Rewards scale with the stamina spent:"),
        gTable(["Stamina spent","Reward"], [
          ["6 stamina","100% of the reward"],
          ["4 stamina","66% of the reward"],
          ["2 stamina","33% of the reward"]
        ]),
        gUl([
          "Stamina refills by **2 every 90 minutes**.",
          "The free-to-play stamina pool caps at **30**.",
          "The **ARAM Pass** (battle pass) raises the stamina pool cap, speeds up regeneration, and removes ads. There are 5 optional ad placements; Pass owners can claim those rewards without watching the ads."
        ]),
        gH("Hero Mastery"),
        gP("**Hero Mastery** is a per-hero reward track: the more you play a hero, the more mastery they earn and the more rewards unlock along the track. Your account profile also shows your **3 heroes with the highest mastery**, so other players can see which heroes you main.")
      ]),
      gSec("Character Progression", [
        gP("There are five ways to raise a hero: **Level Up**, **Runes**, **Badges**, **Item Enhance**, and **Figures**."),
        gH("1. Level Up"),
        gP("Leveling up a hero with EXP Books and Gold raises their **Base HP** and **Base ATK**. It also unlocks rune slots (see below)."),
        gH("2. Runes"),
        gP("Rune slots unlock at hero level **10, 20, 40, 50, 70, 80, and 100** — **7 slots** in total. The **color of each tile** affects the bonus stats produced by the rune placed on it. You can reroll tile colors, and lock tiles so their color stays while the rest reroll:"),
        gTable(["Tile color reroll","Cost"], [
          ["Normal roll (no locks)","500 Gold"],
          ["Lock 1 tile","1,500 Gold"],
          ["Lock 2 tiles","4,500 Gold"],
          ["Lock 3 tiles (maximum)","13,500 Gold"]
        ]),
        gH("3. Badges"),
        gP("Badges can be **bought with Gold** or obtained from the **gacha**. If the gacha gives you a duplicate badge, it falls back into **Gold equal to that badge's price**."),
        gH("4. Item Enhance"),
        gP("Items start at **+0** and can be enhanced up to **+15**; every plus raises the item's stats. The enhancement material comes from playing **Gate Defense**."),
        gH("5. Figures"),
        gP("Figures come in four kinds:"),
        gTable(["Figure kind","What it does"], [
          ["Special (Limited)","Unique effects, obtained from the Figure gacha — the three Goddesses and the five Aram Rangers."],
          ["Economy","Figures that help your in-match economy, from Golden Spoon to Pickaxe."],
          ["Stat Up","Figures that raise hero stats, such as Scientist (CRIT Chance) and Ninja (Dodge Chance)."],
          ["Boss Rush Reward","Reward Figures from Boss Rush, such as Mr.HO and Surfing Joe. They rotate when the mode resets, and older ones enter the Figure gacha pool."]
        ]),
        gLinks([["Runes →","runes"],["Badges →","badges"],["Items →","items"],["Figures →","figures"]])
      ]),
      gSec("Combat", [
        gP("Combat is **fully manual**: you move with a **joystick**, and Basic Attack, Dash, and Ultimate are all triggered by hand. There is no auto-play."),
        gH("Wave Structure"),
        gP("One Gate Defense match runs **6 rounds** of a farming wave followed by a defense wave — **12 waves** in total."),
        gTable(["Wave","What happens"], [
          ["Farming wave","Farm monsters and Silver. If you die, you auto-respawn — unlimited times."],
          ["Defense wave","Defend the Gate. If you die, you stay dead for the rest of the wave; if your teammates clear it, you revive and return for the next farming wave."]
        ]),
        gH("The Gate"),
        gP("The Gate has its own **HP**. If the Gate's HP reaches **0, the game is over** — protecting it during defense waves matters more than chasing kills."),
        gH("Bonus Level Up"),
        gP("Leveling up during a match lets you pick a **bonus level up** choice:"),
        gUl(["Basic Attack Damage Up","Dash Damage Up","Ultimate Damage Up","HP Up"]),
        gP("Some Figures change these choices — Goddess of Blessings grants a bonus level up at the start of the game, Goddess of War adds a random item option, and Goddess of Greed adds a Silver option."),
        gCallout("**Silver and the in-match Shop:** Silver earned from killing monsters and defending the Gate is spent during the match to buy items, so farming well in the early waves sets up your build for the later defense waves.")
      ]),
      gSec("Login Reward", [
        gP("Logging in on consecutive days earns **attendance rewards**. There is a regular 7-day attendance board that repeats, and special event boards during seasonal events."),
        gH("Daily Attendance (7 days, repeatable)"),
        gTable(["Day","Reward"], [
          ["Day 1","ISEKAI Scroll x30"],
          ["Day 2","Figure Ticket x1"],
          ["Day 3","Gold x1,500"],
          ["Day 4","ISEKAI Scroll x60"],
          ["Day 5","EXP Book x50"],
          ["Day 6","Gold x1,500"],
          ["Day 7","Figure Ticket x3"]
        ]),
        gH("Happy New Year Attendance (Season 10 event)"),
        gP("During the Season 10 winter event (**December 24, 2026 \u2013 January 21, 2027**), tap the **Christmas tree in the Rented Room** to open the special Attendance Event board. Rewards are earned based on the number of days logged in during the event, up to 16 days:"),
        gTable(["Day","Reward"], [
          ["Day 1","Gold x5,000"],
          ["Day 2","EXP Book x200"],
          ["Day 3","Figure Ticket x5"],
          ["Day 4","ISEKAI Scroll x150"],
          ["Day 5","Energy Drink x5"],
          ["Day 6","Gold x5,000"],
          ["Day 7","EXP Book x200"],
          ["Day 8","Rune Key x3"],
          ["Day 9","Gold x5,000"],
          ["Day 10","EXP Book x200"],
          ["Day 11","ISEKAI Scroll x75"],
          ["Day 12","Free Gems x500"],
          ["Day 13","Energy Drink x5"],
          ["Day 14","Gold x5,000"],
          ["Day 15","ISEKAI Scroll x75"],
          ["Day 16","Random Legendary Rune x1"],
          ["Full Attendance","Legendary Rune Selection x1"]
        ]),
        gLinks([["Events \u2192","about:events"]])
      ])
    ]
  },
  "mode:gate-defense": {
    title:"Gate Defense",
    desc:"The standard mode of ISEKAI GATE: 3 players defend the Gate through alternating farming and defense waves.",
    sections:[
      gSec("About Gate Defense", [
        gP("**Gate Defense** is played by **3 players**, in a party you form yourself or through matchmaking. Each player brings **1 hero**, and duplicate heroes are allowed."),
        gUl([
          "One match runs **6 rounds** of a farming wave followed by a defense wave — **12 waves** in total.",
          "Farming wave: if you die, you auto-respawn, unlimited times.",
          "Defense wave: if you die, you stay dead for the rest of the wave; clear it with your teammates and you revive for the next farming wave.",
          "The Gate has its own **HP** — if it reaches **0, the game is over**."
        ])
      ]),
      gSec("Difficulty", [
        gTable(["Difficulty","Notes"], [
          ["Normal","The entry difficulty."],
          ["Hard","A step up from Normal."],
          ["Impossible","A secret tunnel appears in defense wave 4."],
          ["Nightmare","The highest difficulty. A secret tunnel appears in defense wave 4."]
        ]),
        gP("On **Impossible** and **Nightmare**, one player can enter the **secret tunnel** in defense wave 4 to fight the **secret boss** while the other two defend the Gate.")
      ]),
      gSec("Secret Basement Boss", [
        gP("On **Impossible** and **Nightmare** difficulty, a **secret boss** hides in the cellar (basement) under the map. It is the same boss on both difficulties, and it only appears in **wave 4** — if you miss it, it does not respawn. Tap the cards below to see the boss and its reward."),
        { t:"entityCards", items:[
          { kind:"custom", id:"optional-boss-gate", label:"Entrance gate", name:"Cellar Planks", icon:"https://res.cloudinary.com/fk0u6wco/image/upload/v1798341600/isekai-gate/modes/optional-boss-gate-planks.png",
            rows:[["HP (Impossible)","18,000"],["HP (Nightmare)","64,800"],["Planks","3 — one per player"],["Disappears","About 30 seconds after the wave starts"]],
            desc:"Wooden planks nailed over the cellar entrance. Destroy your own plank to open the way in; bots do not have a plank." },
          { kind:"boss", id:"unit-60190", label:"Secret boss" },
          { kind:"item", id:"item-49000", label:"Reward" }
        ] },
        gUl([
          "The cellar entrance is blocked by **3 planks**, one for each player; bots do not have a plank. Destroy your plank to open the way in. Each plank has **18,000 HP** on Impossible and **64,800 HP** on Nightmare.",
          "Planks disappear about **30 seconds** after the wave starts if they are not destroyed, so do not wait too long.",
          "Only **1 player** can enter while the wave is not cleared yet. The other two keep defending the Gate.",
          "Once the wave is finished, your teammates can enter the cellar and help you finish the boss."
        ]),
        gP("**Strategy:** the player who enters should survive and hold out until the other two can join in to kill the boss together. With a decent build, the boss can also be killed relatively quickly solo."),
        gP("Clearing the secret boss rewards **The Z Claw**, the shell-like item that **increases all damage dealt by 20%**, plus **200 Silver**. A second boss appears in wave 6; a full clear gives about **2,000 XP**, or **4,225 XP** with double XP."),
        gCallout("Community-sourced info — corrections from editors are welcome.")
      ])
    ]
  },
  "mode:pinata-party": {
    title:"Pinata Party", desc:"Not filled yet",
    sections:[ gSec("About Pinata Party", [ gP("Not filled yet") ]) ]
  },
  "mode:boss-rush": {
    title:"Boss Rush", desc:"Not filled yet",
    sections:[ gSec("About Boss Rush", [
      gP("Not filled yet"),
      gP("The Boss Rush reward Figure changes every time the mode resets; older Boss Rush Figures then enter the Figure gacha pool.")
    ]) ]
  },
  "mode:rift-raid": {
    title:"Rift Raid", desc:"Not filled yet",
    sections:[ gSec("About Rift Raid", [
      gP("An endgame rank challenge with no rewards — played for rank.")
    ]) ]
  }
  ,
  "aram-pass": {
    title:"Aram Pass",
    desc:"The ISEKAI GATE season pass: Free, Aram Pass, and Aram Pass+ tracks over 30 levels — benefits, stamina bonus, pass quests, every level reward, and the pass skins by season.",
    cover:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797447544/isekai-gate/gallery/w7zzpxmyfmeytl2zavci.webp",
    sections:[
      { title:"What Is the Aram Pass?", image:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797543609/isekai-gate/aram-pass/aram-pass-grades.jpg", blocks:[
        gP("The **Aram Pass** is the season pass of ISEKAI GATE. During the season, you can get various items and benefits by raising your **Pass Level** (max **30**) with Pass progress from quests and gameplay."),
        gTable(["Track","What it is"], [
          ["Free","Everyone progresses on the free track and claims its reward at each level."],
          ["Aram Pass","The paid pass. Unlocks the Aram Pass reward column and the Pass Benefits below."],
          ["Aram Pass+","The upgraded pass. Adds **Pass progress +3,000** right away, the second Pass Skin, and bigger rewards at the top levels. You can also upgrade from Aram Pass to Aram Pass+ later."]
        ]),
        gP("Season 9 example prices shown in-game: **Aram Pass 109,000 IDR** and **Aram Pass+ 159,000 IDR**. Prices vary by region, and the pass is non-refundable."),
        gCallout("**Pass Skin:** the level 20 reward is a hero + weapon skin set for the season hero. Aram Pass gives the first skin set; Aram Pass+ gives the second one as well. Pass skins can be obtained in other ways after 6 months from release.")
      ]},
      { title:"Pass Benefits", image:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797543608/isekai-gate/aram-pass/aram-pass-benefits.jpg", blocks:[
        gP("Buying the Aram Pass (or Aram Pass+) activates these benefits for the season:"),
        gTable(["Benefit","Effect"], [
          ["Remove Ads","Optional ad placements around the game can be claimed instantly without watching the ad."],
          ["Pass Quest +1","One extra Pass Quest slot."],
          ["Energy Charge +50%","Stamina recharges 50% faster. The Aram Pass also grants **+10 Max Stamina**, raising the free-to-play pool from **30 to 40**."],
          ["Extra Boost on Mission Clear +1","One extra Boost after clearing a mission."]
        ]),
        gP("Stamina is spent to claim the Gold and summon scroll rewards after a match, so the bigger pool and faster recharge mean more rewarded runs. See the Introduction for how stamina rewards scale."),
        gLinks([["Introduction — Currency & Stamina \u2192","introduction"]])
      ]},
      gSec("Pass Quests and Progress", [
        gUl([
          "**Pass progress** (Pass XP) raises your Pass Level. You can get it from Quests and gameplay.",
          "Daily Pass Quests give **100 progress** each; season Pass Quests give **250 progress** each. Some quests are **Aram Pass Quests**, only available to pass owners.",
          "**Quest Reroll** tickets change a quest into a new one. One ticket refills every **12 hours**, up to **2** stored.",
          "The **Aram Pass Doubler** doubles the next Pass progress you earn. You can get it from ISEKAI Summon.",
          "Aram Pass+ starts with **+3,000 bonus progress**."
        ]),
        gH("Progress Needed per Level"),
        gTable(["Pass Level","Progress needed","Buy Level price"], [
          ["1\u20135","300","50"],
          ["6\u201310","400","100"],
          ["11\u201315","600","150"],
          ["16\u201330","800","200"]
        ]),
        gP("Instead of earning progress, you can **Buy Level** with cash currency at the prices above. You cannot buy any more Pass levels once you reach level 30."),
        gCallout("**Bonus Rewards:** after reaching the max level (30), you can keep claiming extra rewards — **ISEKAI Scroll x30** each time you fill the progress bar again.")
      ]),
      { title:"Pass Rewards by Level", image:"https://res.cloudinary.com/fk0u6wco/image/upload/v1797543611/isekai-gate/aram-pass/aram-pass-rewards.jpg", blocks:[
        gP("Every level has a reward on each track. The **Free** column is for everyone; the **Aram Pass** and **Aram Pass+** columns unlock when you own that pass. Unclaimed pass rewards are sent by mail."),
        gTable(["Level","Free","Aram Pass","Aram Pass+"], [
          ["1", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["2", "Gold x5,000", "Gold x10,000", "Gold x10,000"],
          ["3", "EXP Book x100", "EXP Book x250", "EXP Book x250"],
          ["4", "Figure Ticket x1", "Figure Ticket x2", "Figure Ticket x2"],
          ["5", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["6", "Random Rune (Normal) x10", "Random Rune (Rare) x10", "Random Rune (Rare) x10"],
          ["7", "EXP Book x100", "EXP Book x250", "EXP Book x250"],
          ["8", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["9", "Seal x300", "Seal x300", "Seal x300"],
          ["10", "EXP Book x200", "Epic Hero Scroll x1", "Epic Hero Scroll x1"],
          ["11", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["12", "Gold x5,000", "Gold x10,000", "Gold x10,000"],
          ["13", "EXP Book x100", "EXP Book x250", "EXP Book x250"],
          ["14", "Figure Ticket x1", "Figure Ticket x2", "Figure Ticket x2"],
          ["15", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["16", "Random Rune (Rare) x10", "Random Epic Rune x10", "Random Epic Rune x10"],
          ["17", "EXP Book x100", "EXP Book x250", "EXP Book x250"],
          ["18", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["19", "Seal x300", "Seal x300", "Seal x300"],
          ["20", "ISEKAI Scroll x150", "Pass Skin Set (hero + weapon) x1", "Pass Skin Set (hero + weapon) x1"],
          ["21", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["22", "Gold x10,000", "Gold x10,000", "Gold x10,000"],
          ["23", "EXP Book x100", "EXP Book x250", "EXP Book x250"],
          ["24", "Figure Ticket x1", "Figure Ticket x2", "Figure Ticket x2"],
          ["25", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["26", "Random Epic Rune x5", "Random Legendary Rune x1", "Random Legendary Rune x1"],
          ["27", "EXP Book x100", "EXP Book x250", "EXP Book x250"],
          ["28", "ISEKAI Scroll x30", "ISEKAI Scroll x60", "ISEKAI Scroll x60"],
          ["29", "Seal x400", "Seal x400", "Seal x1,000"],
          ["30", "Figure Ticket x3", "Figure Ticket x7", "Figure Ticket x10"]
        ])
      ]},
      gSec("Season 9 Totals (In-Game Preview)", [
        gP("The Season 9 Aram Pass screen previews the paid totals like this:"),
        gTable(["Reward","Aram Pass","Aram Pass+"], [
          ["Pass progress","\u2014","+3,000"],
          ["Pass Skin","x1","x2"],
          ["Epic Hero Scroll","x1","x1"],
          ["Gold","x30,000","x60,000"],
          ["ISEKAI Scroll","x540","x900"],
          ["Figure Ticket","x13","x23"],
          ["EXP Book","x1,500","x2,250"],
          ["Seal","x1,000","x2,000"]
        ]),
        gP("Season 9's pass hero is **Tanya**: the Aram Pass skin set is **Crimson Count** (hero skin) with **Count's Fang** (weapon skin), and Aram Pass+ adds the **Moonlight Duke** set.")
      ]),
      gSec("Pass Skins by Season", [
        gP("Each season features one hero. Aram Pass gives the first skin set at level 20; Aram Pass+ gives the second set too."),
        gTable(["Season","Aram Pass skin","Aram Pass+ skin"], [
          ["1","Special Forces Gun.E","Snowfield Watcher Gun.E"],
          ["2","Commander Sion","General Sion"],
          ["3","Ruby Angel Fla","Heart Blossom Fla"],
          ["4","Demon Lord Mel","Demon King Mel"],
          ["5","Heavenly Judge Windel","Heavenly Guardian Windel"],
          ["6","Wake-Up Time Rumi","Sleep Time Rumi"],
          ["7","Dragon Keeper Summer","Dragon Friend Summer"],
          ["8","A-7999 (Arian)","A-8000 (Arian)"],
          ["9","Crimson Count (Tanya)","Moonlight Duke (Tanya)"]
        ]),
        gP("Editors: when a new season starts, update the Season totals section and add the new season row here.")
      ])
    ]
  },
  "guide:backstory": {
    title:"Backstory",
    desc:"How an ordinary player was pulled from a rented room into defending ISEKAI GATE, and who Aram is.",
    sections:[
      gSec("A Portal in the Closet", [
        gP("The player is living an ordinary life in a rented room when **Aram** suddenly comes out of the closet door with a huge backpack, calls the player a new hero, and asks for help: monsters from another world are invading."),
        gP("The player insists they are not a hero, but Aram hands over a club, pushes them through the closet portal, and asks them to hold the line. After the first defense, Aram gives the player a **dimension book** to help them grow stronger."),
        gP("When the exhausted player asks why an ordinary person has to keep doing this, Aram warns that if the monsters are not stopped, the player's own room will become a **monster den**.")
      ]),
      gSec("The Portal Cannot Simply Be Closed", [
        gP("Aram admits the portal into the player's room was opened deliberately. Once opened, a dimensional portal cannot be closed by ordinary means — only by a **special method** Aram keeps avoiding explaining."),
        gP("Aram keeps changing the subject: first praising the player's growth, then revealing the player can take the appearance of other heroes. When pressed, Aram looks caught out, as if the way to close the portal is not actually known."),
        gP("The tutorial ends with a simpler promise: keep defeating the monsters trying to cross over, and eventually there will be none left to come through. The player agrees to keep helping from the rented room.")
      ]),
      gSec("Aram and the Rented Room", [
        gP("**Aram** is the player's guide and summon contact in the Rented Room. Talking to Aram is how the player reaches summoning, where Gold, EXP Books, Runes, new Heroes, and Badges can be obtained."),
        gLinks([["ISEKAI Summon →","summon:isekai"],["Figure Summon →","summon:figure"],["Introduction →","introduction"]])
      ])
    ]
  },
  "guide:build-cost": {
    title:"Build Cost",
    desc:"Level-up and upgrade costs for heroes, figures, premium figures, and equipment.",
    sections:[
      gSec("Hero Level-Up Cost", [
        gP("Heroes level up with **EXP Books** and **Gold**. The cost is the same for every hero rarity. Levels that are multiples of 10 cost **10x** the normal step in that range, and milestone levels unlock extra growth and slots."),
        gTable(["Level reached","EXP Book","Gold"], [
          ["2–9","5","80"],["10","50","800"],["11–19","8","130"],["20","80","1,300"],
          ["21–29","13","210"],["30","130","2,100"],["31–39","21","340"],["40","210","3,400"],
          ["41–49","34","550"],["50","340","5,500"],["51–59","55","890"],["60","550","8,900"],
          ["61–69","89","1,440"],["70","890","14,400"],["71–79","144","2,330"],["80","1,440","23,300"],
          ["81–89","233","3,770"],["90","2,330","37,700"],["91–99","377","6,100"],["100","3,770","61,000"]
        ])
      ]),
      gSec("Figure Level-Up Cost", [
        gP("Normal and Limited Figures level up with duplicate figures and Gold. Premium Figures use one duplicate per step."),
        gTable(["Upgrade step","Duplicates needed","Gold"], [
          ["1","1","0"],["2","2","2,000"],["3","4","4,000"],["4","10","10,000"],["5","15","15,000"],
          ["6","20","20,000"],["7","25","25,000"],["8","30","30,000"],["9","35","35,000"],["10","40","40,000"],["11","45","45,000"]
        ]),
        gH("Premium Figure"),
        gTable(["Upgrade step","Duplicates needed","Gold"], [
          ["1","1","1,000"],["2","1","1,000"],["3","1","1,000"],["4","1","1,000"],["5","1","1,000"]
        ])
      ]),
      gSec("Equipment Upgrade Stones", [
        gP("Equipment (items/weapons) upgrades with **Upgrade Stones** of the matching rarity. Higher rarity equipment needs fewer stones per step."),
        gTable(["Step","Normal","Rare","Epic","Legendary"], [
          ["1","10","5","3","1"],["2","25","10","6","2"],["3","50","15","9","3"],["4","100","25","15","5"],
          ["5","160","40","24","7"],["6","260","65","39","10"],["7","420","105","63","13"],["8","680","170","102","16"],
          ["9","1,100","275","165","20"],["10","1,780","445","267","25"],["11","1,966","495","297","44"],
          ["12","2,387","601","361","53"],["13","2,808","707","424","62"],["14","3,230","813","488","72"],["15","3,651","921","552","81"]
        ]),
      ])
    ]
  },
  "guide:map-and-difficulty": {
    title:"Map and Difficulty",
    desc:"Gate Defense maps, recommended hero level by difficulty, clear rewards, and the secret boss.",
    sections:[
      gSec("Maps", [
        gTable(["Map","Notes"], [
          ["Dangerous Grassland","The first map. Watch for squirrels throwing high-damage grenades from range."],
          ["Wasted Land","The desert map. Beware long stuns and fast, annoying hyena-type monsters."],
          ["Frozen Land","The snow map. Large splitting ice golems, ranged penguins, and buffing statues make it hard."],
          ["Safety First Beach","The beach map, with a wide wave field built for higher difficulties."]
        ])
      ]),
      gSec("Difficulty and Recommended Level", [
        gTable(["Difficulty","Recommended hero level","Maps","Notes"], [
          ["Normal","1","Dangerous Grassland, Wasted Land","The entry difficulty."],
          ["Hard","30","Grassland, Wasted Land, Frozen Land, Beach","Clear Normal to unlock. Monsters are stronger and faster."],
          ["Impossible","60","Grassland, Wasted Land, Frozen Land, Beach","Secret tunnel and secret boss appear in defense wave 4."],
          ["Nightmare","90","Frozen Land, Safety First Beach","The highest difficulty. Two bosses can appear in defense waves 1–5, plus the secret boss."]
        ]),
        gCallout("**Secret boss:** on Impossible and Nightmare, a secret tunnel appears during defense wave 4. One player can fight the secret boss while the others defend; after the wave boss falls, the defenders can join too.")
      ]),
      gSec("Wave Clear Rewards", [
        gP("First-clear wave rewards by difficulty. Stamina scaling still applies to match rewards after a run."),
        gTable(["Difficulty","Wave rewards"], [
          ["Normal","Figure Ticket x1 · EXP Book x10 · Gems x50 · Gold x500 · ISEKAI Scroll x30 · Normal Rune Key x10"],
          ["Hard","Figure Ticket x2 · EXP Book x100 · Gems x50 · Gold x1,000 · ISEKAI Scroll x100 · Rare Rune Key x10"],
          ["Impossible","Figure Ticket x3 · EXP Book x200 · Gems x50 · Gold x3,000 · ISEKAI Scroll x200 · Epic Rune Key x5"],
          ["Nightmare","Figure Ticket x4 · EXP Book x300 · Gems x50 · Gold x5,000 · ISEKAI Scroll x300 · Legendary Rune Key x1"]
        ]),
        gH("Clear Reward Scaling"),
        gTable(["Difficulty","Mastery per region","Mastery per wave","Gold per stamina","ISEKAI Scroll per stamina"], [
          ["Normal","2","10","50","5"],["Hard","3","15","75","5"],
          ["Impossible","4","20","100","5"],["Nightmare","5","25","125","5"]
        ])
      ])
    ]
  },
  "summon:isekai": {
    title:"ISEKAI Summon",
    desc:"ISEKAI Summon rules and drop rates: 5 independent rolls, Tier 1–5 selection rates, every Tier Reward, and Fallback Rewards.",
    sections:[
      gSec("How ISEKAI Summon Works", [
        gUl([
          "**ISEKAI Summon** gives rewards by running **5 independent rolls** based on the rates in the tables below.",
          "The bag shown in the animation is decided by the **highest-tier reward** out of the 5 rewards.",
          "After the tier is decided, a product group is chosen independently based on the **Tier Rewards** table below.",
          "Items in the same product group have the same probability.",
          "If you already have everything in the set group, you will receive the **Fallback Reward** below."
        ]),
        gH("Tier Selection Rates"),
        gTable(["Tier","Probability","Animation at Highest Tier"], [
          ["Tier 1","50%","Tier 1 Bag"],
          ["Tier 2","30%","Tier 1 Bag"],
          ["Tier 3","15%","Tier 2 Bag"],
          ["Tier 4","4%","Tier 3 Bag"],
          ["Tier 5","1%","Tier 4 Bag"]
        ])
      ]),
      gSec("Tier Rewards", [
        gP("Percentages below are the chance within that tier, after the tier has been selected."),
        gTable(["Contents","Tier 1","Tier 2","Tier 3","Tier 4","Tier 5"], [
          ["EXP Book x5","25%","","","",""],
          ["EXP Book x10","","25.5475%","","",""],
          ["EXP Book x20","","","28%","",""],
          ["EXP Book x50","","","","28.6885%",""],
          ["EXP Book x100","","","","","31.5315%"],
          ["New Hero (Rare)","","","","3.2787%","7.2072%"],
          ["New Hero (Epic)","","","","1.6393%","2.7027%"],
          ["New Hero (Legendary)","","","","0.8197%","1.8018%"],
          ["Gold x200","28.5714%","","","",""],
          ["Gold x500","","21.8978%","","",""],
          ["Gold x1000","","","16%","",""],
          ["Gold x2000","","","","16.3934%",""],
          ["Gold x5000","","","","","18.018%"],
          ["Gems x10","","7.2993%","8%","",""],
          ["Gems x30","","","","8.1967%",""],
          ["Gems x100","","","","","9.009%"],
          ["Seal x20","14.2857%","","","",""],
          ["Seal x50","","14.5985%","","",""],
          ["Seal x100","","","16%","",""],
          ["Seal x200","","","","16.3934%",""],
          ["Seal x500","","","","","18.018%"],
          ["New Badge (10000)","","","","4.0984%",""],
          ["New Badge (15000)","","","","2.459%","3.6036%"],
          ["New Badge (20000)","","","","","3.6036%"],
          ["Aram Pass Doubler x50","10.7143%","","","",""],
          ["Aram Pass Doubler x100","","8.7591%","","",""],
          ["Aram Pass Doubler x300","","","8%","",""],
          ["New Rune (Normal)","21.4286%","14.5985%","","",""],
          ["New Rune (Rare)","","7.2993%","16%","",""],
          ["New Rune (Epic)","","","8%","16.3934%",""],
          ["New Rune (Legendary)","","","","1.6393%","4.5045%"]
        ])
      ]),
      gSec("Fallback Reward", [
        gP("If you already have everything in the set group, the summon gives this fallback instead."),
        gTable(["Contents","Reward"], [
          ["New Hero (Rare)","EXP Book x500"],
          ["New Hero (Epic)","EXP Book x1000"],
          ["New Hero (Legendary)","EXP Book x1750"],
          ["New Badge (10000)","Gold x10000"],
          ["New Badge (15000)","Gold x15000"],
          ["New Badge (20000)","Gold x20000"]
        ])
      ])
    ]
  },
  "summon:figure": {
    title:"Figure Summon",
    desc:"Figure Summon (Figure Draw) rules and drop rates: Normal, Limited, and Premium figures.",
    sections:[
      gSec("How Figure Summon Works", [
        gUl([
          "**Limited Figures** can only be obtained once. If you get all Limited Figures, they will no longer appear.",
          "**Normal Figures** can be obtained many times to level up.",
          "**Premium Figures** are added to Figure Draw after **3 Seasons** from release. You can get up to **5** of each Premium Figure. If there are no Premium Figures left to get, a Normal Figure will appear.",
          "Figures of the same tier have the same drop rate."
        ]),
        gH("Tier Chance"),
        gTable(["Tier","Probability"], [
          ["Normal","94.5%"],
          ["Limited","5%"],
          ["Premium","0.5%"]
        ]),
        gLinks([["Browse Figures →","figures"]])
      ])
    ]
  },
  "about:redeem-code": {
    title:"Redeem Code",
    desc:"ISEKAI GATE coupon codes, their validity periods, and how to redeem them.",
    sections:[
      gSec("How to Redeem", [
        gP("Codes can be redeemed in-game, or on the official coupon website using your Player ID (shown at the top of the in-game Settings menu). Rewards are sent to your in-game mailbox. Each coupon can only be used once per account, and codes are not case-sensitive."),
        { t:"links", items:[
          { label:"Official Notice Website", url:"https://isekai-notice.awesomepiece.com/en" },
          { label:"Official Coupon Redeem", url:"https://isekai-coupon.awesomepiece.com/coupon?lang=en" }
        ]}
      ]),
      gSec("Coupon Codes", [
        gTable(["Code","Valid Until","Status"], [
          ["THANKYOU100K","No expiration","Available"],
          ["TY2026ISEKAI","Oct 31, 2026, 23:59:59 (KST)","Expired"],
          ["WELCOMENARAE","Sep 30, 2026, 23:59:59 (KST)","Expired"],
          ["ISEKAICHUSEOK","Sep 30, 2026, 23:59:59 (KST)","Expired"],
          ["YT2KISEKAIGATE","Jun 6, 2026, 23:59:59 (KST)","Expired"],
          ["STARTISEKAILIFE","May 4, 23:59:59 (KST)","Expired"],
          ["PLAYISEKAINOW","May 3, 23:59:59 (KST)","Expired"],
          ["TOGETHERINISEKAI","May 2, 23:59:59 (KST)","Expired"],
          ["ENTERTHEGATE","May 1, 23:59:59 (KST)","Expired"],
          ["ISEKAIADVENTURE","Apr 30, 23:59:59 (KST)","Expired"],
          ["ISEKAIGATE1ST","Apr 29, 23:59:59 (KST)","Expired"],
          ["HELLOISEKAIGATE","Apr 28, 23:59:59 (KST)","Expired"]
        ])
      ])
    ]
  },
  "about:updates": {
    title:"Updates",
    desc:"ISEKAI GATE patch notes from the official notice website. The latest update is summarized here; older announcements link to the official posts.",
    sections:[
      gSec("Patch Note \u2014 December 24, 2026", [
        gP("Season 10 begins. App version 1.10.00 (Google Play and App Store). Maintenance was scheduled 2:00\u20134:00 PM (KST) on December 24, 2026; new games could not be started from 1:30 PM. The Season 9 event \u201cStone Upgrade!\u201d ended when maintenance began."),
        gH("Level-Up Blessings Revamp"),
        gUl([
          "Gate Defense level-up choices are now **Standard Blessings** and **Core Blessings**, shown as cards at the top of the screen. See the Blessings database page for all 140 Blessings.",
          "Standard Blessings boost stats or grant Silver. Standard Silver Blessings used to appear only with the Goddess of Greed Figure; now they can appear for everyone.",
          "Core Blessings appear at Levels 3, 6, and 10, granting a large stat boost or a special effect triggered by the Hero\u2019s actions.",
          "**Blessing Synergy**: collect Blessings of the same type (Basic Attack / Dash / Skill / HP) for +5% at 3, +10% at 6, and +20% at 9. Only the highest bonus per type applies; the bottom of each card shows progress to the next Synergy level.",
          "**Challenge Blessings**: with the Goddess of War Figure, a Challenge Blessing may appear alongside the three Standard Blessings. Complete its mission to earn the reward shown on the card; if the objective is not met, no reward is given.",
          "Figure changes: Goddess of War now adds Challenge Blessings, and Goddess of Greed now adds a Core Silver Blessing."
        ]),
        gH("New Items"),
        gUl([
          "**Soul Bell**: after using a Skill, landing a Basic Attack reduces the Skill\u2019s remaining cooldown.",
          "**Creepy Stake**: Basic Attack marks the closest enemy it hits; until the mark disappears, Dash deals more damage to that enemy and no other target can be marked.",
          "**Eternal Drive**: periodically consumes some HP and deals damage to nearby enemies based on Max HP.",
          "**Sleep Device**: activate to put the Hero to sleep briefly; while asleep the Hero cannot act, but recovers HP and deals damage to nearby enemies based on Skill DMG."
        ]),
        gH("Events"),
        gUl([
          "**Attendance Event**: tap the Christmas tree in the Rented Room to open the special Attendance Event board (Happy New Year Attendance) and earn rewards based on the number of days logged in during the event.",
          "**Christmas Pi\u00f1ata**: defeating one in Gate Defense earns twice as much Silver as a regular Pi\u00f1ata.",
          "**Aram\u2019s Bag Cleanup** returns for Season 10: spend Stamina to earn Event Tokens as waves are cleared, then use tokens to start a game. Choose one of three bags, each with a different obstacle layout and bonus points for weapons, armor, or gems. Buy shop items one at a time and arrange them in the bag; the shop refreshes after each purchase and items can be moved at any time. After 6 purchases, a reward is earned based on the bag\u2019s final score, with extra rewards for completing more bags during the season."
        ]),
        gH("Skins and Other Changes"),
        gUl([
          "Season 10 Aram Pass skins: **Winter Forest Miko** and **Snow Blossom Miko**.",
          "Emoji slots increased from 5 to 7; already-equipped Emojis stay in place, and two more can be equipped from the Profile.",
          "New **Effect Quality** option under Settings \u2192 Graphics; lower it if visual effects cause stuttering.",
          "Gate Defense: the wait for the next wave is now shortened once all 30 Monster Zones are cleared and the final Zone Boss is defeated; defeating every Zone Boss is no longer required."
        ]),
        gH("Hero Balance"),
        gTable(["Hero","Stat","Before","After"], [
          ["Carrot","Base ATK","40","50"],
          ["Carrot","Basic Attack Charge Time","2 sec","1.5 sec"],
          ["Carrot","Dash DMG","400% of ATK","330% of ATK"],
          ["Carrot","Skill DMG","450% of ATK","360% of ATK"],
          ["Player","Base ATK","60","70"],
          ["Tippi","Dash DMG","140% of ATK","170% of ATK"],
          ["Mel","Skill Cooldown","35 sec","20 sec"],
          ["Kanon","Skill Cooldown","40 sec","21 sec"]
        ]),
        gH("Item Balance"),
        gTable(["Item","Rarity","Change"], [
          ["Shatter Satellite","Epic and Legendary","Rotation speed increases by 50%."],
          ["Enhanced Enz","Epic and Legendary","The minimum distance to the target required to trigger the effect is reduced."],
          ["Seething Furnace","Epic and Legendary","The shield gained when using a Skill is stronger. Epic: 10% \u2192 15% of Max HP. Legendary: 20% \u2192 30% of Max HP."],
          ["The Last Ember","Legendary","Shield gained per nearby enemy: 8% \u2192 10% of Max HP."]
        ]),
        gH("Gate Defense Monster HP"),
        gP("With the Level-Up Blessing revamp, monster HP is adjusted by difficulty and wave: some early enemies are less punishing, while later bosses have more HP as Heroes grow stronger through Core Blessings and Blessing Synergy."),
        gUl([
          "**Elite Monsters**: HP decreases in all zones on Hard and in Zones 1\u20134 on Nightmare. HP stays the same on Normal and Impossible.",
          "**Bosses in Waves 1\u20135**: bosses in Waves 1 and 2 have less HP on Impossible and Nightmare. Bosses in Waves 3\u20135 have more HP on all difficulties.",
          "**Regular Monsters**: monsters that spawn during waves have more HP starting in Wave 1 on Nightmare and Wave 2 on all other difficulties."
        ]),
        gH("Rift Raid Boss HP"),
        gP("Four bosses have more HP in both 1-Player and 3-Player modes."),
        gTable(["Boss","HP in 1-Player Mode","HP in 3-Player Mode"], [
          ["TUSK","604,800 \u2192 756,000 (+25%)","1,512,000 \u2192 1,965,600 (+30%)"],
          ["Shurime","681,600 \u2192 749,760 (+10%)","1,704,000 \u2192 1,874,400 (+10%)"],
          ["Kraime","816,480 \u2192 898,128 (+10%)","2,041,200 \u2192 2,245,320 (+10%)"],
          ["Bihu","1,796,000 \u2192 2,694,000 (+50%)","4,490,000 \u2192 7,184,000 (+60%)"]
        ]),
        gH("Bug Fixes"),
        gUl([
          "Fixed a delay in the visual effect that appears when the Surfing Joe Figure grants invincibility.",
          "Fixed an issue where Zuo Ryu could become invincible unintentionally in Rift Raid.",
          "Fixed an issue where the effects of Mel\u2019s Super Bang and Kanon\u2019s Sawed-Off Barrel were weaker than described.",
          "Updated the descriptions of Summer\u2019s Nozzle Tuning and Oil Leak, Tanya\u2019s Basic Attack, and the Haste and Iron Skin Rune options to match their actual effects; the effects themselves have not changed.",
          "Fixed an issue where increasing Bardrey\u2019s Basic Attack range did not also increase the area of effect of the Harmony Badge.",
          "Fixed an issue where wooden planks left intact during an Optional Boss battle would appear attached to a Zone Boss later in the match."
        ]),
        { t:"links", items:[{ label:"Official Patch Note \u2014 December 24, 2026", url:"https://isekai-notice.awesomepiece.com/43f1c2e0-6f0e-8017-937c-cb495d3038fa" }] }
      ]),
      gSec("Patch Note — December 10, 2026", [
        gP("New Epic Hero Feiling arrives, wielding the wind with a giant fan. App version 1.09.10 (Google Play and App Store). Maintenance was scheduled 2:00–3:00 PM (KST) on December 10, 2026."),
        gUl([
          "Feiling — Basic Attack (Giant Fan): swings her fan to damage and push back enemies in front; the recoil makes her step back.",
          "Feiling — Dash (Whirlwind): dashes back and creates a whirlwind that damages enemies and pulls them to the center.",
          "Feiling — Skill (Tornado): launches a vortex that pulls in nearby enemies, deals damage over time, then explodes; press Skill again to detonate it early.",
          "New skins added for Tippi, Fla, Gun.E, and Feiling.",
          "Gate Defense: if more than 20 seconds remain until the next Wave after all enemies are defeated, the remaining time is reduced to 20 seconds.",
          "Figure Draw: a 5x draw option was added, using saved Figure Tickets.",
          "Each Figure now has a brief description.",
          "Improved visibility of some Hero effects; clarified The Last Ember item description; adjusted the Wave 4 entrance HP bar; optimized Rift Raid stuttering.",
          "Bug fixes: Whetstone/Chainsaw enhancement consumption at high Attack Speed, Heavenly Cross FX/sound after cancel, Join Reward Chest rewards after reconnect, consecutive kill count-up display, abnormal rewards from THE Z, and Jaryu skill activation."
        ]),
        { t:"links", items:[{ label:"Official Patch Note — December 10, 2026", url:"https://isekai-notice.awesomepiece.com/4321c2e0-6f0e-8026-aa90-f78d45518d91" }] }
      ]),
      gSec("Previous Announcements", [
        gP("Older patch notes, developer notes, and notices on the official website, newest first."),
        { t:"links", items:[
          { label:"Update | December 10th \u2014 2026/12/10", url:"https://isekai-notice.awesomepiece.com/4321c2e0-6f0e-8026-aa90-f78d45518d91" },
          { label:"Update | November 26th \u2014 2026/11/26", url:"https://isekai-notice.awesomepiece.com/4221c2e0-6f0e-808a-952c-cbacff40bd4d" },
          { label:"Update | November 12th \u2014 2026/11/11", url:"https://isekai-notice.awesomepiece.com/4151c2e0-6f0e-80cd-b44f-f2ca54b01caf" },
          { label:"Update | October 29th \u2014 2026/10/29", url:"https://isekai-notice.awesomepiece.com/40b1c2e0-6f0e-80da-a6f8-dccf3a1b13b7" },
          { label:"Update | October 15th \u2014 2026/10/14", url:"https://isekai-notice.awesomepiece.com/3f91c2e0-6f0e-8048-a3ba-d45c286eb01d" },
          { label:"Notice on Reverting Reductions to Some Items \u2014 2026/09/30", url:"https://isekai-notice.awesomepiece.com/3eb1c2e0-6f0e-8080-b598-c4d2ac9c4c8c" },
          { label:"Update | October 1st \u2014 2026/09/30", url:"https://isekai-notice.awesomepiece.com/3eb1c2e0-6f0e-802e-afae-e8c7c3117b1b" },
          { label:"Update | September 17th \u2014 2026/09/16", url:"https://isekai-notice.awesomepiece.com/3dd1c2e0-6f0e-80fe-b1ea-e679ddfa616a" },
          { label:"Update | September 3rd \u2014 2026/09/02", url:"https://isekai-notice.awesomepiece.com/3cf1c2e0-6f0e-80d5-a47a-f3a9e5028e33" },
          { label:"Notice Regarding the Gate Defense Rune Drop Bug and Compensation \u2014 2026/08/25", url:"https://isekai-notice.awesomepiece.com/3c71c2e0-6f0e-809d-8bb6-ef9e59fae8c7" },
          { label:"Update | August 20th \u2014 2026/08/19", url:"https://isekai-notice.awesomepiece.com/3c01c2e0-6f0e-80c4-8b50-f265c429dfcc" },
          { label:"Update | August 6th \u2014 2026/08/05", url:"https://isekai-notice.awesomepiece.com/3b21c2e0-6f0e-8046-bdd9-e837e85c28bc" },
          { label:"Update | July 23rd \u2014 2026/07/22", url:"https://isekai-notice.awesomepiece.com/3a51c2e0-6f0e-8023-9b19-f564e79f5485" },
          { label:"Second Roadmap Update \u2014 2026/07/08", url:"https://isekai-notice.awesomepiece.com/3971c2e0-6f0e-8003-b82a-ecf77f07a2e6" },
          { label:"Update | July 9th \u2014 2026/07/08", url:"https://isekai-notice.awesomepiece.com/3971c2e0-6f0e-80eb-9231-fb985e5e7234" },
          { label:"Update | June 25th \u2014 2026/06/25", url:"https://isekai-notice.awesomepiece.com/3891c2e0-6f0e-806a-a8cc-fd9196dc7abe" },
          { label:"iOS Rune System bug notification \u2014 2026/06/11", url:"https://isekai-notice.awesomepiece.com/37c1c2e0-6f0e-80f4-83f2-d8095e6fa230" },
          { label:"Update | June 11th \u2014 2026/06/10", url:"https://isekai-notice.awesomepiece.com/37b1c2e0-6f0e-8006-bf79-c958976af79d" },
          { label:"Apology for the Timer Update and Notice of Upcoming Adjustments \u2014 2026/05/29", url:"https://isekai-notice.awesomepiece.com/36f1c2e0-6f0e-8062-a6ef-ea06dc74718b" },
          { label:"Update | May 28th \u2014 2026/05/28", url:"https://isekai-notice.awesomepiece.com/36c1c2e0-6f0e-8064-8bbf-dd6a6cb48673" },
          { label:"Update | May 14th \u2014 2026/05/14", url:"https://isekai-notice.awesomepiece.com/3561c2e0-6f0e-80b2-bd2c-f5797e1822e6" },
          { label:"Server Maintenance | May 4th \u2014 2026/05/04", url:"https://isekai-notice.awesomepiece.com/3521c2e0-6f0e-80e7-901e-f97445345ee9" },
          { label:"Update | April 30th \u2014 2026/04/30", url:"https://isekai-notice.awesomepiece.com/3511c2e0-6f0e-80c6-9d9a-f44890d0a807" },
          { label:"The First Developer Notes \u2014 2026/04/23", url:"https://isekai-notice.awesomepiece.com/34b1c2e0-6f0e-8088-8315-c3c2ec5c259e" },
          { label:"Update | April 23rd \u2014 2026/04/23", url:"https://isekai-notice.awesomepiece.com/34b1c2e0-6f0e-80ce-9d78-e2d9cd34916e" }
        ]}
      ])
    ]
  },
  "about:events": {
    title:"Events",
    desc:"Current and upcoming in-game events and their schedules. Season 10 winter events began December 24, 2026.",
    sections:[
      gSec("Attendance Event \u2014 Happy New Year Attendance", [
        gP("Winter has arrived in ISEKAI GATE. Tap the **Christmas tree in the Rented Room** to open the special **Attendance Event** board and earn rewards based on the number of days logged in during the event."),
        gUl([
          "Period: **December 24, 2026 \u2013 January 21, 2027** (16 attendance days).",
          "Daily rewards include Gold, EXP Books, Figure Tickets, ISEKAI Scrolls, Energy Drinks, Rune Keys, and Free Gems.",
          "Day 16 reward: **Random Legendary Rune x1**.",
          "Full Attendance Reward: **Legendary Rune Selection x1**.",
          "See the Login Reward section on the Introduction page for the full day-by-day reward table."
        ]),
        gLinks([["Introduction \u2014 Login Reward \u2192","introduction"]])
      ]),
      gSec("Christmas Pi\u00f1ata", [
        gP("During the Season 10 winter event, a **Christmas Pi\u00f1ata** appears in **Gate Defense**. Defeating one earns **twice as much Silver** as a regular Pi\u00f1ata.")
      ]),
      gSec("Aram\u2019s Bag Cleanup (Season 10)", [
        gP("**Aram\u2019s Bag Cleanup** returns for Season 10. Spend **Stamina** to earn **Event Tokens** as waves are cleared, then use the tokens to start a game of Aram\u2019s Bag Cleanup."),
        gUl([
          "Choose one of **three bags**, each with a different layout of obstacles and bonus points for a different type of item: **weapons, armor, or gems**.",
          "Buy items from the shop **one at a time** and arrange them in the bag. The shop **refreshes after each purchase**, and items can be moved around in the bag at any time.",
          "After **6 purchases**, a reward is earned based on the bag\u2019s final score.",
          "Extra rewards are earned based on how many bags are completed during the season."
        ]),
        { t:"links", items:[{ label:"Official Patch Note \u2014 December 24, 2026", url:"https://isekai-notice.awesomepiece.com/43f1c2e0-6f0e-8017-937c-cb495d3038fa" }] }
      ])
    ]
  },
  "about:editor-history": {
    title:"Editor History",
    desc:"Notes and contributions from the editors who help build this wiki, kept as part of its history.",
    sections:[
      gSec("Editor Note: Shiori", [
        gP("Shiori here, dont know why but they havent updated the description for the aram pass stam thing and also i think i added all the runes and added some badges :D"),
        gUl([
          "aram pass adds +15 stam making the max stamina to 45",
          "Stam recharge with aram pass is +3 per 90 mins",
          "Gold can be earned in pinata party. cannot be earned in quests. can be used in shop too",
          "Seal can be earned in summon rewards and first clears",
          "Seal, gold, gems, figure ticket and exp can be earned in first clear rewards",
          "I think nm without secret boss is 1050, with 2x= 1750, new boss with 2x 4250",
          "I think Imp normal =950, Imp w 2x = 1550, imp w 2x and secret boss 2550"
        ])
      ]),
      gSec("Admin Reply: Feline", [
        gP("Thank you so much, Shiori, for contributing to the wiki and for catching these details. Your corrections have been added: the Aram Pass stamina bonus is now written as +15 Max Stamina (45 total) with +3 recharge per 90 minutes, the Gold and Seal sources are in the Currency section, and your mastery estimates are noted on the Map and Difficulty page as estimates to verify."),
        gP("Your original note is kept here as part of the wiki's editor history. Thank you for helping make this wiki better! — **Feline**")
      ])
    ]
  },
  "about:this-wiki": { title:"About This Wiki", desc:"A non-profit fan wiki for ISEKAI GATE, maintained by community editors.", sections:[ gSec("About", [ gP("This is a **non-profit fan wiki** and is not affiliated with the developers of ISEKAI GATE. Game names and images belong to their respective owners.") ]), gSec("Editors", [ gP("Admin and editor accounts can edit every page in place: tap **Edit**, change the text, upload images, and Save. New patch notes and updates are added as dated sections on the Updates page, and events on the Events page.") ]) ] }
};
/* edit judul/deskripsi versi lama tetap dipakai */
Object.keys(GUIDE_EDITS).forEach(function(key){
  var ed = GUIDE_EDITS[key];
  if (GUIDES[key] && ed && typeof ed === "object") {
    if (cleanText(ed.title)) GUIDES[key].title = cleanText(ed.title);
    if (typeof ed.desc === "string" && cleanText(ed.desc)) GUIDES[key].desc = cleanText(ed.desc);
  }
});
