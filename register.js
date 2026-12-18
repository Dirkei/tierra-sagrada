import {axle,hoof} from './tread.js'
export function quote(k,r,num=1){return k.phaseRoad&&k.signedRate&&k.route===r?k.signedRate*num+k.signedBonus:fare(r,num)}
import {change} from "lib/land"
import {ward,parcel,remaining,ahead,fork,bonus,fare,band,lengths,clerks,vendors,miles,roads,order,rank,shops,hubs} from './circuit.js'
import {column} from './land/ground.js'
import {sound} from 'lib/sound'
export const account={erasThanks:"bool",measured:'bool',movingTime:'f32',activeTime:'f32[8]',activePay:'u32[8]',activeCount:'u32[8]',activeLoads:'u32[8]',legacy:'u32',laidOut:'bool',creditPath:'bool',wish:'u8',tripTime:'f32',tripFare:'u32',sampleTime:'f32[8]',samplePay:'u32[8]',sampleCount:'u16[8]',sealStage:"u8",sealCount:"u8",sealRow:"u32",sealRoad:"u8",signedRate:"u32",signedBonus:"u32",steady:"bool",approach:"f32",legBest:"f32",earned:"f32",rite:"u8",sink:"f32",met:'bool',fitted:"bool",route:'u8',phaseRoad:'u8',freight:'u8',received:'u8',burials:'u32',coins:'u32',cart:'u8',gear:'u8',stock:'u32[4]',records:'u8[65536]',duty:'f32',assigned:'u8',manifest:'u8',tripParts:'u32[16]',slips:'u32[96]',slipCount:'u8',slipNext:'u8'}
const tiers=['Common','Rare','Super rare','Legendary'],goods=['Axle stock','Iron','Silk','Gold'],rig=['Shoulder','Handcart','Wagon','Carriage'],cap=[1,1,2,4],unlock=[0,3,18,75],prices=[4,17,62,180],cost=[[27,6,0,0,0],[510,30,18,0,0],[9200,90,60,50,30]],jobs=['Labourer','Farmer','Collier','Merchant','Royal heir'],names=['Aldonza','Juan','María','Gil','Leonor','Nuño','Elvira','Pedro','Clara','Lope','Ana','Martín'],family=['Pérez','de Lara','Ortega','Gil','García','de Vega','Bravo','del Río','Vidal','Herrero','de León']
const bell='cdn/sfx-single-boot-step-in-crunchy-snow.mp3',cloth='cdn/sfx-heavy-linen-cloth-shuffle-and-fold.mp3',paper='cdn/sfx-thick-paper-sheet-turned.mp3',rope='cdn/sfx-taut-hemp-rope-straining-wood-creak-short.mp3',dig='cdn/sfx-heavy-shovelful-dirt-stones-tumbling-dull-thump.mp3',ring='cdn/sfx-resonant-heavy-medieval-single-church-bell-toll-long-outdoor-echo.mp3'
// Stable weight per person; changing roads does not reroll the load.
export const pounds=n=>150+((n*23+17)%51)
const profile=(i,r)=>r===3&&i%5?3:r===0?i%2:r+1
const name=i=>names[i%12]+' '+family[Math.floor(i/12)%11]+(i>=132?' · '+(i+1):'')
export function plot(i,k){if(k?.laidOut&&i>=k.legacy)return parcel(Math.min(65535,i-k.legacy));if(i<4)return [14+4*(i%2),i<2?-1.99:1.02];let c=Math.floor(i/8);return [12+c*3.26,39+i%8*1.9]}
// From Mateo via the south lane and gap, then between plots.
export function fieldWalk(n,count=1,k){
 let [x,z]=plot(n,k),d=n<4?6.96+x+Math.abs(z+.5):37-6.46+(k&&n>=k.legacy?Math.abs(x)+z-37:Math.hypot(x,z-37))
 for(let j=1;j<count&&n+j<65536;j++){const [a,b]=plot(n+j,k);d+=n+j===4?x+37-z+Math.hypot(a,b-37):k&&n+j===k.legacy?Math.hypot(x,z-37)+Math.abs(a)+b-37:Math.hypot(a-x,b-z);x=a;z=b}
 return Math.ceil(d)
}
export function pendingTime(k){return k.approach>0&&k.approach<1?'<1s':Math.floor(k.approach)+'s'}
let distance=0
const stones=['Oak cross','Carved oak','Stone tablet','Ledger stone','Gilded tomb']

