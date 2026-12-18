# Production queue

**Last checked [P12 · Fresh mortar](checks/mortar.md). Next candidate P13 · Glance before handoff.** [Works](jobs.js) tracks 50 checked milestones, including partial samples. Consult the [current handoff](HANDOFF.md) and [evidence](docs/QA.md) before assigning work. Q07 and Q09 remain open.

## Find the work

| Section | IDs | Scope |
| --- | --- | --- |
| [Major world systems](docs/life/WORK.md) | W01–32 | Terrain, movement, working places, memory, presentation and map |
| [Small polish tasks](docs/life/WORK.md) | P01–24 | Individually testable details, from the gate latch to the last taper |
| [Settlement production](docs/life/PLACES.md) | D00–23 | One original brief per saved road ID. Start D00 after W06, then D04 and D05. |
| Existing queue below | Q01–19, S01–19 | Save protection, game systems, adaptation and release |
| [Optional pitches](docs/IDEAS.md) | N01–06 | Candidate stories and conveniences. Related W jobs do not automatically approve them. |

**124 IDs** across the register, including six optional ideas and the sampled S01. The 80 world and polish briefs include both implemented and proposed work. D and W work sometimes share an acceptance run. Do not estimate that effort twice. [Roadmap](ROADMAP.md) sets the priority between sections. Complete prerequisites within each phase first. A site trial is evidence for that site only.

Use dated checks to distinguish sampled milestones from full acceptance. Work top to bottom within each priority, taking the first job whose dependencies are met. A failed safeguard moves ahead of new work. Priorities are recommended here. [Original scope](checks/stages.md) remains attached to every S job. [QA](docs/QA.md) defines evidence. Close with a dated commit, observed result and outstanding limitations.

## P0 · Protect existing play

| ID | Work and primary files | Needs | Acceptance |
| --- | --- | --- | --- |
| Q01 | Fresh keeper through Las Eras · keeper, register, missal | Fresh private copy | Walk both directions without teleporting, deliver once for 9, mark once for 2 axle, revisit and rejoin. Record each transition. |
| Q02 | Resume and payment matrix · register, keeper | Q01 | Interrupt before and after signing, loading, delivery and marking. Rejoin with identical person and correct phase. No duplicate money, lost freight or free stock. |
| Q03 | Legacy graves · circuit, register, land/ground | Q02 | Exercise old and new layouts, first four, legacy seam, 65,535 and full. Reject impossible data while retaining each valid marker. |
| Q04 | Convoy boundaries · register, roadLeaves | Q02 | Run 1, 2 and 4 loads plus last available plots. Keep signed quote, bind each extra, one bonus, one marker per person. Wrap the receipt ring. |
| Q05 | Wills and field lock · keeper, register | Q02 | Interrupt each will and each writ. No second contract, menu brake, double linen or premature taper. Successfully recover hard landings. |
| Q06 | Capture baseline · follow, weather, world | Q01 | Record moving frame times, resolution and memory at gate, cottage, ford, grove and busiest desk before changing rendering. |

## P1 · First session and safe interaction

| ID | Work | Needs | Acceptance |
| --- | --- | --- | --- |
| Q07 | Uncoached opening · arrival, missal | Q01 | Record time and wrong turns until a new player finds south, speaks, signs, delivers and explains why the grave still matters. Fix demonstrated confusion. |
| S02 | [Built and sampled](docs/S02.md) · Light and cottage flicker · weather, hutdoor, fireside | Q06 | Reproduce and resolve door flicker. Compare all interiors and shelters, shutters, fire, lamps, floor, wall, shadows and river reflection under matched conditions. |
| S08 | Constraints · walk, tread, register | Q04 | Hinges, cart, pot, ropes and slope recover under reversal without entrapment or lost load. |
| S09 | Action alignment · keeper, homestead | S08 | Approach doors, bench, herbs, tools, loads and graves from either side and off axis. Cancel and restart without snapping or ghost work. |
| S11 | Service points · life, stations, register | S09 | All 24 clerks reachable in storms. Test occupied stations, release and fallback at benches and shelters. |
| Q08 | Complete chapel watch · keeper, relics | Q05 | Observe drain, linen revisit, authorized reuse, chest, exceptional assistance, controlled lowering and four tapers. Continue to a road afterwards. |
| Q09 | Controls and legibility · codex, missal, pad, belt | Q07 | Keyboard, physical controller and touch complete key actions. Test enlarged text, all pages, one-handed reach, reduced flash, muted cues and held input across menu close. |
| Q10 | Reconcile guides · design, circuit, historyNotes | Q01 | Resolve 1,824 vs 1,827 metres, six pages vs scrolling lists and old prices against current UI. Preserve the historical journal. |

## P1 · Complete working life

