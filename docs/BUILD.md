# Engineering and source control

## P12 reconciliation

Public GitHub bfb94e3 and Spawn 04b06ce shared all 134 Spawn files. Spawn advanced through P12 to 08e4a0e. Of its 182 files, 82 already matched, 53 differed and 47 were new to GitHub. The only independent addition at the same path was [COVERAGE](COVERAGE.md). The public ledger retains the earlier Las Eras result alongside the full Q11 table, method and retests. The other 181 files match Spawn by Git blob. Keep public planning, images and test drivers in GitHub.

[Source](INDEX.md), [assets](ASSETS.md), [roads](ROADS.md) and [keeper fields](STATE.md) were regenerated. Q17 now takes the clerk request from the sixth road field. The audit checks the 24 Q11 IDs and results separately from live simulation. The reported runs belong to their dated builds.

## W01 · 2026-12-18 UTC

Private main 2d91ee9 incorporated Spawn 800fa366fef08a2ccb38a772855d78b3be9e011a (tree 991c1665e30864e547b70969c6c443de0b813c5c). Verified all 120 indexed game blobs against Spawn. The seven intervening commits affected 14 files (+77/−53). Adopted all intact, including journey samples and field guidance, forest cut heading, snow retention, positioned sounds and the architecture export. No changes to live saves. Rejoin behavior still needs QA.

Regenerated source and schema tables (94 scripts, 171 fields). Bun audit passed including 96 fares, 65,536 plots, all road IDs and documentation links. The initial snapshot below remains the comparison point.

## Import record

| Item | Value |
| --- | --- |
| Spawn | @zezima/tierra-sagrada · main · 8e9f854e3648bbc9ac3d6868b6b3edd746859487 |
| Private baseline | ae9c21f9e8c3858cf8e039b22a3af229cfb343d1 |
| Shared Git tree | edd62c886f8ba42f65c9895a65ad74e17811d5ed |
| Package | 119 tracked files · 93 JavaScript, 17 YAML, 8 Markdown, one architecture export |
| Engine | Spawn core 2 · single space 1 · keeper sets solo mode |
| External dependencies | Spawn runtime, lib modules, CDN, live saves, authentication and service history |

The initial GitHub commit preserves every tracked file byte for byte. Prior Spawn commits, notes, account data and hosted binaries remain at their source. The new private history starts at the import. GitHub-specific docs, tooling and the opening frame are separate from the playable files. The engine agent guides at root describe work in the **Spawn checkout**. Never point a GitHub checkout at Spawn for a full push of the documentation branch.

## Operating procedure

1. Start from public main. Read [queue](../JOBS.md), [QA](QA.md) and the relevant owner. Check git status and both remote heads. Local sibling folders are **source** for GitHub and **tierra-sagrada** for Spawn. Each uses its own origin.
2. If Spawn advanced, fetch its main in the Spawn checkout. Diff against the recorded Spawn commit. Inspect changed files for secrets and unrelated edits. Reconcile file by file with public main before changing the same system. Record the new pair of revisions. Avoid blindly overlaying either checkout.
3. For game work follow [AGENTS](../AGENTS.md) inside Spawn. Read `spawn ref` in full before editing. Announce active work with `spawn doing`. Preview in that checkout with `spawn preview`. Keep credentials in the client’s home. Never commit a token, invite, credential helper configuration, player save or private chat.
4. Bring reviewed runtime changes into public source, refresh the matching docs and tests, then stage intended paths. Run `bun tools/audit.js --write` to refresh generated tables after staging new runtime files. Inspect the diff, stage generated outputs and run `bun tools/audit.js`. Commit and push public main. Document any difference from the deployed revision.
5. When sharing runtime work is authorized, compare the target again, transfer only reviewed game paths into the Spawn checkout, repeat the preview and relevant checks there, then push the runtime commit to Spawn main. This changes dev. Record both hashes and evidence in public main. Public release is a separate creator action.
6. On regression preserve the failing evidence. Revert the specific change in a test copy, check existing state against the earlier reader and replay the failing case. Reverting code alone cannot undo save writes. Avoid replacing player state or rewriting shared history.

## Runtime map

- [world.yml](../world.yml) orders terrain, light, geometry, SDF, indirect lighting, sound, physics, clouds, fog and tone before local systems. Keep life after stations and before wilds. Follow runs last. [you.yml](../you.yml) gives the player their avatar, walk, keeper, motion and upright body.
- Movement requests pass through walk, doorway and footing decisions into motion and collision. Eye finds the local person. Follow sets the first-person camera. Device-specific presentation can change independently of keeper records.
- Keeper coordinates stage, work, exposure, home and menus. Register owns ledger transitions and convoy presentation. Circuit owns permanent IDs, road traces, prices and parcels. Cantons supplies district data by ID. Roads UI must show signed terms and recheck purchase conditions.
- Ground and register agree on plots. Terrain edits and scenery in the space have a different lifetime from individual account fields. Life, wilds and fauna provide local activity. Never reconstruct authoritative inventory from visible props.
- Cells supplies front timing to weather and hydro. Keep CPU buffer layouts consistent with shader reads. Footing weather connects boots, wheels, wading and terrain. Forest and homestead share timber storage but use different cut records.
- [Source atlas](INDEX.md) lists static dependencies, ownership and the original architecture’s suspected orphans. Root look.js and geometry/look.js are separate files. Runtime naming and shader discovery require an engine check before deletion.

## Save contracts

| State | Invariant | Failure to guard |
| --- | --- | --- |
| route, signedRate, signedBonus, wish | Stable IDs, locked terms and accepted variation | Sorting the menu must never renumber a saved road. |
| phaseRoad, freight, received, manifest | Exactly one handover, one outstanding plot per received person | Duplicate payment on resume, unfinished convoy discarded. |
| records, burials, legacy, laidOut | 65,536 profile bytes, zero empty, preserve earlier layout before the parcel boundary | Index overrun, relocation or erasing prior markers during repair. |
| slips, slipNext, slipCount | 96 words for 16 receipts | Wrapping the ledger must leave graves intact. |
| day, stage, cut, fill, drop | Four authored wills, independent of field count | A menu close cannot complete a physical release. |
| cut arrays, oakLeft, pileKind | 512 wild slots, 12 local trees, 10 pile positions | Species drift, ghost stumps and overflowing bundles. |
| wildSites, wildCuts, cuttings, southCuts | 128 wild sites and separate bed timers | Reloading a tile must respect harvest cooldown. |

Before changing a field, inspect [the declaration map](STATE.md). Document the previous value range, default, conversion, corrupted input handling and rejoin result. Test a copy at the last valid index and the first invalid one. Do not infer persistence solely from a type declaration.
