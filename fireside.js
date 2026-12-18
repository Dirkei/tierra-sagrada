import {woods,nextWood,duration,fireTime,embers} from './timber.js'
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
function log(put,id,x,y,z,turn,seed,burn=0,glow=0,scale=1){const o=put(id,{billet:{seed}},x,y,z);o.at=[1,x,y,z];o.rotation=[0,turn,0];o.size=[scale,scale*(1-.52*burn**3),scale*(1-.37*burn**3)];o.billet.burn=burn;o.billet.glow=glow;return o}
function stack(i,n=3){return [-4,.286+(i===2?.14:0),17.12+[.118,-.097,.014][i],[.19,-.09,.48][i]]}
function pile(i){return [-5.59+[0,.156,.312,.468,.079,.234,.388,.158][i],.137+(i<4?0:i<7?.145:.29),17.18-.037*Math.sin(i*9),1.57+.042*Math.sin(i*2)]}
function settle(k){let total=0;for(let i=0;i<k.laid;i++)total+=(1-k.spent[i])*duration(woods[k.fireKind[i]]);return total}
function ageWood(k){let delta=settle(k)-k.heat
 while(k.laid&&delta>.0001){let span=duration(woods[k.fireKind[0]]),use=Math.min(delta,(1-k.spent[0])*span);k.spent[0]+=use/span;delta-=use
 if(k.spent[0]<.999999)break
 k.laid--;for(let i=0;i<2;i++){k.spent[i]=k.spent[i+1];k.fireKind[i]=k.fireKind[i+1]}k.spent[2]=0;k.ash=Math.min(1,k.ash+.4)
 }}
