# Full journey ledger

The Q11 table below records 24 automated round trips with an equipped keeper. The earlier ledger preserves the separate Las Eras shoulder run and original gaps. Rejoins still need route-specific evidence.

## Earlier baseline

Start from a fresh isolated copy or identify the saved starting state. “Open” means a complete evidence packet is missing here. Historical partial results are in [QA](QA.md). Add a dated evidence link for each run. Record goods and the gate receipt separately. Preserve ID when reordering.

| ID | Desk | Clerk | Full return | Weather and load | Payment and marker | Rejoin | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Las Eras | Mencía | Automated walk | Shoulder | 9 coins, 1 grave, 2 axle | Open | [Q01](BASELINE.md) |
| 4 | Eras · mill | Gil | Open | — | — | — | — |
| 5 | Eras · fold | Elena | Open | — | — | — | — |
| 1 | Carboneros | Lope | Open | — | — | — | — |
| 6 | Coal · kiln | Ruy | Open | — | — | — | — |
| 11 | Valhondo | Diego | Open | — | — | — | — |
| 12 | Vega · ford | Elvira | Open | — | — | — | — |
| 13 | Vega · inn | Pedro | Open | — | — | — | — |
| 7 | Olmos · quay | Marina | Open | — | — | — | — |
| 2 | Valdeolmos | Inés | Open | — | — | — | — |
| 8 | Olmos · hall | Aldonza | Open | — | — | — | — |
| 3 | Torrealba | Sancho | Open | — | — | — | — |
| 9 | Court · tower | Alonso | Open | — | — | — | — |
| 10 | Court · abbey | Beatriz | Open | — | — | — | — |
| 14 | San Blas | Catalina | Open | — | — | — | — |
| 15 | Blas · hospice | Martín | Open | — | — | — | — |
| 16 | Pinar camp | Sol | Open | — | — | — | — |
| 19 | Río Seco | Elías | Open | — | — | — | — |
| 23 | Robledo | Gonzalo | Open | — | — | — | — |
| 17 | Peñalba | Antón | Open | — | — | — | — |
| 20 | Alcázar | Leonor | Open | — | — | — | — |
| 18 | Santa Luz | Juana | Open | — | — | — | — |
| 22 | Atalaya | Teresa | Open | — | — | — | — |
| 21 | Las Nieves | Álvaro | Open | — | — | — | — |

## Q11 · full journeys · Tierra Sagrada · 18 December 2026

Supplement to the public journey ledger. Keep the older Las Eras shoulder entry and rejoin evidence separate. All times below are rounded seconds from the start of one uninterrupted automated desktop play, not estimates for a new player. A dash is a step the clerk does not require.

**Evidence and replay**: [isolated driver](../checks/journey.js) on the gameplay of 12e0f48b62b2 (489 updated architecture only). Run `journey(id, hand, clock, check, look)` once per isolated copy. Start before input inside the parish at (0,3.65), gate shut, road assigned, 75 graves, carriage and equipment, no timed bonuses, fresh edge and no initial illness. This is a prepared save, not proof of unlocking or buying gear. One passenger per run. No changing location, weather, speed, load or progress after launch. Camera directed along the road bends, W and sprint on the open road, slow approach, sideways steering if stuck, E holds with separate releases and timed preparation. These are reachability checks with known directions, not tests of how easily players find the road unaided.

Each successful line: latch opened, south gate and stone gap crossed, lane followed via z37 (IDs 16–23 also take the east/west fork to x ±55), speak, sign and check rate and bonus, extra rite where needed, timed preparation, load one, retrace the lane and cross the gate, deliver to Mateo. Check gate receipt for this route and fare, no early stock, one received. Return through gate and gap to old field plot 76. Cut, inter with release, cover, mark. Assert matching nonzero record and nearby memorial, two new slips total, coins unchanged since gate, two goods added, zero pending. Weather labels sampled on the move. No rejoin in these runs; rejoin remains open per route. No physical phone timing.

