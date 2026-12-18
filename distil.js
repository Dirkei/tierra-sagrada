import {woods,nextWood} from './timber.js'
import {sprig,regrow} from './wilds.js'
import {column} from './land/ground.js'
import {herbs,names,pairs,base,heat,symptoms,sicknessRate,fitToRecover,homeTier,recovery} from './simples.js'
import {sound} from 'lib/sound'
export const spots=[[-1.45,21],[-1.4,22.9],[1.55,22],[1.62,19],[-8.7,20],[-9,22.4],[-5,25.2],[-2,25],[2,25],[5,25],[8,25],[11,25],[-27,14],[-24,4],[-26,-5],[-24,-14],[-17,-24],[-7,-26],[4,-25],[13,-24],[23,-17],[24,-6],[26,4],[25,13],[10.7,32.98],[15.6,31.7],[-4,33.4],[-17,33.1],[-22,31.6],[24,31.6]]
const pluck='cdn/sfx-hand-plucking-leaves-grass-rustle.mp3',glass='cdn/sfx-glass-potion-bottle-cork-chime.mp3',grind='cdn/sfx-stone-mortar-and-pestle-grinding-herbs.mp3',clank='cdn/sfx-small-iron-chain-pulled-two-clinks.mp3',air='cdn/sfx-leather-bellows-puff-fire-crackle.mp3',pour='cdn/sfx-water-poured-from-pottery-jug.mp3'
let buttons=[],tag,clock=0
export function injury(k,name,say,t){let i=-1;if(name==='Chop'&&k.strain%7===5)i=0;if(['Dig','Fill','Chop','Scoop'].includes(name)){k.strain=(k.strain+1)%126;if(k.strain%18===0)i=3}if(i>=0&&!k.ail[i]){k.ail[i]=12;say(i?'Strained wrist · Road cordial':'Splinter · Pilgrim wash')}
 if(name==='Rest'){k.ail[3]=0;if(fitToRecover(k)&&homeTier(t,k)>0)k.ail[1]=Math.max(0,k.ail[1]-26*recovery(homeTier(t,k)))}}
