import {chunks,pileRows,restTime,fireTime,embers} from './timber.js'
import {spots} from './distil.js'
import {herbs,names,pairs,base,heat,pages} from './simples.js'
import {airLoss,forecast} from './weather.js'

const count=(k,i)=>i<6?k.plants[i]:k.wildStock[i-6]
const measure=i=>i===6?4:i===7?2:i
function patch(t,k,i){
 const {x,z}=t.at
 let d=Infinity,at=null
 function offer(X,Z){const a=Math.hypot(X-x,Z-z);if(a<d){d=a;at=[X,Z]}}
 for(let j=i;i<6&&j<spots.length;j+=6)if(!(j<24?k.cuttings[j]:k.southCuts[j-24]))offer(...spots[j])
 if(x*x+z*z>3600&&k.wildCount<128)for(const o of near(t,28,'wilds','sierra','at'))if(o.sierra===(i<6?i:i+5)&&o.siteI!==undefined)offer(o.at.x,o.at.z)
 return at
}
export function herbGuide(t,k){
 const i=t.herbPin
 if(i==null)return null
 if(k.plants[measure(i)]){t.herbPin=null;return null}
 const at=patch(t,k,i)
 return at?{at,label:herbs[i]}:null
}
function pin(c,i){
 const {k,t}=c,marked=t.herbPin===i
 if(!marked&&k.plants[measure(i)])return {l:herbs[measure(i)],r:'In stock'}
 const at=patch(t,k,i)
 if(!marked&&!at)return {l:herbs[i],r:i<6?'Regrowing':'Seek on roads'}
 return {l:(marked?'Unpin ':'Pin ')+herbs[i],r:at?Math.ceil(Math.hypot(at[0]-t.at.x,at[1]-t.at.z))+' m':'Out of sight',blue:true,tap:()=>{
  if(!marked&&(k.plants[measure(i)]||!patch(t,k,i)))return c.msg('Check the herbarium again')
  if(!marked)t.visitingPlot=undefined;t.herbPin=marked?null:i;c.msg(marked?'Pin lifted':herbs[i]+' marked')
 }}
}
export function boticaBook(c){
 const {k,t,id,n,go}=c
 const link=(l,r,page,num=0,key)=>({l,r,blue:true,tap:()=>go(page,num),key})
 const leaf=(title,sub,art,rows)=>({title,sub,art,rows})
 const specimen=i=>link(herbs[i],String(count(k,i)),'herb',i)
 const recipe=i=>link(names[i],['Cuts','Chills','Burns','Strain'][i],'recipe',i,i+1)
 const water=Math.max(0,4-k.waterUsed),r=k.recipe,phase=k.phase
 const state=['Empty','Grind','First herb','Second herb','Turn glass','Steeping','Bottle'][phase]
 const pot=link(phase?names[r]:'Pot set for',phase?state:names[r],'recipe',r)
 if(id==='herb'||id==='boticaHerbs'){
  const i=id==='herb'&&pages[n+2]?n:0,[name,note,use]=pages[i+2],h=measure(i)
  const left=leaf(herbs[i],name.split('·')[1].trim(),'herb'+i,[note,{l:'Held',r:String(count(k,i))},use,...(i<6?[]:[specimen(h)]),pin(c,i),...pairs.flatMap((p,j)=>p.includes(h)?[recipe(j)]:[])])
  const right=leaf('Herbarium','Hold Pick at a sprig','flower',herbs.map((_,j)=>j).filter(j=>j!==i).map(specimen))
  return [left,right]
 }
 if(id==='recipe'&&pairs[n]){
  const active=phase&&r===n,goal=heat[n],p=pairs[n],yieldN=active&&k.spoilt?1:2
  const rows=[{l:base[n],r:base[n]==='Water'?active?'Poured':water+' / 4':'In shed'},...p.map((i,j)=>active&&phase>=(j?4:2)?link(herbs[i],'Used','herb',i):specimen(i)),{l:'Keep for 10 s',r:(goal-7)+'–'+(goal+7)+'°'}, {l:active&&k.spoilt?'Too hot':'Clear yield',r:yieldN===1?'1 dose':'2 doses'},k.dose[n]?link('Treatment',k.dose[n]+' packed','remedy',n):{l:'In satchel',r:'None'}]
  const sub=p.includes(4)?6:p.includes(2)?7:null
  if(sub!==null)rows.push(link('2 '+herbs[sub],'1 '+herbs[measure(sub)],'herb',sub))
  const guide=[{l:k.raised?'Raised':'Low pot',r:Math.round(k.temp)+'° · '+Math.ceil(k.coal)+' s fuel'}]
  if(active&&phase===5)guide.push({steps:Math.min(10,Math.floor(k.sand)),total:10})
  if(active&&phase===6&&k.dose[n]+yieldN>255)guide.push({l:'Make room in satchel',red:true})
  if(!active){for(const h of p)if(!k.plants[h])guide.push(pin(c,h))
   if(!water&&base[n]==='Water')guide.push('Refill at the blue jar by the shed door.')}
  guide.push((phase&&!active?'Finish the other batch first. ':!phase&&n!==r?'Tap the name at the pot to change recipes. ':'')+(goal<60?'Raise before turning the glass.':goal>80?'Drop the pot and pump the bellows.':'Drop the pot without pumping.')+' Steeping needs no stirring. Too hot costs a dose.')
  return [leaf(names[n],'For '+['cuts and infection','chills and fever','burns','strain'][n],'flask',rows),leaf('Stillroom','Shed behind the cottage','hearth',guide)]
 }
 const draught=airLoss(),hot=k.heat>embers,sky=typeof c.weather==='string'&&c.weather||forecast()
 const history=link('Controls & history','','history')
 if(id==='hearth')return [leaf('Hearth','Cottage west of the oaks','hearth',[
  {l:hot?'Flame':k.heat?'Embers':'Cold',r:fireTime(k.heat)}, {l:'Room warmth',r:Math.round(k.roomHeat*100)+'%'},{l:'Billets laid',r:chunks(k)+' / 5'},{l:'Billet rack · tap next',r:k.wood+' / 10'},...pileRows(k,t),
  {l:'Door',r:k.hutOpen?'Open':'Shut'}, {l:'Open shutters',r:((k.shutters&1)+((k.shutters>>1)&1))+' / 2'}, {l:'Draught',r:Math.round(draught*100)+'%'}, {l:'Sleep',r:'2 / 4 / 6 / 8 h'}]),
  leaf('Field notes',sky,'keeper',[link('Rest remaining',Math.ceil(k.rested)+' s','keeper'),{l:t.inFord?'In the ford':'On land',r:Math.round(k.wetness*100)+'% wet'},'Deep water slows the crossing and soaks wool. A snowy bank is no bridge.', 'After the tree falls, hold Limb, then Split, then Gather. Release between steps. Carry up to six billets. Hold Stow once per billet at the ten-slot rack. Pine catches quickly. Oak burns longer. Coals leave room for five fresh logs.', 'Home Warmth · 25 / 50 / 75 / 100%. Soaked wool dries in about 56 / 48 / 40 / 32 seconds away from direct fire and incoming weather. Snow melts first. Warmth also eases deep cold and speeds recovery from chills and fever once warm and dry. Wash infection first.', 'Stone and clay stay warm after the fire dies. Fire burns during sleep. 4, 6 or 8 hours give 10, 15 or 20 minutes of faster tools, walking and stamina recovery.',history,link('Botica','','botica')])]
 return [leaf('Botica','Remedies of the parish','flask',[...names.map((_,i)=>recipe(i)),link('Herbarium','8 plants','boticaHerbs',0,5),link('Linen','Bandages','linen'),link('Hearth','Shelter & rest','hearth'),phase?pot:{l:'Water',r:water+' / 4'}]),
 leaf('Hearth',sky,'hearth',[{l:hot?'Fire':k.heat?'Embers':'Cold hearth',r:fireTime(k.heat)},{l:'Shelter',r:draught>.1?'Draught':'Cottage'},{l:'Crossing',r:t.inFord?'Wading':'Dry land'},'Past the south gate, find oak to the east and the cottage west. The stillroom stands behind the house.','Any split fuel works. Axle stock is separate. Stack, kindle and follow the work prompts. Feed before the fire dies.'])]
}