| ID | Work | Needs | Acceptance |
| --- | --- | --- | --- |
| Q11 | All roads · circuit, stations, register | S11, Q04 | Fill [coverage](docs/COVERAGE.md) with uninterrupted out-and-back evidence for each desk. Include gates, forks, clerk, preparation, delivery and marker. |
| Q12 | Trade and progression · roadLeaves, register | Q04 | Test thresholds on both sides, all 12 vendors, stale quotes, fitting twice, no overspend, service at 35,999/36,000 seconds and three-run cart. |
| Q13 | Care and crafting · keeper, distil, simples | Q05 | Check all eight herbs, substitutions, four recipes, spoilage, storage full, timer refresh, interrupted washing, wet drying and two rolls. No free sheets from rest. |
| Q14 | Fire and forestry · timber, forest, homestead | Q06 | All eight fuels, pile reorder, six carried, ten on the rack, five in the fire, partial cuts, stump and 512-slot pressure. Verify 12 local oaks independently and recovery after leaving. |
| Q15 | Exposure and repairs · cells, hydro, footingWeather | Q06 | Match dry, wet, frozen, snow and thaw. Compare ford vs deep crossing, repaired vs muddy ruts, shelter, clothing, sprint and recovery. |
| Q16 | Long-term balance · register, roadLeaves | Q11, Q12 | Compare real minutes, coins, stock, field walk and duty by band and load. Report time to each vehicle and propose changes separately. |

## P2 · Adaptation and performance

| ID | Work | Needs | Acceptance |
| --- | --- | --- | --- |
| S01 | Ground and weather · **built, sampled** | Existing evidence | Keep [contact](checks/contact.md) and [court](checks/court.md) replays passing after changes. Full journeys remain Q11. |
| S03 | Effects · powder, spatter, sparks | Q15 | Compare animal shedding and refill, impacts, wheels, water, fire and gusts. No dry splash, double burst or distant lingering source. |
| S04 | Contact audio · tread, underlay, wade | S03 | Match visible event, weight, surface, rate and distance. Stress concurrent sounds for duplicates and cutoffs. |
| S05 | Tree detail · canopy, woodland | Q14 | Branches simplify independently with stable shadows. Walk through transitions, then cut and regrow a working oak. |
| S06 | Low foliage · wilds, riparian | S05, Q13 | View hedge, grass, reeds and herbs low and far. Boot, wheel and bier displacement recovers. Harvest remains available at low detail. |
| S07 | Surface detail · ground, weather | Q15 | Cross boundaries through snow, wear, bark, mud and spoil. Compare close reuse and bounded memory. |
| S10 | Routines · life, visitor, fauna | S11 | Interrupt clerks, workers and animals repeatedly, leave and return. No stuck tasks or duplicate encounters. |
| S12 | Habitat rules · roots, wilds, cantons | S06 | Sample each region by soil, slope, farming and moisture. No blocked graves, landmarks, fords or lanes. |
| S13 | Streaming · wilds, life, stations | S12, Q03 | Return to each settlement. Verify release, contracts, harvest, graves and memory. No doubled spawns. |
| S14 | Distant groups · quarter, stations | S13 | Approach from ridge to entry. Preserve group silhouette, smoke, walls and collision through detail transitions. |
| S15 | Lasting changes · ground, register | S07, S13 | Define temporary vs durable marks. Test snowfall, thaw, revisit, rejoin and cleanup bounds. |
| S16 | Acoustic spaces · hutdoor, soundscape | S02, S04 | Compare one source outside, behind stone and inside with independently changed door and shutter states. |
| S17 | Animal senses · visitor, fauna | S10 | Compare sight, cover, wind, quiet boots and cart. Verify dry escape, return and snow recovery. |
| S18 | Continuous contact · stride, bearer | S09 | Hands track moving handles and load changes. Feet hold on uneven ground and slopes. Compare both sides. |
| S19 | Stability · rendering and simulation | Q06, S13–18 | Repeat baseline on desktop and physical phone. Record resolution, slow frames, heat, memory, reflections, shimmer and return cost. Resolve material regressions. |

## P3 · Editorial and release review

| ID | Work | Needs | Acceptance |
| --- | --- | --- | --- |
| Q17 | Evidence and names | Q08, Q11 | Cross-check each will and all clerk requests against Book, research and HUD. Label invention, avoid false identity links and record unresolved sources. |
| Q18 | Asset provenance and package | Source atlas | Check hosted paths, layered materials and dynamic audio. Record usage rights and missing assets. Investigate look.js and instinct.js before removing either. |
| Q19 | Release rehearsal | P0–P2, Q17–18 | Restore a known build on a disposable copy, test an old save and clean start, attach device evidence and known issues. Leave publication to the creator. |

[Optional proposals N01–N06](docs/IDEAS.md) are outside the acceptance path. If selected, add a priority and dependencies here. Keep the original ID.
