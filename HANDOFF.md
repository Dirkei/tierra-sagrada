# Tierra Sagrada · P12 handoff

GitHub incorporates Spawn **08e4a0e** (architecture), including **1509243** ([Savi’s report](checks/codex-handoff-2026-12-18.md)) and **79e3d89** ([P12 mortar](checks/mortar.md)). The comparison in that report predates this reconciliation. All Spawn paths match except [the journey ledger](docs/COVERAGE.md), which combines the earlier GitHub evidence and the Q11 supplement. Keep GitHub tooling and planning separate from Spawn.

[Works](jobs.js) has 50 sampled rows including two S11 checks. **P13 · Glance before handoff** is unassigned. Coordinate ownership with the creator before beginning. Trace the existing worker and parcel sequence. Check gaze before transfer and release on departure, interrupted reaches, occupied stops, rain and return. Verify the parcel count. Leave rewards and P14 alone.

Q11 covers 24 equipped automated returns. S11 now includes simultaneous heavy rain and service at all 24 desks. Q07 still needs an uncoached player. Q09, W08, physical device performance, stationary audio, rights review and Q19 remain open. See [QA](docs/QA.md). No release. Refresh both origins before work.

## Historical notes through Q08

The following snapshots preserve earlier decisions. Their next steps and references to private GitHub are historical.

John wants ordered W01 onwards, Las Eras, mill and sheepfold brought to life, tested as we go, private GitHub kept current. No release. Check both origins before editing. GitHub source of truth in D:\Tierra Sagrada\source, playable clone in D:\Tierra Sagrada\tierra-sagrada. Follow AGENTS.md there, read spawn ref, use spawn doing and preview. Listener and private previews stopped. Restart the world chat listener if needed.

- cd054c3 W01 reconciled 120 files to Spawn 800fa36. No gameplay edits or Spawn push this session.
- c1f024c [Q01–06 evidence](docs/BASELINE.md). All 57 isolated checks passed including full keyed route and staged recovery/convoys. Eight headless browser pan samples. Actual reconnect not established. Spawn play room.rejoin kept the same sentinel, private preview reset on reload. Use a disposable persistent player if available. No dev state injection. Physical device, human Q07, full wills, edge migrations, complete convoy burial still open.
- 1feaa9d [W02 survey](docs/life/SURVEY.md) 75 plan rows, 97 bank cells, footprint inputs only. Bun tools/audit.js passed. Rerun bun tools/survey.js. Scratch preview copies outside repos are disposable and include instrumentation, never push those. No previews running.

- W02 runtime survey and P01–04 private preview recorded in [COURTS](docs/life/COURTS.md). Six isolated court checks on 800fa36 passed with cart 3 and freight 4. Two WebGPU desktop sizes inspected. Staged keyboard gate open, close, reopen and clerk speech passed. No Spawn push or release. The five threshold files in the playable clone match private source byte for byte and are intentional local changes. Do not import 800fa36 over them. Scratch threshold-check and threshold-qa contain probes and must never be pushed. Preview stopped.

- W03 e47e83c [walkable yards and evidence](docs/life/W03.md). Bun tools/yards.js and tools/audit.js passed. Four preview rounds, three loaded reversals, wet mill path, clerk and homeward views checked. Preview stopped. The playable clone now has ten intentional differences from Spawn 800fa36 matching private source. No Spawn push. Keep all scratch probes outside both repositories.

