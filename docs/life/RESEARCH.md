# Why a place feels inhabited

**Working diagnosis.** A person can walk through a settlement once and reconstruct three different moments. Someone built the place for a reason. Someone else has repaired it since. A third person is halfway through using it now. Put those moments on the same route and a player can see cause and consequence without a conversation.

This is a design interpretation. The accounts below establish specific production practices. They do not establish a universal recipe, proprietary tool settings, encounter densities or a formula for how players feel.

## What Warhorse actually did

| Public evidence | What it explains | Decision for Tierra Sagrada |
| --- | --- | --- |
| [Senior designer Ondřej Bittner on geography, military surveys and custodians](https://news.xbox.com/en-us/2025/02/04/building-an-authentic-bohemia-in-kingdom-come-deliverance-2/) | Terrain provided a stable starting point. Later surveys suggested settlement footprints. Site custodians and period knowledge helped resolve individual buildings. Managed and natural woods received different treatment. | Start with catchments, ridgelines, arable edges and access to water. Draw the older lane beneath today’s road before deciding on houses. Label the confidence of each historical inference. |
| [Bittner on the shape of Kuttenberg](https://www.deepsilver.com/games/kingdom-come-deliverance-ii/news/kuttenberg-a-medieval-metropolis) | Trade groups activities spatially. Broad public ways can coexist with tighter working streets. Wealth and patronage become visible in masonry. | Give Torrealba a public frontage, supply yard and quiet religious edge. Let carts, hand labor and ceremony require different widths. Make investment uneven. |
| [Míla Brousil’s account of Trosky and Bach](https://www.milabrousil.com/kcd2-level) | The landmark went through repeated blockouts. Residents use placed objects and gathering areas. Story state, weather and social role affect routines. A separate industrial area needed iterations because it interfered with skyline readability. | Draw a movement plan and list usable objects before detailing a courtyard. Test the skyline from outside and through the gate. Give each worker somewhere to come from, work, shelter and leave. |
| [Matěj Bejček on Semine](https://matejbejcek.artstation.com/projects/RKeYlA) | After blockout, level art accommodated several phases of an event. Terrain, vegetation, furnished rooms, lighting and optimization were coordinated. | Author the same yard in ordinary work, arrival of a bier and aftermath. Verify every arrangement with a loaded return. Reuse locations across the story. |
| [Jouke Jan Timmermans on material preproduction](https://jouke.artstation.com/projects/AZXxmz) and [Tomáš Svojša on buildings and props](https://svojto.artstation.com/projects/3EZkZJ) | Material experiments, reusable resources and mesh revision preceded final dressing. Individual buildings are assembled with contributions from multiple specialties. | Approve a wall, roof, door, step, gutter and yard sample together in dry and wet light. Let several sites use it before expanding the palette. |
| [Luca Eliseo’s breakdown of a damaged structure](https://skav.artstation.com/projects/2B1nLy) | A physical support, broken material at the foot, blended finishes, leaks and vegetation explain one particular failure. This is one artist’s example. | Begin damage at a cause. Show the repair, remaining debris and changed path. Use geometry at the silhouette, material variation on the face and local effects during weather. |
| [Warhorse AI presentation at GDC](https://gdcvault.com/play/1035718/) | Nearly 2,400 characters, many concentrated in one city, required different levels of simulation detail. | Preserve a small amount of meaningful state when distant. Simulate hands and feet only where visible. Their population total is irrelevant to a solo parish. |
| [Rendering engineer Daniel Hanák](https://danielhanak.com/) | Vegetation, shadowing, lighting and GPU occupancy were performance work in their own right. | Measure leaf motion, overdraw and shadow changes during travel. Budget atmosphere alongside residents before raising density. |
| [Map illustrator Barbora Kotoul via the Academy of Interactive Arts & Sciences](https://www.linkedin.com/posts/officialaias_were-sharing-our-2026-game-makers-sketchbook-activity-7472747904881872896-IPhw) | Architectural training informed the map. Manuscript marginalia gave the player small discoveries at closer inspection. | Build our chart from the parish’s road geometry. Give the keeper original ink annotations, worn folds and small witness marks earned through play. Keep exact navigation readable underneath. |

## Cross-checks outside the reference game

- [Adaptive ambience at Sucker Punch](https://gdcvault.com/play/1027222/Big-World-Small-Team-Designing) suggests that location, conditions and time can drive a shared audio system. Use a few local sound sources that change when real work stops.
- [Guerrilla’s procedural placement talk](https://www.gdcvault.com/play/1024700/) treats multiple kinds of content as one environment. Use common exclusion zones for vegetation, wildlife, effects and walking space. A plant should never grow through the edge of a grave that deserves a clear sightline.
- [Ubisoft’s crowd talk](https://www.gdcvault.com/play/1024152/Helping-It-All-Emerge-Managing) supports testing interactions for anecdotes. A worker moving a drying line as rain starts can cause the next worker to choose the covered table. Preserve a fallback when only one actor is active.
- [Xbox accessibility guideline 103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103) informs redundant signs for essential cues. Every actionable bell or visual gesture also needs accessible guidance.

## Castile sets the content

Use [Spain’s PNOA terrain products](https://pnoa.ign.es/pnoa-lidar/productos-a-descarga) for modern landform comparisons and the [IGN historic map catalogue](https://www.ign.es/web/catalogo-cartoteca/search-in-mtn.html) for road and settlement studies. Pick one reference valley per terrain family. Record sheet, date, scale, use rights and modern interventions. Reservoirs, motor roads and consolidated fields need individual scrutiny. These are leads for future study. No terrain was imported.

[Workspaces in fifteenth-century Castile](https://revistas.usal.es/uno/index.php/Studia_H_Historia_Medieval/es/article/download/1233/1309/2337) connects household labor with workshops and markets. Design the transitions between those spaces. [Córdoba funerary research](https://revistas.um.es/mimemur/article/download/j8011/7771/38141) gives particular examples of candles and processional provision. Consult the [existing evidence notes](../../research.md) before scripting a rite. A particular bequest is a story opportunity, never a universal rule. Bohemian crafts, laws, building forms and heraldry require independent Castilian support before use.

## Our actual baseline

Spawn main **800fa36**, seven commits beyond the private runtime snapshot **8e9f854**, was inspected for planning. The later revision includes positioned town voices, additional journey accounting, forestry heading and snow changes. No runtime change is part of this plan. Reconcile before implementation. The [actual road code](../../circuit.js) and district records matched across those revisions.

![Original route geometry and staged character observations](network.svg)

[Sample script](../../tools/observe-life.js) · [Raw output](sample.txt) · [Chart generator](../../tools/atlas.js)

The isolated play visited all 24 desk approaches by repositioning the keeper seven metres north of each one. After 0.86 game seconds it counted nearby objects within 22 m. Columns are saved route ID, local life objects, local bearer variants 12 and above, and objects with an errand tag. Total game time was 20.8 seconds. The 78 actor observations include possible passers-by. They exclude station clerks and vendors. They are neither unique population nor a measure of traffic over time. Run the script with Spawn play from an isolated clone only. It changes position. Repeat at walking speed before accepting a site.

| Las Eras | Atalaya |
| --- | --- |
| ![Las Eras arrival](eras.jpg) | ![Atalaya arrival](atalaya.jpg) |
| Three nearby life actors, a trader, exposed table and open threshing country. The tutorial line crosses the clerk in this capture. | Zero matching life actors. A clerk still serves the desk. Broken wall and woodland suggest abandonment, yet the same neatly stacked cloth appears. |

These stills came from a separate six-stop inspection. The keeper retained the Las Eras objective, explaining the distant marker in the Atalaya image. At the mill the longer sample saw 18 local objects versus seven in the shorter sweep. Both had one matching person. Treat short snapshots as inspection leads.

## What is already alive, and where to invest

| Existing behavior | Constraint or opportunity |
| --- | --- |
| [Roads](../../circuit.js) share a parish trunk and forks. [Terrain](../../land/ground.js) protects lanes, flat centers and burial ground. [Water](../../waters.js) bends near some sites. | Many journeys have a strong center and separated destinations. Test shared feeder paths and views across neighboring work sites. Keep endpoints, prices and graves stable during the first blockout. |
| [Districts](../../cantons.js) specify trade, approach, neighbors, width, canopy, focal craft and footprints. [Life](../../life.js) builds local courts and hedges. | Expand the approach and rear yard beyond the service table. Test where raw materials arrive, where work happens and what leaves. |
| Life already chooses trade, collection, delivery, home and some shelter actions, avoids obstacles, carries bundles and retains partial errands when unloaded. | Give the existing actions a named object, destination and visible result. A delivered sack should change the stack. Session memory needs explicit rejoin testing. |
| One episode at a time, five encounter kinds, a recent-history filter, a 42–101 second roll interval and optional wood-spill help. | Tie the next event to a place and a prior occurrence. Preserve stretches without a staged event. Avoid resetting the same incident on every approach. |
| [Clerks](../../stations.js) work with cloth. Town voices have a shared timer. [Register](../../register.js) stores profiles and a short receipt history. | Vary the work by district. Trigger voices at an active source. If an old relationship cannot be proven, stay silent. |

**First experiment.** Compare the same Las Eras walk with current behavior, extra scenery alone, then the same scenery plus a coherent worker handoff. Ask what was being made, who needed it, what changed in rain and where the player expects the worker to go. This distinguishes visual richness from understandable activity.
