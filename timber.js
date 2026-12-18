// Equal volume splits. Seconds and strike counts are game values, not physical units.
export const woods=[
 ['Holm oak','Very dense · lasting coals',90,5,0,9.4],
 ['Maritime pine','Pitch rich · spits sparks',57,3,1,5.4],
 ['Stone pine','Resinous · quick flame',62,3,.62,6.3],
 ['White willow','Light · wet sapwood',38,2,.02,12],
 ['Black alder','Soft · even flame',49,3,.03,8],
 ['Kermes oak','Dense scrub · hot coals',81,4,.05,9],
 ['Quejigo oak','Hard · steady embers',78,4,0,9],
 ['Old holm oak','Knotted · deep coals',96,8,0,10]]
// Cottage splits burn on a bed of coals. The small stillroom burner and axe use the original wood score.
export const duration=w=>30*w[2]
export const embers=300
export function fireTime(s){let n=Math.ceil(s);return n>=3600?Math.floor(n/3600)+'h '+Math.floor(n%3600/60)+'m':n>=60?Math.floor(n/60)+'m '+n%60+'s':n+'s'}
export const restTime=k=>Math.round(45+100*k.roomHeat)
export const timberFields={armful:'u8',armKind:'u8',armSeed:'u16',pileSeed:'u16[10]',limbed:'u8[524]',splitHits:'u8[524]',coalTime:'f32',bedReady:'bool',logMark:'u16[5]',fuelLeft:'f32[5]',serialLog:'u16',roomHeat:'f32',longFire:'bool',potStart:'f32',pileKind:'u8[10]',fireKind:'u8[3]',upperLogs:'u8[2]',potKind:'u8',cutClock:'f32',cutAngle:'f32[512]',cutX:'f32[512]',cutZ:'f32[512]',cutEnd:'f32[512]',cutState:'u8[512]',oakLeft:'u8[12]'}
export function store(k,n,type){let q=Math.min(n,10-k.wood);for(let i=0;i<q;i++){k.pileKind[k.wood]=type;k.wood++}return n-q}
export function nextWood(k){return woods[k.wood?k.pileKind[k.wood-1]:0]}
export function pileRows(k,t){return Array.from({length:k.wood},(_,i)=>{let j=k.wood-1-i,w=woods[k.pileKind[j]];return {l:(i?'':'Next · ')+w[0],r:fireTime(duration(w)),blue:true,tap:()=>{if(j>=k.wood)return;let seed=k.pileSeed[j];k.pileSeed[j]=k.pileSeed[k.wood-1];k.pileSeed[k.wood-1]=seed;let a=k.pileKind[j];k.pileKind[j]=k.pileKind[k.wood-1];k.pileKind[k.wood-1]=a;t.racked=-1;t.coldKey=0}}})}

