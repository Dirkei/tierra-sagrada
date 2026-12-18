# First district baseline · 18 December 2026 UTC

Spawn 800fa36, private cd054c3. Isolated tests only. Run from the Spawn checkout with PowerShell, for example `Get-Content ../source/tools/las-eras.play.js -Raw | spawn play --seconds 260`. Never run staged plays in dev.

## Q01 · route passed, rejoin open

22/22 in 151.8 game seconds. Automated key holds and controlled eye direction, no position writes. An earlier attempt walked backward after the gate changed the view. A second stopped before cutting. The final test resets yaw before each leg and uses longer work holds at the grave. It verifies the ledger on returning, not the appearance of the marker. [Script](../tools/las-eras.play.js)

| Check | X | Z | Phase | Freight | Received | Coins | Graves | Axle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fresh | 0 | 3.65 | 0 | 0 | 0 | 0 | 0 | 0 |
| KeyS8 | 0 | 8.28 | 0 | 0 | 0 | 0 | 0 | 0 |
| gate | 0 | 8.29 | 0 | 0 | 0 | 0 | 0 | 0 |
| KeyS108.55 | 0 | 108.95 | 0 | 0 | 0 | 0 | 0 | 0 |
| speak | 0 | 108.96 | 0 | 0 | 0 | 0 | 0 | 0 |
| sign | 0 | 108.96 | 1 | 0 | 0 | 0 | 0 | 0 |
| braid | 0 | 108.96 | 1 | 0 | 0 | 0 | 0 | 0 |
| bind | 0 | 108.96 | 2 | 0 | 0 | 0 | 0 | 0 |
| hoist | 0 | 108.96 | 3 | 1 | 0 | 0 | 0 | 0 |
| KeyW6.45 | 0 | 6.5 | 3 | 1 | 0 | 0 | 0 | 0 |
| deliver | 0 | 6.5 | 4 | 0 | 1 | 9 | 0 | 0 |
| no second pay | 0 | 6.5 | 4 | 0 | 1 | 9 | 0 | 0 |
| KeyW-0.12 | 0 | -0.48 | 4 | 0 | 1 | 9 | 0 | 0 |
| KeyD14 | 14.27 | -0.31 | 4 | 0 | 1 | 9 | 0 | 0 |
| cut | 14.28 | -0.31 | 5 | 0 | 1 | 9 | 0 | 0 |
| inter | 14.28 | -0.31 | 6 | 0 | 1 | 9 | 0 | 0 |
| cover | 14.28 | -0.31 | 7 | 0 | 1 | 9 | 0 | 0 |
| mark | 14.28 | -0.31 | 0 | 0 | 0 | 9 | 1 | 2 |
| record | 14.28 | -0.31 | 0 | 0 | 0 | 9 | 1 | 2 |
| KeyA7 | 6.68 | -0.31 | 0 | 0 | 0 | 9 | 1 | 2 |
| KeyD14 | 14.26 | -0.31 | 0 | 0 | 0 | 9 | 1 | 2 |
| return | 14.26 | -0.31 | 0 | 0 | 0 | 9 | 1 | 2 |

## Q02–05 · staged coverage, partial

[Recovery](../tools/recovery.play.js) passed 16/16 in 68.2 seconds. Interrupted signing, hoist, delivery and marking, restored deliberately cleared sealed quantities, repeated interaction and protected the first record while clamping impossible values. Verified the legacy boundary at 162 with two pending burials and the final slot clamp. Still need actual legacy and new plot visits and a final full burial.

[Convoy](../tools/convoy.play.js) passed 19/19 in 83.9 seconds. Staged handcart, wagon and carriage, bound extra riders, signed rate 11 with bonus 7, total 98, receipt rollover, signing blocked on each of four day indices at stage 1, hard landing and rope recovery. Run each staged script with --seconds 120. Remaining work includes every rider through marking, real acceptance and rejoin for every phase, menu release and full will paths.

The isolated runner kept the same player object and a local sentinel through room.rejoin(). A Chrome reload of private preview reset Z from 8.53 to 3.65 and restarted the clock. Neither establishes persistent rejoin. Use a disposable persistent player in an authorized test room before closing those rows.

## Q06 · initial desktop sample only

Temporary preview copy, headless Chrome at 1280×720. Five seconds of camera panning per staged site. Browser animation callbacks and approximate JS heap, not GPU render times or total memory. No physical phone or continuous walking benchmark. Repeat with matched conditions before inferring performance changes.

| Site | Samples | Median ms | p95 ms | Worst ms | JS MiB |
| --- | --- | --- | --- | --- | --- |
| Gate | 699 | 6.9 | 7.1 | 34.7 | 24 |
| Cottage | 715 | 6.9 | 7 | 13.9 | 24 |
| Ford | 717 | 6.9 | 7.1 | 27.9 | 25 |
| Grove | 720 | 6.9 | 7.1 | 7.2 | 24 |
| Torrealba | 720 | 6.9 | 7 | 7.1 | 24 |
| Las Eras | 719 | 7 | 7.1 | 7.3 | 9 |
| Mill | 720 | 6.9 | 7.1 | 7.2 | 9 |
| Fold | 720 | 6.9 | 7.1 | 7.7 | 9 |
