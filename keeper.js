import {plant} from './porter.js'
import {capture} from './hold.js'
import {stowForBed} from './stride.js'
import {remember,strength,slumber} from './siesta.js'
import {roadside} from './life.js'
import {replayContact} from './cells.js'
import {crossing} from './verge.js'
import {boots,turnEarth} from './tread.js'
import {underfoot,wheelPace,immersion} from './footingWeather.js'
import {ford,splash} from './wade.js'
import {roads} from "./circuit.js"
import {stride} from "./stride.js"
import {preparation,goalText,pounds,account,ledger,convoy} from "./register.js"
import {botica,injury} from './distil.js'
import {fields} from './simples.js'
import {stroke} from './stroke.js'
import {wool} from './wool.js'
import {drawFire} from './fireside.js'
import {homestead,chores,gateWay} from './homestead.js'
import {change} from 'lib/land'
import {sound} from 'lib/sound'
import {hand} from 'lib/hands'
import {climate,forecast} from './weather.js'
import {bedtime,hud,readBook} from './missal.js'
room.solo=true
import {rackSlot,timberFields} from './timber.js'
import {review} from './jobs.js'
import {inspect} from './inspect.js'
export const schema={jobsKey:'button',inspectKey:'button',...timberFields,awakeTime:"f32",dayLoads:"u16",sleepRank:"u8",traceKey:'button',eastYard:"bool",readKey:'button',fontKey:'button',sizeKey:'button',parishKey:'button',boticaKey:'button',flipKey:'button',guideKey:'button',linenSpent:'u8',rolls:'u8',linenStep:'u8',dryTime:'f32',sheetKey:'button',inventoryKey:'button',backLeaf:'button',upLeaf:'button',downLeaf:'button',selectLeaf:'button',routes:'button',pouchKey:'button',toggleRun:'button',before:'button',after:'button',treatKey:'button',closeKey:'button',row0:'button',row1:'button',row2:'button',row3:'button',row4:'button',row5:'button',row6:'button',row7:'button',row8:'button',flask0:'button',flask1:'button',flask2:'button',flask3:'button',pot0:'button',pot1:'button',pot2:'button',pot3:'button',pot4:'button',dash:'button',fatigue:'f32',boons:'f32[4]',rushing:'bool',...fields,...account,visits:'u16',season:'u8',rigX:'f32',rigZ:'f32',guided:'bool',work:'button',care:'button',book:'button',day:'u8',stage:'u8',cut:'u8',fill:'u8',edge:'f32',pick:'f32',speed:'f32',clog:'bool',drop:'f32',v:'f32',bump:'bool',cloth:'bool',clean:'bool',carried:'thing',gateOpen:'bool',hinge:'f32',wood:'u8',heat:'f32',felled:'u32',taken:'u32',chopSide:'f32[12]',chops:'u8[12]',sprout:'f32[12]',rested:'f32',mended:'u8',warmth:'f32',wetness:'f32',powder:'f32',hutOpen:'bool',shutters:'u8',swing:'f32[2]',sill:'f32[6]',hutHinge:'f32',laid:'u8',firing:'bool',fuelKnown:'bool',spent:'f32[3]',ash:'f32',flameAge:'f32'}
export const starts={jobsKey:'KeyO',inspectKey:'KeyN',traceKey:'KeyJ',readKey:'KeyA',fontKey:'KeyF',sizeKey:'Equal',parishKey:'KeyJ',boticaKey:'KeyH',flipKey:'BracketRight',guideKey:'KeyL',sheetKey:'KeyK',inventoryKey:'KeyI',backLeaf:['BracketLeft','PadB'],upLeaf:['ArrowUp','PadUp'],downLeaf:['ArrowDown','PadDown'],selectLeaf:['Enter','PadA'],routes:'KeyM',pouchKey:'KeyP',toggleRun:'KeyT',before:['PageUp','PadLB'],after:['PageDown','PadRB'],treatKey:'KeyU',closeKey:'Backspace',row0:'Digit1',row1:'Digit2',row2:'Digit3',row3:'Digit4',row4:'Digit5',row5:'Digit6',row6:'Digit7',row7:'Digit8',row8:'Digit9',flask0:'KeyZ',flask1:'KeyX',flask2:'KeyC',flask3:'KeyV',pot0:'KeyQ',pot1:'KeyF',pot2:'KeyG',pot3:'KeyH',pot4:'KeyJ',dash:'ShiftLeft',work:['KeyE','PadX','Mouse0'],care:['KeyR','PadB','Mouse2'],book:['KeyB','PadY'],edge:100,pick:100,speed:1,clog:true,wood:2}
// Fictional wills. Compass uses -Z as north. Depth, mass and tool loads are design choices, not documented measurements.
export const cases=[['Inés Martín',14,-5.45,56,'A weaver. Leave a taper by her head.'],['Mateo Gil',18,-5.45,81,'Clear the east drain before opening ground.'],['Sancha Ruiz',14,4.45,64,'Her family has leave to reuse this plot.'],['Don Hernando',18,4.45,89,'A long vigil. Assist the visiting surgeon.']]
const ruts=[[-.45,5.06],[.45,5.06],[-.45,6.61],[.45,6.61]]
const desk=[1.85,-7.15],shop=[-8,4.6],chest=[-8,-4],gate=[0,-5.95],ditch=[7.9,-4]
const dig='cdn/sfx-iron-spade-chopping-gritty-earth-crunch-gravel-short-thump.mp3',rope='cdn/sfx-taut-hemp-rope-straining-wood-creak-short.mp3',linen='cdn/sfx-heavy-linen-cloth-shuffle-and-fold.mp3',steel='cdn/sfx-steel-blade-grinding-on-hone-two-scrapes.mp3',bell='cdn/sfx-resonant-heavy-medieval-single-church-bell-toll-long-outdoor-echo.mp3',fall='cdn/sfx-heavy-shovelful-dirt-stones-tumbling-dull-thump.mp3',fire='cdn/sfx-flint-steel-short-metallic-scrape-spark.mp3',paper='cdn/sfx-thick-paper-page-turned.mp3',chink='cdn/sfx-metal-pick-chips-rock-dull-clank.mp3',water='cdn/sfx-water-splashes-in-stone-gutter.mp3',frost='cdn/sfx-one-bootstep-in-crunchy-snow.mp3'
let lastLight=0
let progress=0,key='',msg='',until=0,paused=false,stepMeter=0,grip=0,lastPull=0,bookOpen=false,waitRelease=false,cx=0,cz=0,cvx=0,cvz=0
const fx=(s,g=.52,r=1)=>sound(s,null,{gain:g,rate:r})
function say(s,span=2.3){msg=s;until=time.now+span}
const pieces=new Map()
// Adopt only the three exact prototype pieces still present in the original solo build.
let inherited=false,oldPieces=new Set(),returnLook=false
function adopt(){if(inherited)return;inherited=true;for(const p of having('passable','at')){
 if(!p.passable||p.watchpiece||p.at.space!==1)continue
 const tag=p.yard===3&&Math.abs(p.at.x-7.9)<.01&&p.at.z===-4?'block':p.at.x===0&&Math.abs(p.at.z+5.95)<.01?(p.relics?.kind===3?'bier':p.relics?.kind===1?'shroud':''):''
 if(tag&&!pieces.has(tag)){pieces.set(tag,p);oldPieces.add(p)}
}}

