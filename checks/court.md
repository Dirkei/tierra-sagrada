# Parish ground — isolated desktop copy only

At room time 17,681–17,684 s, no rain or snow. All 11 positions and weather readings agreed with the ground contacts. All four repairs changed Earth to Packed path and raised walking pace from about 99.3% to 99.8%. Gate earth and cottage tile were dry at full pace. The exposed step read Stone, moisture 0.0458, pace 99.80%, no spray or imprint. No mismatch seen. Five wet checks could not pass in this weather: the step was below the 0.125 wet label threshold and all four ruts were below 0.046, with no wheel drag or prints either way. Repeat during rain after moisture exceeds 0.30; this skips travel and sets repairs directly.

```js
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper,rows=[]
async function sample(x,z,mask=0){
 k.mended=mask;t.at=[1,x,1,z];await clock.wait(.25)
 const s=t.soil,c=t.clothWeather
 check('position and weather '+x+','+z+' mask '+mask,Math.hypot(s.x-x,s.z-z)<.07&&s.roof===c.roof&&s.wet===c.wet&&s.snow===c.snow)
 rows.push([s.x,s.z,mask,c.roof,c.rain,c.flurry,c.wet,c.snow,s.name,s.pace,s.drag,s.imprint,s.spray]);return s
}
for(const [i,x,z] of [[0,-.45,5.06],[1,.45,5.06],[2,-.45,6.61],[3,.45,6.61]]){
 const a=await sample(x,z),b=await sample(x,z,1<<i)
 check('wet repair '+i,a.wet>.3&&Math.abs(a.wet-b.wet)<.002&&a.base==='Earth'&&b.base==='Packed path'&&b.pace>a.pace&&b.drag<a.drag&&b.imprint<a.imprint)
}
for(const [x,z,r,base] of [[0,8.35,1,'Earth'],[-5.5,15.8,2,'Tile'],[-5.5,12.38,0,'Stone']]){
 const s=await sample(x,z),c=t.clothWeather
 check(base,s.base===base&&s.roof===r&&s.drag===0&&s.imprint===0&&s.spray===0&&(r?s.wet===0&&s.snow===0&&s.pace===1&&!c.rain&&!c.flurry:s.wet>.125&&s.pace<1))
}
return [time.now,rows]
```

## Integrated replay, same build copy procedure

Before sampling, set `t.contactReplayOffset=19490-time.now` in isolated play; wait one tick for local storm and existing roof logic. All 4 pairs at moisture 1: x0.847 to x0.960 on foot, unweighted rolling loss .0869 to .0066, saturated mud gives spray; repaired path gives none. Gate and tile stayed dry, exposed stone x0.957 with no imprint. The earlier wet checks above were rerun successfully.
