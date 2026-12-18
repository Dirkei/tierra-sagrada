# Building a continuous parish

Production proposal for an original Castilian landscape. [Research and observations](RESEARCH.md) explain the choices. [Location jobs](PLACES.md) specify the local scenes.

## 1. Start a kilometre away

Draw the high ground first. Mark where water collects, where it crosses, where a cart can safely climb and where a load would transfer to hands. Now draw field boundaries, grazing ground, managed wood and strips too wet or steep to work. Place stores on the dry side of a transfer point and leave room for a turn. Only then place the prominent building.

Keep each existing desk as an anchor for the first pass. The [network](network.svg) reveals the parish’s long radiating roads. The player needs evidence of life **between** their endpoints. Identify real crossings, neighboring lanes and shared views using route segments rather than proximity alone. A near miss in plan can be an impassable difference in height. Propose links only after sampling slope, banks, reserved graves and carriage clearance. A visible farm path may end in a field. An advertised through-road must work in both directions.

For each approach draw five sections on the same map.

| Scale | Build | Decision the player can make |
| --- | --- | --- |
| Skyline | One strong silhouette and a competing landform. Limit roof clutter behind it. | Which direction leads toward shelter? |
| Working land | Crop edges follow drainage and turns. Leave rough headlands, ditches, pollards, gaps and one maintenance path. | Who uses this land and how would I cross it? |
| Settlement edge | Widen a track into a yard, bridge a gutter, change verge treatment and expose the first work sound. | Where would a loaded vehicle stop? |
| Public heart | Separate approach, waiting, transfer, work and exit. Protect the clerk sightline. | Who can help me and what are they doing? |
| Hand scale | Tool at reach, material in progress, residue below it, a place for the finished piece. | What happened just before I arrived? |

Walk out in reverse. A return is a different composition. The tallest landmark behind the player on the outward journey can be the only guide home in poor weather. Test fog, low detail, bright snow and a loaded eye line.

## 2. Build a useful place before decorating it

### First blockout · Las Eras

Existing coordinates in metres from the source. Arrows are proposed movement and sightlines, not a surveyed path. North is up.

```text
                      parish  (0, 0)
                           |
                    south gate (0, 9)
                           |
                    stone gap / fork
                           |
               view of the dry store
                           |
     mill             open approach            fold
  (-52, 132)  <····  Las Eras (0, 110) ····> (35, 173)
                     /              \
           raised grain bay       clerk + pull-in
                   |                    |
             bundling bench ———— threshing edge
```

Mark clear player space with the largest rig, including a reversal and working radius. Walk a worker from grain to bench, from bench to dry bay and back while the player is carrying. Only after that works, fit the building around the dry store. Give the back a loading hatch and run a worn path to it. Put two unused sacks above floor damp. Hang one torn sack by the repair stool. Leave the front counter clear for the writ.

**Ordinary work.** A carrier empties a basket. A second person ties straw. A third lifts a finished bundle. Mencía reaches for one loose braid when the player accepts. These roles can collapse into one worker at low detail.

**Rain.** The carrier changes destination at the next safe stop. A cover is pulled across loose material. The sound of beating grain stops. Dry scraping continues inside. The clerk remains reachable. A player arriving midway sees the correct arrangement without watching a setup sequence.

**A loaded return.** A worker steps back, a nearby conversation quiets, the route stays clear. At the parish, a bearer makes room. Fray Mateo receives the person once. A half-used taper and a recently brushed patch of stone are enough afterwards.

**A later visit.** A bounded recent receipt can support a restrained acknowledgment. If the evidence is absent, use a neutral greeting. The game never guesses which family knew whom. Household changes survive only if explicitly backed by saved state.

## 3. Make time legible

Choose a past event before painting a mark. For each important structure specify original purpose, alteration, current pressure and current caretaker. One conspicuous repair can do more than a blanket of damage.