export function botica(t,k,dt,put,clear,say,book){const p=t.at,x=p.x,z=p.z,r=k.recipe,a=k.ail,inside=Math.abs(x+5)<2&&z>=19&&z<22,goal=heat[r],live=k.coal>0
 if(!a[0]&&Math.abs(x)>22&&Math.hypot(t.motion.move.x,t.motion.move.z)>3.1&&(!t.nextScrape||time.now>t.nextScrape))for(const rock of near(t,3,'sierra','at'))if(rock.sierra===9&&Math.hypot(rock.at.x-x,rock.at.z-z)<1.2){a[0]=9;t.nextScrape=time.now+150;say('Scraped on stone · Pilgrim wash');break}
 if(a[0])a[0]=Math.min(100,a[0]+dt*.36)
 const rate=sicknessRate(k,t)
 if(a[1]||rate>0)a[1]=Math.max(0,Math.min(100,a[1]+dt*rate))
 if(a[2])a[2]=Math.max(0,a[2]-dt*.042)
 if(t.hasCodex){if(tag&&tag.style!=='display:none')tag.style='display:none'}else{
 if(!tag)tag=spawn({style:'display:none'})
 const text=symptoms(k,t);if(tag.text!==text||t.lastBook!==book){tag.text=text;t.lastBook=book;tag.style=!text||book?'display:none':'position:absolute;right:calc(env(safe-area-inset-right) + 14px);top:calc(env(safe-area-inset-top) + 119px);background:#561e1eeb;padding:2px 6px;color:#ffe4af;font:14px/16px Georgia;pointer-events:none;@media(max-height:460px) and (orientation:landscape){top:calc(env(safe-area-inset-top) + 12px);right:calc(env(safe-area-inset-right) + 94px);max-width:calc(100vw - 410px);font:12px/15px Georgia;}'}
 }
 if(live){k.coal=Math.max(0,k.coal-dt*(1+(k.blast>0?.35:0)));if(!k.coal)k.logs=0}
 if(k.blast)k.blast=Math.max(0,k.blast-dt)
 if(live||k.temp>.1)k.temp+=((live?(k.raised?46:70)+(k.blast?21:0):0)-k.temp)*(1-Math.exp(-dt*.79))
 if(k.phase===5&&live){if(Math.abs(k.temp-goal)<=7){k.sand+=dt;if(k.sand>=10)k.phase=6}else if(k.temp>goal+12)k.spoilt=true}
 if(k.phase===6&&k.temp>80&&!k.raised&&inside&&!a[2]&&k.sand<24){k.sand+=dt;if(k.sand>=23){a[2]=13;say('Steam burn · raise the pot')}}
 if(t.lever&&(!inside||book||!availableNow()))t.lever=null
 function availableNow(){return ![5,7,9,10,11,18].includes(k.stage)}
 let L=t.lever,turn=0,pump=0
 if(L){L.u=Math.min(1,L.u+dt/L.duration);let v=Math.min(1,Math.max(0,(L.u-.19)/.65));turn=v*v*(3-2*v);pump=Math.sin(v*2*Math.PI)**2
 if(L.u>=1){L.finish();t.lever=null;L=null;turn=pump=0}}
 let lift=k.raised?1:0;if(L?.action===1)lift+=turn*(k.raised?-1:1)
 const pot=put('pot',{stillroom:1},-5,.54,22.22),y=.54+.49*lift
 if(Math.abs(pot.at.y-y)>.00001)pot.at.y=y
 if(k.phase){const soup=put('broth',{stillroom:4},-5,1,22.22);if(Math.abs(soup.at.y-y-.33)>.001)soup.at.y=y+.33}else clear('broth')
 put('frame',{stillroom:8},-4.916,2.06,22.22)
 const drum=put('wind',{stillroom:6},-4.916,2.06,22.22),theta=-lift*5.834
 if(Math.abs(drum.rotation.z-theta)>.001)drum.rotation.z=theta
 const links=put('links',{stillroom:7},-5,y+1.02,22.22);if(Math.abs(links.at.y-y-1.02)>.001)links.at.y=y+1.02
 const len=Math.max(.001,2.06-y-1.02)/.52;if(Math.abs(links.size.y-len)>.001)links.size.y=len
 const bell=put('bellows',{stillroom:3},-5.74,.99,21.99),press=L?.action===2?pump:0
 if(Math.abs(bell.size.y-1+.61*press)>.001){bell.size.y=1-.61*press;bell.at.y=.99-.061*press}
 const pestle=put('pestle',{stillroom:2},-3.94,1,22.08);if(t.resetPestle){pestle.at=[1,-3.94,1,22.08];t.resetPestle=false}
 const timer=put('glass',{stillroom:5},-3.44,1.04,22.12);if(t.resetGlass){timer.at=[1,-3.44,1.04,22.12];timer.rotation.z=k.phase>=5?3.14159:0;t.resetGlass=false}
 if(k.logs)put('fuel',{billet:{seed:3}},-5,.16,22.22).billet.burn=live?1-Math.min(1,k.coal/(k.potStart||Math.max(k.coal,20+woods[k.potKind][2]))):0;else clear('fuel')
 if(live){put('blaze',{firelick:true},-5,.19,22.22).size.y=k.blast?1.55:.96;put('glow',{'light/lamp':{intensity:4,range:3},color:[.81,.16,55]},-5,.53,21.85)}else{clear('blaze');clear('glow')}
 const available=availableNow()
 const show=inside&&!book&&available
 if(!show||L||k.work.held||k.care.pressed||!k.phase||t.discard?.phase!==k.phase||t.discard?.recipe!==r||time.now>=t.discard?.until)t.discard=null
 if(show){
  const touch=pointer.touch,wide=canvas.safeArea[3]<495||touch&&canvas.width>canvas.height
  const opts=[names[r],k.raised?'Drop':'Raise','Bellows',live?'Feed':'',k.phase?t.discard?'Discard?':'Empty':'']
  let action=-1
  for(let i=0;i<5;i++){
   const b=buttons[i]??(buttons[i]=spawn({press:{},style:'display:none'}))
   if(!opts[i]){if(b.style!=='display:none')b.style='display:none';continue}
   const text=(touch?'':'QFGHJ'[i]+'  ')+opts[i],layout=!touch?3:wide?2:1
   if(b.text!==text||b.layout!==layout||b.style==='display:none'){
    b.text=text;b.layout=layout
    const row=[0,2,3,1,4][i],col=[1,0,2,0,2][i]
    const slot=!touch?`left:calc(env(safe-area-inset-left) + 12px);top:calc(env(safe-area-inset-top) + min(24vh,205px) + ${row} * min(9vh,46px));width:min(25vw,152px);height:min(8.5vh,41px);`:wide?`bottom:calc(env(safe-area-inset-bottom) + ${i>=3?104:49}px);left:calc(50% + ${col-1.5} * min(18vw,128px));width:min(17vw,122px);height:49px;`:
     `left:calc(env(safe-area-inset-left) + 12px);top:calc(env(safe-area-inset-top) + ${(touch?184:148)+(touch?53:46)*row+(i===4?10:0)}px);width:136px;height:${touch?48:41}px;`
    b.style=`position:absolute;${slot}background:${i===4?t.discard?'#a62d24':'#702020':'#441b19f5'};border:1px solid #dab369;box-shadow:inset 0 0 0 3px #28110d66,0 2px 4px #170a0766;border-radius:4px;color:#ffe7ac;display:flex;align-items:center;justify-content:center;text-align:center;font:bold 14px Georgia,serif;&:active{background:#934029}`
   }
   if(action<0&&!L&&!k.work.held&&(b.press.pressed||k['pot'+i].pressed))action=i
  }
  const i=action
  if(i>=0&&i!==4)t.discard=null
  if(i===0){if(k.phase)say('Finish this batch first');else{k.recipe=(r+1)%names.length;sound(clank)}}
  if(i===4){
   if(!t.discard){t.discard={phase:k.phase,recipe:r,until:time.now+3};say('Tap again to discard '+names[r])}
   else{t.discard=null;t.lever={action:4,u:0,duration:1.75,finish:()=>{k.phase=0;k.sand=0;sound(pour)}}}
  }
  if(i>=1&&i<=3){
   if(i===2&&!live)say('Kindle the fire first')
   else if(i===3&&(!k.wood||k.coal>=140))say(k.wood?'Firebox full':'Gather wood')
   else{sound(i===2?air:clank);t.lever={action:i,u:0,duration:i===1?2.16:1.65,finish:()=>{if(i===1)k.raised=!k.raised;else if(i===2&&k.coal)k.blast=15;else if(i===3&&k.wood&&k.coal){k.potStart=(k.potStart||k.coal)+nextWood(k)[2];k.coal+=nextWood(k)[2];k.wood--}else return;sound(i===2?air:clank)}}}
  }
 }else for(const b of buttons)if(b.style!=='display:none')b.style='display:none'
 let pick=null,bestSprig=Infinity
 regrow(k,dt)
 for(let i=0;i<spots.length;i++){let [X,Z]=spots[i],h=i%6,cuts=i<24?k.cuttings:k.southCuts,slot=i<24?i:i-24;if(cuts[slot]){cuts[slot]=Math.max(0,cuts[slot]-dt);if(cuts[slot])continue}
 const id='herb'+i;put(id,{sierra:h},X,i>=24?column(X,Z):0,Z);let dist=Math.hypot(X-x,Z-z);if(dist<1.55&&available){
 const facing=Math.cos(Math.atan2(x-X,z-Z)-t.rotation.y)
 const score=dist-.83*facing
 if(score>=bestSprig)continue
 bestSprig=score;pick={at:[X,Z],targetY:.31+(i>=24?column(X,Z):0),dist,reach:1.56,title:herbs[h],tip:'Medicinal sprig · '+k.plants[h]+' held',label:'Pick',plant:h,duration:1.1,sound:pluck,fn:()=>{if(k.plants[h]>=255)return say(herbs[h]+' full');k.plants[h]++;clear(id);cuts[slot]=135;say(herbs[h]+' · '+k.plants[h]);}}}}
 if(x*x+z*z>3600&&available){const f=sprig(x,z,k);if(f){
 const o=f.o,kind=o.sierra,h=kind>10?kind-5:kind,stock=h<6?k.plants:k.wildStock,idx=h<6?h:h-6,measure=h===6?4:2
 return {at:[o.at.x,o.at.z],targetY:o.at.y+.36,dist:Math.hypot(o.at.x-x,o.at.z-z),reach:1.56,title:herbs[h],tip:'Wild sprig · '+stock[idx]+' held',label:'Pick',plant:kind,duration:1.1,sound:pluck,fn:()=>{
 const convert=h>=6&&stock[idx]>=1
 if(convert&&k.plants[measure]>=255)return say(herbs[measure]+' full · sprig left growing')
 if(!convert&&stock[idx]>=255)return say(herbs[h]+' full')
 if(!f.take())return say('Wait for regrowth')
 if(convert){stock[idx]--;k.plants[measure]++;say(herbs[h]+' · one '+herbs[measure]+' measure')}
 else{stock[idx]++;say(herbs[h]+' · '+stock[idx])}
 }}}}
 if(!available)return pick
 const water=Math.max(0,4-k.waterUsed),count='Water '+water+'/4',usesWater=base[r]==='Water'
 // Narrow aim keeps the bed, fire and pot accessible. Use the ordinary work gesture.
 function vessel(X,Y,Z,drink){
  const dist=Math.hypot(X-x,Z-z),sip=drink&&water>0
  if(dist>1.55||(x-X)*Math.sin(t.rotation.y)+(z-Z)*Math.cos(t.rotation.y)<.85*dist)return null
  return {at:[X,Z],targetY:Y,dist,reach:1.56,repeat:false,sound:pour,duration:sip?.94:1.36,
   label:sip?'Drink':'Refill',title:sip?'Cottage jug · '+count:'Spring water · '+count,
   tip:sip?k.fatigue?'One measure · +35 stamina':'Full stamina · water kept':'Fill to four measures',fn:()=>{
    if(sip){if(k.waterUsed>=4)return;if(!k.fatigue)return say('Full stamina · water kept');k.waterUsed++;k.fatigue=Math.max(0,k.fatigue-35);say('Refreshed · water '+(4-k.waterUsed)+'/4')}
    else{k.waterUsed=0;say('Spring water · 4/4')}
   }}
 }
 if(!inside)return z>15.5&&z<17.6&&x> -7.6&&x< -4.45?vessel(-6.04,.65,17.24,true)||pick:pick
 const [u,v]=pairs[r],hint=Math.round(k.temp)+'° / '+goal+'° · '+Math.ceil(k.coal)+'s fuel',need=!k.plants[u]?u:!k.plants[v]?v:-1
 function job(label,title,tip,duration,sound,fn,X=-5,Y=1,Z=22.22){return {label,title,tip,duration,sound,fn,targetY:Y,at:[X,Z],dist:Math.hypot(X-x,Z-z),reach:3.8,brew:true}}
 if(L){const i=L.action;return {...job(i===1?'Wind':i===2?'Pump':i===4?'Empty':'Stoke',i===1?'Turn the windlass':i===2?'Work the bellows':i===4?'Empty the pot':'Feed the coals',hint,100,clank,()=>{},i===2?-5.74:-5,i===1?1.98:i===2||i===4?1:.32,i===1?21.36:i===2?21.72:22.22),auto:L.u,theta,press}}
 if(k.waterUsed){const jar=vessel(-6.92,.85,19.75,false);if(jar)return jar}
 if(!k.logs)return job('Stack','Lay '+nextWood(k)[0],k.wood?herbs[u]+' + '+herbs[v]:'Bring a billet',1.34,clank,()=>{if(k.wood){k.wood--;k.potKind=k.pileKind[k.wood];k.logs=1}else say('Gather wood first')},-5,.23)
 if(!live)return job('Kindle','Strike flint · blow','Hold to catch the tinder',6,air,()=>k.potStart=k.coal=20+woods[k.potKind][2],-5,.26)
 if(!k.phase&&usesWater&&!water)return {at:[-6.92,19.75],dist:Math.hypot(x+6.92,z-19.75),reach:4.2,title:'Out of water',tip:'Face blue jar by shed door',label:'Find',targetY:.85,duration:.35,repeat:false,sound:glass,fn:()=>say('Step up to the blue jar · hold Refill')}
 if(!k.phase)return job('Pour',(usesWater?count:base[r])+' · '+names[r],herbs[u]+' + '+herbs[v],1.1,pour,()=>{if(need>=0)say('Pick '+herbs[need]);else{if(usesWater){if(k.waterUsed>=4)return;k.waterUsed++}k.phase=1;k.spoilt=false;k.sand=0}})
 if(k.phase===1)return job('Grind','Crush '+herbs[u],hint,2.3,grind,()=>{k.plants[u]--;k.phase++},-3.94,1.14,22.08)
 if(k.phase<4)return job('Add',herbs[k.phase===2?u:v],hint,1.22,pluck,()=>{if(k.phase===3)k.plants[v]--;k.phase++},-5,pot.at.y+.42)
 if(k.phase===4)return job('Turn',goal<60&&!k.raised?'Raise before turning':k.temp>goal+7?'Cool before turning':'Turn the hourglass',hint,1.42,glass,()=>k.phase++,-3.44,1.1,22.12)
 if(k.phase===5)return job('Stir',(k.temp<goal-7?k.raised&&goal>60?'Drop pot':goal>80&&!k.blast?'Bellows':'Wait':k.temp>goal+7?'Raise pot':'Steeping')+' · '+Math.floor(k.sand)+'/10','Stir optional · '+hint,.87,pour,()=>{},-5,pot.at.y+.39)
 const yieldCount=k.spoilt?1:2,full=k.dose[r]+yieldCount>255
 return job(r===1?'Distil':'Bottle',names[r],full?'Use a dose first · batch kept':k.spoilt?'Too hot · one dose':'Clear · two doses',2.05,glass,()=>{if(k.dose[r]+yieldCount>255)return say('Flasks full · batch kept');k.dose[r]+=yieldCount;k.phase=0;k.sand=0;say(names[r]+' · '+k.dose[r]+' in satchel');page.moment('A keeper’s first '+names[r],5,2)},r===1?-6.46:-5,1.24)
}