const parts=['Oak axle','Iron hubs','Horse & harness'],fees=[9,120,2100]
const willLock='Finish the entire chapel will'
export {name,jobs,stones,goods,rig,cap,unlock,profile,parts,fees,prices,cost,willLock}
// Six words per receipt, oldest replaced first. No replay of account writes.
export function record(k,type,item,value,count=1,person=0){
 const slot=k.slipNext%16,i=slot*6
 k.tripParts[slot]=type===1?1+(k.signedRate?k.signedBonus:bonus(item)):0
 k.slips[i]=type;k.slips[i+1]=item;k.slips[i+2]=value;k.slips[i+3]=count;k.slips[i+4]=person;k.slips[i+5]=Math.floor(k.duty)
 k.slipNext=(slot+1)%16;k.slipCount=Math.min(16,k.slipCount+1)
}
export function access(k,p){
 let shop=-1,merchant=''
 for(let i=0;i<shops.length;i++){
  const [a,b,h]=shops[i]
  if(Math.hypot(p.x-a,p.z-b)<2.12){shop=h;merchant=vendors[i]}
 }
 return {shop,merchant}
}
function pageMoment(title){page.moment(title,6,3)}
// W07: only a surviving gate receipt proves origin. A plot alone never does.
function erasReturn(k){
 if(k.erasThanks||k.slipCount>16||k.slipNext>=16)return false
 for(let j=0;j<k.slipCount;j++){
  const i=((k.slipNext+15-j)%16)*6,s=k.slips
  if(s[i]!==1||s[i+1]!==0||!s[i+2])continue
  const count=s[i+3],first=s[i+4]
  if(!count||count>4||first+count>Math.min(k.burials,65536)||s[i+5]>k.duty)return false
  for(let n=first;n<first+count;n++)if(!k.records[n]||k.records[n]>jobs.length)return false
  return true
 }
 return false
}
export function ledger(t,k,dt,say,book,put,clear,nextWill){
 if(!k.laidOut){k.legacy=Math.max(152,k.burials+(k.phaseRoad>=4?k.received:0));k.laidOut=true}
 // Preserve a valid old boundary; a damaged offset must never move the first graves into the terraces.
 if(k.legacy<152||k.legacy>65536)k.legacy=Math.min(65536,Math.max(152,k.legacy))
 if(!book&&(k.phaseRoad||k.approach))k.tripTime+=dt;else if(!k.phaseRoad&&!k.approach)k.tripTime=0
 const {shop,merchant}=access(k,t.at),counter=shop<0?null:shops[vendors.indexOf(merchant)].slice(0,2)
 t.vendor=merchant
 if(shop!==t.store){if(shop>=0)say(merchant+' · Trade via Roads → Workshop');t.store=shop}
 t.registerOpen=false;const p=t.at,n=k.burials,r=k.route,q=k.phaseRoad,c=k.cart,[town,X,Z,pay,label,tip]=roads[r],D=(a,b)=>Math.hypot(a-p.x,b-p.z),g=column(X,Z),[x,z]=plot(n,k),y=column(x,z),who=name(n),role=profile(n,rank[r]),m=Math.hypot(t.motion.move.x,t.motion.move.z)
 const dx=p.x-t.tx,dz=p.z-t.tz
 const moved=t.tx===undefined?0:Math.hypot(dx,dz);t.tx=p.x;t.tz=p.z
 const walking=moved>.22*dt&&moved<20*dt&&m>.25
 // Start at the parish, never treat a partial old journey as a fresh timed run.
 if(!q&&!k.approach){k.movingTime=0;k.measured=false}
 if(!book&&!k.stage&&k.assigned!==2){
  if(!q&&!k.approach&&walking&&Math.abs(p.x)<21.5&&p.z<11&&p.z> -9)k.measured=true
  if(k.measured&&walking)k.movingTime+=dt
 }
 t.countedWalk=walking;t.roadStep=walking?moved:0
 if(walking)t.trackHeading=Math.atan2(-dx,-dz)
 else if(moved>.5){t.drawbar=undefined;t.trackHeading=undefined;t.spring=t.trace=0;t.oldHeight=t.oldRoll=undefined}
 if(!t.registerOpen&&!book&&!k.stage&&k.assigned!==2){
 const sameField=q>=4&&k.manifest>k.received&&n!==4&&n!==k.legacy
 const goal=sameField?D(x,z):remaining(r,p,q===3,q>=4?[x,z]:null)
 if(!k.creditPath){k.creditPath=true;if(k.legBest)k.legBest+=Math.max(0,goal-(q===3?D(0,6.46):q>=4?D(x,z):D(X,Z)))}
 t.rejoin=walking&&goal>k.legBest+.6&&!!k.legBest&&q!==1&&q!==2
 if(!k.legBest)k.legBest=goal+.001
 let credit=0
 if(walking&&goal<k.legBest&&q!==1&&q!==2){credit=Math.min(dt,(k.legBest-goal)/.45);k.legBest=Math.max(.00001,goal)}
 if(!q){if(credit)k.approach=Math.min(900,k.approach+credit)}
 else if(credit){k.duty=Math.min(36000,k.duty+credit);k.earned+=credit}
 }
 const job=(label,at,title,tip,duration,sound,fn,h=.75,reach=2.3)=>({road:true,label,at,title,tip,duration,sound,fn(){
  if(k.phaseRoad!==q||k.burials!==n||k.route!==r)return
  // Only a completed step of a signed journey earns its work allowance.
  if(q&&reach>0){k.duty=Math.min(36000,k.duty+this.duration);k.earned+=this.duration}
  fn()
  k.sealStage=k.phaseRoad;k.sealRow=k.burials;k.sealCount=k.freight||k.received;k.sealRoad=k.route
 },targetY:column(...at)+h,reach,dist:D(...at),tool:0})
 if(n&&(!t.scan||time.now>=t.scan||t.scanned!==n)){
 let active=t.memorials||new Set(),seen=new Set(),visit='',budget=4,more=false; t.scanned=n
 {let col=p.z<21?0:Math.floor((p.x-12)/3.26),around=[]
 if(p.z> -20&&p.z<71&&p.x> -6)for(let j=Math.max(0,col-5)*8;j<Math.min(k.legacy,n,p.z<21?4:(col+7)*8);j++)around.push(j)
 if(n>k.legacy&&p.z>41&&p.z<202)for(let u=-30;u<=30;u+=30)for(let v=-18;v<=18;v+=18){let b=ward(p.x+u,p.z+v);if(b===undefined)continue;let first=k.legacy+b*64;for(let j=first;j<Math.min(n,first+64);j++)around.push(j)}
 for(let i of around){let [a,b]=plot(i,k),d=D(a,b);if(d>16)continue;let v=k.records[i]-1;if(v<0||v>=jobs.length)continue
 if(!active.has(i)){if(!budget){more=true;continue}budget--;let h=column(a,b);put('mem'+i,{procession:6+v},a,h,b);put('interred'+i,{relics:{kind:1}},a,h-1.19,b);if(i===3||i%8===7)put('flowers'+i,{tribute:true},a+.73,h+.04,b+.43)}seen.add(i);if(d<1)visit='#'+(i+1)+' '+name(i)+' · '+jobs[v]}}
 for(let i of active)if(!seen.has(i)){clear('flowers'+i);clear('mem'+i);clear('interred'+i)}t.memorials=seen;t.scan=time.now+(more?.04:.2)
 if(visit&&visit!==t.visiting&&!(time.now<t.remember))say(visit);t.visiting=visit}
 // A local offer never replaces a signed writ. Leave the chapel job intact.
 if(!q&&(p.z>100||p.z< -56)&&n<65536){
  for(let i=0;i<roads.length;i++){
   const [place,a,b,fee]=roads[i]
   if(Math.abs(p.z-b)>2.55||D(a-.22,b)>=2.55)continue
   if(shop>=0&&D(...counter)<D(a-.22,b))break
   const lock=k.stage?willLock:n<unlock[rank[i]]?'Needs '+unlock[rank[i]]+' graves':''
   if(!lock&&i===r&&k.assigned!==2)break
   const confirm=t.switchRoad===i&&t.switchUntil>time.now&&t.switchFrom===r
   return job(lock?'Ask':confirm?'Confirm':'Switch',[a-.22,b],clerks[i]+' · '+place,!lock&&k.approach?'Switch loses '+pendingTime(k)+' pending':fare(i)+' coins · '+(lock||unlock[rank[i]]+' graves needed'),.8,paper,()=>{
    if(lock){say(clerks[i]+': '+lock);return}
    if(k.approach&&!confirm){t.switchRoad=i;t.switchFrom=r;t.switchUntil=time.now+7;say('Release and hold again to lose '+pendingTime(k)+' pending',3);return}
    t.switchRoad=null;k.measured=false;k.movingTime=0;k.route=i;k.assigned=1;k.met=false;k.approach=0;k.legBest=0;say('Now seeking · '+place)
   },1.42,2.55)
  }
 }
 if(k.stage||k.assigned===2)return null
 const reason='Bring '+who+' home · '+clerks[r]+' at '+town
 if(shop>=0&&!q&&D(X,Z)>2.55)return job('Trade',counter,merchant+' · market','Supplies & cart parts',.42,paper,()=>{t.openTrade=true});if(!q&&n>=65536)return job('Visit',[14,-1.99],'Register complete','All plots preserved',1,paper,()=>{});const wing=fork(r)[0],outer=Math.abs(p.x)>32||p.z< -25
 if(!q&&wing&&outer&&p.z>34&&Math.abs(p.x-wing)>2.6&&p.x*wing<55*52)return job('Walk',[wing,37],wing<0?'West lane':'East lane',reason,1,paper,()=>{},0,0)
 if(!q&&wing&&!outer&&p.z>=35.6)return job('Walk',[wing,37],wing<0?'West lane':'East lane',reason,1,paper,()=>{},0,0)
 if(!q&&p.x>10.1&&p.x<21.5&&p.z<9&&p.z> -10)return job('Walk',[9,-.5],'Cemetery arch',reason,1,paper,()=>{},0,0)
 if(!q&&!outer&&p.z<22.6)return job('Walk',[0,p.z<8?9.15:24],p.z<8?'South gate':'Stone gap',reason,1,paper,()=>{},0,0);if(!q&&!outer&&p.z<35.6)return job('Walk',[0,37],'Outer lane',reason,1,paper,()=>{},0,0);if(!q&&!k.met&&D(X,Z)>12&&ahead(r,p.x,p.z,false))return job('Walk',ahead(r,p.x,p.z,false),'Bend · '+town,reason,1,paper,()=>{},0,0);if(!q&&!k.met)return job('Speak',[X-.22,Z],clerks[r]+' · '+town,who+' · '+fare(r)+' coins at gate',.8,paper,()=>{k.met=true
 if(r===0&&erasReturn(k)){
  k.erasThanks=true
  say('Mencía: You kept your word. Thank you for bringing our dead home.',4)
 }else say(clerks[r]+': Take '+who+' home to the parish.',4)},1.42,2.55);if(!q)return job('Sign',[X,Z],clerks[r]+(cap[c]>1?' · group writ · up to '+Math.min(cap[c],65536-n):' · parish writ'),(r===0?who+' · ':'')+'Gate → plot ~'+fieldWalk(n,1,k)+' m · '+pendingTime(k)+' credit',1,paper,()=>{k.wish=1+n%3;k.signedRate=pay;k.signedBonus=bonus(r);k.met=false;k.phaseRoad=1;k.manifest=0;k.legBest=.00001;k.rite=0;k.duty=Math.min(36000,k.duty+k.approach);k.earned=k.approach;k.approach=0;say(clerks[r]+': '+request(r,k),3)},.84)
 if(q===1){let h=rank[r];if(h&&!k.rite)return job(['','Brush','Read','Light wick'][h],[X,Z],town,['','Clean soot before wrapping','Inspect the seal','Light the vigil taper'][h],1.6,h===2?paper:cloth,()=>{k.rite=1},1)
 const wash=h!==1&&label==='Wash'
 const j=job(h===1?'Wrap':label,[X,Z],request(r,k),'Release in gold · hold again',2+h,wash?'cdn/sfx-small-clay-bowl-set-down-on-wooden-table-short-knock.mp3':cloth,()=>{k.phaseRoad=2;k.rite=0},wash?1.04:.75);j.promise=true;j.center=.29+.042*((k.wish||1)-1)+((r*7+12)%24)*.02;j.gesture=/Bow|Pause/.test(j.title)?1:/Press/.test(j.title)?2:/Tie|Cross|Bind/.test(j.title)?3:4;return j}
 if(q===2)return job(c?'Load':'Hoist',[X,Z],name(n+k.freight),jobs[profile(n+k.freight,rank[r])]+' · '+pounds(n+k.freight)+' lb',2,rope,()=>{t.settle=time.now;k.freight++;k.legBest=0;k.phaseRoad=3;if(c===1)say('Handcart · one aboard, weight off your shoulders',4);if(k.freight===1&&n===0)pageMoment('The first journey home')})
 if(q===3&&k.freight<cap[c]&&k.burials+k.freight<65536&&D(X,Z)<2.2){
  const rider=name(n+k.freight)
  if(!k.rite)return job('Bind',[X,Z],rider,'Bind another or leave for church',1.5,cloth,()=>{k.rite=1})
  return job('Load',[X,Z],rider,pounds(n+k.freight)+' lb · +'+(k.signedRate||pay)+' coins',2,rope,()=>{k.freight++;k.rite=0})
 }
 if(q===3&&ahead(r,p.x,p.z,true))return job('Return',ahead(r,p.x,p.z,true),'Bend toward home','Keep to the worn lane',1,rope,()=>{},0,0)
 const south=p.z>25.4,inside=p.z<22.6
 if(q===3&&wing&&outer&&p.z<35.6)return job('Return',[wing,37],'Round the parish','Follow the outer lane',1,rope,()=>{},0,0)
 if(q===3&&(p.z>38.5||Math.abs(p.x)>1.2&&p.z>35))return job('Return',[0,37],'Through the stone gap','Join the lane before turning north',1,rope,()=>{},0,0)
 if(q===3&&south)return job('Return',[0,24],'To the south lane',c?k.freight+' aboard · through the gap':pounds(n)+' lb · shoulder carry',1,rope,()=>{},0,0)
 if(q===3&&p.z>10.6)return job('Walk',[0,9.15],'South gate','To Fray Mateo',1,rope,()=>{},0,0)
 if(q===3)return job('Deliver',[0,6.46],'Fray Mateo',c?k.freight+' aboard · inside gate':pounds(n)+' lb · hand over',2,paper,()=>{k.rite=0;t.settle=time.now;k.received=k.freight;k.manifest=k.freight;k.freight=0;k.phaseRoad=4;k.legBest=0;let receipt=quote(k,r,k.received);k.tripFare=receipt;k.coins+=receipt;record(k,1,r,receipt,k.received,n);say('Fare paid · +'+receipt+' coins · '+who+' awaits burial'+(k.received>1?' · '+k.received+' left':''),5)})
 if(n<4&&p.z<9.6&&p.z> -10&&p.x> -11&&p.x<21.5){
  if(p.x<11.9)return job('Walk',[12.6,-.5],'East gate · Camposanto','Through the cemetery arch',1,rope,()=>{},0,0)
 }else if(p.x>10&&p.x<21.5&&p.z<9&&p.z> -10)return job('Walk',[9,-.5],'West through the arch','Return to the churchyard',1,rope,()=>{},0,0)
 else if(n<4)return job('Walk',[0,7],'South gate','Enter the churchyard',1,rope,()=>{},0,0)
 else if(inside)return job('Walk',[0,p.z<8?9.15:24],p.z<8?'South gate':'Stone gap','To south burial field',1,rope,()=>{},0,0)
 // Guide arrivals through the gap rather than straight at the bank.
 if((q===4||q===6)&&p.z<35.6&&p.z>=22.6)return job('Walk',[0,36.6],'Through the stone gap','Stay on the lane past the bank',1,rope,()=>{},0,0)
 if(q===4&&n>=k.legacy&&p.z<40&&Math.abs(p.x-x)>4)return job('Walk',[x,37],'Parish terrace '+(1+Math.floor((n-k.legacy)/64)),'Follow the headland',1,dig,()=>{},0,0)
 if(q===4&&D(x,z)>2.6)return job('Walk',[x,z-1.38],(n<4?'Camposanto':n>=k.legacy?'Terrace '+(1+Math.floor((n-k.legacy)/64)):'Old field')+' · plot '+(n+1),'Approach the near edge',1,dig,()=>{},0,0)
 if(q===4||q===6){let cut=q===4;if(cut&&Math.abs(p.x-x)<1.42&&Math.abs(p.z-z)<.84)return job('Stand',[x,z+(p.z>z?1.38:-1.38)],'Step beside the plot','Leave room for the spade',1,dig,()=>{},0,0);let j=job(cut?'Cut':'Cover',[x,z],cut?(n<4?'Camposanto':n>=k.legacy?'Terrace '+(1+Math.floor((n-k.legacy)/64)):'Old field')+' · plot '+(n+1):'Return the soil',who+' · '+jobs[role],4,dig,()=>{
 change(1,x,y-.51,z,[2.25,cut?1.91:1.25,1.07],cut?null:'loam',false);k.sink=0;k.phaseRoad++},.1,2.65);j.tool=4;return j}
 if(q===5){if(k.rite===2)return job('Check',[x,z],'Hard landing','Check both ropes',2,rope,()=>{k.phaseRoad=6;k.rite=0;k.sink=0})
 return job('Inter',[x,z],who,rank[r]>=2?'Release midway to brake':'Hold to lower',3,rope,()=>{if(rank[r]>=2&&!k.rite)k.rite=2;else{k.phaseRoad=6;k.rite=0}k.sink=0},.32)}
 return job('Mark',[x,z],stones[role],who+' · '+jobs[role],2,ring,()=>{k.legBest=0;k.records[n]=role+1;if(k.linenSpent)k.linenSpent--;k.burials++;k.stock[rank[r]]+=2;record(k,2,r,2,1,n);k.received--;if(!k.received){if(k.tripFare&&k.tripTime){let slot=band(r)*2+(k.manifest>1?1:0);k.sampleTime[slot]+=k.tripTime;k.samplePay[slot]+=k.tripFare;k.sampleCount[slot]++;if(k.measured&&k.movingTime>0){k.activeTime[slot]+=k.movingTime;k.activePay[slot]+=k.tripFare;k.activeLoads[slot]+=k.manifest;k.activeCount[slot]++}k.measured=false;k.movingTime=0}k.tripFare=0;k.tripTime=0;k.manifest=0;k.signedRate=0;k.signedBonus=0};k.phaseRoad=k.received?4:0;t.remember=time.now+8;t.resting=who+' at rest · +2 '+goods[rank[r]];say(t.resting+' · '+(k.received?name(n+1)+' next · '+k.received+' left':goalText(k)),7);if(!n||unlock.includes(n+1))pageMoment('A place for '+who)},.5)
}
export function convoy(t,k,j,u,working,dt,put,clear){
 if((k.stage||k.assigned===2||(!k.phaseRoad&&!k.cart))&&!t.roadParts?.size)return
 const p=t.at,q=k.phaseRoad,c=k.cart,[,X,Z]=roads[k.route],g=column(X,Z),v=working&&j.road?u:0
 let a=t.rotation.y
 if(c){let edge=Math.abs(p.x)<1.28&&p.z>8&&p.z<26
 let heading=t.trackHeading??a
 // Back through the lane on the same side of the hitch. A reversal
 // changes the wheel travel, not which end of the rig leads.
 const prior=t.drawbar??a
 const reverse=Math.cos(heading-prior)<-.35&&(edge||Math.cos(heading-a)<-.15)
 let angle=edge?(Math.cos(prior)>=0?0:Math.PI):heading+(reverse?Math.PI:0)
 if(t.drawbar===undefined||edge||t.firstPull&&t.roadStep)t.drawbar=angle
 else if(t.roadStep)t.drawbar+=Math.atan2(Math.sin(angle-t.drawbar),Math.cos(angle-t.drawbar))*Math.min(1,t.roadStep*1.7)
 t.firstPull=!t.roadStep&&t.trackHeading===undefined
 a=t.drawbar}
 let s=Math.sin(a),d=Math.cos(a)
 t.grip=null;const live=new Set(),add=(id,type,x,y,z,turn=0)=>{id='road'+id;live.add(id);let o=put(id,type?{procession:type}:{relics:{kind:1}},x,y,z);if(type&&o.procession!==type)o.procession=type;o.at=[1,x,y,z];o.rotation=[0,turn,0];return o}
 if(q&&q<=3&&k.freight<cap[c]&&k.burials+k.freight<65536&&Math.hypot(X-p.x,Z-p.z)<24){let f=['Load','Hoist'].includes(j.label)?v:0;t.grip=add('load',0,X+(p.x-X)*f,g+.74+(p.y+.52-g-.74)*f,Z+(p.z-Z)*f+(roads[k.route][4]==='Wash'?.09*(1-f):0),a*f)}
 if(q===3&&!c){let o=add('bundle',0,p.x+.324*d-.12*s,p.y+.46+.002*Math.sin(time.now*2),p.z-.324*s-.12*d,a+1.57);o.rotation.x=.09}
 if((q&&q<=3||!q&&(p.z>24||Math.abs(p.x)>32||p.z< -25))&&c){distance+=(t.roadStep||0)*Math.cos((t.trackHeading??a)-a);let pos=(id,type,l,f,h)=>{let x=p.x+l*d+f*s,z=p.z-l*s+f*d;if(Math.abs(p.x)<1.32&&(Math.abs(z-9.2)<1.8||Math.abs(z-24)<1.8))x=l*d;return add(id,type,x,column(x,z)+h,z,a)}
 let wheels=[];for(let i of [-1,1]){let wheel=pos('wheel'+i,16,i*(c===1?.46:.75),1.86,.48);wheel.rotation.x=-distance/.47;wheels.push(wheel);}
 if(c===3)for(let i of [-1,1]){let rear=pos('back'+i,16,i*.75,2.62,.48);rear.rotation.x=-distance/.47;wheels.push(rear)}
 const lean=axle(t,k,wheels,dt,distance);lean(pos('frame',12+c,0,1.86,0),0,0)
 for(let i=0;i<k.freight;i++){let l=c===1?0:i%2?.31:-.31,o=pos('parcel'+i,0,l,1.86,.71);lean(o,l,.71+.34*Math.floor(i/2));o.rotation.y=a+1.57;o.rotation.x=o.rotation.z;o.rotation.z=0}
 if(c===3){
 // Draw alongside on the apron, not through the clerk or the keeper's eye line.
 let range=Math.hypot(p.x-X,p.z-Z)
 if(range>10)for(const [,x,z] of roads)if(Math.abs(x-p.x)<10&&Math.abs(z-p.z)<10)range=Math.min(range,Math.hypot(x-p.x,z-p.z))
 const lead=Math.max(0,Math.min(1,(10-range)/6)),side=1.18*lead,fore=-1.95+lead*2.14
 pos('horse',17,side,fore,0);for(let i of [-1,1])for(let h of [-1,1]){let leg=pos('leg'+i+h,18,side+i*.2,fore+h*.55,.91);leg.rotation.x=i*h*.49*Math.sin(distance*3);if(t.roadStep&&Math.floor(distance*3/Math.PI)!==Math.floor((distance-t.roadStep)*3/Math.PI)&&i*h===(Math.cos(distance*3)>0?1:-1))hoof(leg,t)}} }
 if(q===1||q===2||q===5||q===6){const b=piecesForBand(q,k,X,Z,g);if(Math.hypot(p.x-b[0],p.z-b[2])<20){let id='roadthread';live.add(id);let o=put(id,{thread:1},...b);o.thread=k.route===4?1:k.route===11?3:1+k.route%3;o.rotation.y=j.promise&&j.gesture===3?Math.sin(u*6)*.55:0;o.rotation.x=j.promise&&j.gesture===1?.22*Math.sin(u*3.14):0;o.size.x=j.promise&&j.gesture===2?1+u:1;o.at=[1,b[0]+(j.promise?.42*(u-j.center):0),b[1],b[2]]}}
 if(q===1&&rank[k.route]===3&&Math.hypot(X-p.x,Z-p.z)<18)add('taper',19+4+k.rite,X-.68,g+.76,Z-.27)
 if(q>=4){let [x,z]=plot(k.burials,k),y=column(x,z);if(Math.hypot(x-p.x,z-p.z)<26){if(q===5||q===6)add('rest',0,x,y+(q===6||k.rite===2?-.89:.63-1.52*k.sink),z);if(q===7)add('soil',6+profile(k.burials,rank[k.route]),x,y-.16,z)}}
 for(let id of t.roadParts||[])if(!live.has(id))clear(id);t.roadParts=live
}


