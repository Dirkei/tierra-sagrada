# Q16 · Road career, 18 December 2026

Balance review, not a tuning patch. Baseline Spawn 36ce23fd2860. Q11 and Q12 are the dependencies. No changes to travel, fares, duty, goods, plots or purchases. Times are elapsed **play** seconds (the game clock at normal speed), not the wall time taken to run the tests, and not in-world hours skipped in bed.

## Baseline: all roads

One fully equipped carriage with one passenger per road, plot 76. The 24 first successful full runs from [Q11](../docs/COVERAGE.md), not the extra repeat of road 7. All 24 payments still agree with the current fare rule. Rates below divide total receipts by total elapsed minutes through the last marker. No return from the grave or subsequent errands. Different snow and weather on each road; do not infer a pure distance effect.

|Length|Roads|Mean minutes|Mean coins|Coins/min|Stock/min|
|---|---:|---:|---:|---:|---:|
|Short|3|1.19|10.67|8.97|1.68|
|Medium|8|4.11|44.88|10.92|0.49|
|Long|5|6.77|76.60|11.31|0.30|
|Extra long|8|11.02|117.00|10.62|0.18|

Stock counts quantities, **not** equal values. Shorts give axle stock, longs silk, extra longs gold; medium includes axle, iron and silk. The market sells these for 4, 17, 62 and 180 each. These are replacement prices, not cashable income. The fastest grave count and the best supply for the next purchase are different objectives.

## How to read a trip

Gate payment = passenger rate × passengers + one distance bonus. The parish adds two stock for each marker, not for each delivery. Duty is not wall time. Outward progress banks at signing (up to 900 s), then new forward progress and finished signed steps count, capped at 36,000 s. Duplicate distance, idle time, the trip back from the last grave and simply waiting at market are not additional duty. The Book's active hourly rate divides by walking and work time for qualified trips, not elapsed seconds; the dry travel estimate excludes stops and tasks. These are three different clocks.

For the default old field of 152 plots the Book estimates gate to grave at 23 m for #1, 56 m at #30, 73 m at #76, 103 m at #152, **249 m at #153**, 297 m at #300 and 3,020 m at #65,536. Older saves may begin the terraces later. The first terrace adds about 146 m each way, around 63 s round trip on foot at 4.6 m/s. A group in the same row shares most of this walk. Neither the passenger rate nor the trip bonus includes distance from the gate to the grave.

## Time to own each vehicle

**Handcart observed; later vehicles projected, not timed careers.** One possible route without optional equipment, consumables, stock purchases or skipped trips. Uses current costs including the fitting, not an extra charge on top.

| Vehicle | Cumulative graves | Elapsed, normal travel | Elapsed, 20% slower travel | Limiting condition in this plan |
|---|---:|---:|---:|---|
|Handcart|3|9m 23s observed|same starting result|27 coins, 6 axle, all spent|
|Wagon|30|1h 29m|1h 45m|510 coins, 30 axle, 18 iron; 1 coin and 6 iron left|
|Carriage|300|20h 09m|24h 36m|300 markers plus parts and payment, not just the 10h duty minimum|

1. [Q12 handcart run](trade.md): three complete Las Eras shoulder jobs, return to Nuño, both purchases at 562.8 s total, 465.34 s duty at third marker. Not a time guarantee for a beginner.
2. Handcart: 14 Las Eras, one fold, 12 Carboneros. 27 single trips bring 511 coins (126 + 13 + 372), 30 axle and 24 iron. Buy from Tomás at Valdeolmos. No margin to buy the sling first without earning more.
3. Wagon: 30 Las Eras, 30 Río Seco, 50 quay, 25 San Blas trips, **two** aboard each. All ranks available by first use. 135 trips add 10,625 coins (540 + 1,710 + 4,500 + 3,875) and 120 axle, 120 iron, 200 silk, 100 gold. Pay 9,200 and spend 90/60/50/30 at Luis in San Blas. Balance 1,426 coins and 30/66/150/70 stock. Intentional surplus, not an optimized path. Repeating only Las Eras after the wagon would earn just 2,430 coins from those same 270 markers and none of the three higher materials, so even the grave threshold alone proves little.

