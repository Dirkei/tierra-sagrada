// Staged positions and inventory. Isolated play only, never dev.
const pictures=false
const t=[...having('keeper')].find(o=>o.player===me),k=t.keeper,rows=[]
await clock.wait(.6)
const eye=[...having('eye')][0].eye,round=n=>+n.toFixed(2)
for(const [i,x,z,a,b] of [[0,0,110,.07,.998],[4,-52,132,-.386,.923],[5,35,173,.181,.983]]){
 t.at=[1,x-a*7,11.7,z-b*7];eye.look.turn=Math.atan2(-a,-b);await clock.wait(1)
 const objects=[]
 for(const o of having('at')){
 if(o.at.space!==1||Math.hypot(o.at.x-x,o.at.z-z)>16)continue
 const kind=o.quarter!==undefined?'q'+o.quarter:o.stations&&(o.bearer??o.procession)!==undefined?'s'+(o.bearer??o.procession):o.bearer!==undefined&&o.life?'l'+o.bearer:o.bankwork!==undefined?'b'+o.bankwork:null
 if(kind)objects.push([kind,...[o.at.x,o.at.y,o.at.z,o.rotation?.y||0,o.size?.x||1].map(round)])
 }
 check('court '+i,objects.length>2)
 if(pictures)await look('entry'+i)
 if(pictures&&i===0){
 t.at=[1,0,11.7,108.8];await clock.wait(.4);await hand.tap('KeyE',1);await clock.wait(.2)
 await look('talk')
 }
 k.route=i;k.assigned=1;k.signedRate=9;k.freight=4;k.phaseRoad=3;k.cart=3;k.manifest=4
 t.at=[1,x,11.7,z-5];eye.look.turn=0;await clock.wait(.6)
 const turn=[]
 for(const key of ['KeyS','KeyD','KeyW','KeyA']){
 await hand.tap(key,1.25);await clock.wait(.2)
 turn.push([round(t.at.x),round(t.at.y),round(t.at.z),k.freight])
 }
 check('loaded '+i,turn.every(p=>p[3]===4)&&turn[0][2]>z-2&&turn[1][0]>x+1&&t.at.z<z-3&&t.at.x<turn[1][0]-1)
 rows.push([i,objects,turn]);k.freight=0;k.phaseRoad=0
}
return JSON.stringify(rows)