// Timing belongs to the family, never to a randomly rolled weight.
const wishes=['Tie the wheat braid','Fold soot inward','Press the guild seal','Bow on the bell','Match the blue stitch','Cross the wool ties','Turn the black hem','Bind the sailcloth','Press the charter','Bow at the watch','Pause for silence','Match the red seam','Tilt the rinsing bowl','Press the inn seal','Pause at the prayer','Bow by the bed','Tie the pine cord','Press the town seal','Bow by the light','Bind the flax','Press the gold seal','Fold the snow veil','Bow at the prayer','Cross the oak ties']
export const request=(i,k)=>wishes[i]+['',' · twice folded',' · tuck the hem'][k?.phaseRoad&&k.route===i?(k.wish||1)-1:(k?.burials||0)%3]
export function preparation(k){
 const fever=k.ail[1]>55
 if(k.ail[0]>55)return (fever?'Fever slows you. ':'')+(k.dose[0]?'Wash packed for infection':k.plants[3]&&k.plants[5]?'Infection · wash herbs ready at Botica':'Infection · brew wash at Botica')
 if(k.ail[0])return k.rolls?'Cut · bandage packed':'Cut · roll linen at home'
 if(fever)return 'Fever slows you · syrup or dry warmth'
 return ''
}
export function goalText(k){
 let a=k.cart,n=k.burials
 if(n>=65536)return 'Register complete'
 if(a===3)return 'Next tended row · '+(8-n%8)+' graves'
 const need=cost[a][0]-(k.fitted?fees[a]:0)-k.coins,oak=cost[a][1]-k.stock[0]
 if(!a&&n>=2&&need<=fare(0)&&oak<=2&&(n<3||need>0||oak>0))return 'One Las Eras burial covers the handcart'
 if(!a&&n<3)return 'Handcart · '+n+'/3 graves · '+k.coins+' coins · '+k.stock[0]+' axle stock'
 for(let i=0;i<4;i++)if(k.stock[i]<cost[a][1+i])return rig[a+1]+' needs '+(cost[a][1+i]-k.stock[i])+' '+goods[i]+' · '+roads[[0,1,11,3][i]][0]+(unlock[i]>n?' at '+unlock[i]+' graves':'')
 if(need>0)return rig[a+1]+' · '+need+' coins short'
 if(n<[3,30,300][a])return rig[a+1]+' · '+n+'/'+[3,30,300][a]+' graves'
 if(a===2&&k.duty<36000)return 'Carriage · '+Math.ceil((36000-k.duty)/60)+' min duty left'
 return rig[a+1]+' ready · Roads → Workshop'
}
function piecesForBand(q,k,X,Z,g){if(q<3)return [X-.14,g+.74,Z+(roads[k.route][4]==='Wash'?.09:0)];let [x,z]=plot(k.burials,k);return [x-.14,column(x,z)+(q===6||k.rite===2?-.89:.63-1.52*k.sink),z]}