function put(id,val,x,y,z,add={}){let t=pieces.get(id);if(t===undefined||t.at===undefined){t=spawn({watchpiece:true,at:[1,x,y,z],size:[1,1,1],rotation:[0,0,0],passable:true, ...val,...add});pieces.set(id,t)}return t}
function clear(id){let t=pieces.get(id);if(t!==undefined){if(oldPieces.has(t)){t.at=[1,id==='block'?7.9:0,-32,id==='block'?-4:-5.95];return}if(t.at!==undefined)destroy(t);pieces.delete(id)}}
function kit(t,k,j,x,z,working,dt){
 const kind=j.tool
 if(k.carried?.worn!==undefined){destroy(k.carried);k.carried=null}
 if(grip!==kind){grip=kind;hand(t,'right',kind?'fist':null)}
 stroke(t,k,j,working,j.auto??(working?progress:0),put,clear)
}
const rampWork=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function details(t,k,j,u,working,x,z,dt){
 const n=j.label,p=t.at,a=t.rotation.y,S=Math.sin(a),C=Math.cos(a),s=k.stage,arc=Math.sin(u*Math.PI),r=rampWork(u),bench=n==='Hone'||n==='Clean'
 const wheel=put('wheel',{relics:{kind:11}},-8,1,4.852)
 if(bench&&working)wheel.rotation.x=4*Math.PI*u;else if(wheel.rotation.x)wheel.rotation.x=0
 if(bench&&u){const blade=put('service',{relics:{kind:4}},-8,1.25,4.85);blade.relics.kind=u<.5?4:7;blade.at=[1,-8,1.27+.08*Math.abs(Math.sin(2*Math.PI*u)),5.84+.035*Math.sin(12*u)];blade.rotation.x=1.57}else clear('service')
 if(!j.road&&n==='Read'&&u){const pg=put('paper',{yard:13},1.85,1,-7.15);pg.rotation.z=3.12*r}else clear('paper')
 if(s===1&&u&&n==='Mark'||s===16&&u&&n==='Drape'){const mark=s===1,w=Math.max(.02,r),o=put('spread',{yard:1},0,0,0);o.yard=mark?1:9;o.size.x=w;o.at=[1,(mark?x:14)-(mark?1.24:.91)*(1-w),mark?.16*(1-r):.205+.09*arc,mark?z:-5.45]}else clear('spread')
 if(s===2&&n==='Loosen'&&u>.42||s===3&&!k.cut){let o=put('fracture',{yard:14},x,.012,z);o.size.x=o.size.z=s===3?1:rampWork((u-.42)*5)}else clear('fracture')
 if(n==='Clear'&&k.clog){let b=put('block',{yard:3},7.9,0,-4);b.at=[1,7.9+.91*r,.44*arc,-4];b.rotation.z=-r}
 if(s===13&&n==='Light'&&u){let m=put('plant',{relics:{kind:6}},x-1.13,0,z);m.at.y=.01+.31*(1-rampWork(u*2));m.rotation.z=.31*(1-rampWork(u*2));let wick=put('wick',{yard:4},x-.95,.15,z+.23);wick.yard=u>.84?5:4}else{clear('plant');clear('wick')}
 const bones=s===4&&n==='Gather'&&u>.3&&!j.bundle||s===5
 if(bones){let v=s===5?1-rampWork(u):rampWork((u-.27)*1.4),o=put('parcel',{yard:12},0,0,0);o.yard=12;o.rotation.y=a;o.at=[1,j.at[0]*(1-v)+(p.x-.64*S)*v,(s===5?.83:-.41)*(1-v)+(p.y+.16)*v,j.at[1]*(1-v)+(p.z-.64*C)*v]}else clear('parcel')
 const lift=j.bundle&&working&&u>.24&&!k.armful,held=k.armful||(lift?j.bundle:0)
 t.haul=held
 if(held||t.hadBundle){for(let i=0;i<6;i++){
  let key='armSplit'+i;if(i>=held){clear(key);continue}
  let v=lift?rampWork((u-.24)*1.4):1,off=(i%3-1)*.144,d=.755+off
  let o=put(key,{billet:{}},0,0,0);o.billet.seed=(lift?j.seedWood:k.armSeed)+i;o.billet.wood=lift?j.species:k.armKind
  o.at=[1,(lift?j.at[0]*(1-v):0)+(p.x-d*S)*v,(lift?j.targetY*(1-v):0)+(p.y+.20+.142*Math.floor(i/3))*v,(lift?j.at[1]*(1-v):0)+(p.z-d*C)*v];o.rotation=[.18*i,a+.053*Math.sin(i*9),.04*Math.sin(i)]
  if(n==='Stow'&&working&&i===held-1&&k.wood<10){const [X,Y,Z,A]=rackSlot(k.wood),q=rampWork((u-.07)/.84)
   o.at.x+=(X-o.at.x)*q;o.at.y+=(Y-o.at.y)*q+.136*Math.sin(q*Math.PI);o.at.z+=(Z-o.at.z)*q
   o.rotation.x*=1-q;o.rotation.z*=1-q;o.rotation.y+=Math.atan2(Math.sin(A-o.rotation.y),Math.cos(A-o.rotation.y))*q
  }
 }t.hadBundle=held}
 if(!t.benchJar?.at){for(const pot of having('relics','at'))if(pot.relics.kind===9&&Math.abs(pot.at.x+7.82)<.01&&Math.abs(pot.at.z-4.08)<.01){t.benchJar=pot;break}}
 if(t.benchJar?.at){let h=s===7||n==='Collect'&&u?-4:.738;if(Math.abs(t.benchJar.at.y-h)>.01)t.benchJar.at.y=h}
 if(n==='Rest'&&!me.reduceMotion)t.restDip=.36*arc*arc;else if(t.restDip)t.restDip*=Math.exp(-dt*9)

 if(n==='Tamp'&&u>.56&&u<.93){for(let i=0;i<7;i++){const q=(u*5+i*.143)%1,d=.74+.15*q,b=put('pour'+i,{relics:{kind:10}},0,0,0);b.at=[1,(p.x-S*d+.16*C*Math.cos(i*4))*(1-q)+j.at[0]*q,.08+(p.y-.04)*(1-q*q),(p.z-C*d-.16*S*Math.cos(i*4))*(1-q)+j.at[1]*q];b.size=[.13,.11,.13]}}else if(t.pouring){for(let i=0;i<7;i++)clear('pour'+i)}
 t.pouring=n==='Tamp'&&u>.56&&u<.93
 if(n==='Collect'&&u){const jar=put('takePot',{relics:{kind:9}},-7.82,.74,4.08);jar.at=[1,-7.82,.738+.28*r,4.08]}else clear('takePot')
 if(n==='Tamp'&&u>.82){const pad=put('packer',{wares:7},j.at[0],0,j.at[1]);pad.at.y=.11+.16*Math.abs(Math.sin((u-.72)*22));pad.size=[.41,.11,.4]}else clear('packer')
}
function plot(k,x,z,dt,t,careStroke){const n=k.day,s=k.stage,winter=n>=4&&climate(16,-.5).snow>.04
 if(k.clog){const pool=put('pool',{yard:11},7.9,.02,-4);const width=.4+1.6*climate(7.9,-4).wet;if(Math.abs(pool.size.x-width)>.002)pool.size.x=width}else clear('pool')
 // Refresh stationary props on transitions; keep all carried objects live.
 const state=["east",n,s,k.mended,k.cloth,k.clog,k.cut,k.fill,k.visits,k.season,winter,n>=4?careStroke:0,k.drop].join(':')
 const idle=s!==4&&s!==8&&s!==7&&s!==9&&s!==18
 if(idle&&t.lastPlot===state){
  if(n<4&&s<10){
   if(t.at.z>7||t.at.z< -6.8)return
   for(const side of [-1,1]){const bearer=pieces.get(side<0?'westman':'eastman');if(bearer?.at)bearer.rotation.x=-.06+.019*Math.sin(time.now*1.34+side)}
  }
  return
 }
 t.lastPlot=state
 for(let i=0;i<n;i++){const [,a,b]=cases[i];const marker=put('cross'+i,{relics:{kind:6}},a-1.13,.01,b),needs=n>=4&&i===k.visits%4&&k.season!==(winter?2:1)
 marker.at=[1,a-1.13,.01,b];marker.rotation.z=needs&&!winter?.24*(1-careStroke):0
 if(needs&&winter){let cap=put('drift'+i,{yard:10},a-1.13,.01,b);cap.size.x=Math.max(.01,1-careStroke)}else clear('drift'+i);put('candle'+i,{yard:5},a-.95,.15,b+.23,{color:[.81,.16,61],'light/lamp':{intensity:.65,range:1.6,castShadow:false}}).at=[1,a-.95,.15,b+.23]}
 for(let i=0;i<4;i++){
  const patch=put('rut'+i,{wares:5},ruts[i][0],0,ruts[i][1]);patch.wares=k.mended&(1<<i)?6:5
 }
 if(s===17){put('trug',{wares:1},x-.63,.018,z-1.1);put('remnant',{relics:{kind:10}},x,0,z-1.16,{size:[.99,.67,.75]})}else{clear('trug');clear('remnant')}
 if(s===18){const trug=put('load',{wares:2},x,0,z),turn=t.rotation.y,up=mainCamera?.rotation.x||0,yaw=turn-.194,bob=0
  trug.at=[1,t.at.x-.68*Math.sin(yaw),t.at.y+.136+bob,t.at.z-.68*Math.cos(yaw)];const pour=Math.min(1,Math.max(0,(careStroke-.18)*2));trug.rotation=[-.08-1.43*pour,turn,bob];trug.at.y+=.105*pour
  if(pour>.98)trug.wares=1;else trug.wares=2
 }else clear('load')

 if(k.cloth)put('veil',{yard:9},14,.205,-5.45)
 if(k.clog&&!careStroke)put('block',{yard:3},ditch[0],0,ditch[1]).at.y=0;else if(!k.clog)clear('block')
 if(n<4&&s>=2&&s<14)put('line',{yard:1},x,0,z);else clear('line')
 if(s===4&&careStroke<.3)put('bones',{yard:7},x,-.47,z);else clear('bones')
 if(n<4&&s>0&&s<14){let f=Math.max(.01,k.cut/10-k.fill/5);if(k.cut&&f>.02){const heap=put('spoil',{relics:{kind:10}},x,0,z-1.44);heap.size=[2.74,.15+1.75*f,1.47];heap.at.y=.1*f}else clear('spoil')}else clear('spoil')
 if(n===3&&s===7){
  let u=Math.min(1,careStroke*1.45),a=t.rotation.y,off=.66*Math.sin(a),side=.66*Math.cos(a)
  let doc=put('visitor',{bearer:1},-.72,0,-6.89);doc.rotation.y=3.08;doc.rotation.x=-.14*Math.sin(Math.PI*u);doc.at.z=-6.89+.14*u
  let jar=put('herbs',{relics:{kind:9}},0,0,0)
  jar.at=[1,(t.at.x-off)*(1-u)-.66*u,(t.at.y+.23)*(1-u)+.94*u+.12*Math.sin(u*Math.PI),(t.at.z-side)*(1-u)-6.36*u]
  let palm=put('passHerbs',{bearer:3},0,0,0);palm.at=[1,jar.at.x+.07,jar.at.y-.055,jar.at.z+.04];palm.rotation.y=a
 }else{clear('visitor');clear('herbs');clear('passHerbs')}
 if(n===3&&s===7&&careStroke>.65){let tie=put('tie',{yard:12},0,.8,gate[1]);tie.size=[.14,.2,2.3*(1-careStroke)+.4]}else clear('tie')
 if(n>=4||s===12||s===13||s===17||s===18){clear('westman');clear('eastman')}
 if(n>=4){clear('bier');clear('shroud');return}
 let br=put('bier',{relics:{kind:3}},gate[0],.56,gate[1]);if(s===12&&k.fill>=2||s===13||s===17||s===18){clear('shroud');br.at=[1,0,.56,gate[1]];return}
 let bd=put('shroud',{relics:{kind:1}},0,.57,gate[1]);bd.relics.kind=n===3&&s<8?2:1
 let y=.56+(s===8?.32*rampWork(careStroke):0)
 if(s===9){if(!k.guided){cx=k.rigX=t.at.x-Math.sin(t.rotation.y);cz=k.rigZ=t.at.z-Math.cos(t.rotation.y);k.guided=true}else{cx=k.rigX;cz=k.rigZ}
 let mass=cases[n][3],w=92/mass;let dx=t.at.x-Math.sin(t.rotation.y)*1.08-cx,dz=t.at.z-Math.cos(t.rotation.y)*1.08-cz
 if(careStroke>0){dx=x-cx;dz=z-cz;w=1.5}
 let h=Math.min(.04,dt);cvx+=(dx*w*32-8*cvx)*h;cvz+=(dz*w*32-8*cvz)*h;cx=Math.max(-8.25,Math.min(19.45,cx+cvx*h));cz=Math.max(-7.85,Math.min(7.55,cz+cvz*h));k.rigX=cx;k.rigZ=cz;t.strides=(t.strides||0)+Math.hypot(cvx,cvz)*h;y=.88+.013*Math.sin(t.strides*6);br.rotation.z=Math.min(.064,Math.max(-.064,-cvx*.021));bd.rotation.z=br.rotation.z
 }else{cvx=cvz=0;cx=0;cz=gate[1];br.rotation.z=bd.rotation.z=0}
 const rigging=s===9?rampWork((careStroke-.36)/.64):0
 br.at=[1,cx,y-.32*rigging,cz+1.36*rampWork((rigging-.16)/.64)];bd.at=[1,cx,y+.01+.12*Math.sin(Math.PI*rigging)-.41*rampWork((rigging-.62)/.38),cz]
 if(s!==12&&s!==13)for(const side of [-1,1]){
  let bearer=put(side<0?'westman':'eastman',{bearer:side<0?1:2},0,0,0)
  if(s===8||s===9){
   const angle=br.rotation.z,arm=side*1.215
   const bx=br.at.x+arm*Math.cos(angle)+.075*Math.sin(angle)+side*.379,bz=br.at.z
   const rail=br.at.y+arm*Math.sin(angle)-.075*Math.cos(angle)
   bearer.at=[1,bx,0,bz];bearer.rotation=[0,side*Math.PI/2,0];bearer.size=[1,1,1]
   plant(bearer,side,bx,bz,rail,dt)
  }else{
   if(bearer.porter){delete bearer.porter;bearer.feet=null}
   const rig=s===10||s===11
   bearer.at=[1,(rig?x:cx)+side*(rig?1.58:1.61),.003,(rig?z:cz)+(rig?0:-.25)]
   bearer.rotation=[rig?-.11:-.06+.019*Math.sin(time.now*1.34+side),side*(rig?1.57:2),0]
   bearer.size=[1,rig?1:.96,1]
  }
 }
 if(rigging>.08){const ropes=put('sling',{yard:6},cx,y,cz);ropes.at=[1,cx,bd.at.y,cz];ropes.size.y=.41*rigging}
 if(s>=10&&s<=13){bd.at=[1,x,.48-k.drop,z];br.at=[1,x,.56,z+1.36];if(s===10||s===11){const sling=put('sling',{yard:6},x,.48-k.drop,z);sling.at=[1,x,.48-k.drop,z];sling.size.y=Math.max(.25,(k.drop+.30)/.74)}else clear('sling')}

}
function throwEarth(x,y,z,back,wet){const gust=climate(x,z);for(let j=0;j<5;j++){const a=back?-1:1,r=.08+Math.random()*.11;spawn({at:[1,x+Math.random()*.42-.21,y+.04,z],size:[r,r,r],relics:{kind:10},rotation:[0,0,Math.random()*3],velocity:[Math.random()-.5+.055*gust.windX,1.05+Math.random()-.28*wet,-a*(.25+Math.random()*.37)+.055*gust.windZ],'physics/body':{shape:'ball',mass:r*6*(1+wet),friction:.66+wet*.24,restitution:.19-wet*.16,mask:2147483647},matter:'earth',ends:time.now+1.35})}}
const cutMinimum=6,fillMinimum=4
function strokeWear(cut,wet,cold){return cut?4+.75*wet+1.2*cold:2.8+wet}
function task(t,k,p,bench=false){let s=k.stage,n=k.day,[name,x,z,mass,wish]=cases[Math.min(n,3)],grave=[x,z],soil=climate(x,z),wet=soil.wet,cold=soil.snow
 const d=(q)=>Math.hypot(q[0]-t.at.x,q[1]-t.at.z)
 const job=(label,at,title,tip,duration,sound,fn,tool=0,reach=2.28)=>({label,at,title,tip,duration,sound,fn,tool,reach,dist:d(at)})
 const go=(v,line)=>{k.stage=v;if(line)say(line)}
 const polish=()=>job(!k.clean?'Clean':'Hone',shop,!k.clean?'Clean the blades':'Hone both edges',!k.clean?'Scrape soil off under the tiled roof':'Turn the stone against the iron',1.36,steel,()=>{if(!k.clean){k.clean=true;say('Iron clean · hone next')}else{k.edge=100;k.pick=100;k.clean=false;say('Both edges restored')}})
 if(bench||k.clean)return polish()
 if(n>=4){
  const i=k.visits%4,[who,gx,gz]=cases[i],winter=climate(16,-.5).snow>.04
  if(k.season===(winter?2:1))return job('Visit',[gx,gz],'Four candles burning','Family returns '+(winter?'after thaw':'in winter'),.6,linen,()=>say(who+' · at rest',3))
  return job(winter?'Brush':'Mend',[gx-1,gz],who+' · family request',winter?'Brush snow from the marker':'Straighten the leaning cross',1.8,winter?frost:rope,()=>{k.visits=(k.visits+1)%10000;k.season=winter?2:1;say(who+' · tended',3)})
 }
 if(s===0)return job('Read',desk,name+' · optional will',wish,.38,paper,()=>go(n===1?15:n===2?16:1,wish))
 if(s===15||s===3&&k.clog&&wet>.72&&n>0)return job('Clear',ditch,'Clear the drain','Pull branches off the east gutter',1.24,water,()=>{k.clog=false;if(s===15)go(1);say('Runoff diverted')})
 if(s===16)return job('Drape',[14,-5.45],'Return to Inés Martín','Lay her daughter’s feast-day linen',.88,linen,()=>{k.cloth=true;go(1,'The weaver remembered')})
 if(s===1)return job('Mark',grave,'Set out the plot','Stretch cord east to west',.79,rope,()=>go(2,'West end · head of grave'))
 const pickCost=10+6*cold
 if(s===2&&k.pick<pickCost||s===3&&k.edge<cutMinimum||s===12&&k.edge<fillMinimum)return polish()
 if(s===2)return job('Loosen',grave,'Break the crust',cold>.3?'Frozen soil · mattock':'Mattock · loosen the top layer',1.03+cold*.7,chink,()=>{if(k.pick<pickCost)return;k.pick=Math.max(0,k.pick-pickCost);go(3,'Crust broken')},7)
 if(s===3){let depth=Math.floor(k.cut/2)*.25,b=k.cut%2?1:-1,load=6+3.8*wet+2*cold
 return job('Dig',grave,'Open the grave  ·  '+k.cut+'/10',(b<0?'West':'East')+' half · '+load.toFixed(1)+' kg · several lifts',(.55+load*.037)*(1.31-k.edge*.0047),dig,()=>{turnEarth(x+b*.5625,z,1.1875,1.125);change(1,x+b*.5625,-depth/2,z,[1.1875,depth+.5,1.125],null,false);k.edge=Math.max(0,k.edge-strokeWear(true,wet,cold));k.cut++;if(k.cut===4&&n===2)go(4,'Earlier remains · stop digging');else if(k.cut===10)go(n===3?6:8,'Both ends level · 1.25 m');else say((.25*Math.floor(k.cut/2)).toFixed(2)+' m deep · '+(k.cut%2?'west cut':'both ends'),.72)},4)}
 if(s===4)return job('Gather',grave,'Gather the old bones','The priest has ordered their removal',1,linen,()=>go(5,'Carry them to the stone chest'))
 if(s===5)return job('Lay in',chest,'Return the bones','Ossuary · west wall',1.05,fall,()=>go(3,'Resume digging'))
 if(s===6)return job('Collect',shop,'Assist the surgeon','Fetch the pot of aromatics',.76,linen,()=>go(7,'For the long vigil only'))
 if(s===7)return job('Assist',gate,'Exceptional embalming','Pass the herbs · tie the outer cloth',2,linen,()=>go(8,'The surgeon’s work is finished'))
 if(s===8)return job('Lift',gate,'Take the bier',mass+' kg · guide the bearers',.92,rope,()=>{k.guided=true;k.rigX=cx=0;k.rigZ=cz=gate[1];go(9,'Walk slowly to the grave')})
 if(s===9)return job('Rig',grave,'Align the bier',mass+' kg · hold to guide and rig',1.42,rope,()=>{k.guided=false;go(10,'Release to brake · land gently',3);k.v=0;k.drop=0},0,2.47)
 if(s===10)return job('Lower',grave,'Ease the ropes',(k.v>.76?'Brake now':'Safe ≤ 0.84')+' · '+k.v.toFixed(2)+' m/s',1,rope,()=>{})
 if(s===11)return job('Check',grave,'A hard landing','Check both slings before withdrawing',1.35,rope,()=>go(12))
 if(s===12)return job('Fill',grave,'Return the earth  ·  '+k.fill+'/5','Pack the spoil in layers',.74+.22*wet+.22*cold,fall,()=>{let y=-1.25+k.fill*.25;turnEarth(x,z,2.375,1.25);change(1,x,y+.0625,z,[2.375,.375,1.25],'loam',false);k.fill++;k.edge=Math.max(0,k.edge-strokeWear(false,wet,cold));if(k.fill===5){change(1,x,-.03125,z,[2.25,.4375,1.0625],'loam',false);go(17,'Crown raised · basket by the cut')}} ,4)
 if(s===17)return job('Scoop',[x-.3,z-1.14],'Gather the surplus','Leave the crown to settle',1.12+wet*.32,dig,()=>go(18,'Take the earth to the rutted path'),4,2.55)
 if(s===18){const rut=ruts[n];return {...job('Tamp',rut,'Pack the path','Inside the gate · '+(13+4*wet).toFixed(1)+' kg',1.18+.21*wet,fall,()=>{
   k.mended|=1<<n
   turnEarth(rut[0],rut[1],.53,1.23);change(1,rut[0],-.11,rut[1],[.53,.3125,1.23],'loam',false)
   for(let i=0;i<6;i++)spawn({at:[1,rut[0],.22,rut[1]],size:[.112,.097,.117],relics:{kind:10},velocity:[Math.random()-.5,-.35,(Math.random()-.5)*2],'physics/body':{shape:'ball',mass:.41,mask:2147483647},ends:time.now+1.15})
   go(13,'Firmer in rain · return to the grave')
  },0,1.92),targetY:.06}}
 return job('Light',grave,'Set cross and taper','Keep the will of '+name,1,fire,()=>{sound(bell,[1,-1,6,-10],{gain:.72,rate:.88});page.moment(n===3?'Four lights at San Bartolomé':'A candle for '+name,7,4);if(n===3)t.watchUntil=time.now+9;if(k.linenSpent)k.linenSpent--;k.day++;k.assigned=1;k.stage=k.cut=k.fill=k.drop=k.v=0;k.bump=false;k.clog=k.day===1;k.season=0;say(name+'  ·  at rest',4)})
}
// Repair impossible combinations at the boundary, before indexing the wills or the ledger.
// Valid partial work is left untouched. Never infer receipts or write replacement graves.
function validateParishState(k){
 if(!(k.pick>=0&&k.pick<=100))k.pick=k.pick>100?100:0
 if(!(k.edge>=0&&k.edge<=100))k.edge=k.edge>100?100:0
 if(k.wildCount>128)k.wildCount=128
 if(k.day>4)k.day=4
 if(k.stage>18||k.stage===14||k.day===4&&k.stage)k.stage=0
 const s=k.stage
 if(s===0||s===1||s===2||s===15||s===16){if(k.cut)k.cut=0}
 else if(s===4||s===5){if(k.cut!==4)k.cut=4}
 else if(s===3){if(k.cut>=10)k.cut=9}
 else if(k.cut!==10)k.cut=10
 const fill=s===12?Math.min(4,k.fill):s===17||s===18||s===13?5:0
 if(k.fill!==fill)k.fill=fill
 if(!(k.drop>=0&&k.drop<=1.73))k.drop=0
 if(!(k.v>=0&&k.v<=1.6))k.v=0
 if(k.burials>65536)k.burials=65536
 if(k.route>=roads.length){k.route=0;k.met=false}
 if(k.cart>3)k.cart=0
 if(k.assigned>2)k.assigned=0
 const max=Math.min(k.cart===3?4:k.cart===2?2:1,65536-k.burials)
 if(k.phaseRoad>7||!max&&k.phaseRoad)k.phaseRoad=0
 if(k.phaseRoad===3&&!k.freight)k.phaseRoad=2
 if(k.phaseRoad>=4&&!k.received)k.phaseRoad=0
 if(k.freight>(k.phaseRoad===3?max:0))k.freight=k.phaseRoad===3?max:0
 // Once handed over, the signed count belongs to the yard, not the rig.
 // Still clamp by the manifest, largest legal load and available plots.
 const signed=k.manifest>0&&k.manifest<=4?k.manifest:0
 const held=k.phaseRoad>=4?Math.min(signed||max,65536-k.burials):0
 if(k.received>held)k.received=held
 if(k.manifest>4)k.manifest=k.received
 if(k.phaseRoad&&k.assigned===2)k.assigned=1
 if(!(k.sink>=0&&k.sink<1)||k.phaseRoad!==5&&k.sink)k.sink=0
 if(k.rite>(k.phaseRoad===5?2:k.phaseRoad===1||k.phaseRoad===3?1:0))k.rite=0
}
// Route back through openings, not across the parish or the banks.
function chapelWay(p,job){
 const a=Math.abs(p.x),z=p.z
 if(p.x> -10.5&&p.x<21.5&&z<9.1&&z> -9.6){
  const east=job.at[0]>11
  if((east&&p.x<11.8||!east&&p.x>10.2)&&job.dist>job.reach){
   const x=east?12.4:9.6
   return {at:[x,-.5],title:'East gate · Camposanto',tip:(east?'Enter':'Leave')+' the cemetery · '+job.label,label:'Walk',reach:0,dist:Math.hypot(x-p.x,z+.5)}
  }
  return job
 }
 let at,title
 if(z< -9.6&&a<15){at=[Math.sign(p.x||1)*16,Math.min(-11.5,z)];title='Skirt the chapel'}
 else if(z<25&&(a>14||z< -9.6||z<9&&a>=10.5)){
  at=[Math.sign(p.x||1)*Math.max(23,Math.min(a,55)),37];title='Round the parish'
 }else if(z>37.9||z>24&&a>1){at=[0,37];title='Join the south lane'}
 else if(z>24){at=[0,23];title='Through the stone gap'}
 else {at=[0,8];title='Through the south gate'}
 return {at,title,tip:(job.at===shop?'Workshop':'Chapel will')+' · next: '+job.label,label:'Walk',reach:0,dist:Math.hypot(at[0]-p.x,at[1]-z)}
}
export function step(t,dt){if(!me||t.player!==me||!t.at)return;let k=t.keeper,p=t.at
 if(room.build&&me.builds)replayContact(t.contactReplayOffset)
 if(k.sealRow===k.burials&&k.sealRoad===k.route&&k.sealStage===k.phaseRoad&&k.sealCount){if(k.phaseRoad===3&&!k.freight)k.freight=k.sealCount;if(k.phaseRoad>=4&&(!k.received||k.received<k.sealCount&&k.manifest>=k.sealCount&&k.manifest<=4))k.received=k.sealCount}
 validateParishState(k)
 if(!k.eastYard){
  k.eastYard=true
  for(let i=0;i<4;i++){
   const [,a,b]=cases[i],oldX=i%2?3.2:-3.2,oldZ=i<2?-4:2
   if(i<k.day||i===k.day&&k.cut){
    change(1,oldX,-.7,oldZ,[2.45,1.4,1.28],'loam',false)
    if(i===k.day&&k.fill<5){for(let m=0;m<k.cut;m++){const d=.25*Math.floor(m/2);change(1,a+(m%2?.5625:-.5625),-d/2,b,[1.1875,d+.5,1.125],null,false)}
    if(k.fill)change(1,a,-1.25+k.fill*.125,b,[2.375,k.fill*.25,1.25],'loam',false)}
   }
  }
  for(const id of ['line','veil','spoil','bones','trug','remnant','drift0','drift1','drift2','drift3'])clear(id)
 }

 survey(t,k)
 let n=k.day,s=k.stage,[name,x,z,mass,wish]=cases[Math.min(3,n)],c=climate(p.x,p.z)
 adopt()
 homestead(t,k,dt,put,clear,say)
 if(slumber(t,k,say)){review(k,true);inspect(t,k,false,t.sleeping);if(t.sleeping&&!t.bedQuiet){bedtime();stowForBed();t.bedQuiet=true}if(!t.sleeping)t.bedQuiet=false;waitRelease=true;return}
 k.awakeTime=Math.min(7200,k.awakeTime+dt)
 remember(t)
 const wasMenu=bookOpen||t.registerOpen
 t.hasCodex=true;bookOpen=readBook(t,k);inspect(t,k,bookOpen||t.registerOpen,false);review(k,bookOpen||t.registerOpen)
 if(wasMenu&&!bookOpen)waitRelease=true
 const will=s?task(t,k,p):null
 const road=ledger(t,k,dt,say,bookOpen,put,clear,will?.label)
 const dullField=k.phaseRoad===4&&k.edge<cutMinimum||k.phaseRoad===6&&k.edge<fillMinimum
 const repair=!s&&(dullField||k.clean&&!k.freight)
 const primary=will||(repair?task(t,k,p,true):road||task(t,k,p))
 const other=botica(t,k,dt,put,clear,say,bookOpen||wasMenu||t.registerOpen),home=chores(t,k,primary,say)
 if(k.guideKey.pressed&&!bookOpen){t.visitingPlot=undefined;t.herbPin=null;t.stallPin=null}
 const byFire=k.dryTime>0&&(k.heat>0||k.roomHeat>.25)&&Math.hypot(p.x+4,p.z-17.12)<1.8&&p.x< -3&&p.z<17.55
 const line=k.dryTime&&!byFire?climate(-1.86,16.45,true):null
 const rate=byFire?2:line&&(line.rain>.01||line.flurry>.01)?.33:1
 if(k.dryTime>0)k.dryTime=Math.max(0,k.dryTime-dt*rate)
 const blocked=k.rolls>4?'Need two free spaces':!k.linenStep&&k.linenSpent>=3?'Out of linen · finish a burial':!k.linenStep&&k.waterUsed>=4?'Refill at the blue jar in Botica':k.dryTime?(rate<1?'Wet line':'Drying')+' · '+Math.ceil(k.dryTime/rate)+' s':''
 if(byFire&&until<time.now)say(k.dryTime?'Drying by fire · '+Math.ceil(k.dryTime/2)+' s':'Linen dry · return to line',.5)
 const ld=Math.hypot(p.x+1.86,p.z-16.45),ls=k.linenStep
 const linenWork=ld<1.48&&p.x> -2.2&&!k.freight&&![5,7,9,10,11,18].includes(s)&&Math.cos(Math.atan2(p.x+1.86,p.z-16.45)-t.rotation.y)>.5?{
 label:['Wash linen','Tear strips','Roll'][ls],title:'Household linen · '+k.rolls+'/6',dist:ld,at:[-1.86,16.45],targetY:1.24,reach:1.48,clothJob:true,repeat:false,
 blocked,tip:blocked||(!ls?(3-k.linenSpent)+' linen · one water measure':ls===1?'Tear along the weave':'Wind two linen bandages'),duration:[2.2,1.45,1.8][ls],sound:ls?linen:'cdn/sfx-water-slosh-in-bowl.mp3',fn:()=>{
 if(k.rolls>4||k.dryTime>0)return
 if(!ls){if(k.waterUsed>=4||k.linenSpent>=3)return;k.linenSpent++;k.waterUsed++;k.dryTime=12;say('Linen hung · let it dry')}
 if(ls===2){k.rolls+=2;say('Two bandages rolled · '+k.rolls+' packed')}
 k.linenStep=(ls+1)%3
 }}:null
 const gateJob=home?.title==='South gate',nearHome=home&&home.dist<home.reach&&home.fn&&home.reach<4?home:null
 // A jug or herb in reach must not steal a centred rack or axe stroke.
 let local=other&&(other.auto!==undefined||other.dist<other.reach)?other:nearHome
 if(nearHome&&local===other&&other.auto===undefined&&(home.oak!==undefined||home.label==='Gather'||home.label==='Stow')){
  const facing=j=>Math.cos(Math.atan2(p.x-j.at[0],p.z-j.at[1])-t.rotation.y)
  if(facing(home)>facing(other)&&facing(home)>.82)local=home
 }
 const help=crossing(t,k,p,put,clear,say)
 const j=linenWork||(!repair&&!local&&roadside(p,k,say))||(help&&!(road&&road.reach>0&&road.dist<road.reach)&&!local?help:null)|| (gateJob&&!k.gateOpen?home:!repair&&road&&(road.dist<road.reach||k.freight)?road:local&&(!gateJob||!road&&!s||!s&&!k.phaseRoad&&p.z>10.54&&Math.cos(t.rotation.y)>.7)?local:repair?chapelWay(p,primary):road||(!s&&n>=4&&!home?.hint?home:null)||(s||k.assigned===2?chapelWay(p,primary):primary))
 const near=j.dist<j.reach,lower=s===10,graveWork=j.at[0]===x&&j.at[1]===z
 const pit=n<4&&Math.abs(p.x-x)<1.42&&Math.abs(p.z-z)<.83&&s>=3&&s<=12
 const climb=p.x> -10.5&&p.x<21.5&&p.z> -9&&p.z<8&&p.y<.64,service=(k.edge<99||k.pick<99)&&!k.freight,atBench=Math.hypot(p.x+8,p.z-4.6)<2.25
 let a=Math.atan2(-(j.at[0]-p.x),-(j.at[1]-p.z))-t.rotation.y;let delta=Math.atan2(Math.sin(a),Math.cos(a))
 if(j.fireAction==='kindle'&&progress>0){j.title=progress<.48?'Strike steel on flint':progress<.61?'Catch the spark':'Blow on the tinder';j.tip=progress<.48?'Hold · catch sparks in dry fibre':'Keep holding · nurse the ember'}
 if(j.promise){
  if(t.sewn)j.tip='Set · hold to finish'
  else if(progress>=j.center-.136&&progress<=j.center+.136)j.tip='Release now · '+j.title
  else j.tip=progress>j.center?'Release and retry':'Release at '+Math.round(j.center*100)+'% · '+Math.round(progress*100)+'%'
 }
 const resting=time.now<t.remember&&!k.phaseRoad&&!s&&!near&&k.assigned!==2
 if(!k.burials&&j.road&&!k.phaseRoad&&j.label==='Walk'&&j.title==='South gate')j.tip=Math.abs(delta)>1.65?'Turn around · face the gold diamond':k.gateOpen?'Through the gate · follow the diamond':'Walk to the gate · hold '+(pointer.touch?'Open':'E')+' to open'
 if(!k.burials&&j.road&&k.phaseRoad===4&&j.title==='East gate · Camposanto')j.tip='Mark the grave for 2 axle stock toward a cart.'
 if(resting&&j.road){j.way=j.title;j.title=t.resting;j.tip=goalText(k)}
 const escort=!near&&!s&&!k.phaseRoad&&k.assigned!==2&&j.road&&k.burials<65536
 if(escort&&t.hintRoad!==k.route){t.hintRoad=k.route;t.hintUntil=time.now+7}
 if(!escort&&k.phaseRoad)t.hintRoad=-1
 const hint=resting?(k.burials>=65536?'All plots marked':k.day<4?'Optional · Parish → '+name+' · '+wish:'Roads · choose another writ'):escort&&time.now<t.hintUntil?(preparation(k)||(!k.burials?'Gate pays on delivery · chapel wills optional':'')):''
 let buttons=hud({t,cases,say,open:bookOpen,j,k,name,wish,mass,cooling:time.now-lastLight>2,progress,near,delta,climb,pit,service:service&&atBench&&j.at!==shop&&!lower&&s!==9&&!k.clean,weather:forecast()+(t.inFord?(t.soil?.depth>.14?' · Wading':' · Shallows')+(c.snow>.05?' · Icy water':''):t.rims&&t.fordPace<.999?' · Wheels in water':''),notice:resting&&until>time.now&&msg.startsWith(t.resting)?hint:until>time.now?msg:t.gateGuide&&k.gateOpen&&k.hinge===1&&Math.hypot(p.x,p.z-9.15)<4?'Through the gate · '+gateWay(k):hint?hint:!near&&!k.freight&&!repair&&home?.hint?home.hint:'',done:n>=4&&!road,home:j===home||j===other||repair,primary})
 bookOpen=buttons.open
 const menu=bookOpen||t.registerOpen
 if((menu||wasMenu)&&(lower||k.phaseRoad===5))waitRelease=true
 t.soil=underfoot(t,k,c)
 const wading=ford(t,k,dt)
 t.clothWeather=c
 const woolState=wool(t,k,dt,bookOpen||t.registerOpen)

 const footing=t.soil.pace
 t.rims=null
 k.speed=bookOpen?0:t.fordPace*woolState.pace*(s===9?1.08- .0078*mass:s===5?.67:s===18?.62:1)*(1+.12*strength(k))*footing
 if(k.ail[1]||k.ail[3])k.speed*=k.ail[1]>55?.76:.9
 if(k.ail[0]||k.ail[2]||k.ail[3])woolState.effort*=.83
 if(t.registerOpen)k.speed=0
 if(road){k.speed*=(k.gear&2?1.14:1)*(k.freight?[(k.gear&1?.72:.54)-.0024*(pounds(k.burials)-150),.86,.79,1.48][k.cart]:1);if(k.gear&4&&j.road)j.duration*=.8}
 if(menu||wasMenu)t.workLock=true;else if(!buttons.work&&!k.work.held&&!pointer.down)t.workLock=false
 const grounded=!t.motion.move.airborne&&t.motion.move.vy<=.1
 const work=!t.inspecting&&grounded&&!t.workLock&&!wasMenu&&!bookOpen&&!t.registerOpen&&(buttons.work||k.work.held),care=!t.inspecting&&grounded&&!wasMenu&&!bookOpen&&!t.registerOpen&&(buttons.care||k.care.pressed)
 if(care&&(climb||pit)){t.at=[1,x,.92,z+1.08];t.motion.move.vy=0;fx(dig);return}
 if(care&&atBench&&service&&!lower&&j.at!==shop&&s!==9&&!k.clean){k.clean=true;say('Cleaned · hone to finish');fx(steel)}
 const interval=wading?.87:1.42
 // One landing owns the stride. If we broke the water surface on the
 // way down, the bed impact must not produce a second splash.
 if(t.landing){
  if(!wading&&!t.entryStep)boots(t)
  t.landing=0;stepMeter=0;t.entryStep=false
 }else if(t.entryStep||t.at.space!==1||t.trackHeading===undefined&&!t.roadStep){stepMeter=0;t.entryStep=false}
 else if(t.roadStep&&!menu&&!t.motion.move.airborne){
  stepMeter+=t.roadStep
  if(stepMeter>=interval&&time.now-(t.heelAt??-1)>=.14){stepMeter%=interval;if(wading)splash(t,wading);else boots(t)}
 }
 if(!menu&&c.rain>.3&&near&&(j.tool===4||j.tool===7)){if(j.tool===4)k.edge=Math.max(0,k.edge-dt*.018*c.rain);if(j.tool===7)k.pick=Math.max(0,k.pick-dt*.011*c.rain)}
 // An interrupted reach belongs to one workpiece, never to its neighbour.
 let u=[j.label,n,s,j.at[0],j.at[1],j.plant??'',j.road?k.route:''].join(':');if(key!==u){if(work&&progress>0&&t.reaching)waitRelease=true;t.sewn=false;t.threadHeld=false;progress=0;key=u;paused=false}
 if(!menu&&!work&&!pointer.down&&!k.work.held){paused=false;waitRelease=false}
 if(!near||pit&&graveWork){if(work&&!waitRelease&&until<time.now&&!home?.hint)say(j.label==='Stand'?'Step off the plot · follow the arrow':pit?'Step clear of the cut':'Move closer · follow the arrow',.76);progress=0}
 if(!progress)t.struck=false
 if(!near||!j.promise){t.sewn=false;t.threadHeld=false}
 if(j.promise&&near&&t.threadHeld&&!menu&&!wasMenu&&!work&&(buttons.release||k.work.released)&&Math.abs(progress-j.center)<=.136&&!t.sewn){t.sewn=true;fx(j.sound,.47,1.12);haptic('soft');say(j.title+' · set',1.1)}
 const inter=j.road&&j.label==='Inter'
 if(inter){
  if(t.brakeArmed&&near&&!menu&&!wasMenu&&!work&&(buttons.release||k.work.released)&&k.sink>.28&&k.sink<.88)k.rite=1
  progress=k.sink
 }
 const working=!j.blocked&&(j.auto!==undefined||near&&work&&!paused&&!waitRelease&&!(pit&&graveWork))
 if(k.measured&&!menu&&!t.countedWalk&&working&&j.road)k.movingTime+=dt
 t.cutting=working?j.oak:undefined
 if(!menu&&near&&j.oak!==undefined){
 const a=Math.atan2(p.x-j.at[0],p.z-j.at[1]);if(!t.oakPoint?.at)t.oakPoint=spawn({at:[1,0,0,0],rotation:[0,0,0],oakSign:0,passable:true})
 t.oakPoint.at=[1,j.at[0]+(j.radius||.265)*Math.sin(a),j.targetY+.1,j.at[1]+(j.radius||.265)*Math.cos(a)];t.oakPoint.rotation.y=a
 }else if(t.oakPoint?.at){destroy(t.oakPoint);t.oakPoint=null}
 t.reaching=working&&j.auto===undefined&&!j.promise&&!inter&&!lower&&(j.plant!==undefined||j.label==='Load'||j.label==='Hoist'||j.label==='Open'||j.label==='Close'||j.label==='Hone'||j.label==='Clean'||graveWork&&j===primary)
 t.threadHeld=!!(working&&j.promise)
 t.brakeArmed=!!(inter&&working)
 convoy(t,k,j,progress,working,dt,put,clear)
 // Never pay for water twice. The deepest actual contact governs immersion;
 // soil rolling resistance is separate and applies only with wheels present.
 t.heavyRim=null;t.rimPace=wheelPace(t.rims,k)
 const onFoot=t.fordPace
 if(t.rims)for(const r of t.rims){
  if(!t.heavyRim||r.drag>t.heavyRim.drag)t.heavyRim=r
  t.fordPace=Math.min(t.fordPace,immersion(r.depth,k.cart,k.freight))
 }
 k.speed*=t.rimPace*t.fordPace/onFoot
 t.walkFactor=t.fordPace*woolState.pace*footing*t.rimPace*(1+.12*strength(k))*(k.ail[1]||k.ail[3]?k.ail[1]>55?.76:.9:1)
 t.drags=[['Wool · dry or warm',woolState.pace],['Footing · '+t.soil.name,footing],['Wheels · '+(t.heavyRim?.name||'Ground'),t.rimPace],['Illness · tend wounds',k.ail[1]||k.ail[3]?k.ail[1]>55?.76:.9:1],[t.inFord?'Water · seek shallows':'Wheels · deep water',t.fordPace],['Load · salve',road&&k.freight?[(k.gear&1?.72:.54)-.0024*(pounds(k.burials)-150),.86,.79,1.48][k.cart]*(k.boons[2]?1.17:1):1]].filter(v=>v[1]<.999).sort((a,b)=>a[1]-b[1])
 details(t,k,j,progress,working,x,z,dt)
 kit(t,k,near&&!menu?j:{tool:0,at:j.at},j.at[0],j.at[1],working,dt)
 capture(t,k,pieces,working,j.label==='Stow'&&working)
 if(returnLook&&!work){
  for(const cam of having('eye')){let look=cam.eye.look;if(look.tilt<-.23&&Math.abs(pointer.dy)<1&&!me.reduceMotion)look.tilt=look.tilt+(-.18-look.tilt)*(1-Math.exp(-dt*4.3));else returnLook=false}
 }
 if(j.fireAction==='kindle'&&near){
  // Give a slipped thumb two seconds, then lose 2 percentage points per second.
  if(working)lastLight=time.now
  else if(time.now-lastLight>2)progress=Math.max(0,progress-.02*dt)
 }
 stride(t,k,dt,bookOpen||t.registerOpen,working,say,mass,wasMenu)
 drawFire(t,k,dt,put,clear,j,progress,working)
 if(working){
  k.speed=0
  // Ease the gaze toward the workpiece while working, not while walking the route.
  if(!me.reduceMotion&&Math.abs(pointer.dx)+Math.abs(pointer.dy)<2){
   let ground=graveWork||j===primary&&(s===15||s===16),targetY=j.targetY!==undefined?j.targetY:ground?(s===10?.54-k.drop:s===3?-.07*k.cut:0):.79
   let distance=j.dist
   if(!j.road&&j.label==='Read')targetY=1.01
   if(j.title.includes('shutters')){const h=k.swing[p.x< -5.5?0:1],theta=1.83*h*h*(3-2*h),dx=j.at[0]+(p.x<j.at[0]?-1:1)*(.394-.335*Math.cos(theta))-p.x,dz=13.50+.335*Math.sin(theta)-p.z;distance=Math.hypot(dx,dz);delta=Math.atan2(-dx,-dz)-t.rotation.y}
   if(j.label==='Light'&&!j.fireAction){delta=Math.atan2(p.x-x+.95,p.z-z-.23)-t.rotation.y;targetY=.42}
   if(j.label==='Hone'||j.label==='Clean')targetY=1.15
   if(j.oak!==undefined)distance=Math.max(.1,distance-(j.radius||.24))
   if(j.label==='Dig'||j.label==='Fill'||j.label==='Scoop'){
    const tx=x+(j.label==='Dig'?(k.cut%2?.56:-.56):0),tz=z-(j.label==='Dig'?0:j.label==='Scoop'?1.14:1.16)
    delta=Math.atan2(p.x-tx,p.z-tz)-t.rotation.y;distance=Math.hypot(tx-p.x,tz-p.z);targetY=j.label==='Dig'?.26-.25*Math.floor(k.cut/2):.42
   }
   if(j.label==='Rest')targetY=.49+.09*Math.cos(progress*6.28)
   if(j.fireAction){const lay=j.fireAction==='stack',r=lay?Math.min(1,progress*1.15):1,curve=r*r*(3-2*r),tx=-5.29+curve*1.29,tz=17.12-.79*Math.sin(curve*3.14);delta=Math.atan2(-(tx-p.x),-(tz-p.z))-t.rotation.y;targetY=lay?.36+.5*Math.sin(curve*3.14):.45;distance=Math.hypot(tx-p.x,tz-p.z)}
   let pitch=Math.atan2(targetY-p.y-.72,Math.max(.4,distance)),angle=Math.atan2(Math.sin(delta),Math.cos(delta)),ease=1-Math.exp(-dt*5.4)
   for(let cam of having('eye')){const look=cam.eye.look;const step=Math.min(.14,dt*4.8),yaw=angle*ease,nod=(pitch-look.tilt)*ease,scale=Math.min(1,step/Math.max(.0001,Math.hypot(yaw,nod)));look.turn=look.turn+yaw*scale;look.tilt=look.tilt+nod*scale}
  }
 }
 const lowering=grounded&&lower&&j===primary&&j.label==='Lower'&&near&&!pit&&!menu&&!wasMenu
 if(lower&&!lowering&&k.v)k.v=0
 if(lowering){let v=k.v
 if(working&&time.now-lastPull>1.2){lastPull=time.now;fx(rope,.54,.85)}
 // both ropes held under friction; release closes the belay
 let accel=working?9.81-476/mass-3.2*v:-6.6
 k.v=Math.max(0,Math.min(1.6,v+dt*accel));k.drop=Math.min(1.73,k.drop+k.v*dt);progress=k.drop/1.73
 if(k.drop>=1.729){waitRelease=true;returnLook=true;let rough=k.v>.84;k.stage=rough?11:12;k.bump=rough;fx(fall,rough?.85:.36);haptic(rough?'heavy':'soft');say(rough?'Too fast · check the cords':'Gently laid · slings free');if(!rough)page.moment('A gentle descent',5,3);k.v=0;progress=0}
 }else if(working&&j.auto===undefined&&!(lower&&j===primary)){progress+=dt*(j.tool?woolState.effort:1)*(j.tool?1+.2*strength(k):1)/j.duration;if(j.road&&j.label==='Inter')k.sink=Math.min(1,progress);if(j.tool&&progress>=.45&&!t.struck){t.struck=true;sound(j.sound,[1,j.at[0],(j.targetY??(p.y-.76))+.1,j.at[1]],{gain:.58,rate:.95+.1*Math.random()});haptic('medium');if(j.tool===11){
   for(let i=0;i<4;i++){const angle=t.rotation.y+(i-1.5)*.49
    spawn({at:[1,j.at[0]+.33*Math.sin(angle),j.targetY+.26,j.at[1]+.33*Math.cos(angle)],size:[.014,.019,.066],rotation:[i,.5*i,1],wares:7,velocity:[Math.sin(angle)*1.24,.8+i*.31,Math.cos(angle)*1.24],matter:'wood','physics/body':{shape:'ball',mass:.04,friction:.71},ends:time.now+.58})}
  }
  }
  if(progress>=1&&j.promise&&!t.sewn){progress=0;waitRelease=true;say('Missed · release and retry in gold',2)}else if(progress>=1&&s===9&&j===primary&&Math.hypot(cx-x,cz-z)>.12)progress=.98;else if(progress>=1){const cut=j.label==='Cut'||j.label==='Dig',fill=j.label==='Cover'||j.label==='Fill'
  // Rain can take a last fraction of edge on the completion frame.
  if(j.tool===4&&(cut||fill)){
   if(k.edge<(cut?cutMinimum:fillMinimum)){progress=0;return}
   if(j.road){const soil=climate(...j.at);k.edge=Math.max(0,k.edge-strokeWear(cut,soil.wet,soil.snow))}
  }
  if(j===primary&&graveWork&&(s===3||s===12)){const tip=pieces.get('scoopLoad')?.at;throwEarth(tip?.x??x,tip?.y??.56,tip?.z??z,s===12,c.wet)}
  t.struck=false;progress=0;if(!j.tool){
   const rate=.95+.1*Math.random()
   if(j===home&&gateJob)sound(j.sound,[1,0,1.38,9.15],{gain:.52,rate})
   else if((j.label==='Open'||j.label==='Close')&&(j.title==='Cottage door'||j.title.includes('shutters')))sound(j.sound,[1,j.at[0],j.targetY,j.at[1]],{gain:.52,rate})
   else fx(j.sound,.52,rate)
   haptic('soft')}
 if(j.label==='Open'||j.label==='Close'){let gate=j.title==='South gate',win=j.title.includes('shutters'),index=j.at[0]< -5.5?0:1;t.handle={gate,win,index,j,start:gate?k.hinge:win?k.swing[index]:k.hutHinge,until:time.now+2}}

 if(j.label==='Tamp')t.haul=0
 remember(t,j);j.fn();if(j.label==='Limb'&&k.limbed[j.oak]>=4)waitRelease=true;if(j.label==='Split'&&k.splitHits[j.oak]>=j.splitEnd)waitRelease=true;if(j.road){waitRelease=true;returnLook=true}if(j.label!=="Rest")injury(k,j.label,say,t);if(j.brew||j.plant!==undefined){waitRelease=true;returnLook=true}if(k.stage!==s||k.day!==n||n>=4&&!j.repeat||['Stow','Lay log','Light','Stoke','Feed','Rest','Gather','Open','Close','Tamp','Scoop'].includes(j.label))waitRelease=true;if(k.stage!==s||k.day!==n)returnLook=true;paused=j.repeat===undefined?!j.tool:!j.repeat}}
 else if(!work&&j.label!=='Inter'&&j.fireAction!=='kindle')progress=Math.max(0,progress-dt*1.45)

 if(k.stage!==10&&k.stage!==11&&!(k.stage===9&&progress>.36))clear('sling')
 if(k.day===n)plot(k,x,z,dt,t,j===primary?progress:0)
}
let traces=[],showTrace=false
function survey(t,k){
 if((k.traceKey.pressed||t.tapTrace)&&me.builds&&room.build&&!bookOpen&&!t.registerOpen)showTrace=!showTrace;t.tapTrace=false
 if(!me.builds||!room.build)showTrace=false
 if(!showTrace&&!traces.length)return
 let n=0
 function pin(o,y,text){if(n>=22)return
 let box=traces[n]??(traces[n]=spawn({style:'background:#1d1519de;color:#ffe5a4;font:14px Georgia;padding:4px;',at:[1,0,0,0],text:''}))
 box.at=[1,o.at.x,o.at.y+y,o.at.z];box.text=text;n++}
 if(showTrace){for(let o of near(t,6,'procession'))if(o.procession===16)pin(o,-.43,'✛ '+(o.bed?.name||'wheel')+' · '+(o.at.y-.48).toFixed(2))
 for(let o of near(t,16,'visitor'))if(o.visitor===0||o.visitor>=3&&o.visitor<=5)pin(o,.84,(o.mode||'watch')+' · '+Math.round(100*(o.coatLoad||0))+'%')
 for(let o of near(t,12,'sierra'))if(o.sierra===8)pin(o,1.3,'sprays · '+Math.round(Math.hypot(o.at.x-t.at.x,o.at.z-t.at.z))+' m')}
 if(showTrace)for(let o of near(t,19,'canopy')){let d=Math.hypot(o.at.x-t.at.x,o.at.z-t.at.z);pin(o,2.3,'tip range · '+d.toFixed(1)+' m / '+Math.round(7+6*Math.min(1,detail))+' m')}
 while(traces.length>n)destroy(traces.pop())
}


