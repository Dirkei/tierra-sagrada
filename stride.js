import {strength} from './siesta.js'
import {pounds} from './register.js'
import {sound} from 'lib/sound'
const labels=['Wash','Syrup','Salve','Cordial']
let leap,dressing,run,gauge,pouch,flasks=[],last='',opened=false,confirm=-1,expires=0
import {belt} from './belt.js'
import {wrapCut,applyDose} from './simples.js'
export function stride(t,k,dt,hidden,work,say,mass,wasMenu){
 if(!dressing)dressing=spawn({press:{},style:'display:none',text:'Bandage'})
 if(!pouch)pouch=spawn({press:{},style:'display:none',text:'Pouch'});if(!run){run=spawn({text:'Sprint',style:'display:none',press:{}});gauge=spawn({style:'display:none'});for(let i=0;i<4;i++)flasks.push(spawn({text:'',press:{},style:'display:none'}))}
 const walk=Math.hypot(t.walk.move.forward,t.walk.move.right)>.15,road=k.stage!==9&&k.stage!==10
 const show=road&&!hidden&&!work&&(t.at.z>8||Math.hypot(t.at.x,t.at.z)>28)&&!(t.at.x< -2&&t.at.x> -8&&t.at.z>12&&t.at.z<23),base='position:absolute;border:1px solid #cbab70;color:#ffe5b3;background:#301d19eb;border-radius:24px;display:flex;align-items:center;justify-content:center;font:bold 14px Georgia;'
 if((run.press.pressed||k.toggleRun.pressed)&&show&&!t.shortOfBreath)k.rushing=!k.rushing
 if(k.fatigue>=99.9)t.shortOfBreath=true
 if(!show||k.fatigue>=99.9)k.rushing=false
 const pc=!pointer.touch&&canvas.width>=600
 const ready=pointer.touch&&!hidden&&!wasMenu&&!work&&!t.workLock&&!t.lever&&!k.work.held
 if(!ready||pc)opened=false
 if(hidden||wasMenu||work||t.lever||time.now>=expires||pointer.touch&&!ready)confirm=-1
 if(ready&&(pouch.press.pressed||k.pouchKey.pressed||opened&&k.closeKey.pressed)){opened=!opened;confirm=-1}
 if(pc)opened=false
 const canJump=!hidden&&!wasMenu&&!work&&!t.workLock&&!t.lever&&!opened&&road&&!(k.freight&&k.cart)&&k.phaseRoad!==5
 // My tuning: burden reduces clearance as well as spending more breath.
 t.jumpCost=canJump?(k.freight?34+Math.round((pounds(k.burials)-150)/5):k.stage===18||k.stage===5?26:20):0
 if(t.jumpNotice){say('Catch your breath before jumping',1.3);t.jumpNotice=false}
 if(leap&&canJump&&pointer.touch&&leap.press.pressed)t.tapJump=true
 const quick=belt(t,k,(pc||pointer.touch)&&!hidden,mass,show,confirm)
 let choice=-1
 if((!pointer.touch||ready)&&!hidden&&!wasMenu&&!work&&!t.workLock&&!k.work.held&&!t.lever){
  if(k.pouchKey.pressed)t.beltHelp=!t.beltHelp
  for(let i=0;i<5;i++)if(k['row'+i].pressed||quick===i||i>0&&k['flask'+(i-1)].pressed){choice=i;break}
  if(choice>=0){
   if(choice!==confirm+1)confirm=-1
   if(work||t.lever){say('Finish the action first',1);choice=-1}
   else if(choice===0){const before=k.rolls;say(wrapCut(k),2);if(before>k.rolls)sound('cdn/sfx-soft-cloth-rustle.mp3')}
   else if(!k.dose[choice-1])say(labels[choice-1]+' empty · Book → Botica',2)
  }
 }
 if(ready&&opened&&dressing.press.pressed&&k.rolls){const before=k.rolls;confirm=-1;opened=false;say(wrapCut(k),2);if(before>k.rolls)sound('cdn/sfx-soft-cloth-rustle.mp3')}
 if(time.now>expires)confirm=-1
 for(let i=0;i<4;i++){
  if(k.boons[i]>0)k.boons[i]=Math.max(0,k.boons[i]-dt)
  if(!hidden&&!wasMenu&&!t.workLock&&k.dose[i]&&(choice===i+1||opened&&(flasks[i].press.pressed||k['flask'+i].pressed))){
   if(k.boons[i]>0&&!k.ail[i]&&confirm!==i){confirm=i;expires=time.now+3;say(labels[i]+' active · repeat to refresh',2);continue}
   applyDose(k,i);confirm=-1;opened=false;sound('cdn/sfx-glass-potion-bottle-cork-chime.mp3');say(['Wash · double recovery','Syrup · half sprint cost','Salve · lighter loads','Cordial · full breath, +20% speed'][i],3)
  }
 }
 if(k.fatigue<70&&t.shortOfBreath)t.shortOfBreath=false
 const sprint=show&&walk&&(k.rushing||k.dash.held)&&k.fatigue<100&&!t.shortOfBreath
 if(sprint){k.speed*=1.62;if(t.roadStep>0)k.fatigue=Math.min(100,k.fatigue+dt*(2-(t.fordPace??1))*(k.freight&&!k.boons[2]?(k.cart?[0,7,8,6][k.cart]:11+.08*(pounds(k.burials)-150)):6)*(k.boons[1]?.5:1));if(k.fatigue>=99.9)t.shortOfBreath=true}
 else if(k.fatigue&&!t.motion.move.airborne&&!(time.now<t.jumpRest)){k.fatigue=Math.max(0,k.fatigue-dt*(1+.2*strength(k))*(t.roadStep?3:7)*(k.boons[0]?2:1));}
 if(road&&k.boons[3])k.speed*=1.2
 if(road&&k.freight&&k.boons[2])k.speed*=1.17
 let val=Math.ceil(100-k.fatigue),key=["mobileBelt3",t.jumpCost,ready,k.rolls,show,opened,confirm,pointer.touch,canvas.safeArea[3],canvas.height,canvas.width,k.rushing,val,t.shortOfBreath,...labels.map((_,i)=>k.dose[i]+':'+Math.ceil(k.boons[i]/(opened?1:60)))].join('|');if(key===last)return;last=key
 if(pointer.touch){
 if(!leap)leap=spawn({text:'Jump',style:'display:none',press:{}})
 const [x,y,w,h]=canvas.safeArea,st=base+`border:3px double #d2a665;border-radius:7px;top:${y+h-(w<610?159:99)}px;width:73px;height:46px;`
 leap.style=canJump?st+`left:${x+w-237}px;`:'display:none'
 run.style=show?st+`left:${x+w-237}px;top:${y+h-(w<610?210:149)}px;`:'display:none';run.text=k.rushing?'Walk':'Sprint'
 for(const b of [dressing,gauge,pouch,...flasks])if(b.style!=='display:none')b.style='display:none'
 return
 }
 if(leap&&leap.style!=='display:none')leap.style='display:none'
 if(pc){for(const b of [dressing,run,gauge,pouch,...flasks])if(b.style!=='display:none')b.style='display:none';return}
 const wide=pointer.touch&&canvas.width>canvas.height&&canvas.safeArea[3]<460
 const shift=wide?'transform:translate(-92px,92px);':''
 run.style=show?base+shift+'right:calc(env(safe-area-inset-right) + 57px);bottom:calc(env(safe-area-inset-bottom) + 140px);width:92px;height:48px;':'display:none';run.text=t.shortOfBreath?'Recover':k.rushing?'Walk':'Sprint'
 gauge.style=(show||!hidden&&k.fatigue>0)?shift+`position:absolute;bottom:calc(env(safe-area-inset-bottom) + 129px);right:calc(env(safe-area-inset-right) + 61px);width:84px;height:7px;border:1px solid #cfb888;border-radius:5px;background:linear-gradient(to right,#88d7a8 ${val}%,#301d19 ${val}%);pointer-events:none`:'display:none'
 const available=k.rolls||labels.some((_,i)=>k.dose[i]||k.boons[i])
 pouch.style=ready&&available?base+shift+'right:calc(env(safe-area-inset-right) + 57px);bottom:calc(env(safe-area-inset-bottom) + 193px);width:92px;height:48px;':'display:none'
 pouch.text=opened?'Close':'Pouch'
 if(!available)opened=false
 const y=wide?Math.max(96,canvas.safeArea[1]+canvas.safeArea[3]-165):Math.max(145,canvas.safeArea[1]+canvas.safeArea[3]-454-(k.rolls?51:0))
 dressing.text='Bandage ×'+k.rolls
 dressing.style=opened&&k.rolls?base+`right:calc(env(safe-area-inset-right) + ${wide?263:57}px);top:${y+(wide?-51:204)}px;width:130px;height:49px;border-radius:9px;z-index:9;`:'display:none'
 for(let i=0;i<4;i++){
  const f=flasks[i],seconds=Math.ceil(k.boons[i]),timer=seconds?' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):''
  f.style=opened?base+`right:calc(env(safe-area-inset-right) + ${wide?263+(1-i%2)*134:57}px);top:${y+(wide?Math.floor(i/2):i)*51}px;width:130px;height:49px;border-radius:9px;font-size:13px;white-space:pre;text-align:center;z-index:8;`+(confirm===i?'background:#853823;':''):'display:none'
  f.text=labels[i]+' ×'+k.dose[i]+timer+'\n'+(confirm===i?'Tap to refresh': ['2× recovery','½ sprint cost','Lighter load','Refill · +20%'][i])
 }
}
export function stowForBed(){
 belt(null,null,false);last='';opened=false
 for(const b of [leap,dressing,run,gauge,pouch,...flasks])if(b)b.style='display:none'
}