- John authorized the build-room push. Spawn main 5436a97 includes all threshold and W03 changes. The initial push flagged a dynamic object lookup in the terrain shader. Scalar branches fixed it and [Spawn accepted the build](https://git.spawn.co/@zezima/tierra-sagrada/-/pushes/361). All 22 isolated keyed Las Eras checks passed including payment, burial and return in 151.7 game seconds. This supersedes the earlier local-only state. No public release.

- W04 [grain bay comparison](docs/life/W04.md) on private 44bd5cb and Spawn 6a7bef4. Preserved 663293c stamina jumps in 4107e9a. Both destinations updated. All three yards, audit, 18 comparison captures and 22 isolated route checks passed. Workers can obscure the brace. Timing samples are desktop only. Preview stopped. Never share w04qa or its probes.

- S02 [lighting and evidence](docs/S02.md). Private f53c4d4 and Spawn 03ba677. Closed-door bright seams fixed and aperture shading smoothed. Preserved concurrent heat, draft and warmth meter changes through e51644e. Mirrored 17df24f recovery changes and reran both isolated checks. Preview stopped. Revisit desk indices 10 and 13 in S11. Private preview, 11 cottage interactions, 22 Las Eras route checks, yards and audit passed. Never share s02qa or any preview probes. No public release.

**S11 scope** Run the Las Eras S11 site trial before W05 per ROADMAP.md phase 1. Verify the relevant S08 constraints and S09 alignment locally at the desk, bench and shelter, including cancellation, then test storm service, occupied stops, release and fallback. Full S11 still requires S09 and all 24 sites. Human Q07, listening, physical devices, touch, reconnect and remaining baseline cases stay open.

## S11 paused at 60.6% context · Las Eras baseline

Both clones fetched. Spawn fast-forwarded to 9e81c46, private 3c3d492 imported its 13 changed files and regenerated INDEX and STATE. Bun tools/audit.js --write passed. No gameplay edits or Spawn push in this trial. Spawn doing announced S11. No active preview or play left. Private tools/service.play.js is a failing regression test, not for dev.

From the playable checkout run Get-Content ../source/tools/service.play.js -Raw | spawn play --seconds 110. Baseline in ../svcbase.log. Six of seven checks passed including rain speech, snow signing at nine coins, and both cancellations from opposite offsets. With keeper at (6,102.83), after 15 seconds of rain workers 12 and 13 remained outside at z 103.98 and 104.22, while 14 stood just 0.29 m from keeper. All three reached cover after keeper left. Bench and resume were sampled only.

**Exact next step** Fetch both heads again and preserve concurrent changes. Inspect life.js actor loop (d<1.7 pauses movement, existing goal and exit reservations ignore player). Fix occupied-stop fallback and release for Las Eras, including already standing workers. Respect weather.js projected roof and cantons.js bounds. Rerun service.play.js, add bench, separation, release, cancellation and unload assertions, verify S08/S09 site constraints and alignment, yards, audit, private WebGPU preview and isolated route. Update private GitHub and Spawn build room with tested changes. Leave W05 until site trial passes. No release.

## Las Eras S11 site trial passed

Spawn e2baabc landed in the build room as 9ed0960. Synced concurrent work through 4bc90e3. No public release. The earlier paused section records the failing baseline. Preview stopped.

Las Eras workers now reserve covered positions clear of keepers and other workers. They yield when someone takes a standing spot, keep moving near the camera and queue away from the delivery point. Other districts keep their existing movement rules.

- Isolated Spawn play after landing passed all 16 checks in tools/service.play.js, 6 in tools/courts.play.js and 22 in tools/las-eras.play.js. Run from the playable clone with Get-Content ../source/tools/service.play.js -Raw | spawn play --seconds 175. Never stage in dev.
- Three workers settled in rain at (4.23,102.89), (7.77,102.90), (5.12,102.81) with keeper at (6,102.83). Occupying a standing spot, unloading and returning each left three separated workers under the projected roof. Releasing the bench brought a worker back in five seconds. Occupying it again moved them away. Both offset clerk holds cancelled and restarted, with the snow contract intact at nine coins.
- Bun tools/yards.js checked all three yards plus Las Eras queue access and 15 shelter approaches and exits. Loaded turns retained freight. Bun tools/audit.js passed. [Private WebGPU preview](docs/life/S11.jpg) shows the crew after stepping back. The outer worker stands near the eave. Coverage measures the actor position, not every part of the clothing. Preview used a scratch weather override, excluded from both repositories.
- Next is W05 in docs/life/WORK.md. Keep full S08, S09 and district-wide S11 open. The local trial covers staged occupancy, clerk cancellation and loaded reversals, not all-site access, human evaluation or physical devices. Revisit desk indices 10 and 13 during the wider pass.

## W05 · Las Eras basket complete

Spawn 4cb8b41 landed in the build room. Private mirror includes concurrent changes through e50c938. No release. Preview stopped. [WebGPU carry view](docs/life/W05.jpg) from the staged blocked-bench run. Scratch preview probes stay outside both repos.

- life.js uses one local basket per loaded Las Eras court. The worker takes it from the jar stand to the bench, then the raised shelf, then back. Only the stop and carrier index persist for the basket across court unload. quarter.js supports the stand, verge.js draws the woven basket and bearer.js poses the arms.
- From the playable clone run Get-Content ../source/tools/basket.play.js -Raw | spawn play --seconds 320 in isolation only. All 27 checks passed, including unloading at each stop and during each carry, blocking each destination and interrupting pickup. Worker 12 returned the basket, then 14 claimed it and reached the bench. Across 834 observations there was one basket, at most one carrier and no change in the sampled inventory, freight or contract fields.
- Service 16/16, courts 6/6, Las Eras route 22/22, bun tools/yards.js and bun tools/audit.js passed. Run plays sequentially if Spawn local cache writes contend.
- Spawn flagged device-local state. This matches the local court actors. No shared multiplayer state, reconnect persistence, precise finger contact or inventory transfer claimed. Also repaired the corrupted woodcutter prompt in life.js.
- Next W06 in docs/life/WORK.md. Test dry to rain to dry and entering mid-storm. Observe placement under cover, pose and sound, including a carrier already in transit.

## W06 · Las Eras storm handoff complete

Spawn 2885c19 landed as 90b452e in the build room. Concurrent changes mirrored through ced7775. No public release. Preview stopped. [Private WebGPU storm view](docs/life/W06.jpg) used a scratch weather override outside both repos.

- life.js covers grain, assigns a worker to recover a parked basket or diverts its carrier, sets it on the raised shelf and remembers the interrupted leg. A wet arrival starts under cover. bearer.js adds a sheltered stance and verge.js draws the oilcloth. Existing local court lifetime applies. Multiplayer synchronization and reconnect persistence remain untested.
- From the playable checkout run Get-Content ../source/tools/storm.play.js -Raw | spawn play --seconds 320 in isolation. For a fresh rainy arrival replace const rainOnly=false with const rainOnly=true in the input stream. Never stage in dev.
- Storm 14/14. Rain interrupted the bench trip at 5.5 game seconds. The basket was sheltered by 11.4 and back on the intended bench at 27.6 after clearing. Bench and source recovery, shelf unload, occupied shelter, snow and inventory passed. Independent wet entry 2/2 had one covered basket, three sheltered workers, two scrape starts and no bench or folding sound. The transition run logged folding, scraping and a bench knock. These are sound-start checks only. Listening and mix review remain open.
- Service 16/16, basket 27/27, courts 6/6 and route 22/22. Bun tools/yards.js and bun tools/audit.js passed. Next W07 in docs/life/WORK.md. Keep clerk service responsive and use only backed delivery evidence for acknowledgment.

## Q08 verified · Spawn 04b06ce

[Watch evidence](checks/watch.md) and GitHub-only tools/watch.play.js supersede the restart instructions. Final isolated run passed 127 checks in 239.9 game seconds with staged travel, four gentle landings, four tapers and a paid Las Eras burial. The first road attempt missed Speak after a horizontal jump. Staging elevation and settling corrected the test. No gameplay change, live save or release. Private preview loaded and stopped. Builder-only panel logic checked with mocked keyboard and touch, no live visual confirmation. [Spawn push 483](https://git.spawn.co/@zezima/tierra-sagrada/-/pushes/483) accepted. Preserve unrelated tools/rest.play.js.

Q08 ends the current Works list. Coordinate the next assignment with John. Q09 controls depends on Q07, which still needs an uncoached new player. W08, Q06 and simultaneous storm service remain partial. Refresh both origins before editing. Keep public GitHub and the Spawn build room current.
