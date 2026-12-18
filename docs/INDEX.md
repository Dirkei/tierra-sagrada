# Source atlas

121 tracked game and evidence files. 95 scripts. Only static relative imports are shown. Spawn also discovers components by name and YAML. An empty row does not establish dead code.

| Path | Exports | Local imports |
| --- | --- | --- |
| [AGENTS.md](../AGENTS.md) | — | — |
| [CLAUDE.md](../CLAUDE.md) | — | — |
| [anatomy.js](../anatomy.js) | beast, skin | — |
| [architecture.txt](../architecture.txt) | — | — |
| [arrival.js](../arrival.js) | attributes, local, mesh, schema, shader, step | — |
| [banks.yml](../banks.yml) | — | — |
| [bankwork.js](../bankwork.js) | attributes, bounds, mesh, schema, shader, step, surfaces | [parish.js](../parish.js) |
| [bearer.js](../bearer.js) | attributes, bounds, lods, mesh, schema, shader, surfaces | [anatomy.js](../anatomy.js) |
| [belt.js](../belt.js) | belt | [illumination.js](../illumination.js), [register.js](../register.js), [simples.js](../simples.js) |
| [billet.js](../billet.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [botica.yml](../botica.yml) | — | — |
| [boticaLeaves.js](../boticaLeaves.js) | boticaBook, herbGuide | [distil.js](../distil.js), [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [canopy.js](../canopy.js) | attributes, bounds, lods, mesh, schema, shader, step, surfaces, textures | [woodland.js](../woodland.js) |
| [cantons.js](../cantons.js) | districts, workBounds, yardEdge, yards | — |
| [cells.js](../cells.js) | frontTime, inflow, lightning, local, replayContact, skyAt, skyWatch, stretch, windAngle | — |
| [checks/contact.md](../checks/contact.md) | — | — |
| [checks/court.md](../checks/court.md) | — | — |
| [checks/roads.md](../checks/roads.md) | — | — |
| [checks/stages.md](../checks/stages.md) | — | — |
| [circuit.js](../circuit.js) | ahead, band, bends, bonus, clearing, clerks, fare, fork, hubs, legs, lengths, miles, order, parcel, rank, remaining, reserve, road, roads, shops, vendors, ward | [cantons.js](../cantons.js) |
| [coatLoad.js](../coatLoad.js) | local, schema | — |
| [codex.js](../codex.js) | opening, show | [boticaLeaves.js](../boticaLeaves.js), [illumination.js](../illumination.js), [keeperLeaves.js](../keeperLeaves.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js) |
| [coppice.js](../coppice.js) | attributes, bounds, mesh, schema, shader, step, surfaces | [circuit.js](../circuit.js), [forest.js](../forest.js), [land/ground.js](../land/ground.js), [litter.js](../litter.js), [outlying.js](../outlying.js), [roots.js](../roots.js), [stations.js](../stations.js) |
| [coppice.yml](../coppice.yml) | — | — |
| [coppiceWood.js](../coppiceWood.js) | attributes, bounds, local, mesh, schema, shader, surfaces | — |
| [cottage.js](../cottage.js) | attributes, bounds, mesh, schema, shader, surfaces | [parish.js](../parish.js), [relics.js](../relics.js) |
| [cottage.yml](../cottage.yml) | — | — |
| [croft.js](../croft.js) | attributes, bounds, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [croft.yml](../croft.yml) | — | — |
| [design.md](../design.md) | — | — |
| [distil.js](../distil.js) | botica, injury, spots | [land/ground.js](../land/ground.js), [simples.js](../simples.js), [timber.js](../timber.js), [wilds.js](../wilds.js) |
| [draft.js](../draft.js) | pipeline, pointerEvents, schema, shader, vertexCount | — |
| [eye.js](../eye.js) | local, schema, step | — |
| [fauna.js](../fauna.js) | local, schema, step | — |
| [fauna.yml](../fauna.yml) | — | — |
| [faunaSkin.js](../faunaSkin.js) | attributes, bounds, local, mesh, pointerEvents, schema, shader | [anatomy.js](../anatomy.js) |
| [field.js](../field.js) | field | [illumination.js](../illumination.js) |
| [firelick.js](../firelick.js) | bounds, detailRange, instances, pipeline, pointerEvents, schema, shader, vertexCount | — |
| [fireside.js](../fireside.js) | drawFire, hearthJob, prepareFire | [timber.js](../timber.js), [weather.js](../weather.js) |
| [flock.js](../flock.js) | attributes, bounds, mesh, schema, shader | [anatomy.js](../anatomy.js) |
| [follow.js](../follow.js) | — | — |
| [footing.js](../footing.js) | footing | [cantons.js](../cantons.js) |
| [footingWeather.js](../footingWeather.js) | contact, dressing, immersion, response, stones, underfoot, wheelPace | [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [weather.js](../weather.js) |
| [forest.js](../forest.js) | forestTime, safeYaw, treeJob | [land/ground.js](../land/ground.js), [litter.js](../litter.js), [timber.js](../timber.js) |
| [geometry/look.js](../geometry/look.js) | listed, shader | — |
| [geometry/scatter.js](../geometry/scatter.js) | forestSite, sandy, scatter, site, stand, surfaces, textures | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [land/ground.js](../land/ground.js), [roots.js](../roots.js), [waters.js](../waters.js), [woodland.js](../woodland.js) |
| [grove.js](../grove.js) | attributes, lods, mesh, schema, shader, surfaces | — |
| [grove.yml](../grove.yml) | — | — |
| [historyNotes.js](../historyNotes.js) | notes | — |
| [homestead.js](../homestead.js) | chores, homestead | [fireside.js](../fireside.js), [forest.js](../forest.js), [hutdoor.js](../hutdoor.js), [oakSign.js](../oakSign.js), [postigo.js](../postigo.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [husbandry.js](../husbandry.js) | attributes, bounds, mesh, schema, shader, surfaces | [cottage.js](../cottage.js), [grove.js](../grove.js) |
| [husbandry.yml](../husbandry.yml) | — | — |
| [hutdoor.js](../hutdoor.js) | attributes, bounds, doorBlock, doorJob, doorStep, mesh, schema, shader, surfaces | [bearer.js](../bearer.js), [relics.js](../relics.js) |
| [hydro.js](../hydro.js) | depthAt, level, waterKind | [cells.js](../cells.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js) |
| [illumination.js](../illumination.js) | hand, images, widths | — |
| [instinct.js](../instinct.js) | local, schema | — |
| [keeper.js](../keeper.js) | schema, starts, step | [cells.js](../cells.js), [circuit.js](../circuit.js), [distil.js](../distil.js), [fireside.js](../fireside.js), [footingWeather.js](../footingWeather.js), [homestead.js](../homestead.js), [life.js](../life.js), [missal.js](../missal.js), [register.js](../register.js), [simples.js](../simples.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [timber.js](../timber.js), [tread.js](../tread.js), [verge.js](../verge.js), [wade.js](../wade.js), [weather.js](../weather.js), [wool.js](../wool.js) |
| [keeperLeaves.js](../keeperLeaves.js) | condition, keeperBook | [register.js](../register.js), [simples.js](../simples.js) |
| [land/ground.js](../land/ground.js) | across, chunkSize, column, drove, dye, land, lies, matter, surfaces | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [waters.js](../waters.js) |
| [lay.yml](../lay.yml) | — | — |
| [life.js](../life.js) | local, roadside, schema, step | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [litter.js](../litter.js) | attributes, impact, local, mesh, pointerEvents, schema, shader, step | [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [weather.js](../weather.js) |
| [look.js](../look.js) | detailRange, shader, textures | [weather.js](../weather.js) |
| [mere.js](../mere.js) | attributes, bounds, buffers, local, mesh, pipeline, pointerEvents, schema, shader, under | [wade.js](../wade.js), [waters.js](../waters.js) |
| [missal.js](../missal.js) | hud, readBook | [boticaLeaves.js](../boticaLeaves.js), [codex.js](../codex.js), [field.js](../field.js), [illumination.js](../illumination.js), [parishLeaves.js](../parishLeaves.js), [simples.js](../simples.js), [timber.js](../timber.js), [wool.js](../wool.js) |
| [oakSign.js](../oakSign.js) | attributes, bounds, cutHeight, local, mesh, schema, shader | — |
| [outlying.js](../outlying.js) | schema, step | [circuit.js](../circuit.js), [land/ground.js](../land/ground.js), [planting.js](../planting.js), [roots.js](../roots.js) |
| [pad.js](../pad.js) | pressed | — |
| [parish.js](../parish.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [parishLeaves.js](../parishLeaves.js) | graveGuide, parishBook | [historyNotes.js](../historyNotes.js), [register.js](../register.js), [simples.js](../simples.js) |
| [planting.js](../planting.js) | planting | [land/ground.js](../land/ground.js) |
| [pollinator.js](../pollinator.js) | attributes, bounds, local, mesh, schema, shader, step | [anatomy.js](../anatomy.js) |
| [pollinators.yml](../pollinators.yml) | — | — |
| [postigo.js](../postigo.js) | attributes, bounds, mesh, schema, shader, surfaces, windowJob, windows | [hutdoor.js](../hutdoor.js) |
| [powder.js](../powder.js) | attributes, local, mesh, pointerEvents, schema, shader, shed, step | [cells.js](../cells.js) |
| [procession.js](../procession.js) | attributes, bounds, mesh, schema, shader, surfaces | [anatomy.js](../anatomy.js), [grove.js](../grove.js) |
| [quarter.js](../quarter.js) | attributes, bounds, lods, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [rag.js](../rag.js) | attributes, mesh, schema, shader, surfaces | — |
| [register.js](../register.js) | access, account, cap, convoy, cost, fees, fieldWalk, goalText, goods, jobs, ledger, name, parts, pendingTime, plot, pounds, preparation, prices, profile, quote, record, request, rig, stones, unlock, willLock | [circuit.js](../circuit.js), [land/ground.js](../land/ground.js), [tread.js](../tread.js) |
| [relics.js](../relics.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [research.md](../research.md) | — | — |
| [riparian.js](../riparian.js) | schema | — |
| [roadLeaves.js](../roadLeaves.js) | roadsBook | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [register.js](../register.js) |
| [roots.js](../roots.js) | ridge, spaceFor, trail | [circuit.js](../circuit.js), [waters.js](../waters.js) |
| [rushes.js](../rushes.js) | attributes, bounds, mesh, schema, shader | — |
| [sierra.js](../sierra.js) | attributes, bounds, lods, mesh, schema, shader, step, surfaces | [grove.js](../grove.js), [land/ground.js](../land/ground.js) |
| [simples.js](../simples.js) | applyDose, base, fields, health, heat, herbs, homeTier, inventory, linenReason, names, pages, pairs, recovery, sicknessRate, symptoms, treat, wrapCut | — |
| [snowRump.js](../snowRump.js) | local, schema | — |
| [soundscape.yml](../soundscape.yml) | — | — |
| [southBank.yml](../southBank.yml) | — | — |
| [sparks.js](../sparks.js) | local, schema, step | — |
| [spatter.js](../spatter.js) | attributes, local, mesh, pointerEvents, schema, shader, spray, step | [land/ground.js](../land/ground.js) |
| [stations.js](../stations.js) | schema, step | [circuit.js](../circuit.js), [land/ground.js](../land/ground.js), [planting.js](../planting.js), [roots.js](../roots.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [stillroom.js](../stillroom.js) | attributes, bounds, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [stride.js](../stride.js) | stride | [belt.js](../belt.js), [register.js](../register.js), [simples.js](../simples.js) |
| [stroke.js](../stroke.js) | stroke | [land/ground.js](../land/ground.js) |
| [sun.yml](../sun.yml) | — | — |
| [thread.js](../thread.js) | attributes, mesh, schema, shader | — |
| [timber.js](../timber.js) | duration, embers, fireTime, nextWood, pileRows, restTime, store, timberFields, woods | — |
| [tinder.js](../tinder.js) | attributes, bounds, mesh, schema, shader, surfaces | [relics.js](../relics.js) |
| [tread.js](../tread.js) | attributes, axle, boots, buffers, hoof, local, mesh, pointerEvents, press, schema, shader, step | [cells.js](../cells.js), [footingWeather.js](../footingWeather.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [spatter.js](../spatter.js), [underlay.js](../underlay.js), [wade.js](../wade.js) |
| [tribute.js](../tribute.js) | attributes, mesh, schema, shader | — |
| [underlay.js](../underlay.js) | heel, hoofSound, rim | — |
| [upland.js](../upland.js) | attributes, bounds, lods, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [verge.js](../verge.js) | attributes, crossing, mesh, schema, shader, surfaces | [circuit.js](../circuit.js), [grove.js](../grove.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js) |
| [visitor.js](../visitor.js) | attributes, bounds, habitat, local, lods, mesh, schema, shader, step | [anatomy.js](../anatomy.js), [cells.js](../cells.js), [circuit.js](../circuit.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [powder.js](../powder.js), [waters.js](../waters.js) |
| [wade.js](../wade.js) | ford, ring, splash, wakes | [footingWeather.js](../footingWeather.js), [spatter.js](../spatter.js) |
| [walk.js](../walk.js) | schema, starts, step | [footing.js](../footing.js), [hutdoor.js](../hutdoor.js), [land/ground.js](../land/ground.js), [pad.js](../pad.js), [register.js](../register.js), [tread.js](../tread.js) |
| [wares.js](../wares.js) | attributes, bounds, mesh, schema, shader, surfaces | [relics.js](../relics.js) |
| [washbowl.js](../washbowl.js) | attributes, bounds, mesh, schema, shader | — |
| [watchpiece.js](../watchpiece.js) | local, schema | — |
| [waters.js](../waters.js) | bank, channel, district, inlet, shore | [circuit.js](../circuit.js) |
| [weather.js](../weather.js) | airLoss, buffers, climate, detailRange, forecast, instances, local, pipeline, pointerEvents, roomLight, schema, setApertures, shader, step, vertexCount | [cells.js](../cells.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js) |
| [wilds.js](../wilds.js) | local, regrow, schema, sprig, step | [circuit.js](../circuit.js), [geometry/scatter.js](../geometry/scatter.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [roots.js](../roots.js), [visitor.js](../visitor.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [woodland.js](../woodland.js) | surfaces, textures, tree | — |
| [wool.js](../wool.js) | wool, woolTip | [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [work.yml](../work.yml) | — | — |
| [world.config.yaml](../world.config.yaml) | — | — |
| [world.yml](../world.yml) | — | — |
| [yard.js](../yard.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [you.yml](../you.yml) | — | — |

## Engine inventory from architecture spec 363

### roots

- world.yml — tool order: lib/land, lib/light, lib/sky, lib/geometry, lib/sdf, lib/light/indirect, lib/sound, lib/physics, lib/clouds, lib/fog, lib/tone, weather, outlying, stations, life, wilds, canopy, powder, arrival, follow.
- you.yml — player's thing carries walk, keeper, motion/move and physics/body; keeper.js sets room.solo=true.
- walk.js and lib/motion/move — read keeper movement and jump input, check doors and footing, charge stamina for eligible keeper jumps, then move the player through terrain.
- eye.js and follow.js — find the local player's person and pose, then place this device's first-person camera.
- keeper.js — per-player coordinator for burial work, routes, homestead, fire, timber, botica, exposure, linen and book controls; delegates to focused helpers.
- land/ground.js — chunked terrain and soil data; lib/land draws it, keeper.js/register.js edit graves and paths, and scenery queries ground height.
- register.js and missal.js — register owns account, route, job and convoy logic; missal presents HUD and codex.js book, road, inventory and trade interfaces, with field.js desktop HUD.
- world.config.yaml — Tierra Sagrada identity and named destination anchors; design.md and research.md record game choices and historical framing.

### ownership

- keeper.js — per-player commission/day/stage, burial work, movement/job, domestic/fire/botica, exposure and timber fields; writes jumpSide for touch HUD placement. stride.js writes jumpCost and owns the Jump control/fatigue display.
- register.js account fields (spread into keeper schema) — route, approach, receipts, records, burials, stock, duty and convoy state; measured/movingTime and activeTime/activePay/activeCount/activeLoads track completed timed trips.
- forest.js — local cut-tree patches synchronize keeper.cutAngle/cutX/cutZ/cutEnd/cutState with attached tree, stump, logs and scar visuals; treeJob selects eligible stands.
- timber.js — woods species profiles plus timberFields: potStart, pileKind, fireKind, cutClock, cutAngle/X/Z/end/state, oakLeft; store(), nextWood() and pileRows() manage wood types.
- fauna.js — local=true wildlife state/behavior for fauna.kind; faunaSkin.js draws kind-specific bodies using anatomy.js skin().
- life.js — local=true generated settlement dressing, residents, actors and transient roadside episode; now places cantons.yards quarter pieces, clerk stops and shelter points.
- wilds.js — local=true nearby cover, harvest markers and generated critters/plants; regrow()/sprig() manage recovery and keeper harvest records sites.
- powder.js writes local coatLoad and snowRump on fauna/visitor things; snowRump.js declares local f32, and powderLayer uses them for animal snow coverage.

### shared

- circuit.js — canonical roads, ids, destinations, rank, hubs, shops, clerks/vendors and fare queries; imports cantons.js; used by register.js, stations.js, wilds.js and roadLeaves.js.
- cantons.js — 24 district records plus yards, workBounds and yardEdge: trade/approach, footprints, three desk-relative walkable work courts and scalar-compatible worn-area boundary; consumed by circuit.js, land/ground.js, life.js, footing.js and UI.
- waters.js and hydro.js — bank/waterway queries and shared water level/depth from cells.js catchment input; terrain, wilds.js, visitor.js, wade.js and scenery consume them.
- cells.js — deterministic rain/snow paths and lightning; weather.js climate/deposits and hydro.js inflow use its tracks.
- land/ground.js — loam, grass, cut and shingle surfaces, 2 m chunks, matter/dye and column/land/lying queries; lib/land renders it and yardEdge shapes the new work-court ground.
- weather.js — climate, forecast, apertures, precipitation buffers/instances and room lighting; keeper.js, homestead.js, fireside.js, wool.js and life.js consume climate.
- roots.js and geometry/scatter.js — shared trail/stand placement, site and forest-site queries, terrain-adjusted scatter and footprint checks; scatter excludes the three yard courts and is used by stations.js, coppice.js, outlying.js and wildlife.
- timber.js — woods species profiles plus timberFields (including cutAngle and 512 cut slots); keeper.js, forest.js, homestead.js, fireside.js and boticaLeaves.js use its storage, fuel and pile rows.

### behaviorFamilies

- relics.js — relics.kind selects burials/shrouds, bier, fixtures, crosses, tools and loose earth; keeper.js changes kinds through burial work.
- grove.js — grove.kind selects tree/planting meshes; grove.yml and stations.js place varied kinds and transforms; LOD 88 simplifies distant forms.
- parish.js — parish u8 selects church and boundary architecture; lay.yml places chapel and boundaries, and yard.js draws keeper-created fixtures.
- coppice.js — coppice.id/yaw distinguishes twelve coppice.yml oaks; keeper.chops/felled/taken/sprout govern cutting and regrowth; coppiceWood.form selects wood pieces.
- canopy.js — canopy id selects woodland.tree forms and sway shader with LOD; woodland.js shares tree geometry/materials and forest.js enables standing trees to be harvested.
- procession.js — u8 selects route signs, settlement furniture, memorials, freight, cart and horse parts; register.js supplies kinds, stations.js seeds desks; bearer.js supplies attendants.
- quarter.js — quarter u8 selects district and work-yard architecture/furniture; life.js places cantons.yards kinds 31–37 at districts 0, 4 and 5; footing.js uses cantons.workBounds for their solid footprints.
- forest.js/timber.js — species select fuel, cut counts, heights and fall behavior; 512 keeper cut slots preserve regrowth, cut angle and visible timber; fauna.kind/visitor u8 select animal forms and powder.js varies snow on coat and back.

### flows

- you.yml gives each player walk/keeper/motion/move and physics/body → walk.js checks doors/footing and requests motion; stride.js sets jumpCost and touch Jump, walk.js charges keeper.fatigue on keeper jumps; physics/body resolves contact.
- eye.js finds the local player's person and writes eye.own → follow.js reads eye.own and player pose to place the device camera.
- keeper.js reads commission, work/care and climate → advances burial stages, edits shared grave/path terrain through lib/land, and coordinates work props and East Camposanto plots.
- keeper.js calls register.ledger() → register.js writes account fields and advances route, trade, delivery and burial jobs; codex.js menu state gates work and ledger movement.
- register.js reads circuit.js road/order/rank/shop/distance/fare data → determines stops, pay, unlocks, fees and freight; stations.js and roadLeaves.js use circuit/canton geography.
- register.js writes keeper.records/burials and spawns memorial/interred/tribute things → procession.js, relics.js and tribute.js draw them; keeper.js calls convoy() for transient freight and grave props.
- keeper.js calls homestead() → homestead.js invokes forestTime()/treeJob(); forest.js stores cutAngle and cut slots, reconnects streamed trees and writes timber.store() → keeper carries billets to fireside.js fuel.
- timber.js wood profiles and pileKind/fireKind → fireside.js calculates fire duration/combustion; boticaLeaves.js reads pileRows() for the stored wood list.
- fauna.yml seeds local fauna → fauna.js updates hare/owl movement and calls sounds; faunaSkin.js reads faunaSkin kind and anatomy.js builds the mesh.
- powder.js samples weather, writes coatLoad/snowRump and spawns shed powder → faunaSkin.js and visitor.js shader powderLayer() reads coverage at each surface point; visitor.js also calls powder.shed().
- wilds.js spawns visitor kinds and harvestable growth → visitor.js reads climate, wind, snow and water to move/dress animals; keeper harvest state suppresses/regrows sites.
- life.js scans roads/cantons around mainCamera → places local courts, yards, clerk stops, shelter points, hedges and actors; cantons.yards supplies yard quarter kinds/stops, footing.js blocks yard solids, and geometry/scatter.js excludes them.

### migrationNotes

- world.yml tool order is significant: lib/light/indirect follows lib/sdf; life follows stations and precedes wilds; powder follows canopy; arrival and follow remain last.
- keeper.js sets room.solo=true; keeper/account state is per-player, route stations and lib/land grave/path edits are shared, and life.js/wilds.js/fauna.js generated ecology is local.
- circuit.js's first four road ids are permanent save data; keep them stable. District records in cantons.js are indexed by road id and shared by circuit, terrain, life and Roads UI.
- register.plot(i) and memorial scans share grave-row sequence/spacing with land/ground.js; preserve indexing and guard records to valid job indices within the 65,536-entry register; slips is a separate 16-receipt ring.
- cells.js weather tracks and weather.js CPU buffers/WGSL storm layouts stay aligned with frontTime()/stretch(), local deposits and hydro.js inflow; footingWeather.js contact helpers serve keeper, tread and wade.
- cantons.yards/workBounds/yardEdge are shared by life.js, footing.js, land/ground.js and geometry/scatter.js; keep placement, collision and terrain aligned. Keeper jumps need stride.jumpCost, charge keeper.fatigue and pause recovery 0.75 s.

### probableOrphans

- look.js — exports detailRange, textures and shader and imports weather.js/lib/clouds, but no tools list, data file, import or spawn names look.js itself.
- instinct.js — exports a local schema of stride, bow and rush, but no tools list, data file, import or spawn names it.
