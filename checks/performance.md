# Q06 · 18 Dec 2026 · build 9e02902a1343

Fresh solo keeper, empty hands, open gate. Staged after arrival; no obvious precipitation. GPU desktop RTX PRO 4500 Blackwell Server Edition. Canvas reported 1921×1081, display capture 1920×1080, detail 2; not a read of internal shading resolution. [65s capture](/cdn/value.8e154cc354c49aaee3f63f41f23af5ba19a1dba49fe210b92dc73bd3332534e7.mp4).

Start 9s in; at each X/Z settle 3s then pan 5s. Tilt −.14, yaw 3.14 (grove 2.34) + .84 sine with 5s period. Frame callback deltas all sites median 16.675 ms, p95 and worst 16.680 ms; 299 intervals per pan except city 298. This measures capped pacing, not GPU work. Separately, video presentation timestamps over nominal windows, ms, and approximate whole GPU memory near midpoint sampled once per second, including recording and desktop:

|site|X/Z|seconds|median|p95|max|MiB|
|--|--|--|--|--|--|--|
|South gate|0/7.4|12–17|17|17|17|1342|
|Cottage|-5/14.5|20–25|17|17|34|1363|
|Ford approach|0/251|28–33|17|17|17|1366|
|Oak edge|-4.58/92.8|36–41|17|17|17|1297|
|Torrealba|-1290/929|44–49|17|17|17|1309|
|Gate return|0/7.4|52–57|17|17|17|1360|

Single longer video interval in cottage window; no matching callback gap. Cannot attribute to game. Whole GPU peaked at 1375 MiB; single return not a leak test. No script heap reading. Separately, live desktop at cottage: 1920×1009, 16 ms mean, 11.7 ms GPU, 695.2 MB counted (not total). Not comparable to the recorder or earlier 720p browser test. No rendering edit, continuous travel, cold repeat, heat, physical phone or uncapped performance claim.
