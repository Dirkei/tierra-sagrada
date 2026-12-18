# Field guide

## One complete working day

1. Open Roads with **M**. Select Las Eras for a fresh start. A marked road guides you. Speaking and signing commit you. With the chapel ahead, turn around, open the double doors, follow the south lane through the stone gap, then continue to the threshing green at X 0, Z 110.
2. Speak to Mencía. Check the person and price. Sign, release, then follow her preparation prompt. Tie the wheat braid, hoist and return north. If the next interaction stalls, let go and approach again. Each action needs its own start.
3. Deliver to Fray Mateo just inside the gate at X 0, Z 6.46. A new single Las Eras delivery earns nine coins here. The grave remains outstanding.
4. Follow the assigned plot. Approach along the long edge. Cut, inter, cover and mark. On higher ranks release Inter partway through descent to brake. If you land hard, check the ropes. Opening a menu never supplies the brake.
5. Expect one marked grave and two axle stock, with no second coin payment. Repeat from the next offer, or go home to dry, rest and prepare. Three single Las Eras burials yield exactly 27 coins and six axle stock if nothing was spent. Fit the axle and complete the handcart.

## Inputs and decisions

| Context | Default | Why it matters |
| --- | --- | --- |
| Walk and look | Movement keys and mouse, movement and view areas on touch | North is negative Z. The starting view faces the chapel. |
| Work | Hold E, left mouse or Pad X | Release between jobs. Follow the highlighted action and watch the descent. |
| Care | R, secondary mouse or Pad B | Context determines what can be tended. |
| Movement | Left Shift, T to toggle run, Space or Pad A to jump | Monitor breath and load. A deep shortcut can cost more time than a ford. |
| Book and Roads | B and M | Book holds parish, keeper and household guidance. Roads shows desks, accounts and workshop needs. Reading does not stop weather. |
| Pouch | P, flask keys Z/X/C/V | Check remaining effects before refreshing a dose. |
| Recovery | L for guidance, Backspace to back out of menus | Check whether a chapel will or signed road owns the next task. |

Bindings are contextual. See [keeper](../keeper.js), [walk](../walk.js), [Book](../codex.js) and [HUD](../missal.js). Physical controller and phone usability remain test work.

## Two sequences that share a keeper

**Roads** use phase 0 for an unsigned offer, 1 for preparation, 2 for the first load, 3 for freight and return, 4 for cutting, 5 for interment, 6 for cover and 7 for marking. Additional riders require separate ties and loading before departure. The delivery moves freight into the received count. Each marker decrements that count, returning to cut until everyone is buried. A stale price display must never trigger a second payment.

**Chapel** is selected through Gear. Read the will at the chapel desk. Do any special errand, mark out the plot, loosen crust and alternate digging ends. Maintain the edge and clear water when prompted. Reuse and the surgeon belong to particular cases. Receive the bier, guide it slowly, rig it, then control Lower by releasing. Recover from a hard drop with a sling check. Fill in layers, take surplus earth to a rut and tamp as requested. Finish with the cross and taper. Complete the whole active will before signing another writ. Four tapers close the watch. Road burials use a separate counter.

## Economy and long journeys

[The directory](ROADS.md) lists actual rates. Length describes travel. Rank controls access and goods. Pinar camp is a medium journey available at zero graves. The order of rows in the menu differs from stored route IDs.

| Writ | Graves | Stock gained per marker | Listed unit price |
| --- | ---: | --- | ---: |
| Common | 0 | 2 axle stock | 4 |
| Rare | 3 | 2 iron | 17 |
| Super rare | 18 | 2 silk | 62 |
| Legendary | 75 | 2 gold | 180 |

Single receipt = rate × people + trip money. Short routes have zero trip money. For other routes use the larger of the band minimum (5, 18 or 40) and the shortfall to ceil(4 + 0.068 × metres). Signing locks both components. Court tower pays 51 + 78 = 129 for one and 204 + 78 = 282 for four. Trip money rewards the distance once. A second rider adds 51. Approach can bank up to 900 seconds on signing. Count credited travel and completed service toward duty. Idle menus and abandoned holds are poor substitutes for work.

| Transport | Capacity | Graves | Fitting + construction | Required stock |
| --- | ---: | ---: | --- | --- |
| Shoulder | 1 | 0 | Free | None |
| Handcart | 1 | 3 | Oak axle 9 + 18 | 6 axle |
| Wagon | 2 | 30 | Iron hubs 120 + 390 | 30 axle, 18 iron |
| Carriage | 4 | 300 and 10 hours of duty | Horse and harness 2,100 + 7,100 | 90 axle, 60 iron, 50 silk, 30 gold |

A fitted part is already paid for. Recheck the workshop bill after spending at a stall. Sling, boots and gloves are separate purchases at 15, 95 and 310 coins. See [transaction checks](../roadLeaves.js) and [account logic](../register.js).

## Home, exposure and preparation

- **Route choice.** Wet grass, wheel tracks, repairs, slope and immersion change pace. Pale ford stones indicate a crossing. Shore frost is no bridge. Snow loads clothing, thaw wets it and wind worsens chill. Compare the keeper’s condition under cover and outside.
- **Hearth.** Twelve working oaks take four chops. Wait for the fall, trim four limbs and section the trunk. Carry up to six billets. Stack up to ten by hand on the rack and place up to five fresh billets on the fire. Wild trees use [species rules](ROADS.md), 512 cut slots, 150 seconds for unfinished notches and 600 for regrowth. Set the next billet from the pile. Strike steel through four strokes and blow on tinder. Feed live coals directly. Close the door and shutters. Rest near warmth and step back from excessive heat.
- **Linen.** Up to three sheets and four measures of water. Allow space for two rolls. Wash, hang for twelve dry seconds, tear and wind. Bad weather can delay drying. Refill at the blue jar. A completed burial restores one spent sheet up to the cap. Sleeping does not.
- **Botica.** Harvest beds and wild plants. Wait 135 active seconds for cuttings. Choose a recipe, add fuel, light and control heat through pot height and bellows. Steeping progresses in range. Stirring is optional. Excess heat costs a dose. Free storage before collecting. See [brewing](../distil.js) and [plant notes](../simples.js).

| Game recipe | Ingredients | Road use |
| --- | --- | --- |
| Pilgrim wash | Marigold and yarrow | Infection care and faster recovery |
| Vigil syrup | Mallow and thyme | Illness management and reduced sprint cost |
| Bell salve | Marigold and lavender | Burns and loaded travel |
| Road cordial | Rosemary and lavender | Strain, stamina and pace |

Two sage can replace a lavender measure and two fennel a thyme measure. These are fictional item effects. Check the Pouch timer and confirmation before using another. On a difficult trip, dry clothing and a warm rest can be worth more than another shortcut.
