# Tierra Sagrada · Q18 · Where the assets come from

18 December 2026 · Spawn save 600 (7f61f02ee613). Audit only, not a release. Compared with [the public atlas](https://github.com/Dirkei/tierra-sagrada/blob/bfb94e37d0e71519aca707eedf3976d6ffe84362/docs/ASSETS.md), which mirrors the earlier Q08 build. Exact same 128 distinct hosted keys; two changes in direct use: shallow and deep splashes no longer named by wade; underlay already referenced shallow and now names deep too. No extra media in local project files. This inventory covers the game's direct media, not built-in library resources, avatars supplied at play time, historical research links or test footage.

## What was checked

- Extracted literal hosted keys from game scripts and world data, grouped by exact key and compared as sets. Locations below identify definitions, not every downstream use. Resolved each key, decoded pictures in full and compared all 18 value files with their full SHA-256 names. Reviewed a contact sheet of the 17 pictures. Parsed the font's names, licence and Spanish character coverage.
- 22 materials: read the actual material descriptions in an isolated game. Each lists colour, height, metalness, normal and roughness. The default preview gives only colour. An initial attempt to reconstruct value addresses stalled, so **do not use guessed value addresses**. Retrieved each named layer through its parent material key. Decoded 110 PNGs at 1024 × 1024 and compared the first eight hexadecimal SHA-256 digits of each in key/layer order with the descriptions. No missing or mismatched layer in this test. This tests delivery, not every surface under every light. Reused surfaces include cottage masonry from parish, clothing from bearer, tools from relics and bark shared across live, felled and burning wood.
- Decoded 87 effects and one music track to the end, checking for errors and nonzero sample data. Durations below are decoded seconds rounded to hundredths. No missing file detected. Distinct snow-step spellings are distinct working paths; don't consolidate by spelling. The plainchant runs about 44 seconds per loop.
- Dynamic choices use fixed keys, not constructed filenames. Matched all eight ground types against both boot and rolling tables (shingle/earth share wheel grit, frozen/snow share wheel crunch), deep vs shallow steps, three hoof branches, four water classes and five encounter indices. Also included fire, weather, work and menu choices. A copied walk started wet boot and storm cues. See [contact replay](audio.md) and [door replay](spaces.md) for event tests. Decode is not a listening test of every branch. Stationary door sound remains a separate open issue. No missing named media established by unlabelled playback events.
- **Keep both suspected unused parts.** The look file provides world lighting, sky, fog, cloud texture, grading and bloom through shader entry points rather than a normal import; see [light checks](light.md). The visitor routine adds instinct on demand, updates stride and bow, and reads them when posing wildlife. A staged move to the Las Eras approach produced a type 4 visitor with stride 0.2594. A search confined to initial placements would miss it.

## Credits and limits

| Group | Origin and evidence | Usage and fallback |
|---|---|---|
| Texture keys, effects and music | Spawn store generation keys selected for this project. No separate artist or licence record in the atlas. | Used here by hosted reference. No independent redistribution grant inferred. Keep linked; if unavailable, regenerate the affected key or commission a substitute and retest the affected contact or surface. |
| Illustrated book, ten pictures; task parchment | Project paintings and layout derived from approved concepts, Savi saves 212/217 and 219. Includes paired borders, initials, route drawing, seals, miniatures and goods. Manuscript references supplied by creator. | Project use recorded, not documentary images or proof of third-party reference permissions. Repaint uncertain material from an original brief rather than redistributing reference pages. |
| Field and belt, four sheets | Remedy strip (226); frames from the PC redesign (228); 20 condition icons drawn for this game. Creator supplied commercial game screenshots as visual references. No separate licence to those screenshots established. | No reference screenshots separately loaded by the game. Source history alone cannot certify underlying image rights. Keep reference material out of distribution; redraw frames or icons if unable to document clearance. |
| Crown atlas and cloud noise | Woodland save 242, sky save 201, introduced by Savi. Six crowns in a 3 × 2 sheet; vapour noise at 512 square. | In-project use; no independent source licence found. Replace with independently painted crowns or fresh noise if required. |
| San Bartolome Regular | Modified Almendra; copyright 2011–2012 Ana Sanfelippo. Reserved name Almendra retained in legal notices, not used as modified family. Embedded SIL Open Font License 1.1, name records 0, 13 and 14, version 1.004. | OFL permits bundling and modification with notice and licence retained, subject to its conditions, including reserved name and no sale of the font by itself. Preserve the embedded text. The project history also reports letter shapes traced from a reference; the underlying reference rights were not independently documented. Confirm that contribution or use unmodified OFL lettering if needed. System font choices are not shipped font files. |

**Result:** no missing hosted asset found. Licensing evidence is recorded, not legal clearance. Confirm rights for reference-derived art and lettering and applicable store terms before separate reuse. No asset removed, swapped or repackaged. Release rehearsal still depends on prior testing, including uncoached opening, controls and device evidence. Continue the first-district polish list separately.

## Current inventory

| Hosted reference | Dimensions, duration or font | Direct references at save 600 |
|---|---|---|
| `cdn/music-medieval-castile-solemn-male-plainchant-low-fiddle-soft-metallic-ticking-and-plucked-lute-minimal-dark-ambient-loop.mp3` | 44.30 s | soundscape.yml:2 |
| `cdn/sfx-boot-squelch-in-wet-mud.mp3` | 0.35 s | underlay.js:9 |
| `cdn/sfx-brief-quiet-feather-wing-flutter-large-bird-taking-flight.mp3` | 1.26 s | fauna.js:70 |
| `cdn/sfx-brief-wooden-cart-wheel-crushing-a-thin-crust-of-snow.mp3` | 1.74 s | underlay.js:14 |
| `cdn/sfx-brief-wooden-cart-wheel-rolling-rumble-on-flagstones.mp3` | 3.80 s | underlay.js:19 |
| `cdn/sfx-bundle-of-wood-falling-from-a-cart.mp3` | 1.41 s | life.js:146 |
| `cdn/sfx-cold-river-chattering-through-rocks.mp3` | 8.00 s | wilds.js:28 |
| `cdn/sfx-cold-wind-in-the-cypress-trees-loop.mp3` | 10.00 s | weather.js:206 |
| `cdn/sfx-cot-straw-bedding-rustle-soft-breath.mp3` | 2.81 s | homestead.js:13, siesta.js:78 |
| `cdn/sfx-deep-heavy-tree-trunk-slams-into-forest-floor-branches-snap.mp3` | 2.78 s | litter.js:12 |
| `cdn/sfx-distant-sheep-bells-and-bleating-outdoors.mp3` | 9.88 s | life.js:146 |
| `cdn/sfx-dreamy-ethereal-wordless-choir-swell-harp-shimmering-bells.mp3` | 5.38 s | siesta.js:63 |
| `cdn/sfx-dry-tinder-starts-crackling-quiet-fire-ignites.mp3` | 3.37 s | fireside.js:4 |
| `cdn/sfx-dull-wooden-log-thunk-onto-another-log.mp3` | 0.65 s | bankwork.js:13, fireside.js:4, homestead.js:74, life.js:72 |
| `cdn/sfx-fire-sharp-resin-pop-short-sizzle.mp3` | 1.23 s | fireside.js:5 |
| `cdn/sfx-flint-steel-short-metallic-scrape-spark.mp3` | 0.76 s | keeper.js:35, stroke.js:3 |
| `cdn/sfx-gentle-stream-running-over-stones-distant-frogs.mp3` | 10.00 s | wilds.js:28 |
| `cdn/sfx-glass-potion-bottle-cork-chime.mp3` | 1.71 s | distil.js:7, keeperLeaves.js:16, stride.js:45 |
| `cdn/sfx-hand-plucking-leaves-grass-rustle.mp3` | 1.26 s | distil.js:7 |
| `cdn/sfx-heavy-linen-cloth-shuffle-and-fold.mp3` | 2.85 s | keeper.js:35, life.js:70, life.js:165, register.js:9, verge.js:51 |
| `cdn/sfx-heavy-log-splashes-into-water.mp3` | 1.83 s | litter.js:12 |
| `cdn/sfx-heavy-rain-on-gravel-and-trees-loop.mp3` | 10.00 s | weather.js:207 |
| `cdn/sfx-heavy-shovelful-dirt-stones-tumbling-dull-thump.mp3` | 1.77 s | keeper.js:35, register.js:9 |
| `cdn/sfx-honeybee-soft-flying-past-flowers.mp3` | 2.79 s | pollinator.js:9 |
| `cdn/sfx-hundreds-crows-crying-and-flapping-wings-passing-overhead.mp3` | 7.84 s | arrival.js:28 |
| `cdn/sfx-iron-spade-chopping-gritty-earth-crunch-gravel-short-thump.mp3` | 0.55 s | keeper.js:35 |
| `cdn/sfx-iron-thumb-latch-clink-short-wooden-door-hinge-creak.mp3` | 1.91 s | hutdoor.js:103, postigo.js:56 |
| `cdn/sfx-leather-bellows-puff-fire-crackle.mp3` | 1.76 s | distil.js:7 |
| `cdn/sfx-light-pond-lapping-solo-marsh-frog-croaks.mp3` | 7.75 s | wilds.js:28 |
| `cdn/sfx-loud-sharp-thunder-crack-followed-by-long-rumble.mp3` | 7.46 s | weather.js:204 |
| `cdn/sfx-metal-pick-chips-rock-dull-clank.mp3` | 0.46 s | keeper.js:35 |
| `cdn/sfx-oak-door-shuts-solid-thunk-iron-latch-click.mp3` | 1.32 s | hutdoor.js:84 |
| `cdn/sfx-old-heavy-oak-double-gate-creak-metal-latch.mp3` | 3.56 s | homestead.js:13 |
| `cdn/sfx-one-boot-step-in-crunchy-snow.mp3` | 0.72 s | underlay.js:10 |
| `cdn/sfx-one-boot-step-on-short-wet-grass.mp3` | 0.54 s | underlay.js:11 |
| `cdn/sfx-one-bootstep-in-crunchy-snow.mp3` | 0.65 s | keeper.js:35 |
| `cdn/sfx-one-distant-wild-barn-owl-raspy-screech-outdoor-night.mp3` | 2.35 s | fauna.js:72 |
| `cdn/sfx-one-horse-hoof-plunges-into-shallow-water-short-splash.mp3` | 0.93 s | underlay.js:53 |
| `cdn/sfx-one-man-shivering-in-cold-short-trembling-exhale-close-no-words.mp3` | 1.36 s | wool.js:20 |
| `cdn/sfx-one-small-rain-drop-plip-on-stone.mp3` | 0.67 s | life.js:502 |
| `cdn/sfx-pick-up-single-oak-billet-from-woodpile-wood-scrape.mp3` | 1.33 s | fireside.js:4, life.js:71 |
| `cdn/sfx-quick-short-scurry-small-animal-bounding-through-dry-grass.mp3` | 1.39 s | fauna.js:28 |
| `cdn/sfx-quiet-dry-single-coal-pop-and-tick.mp3` | 0.89 s | fireside.js:5 |
| `cdn/sfx-resonant-heavy-medieval-single-church-bell-toll-long-outdoor-echo.mp3` | 11.46 s | arrival.js:28, keeper.js:35, register.js:9 |
| `cdn/sfx-rolling-distant-thunder-over-mountains.mp3` | 9.83 s | weather.js:204 |
| `cdn/sfx-several-distant-medieval-village-voices-murmur-in-spanish.mp3` | 8.00 s | life.js:146 |
| `cdn/sfx-sharp-axe-chop-into-hardwood-tree.mp3` | 0.83 s | homestead.js:13 |
| `cdn/sfx-short-heavy-firewood-bundle-pickup.mp3` | 0.89 s | homestead.js:13 |
| `cdn/sfx-short-lonely-pilgrim-bell-over-fields.mp3` | 2.71 s | life.js:146 |
| `cdn/sfx-short-slow-mouth-blowing-air-to-revive-fire.mp3` | 1.85 s | fireside.js:4 |
| `cdn/sfx-short-swishing-grass-pressed-down-by-rolling-cart-wheel.mp3` | 1.29 s | underlay.js:18 |
| `cdn/sfx-short-wood-fire-snaps-with-double-pop.mp3` | 1.36 s | fireside.js:5 |
| `cdn/sfx-short-wooden-cart-wheel-rolling-over-gritty-dirt-gravel.mp3` | 2.31 s | underlay.js:15 |
| `cdn/sfx-short-wooden-cart-wheel-rolling-through-water-bow-wave-spray.mp3` | 1.83 s | underlay.js:21 |
| `cdn/sfx-short-wooden-wagon-axle-creak-and-rattle.mp3` | 1.89 s | tread.js:149 |
| `cdn/sfx-single-boot-footstep-dirt-gravel.mp3` | 0.70 s | underlay.js:7 |
| `cdn/sfx-single-boot-step-in-crunchy-snow.mp3` | 0.72 s | register.js:9 |
| `cdn/sfx-single-bootstep-in-shallow-stream-quick-splash-river-stones.mp3` | 0.91 s | underlay.js:12 |
| `cdn/sfx-single-footstep-on-loose-river-pebbles.mp3` | 0.40 s | underlay.js:6 |
| `cdn/sfx-single-heavy-leg-wade-deep-water-slosh-splash-short.mp3` | 1.28 s | underlay.js:36 |
| `cdn/sfx-single-horse-hoof-thud-on-soft-earth.mp3` | 0.90 s | underlay.js:53 |
| `cdn/sfx-single-medieval-fire-steel-hits-flint-short-metal-scritch.mp3` | 0.83 s | fireside.js:4 |
| `cdn/sfx-single-shod-horse-hoof-clop-on-stone.mp3` | 0.83 s | underlay.js:53 |
| `cdn/sfx-single-short-boot-crack-on-frozen-earth.mp3` | 0.56 s | underlay.js:8 |
| `cdn/sfx-single-weary-breathy-exhale-from-exertion-close-no-words.mp3` | 1.31 s | wool.js:20 |
| `cdn/sfx-single-wooden-wheel-rolling-through-thick-sticky-mud.mp3` | 3.83 s | underlay.js:20 |
| `cdn/sfx-small-brass-tick.mp3` | 0.34 s | siesta.js:72 |
| `cdn/sfx-small-clay-bowl-set-down-on-wooden-table-short-knock.mp3` | 0.57 s | register.js:134 |
| `cdn/sfx-small-flock-of-crows-flapping-and-cawing.mp3` | 3.11 s | life.js:146 |
| `cdn/sfx-small-iron-chain-pulled-two-clinks.mp3` | 0.78 s | distil.js:7 |
| `cdn/sfx-small-lizard-scurry-dry-leaves.mp3` | 1.40 s | pollinator.js:9 |
| `cdn/sfx-small-oak-tree-cracking-creaking-falling-branches-crash.mp3` | 5.41 s | homestead.js:13 |
| `cdn/sfx-soft-cloth-rustle.mp3` | 0.85 s | keeperLeaves.js:51, stride.js:35, stride.js:39, walk.js:76 |
| `cdn/sfx-soft-leather-boot-step-on-indoor-stone-floor.mp3` | 0.46 s | underlay.js:5 |
| `cdn/sfx-soft-wood-fire-hearth-crackling-loop.mp3` | 10.00 s | fireside.js:148 |
| `cdn/sfx-steel-blade-grinding-on-hone-two-scrapes.mp3` | 2.51 s | keeper.js:35 |
| `cdn/sfx-stone-mortar-and-pestle-grinding-herbs.mp3` | 1.92 s | distil.js:7 |
| `cdn/sfx-stream-rushing-past-turning-mill-paddles-loop.mp3` | 10.00 s | bankwork.js:11 |
| `cdn/sfx-taut-hemp-rope-straining-wood-creak-short.mp3` | 1.35 s | keeper.js:35, register.js:9, tread.js:150 |
| `cdn/sfx-thick-paper-page-turned.mp3` | 1.26 s | codex.js:7, keeper.js:35 |
| `cdn/sfx-thick-paper-sheet-turned.mp3` | 0.84 s | register.js:9 |
| `cdn/sfx-tiny-hot-oil-lamp-spits-faint-hiss.mp3` | 1.23 s | fireside.js:152 |
| `cdn/sfx-two-castilian-field-workers-brief-quiet-indistinct-exchange.mp3` | 2.92 s | life.js:371 |
| `cdn/sfx-water-poured-from-pottery-jug.mp3` | 3.09 s | distil.js:7, stroke.js:66 |
| `cdn/sfx-water-slosh-in-bowl.mp3` | 1.14 s | keeper.js:301 |
| `cdn/sfx-water-splashes-in-stone-gutter.mp3` | 2.68 s | keeper.js:35 |
| `cdn/sfx-wide-deep-river-current-swelling-along-gravel-shore.mp3` | 9.68 s | wilds.js:28 |
| `cdn/sfx-wooden-wheel-dull-clunk.mp3` | 0.83 s | tread.js:150 |
| `cdn/texture-aged-chestnut-work-glove-leather-small-scuffs-and-seams.png.pbr.json` | 1024 × 1024 | bearer.js:6 |
| `cdn/texture-aged-red-terracotta-clay-stained-ochre-moss.png.pbr.json` | 1024 × 1024 | grove.js:9 |
| `cdn/texture-crumbling-old-lime-whitewash-adobe-wall.png.pbr.json` | 1024 × 1024 | grove.js:11 |
| `cdn/texture-dark-hammered-forged-iron-worn-blued-steel-pitted-scale.png.pbr.json` | 1024 × 1024 | relics.js:8 |
| `cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json` | 1024 × 1024 | billet.js:5, coppice.js:12, coppiceWood.js:7, grove.js:7, woodland.js:2 |
| `cdn/texture-dark-olive-green-dense-cypress-foliage.png.pbr.json` | 1024 × 1024 | grove.js:13 |
| `cdn/texture-dark-weathered-chestnut-oak-wood-vertical-grain.png.pbr.json` | 1024 × 1024 | parish.js:6 |
| `cdn/texture-medieval-castilian-church-honey-ocher-limestone-blocks-uneven-ashlar-weathered-mortar-dark-crevices.png.pbr.json` | 1024 × 1024 | parish.js:4 |
| `cdn/texture-natural-ivory-linen-coarse-woven-fine-speckles.png.pbr.json` | 1024 × 1024 | bearer.js:6, rag.js:3, relics.js:7 |
| `cdn/texture-ochre-brown-crumbly-earth-grit-pebbles.png.pbr.json` | 1024 × 1024 | relics.js:10 |
| `cdn/texture-old-spanish-curved-terracotta-roof-tiles.png.pbr.json` | 1024 × 1024 | grove.js:10 |
| `cdn/texture-old-vermillion-red-terracotta-spanish-barrel-roof-tiles.png.pbr.json` | 1024 × 1024 | parish.js:7 |
| `cdn/texture-realistic-dry-olive-grass-bare-soil-thin-dead-leaves.png.pbr.json` | 1024 × 1024 | land/ground.js:5 |
| `cdn/texture-realistic-earth-bank-cut-red-ochre-clay-and-small-rocks-damp-soil.png.pbr.json` | 1024 × 1024 | land/ground.js:5 |
| `cdn/texture-realistic-rustic-castilian-dark-chestnut-soil-clods-pebbles-sparse-straw.png.pbr.json` | 1024 × 1024 | grove.js:12, land/ground.js:5 |
| `cdn/texture-rusty-brown-maritime-pine-bark-deep-irregular-flaky-plates.png.pbr.json` | 1024 × 1024 | woodland.js:2 |
| `cdn/texture-warm-pale-weathered-pitted-limestone-lichen.png.pbr.json` | 1024 × 1024 | relics.js:9 |
| `cdn/texture-weathered-honey-oak-deep-aged-dark-grain-small-splits.png.pbr.json` | 1024 × 1024 | billet.js:5, relics.js:6, yard.js:5 |
| `cdn/texture-weathered-split-hewn-old-oak-wood-grain-vertical-grey-brown.png.pbr.json` | 1024 × 1024 | coppiceWood.js:7, grove.js:6 |
| `cdn/texture-wet-riverbed-rounded-light-tan-and-slate-smooth-river-pebbles-gravel-sand.png.pbr.json` | 1024 × 1024 | land/ground.js:5 |
| `cdn/texture-worn-pale-golden-limestone-chisel-marks-weather-stained-black-lichen.png.pbr.json` | 1024 × 1024 | parish.js:5 |
| `cdn/texture-worn-rugged-grey-ochre-limestone-green-lichen.png.pbr.json` | 1024 × 1024 | grove.js:8, yard.js:5 |
| `cdn/value.0446207e2ce80315e6d4aa96b2bf952d3325e051d3727f03036ff5817809f95a.webp` | 800 × 1028 | illumination.js:3 |
| `cdn/value.073e8f6dcb8518fdf2e7dbfc5f186691b8af3c975698d3090a36ea1490fedec1.webp` | 800 × 1042 | illumination.js:4 |
| `cdn/value.0809967a5c6b50067478336839f267490a376efdaee8d0d9ec3f3748634ae949.webp` | 540 × 594 | illumination.js:5 |
| `cdn/value.136d4d4d3972dd718a67d5a49e529903883b5a60560c6707e8bd9f21c2d0ebc5.webp` | 1328 × 901 | illumination.js:6 |
| `cdn/value.39f52bc8201c12397b356a2f227fb9a2635087a3888578ef3a3d8b5c7e572056.webp` | 1536 × 119 | belt.js:41 |
| `cdn/value.3e79a00dd8676cba3b83cb52ab28c36fd2651ad6405f6b2a5e7cd1cb7e201aa9.webp` | 1536 × 162 | field.js:17 |
| `cdn/value.4339a4bb97a0ccc185a2ad0307cd0aca6aac3e334a650be9fd4adc46827a23e2.webp` | 385 × 324 | illumination.js:7 |
| `cdn/value.44982167b2f53ce21aa09e3411d31c88185717e072ef96afd02232ab54482ff5.webp` | 160 × 124 | illumination.js:9 |
| `cdn/value.5c0a644aa6710ab2e221475c67420355e33b278472cdcaa87ad80adc93074fca.ttf` | San Bartolome · OFL 1.1 | illumination.js:13 |
| `cdn/value.5c92672bf4d6bbbbd0aa9e24e1fdf4b782392461e99b760209961428492c8869.webp` | 740 × 190 | missal.js:19 |
| `cdn/value.6a13d243b5428bb8944bc69342cc62d5589b099aca6f0ab0eeedd20cfd1fa534.webp` | 408 × 449 | illumination.js:8 |
| `cdn/value.780800d06d8beba65e422673c24f633d930ed03c369e0d43e400b19d7a526b00.png` | 1536 × 1024 | woodland.js:4 |
| `cdn/value.7ffe59390300253134cb89d4e61cee7d5b7706aa37915e850b523807abe4632b.webp` | 1152 × 864 | illumination.js:11 |
| `cdn/value.8948145ab016e63eae6bd4069bac5c030dbe6649f9926ea775193aa4c91223a9.webp` | 800 × 640 | field.js:95 |
| `cdn/value.91490b78c443290519e9f26e68949303361a3346ed14098a45475ad84f808d3a.webp` | 1536 × 512 | belt.js:6 |
| `cdn/value.aa9dfeda3a2ca562a15649f87aaea7ff60bfa5103fed3f13475d99d0a1c3deb6.png` | 512 × 512 | look.js:6 |
| `cdn/value.b7e30a9973def2110a6907c7088e4e065319f87d40c3c8ac16cd7c2f69b69f69.webp` | 1280 × 160 | illumination.js:2 |
| `cdn/value.e319a5cd6321a0ae15dc475003fd1f73242b35d1f65e2265de50b4638a9115f7.webp` | 98 × 98 | illumination.js:10 |