| ID | Clerk · desk | Gate / speak / sign / rite / prepare / load / deliver | Cut / inter / cover / mark | Weather | Coins at gate | Goods at marker | Record | Steering corrections |
|---:|---|---|---|---|---:|---|---:|---:|
|0|Mencía · Las Eras|4/21/22/–/25/27/39|56/58/62/64|Snow clouds, snowfall|9|2 axle|2|0|
|19|Elías · Río Seco|4/83/84/85/89/91/144|161/164/167/169|Snow clouds, snowfall|37|2 iron|3|0|
|5|Elena · fold|4/29/30/–/33/35/54|71/74/77/79|Snow clouds, snowfall|13|2 axle|2|0|
|4|Gil · mill|4/25/26/–/29/31/46|63/66/69/71|Snow clouds, snowfall|10|2 axle|2|0|
|1|Lope · Carboneros|4/81/82/83/87/89/154|176/178/182/184|Snow clouds, snowfall|31|2 iron|3|4|
|7|Marina · quay|4/154/155/156/161/163/276|296/299/303/304|Snow clouds, snowfall|64|2 silk|4|4|
|12|Elvira · ford|4/114/115/116/121/122/205|225/228/231/233|Snow clouds, snowfall|50|2 silk|4|0|
|6|Ruy · kiln|4/107/108/109/113/115/205|232/234/238/240|Snow clouds, snowfall|40|2 iron|3|0|
|13|Pedro · inn|4/129/130/131/136/138/222|239/242/245/247|Snow clouds, snowfall|58|2 silk|4|0|
|2|Inés · Valdeolmos|4/172/173/174/179/181/329|352/355/359/360|Snow clouds, snowfall|76|2 silk|4|0|
|16|Sol · Pinar camp|4/115/116/–/118/120/224|254/257/261/263|Snowfall|40|2 axle|2|4|
|9|Alonso · tower|4/383/384/385/391/393/655|685/688/692/694|Snowfall, snow clouds|129|2 gold|5|0|
|14|Catalina · San Blas|4/244/245/247/253/254/428|452/455/460/461|Snowfall, snow clouds, clear|108|2 gold|5|0|
|15|Martín · hospice|4/269/270/271/277/279/470|494/497/502/503|Snowfall, snow clouds, clear|115|2 gold|5|0|
|8|Aldonza · hall|4/281/282/283/288/290/535|565/567/572/574|Snowfall|86|2 silk|4|5|
|17|Antón · Peñalba|4/234/235/236/241/243/407|437/439/444/446|Snowfall, snow clouds, clear|79|2 silk|4|0|
|3|Sancho · Torrealba|4/338/339/340/346/348/603|633/636/641/642|Snowfall, snow clouds|114|2 gold|5|0|
|23|Gonzalo · Robledo|4/159/160/162/165/167/306|337/340/344/346|Snowfall|61|2 iron|3|4|
|10|Beatriz · abbey|4/388/389/391/396/398/775|809/811/816/818|Snowfall, snow clouds|125|2 gold|5|0|
|20|Leonor · Alcázar|4/183/184/185/190/192/315|339/342/346/348|Snowfall, snow clouds, clear|78|2 silk|4|0|
|21|Álvaro · Las Nieves|4/297/298/300/306/307/517|544/547/551/553|Snowfall, snow clouds, clear|128|2 gold|5|0|
|22|Teresa · Atalaya|4/422/423/424/430/432/794|827/830/835/836|Snowfall, snow clouds|113|2 gold|5|0|
|18|Juana · Santa Luz|4/408/409/410/416/418/739|772/775/780/781|Snowfall, snow clouds, frost|104|2 gold|5|5|
|11|Diego · Valhondo|5/133/134/135/140/142/248|281/284/288/290|Snowfall|42|2 silk|4|0|

**Retest** · ID 11 failed outbound twice (76 and 97 s) at z293. A restricted feeder-brook calculation cut off the terrain blend. The rise from (−53.5,293) to (−53.8,294) was about 2.47 m. After extending the terrain calculation for both feeder brooks it was 0.216 m. Resampled road centerlines every 25 cm within each leg: largest absolute height difference rounded to 0.23 m. ID 11 above is a new uninterrupted run from the parish after that change, not a mid-route restart. The other 23 entries are the initial runs, before this repair. Original driver at save 490, final driver adds a pause before steering around obstacles.

Second feeder brook regression: ID 7 rerun after the repair, full carriage trip, snowfall, 5/196/197/198/203/205/377 and 408/411/416/417 s. Paid 64 coins, 2 silk, record 4, marker present, zero steering corrections. Not an extra route. All 24 distinct IDs accounted for.