// Keep the original three save slots. Upper logs are fresh until they drop.
export const firePower=n=>[0,.34,.64,1,1.32,1.65][Math.min(5,n)]
// Local hearth simulation: all five burn concurrently. Neighbours supply
// radiant heat; the upper sticks have better draft. Event crossings are
// identical in the ETA, sleep and live integration. Times are game picks.
export function fuel(k,i){return i<3?k.fireKind[i]:k.upperLogs[i-3]}
// Once only coals remain, their shared cooling clock no longer occupies log slots.
export function chunks(k){
 if(!k.firing)return k.laid
 if(k.heat<=embers)return 0
 let n=0;for(let i=0;i<k.laid;i++)if(k.fuelLeft[i]>embers)n++
 return n
}
export function rake(k){
 const n=chunks(k);if(n===k.laid)return
 let dst=0
 for(let i=0;i<k.laid;i++){
  if(!n||k.fuelLeft[i]<=embers){k.coalTime=Math.max(k.coalTime,n?k.fuelLeft[i]:k.heat);continue}
  const w=fuel(k,i);if(dst<3)k.fireKind[dst]=w;else k.upperLogs[dst-3]=w
  k.logMark[dst]=k.logMark[i];k.fuelLeft[dst++]=k.fuelLeft[i]
 }
 k.ash=1;k.laid=dst
}
export function burnBed(k,seconds,write){
 let n=k.laid,elapsed=0
 const left=[],type=[],id=[]
 for(let i=0;i<n;i++){type.push(fuel(k,i));id.push(k.logMark[i]);left.push(k.fuelLeft[i])}
 while(n){
  let next=Infinity
  const speed=1+.085*(n-1)
  for(let i=0;i<n;i++)next=Math.min(next,left[i]/(speed*(1+.035*i)))
  const step=Math.min(next,seconds-elapsed);elapsed+=step
  for(let i=n-1;i>=0;i--){left[i]-=step*speed*(1+.035*i);if(left[i]<.00001){left.splice(i,1);type.splice(i,1);id.splice(i,1);n--}}
  if(elapsed>=seconds)break
 }
 if(write){
  if(n<k.laid)k.ash=Math.min(1,k.ash+.28*(k.laid-n))
  k.laid=n
  for(let i=0;i<n;i++){k.logMark[i]=id[i];k.fuelLeft[i]=left[i];if(i<3)k.fireKind[i]=type[i];else k.upperLogs[i-3]=type[i]}
 }
 if(write)k.coalTime=Math.max(0,k.coalTime-seconds)
 return Math.max(elapsed,k.coalTime)
}

export function splitCount(type){return 4+Math.floor(woods[type][3]/2)}
export function sectionAt(i,total){return .35+(i+.5)*2.87/total}
export function trimStage(k,i){return k.splitHits[i]?4:k.limbed[i]}
export function splitJob(k,job,say,at,y,index,type,count,cut,twine,take,yaw=0){
 const n=k.splitHits[index],w=woods[type],hits=splitCount(type),trim=trimStage(k,index)
 const target=d=>[at[0]+Math.sin(yaw)*d,at[1]+Math.cos(yaw)*d]
 if(trim<4){let j=job(target(.87+trim*.17),'Limb','Branches · '+trim+'/4','Hold to chop off branches',1.02,cut,()=>{
 k.limbed[index]++;let [x,z]=j.at
 for(let i=0;i<15;i++){let b=i*2.4+trim,d=.4+(i%4)*.32
 spawn({at:[1,x+.16*Math.sin(b),y+.26,z+.16*Math.cos(b)],rotation:[0,b,0],size:[.085,.014,.048],color:[.44,.085,105+i*2],passable:true,litter:{vx:d*Math.sin(b),vy:.94+i*.107,vz:d*Math.cos(b)},ends:time.now+5})}
 if(k.limbed[index]===4)say('Branches cleared · release, then split')
 },y+.07,11,true,3.55);j.oak=index;j.radius=.05;return j}
 if(n<hits){let j=job(target(.83),'Split','Split '+w[0]+' · '+n+'/'+hits,'Hold · axe the trunk into '+count+' billets',1.15+w[2]*.003,cut,()=>{k.splitHits[index]++;if(k.splitHits[index]>=hits)say('Split wood · release, then gather')},y,11,true,3.05);j.at=target(sectionAt(n,hits));j.radius=.04;j.oak=index;j.splitEnd=hits;return j}
 const q=Math.min(count,6)
 const j=job(target(.83),'Gather',w[0]+' · '+count+' split',k.armful?'Take your bundle home':q?'Carry '+q+(count>q?' · '+(count-q)+' stay here':' to the cottage'):'Pile full · use a billet',1.12,twine,()=>{
 if(k.armful||!q)return say(k.armful?'Stack wood beside the hearth':'Woodpile full')
 k.armful=q;k.armKind=type;k.armSeed=32+index*8+count-q;take(count-q);say('Carrying '+q+' · rack beside the hearth')},y,0,false,2.99)
 j.bundle=q;j.species=type;j.seedWood=32+index*8+count-q;return j
}

export function rackSlot(i){return [-5.37+(i===9?0:i%3-1)*.174,.239+.154*Math.floor(i/3),17.12+.016*Math.sin(i*4),1.57+.023*Math.sin(i*2)]}
