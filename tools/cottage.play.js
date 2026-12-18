// Isolated play only. Stage positions, then use normal interaction and movement.
const t=[...having('keeper')].find(v=>v.player===me),k=t.keeper
await clock.wait(.6)
const eye=[...having('eye')].find(v=>v.eye.own===t).eye
async function at(x,z,turn){
 t.at=[1,x,.96,z]
 eye.look.turn=turn
 await clock.wait(.4)
}
async function latch(){
 await hand.tap('KeyE',.73)
 await clock.wait(1.65)
}
check('closed at start',!k.hutOpen&&k.hutHinge===0)
await at(-5.42,10.85,Math.PI)
await latch()
check('outside opens',k.hutOpen&&k.hutHinge===1)
eye.look.turn=Math.PI
await hand.tap('KeyW',.67)
await clock.wait(.35)
check('walk across sill',t.at.z>13.4)
await at(-5.5,13.99,0)
await latch()
check('close from room',!k.hutOpen&&k.hutHinge===0)
await hand.tap('KeyW',.52)
check('closed leaf blocks',t.at.z>=13.34)
await at(-5.5,13.99,0)
await latch()
check('outward exit',k.hutHinge===1&&t.at.z<12.95)
await at(-5.5,10.7,Math.PI)
await latch()
check('close from yard',!k.hutOpen&&k.hutHinge===0)
for(let i=0;i<2;i++){
 await at(i?-3.55:-7.45,14.63,0)
 await latch()
 check('shutter '+i+' opens alone',k.swing[i]===1&&k.swing[1-i]===0)
 await latch()
 check('shutter '+i+' closes',k.swing[i]===0)
}
