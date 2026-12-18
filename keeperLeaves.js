import {health,linenReason,wrapCut,names,pairs,herbs,sicknessRate,applyDose} from './simples.js'
import {pounds} from './register.js'
import {sound} from 'lib/sound'
const clock=s=>Math.floor(Math.ceil(s)/60)+':'+String(Math.ceil(s)%60).padStart(2,'0')
const effects=['Double recovery','Half sprint cost','17% faster loaded','Full breath · +20% speed']
const benefits=['Cuts & infection','Chills & fever','Burns','Strain']
const link=(l,r,tap,blue=false,red=false)=>({l,r,tap,blue,red})
let refresh=-1,deadline=0,session=-1
function take(c,i){
 const k=c.k
 if(!k.dose[i])return c.go('recipe',i)
 if(k.boons[i]&&!k.ail[i]&&!(session===c.session&&refresh===i&&deadline>time.now)){
  refresh=i;deadline=time.now+3;session=c.session;c.msg('Already active · repeat to refresh');return
 }
 const count=k.dose[i];applyDose(k,i)
 if(k.dose[i]<count){refresh=-1;sound('cdn/sfx-glass-potion-bottle-cork-chime.mp3');c.msg(names[i]+' · '+effects[i])}
}
export function condition(k,t){
 const a=k.ail, rate=sicknessRate(k,t), wet=k.wetness, snow=k.powder, temp=k.warmth
 return {wool:(wet>=.75?'Soaked':wet>=.4?'Wet':wet>=.12?'Damp':'Dry')+(snow>=.75?' · caked':snow>=.4?' · snow':snow>=.12?' · snow dust':''),
 heat:temp<=-.79?'Hypothermia':temp<-.52?'Cold':temp<=-.26?'Chilly':temp>=.79?'Sweltering':temp>=.53?'Hot':temp>=.26?'Warm':'Comfortable',
 illness:[a[0]>55?'Infected':a[0]?'Cut':'Clear',a[1]?(a[1]>55?'Fever':'Chills')+(rate<0?' easing':rate>0?' rising':' steady'):rate>0?'At risk':'Clear',a[2]?'Healing':'Clear',a[3]?'Strained':'Clear']}
}
function groundRows(t){
 const rows=[{l:'Underfoot',r:t.soil?.name||'—'}],w=t.rims
 const label=s=>s.depth>.14?'Deep water':s.name
 if(w?.length===2)rows.push({l:'Left wheel',r:label(w[0])},{l:'Right wheel',r:label(w[1])})
 if(w?.length===4){
  for(const [i,side] of ['left','right'].entries()){
   const front=label(w[i]),rear=label(w[i+2])
   if(front===rear)rows.push({l:'Both '+side+' wheels',r:front})
   else rows.push({l:'Front '+side,r:front},{l:'Rear '+side,r:rear})
  }
 }
 return rows
}
function slows(t){
 if(!t.drags?.length)return []
 return ['Slowdowns multiply. Each factor below 1 reduces pace.',...t.drags.map(([l,v])=>({l,r:'× '+Number(v.toFixed(3))}))]
}
export function keeperBook(c){
 const {k,t,id,n,go}=c,{wool,heat,illness}=condition(k,t),a=k.ail
 const stock=i=>i<6?k.plants[i]:k.wildStock[i-6], first=[0,1,2,3].find(i=>a[i])??0
 const ail=i=>link(['Wound','Illness','Burn','Wrist'][i],illness[i],()=>go('remedy',i),false,!!a[i])
 const use=i=>link((k.dose[i]?session===c.session&&refresh===i&&deadline>time.now?'Refresh ':'Take ':'View recipe · ')+names[i],k.dose[i]?String(k.dose[i])+' left':'Empty',()=>take(c,i),true)
 const flask=i=>link(names[i],k.dose[i]+(k.boons[i]?' · '+clock(k.boons[i]):''),()=>go('remedy',i),false,!!a[i])
 const sprig=i=>link(herbs[i],String(stock(i)),()=>go('herb',i))
 const pot=()=>go('botica'),tools=()=>go('tools'),sat=()=>go('satchel')
 const toolRows=[{l:'Spade',r:Math.floor(k.edge)+'%'},{l:'Mattock',r:Math.floor(k.pick)+'%'}]
 const leaf=(title,sub,art,rows)=>({title,sub,art,rows})
 const bandage=link(linenReason(k)||'Use bandage',String(k.rolls),()=>{const a=k.rolls;c.msg(wrapCut(k));if(k.rolls<a)sound('cdn/sfx-soft-cloth-rustle.mp3')})
 if(id==='linen')return [leaf('Linen','Cottage clothesline','satchel',['Face the hanging sheets just east of the cottage. Wash worn linen with one water measure. Refill at the blue jar in Botica.','Rain and snow slow drying. Stand near the hot cottage fire with damp linen to speed it up. Once dry, at the line tear strips along the weave, then roll two bandages. Carry up to six.',{l:'Packed',r:String(k.rolls)},'For fresh cuts only. Infection needs Pilgrim wash.']),leaf('Supplies','Linen work','flask',[{l:'Old sheets',r:String(3-k.linenSpent)},'One returned per burial, up to three.',{l:'Water',r:String(4-k.waterUsed)},k.dryTime?'Drying · fair weather seconds: '+Math.ceil(k.dryTime)+' s':k.linenStep===1?'Ready to tear':k.linenStep===2?'Ready to roll':'Wash linen first',flask(0)])]
 const linen=link('How to craft','Bandages',()=>go('linen')),tonics=leaf('Remedies','Doses & time left','flask',[bandage,linen,...names.map((_,i)=>flask(i))])
 if(id==='remedy')return [leaf(names[n],benefits[n],'flask',[
  {...ail(n),tap:null},{l:'In satchel',r:k.dose[n]+(k.dose[n]===1?' dose':' doses')},use(n),effects[n]+'. '+(k.boons[n]?clock(k.boons[n])+' remaining.':(n===1?'10':'5')+' minutes.'),...pairs[n].map(sprig),k.dose[n]&&link('View recipe','›',()=>go('recipe',n)),n===1&&a[0]>55?'Wash the infection first or sickness will return.':'For play only.']),tonics]
 if(id==='tools')return [leaf('Tools','Parish work','satchel',[...toolRows,k.clean?'Cleaned. Finish honing at the bench.':'Clean and hone at the bench west of the chapel. Sharper edges ease the work.',{l:'Billet rack',r:k.wood+' / 10'},link('Hearth','›',()=>go('hearth'))]),leaf('Equipment','On the road','cart',[...['Sling','Boots','Gloves'].map((l,i)=>({l,r:k.gear&(1<<i)?'Worn':'Not owned'})),{l:'Purse',r:k.coins+' coins'},link('Outfit','Gear',()=>go('gear'),true),link('Trade stock','Workshop',()=>go('shop'))])]
 const bag=leaf('Satchel',k.coins+' coins · '+Math.max(0,4-k.waterUsed)+'/4 water','satchel',[
  bandage,linen,{l:'Billet rack',r:k.wood+' / 10'},...names.map((_,i)=>flask(i)),...herbs.map((_,i)=>sprig(i)),link('Trade goods','›',()=>go('shop',0,1))])
 const burden=k.freight?(k.cart?k.freight+' aboard':pounds(k.burials)+' lb'):k.stage===9?c.mass+' kg':'None'
 if(id==='health')return [leaf('Condition',heat,'keeper',[
  link('Wool',wool,()=>go('hearth')),...[0,1,2,3].map(ail),{l:'Rest',r:k.rested?clock(k.rested):'No bonus'},link('Shelter & fire','›',()=>go('hearth'))]),leaf('Pace',t.shortOfBreath?'Recovering':'Breath '+Math.ceil(100-k.fatigue)+'/100','cart',[
  {l:'Load',r:burden},...groundRows(t),link('Lift motion',k.steady?'Reduced':'Natural',()=>{k.steady=!k.steady}),...slows(t),...(k.freight&&!k.cart?['Carrying by shoulder slows you and spends more breath running.']:[]),...(k.rested?[['Well rested','Short sleep','Restored','Rested','Well rested'][k.sleepRank]+' · faster steps, tools and breath recovery.']:[]),...(a[1]||a[3]?['Illness or strain slows your steps.']:[]),...(a[0]||a[2]||a[3]?['Injury slows your hands.']:[]),...(k.wetness>=.12||k.powder>=.12||Math.abs(k.warmth)>=.26?['Wet or snowy wool, cold and heat slow travel and work.']:[]),...(t.inFord?[t.fordPace<1?'Water drags on your steps.':'Shallows · no extra drag.']:[]),...names.map((_,i)=>flask(i))])]
 return [leaf('Keeper','San Bartolomé · 1475','keeper',[
  {l:'Fitness',r:health(k)+' / 100'},a[0]?link(a[0]>55?'Infection · wash':'Cut · '+Math.ceil((55-a[0])/.36)+' s left','Wash recipe',()=>go('recipe',0)):null,'Fitness reflects slower steps and work, not a death clock.',{l:'Breath',r:Math.ceil(100-k.fatigue)+' / 100'},
  a[first]&&(first!==0||k.dose[0])?link(k.dose[first]?'Treat · '+names[first]:'View recipe',k.dose[first]?illness[first]:names[first],()=>go(k.dose[first]?'remedy':'recipe',first),true):null,
  ...[0,1,2,3].filter(i=>a[i]).map(i=>({...ail(i),tap:null})),
  link('Condition & pace',burden==='None'?'Details':burden,()=>go('health')),link('Equipment','Tools',tools),
  {l:'Wool',r:wool},{l:'Warmth',r:heat},{l:'Rest',r:k.rested?clock(k.rested):'No bonus'}]),bag]
}
