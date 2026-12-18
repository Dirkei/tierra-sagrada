# Source atlas

181 tracked game and evidence files. 123 scripts. Only static relative imports are shown. Spawn also discovers components by name and YAML. An empty row does not establish dead code.

| Path | Exports | Local imports |
| --- | --- | --- |
| [AGENTS.md](../AGENTS.md) | — | — |
| [CLAUDE.md](../CLAUDE.md) | — | — |
| [anatomy.js](../anatomy.js) | beast, skin | — |
| [architecture.txt](../architecture.txt) | — | — |
| [arrival.js](../arrival.js) | attributes, local, mesh, schema, shader, step | — |
| [banks.yml](../banks.yml) | — | — |
| [bankwork.js](../bankwork.js) | attributes, bounds, mesh, schema, shader, step, surfaces | [hydro.js](../hydro.js), [parish.js](../parish.js) |
| [bearer.js](../bearer.js) | attributes, bounds, lods, mesh, schema, shader, surfaces | [anatomy.js](../anatomy.js) |
| [belt.js](../belt.js) | belt | [illumination.js](../illumination.js), [inspect.js](../inspect.js), [register.js](../register.js), [siesta.js](../siesta.js), [simples.js](../simples.js) |
| [billet.js](../billet.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [botica.yml](../botica.yml) | — | — |
| [boticaLeaves.js](../boticaLeaves.js) | boticaBook, herbGuide | [distil.js](../distil.js), [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [canopy.js](../canopy.js) | attributes, bakeTree, bounds, lods, mesh, schema, shader, step, surfaces, textures | [woodland.js](../woodland.js) |
| [cantons.js](../cantons.js) | districts, lipHeight, rimHeight, rimRadius, rubbedBlock, workBounds, yardEdge, yards | — |
| [cells.js](../cells.js) | frontTime, inflow, lightning, local, replayContact, skyAt, skyWatch, stretch, windAngle | — |
| [checks/assets.md](../checks/assets.md) | — | — |
| [checks/audio.md](../checks/audio.md) | — | — |
| [checks/balance.md](../checks/balance.md) | — | — |
| [checks/branches.js](../checks/branches.js) | branches | [canopy.js](../canopy.js) |
| [checks/care.md](../checks/care.md) | — | — |
| [checks/codex-handoff-2026-12-18.md](../checks/codex-handoff-2026-12-18.md) | — | — |
| [checks/contact.md](../checks/contact.md) | — | — |
| [checks/contactAudio.js](../checks/contactAudio.js) | sample | [land/ground.js](../land/ground.js) |
| [checks/court.md](../checks/court.md) | — | — |
| [checks/desk-tools.md](../checks/desk-tools.md) | — | — |
| [checks/effects.md](../checks/effects.md) | — | — |
| [checks/exposure.md](../checks/exposure.md) | — | — |
| [checks/first-district.md](../checks/first-district.md) | — | — |
| [checks/foliage.md](../checks/foliage.md) | — | — |
| [checks/forestry.md](../checks/forestry.md) | — | — |
| [checks/growth.js](../checks/growth.js) | at, steps | [land/ground.js](../land/ground.js), [lowGrowth.js](../lowGrowth.js) |
| [checks/habitat.js](../checks/habitat.js) | pick, survey | [checks/growth.js](../checks/growth.js), [circuit.js](../circuit.js), [geometry/scatter.js](../geometry/scatter.js), [heath.js](../heath.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js), [wilds.js](../wilds.js) |
| [checks/habitat.md](../checks/habitat.md) | — | — |
| [checks/journey.js](../checks/journey.js) | journey | [circuit.js](../circuit.js), [register.js](../register.js), [weather.js](../weather.js) |
| [checks/light.js](../checks/light.js) | interior, survey | [checks/growth.js](../checks/growth.js), [circuit.js](../circuit.js), [weather.js](../weather.js) |
| [checks/light.md](../checks/light.md) | — | — |
| [checks/linen.js](../checks/linen.js) | sample | [checks/growth.js](../checks/growth.js), [circuit.js](../circuit.js), [weather.js](../weather.js) |
| [checks/linen.md](../checks/linen.md) | — | — |
| [checks/melt.js](../checks/melt.js) | loaded, returnTrip | [checks/growth.js](../checks/growth.js), [circuit.js](../circuit.js) |
| [checks/melt.md](../checks/melt.md) | — | — |
| [checks/mortar.md](../checks/mortar.md) | — | — |
| [checks/names.js](../checks/names.js) | audit | [circuit.js](../circuit.js), [keeper.js](../keeper.js), [parishLeaves.js](../parishLeaves.js), [register.js](../register.js), [roadLeaves.js](../roadLeaves.js) |
| [checks/names.md](../checks/names.md) | — | — |
| [checks/performance.md](../checks/performance.md) | — | — |
| [checks/plank.md](../checks/plank.md) | — | — |
| [checks/plaster.md](../checks/plaster.md) | — | — |
| [checks/returns.js](../checks/returns.js) | harvest, sign, visits | [cantons.js](../cantons.js), [checks/growth.js](../checks/growth.js), [circuit.js](../circuit.js), [register.js](../register.js) |
| [checks/returns.md](../checks/returns.md) | — | — |
| [checks/ridges.js](../checks/ridges.js) | place, ridge, survey, walls | [checks/growth.js](../checks/growth.js), [circuit.js](../circuit.js), [courtPlan.js](../courtPlan.js), [land/ground.js](../land/ground.js), [skyline.js](../skyline.js) |
| [checks/ridges.md](../checks/ridges.md) | — | — |
| [checks/roads.md](../checks/roads.md) | — | — |
| [checks/soot.md](../checks/soot.md) | — | — |
| [checks/spaces.js](../checks/spaces.js) | compare, handles | [checks/growth.js](../checks/growth.js) |
| [checks/spaces.md](../checks/spaces.md) | — | — |
| [checks/stability.md](../checks/stability.md) | — | — |
| [checks/stages.md](../checks/stages.md) | — | — |
| [checks/stair.md](../checks/stair.md) | — | — |
| [checks/surfaces.md](../checks/surfaces.md) | — | — |
| [checks/sweeps.js](../checks/sweeps.js) | sweep | [checks/growth.js](../checks/growth.js) |
| [checks/trade.md](../checks/trade.md) | — | — |
| [checks/trees.md](../checks/trees.md) | — | — |
| [checks/turn.md](../checks/turn.md) | — | — |
| [checks/valley.md](../checks/valley.md) | — | — |
| [checks/watch.md](../checks/watch.md) | — | — |
| [circuit.js](../circuit.js) | ahead, band, bends, bonus, clearing, clerks, fare, fork, hubs, legs, lengths, miles, order, parcel, rank, remaining, reserve, road, roads, shops, vendors, ward | [cantons.js](../cantons.js) |
| [coatLoad.js](../coatLoad.js) | local, schema | — |
| [codex.js](../codex.js) | opening, show | [boticaLeaves.js](../boticaLeaves.js), [illumination.js](../illumination.js), [inspect.js](../inspect.js), [keeperLeaves.js](../keeperLeaves.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js) |
| [coppice.js](../coppice.js) | attributes, bounds, mesh, schema, shader, step, surfaces | [circuit.js](../circuit.js), [forest.js](../forest.js), [land/ground.js](../land/ground.js), [litter.js](../litter.js), [outlying.js](../outlying.js), [roots.js](../roots.js), [stations.js](../stations.js), [timber.js](../timber.js) |
| [coppice.yml](../coppice.yml) | — | — |
| [coppiceWood.js](../coppiceWood.js) | attributes, bounds, local, mesh, schema, shader, step, surfaces | [timber.js](../timber.js) |
| [cottage.js](../cottage.js) | attributes, bounds, mesh, schema, shader, surfaces | [parish.js](../parish.js), [relics.js](../relics.js) |
| [cottage.yml](../cottage.yml) | — | — |
| [courtPlan.js](../courtPlan.js) | layout | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [waters.js](../waters.js) |
| [croft.js](../croft.js) | attributes, bounds, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [croft.yml](../croft.yml) | — | — |
| [design.md](../design.md) | — | — |
| [deskTools.js](../deskTools.js) | tools | — |
| [distil.js](../distil.js) | botica, injury, spots | [land/ground.js](../land/ground.js), [simples.js](../simples.js), [timber.js](../timber.js), [wilds.js](../wilds.js) |
| [draft.js](../draft.js) | pipeline, pointerEvents, schema, shader, vertexCount | — |
| [eye.js](../eye.js) | local, schema, step | — |
| [fauna.js](../fauna.js) | local, schema, step | [visitor.js](../visitor.js) |
| [fauna.yml](../fauna.yml) | — | — |
| [faunaSkin.js](../faunaSkin.js) | attributes, bounds, local, mesh, pointerEvents, schema, shader | [anatomy.js](../anatomy.js) |
| [field.js](../field.js) | field | [illumination.js](../illumination.js), [inspect.js](../inspect.js), [simples.js](../simples.js) |
| [firelick.js](../firelick.js) | bounds, detailRange, instances, pipeline, pointerEvents, schema, shader, vertexCount | — |
| [fireside.js](../fireside.js) | drawFire, hearthJob, prepareFire, sleepFire | [timber.js](../timber.js), [weather.js](../weather.js) |
| [flock.js](../flock.js) | attributes, bounds, mesh, schema, shader | [anatomy.js](../anatomy.js) |
| [follow.js](../follow.js) | — | [hold.js](../hold.js) |
| [footing.js](../footing.js) | footing | [cantons.js](../cantons.js) |
| [footingWeather.js](../footingWeather.js) | contact, dressing, immersion, response, stones, underfoot, wheelPace | [cantons.js](../cantons.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [weather.js](../weather.js) |
| [forest.js](../forest.js) | forestTime, safeYaw, treeJob | [land/ground.js](../land/ground.js), [litter.js](../litter.js), [timber.js](../timber.js) |
| [geometry/look.js](../geometry/look.js) | listed, shader | — |
| [geometry/scatter.js](../geometry/scatter.js) | forestSite, sandy, scatter, site, stand, surfaces, textures | [circuit.js](../circuit.js), [heath.js](../heath.js), [land/ground.js](../land/ground.js), [roots.js](../roots.js), [waters.js](../waters.js), [woodland.js](../woodland.js) |
| [grove.js](../grove.js) | attributes, lods, mesh, schema, shader, surfaces | — |
| [grove.yml](../grove.yml) | — | — |
| [heath.js](../heath.js) | husbanded, margin, tended | [cantons.js](../cantons.js), [circuit.js](../circuit.js) |
| [historyNotes.js](../historyNotes.js) | notes | — |
| [hold.js](../hold.js) | capture, local, schema, steady | — |
| [homestead.js](../homestead.js) | chores, gateWay, homestead | [circuit.js](../circuit.js), [fireside.js](../fireside.js), [forest.js](../forest.js), [hutdoor.js](../hutdoor.js), [oakSign.js](../oakSign.js), [postigo.js](../postigo.js), [siesta.js](../siesta.js), [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [husbandry.js](../husbandry.js) | attributes, bounds, mesh, schema, shader, surfaces | [cottage.js](../cottage.js), [grove.js](../grove.js) |
| [husbandry.yml](../husbandry.yml) | — | — |
| [hutdoor.js](../hutdoor.js) | attributes, bounds, doorBlock, doorJob, doorStep, mesh, schema, shader, surfaces | [bearer.js](../bearer.js), [relics.js](../relics.js) |
| [hydro.js](../hydro.js) | depthAt, level, waterKind | [cells.js](../cells.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js) |
| [illumination.js](../illumination.js) | hand, images, widths | — |
| [inspect.js](../inspect.js) | effects, hint, inspect, resetTips | — |
| [instinct.js](../instinct.js) | local, schema | — |
| [jobs.js](../jobs.js) | review | — |
| [keeper.js](../keeper.js) | cases, schema, starts, step | [cells.js](../cells.js), [circuit.js](../circuit.js), [distil.js](../distil.js), [fireside.js](../fireside.js), [footingWeather.js](../footingWeather.js), [hold.js](../hold.js), [homestead.js](../homestead.js), [inspect.js](../inspect.js), [jobs.js](../jobs.js), [life.js](../life.js), [missal.js](../missal.js), [porter.js](../porter.js), [register.js](../register.js), [siesta.js](../siesta.js), [simples.js](../simples.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [timber.js](../timber.js), [tread.js](../tread.js), [verge.js](../verge.js), [wade.js](../wade.js), [weather.js](../weather.js), [wool.js](../wool.js) |
| [keeperLeaves.js](../keeperLeaves.js) | condition, keeperBook | [register.js](../register.js), [simples.js](../simples.js) |
| [kiln.js](../kiln.js) | bounds, detailRange, instances, pipeline, pointerEvents, schema, shader, vertexCount | — |
| [land/ground.js](../land/ground.js) | across, chunkSize, column, drove, dye, land, lies, matter, surfaces | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [waters.js](../waters.js) |
| [lay.yml](../lay.yml) | — | — |
| [life.js](../life.js) | local, roadside, schema, step | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [courtPlan.js](../courtPlan.js), [heath.js](../heath.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [litter.js](../litter.js) | attributes, impact, local, mesh, pointerEvents, schema, shader, step | [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [weather.js](../weather.js) |
| [look.js](../look.js) | detailRange, shader, textures | [weather.js](../weather.js) |
| [lowGrowth.js](../lowGrowth.js) | buffers, press | — |
| [mere.js](../mere.js) | attributes, bounds, buffers, local, mesh, pipeline, pointerEvents, schema, shader, under | [wade.js](../wade.js), [waters.js](../waters.js) |
| [missal.js](../missal.js) | bedtime, hud, readBook | [boticaLeaves.js](../boticaLeaves.js), [codex.js](../codex.js), [field.js](../field.js), [illumination.js](../illumination.js), [inspect.js](../inspect.js), [parishLeaves.js](../parishLeaves.js), [simples.js](../simples.js), [timber.js](../timber.js), [wool.js](../wool.js) |
| [oakSign.js](../oakSign.js) | attributes, bounds, cutHeight, local, mesh, schema, shader | — |
| [outlying.js](../outlying.js) | schema, step | [circuit.js](../circuit.js), [heath.js](../heath.js), [land/ground.js](../land/ground.js), [planting.js](../planting.js), [roots.js](../roots.js) |
| [pad.js](../pad.js) | pressed | — |
| [parish.js](../parish.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [parishLeaves.js](../parishLeaves.js) | graveGuide, parishBook | [historyNotes.js](../historyNotes.js), [register.js](../register.js), [simples.js](../simples.js) |
| [planting.js](../planting.js) | planting | [land/ground.js](../land/ground.js) |
| [pollinator.js](../pollinator.js) | attributes, bounds, local, mesh, schema, shader, step | [anatomy.js](../anatomy.js) |
| [pollinators.yml](../pollinators.yml) | — | — |
| [porter.js](../porter.js) | local, plant, schema | [land/ground.js](../land/ground.js), [lowGrowth.js](../lowGrowth.js) |
| [postigo.js](../postigo.js) | attributes, bounds, mesh, schema, shader, surfaces, windowJob, windows | [hutdoor.js](../hutdoor.js) |
| [powder.js](../powder.js) | attributes, local, mesh, pointerEvents, schema, shader, shed, step | [cells.js](../cells.js), [weather.js](../weather.js) |
| [procession.js](../procession.js) | attributes, bounds, mesh, schema, shader, surfaces | [anatomy.js](../anatomy.js), [circuit.js](../circuit.js), [deskTools.js](../deskTools.js), [grove.js](../grove.js) |
| [prune.js](../prune.js) | local, schema | — |
| [quarter.js](../quarter.js) | attributes, bounds, lods, mesh, schema, shader, surfaces | [cantons.js](../cantons.js), [grove.js](../grove.js) |
| [raceWater.js](../raceWater.js) | bounds, mesh, pointerEvents, schema, shader, step | [hydro.js](../hydro.js) |
| [rag.js](../rag.js) | attributes, mesh, schema, shader, surfaces | — |
| [register.js](../register.js) | access, account, cap, convoy, cost, fees, fieldWalk, goalText, goods, jobs, ledger, name, parts, pendingTime, plot, pounds, preparation, prices, profile, quote, record, request, rig, stones, unlock, willLock | [circuit.js](../circuit.js), [land/ground.js](../land/ground.js), [tread.js](../tread.js) |
| [relics.js](../relics.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [research.md](../research.md) | — | — |
| [riparian.js](../riparian.js) | schema | — |
| [roadLeaves.js](../roadLeaves.js) | roadsBook | [cantons.js](../cantons.js), [circuit.js](../circuit.js), [register.js](../register.js) |
| [roots.js](../roots.js) | ridge, spaceFor, trail | [circuit.js](../circuit.js), [waters.js](../waters.js) |
| [rushes.js](../rushes.js) | attributes, bounds, mesh, schema, shader | — |
| [sierra.js](../sierra.js) | attributes, bounds, lods, mesh, schema, shader, step, surfaces | [grove.js](../grove.js), [land/ground.js](../land/ground.js), [sprigs.js](../sprigs.js) |
| [siesta.js](../siesta.js) | openDial, remember, restName, slumber, strength | [distil.js](../distil.js), [fireside.js](../fireside.js), [inspect.js](../inspect.js) |
| [simples.js](../simples.js) | applyDose, base, fields, fitToRecover, health, heat, herbs, homeTier, inventory, linenReason, names, pages, pairs, recovery, sicknessRate, symptoms, treat, warmthTier, wrapCut | — |
| [skyline.js](../skyline.js) | attributes, bounds, mesh, pointerEvents, schema, shader, surfaces | [circuit.js](../circuit.js), [courtPlan.js](../courtPlan.js), [grove.js](../grove.js), [land/ground.js](../land/ground.js) |
| [snowRump.js](../snowRump.js) | local, schema | — |
| [soundscape.yml](../soundscape.yml) | — | — |
| [southBank.yml](../southBank.yml) | — | — |
| [sparks.js](../sparks.js) | local, schema, step | — |
| [spatter.js](../spatter.js) | attributes, local, mesh, pointerEvents, schema, shader, spray, step | [land/ground.js](../land/ground.js) |
| [splitPiece.js](../splitPiece.js) | local, schema, step | — |
| [sprigs.js](../sprigs.js) | sprigs | — |
| [stations.js](../stations.js) | schema, step | [circuit.js](../circuit.js), [heath.js](../heath.js), [land/ground.js](../land/ground.js), [planting.js](../planting.js), [roots.js](../roots.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [stillroom.js](../stillroom.js) | attributes, bounds, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [stride.js](../stride.js) | stowForBed, stride | [belt.js](../belt.js), [register.js](../register.js), [siesta.js](../siesta.js), [simples.js](../simples.js) |
| [stroke.js](../stroke.js) | stroke | [land/ground.js](../land/ground.js) |
| [sun.yml](../sun.yml) | — | — |
| [thread.js](../thread.js) | attributes, mesh, schema, shader | — |
| [timber.js](../timber.js) | burnBed, chunks, duration, embers, firePower, fireTime, fuel, nextWood, pileRows, rackSlot, rake, restTime, sectionAt, splitCount, splitJob, store, timberFields, trimStage, woods | — |
| [tinder.js](../tinder.js) | attributes, bounds, mesh, schema, shader, surfaces | [relics.js](../relics.js) |
| [tread.js](../tread.js) | attributes, axle, boots, hoof, local, mesh, pointerEvents, schema, shader, step, turnEarth | [cantons.js](../cantons.js), [cells.js](../cells.js), [footingWeather.js](../footingWeather.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [lowGrowth.js](../lowGrowth.js), [spatter.js](../spatter.js), [underlay.js](../underlay.js), [wade.js](../wade.js) |
| [tribute.js](../tribute.js) | attributes, mesh, schema, shader | — |
| [underlay.js](../underlay.js) | heel, hoofSound, rim | — |
| [upland.js](../upland.js) | attributes, bounds, lods, mesh, schema, shader, surfaces | [grove.js](../grove.js) |
| [verge.js](../verge.js) | attributes, crossing, mesh, schema, shader, surfaces | [circuit.js](../circuit.js), [grove.js](../grove.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [waters.js](../waters.js) |
| [visitor.js](../visitor.js) | alarm, attributes, bounds, habitat, local, lods, mesh, schema, shader, step | [anatomy.js](../anatomy.js), [circuit.js](../circuit.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [powder.js](../powder.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [wade.js](../wade.js) | ford, ring, splash, wakes | [footingWeather.js](../footingWeather.js), [lowGrowth.js](../lowGrowth.js), [spatter.js](../spatter.js), [underlay.js](../underlay.js) |
| [walk.js](../walk.js) | schema, starts, step | [footing.js](../footing.js), [hutdoor.js](../hutdoor.js), [land/ground.js](../land/ground.js), [pad.js](../pad.js), [register.js](../register.js) |
| [wares.js](../wares.js) | attributes, bounds, mesh, schema, shader, surfaces | [relics.js](../relics.js) |
| [washbowl.js](../washbowl.js) | attributes, bounds, mesh, schema, shader | — |
| [watchpiece.js](../watchpiece.js) | local, schema | — |
| [waters.js](../waters.js) | bank, channel, district, inlet, shore | [circuit.js](../circuit.js) |
| [weather.js](../weather.js) | airLoss, buffers, climate, detailRange, forecast, instances, local, pipeline, pointerEvents, roomLight, schema, setApertures, settleTiles, shader, step, vertexCount | [cells.js](../cells.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [simples.js](../simples.js), [waters.js](../waters.js) |
| [wilds.js](../wilds.js) | flora, local, regrow, schema, sprig, step | [circuit.js](../circuit.js), [geometry/scatter.js](../geometry/scatter.js), [heath.js](../heath.js), [hydro.js](../hydro.js), [land/ground.js](../land/ground.js), [roots.js](../roots.js), [visitor.js](../visitor.js), [waters.js](../waters.js), [weather.js](../weather.js) |
| [woodland.js](../woodland.js) | surfaces, textures, tree | — |
| [wool.js](../wool.js) | wool, woolTip | [simples.js](../simples.js), [timber.js](../timber.js), [weather.js](../weather.js) |
| [work.yml](../work.yml) | — | — |
| [world.config.yaml](../world.config.yaml) | — | — |
| [world.yml](../world.yml) | — | — |
| [yard.js](../yard.js) | attributes, bounds, mesh, schema, shader, surfaces | — |
| [you.yml](../you.yml) | — | — |

## Engine inventory from architecture spec 627

### roots

- world.yml — tool order: lib/land, light, sky, geometry, sdf, light/indirect, sound, physics, clouds, fog, tone, weather, outlying, stations, life, wilds, canopy, powder, arrival, follow.
- you.yml — each player's thing carries walk/keeper/motion/move and physics/body; keeper.js sets room.solo=true.
- walk.js and lib/motion/move — read movement/jump input, check doors/footing, charge jump stamina, then move the player through terrain.
- eye.js and follow.js — find the local player's person and pose, then place this device's first-person camera; dream views override its pose; hold.js steadies carried props.
- keeper.js — per-player coordinator for burial work, routes, homestead, fire, timber, botica, exposure, sleep, Book controls, inspect and jobs.js review; exports cases for four fictional wills.
- land/ground.js — chunked terrain/soil; lib/land draws it, keeper.js/register.js edit graves and paths, scenery queries ground height.
- register.js and missal.js — register owns account, route, job and convoy; missal HUD/Book uses codex.js, road, inventory and trade interfaces; field.js draws status HUD.
- world.config.yaml — game identity and destination anchors; design.md/research.md record choices; checks/habitat.js and checks/ridges.js stage settlement and skyline observations.

### ownership

- keeper.js — per-player burial, movement/job, domestic/fire/botica, exposure, timber and sleep fields; spreads timberFields and register account; jobsKey is KeyO; stride.js writes jumpCost.
- register.js account fields spread into keeper schema — route, approach, receipts, records, burials, stock, duty and convoy; writes signed k.wish and road phase, owns grave boundary/trip-distance accounting.
- cantons.js owns Las Eras rim dimensions/profile; quarter.js draws its rubbed rim, grain-store plank and broken lime/fieldstone wall; parish.js draws static chapel masonry and P12 lime joints; deskTools.js draws trade props into procession.js desks.
- forest.js/timber.js — local cut-tree patches synchronize keeper cut fields with standing tree, stump/logs and scar visuals; timber owns wood profiles, cut/split slots and rack/fire layout.
- hold.js — local carrySway range control and device-local carried-prop grip poses; keeper.js supplies held props; follow.js applies positions/rotations; steady() defaults .22 except reduced motion.
- fauna.js/visitor.js — local animal/visitor state; visitor.js alarm() updates senseAt/alarmRange from wind, keeper noise and cover; fauna flees; life.js owns local settlement actors and goods-work phases.
- stations.js — clerk serving/rain/linenPhase/fold and cloth placement; procession.js renders desk props; verge.js owns folded linen (kind 2) and wrapped delivery (kind 5); life.js spawns the latter.
- weather.js owns precipitation/shelter/light; fireside.js positions the flue smoke source and updates stoneGlow; kiln.js renders its near wisp and distant smoke; tread.js owns local weather-thinning prints.

### shared

- circuit.js — canonical roads, ids, destinations, ranks, hubs, shops, clerks/vendors and request text; imports cantons.js; used by register.js, stations.js, wilds.js, life.js, roadLeaves.js and procession.js.
- cantons.js — 24 districts plus yards/workBounds/yardEdge; exports Las Eras rimRadius, rubbedBlock, lipHeight(), rimHeight() used by quarter.js, footingWeather.js and tread.js.
- courtPlan.js — seeded layout(i, place) places district street structures with road/bank exclusions; shared by life.js and skyline.js to keep close and distant plans aligned.
- waters.js/hydro.js — bank and waterway queries, water level/depth from cells.js; terrain, wilds, visitor.js, wade.js, raceWater.js and scenery consume them.
- cells.js — deterministic rain/snow paths and lightning; weather.js climate/deposits and hydro.js inflow use their tracks.
- land/ground.js — loam, grass, cut and shingle surfaces, 2 m chunks, matter/dye and land/lying queries; lib/land renders it; yardEdge shapes court ground.
- weather.js — climate, forecast, apertures, precipitation buffers/instances and room light; reads procession cover geometry and manages shelter/weather response.
- roots.js/geometry/scatter.js and heath.js — shared trails, stands, sites, terrain-adjusted scatter, footprint checks and husbanded/tended/margin rules; stations.js, life.js, wilds.js and outlying.js consume them.

### behaviorFamilies

- relics.js — relics.kind selects burials/shrouds, bier, fixtures, crosses, tools and loose earth; keeper.js changes kinds during burial work.
- grove.js/sierra.js — grove.kind selects tree/planting meshes; sierra is seeded herb type geometry with eight forms, stalk/leaf/flower details and LOD; grove.yml and stations.js place varieties/transforms.
- parish.js/quarter.js — parish u8 selects church/boundary architecture, including pale fresh lime beds recessed along selected horizontal pier and radial arch joints; quarter u8 selects district structures, including Las Eras rim, plank and broken plaster; life.js places local work.
- coppice.js/coppiceWood.js and billet.js — twelve coppice.yml oaks progress through standing, felled crown and regrowth; billets vary by seed/wood/burn/glow and share hewn, charring forms across rack and fire.
- canopy.js/woodland.js — canopy id selects generated woodland tree forms; forks carry baked pivots/ranges for detail shoots, with five shared foliage clusters across LOD; prune, wind and falling pose bend them.
- forest.js/timber.js — species select cut count, height, fall and billet count; whole-trunk aim clears four branch groups, then split at sectionAt() trunk positions; gather carries up to six; 512 cut slots persist work/recovery.
- porter.js/bearer.js — two bearer things gain planted left/right feet, grip and bend during bier carry; porter.js derives steps from rail movement and ground height, pressing short-lived tracks.
- tread.js — contact kind selects boot/hoof/wheel prints, width, relief and lifespan; snow prints retain powderBed/freshHeight and thin with weather; mud decays separately and Las Eras wheels follow rimHeight().

### flows

- you.yml gives each player walk/keeper/motion/move and physics/body → walk.js checks doors/footing; stride.js writes jumpCost and touch Jump; physics/body resolves contact.
- eye.js finds the local player's person and writes eye.own/dreamLight → follow.js places the camera; siesta.js supplies reverie views and look.js reads dreamLight for dream tint.
- keeper.js supplies carried items and player-space poses → hold.capture() records grips; follow.js calls hold.steady() each frame to ease their world positions/rotation.
- siesta.js remembers keeper actions/camera poses → sleep drives t.sink/doze/reverie and UI; homestead.js opens sleep dial, keeper.js calls slumber(), fireside.js advances fuel; siesta.strength affects work pace and stride recovery.
- keeper.js reads commission, work/care and climate → advances burial stages, edits shared grave/path terrain through lib/land, coordinates props and plots.
- keeper.js calls register.ledger() → register.js writes account fields and advances route/trade/delivery/burial jobs; codex.js gates ledger movement; field.js reads keeper condition and draws status seals.
- circuit.js roads[i] supplies action/base request → register.request(i,k) adds phase/burial-indexed phrase; register.ledger() signs k.wish and uses request for clerk prompt/job title; roadLeaves.js shows matching text.
- register.js reads circuit roads, ranks, shops, distances and fares → sets stops/pay/freight; stations.js/roadLeaves.js use geography; writes keeper.records/burials and memorials for procession.js/relics.js/tribute.js.
- keeper.js calls homestead() → forestTime()/treeJob() track cuts; timber.splitJob() writes limbed/splitHits and Gather carries six; Stow stores one at a time; fireside.js draws/consumes rack fuel.
- life.js calls courtPlan.layout() → makes close quarter props and distant skyline things from one seeded plan; life.js swaps street groups for skyline and keeps kiln smoke in separate groups; distance caching cleans temporary groups.
- stations.js samples climate outside desk cover and writes linen fold/pose → rain parks verge:2 cloth at pad/table; procession.js imports deskTools.tools() and draws grain measure or spindle/samples at roads 4 and 5.
- cantons.rimHeight() defines Las Eras hollow → footingWeather.stones() returns Stone and quarter.js builds matching rim; tread.js raises Stone wheels from profile; fireside flue source fields feed kiln.js smoke rendering.

### migrationNotes

- world.yml order matters: light/indirect follows sdf; life follows stations and precedes wilds; powder follows canopy; arrival and follow remain last.
- keeper/account state is per-player; route stations and lib/land grave/path edits are shared; life.js, wilds.js and fauna.js ecology is local; keeper.js sets room.solo=true; jobs.js review is build-room only.
- circuit.js's first four road ids are permanent: saved contracts keep their origin. Keep each road action/base phrase aligned with register.request() and rank-specific prep/timed field label.
- register.request() derives variation from k.burials but signed route uses k.wish; keep request text stable through signing and group burial increments, matching Roads and field job.
- register.plot(i) and memorial scans share grave-row spacing with land/ground.js; clamp legacy to 152–65,536 and use received, not manifest, for pending burials.
- courtPlan.layout() placement/random draw order is shared by life.js and skyline.js; keep kilns in separate cached groups. Las Eras rim geometry, footing and wheel lift share cantons.rimHeight().

### probableOrphans

- look.js — exports detailRange, textures and shader and imports weather.js/lib/clouds, but no tools list, data, import or spawn names look.js itself.
- instinct.js — exports local stride, bow and rush schema, but no tools list, data, import or spawn names it.
