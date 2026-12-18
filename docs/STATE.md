# Keeper schema

192 declared fields including input bindings. Candidates are text matches for a dotted name, so they can include prefixes and unrelated objects. Check the owning code before migration. Schema membership alone does not prove durability across sessions.

| Field | Type | Declaration | Other possible users |
| --- | --- | --- | --- |
| armful | u8 | [timber.js](../timber.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/habitat.js](../checks/habitat.js), [checks/returns.js](../checks/returns.js), [hold.js](../hold.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js), [stroke.js](../stroke.js), [underlay.js](../underlay.js) |
| armKind | u8 | [timber.js](../timber.js) | [homestead.js](../homestead.js), [keeper.js](../keeper.js) |
| armSeed | u16 | [timber.js](../timber.js) | [homestead.js](../homestead.js), [keeper.js](../keeper.js) |
| pileSeed | u16[10] | [timber.js](../timber.js) | [fireside.js](../fireside.js), [homestead.js](../homestead.js) |
| limbed | u8[524] | [timber.js](../timber.js) | [forest.js](../forest.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js) |
| splitHits | u8[524] | [timber.js](../timber.js) | [coppice.js](../coppice.js), [forest.js](../forest.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js) |
| coalTime | f32 | [timber.js](../timber.js) | — |
| bedReady | bool | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| logMark | u16[5] | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| fuelLeft | f32[5] | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| serialLog | u16 | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| roomHeat | f32 | [timber.js](../timber.js) | [boticaLeaves.js](../boticaLeaves.js), [fireside.js](../fireside.js), [keeper.js](../keeper.js), [missal.js](../missal.js), [simples.js](../simples.js), [wool.js](../wool.js) |
| longFire | bool | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| potStart | f32 | [timber.js](../timber.js) | [distil.js](../distil.js) |
| pileKind | u8[10] | [timber.js](../timber.js) | [distil.js](../distil.js), [fireside.js](../fireside.js) |
| fireKind | u8[3] | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| upperLogs | u8[2] | [timber.js](../timber.js) | [fireside.js](../fireside.js) |
| potKind | u8 | [timber.js](../timber.js) | [distil.js](../distil.js) |
| cutClock | f32 | [timber.js](../timber.js) | [forest.js](../forest.js) |
| cutAngle | f32[512] | [timber.js](../timber.js) | [forest.js](../forest.js) |
| cutX | f32[512] | [timber.js](../timber.js) | [forest.js](../forest.js) |
| cutZ | f32[512] | [timber.js](../timber.js) | [forest.js](../forest.js) |
| cutEnd | f32[512] | [timber.js](../timber.js) | [forest.js](../forest.js) |
| cutState | u8[512] | [timber.js](../timber.js) | [forest.js](../forest.js) |
| oakLeft | u8[12] | [timber.js](../timber.js) | [coppice.js](../coppice.js), [homestead.js](../homestead.js) |
| waterUsed | u8 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js), [keeper.js](../keeper.js), [keeperLeaves.js](../keeperLeaves.js), [roadLeaves.js](../roadLeaves.js) |
| wildCount | u8 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [checks/habitat.js](../checks/habitat.js), [checks/returns.js](../checks/returns.js), [keeper.js](../keeper.js), [wilds.js](../wilds.js) |
| wildSites | vec2f[128] | [simples.js](../simples.js) | [wilds.js](../wilds.js) |
| wildCuts | f32[128] | [simples.js](../simples.js) | [checks/habitat.js](../checks/habitat.js), [checks/returns.js](../checks/returns.js), [wilds.js](../wilds.js) |
| wildStock | u8[2] | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js), [keeperLeaves.js](../keeperLeaves.js) |
| plants | u8[6] | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [checks/habitat.js](../checks/habitat.js), [checks/returns.js](../checks/returns.js), [distil.js](../distil.js), [husbandry.js](../husbandry.js), [keeperLeaves.js](../keeperLeaves.js), [register.js](../register.js) |
| dose | u8[4] | [simples.js](../simples.js) | [belt.js](../belt.js), [boticaLeaves.js](../boticaLeaves.js), [codex.js](../codex.js), [distil.js](../distil.js), [keeperLeaves.js](../keeperLeaves.js), [register.js](../register.js), [roadLeaves.js](../roadLeaves.js), [stride.js](../stride.js) |
| cuttings | f32[24] | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js) |
| southCuts | f32[6] | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js) |
| ail | f32[4] | [simples.js](../simples.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [distil.js](../distil.js), [field.js](../field.js), [keeper.js](../keeper.js), [keeperLeaves.js](../keeperLeaves.js), [missal.js](../missal.js), [register.js](../register.js), [stride.js](../stride.js) |
| recipe | u8 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js) |
| phase | u8 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/habitat.js](../checks/habitat.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [codex.js](../codex.js), [distil.js](../distil.js), [hold.js](../hold.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js), [life.js](../life.js), [parishLeaves.js](../parishLeaves.js), [register.js](../register.js), [roadLeaves.js](../roadLeaves.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [verge.js](../verge.js), [visitor.js](../visitor.js), [walk.js](../walk.js) |
| coal | f32 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js), [missal.js](../missal.js), [timber.js](../timber.js) |
| logs | u8 | [simples.js](../simples.js) | [distil.js](../distil.js), [forest.js](../forest.js) |
| raised | bool | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js), [stroke.js](../stroke.js) |
| blast | f32 | [simples.js](../simples.js) | [distil.js](../distil.js) |
| temp | f32 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js) |
| sand | f32 | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js) |
| spoilt | bool | [simples.js](../simples.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js) |
| strain | u8 | [simples.js](../simples.js) | [distil.js](../distil.js) |
| erasThanks | bool | [register.js](../register.js) | — |
| measured | bool | [register.js](../register.js) | [keeper.js](../keeper.js), [roadLeaves.js](../roadLeaves.js) |
| movingTime | f32 | [register.js](../register.js) | [keeper.js](../keeper.js), [roadLeaves.js](../roadLeaves.js) |
| activeTime | f32[8] | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| activePay | u32[8] | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| activeCount | u32[8] | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| activeLoads | u32[8] | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| legacy | u32 | [register.js](../register.js) | [checks/returns.js](../checks/returns.js) |
| laidOut | bool | [register.js](../register.js) | [checks/returns.js](../checks/returns.js) |
| creditPath | bool | [register.js](../register.js) | — |
| wish | u8 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/returns.js](../checks/returns.js) |
| tripTime | f32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js) |
| tripFare | u32 | [register.js](../register.js) | — |
| sampleTime | f32[8] | [register.js](../register.js) | — |
| samplePay | u32[8] | [register.js](../register.js) | — |
| sampleCount | u16[8] | [register.js](../register.js) | — |
| sealStage | u8 | [register.js](../register.js) | [checks/returns.js](../checks/returns.js), [keeper.js](../keeper.js) |
| sealCount | u8 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [keeper.js](../keeper.js) |
| sealRow | u32 | [register.js](../register.js) | [checks/returns.js](../checks/returns.js), [keeper.js](../keeper.js) |
| sealRoad | u8 | [register.js](../register.js) | [checks/returns.js](../checks/returns.js), [keeper.js](../keeper.js) |
| signedRate | u32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/returns.js](../checks/returns.js) |
| signedBonus | u32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/returns.js](../checks/returns.js) |
| steady | bool | [register.js](../register.js) | [fireside.js](../fireside.js), [follow.js](../follow.js), [keeperLeaves.js](../keeperLeaves.js) |
| approach | f32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/names.js](../checks/names.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js) |
| legBest | f32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js) |
| earned | f32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js) |
| rite | u8 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [field.js](../field.js), [keeper.js](../keeper.js), [missal.js](../missal.js), [roadLeaves.js](../roadLeaves.js) |
| sink | f32 | [register.js](../register.js) | [field.js](../field.js), [follow.js](../follow.js), [keeper.js](../keeper.js), [missal.js](../missal.js), [siesta.js](../siesta.js) |
| met | bool | [register.js](../register.js) | [bankwork.js](../bankwork.js), [bearer.js](../bearer.js), [canopy.js](../canopy.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [checks/spaces.js](../checks/spaces.js), [cottage.js](../cottage.js), [croft.js](../croft.js), [deskTools.js](../deskTools.js), [grove.js](../grove.js), [hutdoor.js](../hutdoor.js), [keeper.js](../keeper.js), [look.js](../look.js), [parish.js](../parish.js), [parishLeaves.js](../parishLeaves.js), [relics.js](../relics.js), [roadLeaves.js](../roadLeaves.js), [sierra.js](../sierra.js), [stillroom.js](../stillroom.js), [tinder.js](../tinder.js), [tread.js](../tread.js), [wares.js](../wares.js), [woodland.js](../woodland.js), [yard.js](../yard.js) |
| fitted | bool | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| route | u8 | [register.js](../register.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [checks/sweeps.js](../checks/sweeps.js), [codex.js](../codex.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js), [missal.js](../missal.js), [roadLeaves.js](../roadLeaves.js), [walk.js](../walk.js) |
| phaseRoad | u8 | [register.js](../register.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/habitat.js](../checks/habitat.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [codex.js](../codex.js), [hold.js](../hold.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js), [life.js](../life.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [verge.js](../verge.js), [visitor.js](../visitor.js), [walk.js](../walk.js) |
| freight | u8 | [register.js](../register.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/habitat.js](../checks/habitat.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [checks/sweeps.js](../checks/sweeps.js), [footingWeather.js](../footingWeather.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js), [keeperLeaves.js](../keeperLeaves.js), [life.js](../life.js), [roadLeaves.js](../roadLeaves.js), [siesta.js](../siesta.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [tread.js](../tread.js), [underlay.js](../underlay.js), [verge.js](../verge.js), [wade.js](../wade.js) |
| received | u8 | [register.js](../register.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [keeper.js](../keeper.js), [roadLeaves.js](../roadLeaves.js) |
| burials | u32 | [register.js](../register.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [checks/sweeps.js](../checks/sweeps.js), [keeper.js](../keeper.js), [keeperLeaves.js](../keeperLeaves.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js), [stride.js](../stride.js), [walk.js](../walk.js) |
| coins | u32 | [register.js](../register.js) | [belt.js](../belt.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/returns.js](../checks/returns.js), [checks/sweeps.js](../checks/sweeps.js), [field.js](../field.js), [keeperLeaves.js](../keeperLeaves.js), [missal.js](../missal.js), [roadLeaves.js](../roadLeaves.js) |
| cart | u8 | [register.js](../register.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [footingWeather.js](../footingWeather.js), [hold.js](../hold.js), [keeper.js](../keeper.js), [keeperLeaves.js](../keeperLeaves.js), [roadLeaves.js](../roadLeaves.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [tread.js](../tread.js), [underlay.js](../underlay.js), [visitor.js](../visitor.js), [wade.js](../wade.js) |
| gear | u8 | [register.js](../register.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/returns.js](../checks/returns.js), [keeper.js](../keeper.js), [keeperLeaves.js](../keeperLeaves.js), [roadLeaves.js](../roadLeaves.js) |
| stock | u32[4] | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [roadLeaves.js](../roadLeaves.js) |
| records | u8[65536] | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/returns.js](../checks/returns.js), [parishLeaves.js](../parishLeaves.js) |
| duty | f32 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [roadLeaves.js](../roadLeaves.js) |
| assigned | u8 | [register.js](../register.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [homestead.js](../homestead.js), [keeper.js](../keeper.js), [life.js](../life.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js), [verge.js](../verge.js) |
| manifest | u8 | [register.js](../register.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [keeper.js](../keeper.js), [roadLeaves.js](../roadLeaves.js) |
| tripParts | u32[16] | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| slips | u32[96] | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [roadLeaves.js](../roadLeaves.js) |
| slipCount | u8 | [register.js](../register.js) | [roadLeaves.js](../roadLeaves.js) |
| slipNext | u8 | [register.js](../register.js) | [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/returns.js](../checks/returns.js), [roadLeaves.js](../roadLeaves.js) |
| jobsKey | button | [keeper.js](../keeper.js) | [jobs.js](../jobs.js) |
| inspectKey | button | [keeper.js](../keeper.js) | [inspect.js](../inspect.js) |
| awakeTime | f32 | [keeper.js](../keeper.js) | [siesta.js](../siesta.js) |
| dayLoads | u16 | [keeper.js](../keeper.js) | [siesta.js](../siesta.js) |
| sleepRank | u8 | [keeper.js](../keeper.js) | [belt.js](../belt.js), [checks/journey.js](../checks/journey.js), [field.js](../field.js), [keeperLeaves.js](../keeperLeaves.js), [siesta.js](../siesta.js), [wool.js](../wool.js) |
| traceKey | button | [keeper.js](../keeper.js) | — |
| eastYard | bool | [keeper.js](../keeper.js) | — |
| readKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| fontKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| sizeKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| parishKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| boticaKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| flipKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| guideKey | button | [keeper.js](../keeper.js) | — |
| linenSpent | u8 | [keeper.js](../keeper.js) | [keeperLeaves.js](../keeperLeaves.js), [register.js](../register.js) |
| rolls | u8 | [keeper.js](../keeper.js) | [belt.js](../belt.js), [keeperLeaves.js](../keeperLeaves.js), [register.js](../register.js), [simples.js](../simples.js), [stride.js](../stride.js) |
| linenStep | u8 | [keeper.js](../keeper.js) | [keeperLeaves.js](../keeperLeaves.js), [stroke.js](../stroke.js) |
| dryTime | f32 | [keeper.js](../keeper.js) | [keeperLeaves.js](../keeperLeaves.js) |
| sheetKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| inventoryKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| backLeaf | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| upLeaf | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [siesta.js](../siesta.js) |
| downLeaf | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [siesta.js](../siesta.js) |
| selectLeaf | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [siesta.js](../siesta.js) |
| routes | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [walk.js](../walk.js) |
| pouchKey | button | [keeper.js](../keeper.js) | [stride.js](../stride.js) |
| toggleRun | button | [keeper.js](../keeper.js) | [stride.js](../stride.js) |
| before | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| after | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [roadLeaves.js](../roadLeaves.js) |
| treatKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| closeKey | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [siesta.js](../siesta.js), [stride.js](../stride.js) |
| row0 | button | [keeper.js](../keeper.js) | — |
| row1 | button | [keeper.js](../keeper.js) | — |
| row2 | button | [keeper.js](../keeper.js) | — |
| row3 | button | [keeper.js](../keeper.js) | — |
| row4 | button | [keeper.js](../keeper.js) | — |
| row5 | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| row6 | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| row7 | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| row8 | button | [keeper.js](../keeper.js) | [codex.js](../codex.js) |
| flask0 | button | [keeper.js](../keeper.js) | — |
| flask1 | button | [keeper.js](../keeper.js) | — |
| flask2 | button | [keeper.js](../keeper.js) | — |
| flask3 | button | [keeper.js](../keeper.js) | — |
| pot0 | button | [keeper.js](../keeper.js) | — |
| pot1 | button | [keeper.js](../keeper.js) | — |
| pot2 | button | [keeper.js](../keeper.js) | — |
| pot3 | button | [keeper.js](../keeper.js) | — |
| pot4 | button | [keeper.js](../keeper.js) | — |
| dash | button | [keeper.js](../keeper.js) | [stride.js](../stride.js), [walk.js](../walk.js) |
| fatigue | f32 | [keeper.js](../keeper.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [distil.js](../distil.js), [keeperLeaves.js](../keeperLeaves.js), [siesta.js](../siesta.js), [simples.js](../simples.js), [stride.js](../stride.js), [walk.js](../walk.js) |
| boons | f32[4] | [keeper.js](../keeper.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [field.js](../field.js), [keeperLeaves.js](../keeperLeaves.js), [roadLeaves.js](../roadLeaves.js), [simples.js](../simples.js), [stride.js](../stride.js) |
| rushing | bool | [keeper.js](../keeper.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [field.js](../field.js), [stride.js](../stride.js), [visitor.js](../visitor.js) |
| visits | u16 | [keeper.js](../keeper.js) | [checks/names.js](../checks/names.js), [parishLeaves.js](../parishLeaves.js) |
| season | u8 | [keeper.js](../keeper.js) | — |
| rigX | f32 | [keeper.js](../keeper.js) | — |
| rigZ | f32 | [keeper.js](../keeper.js) | — |
| guided | bool | [keeper.js](../keeper.js) | — |
| work | button | [keeper.js](../keeper.js) | [distil.js](../distil.js), [inspect.js](../inspect.js), [missal.js](../missal.js), [siesta.js](../siesta.js), [stride.js](../stride.js), [walk.js](../walk.js) |
| care | button | [keeper.js](../keeper.js) | [distil.js](../distil.js), [siesta.js](../siesta.js) |
| book | button | [keeper.js](../keeper.js) | [codex.js](../codex.js), [walk.js](../walk.js) |
| day | u8 | [keeper.js](../keeper.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [footing.js](../footing.js), [missal.js](../missal.js), [parishLeaves.js](../parishLeaves.js), [roadLeaves.js](../roadLeaves.js), [siesta.js](../siesta.js) |
| stage | u8 | [keeper.js](../keeper.js) | [belt.js](../belt.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/habitat.js](../checks/habitat.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [codex.js](../codex.js), [distil.js](../distil.js), [field.js](../field.js), [footing.js](../footing.js), [hold.js](../hold.js), [homestead.js](../homestead.js), [keeperLeaves.js](../keeperLeaves.js), [life.js](../life.js), [missal.js](../missal.js), [parishLeaves.js](../parishLeaves.js), [register.js](../register.js), [roadLeaves.js](../roadLeaves.js), [siesta.js](../siesta.js), [stride.js](../stride.js), [stroke.js](../stroke.js), [underlay.js](../underlay.js), [verge.js](../verge.js), [walk.js](../walk.js) |
| cut | u8 | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js), [forest.js](../forest.js), [homestead.js](../homestead.js), [stroke.js](../stroke.js) |
| fill | u8 | [keeper.js](../keeper.js) | [checks/habitat.js](../checks/habitat.js), [stroke.js](../stroke.js) |
| edge | f32 | [keeper.js](../keeper.js) | [checks/journey.js](../checks/journey.js), [keeperLeaves.js](../keeperLeaves.js) |
| pick | f32 | [keeper.js](../keeper.js) | [checks/journey.js](../checks/journey.js), [keeperLeaves.js](../keeperLeaves.js) |
| speed | f32 | [keeper.js](../keeper.js) | [cells.js](../cells.js), [fauna.js](../fauna.js), [life.js](../life.js), [siesta.js](../siesta.js), [stride.js](../stride.js), [walk.js](../walk.js), [weather.js](../weather.js) |
| clog | bool | [keeper.js](../keeper.js) | [weather.js](../weather.js) |
| drop | f32 | [keeper.js](../keeper.js) | [fireside.js](../fireside.js), [life.js](../life.js), [stroke.js](../stroke.js) |
| v | f32 | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [canopy.js](../canopy.js), [cells.js](../cells.js), [checks/branches.js](../checks/branches.js), [checks/habitat.js](../checks/habitat.js), [checks/light.js](../checks/light.js), [checks/linen.js](../checks/linen.js), [checks/names.js](../checks/names.js), [checks/returns.js](../checks/returns.js), [coppiceWood.js](../coppiceWood.js), [draft.js](../draft.js), [field.js](../field.js), [firelick.js](../firelick.js), [hold.js](../hold.js), [jobs.js](../jobs.js), [kiln.js](../kiln.js), [litter.js](../litter.js), [mere.js](../mere.js), [missal.js](../missal.js), [parishLeaves.js](../parishLeaves.js), [planting.js](../planting.js), [powder.js](../powder.js), [raceWater.js](../raceWater.js), [register.js](../register.js), [roadLeaves.js](../roadLeaves.js), [sparks.js](../sparks.js), [spatter.js](../spatter.js), [stations.js](../stations.js), [verge.js](../verge.js), [visitor.js](../visitor.js), [walk.js](../walk.js), [weather.js](../weather.js), [wilds.js](../wilds.js) |
| bump | bool | [keeper.js](../keeper.js) | — |
| cloth | bool | [keeper.js](../keeper.js) | [checks/habitat.js](../checks/habitat.js), [checks/linen.js](../checks/linen.js), [checks/returns.js](../checks/returns.js), [life.js](../life.js), [stations.js](../stations.js), [stroke.js](../stroke.js) |
| clean | bool | [keeper.js](../keeper.js) | [checks/journey.js](../checks/journey.js), [keeperLeaves.js](../keeperLeaves.js) |
| carried | thing | [keeper.js](../keeper.js) | — |
| gateOpen | bool | [keeper.js](../keeper.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/sweeps.js](../checks/sweeps.js), [homestead.js](../homestead.js) |
| hinge | f32 | [keeper.js](../keeper.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [homestead.js](../homestead.js), [stroke.js](../stroke.js), [walk.js](../walk.js) |
| wood | u8 | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [distil.js](../distil.js), [fireside.js](../fireside.js), [homestead.js](../homestead.js), [keeperLeaves.js](../keeperLeaves.js), [missal.js](../missal.js), [stroke.js](../stroke.js), [timber.js](../timber.js) |
| heat | f32 | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [fireside.js](../fireside.js), [missal.js](../missal.js), [siesta.js](../siesta.js), [timber.js](../timber.js), [wool.js](../wool.js) |
| felled | u32 | [keeper.js](../keeper.js) | [checks/melt.js](../checks/melt.js), [homestead.js](../homestead.js) |
| taken | u32 | [keeper.js](../keeper.js) | [checks/melt.js](../checks/melt.js), [homestead.js](../homestead.js), [walk.js](../walk.js) |
| chopSide | f32[12] | [keeper.js](../keeper.js) | [coppice.js](../coppice.js), [homestead.js](../homestead.js) |
| chops | u8[12] | [keeper.js](../keeper.js) | [coppice.js](../coppice.js), [homestead.js](../homestead.js) |
| sprout | f32[12] | [keeper.js](../keeper.js) | [coppice.js](../coppice.js), [homestead.js](../homestead.js) |
| rested | f32 | [keeper.js](../keeper.js) | [belt.js](../belt.js), [boticaLeaves.js](../boticaLeaves.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [field.js](../field.js), [homestead.js](../homestead.js), [keeperLeaves.js](../keeperLeaves.js), [missal.js](../missal.js), [siesta.js](../siesta.js), [wool.js](../wool.js) |
| mended | u8 | [keeper.js](../keeper.js) | [checks/melt.js](../checks/melt.js), [footingWeather.js](../footingWeather.js), [tread.js](../tread.js) |
| warmth | f32 | [keeper.js](../keeper.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [field.js](../field.js), [keeperLeaves.js](../keeperLeaves.js), [missal.js](../missal.js), [simples.js](../simples.js), [wool.js](../wool.js) |
| wetness | f32 | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [field.js](../field.js), [keeperLeaves.js](../keeperLeaves.js), [missal.js](../missal.js), [simples.js](../simples.js), [wade.js](../wade.js), [wool.js](../wool.js) |
| powder | f32 | [keeper.js](../keeper.js) | [checks/contactAudio.js](../checks/contactAudio.js), [checks/journey.js](../checks/journey.js), [checks/melt.js](../checks/melt.js), [field.js](../field.js), [keeperLeaves.js](../keeperLeaves.js), [look.js](../look.js), [missal.js](../missal.js), [simples.js](../simples.js), [tread.js](../tread.js), [wool.js](../wool.js) |
| hutOpen | bool | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [checks/light.js](../checks/light.js), [checks/spaces.js](../checks/spaces.js), [checks/sweeps.js](../checks/sweeps.js), [hutdoor.js](../hutdoor.js), [walk.js](../walk.js), [wool.js](../wool.js) |
| shutters | u8 | [keeper.js](../keeper.js) | [boticaLeaves.js](../boticaLeaves.js), [checks/light.js](../checks/light.js), [checks/spaces.js](../checks/spaces.js), [checks/sweeps.js](../checks/sweeps.js), [postigo.js](../postigo.js), [wool.js](../wool.js) |
| swing | f32[2] | [keeper.js](../keeper.js) | [fireside.js](../fireside.js), [porter.js](../porter.js), [postigo.js](../postigo.js), [stroke.js](../stroke.js), [weather.js](../weather.js) |
| sill | f32[6] | [keeper.js](../keeper.js) | [checks/sweeps.js](../checks/sweeps.js), [cottage.js](../cottage.js), [weather.js](../weather.js) |
| hutHinge | f32 | [keeper.js](../keeper.js) | [checks/spaces.js](../checks/spaces.js), [fireside.js](../fireside.js), [hutdoor.js](../hutdoor.js), [stroke.js](../stroke.js), [walk.js](../walk.js), [weather.js](../weather.js) |
| laid | u8 | [keeper.js](../keeper.js) | [checks/returns.js](../checks/returns.js), [fireside.js](../fireside.js), [homestead.js](../homestead.js), [register.js](../register.js), [timber.js](../timber.js), [wool.js](../wool.js) |
| firing | bool | [keeper.js](../keeper.js) | [checks/contactAudio.js](../checks/contactAudio.js), [fireside.js](../fireside.js), [missal.js](../missal.js), [timber.js](../timber.js) |
| fuelKnown | bool | [keeper.js](../keeper.js) | [fireside.js](../fireside.js) |
| spent | f32[3] | [keeper.js](../keeper.js) | [fireside.js](../fireside.js) |
| ash | f32 | [keeper.js](../keeper.js) | [fireside.js](../fireside.js), [timber.js](../timber.js) |
| flameAge | f32 | [keeper.js](../keeper.js) | [fireside.js](../fireside.js) |
