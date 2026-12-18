# 18 Dec · repeatable parish checks (isolated play only)
Compare the same weather phase and glass. Note resolution separately from frame time. Keep hands off during stills. Check arch clearance, near shadows and prints. Phone simulation is layout evidence only.

```js
let t=[...having('keeper')][0],k=t.keeper,e=[...having('eye')][0]
k.stage=0;k.day=4;k.assigned=1;k.burials=100;k.phaseRoad=0;k.cart=1
let desks=[...having('stations','bearer')].filter(o=>o.bearer>=4&&o.bearer<8)
check('24 desks',desks.length===24)
for(let i=0;i<desks.length;i++){let o=desks[i];t.at=[1,o.at.x+.22,o.at.y+.9,o.at.z-2];k.route=i;k.met=false;await clock.wait(.24);check('linen '+i,!!o.cloth?.at);await hand.tap('KeyE',1);await clock.wait(.16);check('clerk '+i,k.met)}
for(let [name,x,y,z,a] of [['oaks',-4.58,11.66,92.8,2.34],['gate',0,.9,7.4,0],['east arch',8,.9,-.5,-1.57],['cottage',-5,.9,14,3.14],['ford',0,11,251,3.14]]){t.at=[1,x,y,z];e.eye.look.turn=a;e.eye.look.tilt=-.14;await clock.wait(.8);await look(name)}
```
Fresh copy: place at Las Eras facing south on the lane, speak, sign, bind, load (release after each). Turn north and go straight through open gate. Deliver once; 9 coins. Check first grave from the long edge: cut, inter, cover, mark. Check one record and no further pay. Change to 4-seat load; handover earns 36 once. Test interrupted linen work at cottage, book close while holding work, and one felled oak through shoot to regrowth separately.