export function prepareFire(t,k,dt,put,clear,say){
 if(!k.fuelKnown){k.fuelKnown=true;if(k.heat>0){k.laid=Math.min(3,Math.ceil(k.heat/90));k.firing=true;k.flameAge=18}}
 if(!k.longFire){k.longFire=true;k.heat*=30;k.roomHeat=clamp(k.heat/embers)*(1-airLoss())}
 if(k.firing){const last=k.heat
  // Carry the rounding remainder across ticks even for a multi-hour float timer.
  const target=k.heat-dt+(t.fireRemainder||0);k.heat=Math.max(0,target);t.fireRemainder=k.heat?target-k.heat:0;k.flameAge+=dt;ageWood(k)
  if(k.heat===0){k.laid=0;k.firing=false;k.ash=1;k.flameAge=0;k.spent[0]=k.spent[1]=k.spent[2]=0;say('Fire out · the walls are cooling')}
  else if(last>embers&&k.heat<=embers)say('Only embers · add wood soon')
 }
 // Heat retention of this cottage: limewashed masonry, clay floor, oak joinery.
 const retention=.60*1560+.24*900+.16*300
 const vent=airLoss(),source=clamp(k.heat/embers),goal=source*(1-vent)
 const tau=goal>k.roomHeat?7:1/(1/retention+vent/26)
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
 const place=(!k.laid||k.firing)&&k.wood&&k.laid<3,low=k.heat>0&&k.heat<=embers
 if(place)return {label:k.firing?'Feed':'Lay log',title:k.firing?low?'Revive the embers':'Stack split wood':'Lay the first billet',tip:nextWood(k)[0]+' · '+fireTime(duration(nextWood(k))),duration:2.65,sound:knock,fn:()=>{
   k.wood--;k.fireKind[k.laid]=k.pileKind[k.wood];k.spent[k.laid]=0;k.laid++
   if(k.firing){k.heat+=duration(woods[k.fireKind[k.laid-1]]);k.flameAge=low?.9:k.flameAge;say(low?'Coals catch the fresh wood':'Wood laid · '+k.laid+' on the fire')}
   else say('Wood laid · hold Light to strike steel')
 },targetY:.34,fireAction:'stack'}
 if(k.laid&&!k.firing)return {label:'Light',title:'Flint and steel',tip:'Hold · strike, catch, then blow',duration:woods[k.fireKind[0]][5],sound:catchFire,fn:()=>{k.heat=settle(k);k.firing=true;k.flameAge=.2;say('Kindling alight · let the wood catch');page.moment('A spark beneath the logs',9,5)},targetY:.31,fireAction:'kindle'}
 return null
}
export function drawFire(t,k,dt,put,clear,j,progress,working){
 const p=t.at,near=Math.hypot(p.x+4,p.z-17)<9,mode=(working||j.fireAction==='stack'&&progress>0||(j.fireAction==='kindle'&&progress>0))?j.fireAction:'',lifting=mode==='stack',striking=mode==='kindle',u=progress
 const coldKey=!mode&&!k.firing&&!k.heat?1+k.wood+16*k.laid+64*k.ash:0
 if(coldKey&&t.coldKey===coldKey&&near===t.wasNear&&(!near||time.now<oil)){roomLight(0,k.hutHinge);return}
 t.coldKey=coldKey;t.wasNear=near
 if(!near&&!k.heat&&lastStep===-2){roomLight(0,k.hutHinge);return}
 if(mode!==action||(!striking&&lastStep>u)){beat=-1;if(lifting)audio(lift,.64,-5.37,.39,17);action=mode||''}
 const fire=smooth((k.heat-embers)/65)*smooth(k.flameAge/7),hot=smooth(k.heat/260)*smooth(k.flameAge/4),coal=smooth(k.heat/100),starting=striking?smooth((u-.42)/.58):0
 const breath=striking&&u>.55?Math.sin((u-.55)*20.86)**2:0
 if(striking&&u>.55){const h=put('cup',{bearer:3},-3.82,.35,16.8);h.at.y=.34+.025*breath;h.rotation=[.42,3.12,-.72]}else clear('cup')
 const glow=coal*(.23+.77*hot)+starting*(.38+.33*breath),now=time.now,pulse=.93+.026*Math.sin(now*3.16)+.019*Math.sin(now*4.79)+.043*Math.sin(now*1.43)
 // Light changes more slowly than the tongues, without shifting the shadow source.
 const radiance=(.12*glow+.88*fire+.08*starting+.038*breath+(striking?.032:0))*(.975+.023*Math.sin(now*1.43)+.009*Math.sin(now*3.16))
 roomLight(radiance,k.hutHinge)
 for(let i=0;i<3;i++){
  if(i<k.laid){let v=k.spent[i],a=stack(i);a[1]-=.04*v**3+(i===2?.046*k.spent[0]**3:0);log(put,'log'+i,...a,i+2,v,(.12+.86*smooth(v*5))*glow*pulse)}else clear('log'+i)
 }
 const piled=k.wood-(lifting?1:0)
 if(t.piled!==piled){t.piled=piled;for(let i=0;i<8;i++)if(i<k.wood&&!(lifting&&i===k.wood-1))log(put,'wood'+i,...pile(i),i+13);else clear('wood'+i)}
 if(lifting){const a=pile(k.wood-1),b=stack(k.laid),r=smooth(u),arch=Math.sin(Math.PI*r)
  let x=mix(a[0],b[0],r)+.09*arch*(p.x+4.65),y=mix(a[1],b[1],r)+.67*arch,z=mix(a[2],b[2],r)-Math.min(1.08,Math.max(.94,(17.04-p.z)*.64))*Math.min(1,arch*1.55),turn=mix(a[3],b[3],r)
  const oak=log(put,'moving',x,y,z,turn,k.wood+12);oak.rotation.z=.155*arch
  const glove=put('oakhand',{bearer:3},x,y,z);glove.at=[1,x-.15*Math.cos(turn),y+.055-.15*Math.sin(.155*arch),z-.091+.15*Math.sin(turn)];glove.rotation=[.21,Math.PI-turn*.21,.75+.155*arch]
 }else{clear('moving');clear('oakhand')}
 if(k.laid&&(!k.firing||k.flameAge<14)){const tinder=put('tow',{tinder:1},-4,.215,16.93);tinder.size.y=1-smooth((k.flameAge-6)/8)*.95}else clear('tow')
 if(striking&&!working&&u<lastStep){
  // Re-arm only a strike or breath whose threshold we actually drifted below.
  beat=Math.min(beat,u>.55?Math.floor((u-.55)*6.64)+5:Math.min(3,Math.floor(u*8.1-.45)))
 }
 if(striking&&u<.55){
  const f=u*8.1,stroke=f-Math.floor(f),swipe=smooth((stroke-.29)/.24),liftBack=smooth((stroke-.58)/.42)
  const x=-4.06-.16*(1-swipe)+.056*swipe-.216*liftBack,y=.49+.178*(1-swipe)+.178*liftBack,z=16.72
  const stone=put('stone',{tinder:2},-4,.493,z);stone.rotation.z=-.26
  const iron=put('steel',{tinder:3},x,y,z);iron.at=[1,x,y,z];iron.rotation.z=.48-.5*swipe
  for(let s of [-1,1]){const hand=put('flintHand'+s,{bearer:3},x,y,z);hand.at=[1,s<0?x-.082:-3.897,s<0?y+.031:.48,z-.033];hand.rotation=[.2,s<0?Math.PI:0,s<0?.57:-.57];hand.size.z=s<0?1:-1}
  if(working&&stroke>.45&&Math.floor(f)<4&&Math.floor(f)>beat){beat=Math.floor(f);audio(strike,.58);burst(-4.054,.492,z,3+Math.floor(random()*6),.56)}
 }else{for(const key of ['stone','steel','flintHand1','flintHand-1'])clear(key)}
 if(working&&striking&&u>.55){let b=Math.floor((u-.55)*6.64)+5;if(b>beat){beat=b;audio(blow,.42);burst(-4,.259,16.91,2,.42)}}
 if(k.ash>0||k.heat){let ash=put('ash',{tinder:5},-4,.214,17.15);ash.size.y=.13+.87*Math.max(k.ash,k.spent[0])}else clear('ash')
 if(glow>0){let c=put('red',{tinder:6},-4,.225,17.045);const spread=hot*.77+.18;c.size=[spread,.17+.84*glow*pulse,spread];c.at.z=16.93+.135*hot
  if(fire>.001){let tongues=put('tongues',{firelick:true},-4,.275,17.045);tongues.size=[.98,fire*(.7+.15*k.laid),.95]}else clear('tongues')
  let f=put('flame',{'fx/emit':{fire:.1,smoke:.01,push:[0,.89,0]},'light/lamp':{intensity:.01,range:4.4,castShadow:true},color:[.76,.18,46]},-4,.46,16.98,{size:[.41,.25,.29]})
  f.at.y=.56;f.at.z=16.94;f.fx.emit.fire=(.066*fire+.02*starting)*pulse;f.fx.emit.smoke=.014*glow*(1-fire)
  f.color=[.806,.156,58];f.light.lamp.range=5;f.light.lamp.intensity=1.16*radiance
  if(k.heat>0){let smoke=put('flue',{'fx/emit':{smoke:.36,push:[.32,1.67,.24]}},-4,4.65,17.25,{size:[.44,.53,.43]});smoke.fx.emit.smoke=glow*(.53-.19*fire)}
 }else{clear('tongues');clear('red');clear('flame');clear('flue')}
 if(near&&k.firing){
  if(!crackle)crackle=sound('cdn/sfx-soft-wood-fire-hearth-crackling-loop.mp3',[1,-4,.42,16.9],{gain:.26,loop:true})
  crackle.gain=(.068*glow+.31*fire)*pulse;crackle.rate=.86+.09*Math.sin(now*.28)+.095*fire
  if(spit<=now){spit=now+.46+random()**2*(4.2-3.5*woods[k.fireKind[0]][4])+(1-fire)*2.4;let x=-4.21+.42*random();burst(x,.3+.12*random(),17.01,1+Math.floor(random()*5),.46+.55*fire);audio(spits[Math.floor(random()*3)],.092+random()*.16,x)}
 }else if(crackle){crackle.stop(.45);crackle=null}
 if(near&&now>oil){if(oil){burst(-6.05,1.423,17.174,1+Math.floor(random()*3),.29);audio('cdn/sfx-tiny-hot-oil-lamp-spits-faint-hiss.mp3',.19,-6.05,1.424,17.17)}oil=now+9+random()*25}
 lastStep=!near&&!k.heat?-2:u
}
export function sleepFire(k,seconds){
 const vent=airLoss(),tau=1/(1/1200+vent/26)
 for(let s=0;s<seconds;s+=15){let goal=clamp((k.heat-s-7.5)/embers)*(1-vent);k.roomHeat=mix(k.roomHeat,goal,1-Math.exp(-15/(goal>k.roomHeat?7:tau)));settleTiles(k,15)}
 if(!k.firing)return
 k.heat=Math.max(0,k.heat-seconds);ageWood(k)
 if(!k.heat){k.firing=false;k.laid=0;k.ash=1;k.flameAge=0;k.spent[0]=k.spent[1]=k.spent[2]=0}
}