**Calculation.** For each stage beyond the handcart, start at the prior stall. Sum road lengths minus 6.46 m from Mateo, in each direction. Outbound at 4.6 m/s without sprint, hauling at ×0.86 or ×0.79. Include gate-to-field and return to gate via z37 and the plot column (east arch for #4), plus the walk back from the prior vendor and out to the next. Assume an orderly return via the gate even if a shortcut is possible. Credit signed steps at base duration: 2 + rank seconds for preparation, 1.6 more above common, 2 each first load and handover, 3.5 per extra, 13 per burial. My allowances: 12 s per trip for unsigned interactions, alignment and releases, 10 s per bench service between trips (14 dry graves per edge) and 10 s per purchase visit. These are estimates, not changed rules.

|Stage|Road one way summed, m|Field each way summed, m|Prior + next market, m|Signed work, s|Bench visits|
|---|---:|---:|---:|---:|---:|
|Handcart → wagon|6,295.58|1,498.14|110 + 1,052|544.2|1|
|Wagon → carriage|98,182.90|25,982.26|1,052 + 1,519|5,165.5|19|

The slower column substitutes 3.68 m/s after the first cart and leaves work times alone. It is a sensitivity test, not a worst case. Crediting only new outward and loaded distance, field approach and signed work gives roughly 1.2 h cumulative duty by wagon at normal pace; the projected career exceeds the 10 h cap well before carriage purchase. Even the wagon's road legs alone would take about 13.4 h of progress at that pace. Actual credit depends on the path and turns. No sleep, illness, detours, side jobs, extended play breaks, speed upgrades or multi-day device performance modeled.

## Matched loads · isolated desktop plays

Using [journey](journey.js), supply final argument `{load,cart,gear,start}` with 1 or 4 in equipped carriage (3,7), or 2 in unequipped wagon (2,0). Start 75 completed graves unless noted. Weather replay begins at 17,800 each time and advances normally. Equipment, positions, health, counters and previous burials staged at launch. Actual movement, releases, loading, gate receipt, burial and stock through last marker; no travel skips. Elapsed includes driver alignment; duty is the measured change. Walk is the Book estimate for the group, not an odometer. Compare **one vs four** to isolate carriage load; the two-rider wagon also changes equipment and speed.

|Band · desk|Load|Elapsed min|Duty min|Gate coins|Stock|Gate → field m|Coins/min|
|---|---|---:|---:|---:|---|---:|---:|
|Short · Las Eras|1|1.04|0.92|9|2 axle|73|8.62|
|Short · Las Eras|2 wagon|1.72|1.55|18|4 axle|75|10.45|
|Short · Las Eras|4|1.85|1.64|36|8 axle|79|19.47|
|Medium · Río Seco|1|2.70|2.53|37|2 iron|73|13.68|
|Medium · Río Seco|2 wagon|4.39|4.15|57|4 iron|75|12.98|
|Medium · Río Seco|4|3.50|3.24|97|8 iron|79|27.75|
|Long · Olmos quay|1|4.49|4.30|64|2 silk|73|14.24|
|Long · Olmos quay|2 wagon|7.19|6.92|90|4 silk|75|12.52|
|Long · Olmos quay|4|5.29|5.01|142|8 silk|79|26.84|
|Extra long · San Blas|1|7.28|7.14|108|2 gold|73|14.84|
|Extra long · San Blas|2 wagon|11.58|11.39|155|4 gold|75|13.39|
|Extra long · San Blas|4|8.08|7.85|249|8 gold|79|30.83|

All 12 above passed. No driver detours. Some longer runs reached a storm warning and both San Blas wagon runs met rain. The carriage took only 47–49 extra seconds for three more passengers in these same-row comparisons, lifting income per minute by about 1.9–2.3×. Not achievable until after buying it.

Six other complete runs, same start weather:

|Desk|First plot|Vehicle / load|Elapsed s|Duty s|Field m|Coins|Stock|
|---|---:|---|---:|---:|---:|---:|---|
|Las Eras|25|handcart 1|76.77|68.52|53|9|2 axle|
|Fold|18|handcart 1|102.97|94.52|50|13|2 axle|
|Carboneros|21|handcart 1|209.40|185.81|52|31|2 iron|
|Las Eras|153|wagon 2|135.13|124.73|251|18|4 axle|
|Quay|189|wagon 2|466.47|449.70|272|90|4 silk|
|San Blas|299|wagon 2|736.63|724.87|297|155|4 gold|

Carboneros required four steering corrections. All three terrace trials reached Mateo within 0.01 s of the corresponding plot 76 wagon runs. They added 31.8, 35.0 and 41.8 seconds through the last marker respectively at identical pay. That excludes coming back. Not a continuous 300-burial playthrough.

## Recommendation only

Keep the current tariffs and assembly gates for now. Before raising pay, test a voluntary return from distant fields to Mateo **after the final marker only**, never with passengers or pending work, and without approach or duty credit. Compare time to the next signature and how often players choose another short job beyond plot 152. Highlight the jump in the existing gate-to-field estimate. No change applied.
