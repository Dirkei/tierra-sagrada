import {rackSlot as pile,chunks,rake,burnBed,firePower,woods,nextWood,duration,fireTime,embers} from './timber.js'
import {airLoss,climate,roomLight,settleTiles} from './weather.js'
import {sound} from 'lib/sound'
const lift='cdn/sfx-pick-up-single-oak-billet-from-woodpile-wood-scrape.mp3',knock='cdn/sfx-dull-wooden-log-thunk-onto-another-log.mp3',catchFire='cdn/sfx-dry-tinder-starts-crackling-quiet-fire-ignites.mp3',strike='cdn/sfx-single-medieval-fire-steel-hits-flint-short-metal-scritch.mp3',blow='cdn/sfx-short-slow-mouth-blowing-air-to-revive-fire.mp3'
const spits=['cdn/sfx-fire-sharp-resin-pop-short-sizzle.mp3','cdn/sfx-quiet-dry-single-coal-pop-and-tick.mp3','cdn/sfx-short-wood-fire-snaps-with-double-pop.mp3']
const random=()=>Math.random(),clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(x,y,f)=>x+(y-x)*f
const home=[-4,17.25]
let crackle=null,spit=0,oil=0,lastStep=-1,action='',beat=0
function audio(path,gain,x=-4,y=.43,z=16.85){sound(path,[1,x,y,z],{rate:.81+random()*.39,gain:gain*(.78+.42*random())})}
function burst(x,y,z,n,scale=1){for(let i=0;i<n;i++){const life=(.23+random()*.56)*scale
 spawn({at:[1,x,y,z],passable:true,rotation:[0,0,random()*3],size:[1,1,1],ends:time.now+life,tinder:4,sparks:{vx:(random()-.5)*1.2,vy:(.6+1.9*random())*scale,vz:random()*.76-.62,life,spin:random()*8-4}})}}
function log(put,id,x,y,z,turn,seed,burn=0,glow=0,scale=1){const o=put(id,{billet:{seed}},x,y,z);o.at=[1,x,y,z];o.rotation=[0,turn,0];o.size=[scale,scale*(1-.52*burn**3),scale*(1-.37*burn**3)];o.billet.seed=seed;o.billet.burn=burn;o.billet.glow=glow;return o}
function stack(i){return [-4,[.286,.286,.42,.42,.553][i],17.12+[.112,-.091,.095,-.082,.006][i],[.086,-.046,-.081,.023,.41][i]]}
function kind(k,i){return i<3?k.fireKind[i]:k.upperLogs[i-3]}
function spent(k,i){return clamp(1-k.fuelLeft[i]/duration(woods[kind(k,i)]))}
function mark(k,i){k.serialLog=k.serialLog%64000+1;k.logMark[i]=k.serialLog;k.fuelLeft[i]=duration(woods[kind(k,i)])}