| Cause | Geometry | Material | Ongoing evidence | Avoid |
| --- | --- | --- | --- | --- |
| Runoff | Short eave, missing gutter section, drip channel | Narrow stain widening toward the base, dry shadow under intact eave | Wet patch begins below the break and fades after rain | Identical dark bands on all walls |
| Repeated carts | Rounded outside corner, replaceable wheel guard | Pale rubbed stone at hub height | Curved scuffs follow an achievable turn | Tracks through steps or standing posts |
| Hands and feet | Smoothed edge, hollow step, local stone insert | More reflective latch and clean strip at grip | Hand animation touches the polished spot | Uniform grime on frequently handled surfaces |
| Smoke | Offset vent, pieced roof | Soot concentrated above source, pale newer repair | Plume bends in local wind only when lit | Smoke from a cold or roofless building |
| Damp and neglect | Missing cap, exposed core, brace, fallen stones | Vegetation in sheltered joints and broken render | A narrow swept lane to the remaining service point | Fresh debris in the only maintained path |
| Wealth and care | Dressed stone portal added to plain enclosure | New mortar around the insertion, old wall elsewhere | Trimmed wick and orderly swept entrance | Every poor household filthy, every wealthy one pristine |
| Burial | Raised crown settles, marker remains fixed | Dark fill and local compressed footpath | Optional cloth, taper or seasonal return | Moving older plots to improve scenery |

Use an economical kit. Give corners, gaps, braces and major patches physical depth where the silhouette changes. Use shared surface parameters and localized masks for broad differences. Reserve small geometry for reachable details. Combine far roof masses and carry the main repair in the silhouette. Any new shader or decal technique needs a Spawn prototype and timing before wider use.

## 4. Give people somewhere to be

Reuse the existing court and errand loop. Start with four work periods keyed to a local bell cycle under the eclipse. Do not introduce a mandatory calendar or shop closures. For each role define a preferred work object, a fallback, carrying pose, weather response, refusal condition and one trace of completion.

| Role | Source → use → result | Interruption and recovery |
| --- | --- | --- |
| Grain carrier | Open basket → scale → weighted sack on raised board | Put under cover when wet. On timeout return the reservation. |
| Clerk | Cloth shelf → service table → folded parcel | Player service preempts idle handling. Return to the prior pose after departure. |
| Parish bearer | Resting bench → gate → bier side | Clear the gate for freight. Never advance a ledger phase from an animation. |
| Keeper of the inn | Peg → drying rail → dry tack | Move the task inside on rain. No silent duplication on area reload. |
| Visitor | Lane → grave edge → quiet exit | Skip if no valid plot or safe path. A visitor cannot occupy the work position. |

**Content priority.** Immediate work and movement safety win. Then a signed wish, a local reaction, a nearby conversation and finally incidental activity. If the quiet interval after a marker overlaps a chance encounter, skip the encounter. Do not fire a backlog on exit.

**Scale.** Close actors have hand contacts, gaze and local audio. At middle distance retain a readable pose, destination and carried silhouette. Offsite use only existing time, a deterministic role phase and a bounded record of meaningful changes. Use separate activation and removal distances to avoid flicker. Verify the active actor and effect counts after repeated border crossings. Existing module-local maps are not a durable save contract.

## 5. Chart the world as the keeper knows it

Use actual road legs, place names, waterways, north and the saved route index as a data layer. Compose a fresh parchment sheet with three reading distances. At valley scale show divides, main crossings, sanctuary and signed road. At district scale show work yards, useful paths and hazards. At close scale show a keeper’s notes about a patched step, a shelter or a recent burial. Marginal drawings can reveal an observation after a visit.

Keep a clear text equivalent in Roads. Visited and selected places need different shapes. Hide ornament first when type grows. Keep GPS-like precision in the underlying route guidance. Compare chart and ground from both directions at every fork. Closing a chart must never sign, brake or spend. The engineering diagram is not final map art.

## 6. Decide whether it works

Test three builds over the same route, weather and load. A is current. B adds surfaces and set dressing. C adds work, weather reactions and a return trace to B. Alternate order between observers. Capture one unprompted interpretation before explaining the intent. Ask what the place supplies, where the activity began, what was repaired, what changed and how to get home.

Proposed pilot threshold with five independent observers: at least four identify the trade and homeward landmark without the HUD, three can explain one change and its cause, and nobody loses the ability to complete service. Record exact answers and small sample size. If B is as clear as C, keep only reactions that help. If all fail, revisit layout before adding props. No observer results have been claimed.

Review a muted pass, enlarged text, controller and real phone alongside desktop. Record actual moving costs against Q06, unresolved defects and edge cases with the [evidence protocol](../QA.md). Reject any double payment, lost load, changed grave identity or unreachable desk. If expensive, reduce far gestures and incidental particles before degrading obligations, navigation or readable landmarks.
