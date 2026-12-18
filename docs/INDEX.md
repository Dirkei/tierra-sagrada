# Source atlas

123 tracked game and evidence files. 97 scripts. Only static relative imports are shown. Spawn also discovers components by name and YAML. An empty row does not establish dead code.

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
| [belt.js](../belt.js) | belt | [illumination.js](../illumination.js), [inspect.js](../inspect.js), [register.js](../register.js), [siesta.js](../siesta.js), [simples.js](../simples.js) |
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
| [codex.js](../codex.js) | opening, show | [boticaLeaves.js](../boticaLeaves.js), [illumination.js](../illumination.js), [inspect.js](../inspect.js), [keeperLeaves.js](../keeperLeaves.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js) |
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
| [field.js](../field.js) | field | [illumination.js](../illumination.js), [inspect.js](../inspect.js), [simples.js](../simples.js) |
| [firelick.js](../firelick.js) | bounds, detailRange, instances, pipeline, pointerEvents, schema, shader, vertexCount | — |
| [fireside.js](../fireside.js) | drawFire, hearthJob, prepareFire, sleepFire | [timber.js](../timber.js), [weather.js](../weather.js) |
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
| [homestead.js](../homestead.js) | chores, gateWay, homestead | [circuit.js](../circuit.js), [fireside.js](../fireside.js), [forest.js](../forest.js), [hutdoor.js](../hutdoor.js), [oakSign.js](../oakSign.js), [postigo.js](../postigo.js), [siesta.js](../siesta.js), [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [husbandry.js](../husbandry.js) | attributes, bounds, mesh, schema, shader, surfaces | [cottage.js](../cottage.js), [grove.js](../grove.js) |
| [husbandry.yml](../husbandry.yml) | — | — |
| [hutdoor.js](../hutdoor.js) | attributes, bounds, doorBlock, doorJob, doorStep, mesh, schema, shader, surfaces | [bearer.js](../bearer.js), [relics.js](../relics.js) |
| [hydro.js](../hydro.js) | depthAt, level, waterKind | [cells.js](../cells.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js) |
| [illumination.js](../illumination.js) | hand, images, widths | — |
| [inspect.js](../inspect.js) | effects, hint, inspect, resetTips | — |
| [instinct.js](../instinct.js) | local, schema | — |
| [keeper.js](../keeper.js) | schema, starts, step | [cells.js](../cells.js), [circuit.js](../circuit.js), [distil.js](../distil.js), [fireside.js](../fireside.js), [footingWeather.js](../footingWeather.js), [homestead.js](../homestead.js), [inspect.js](../inspect.js), [life.js](../life.js), [missal.js](../missal.js), [register.js](../register.js), [siesta.js](../siesta.js), [simples.js](../simples.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [timber.js](../timber.js), [tread.js](../tread.js), [verge.js](../verge.js), [wade.js](../wade.js), [weather.js](../weather.js), [wool.js](../wool.js) |
| [keeperLeaves.js](../keeperLeaves.js) | condition, keeperBook | [register.js](../register.js), [simples.js](../simples.js) |
| [land/ground.js](../land/ground.js) | across, chunkSize, column, drove, dye, land, lies, matter, surfaces | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [waters.js](../waters.js) |
| [lay.yml](../lay.yml) | — | — |
| [life.js](../life.js) | local, roadside, schema, step | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [litter.js](../litter.js) | attributes, impact, local, mesh, pointerEvents, schema, shader, step | [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [weather.js](../weather.js) |
| [look.js](../look.js) | detailRange, shader, textures | [weather.js](../weather.js) |
| [mere.js](../mere.js) | attributes, bounds, buffers, local, mesh, pipeline, pointerEvents, schema, shader, under | [wade.js](../wade.js), [waters.js](../waters.js) |
| [missal.js](../missal.js) | bedtime, hud, readBook | [boticaLeaves.js](../boticaLeaves.js), [codex.js](../codex.js), [field.js](../field.js), [illumination.js](../illumination.js), [inspect.js](../inspect.js), [parishLeaves.js](../parishLeaves.js), [simples.js](../simples.js), [timber.js](../timber.js), [wool.js](../wool.js) |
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
| [siesta.js](../siesta.js) | openDial, remember, restName, slumber, strength | [distil.js](../distil.js), [fireside.js](../fireside.js), [inspect.js](../inspect.js) |
| [simples.js](../simples.js) | applyDose, base, fields, fitToRecover, health, heat, herbs, homeTier, inventory, linenReason, names, pages, pairs, recovery, sicknessRate, symptoms, treat, warmthTier, wrapCut | — |
| [snowRump.js](../snowRump.js) | local, schema | — |
| [soundscape.yml](../soundscape.yml) | — | — |
| [southBank.yml](../southBank.yml) | — | — |
| [sparks.js](../sparks.js) | local, schema, step | — |
| [spatter.js](../spatter.js) | attributes, local, mesh, pointerEvents, schema, shader, spray, step | [land/ground.js](../land/ground.js) |
| [stations.js](../stations.js) | schema, step | [circuit.js](../circuit.js), [land/ground.js](../land/ground.js), [planting.js](../planting.js), [roots.js](../roots.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [stillroom.js](../stillroom.js) | attributes, bounds, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [stride.js](../stride.js) | stowForBed, stride | [belt.js](../belt.js), [register.js](../register.js), [siesta.js](../siesta.js), [simples.js](../simples.js) |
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
| [weather.js](../weather.js) | airLoss, buffers, climate, detailRange, forecast, instances, local, pipeline, pointerEvents, roomLight, schema, setApertures, settleTiles, shader, step, vertexCount | [cells.js](../cells.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [simples.js](../simples.js), [waters.js](../waters.js) |
| [wilds.js](../wilds.js) | local, regrow, schema, sprig, step | [circuit.js](../circuit.js), [geometry/scatter.js](../geometry/scatter.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [roots.js](../roots.js), [visitor.js](../visitor.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [woodland.js](../woodland.js) | surfaces, textures, tree | — |
| [wool.js](../wool.js) | wool, woolTip | [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [work.yml](../work.yml) | — | — |
| [world.config.yaml](../world.config.yaml) | — | — |
| [world.yml](../world.yml) | — | — |
| [yard.js](../yard.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [you.yml](../you.yml) | — | — |

## Engine inventory from architecture spec 397

### roots

- world.yml — tool order: lib/land, light, sky, geometry, sdf, light/indirect, sound, physics, clouds, fog, tone, weather, outlying, stations, life, wilds, canopy, powder, arrival, follow.
- you.yml — each player's thing carries walk, keeper, motion/move and physics/body; keeper.js sets room.solo=true.
- walk.js and lib/motion/move — read movement/jump input, check doors and footing, charge jump stamina, then move the player through terrain.
- eye.js and follow.js — find the local player's person and pose, then place this device's first-person camera; dream views override its pose.
- keeper.js — per-player coordinator for burial work, routes, homestead, fire, timber, botica, exposure, linen, sleep and book controls.
- land/ground.js — chunked terrain/soil; lib/land draws it, keeper.js/register.js edit graves and paths, and scenery queries ground height.
- register.js and missal.js — register owns account, route, job and convoy; missal HUD/book uses codex.js, road, inventory and trade interfaces, with field.js mobile/desktop HUD.
- world.config.yaml — game identity and destination anchors; design.md and research.md record choices and historical framing.

### ownership

- keeper.js — per-player burial, movement/job, domestic/fire/botica, exposure, timber and sleep fields; spreads timberFields; stride.js writes jumpCost and owns Jump UI.
- register.js account fields spread into keeper schema — route, approach, receipts, records, burials, stock, duty and convoy; timed-trip fields track completed work.
- forest.js — local cut-tree patches synchronize keeper cut fields with tree, stump, logs and scar visuals; treeJob selects stands.
- timber.js — wood profiles and timberFields: roomHeat, potStart, pileKind, fireKind, cutClock, cutAngle/X/Z/end/state and oakLeft; storage helpers manage fuel.
- fauna.js — local fauna.kind behavior; faunaSkin.js draws kind-specific bodies using anatomy.js skin().
- life.js — local settlement dressing, residents, actors and roadside episodes; places canton yards, clerk stops and shelters; owns streamed Las Eras grain basket stop/carrier/transfer state.
- wilds.js — local cover, harvest markers, critters and plants; regrow()/sprig() manage recovery and keeper harvest records sites.
- field.js — device-local HUD boxes; field() draws navigation, task, weather/condition alerts and status seals from keeper ail, warmth, wetness, powder, rested, boons, homeTier and rushing state.

### shared

- circuit.js — canonical roads, ids, destinations, ranks, hubs, shops, clerks/vendors and fares; imports cantons.js; used by register.js, stations.js, wilds.js and roadLeaves.js.
- cantons.js — 24 districts plus yards, workBounds and yardEdge; district 0 places quarter 38; life.js, footing.js, land/ground.js and geometry/scatter.js share its court geometry.
- waters.js/hydro.js — bank and waterway queries, water level/depth from cells.js; terrain, wilds.js, visitor.js, wade.js and scenery consume them.
- cells.js — deterministic rain/snow paths and lightning; weather.js climate/deposits and hydro.js inflow use its tracks.
- land/ground.js — loam, grass, cut and shingle surfaces, 2 m chunks, matter/dye and land/lying queries; lib/land renders it; yardEdge shapes court ground.
- weather.js — climate, forecast, apertures, precipitation buffers/instances and room light; roomHeat affects thaw/deposits; keeper.js, homestead.js, fireside.js and wool.js consume climate.
- roots.js/geometry/scatter.js — shared trails, stands, sites, terrain-adjusted scatter and footprint checks; used by stations.js, coppice.js and outlying.js.
- simples.js homeTier/recovery derives warmth benefits; homeTier is imported by field.js; timber.js timberFields declares roomHeat, fuel and 512 cut slots for keeper.js, forest.js, homestead.js and fireside.js.

### behaviorFamilies

- relics.js — relics.kind selects burials/shrouds, bier, fixtures, crosses, tools and loose earth; keeper.js changes kinds during burial work.
- grove.js — grove.kind selects tree/planting meshes; grove.yml and stations.js place varieties and transforms; LOD 88 simplifies distant forms.
- parish.js/quarter.js — parish u8 selects church/boundary architecture; quarter u8 selects district/work-yard structures including kind 35 jar stand; lay.yml places chapel/boundaries and life.js places kinds 31–38.
- coppice.js — coppice.id/yaw distinguishes twelve coppice.yml oaks; keeper.chops/felled/taken/sprout govern cutting/regrowth; coppiceWood.form selects wood.
- canopy.js — canopy id selects woodland.tree forms and sway/LOD; woodland.js shares geometry/materials; forest.js enables harvesting.
- forest.js/timber.js — species select fuel, cut counts, height and fall; 512 keeper cut slots preserve regrowth, cut angle and timber; coppice has its own twelve-oak cycle.
- draft.js — flow/cold schema fields control warm-air sheets; fireside.js writes them on temporary cottage vent things.
- verge.js — verge u8 kinds include kind 3 coiled straw grain basket with loop grips; life.js places and animates it at Las Eras and bearer.js deforms bearer geometry for its carried position.

### flows

- you.yml gives each player walk/keeper/motion/move and physics/body → walk.js checks doors/footing; stride.js writes jumpCost and touch Jump; physics/body resolves contact.
- eye.js finds the local player's person and writes eye.own/dreamLight → follow.js reads eye.own and pose, placing the camera normally or at siesta.js reverie viewpoints.
- siesta.js remembers recent keeper actions and camera poses → on sleep, slumber() drives t.sink/doze/reverie and UI; follow.js animates reclining and look.js reads eye.dreamLight for dream tint.
- homestead.js calls siesta.openDial() at the bed → siesta.js selects sleep duration; keeper.js calls slumber(), then fireside.sleepFire() advances roomHeat, fuel and fire state for chosen hours.
- siesta.strength(k) from keeper.sleepRank/rested → keeper.js increases work rate and walking pace; stride.js increases fatigue recovery; wool.js and keeperLeaves.js show sleep/rest effects.
- keeper.js reads commission, work/care and climate → advances burial stages, edits shared grave/path terrain through lib/land, coordinates props and plots.
- keeper.js calls register.ledger() → register.js writes account fields and advances route/trade/delivery/burial jobs; codex.js gates ledger movement; field.js reads keeper condition/climate/rest/boon fields and draws local status seals.
- register.js reads circuit road/order/rank/shop/distance/fare data → sets stops, pay, unlocks, fees and freight; stations.js and roadLeaves.js use circuit/canton geography.
- register.js writes keeper.records/burials and spawns memorial/interred/tribute things → procession.js, relics.js and tribute.js draw them; keeper.js makes transient freight/grave props.
- keeper.js calls homestead() → homestead.js invokes forestTime()/treeJob(); forest.js tracks streamed tree cuts, then timber.store() → keeper carries billets to fireside.js.
- timber.js wood profiles and pileKind/fireKind → fireside.js calculates combustion and roomHeat and emits draft.flow/cold → draft.js renders vents; weather.js, wool.js and simples.js consume room heat/climate.
- life.js scans roads/cantons around mainCamera → places local courts, quarter pieces and actors; for Las Eras life.js moves a verge:3 basket through jars, bench and shelf with a carrier; bearer.js shapes its carried grip geometry.

### migrationNotes

- world.yml order matters: light/indirect follows sdf; life follows stations and precedes wilds; powder follows canopy; arrival and follow remain last.
- keeper/account state is per-player; route stations and lib/land grave/path edits are shared; life.js, wilds.js and fauna.js ecology is local; keeper.js sets room.solo=true. field.js draws device-local status seals from keeper state.
- circuit.js's first four road ids are permanent save data; keep stable. cantons.js districts are indexed by road id across circuit, terrain, life and Roads UI.
- register.plot(i) and memorial scans share grave-row spacing with land/ground.js; preserve indexing and 65,536-entry bounds; slips is a separate 16-receipt ring.
- cells.js tracks and weather.js CPU buffers/WGSL layouts align with frontTime()/stretch(), local deposits and hydro.js inflow; footingWeather.js serves keeper, tread and wade.
- life.js grain carry couples its streamed grain.stop/carrier with quarter kind 35's open jar stand, verge kind 3, actor index 0 and bearer.js carried-grip geometry; preserve these placements. cantons court bounds are shared by life, footing…

### probableOrphans

- look.js — exports detailRange, textures and shader and imports weather.js/lib/clouds, but no tools list, data, import or spawn names look.js itself.
- instinct.js — exports local stride, bow and rush schema, but no tools list, data, import or spawn names it.