function settle(k){return burnBed(k,Infinity,false)}
function consume(k,dt){burnBed(k,dt,true);k.heat=settle(k)}
export function prepareFire(t,k,dt,put,clear,say){
 if(!k.fuelKnown){k.fuelKnown=true;if(k.heat>0){k.laid=Math.min(3,Math.ceil(k.heat/90));k.firing=true;k.flameAge=18}}
 if(!k.longFire){k.longFire=true;k.heat*=30;k.roomHeat=clamp(k.heat/embers)*(1-airLoss())}
 if(!k.bedReady){
  for(let i=0;i<k.laid;i++){mark(k,i);if(i<3)k.fuelLeft[i]*=1-k.spent[i]}
  k.bedReady=true;if(k.firing)k.heat=settle(k)
 }
 if(k.firing){const last=k.heat
  if(last>embers&&k.laid>1&&chunks(k)<k.laid){rake(k);k.heat=settle(k)}
  k.flameAge+=dt;t.burnTick=(t.burnTick||0)+dt
  if(t.burnTick>=.25){consume(k,t.burnTick);t.burnTick=0}
  if(k.heat===0){k.laid=0;k.firing=false;k.ash=1;k.flameAge=0;k.spent[0]=k.spent[1]=k.spent[2]=0;say('Fire out · the walls are cooling')}
  else if(last>embers&&k.heat<=embers)say('Only embers · add wood soon')
 }
 // Heat retention of this cottage: limewashed masonry, clay floor, oak joinery.
 const retention=.60*1560+.24*900+.16*300
 const vent=airLoss(),source=clamp(k.heat/embers),goal=source*(1-vent)
 const tau=goal>k.roomHeat?7/Math.max(.34,firePower(k.laid)):1/(1/retention+vent/26)
 const stored=mix(k.roomHeat,goal,1-Math.exp(-dt/tau))+(t.wallRemainder||0)
 k.roomHeat=clamp(stored)
 t.wallRemainder=stored-k.roomHeat
 if((source===0||source===1)&&Math.abs(goal-k.roomHeat)<.0001){k.roomHeat=goal;t.wallRemainder=0}
 const nearby=Math.hypot(t.at.x+5.5,t.at.z-13)<17
 const snow=nearby&&vent?climate(-5.5,12.86,true).flurry:0
 for(let i=0;i<3;i++){
  const id='warmVent'+i,open=i?k.swing[i-1]:k.hutHinge
  const flux=nearby?open*Math.sqrt(.78*k.roomHeat+.22*source):0
  if(flux<.015){if(t[id]){clear(id);t[id]=false}continue}
  const o=put(id,{draft:{flow:flux,cold:snow},'fx/emit':{mist:0,push:[0,.54,-.68]}},[-5.5,-7.45,-3.55][i],i?1.73:1.52,13.02,{size:i?[1.04,1.05,.38]:[1.92,1.87,.44]})
  t[id]=true;o.draft.flow=flux;o.draft.cold=snow;o.fx.emit.mist=.28*flux*Math.sqrt(snow)
 }
}
export function hearthJob(k,say){
 const place=(!k.laid||k.firing)&&k.wood&&chunks(k)<5,low=k.heat>0&&k.heat<=embers
 if(place)return {label:k.firing?'Feed':'Lay log',title:k.firing?low?'Revive the embers':'Feed fire · '+k.laid+'/5':'Lay the first billet',tip:nextWood(k)[0]+' · '+fireTime(duration(nextWood(k)))+' alone',duration:2.65,sound:knock,fn:()=>{
   if(!k.wood||chunks(k)>=5)return
   rake(k)
   k.wood--;if(k.laid<3){k.fireKind[k.laid]=k.pileKind[k.wood];k.spent[k.laid]=0}else k.upperLogs[k.laid-3]=k.pileKind[k.wood];mark(k,k.laid);k.laid++
   if(k.firing){k.heat=settle(k);k.flameAge=low?.9:k.flameAge;say(low?'Coals catch the fresh wood':'Wood laid · '+k.laid+' on the fire')}
   else say('Wood laid · hold Light to strike steel')
 },targetY:.34,fireAction:'stack'}
 if(k.laid&&!k.firing)return {label:'Light',title:'Flint and steel',tip:'Hold · strike, catch, then blow',duration:woods[k.fireKind[0]][5],sound:catchFire,fn:()=>{k.heat=settle(k);k.firing=true;k.flameAge=.2;say('Kindling alight · let the wood catch');page.moment('A spark beneath the logs',9,5)},targetY:.31,fireAction:'kindle'}
 return null
}
export function drawFire(t,k,dt,put,clear,j,progress,working){
 const p=t.at,near=Math.hypot(p.x+4,p.z-17)<9,mode=(working||j.fireAction==='stack'&&progress>0||(j.fireAction==='kindle'&&progress>0))?j.fireAction:'',lifting=mode==='stack',striking=mode==='kindle',u=progress
 const coldKey=!mode&&!k.firing&&!k.heat?1+k.wood+16*k.laid+128*k.ash:0
 if(coldKey&&t.coldKey===coldKey&&near===t.wasNear&&(!near||time.now<oil)){roomLight(0,k.hutHinge);return}
 t.coldKey=coldKey;t.wasNear=near
 if(!near&&!k.heat&&lastStep===-2){roomLight(0,k.hutHinge);return}
 if(mode!==action||(!striking&&lastStep>u)){beat=-1;if(lifting)audio(lift,.64,-5.37,.39,17);action=mode||''}
 const fire=smooth((k.heat-embers)/65)*smooth(k.flameAge/7),hot=smooth(k.heat/260)*smooth(k.flameAge/4),coal=smooth(k.heat/100),starting=striking?smooth((u-.42)/.58):0
 const breath=striking&&u>.55?Math.sin((u-.55)*20.86)**2:0
 if(striking&&u>.55){const h=put('cup',{bearer:3},-3.82,.35,16.8);h.at=[1,-3.86+.035*breath,.34+.045*breath,16.8-.11*breath];h.rotation=[.42,3.12,-.72]}else clear('cup')
 const glow=coal*(.23+.77*hot)+starting*(.38+.33*breath),now=time.now,pulse=.93+.026*Math.sin(now*3.16)+.019*Math.sin(now*4.79)+.043*Math.sin(now*1.43)
 // Rounded, irregular surges shared by the light, updraft and hot coal bed.
 const sway=.61*Math.sin(now*4.31+1.72*Math.sin(now*1.39))+.27*Math.sin(now*8.57)+.12*Math.sin(now*13.9)
 const flare=.54*Math.sin(now*6.71+2.1*Math.sin(now*2.72))+.28*Math.cos(now*10.31)+.18*Math.sin(now*19.7)
 const power=firePower(k.laid)
 t.fireScale=mix(t.fireScale??power,power,1-Math.exp(-dt*1.35))
 let fuelFace=0;for(let m=0;m<k.laid;m++)fuelFace+=1-.81*smooth((spent(k,m)-.46)/.49)
 const load=striking?1:Math.max(.23,t.fireScale*(k.laid?fuelFace/k.laid:1)),rise=Math.sqrt(load)
 const radiance=(.18*glow+.82*fire+.08*starting+.038*breath+(striking?.032:0))*load*(.97+.26*flare+.105*sway)
 // Let the flame throw fast shadows, not pulse every wall in unison.
 // Smooth only the broad reflected wash; never hold a phantom cold light.
 t.stoneGlow=glow>0?mix(t.stoneGlow??radiance,radiance,1-Math.exp(-dt*3.6)):0
 roomLight(t.stoneGlow,k.hutHinge)
 // Three spans per billet. Until the grain fails they share support;
 // afterwards each accelerates independently and rests on the layer below.
 const prior=t.restingWood||{};const heights={};t.restingWood=heights
 let tops=[.212,.212,.212],front=[.212,.212,.212],back=[.212,.212,.212]
 for(let i=0;i<5;i++){
  clear('log'+i)
  if(i>=k.laid){for(let j=0;j<3;j++)clear('span'+i+'-'+j);continue}
  const v=spent(k,i),a=stack(i),id=k.logMark[i],wood=kind(k,i),density=woods[wood][2]/96
  const cracked=v>.54+.13*density+.041*Math.sin(id*7),thin=1-.9*smooth((v-.18)/.82)
  const length=.995+.23*Math.sin(id*4.13),girth=1.04+.225*Math.sin(id*2.4)
  a[3]+=.11*Math.cos(id*7.87)
  const base=i%2?front:back,level=i===4?Math.max(...front,...back):Math.max(...base)
  for(let j=0;j<3;j++){
   const key='span'+i+'-'+j,dx=(j-1)*.231*length,chip=cracked?smooth((v-.5)*6):0
   const rad=.069*girth*thin*(1-chip*.28),floor=i===4?Math.max(back[j],front[j]):base[j]
   const support=cracked?floor:level,target=support+rad
   const o=put(key,{billet:{seed:id}},-4,target,a[2]);let d=o.billet;const slot=id*3+j
   if(o.lastWood!==id){o.lastWood=id;o.drop=0;o.at.y=Math.max(target,prior[slot]??target);o.split=cracked}
   if(cracked&&!o.split){o.split=true;o.drop=.23+.15*Math.cos(j+id);if(near&&j===1){audio(knock,.32);burst(-4,o.at.y,a[2],6,.62)}}
   if(!cracked&&o.at.y>target+.024&&o.drop===0)o.at.y=target;o.drop=(o.drop||0)-9.81*dt;o.at.y+=dt*o.drop
   if(o.at.y<=target){if(o.drop< -1&&near&&j===1&&!cracked)audio(knock,.2);o.at.y=target;o.drop=o.drop<-.47?-o.drop*.15:0}
   o.at.x=-4+.049*Math.sin(id*9.1)+dx*Math.cos(a[3])+chip*.026*(j-1);o.at.z=a[2]-dx*Math.sin(a[3])+chip*.044*Math.cos(id+j*7)
   o.rotation=[chip*.43*Math.sin(id+j),a[3]+chip*.17*Math.sin(j+id),chip*.115*Math.sin(j*8+id)]
   o.size=[.341*length*(1-.47*chip*v),rad/.069,rad/.069];d.seed=id;d.wood=wood;d.section=j+1;d.burn=v;d.glow=glow*pulse*smooth(v*32)*(.54+.46*smooth(v*4))
   heights[slot]=o.at.y;tops[j]=base[j]=o.at.y+rad
  }
 }
 const piled=k.wood-(lifting?1:0)
 if(t.racked!==piled){t.racked=piled;for(let i=0;i<10;i++)if(i<k.wood&&!(lifting&&i===k.wood-1))log(put,'wood'+i,...pile(i),k.pileSeed[i]||i+13).billet.wood=k.pileKind[i];else clear('wood'+i)}
 if(lifting){const a=pile(k.wood-1),b=stack(Math.min(4,chunks(k))),r=smooth((u-.1)/.76),arch=Math.sin(Math.PI*r),heavy=nextWood(k)[2]/96
  let x=mix(a[0],b[0],r),y=mix(a[1],b[1]+.116,r)+(.62-.11*heavy)*arch-.116*smooth((u-.86)/.095)+.015*Math.sin(45*u)*arch*heavy,z=mix(a[2],b[2],r)-.94*arch,turn=mix(a[3],b[3],smooth((u-.24)/.51))
  const oak=log(put,'moving',x,y,z,turn,k.pileSeed[k.wood-1]||k.wood+12);oak.billet.wood=k.pileKind[k.wood-1];oak.rotation.z=.18*arch
  for(let side of [-1,1]){let off=.205*side,reach=smooth(u*10)-smooth((u-.87)/.13);const glove=put(side<0?'oakhand':'oakright',{bearer:3},x,y,z);glove.at=[1,x+off*Math.cos(turn),y+.037+off*.18*arch+.08*(1-reach),z-.058-off*Math.sin(turn)-.44*(1-reach)];glove.rotation=[.26,Math.PI-turn*.36,side*-.56];glove.size.x=-side}
 }else{clear('moving');clear('oakhand');clear('oakright')}
 if(k.laid&&(!k.firing||k.flameAge<14)){const tinder=put('tow',{tinder:1},-4,.215,16.93);tinder.size.y=1-smooth((k.flameAge-6)/8)*.95}else clear('tow')
 if(striking&&!working&&u<lastStep){
  // Re-arm only a strike or breath whose threshold we actually drifted below.
  beat=Math.min(beat,u>.55?Math.floor((u-.55)*6.64)+5:Math.min(3,Math.floor(u*8.1-.45)))
 }
 if(striking&&u<.55){
  const f=u*8.1,stroke=f-Math.floor(f),swipe=smooth((stroke-.29)/.24),liftBack=smooth((stroke-.58)/.42)
  const x=-4.06-.22*(1-swipe)+.068*swipe-.19*liftBack,y=.38+.24*(1-swipe)+.14*liftBack,z=16.83-.12*(1-swipe)
  const stone=put('stone',{tinder:2},-4,.493,z);stone.at=[1,-4.015,.356+.013*Math.cos(f*6.28),16.84];stone.rotation.z=-.26
  const iron=put('steel',{tinder:3},x,y,z);iron.at=[1,x,y,z];iron.rotation.z=.48-.5*swipe
  for(let s of [-1,1]){const hand=put('flintHand'+s,{bearer:3},x,y,z);hand.at=[1,s<0?x-.082:-3.897,s<0?y+.031:.48,z-.033];hand.rotation=[.2,s<0?Math.PI:0,s<0?.57:-.57];hand.size.z=s<0?1:-1}
  if(working&&stroke>.45&&Math.floor(f)<4&&Math.floor(f)>beat){beat=Math.floor(f);audio(strike,.58);burst(-4.054,.385,z,3+Math.floor(random()*6),.56)}
 }else{for(const key of ['stone','steel','flintHand1','flintHand-1'])clear(key)}
 if(working&&striking&&u>.55){let b=Math.floor((u-.55)*6.64)+5;if(b>beat){beat=b;audio(blow,.42);burst(-4,.259,16.91,2,.42)}}
 if(k.ash>0||k.heat){let ash=put('ash',{tinder:5},-4,.214,17.15);ash.size.y=.16+1.12*Math.max(k.ash,k.laid?spent(k,0):0)}else clear('ash')
 // Burn and settle wood on the same clock everywhere. Keep the visible chimney
 // on the approach, but retire its moving light, flame and smoke beyond the croft.
 const inView=Math.hypot(p.x+4,p.z-17)<(t.hearthVisible?58:54)
 t.hearthVisible=inView
 if(glow>0&&inView){let c=put('red',{tinder:6},-4,.225,17.045);const spread=hot*.72*rise+.18;c.size=[spread,.17+.84*glow*pulse,spread];c.at.z=16.93+.135*hot
  if(fire>.001){let tongues=put('tongues',{firelick:true},-4,.275,17.045);tongues.at.z=17.16;tongues.size=[.67+.31*load,fire*(.16+.87*rise)*(.96+.095*flare),.66+.29*load]}else clear('tongues')
  let f=put('flame',{'fx/emit':{fire:.1,smoke:.01,push:[0,.89,0]},'light/lamp':{intensity:.01,range:4.4,castShadow:true},color:[.76,.18,46]},-4,.46,16.98,{size:[.41,.25,.29]})
  f.at.x=-4+.137*sway*(.21+.79*fire);f.at.y=.41+.12*load+.096*flare*(.24+.76*fire);f.at.z=16.89+.047*sway*fire;f.fx.emit.fire=(.029*fire*load+.02*starting)*pulse;f.fx.emit.smoke=.008*glow*(1.3-fire)
  f.color=[.797,.154,54];f.light.lamp.range=5.6;f.light.lamp.steady=1.32*load*glow;f.light.lamp.intensity=1.32*radiance
  if(k.heat>0){
   // Match the open throat at local (1.5,4.669,1.75). Re-seat an already
   // burning keeper's cached emitter once, without relighting the bed.
   const smoke=put('flue',{'fx/emit':{smoke:.36,push:[0,1.67,0]}},-4.0451815,4.716,17.235571,{size:[.29,.21,.25]})
   if(smoke.at.y<4.7){smoke.at=[1,-4.0451815,4.716,17.235571];smoke.size=[.29,.21,.25];smoke.fx.emit.push=[0,1.67,0]}
   if(!smoke.kiln)smoke.kiln=true
   smoke.fx.emit.smoke=glow*(.53-.19*fire)*pulse
  }else clear('flue')
 }else{clear('tongues');clear('red');clear('flame');clear('flue')}
 if(near&&k.firing){
  if(!crackle)crackle=sound('cdn/sfx-soft-wood-fire-hearth-crackling-loop.mp3',[1,-4,.42,16.9],{gain:.26,loop:true})
  crackle.gain=(.068*glow+.31*fire*rise)*pulse;crackle.rate=.86+.09*Math.sin(now*.28)+.095*fire
  if(spit<=now){spit=now+(.46+random()**2*(4.2-3.5*woods[k.fireKind[0]][4]))/rise+(1-fire)*2.4;let x=-4.21+.42*random();burst(x,.3+.12*random(),17.01,2+Math.floor(random()*6),.51+.54*fire);audio(spits[Math.floor(random()*3)],.092+random()*.16,x)}
 }else if(crackle){crackle.stop(.45);crackle=null}
 if(near&&now>oil){if(oil){burst(-6.05,1.423,17.174,1+Math.floor(random()*3),.29);audio('cdn/sfx-tiny-hot-oil-lamp-spits-faint-hiss.mp3',.19,-6.05,1.424,17.17)}oil=now+9+random()*25}
 lastStep=!near&&!k.heat?-2:u
}
export function sleepFire(k,seconds){
 const vent=airLoss(),tau=1/(1/1200+vent/26)
 for(let s=0;s<seconds;s+=15){
  let goal=clamp((k.heat-7.5)/embers)*(1-vent)
  k.roomHeat=mix(k.roomHeat,goal,1-Math.exp(-15/(goal>k.roomHeat?7/Math.max(.34,firePower(k.laid)):tau)));settleTiles(k,15)
  if(k.firing&&k.heat>0)consume(k,15)
 }
 if(!k.firing)return
 if(!k.heat){k.firing=false;k.laid=0;k.ash=1;k.flameAge=0;k.spent[0]=k.spent[1]=k.spent[2]=0}
}
