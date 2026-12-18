# Ground and weather · 18 December 2026 · stage 01
Run only in an isolated build copy. Never beside a live player. Replays select a time for the existing storm paths, not an invented material; do not set the room clock. Positions staged on the radial lane 5 and 7.5 m from the clerk. Both directions on foot with one handcart. This is not a full route or clerk test. Test both desktop and simulated phone. Output for each direction: projected cm, foot type, rim type, printed, observed active particles (nearby residuals possible), rolling multiplier per thousand, current cargo. Contact timing is held constant per pair of walks, not across all places. Keep the corresponding weather sample when comparing new trials.

```js
const t=[...having('keeper')][0],k=t.keeper,e=[...having('eye')][0]
const desks=[...having('stations','bearer')].filter(o=>o.bearer>=4&&o.bearer<=7)
const clocks=[19300,20000,33300,33600,19250,19400,19750,18900,19050,40500,19400,33300,27500,19400,19550,19950,18850,19350,19250,18900,19050,41100,18950,19250]
const stats=[];k.stage=0;k.day=4;k.burials=100;k.assigned=1;k.cart=1;k.sealCount=0;k.gear=0;k.gateOpen=true;k.hinge=1
for(let i=0;i<24;i++){
 const o=desks[i],x=Math.round(o.at.x),z=Math.round(o.at.z-.74),dx=(i<16?0:Math.sign(x)*55)-x,dz=37-z,d=Math.hypot(dx,dz),u=dx/d,v=dz/d
 t.contactReplayOffset=clocks[i]-time.now;k.route=i;k.freight=1;k.phaseRoad=3;k.wetness=k.warmth=k.powder=0;for(let j=0;j<4;j++)k.ail[j]=0
 let samples=[]
 for(let dir of [1,-1]){
 t.at=[1,x+(dir>0?5:7.5)*u,o.at.y+.9,z+(dir>0?5:7.5)*v];e.eye.look.turn=Math.atan2(-dir*u,-dir*v);t.drawbar=e.eye.look.turn;t.lastRim=t.lastHeel=null;await clock.wait(.47)
 let a=t.at.x,b=t.at.z,peak=0
 hand.down('KeyW');for(let p=0;p<6;p++){await clock.wait(.12);peak=Math.max(peak,[...having('spatter')].length)}hand.up('KeyW');await clock.wait(.12)
 samples.push([Math.round(100*dir*((t.at.x-a)*u+(t.at.z-b)*v)),t.soil.kind,t.lastRim?.kind,!!t.lastRim?.printed,peak,Math.round(t.rimPace*1000),k.freight])}
 stats.push(samples)
}
return stats

```

### Additional runs

Snow replay clocks by road index: 22400,22250,22400,22250,22300,22450,22250,22500,22600,22250,22250,23150,22900,23100,37850,44500,22250,22600,23550,23100,22250,22650,22600,29950. Frost replay clocks: 22000,21850,21950,21850,21900,22050,21850,22000,22150,21850,21850,22750,22500,22050,22000,22050,21850,22150,21900,21850,21750,22150,22150,23450. Start both five metres from the desk toward the fork, wait .51 s, hold W over seven .12 s samples and coast .12 s. A mid-run cut to a desk is not a journey. Use the unchanged live clock for ordinary play.

Reference runs: south gate x0 z7.5, south 4s from local clock 17346.57 + .8 settling, gate and hinge open on a loaded return. Las Eras x0 z104 vs x2.8 z104, north 2s with healthy keeper on return, settle .6s from clocks 17377.4 and 17380.3. From x0 z13.5 return north for 2s, clock 17383.2 + .6. Compare distances, not frame times. Return test: clock 19450, first burial, 0 coins, handcart, approach Mencía at z108.31 with gate open; hold E separately to speak, sign, bind, load; turn north, walk until z6.9, release and deliver. Single, uninterrupted muddy return passed in 37.5s plus interactions, nine coins paid. Check the receipt and seal with a four-load handover separately.

S17 · 18 Dec 2026 from 5c2b5b0101f3. Isolated wild hare at 75,225, snow replay 1040. Alarm ranges measured from opposite sides 6.67 and 5.15 m, moving empty handcart 8.81, intervening building 2.85. Fled 8.97 m without stranding, back to feeding 3.96 m from home after 17 s. Coat 100% → 6% → 57%. Cottage hare also fled a close approach. Staged sample, not all animals or banks.

S18 · 18 Dec from 46d1f92f60df. Guided 56 kg bier, staged yard W/D/S. 54 samples across both bearers: grip targets followed rail height during roll to .060 radians; max boot height difference .070 m. Target measurements, not rendered skin distances. Separate lowering ropes unchanged.
Additional checks: 81 kg lift, walk and both rail heights passed in play. Synthetic slope (12% x, -9% z), 240 steps per bearer: planted boot height targets within 1 mm. Not a rendered slope measurement.
