import {districts} from './cantons.js'
import {roads,order,rank,shops,hubs,clerks,vendors,band,lengths,miles,fare,bonus,fork} from './circuit.js'
import {goalText,request,preparation,quote as writPrice,fieldWalk,pendingTime,access,record,name,jobs,stones,goods,rig,cap,unlock,profile,pounds,parts,fees,prices,cost,willLock} from './register.js'

const gear=['Sling','Boots','Gloves'],price=[15,95,310],service=[3,30,300]
const leaf=(title,sub,art,rows)=>({title,sub,art,rows})
const row=(l,r='',tap,key,red=false)=>({l,r,tap,key,red})
const town=i=>roads[i][0],coin=v=>v+' c',places=i=>cap[i]+(cap[i]===1?' place':' places')
const clock=s=>Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min'
const full='Register complete'
function locked(k,i){
 const need=unlock[rank[i]]
 return k.burials>=65536?full:k.stage?willLock:k.phaseRoad?'Finish the signed writ':need>k.burials?'Mark '+(need-k.burials)+' more graves':''
}
function stalls(t,min){
 const list=[]
 shops.forEach(([x,z,h],j)=>{if(h>=min)list.push({j,h,d:Math.round(Math.hypot(x-t.at.x,z-t.at.z))})})
 return list.sort((a,b)=>a.d-b.d)
}
const filters=['Every road','Open by rank',...lengths,'Market stalls','Workshops']
function index(c){
 const {k,n,go}=c,r=k.route,a=k.cart,q=k.phaseRoad,f=Math.floor(n/10)%filters.length
 const list=order.filter(i=>!f||(f===1?k.burials>=unlock[rank[i]]&&k.burials<65536:f<6?band(i)===f-2:hubs.includes(i)&&shops[hubs.indexOf(i)][2]>=(f===6?0:Math.min(a+1,3))))
 const rows=list.map((i,j)=>{
  const need=unlock[rank[i]]
  return row(town(i),need>k.burials?'Need '+need+' graves':goods[rank[i]]+' · '+miles[i]+' m · '+coin(writPrice(k,i)),()=>go('roadsWrit',i),j<4?j+1:undefined)
 })
 const chapel=!q&&(k.stage||k.assigned===2),marked=k.assigned===1||q
 const current=chapel?[row('Chapel wills',k.day+' / 4',()=>go('parish')),k.stage?willLock:'Choose an open road or visit the chapel.']:k.burials>=65536?[full]:[
  row(town(r),clerks[r],()=>go('roadsWrit',r),undefined,true),
  row(name(k.burials),pounds(k.burials)+' lb'),
  row(q>=4?'Left to bury':q===3?'Aboard':'One delivery',q>=4?String(k.received):q===3?String(k.freight):coin(writPrice(k,r))),
  row(stones[profile(k.burials,rank[r])],'+2 '+goods[rank[r]])]
 if(!chapel&&!q&&k.burials<65536)current.push(row('Gate → plot','~'+fieldWalk(k.burials,1,k)+' m'),row('Pending duty',pendingTime(k)))
 if(!chapel&&k.burials<65536){current.push(request(r,k));if(!q){current.push(goalText(k));if(preparation(k))current.push(row('Condition','Care ›',()=>go('keeper')));if(k.day<4)current.push(row('Optional will',c.cases[k.day][0],()=>go('parish')))}}
 const job=chapel?'Chapel':q?'Signed writ':marked?'Marked road':k.burials?'Next offer':'First offer'
 return [leaf('Roads',list.length+' stops · fare for one','writ',[
  k.burials>=65536&&!chapel?full:row(job,chapel?k.day+' / 4':town(r),()=>chapel?go('parish'):go('roadsWrit',r),undefined,true),
  row('Workshop',coin(k.coins),()=>go('shop')),row('Filter',filters[f],()=>go('roadsFilter',f),5),...rows]),leaf(job,rig[a]+' · '+places(a),q?'seal':'cart',current)]
}
function writ(c,i){
 const {k,t,go,msg,close,primary}=c,r=rank[i],q=k.route===i?k.phaseRoad:0,marked=k.route===i&&k.assigned!==2&&!k.stage
 const [,x,z,pay,label]=roads[i],wing=fork(i)[0],hub=hubs.indexOf(i),a=k.cart,b=k.burials
 const role=profile(b,r),reason=locked(k,i),d=Math.round(Math.hypot(x-t.at.x,z-t.at.z))
 const rite=r===1?'Brush · Wrap':r===2?'Read · '+label:r===3?'Light wick · '+label:label
 const pin=()=>{
  const why=locked(k,i);if(why)return msg(why)
  if(k.route!==i&&k.approach&&!(t.pinChoice===i&&t.pinFrom===k.route&&time.now<t.pinUntil)){t.pinChoice=i;t.pinFrom=k.route;t.pinUntil=time.now+7;return msg('Tap again to lose '+pendingTime(k)+' pending')}
  t.pinChoice=null;if(k.route!==i){k.measured=false;k.movingTime=0;k.legBest=0;k.approach=0;k.met=false}
  k.route=i;k.assigned=1;close()
 }
 const route=[{steps:q>=4?5:q===3?4:q===2?3:q?2:marked?1:0,total:6},row(wing?wing<0?'West lane':'East lane':'Beyond the gap',town(i)),districts[i][0]+' · '+districts[i][1],row('Clerk',clerks[i]),row('Desk · direct',d+' m')]
 if((marked||q)&&Number.isFinite(primary?.dist))route.unshift(row('Next · '+primary.label,Math.ceil(primary.dist)+' m',undefined,undefined,true))
 if(hub>=0)route.push(row('Market',vendors[hub],()=>go('shopStalls')))
 route.push(row('Travel notes','',()=>go('roadsNotes',i)),row('Road list','',c.back))
 const count=q===3?k.freight:q>=4?k.received:1
 const known=q>=4&&k.manifest>=count&&k.manifest<=cap[3]&&k.manifest-count<=b
 const action=q?row('Manifest',q>=4?count+' to bury':q===3?count+' aboard':'Preparing',()=>go('roadsLoad',i),1,true):
  reason?row(reason,'',()=>msg(locked(k,i)),1,true):marked?row(k.met?'Sign with '+clerks[i]:'Speak to '+clerks[i],'Return',close,1,true):{...row('Mark route','Not signed',pin,1,true),blue:true}
 const right=b>=65536?[full]:[action,row(name(b),pounds(b)+' lb'),row(jobs[role],stones[role]),row('Rite',rite),request(i,k),
 row(coin(writPrice(k,i,2)-writPrice(k,i))+' each',writPrice(k,i,0)?'+'+coin(writPrice(k,i,0))+' once':'No trip fee'),
 row(q>=4?'Paid':count>1?'Deliver '+count:'Deliver one',q>=4&&!known?'Not recorded':coin(writPrice(k,i,known?k.manifest:count))),
 row('Mark each plot','+2 '+goods[r]),row(rig[a],places(a),()=>go('roadsLoad',i))]
 if(b<65536){
  const max=Math.min(q>=4?k.received:cap[a],65536-b),first=fieldWalk(b,1,k),last=fieldWalk(b,max,k)
  const pace=4.6*(k.gear&2?1.14:1),load=[(k.gear&1?.72:.54)-.0024*(pounds(b)-150),.86,.79,1.48][a]
  const seconds=(d,now=false)=>{const out=miles[i]-6.46,boost=now&&k.boons[3]?1.2:1,haul=now&&k.boons[2]?1.17:1
  return Math.ceil((out*(1+1/(load*haul))+d)/(pace*boost*(now?Math.max(.1,c.t.walkFactor||1):1)))}
  const span=(x,y)=>x===y?String(x):x+'–'+y
  if(!q&&!reason&&i!==k.route&&k.approach)right[0].r='Lose '+pendingTime(k)+' duty'
  right.splice(1,0,right.pop(),right.splice(6,1)[0],row('Duty',q?clock(k.duty):pendingTime(k)+' pending') );right.splice(4,0,row('Gate → field','~'+span(first,last)+' m'))
  if(!q)route.splice(2,0,row('At current pace','~'+span(seconds(first,true),seconds(last,true))+' s'),row('Dry baseline','~'+span(seconds(first),seconds(last))+' s'),'Gate → desk → gate → plot. Current footing, fitness and remedies held constant. No stops.'+(max>1?' One to full load.':''),marked?pendingTime(k)+' pending duty credited at signing.':k.approach&&!reason?'Switching clears '+pendingTime(k)+' pending duty.':'Follow a guided road to earn duty.')
 }
 if(b<65536)right.push(row('Fictional writ','Parish notes ›',()=>go('historyNote',7)))
 return [leaf('Itinerary',lengths[band(i)]+' · '+miles[i]+' m out','map',route),leaf(town(i),q?'Signed · '+clerks[i]:marked?'Guided · unsigned':'Preview · unsigned',q?'seal':'writ',right)]
}
function load(c,i){
 const {k,go}=c,q=k.route===i?k.phaseRoad:0,b=k.burials,a=k.cart
 const left=q>=4?k.received:q===3?k.freight:0,prior=q>=4&&k.manifest>=left&&k.manifest<=cap[3]&&k.manifest-left<=b?k.manifest-left:0
 const rows=[]
 for(let j=-prior;j<(q>=4?left:cap[a])&&b+j<65536;j++){
  const n=b+j,status=j<0?'Marked':q>=4?'To bury':j<left?'Aboard':q===3&&j===left&&k.rite?'Bound':j?'Optional':'First'
  rows.push(row(name(n),pounds(n)+' lb'),row(status,stones[profile(n,rank[i])]),row('Gate → plot','~'+fieldWalk(n,1,k)+' m'))
 }
 const lines=[row('Each rider',coin(writPrice(k,i,1)-writPrice(k,i,0))),row('Once per trip',coin(writPrice(k,i,0)))]
 if(q>=4)lines.push(k.manifest===left+prior?row('Paid for '+k.manifest,coin(writPrice(k,i,k.manifest))):'The original count is unknown.')
 else for(let j=Math.max(1,left);j<=cap[a]&&b+j<=65536;j++)lines.push(row('Deliver '+j,coin(writPrice(k,i,j))))
 lines.push(row('Each marker','+2 '+goods[rank[i]]),row('Back to writ',town(i),()=>go('roadsWrit',i),1))
 return [leaf(q?'Manifest':'Proposed load',rig[a]+' · '+places(a),'cart',rows),leaf('Return',q>=4?'Handed over':'Bind each extra rider','coins',lines)]
}

// Recompute the same quote at the instant of payment. Gear is made from
// stock anywhere; fitting and building still require a suitable counter.
function quote(c,type,i){
 const {k,t}=c,{shop,merchant}=access(k,t.at),a=k.cart,plan=cost[a],fit=type===4,build=type===5
 const value=type===3?prices[i]:type===6?price[i]:fit?fees[i]:cost[i][0]-fees[i]
 const after=k.coins-value,need=build?plan?.slice(1):null
 let why='',delay=false
 if(type===3){if(shop<i)why='Visit a '+goods[i]+' stall';else if(k.stock[i]>=4294967295)why='Store full'}
 else if(type===6){
  if(k.gear&(1<<i))why='Already equipped'
  else if(k.stock[i]<3)why='Need '+(3-k.stock[i])+' more '+goods[i]
  delay=plan&&(after<plan[0]-(k.fitted?fees[a]:0)||k.stock[i]-3<plan[i+1])
 }else if(a!==i||!plan||!!k.fitted!==build)why='Review the new bill'
 else if(k.stage)why=willLock
 else if(k.phaseRoad)why='Finish the signed writ'
 else if((build||a===2)&&k.burials<service[a])why='Mark '+(service[a]-k.burials)+' more graves'
 else if(a===2&&k.duty<36000)why='Serve '+Math.ceil((36000-k.duty)/60)+' more min'
 else if(shop<=a)why='Visit '+town(hubs[stalls(t,a+1)[0].j])
 else if(build){const j=need.findIndex((v,j)=>k.stock[j]<v);if(j>=0)why='Need '+(need[j]-k.stock[j])+' more '+goods[j]}
 if(!why&&after<0)why='Short by '+coin(-after)
 return {value,after,why,delay,merchant,need}
}
let pending,active
function purchase(c,type,i,label,key){
 const {k,msg,session}=c,q=quote(c,type,i),token=[session,type,i,q.merchant,q.after,k.cart,k.fitted].join('|')
 const ready=pending===token
 const tap=()=>{
  if(active!==session||c.session!==session)return
  const p=quote(c,type,i)
  if(q.why||p.why||p.merchant!==q.merchant||p.after!==q.after){pending=null;return msg(p.why||q.why||'Review the price again')}
  if(!ready||pending!==token){pending=token;return msg((p.delay?'Delays '+rig[k.cart+1]+' · ':'')+coin(p.after)+' left · tap again')}
  pending=null
  k.coins-=p.value
  if(type===3)k.stock[i]++
  if(type===4)k.fitted=true
  if(type===5){for(let j=0;j<4;j++)k.stock[j]-=p.need[j];k.fitted=false;k.cart++;page.moment(rig[i+1]+' earned',6,3)}
  if(type===6){k.stock[i]-=3;k.gear|=1<<i}
  record(k,type,i,p.value);msg(label+' · '+coin(p.after)+' left')
 }
 return row(ready&&!q.why?'Confirm '+label.split(' · ')[0]:label,ready&&!q.why?coin(q.after)+' left':coin(q.value),tap,key,ready&&!q.why)
}
function workshop(c){
 const {k,t,go}=c,a=k.cart,plan=cost[a],{shop,merchant}=access(k,t.at)
 const rows=[]
 if(plan){
  const next=rig[a+1],due=plan[0]-fees[a],nearest=stalls(t,a+1)[0]
  rows.push(row(k.fitted?parts[a]+' owned':parts[a],k.fitted?'Paid':coin(fees[a])),row('Build '+next,coin(due)),
   'Seasoned axle stock comes from burials or trade, never chopping.',row('Graves',k.burials+' / '+service[a]),...(a===2?[row('Duty',clock(k.duty)+' / 10 h')]:[]),
   row('Total still due',coin(due+(k.fitted?0:fees[a]))),
   row('Guide · '+vendors[nearest.j],nearest.d+' m',()=>{t.visitingPlot=undefined;t.herbPin=null;t.stallPin={at:shops[nearest.j],label:vendors[nearest.j]+' · '+town(hubs[nearest.j])};c.close()}),row('Other stalls','›',()=>go('shopStalls',a+1)),
   purchase(c,k.fitted?5:4,a,k.fitted?'Build '+next:'Fit '+parts[a],1))
  const short=due+(k.fitted?0:fees[a])-k.coins
  const missing=goods.map((g,j)=>plan[j+1]>k.stock[j]?(plan[j+1]-k.stock[j])+' '+g:'').filter(Boolean)
  if(short>0)missing.unshift(coin(short))
  if(missing.length)rows.push('Short: '+missing.join(', ')+'.')
  const reason=quote(c,k.fitted?5:4,a).why;if(reason)rows.push(reason)
 }else rows.push('The stable is complete.')
 rows.push(row('Gear','',()=>go('gear')))
 const trade=goods.map((g,j)=>purchase(c,3,j,g+' '+k.stock[j]+(plan?' / '+plan[j+1]:'')+(shop>=j?' · Buy':''),j+2))
 trade.push(row('Find a stall','',()=>go('shopStalls')),row('Accounts',coin(k.coins),()=>go('accounts')),row('Roads','',()=>go('roads')))
 return [leaf(plan?rig[a+1]:'Stable','Now · '+rig[a]+' · '+places(a),'cart',rows),leaf(merchant||'Market',plan?'Stock / needed · unit price':'Stock · unit price','coins',trade)]
}
function market(c){
 const {k,t,n,go}=c,min=n>=0&&n<=3?n:0,list=stalls(t,min)
 const rows=list.map(({j,d})=>row(town(hubs[j]),vendors[j]+' · '+d+' m',()=>go('roadsWrit',hubs[j])))
 const at=Math.ceil(rows.length/2)
 return [leaf('Stalls',min?'Fits '+rig[min]+' & up':'Nearest first · direct','cart',[row('Filter',min?'Through '+goods[min]:'All stalls',()=>go('shopStalls',(min+1)%4)),...rows.slice(0,at)]),leaf('Markets','Follow a town to its writ','writ',[...rows.slice(at),row('Workshop',coin(k.coins),()=>go('shop'))])]
}
function equipment(c){
 const {k,go}=c,rows=[]
 gear.forEach((g,i)=>{
  const worn=k.gear&(1<<i)
  rows.push(worn?row(g,'Equipped'):purchase(c,6,i,g,i+1),row(['Shoulder pace','Road pace +14%','Road work −20%'][i],worn?'':`3 ${goods[i]}`))
 })
 return [leaf('Gear','Make from stock · '+coin(k.coins),'cart',rows),leaf('Stores',rig[k.cart]+' · '+places(k.cart),'coins',[...goods.map((g,i)=>row(g,String(k.stock[i]))),row('Workshop','',()=>go('shop'),4),row('Chapel wills',k.day+' / 4',()=>go('parish'),5),row('Roads','',()=>go('roads'))])]
}
function accounts(c){
 const {k,go,n}=c,next=unlock.find(i=>i>k.burials),count=Math.min(16,k.slipCount),p=n*5<count?n:0,rows=[]
 for(let j=p*5;j<Math.min(count,p*5+5);j++){
  const s=((k.slipNext+15-j)%16)*6,type=k.slips[s],i=k.slips[s+1],v=k.slips[s+2],qty=k.slips[s+3],b=k.slips[s+4]
  const detail=()=>go('accountsSlip',s)
  if(type===1&&roads[i])rows.push(row(town(i)+' × '+qty,'+'+coin(v),detail))
  else if(type===2&&roads[i])rows.push(row('Plot '+(b+1),'+'+v+' '+goods[rank[i]],detail))
  else if(type>=3&&type<=6){const label=[goods,parts,rig.slice(1),gear][type-3][i];if(label)rows.push(row(label,'−'+coin(v),detail))}
 }
 if(!rows.length)rows.push('No receipts yet. Only new entries are kept.')
 if(count>5)rows.push(row('More receipts',(p+1)+' / '+Math.ceil(count/5),()=>go('accounts',(p+1)%Math.ceil(count/5)),5))
 rows.push(row('Workshop',rig[k.cart],()=>go('shop')))
 return [leaf('Service','San Bartolomé','church',[row('Chapel wills',k.day+' / 4',()=>go('parish')),row('Road graves',String(k.burials),()=>go('graves')),k.burials<4?'First flowers at four east graves.':'Flowers mark each finished column · '+(8-k.burials%8)+' to the next.',row('Duty',clock(k.duty)),row('Carriage duty','10 h'),row('At 5 min credited/job','~'+Math.ceil((36000-k.duty)/300)+' more'),...Array.from({length:8},(_,j)=>k.activeCount[j]?row(lengths[j>>1]+(j%2?' group':' solo'),Math.round(k.activePay[j]*3600/k.activeTime[j])+' c/h · '+k.activeCount[j]+' trips · '+k.activeLoads[j]+' laid'):null),row(next?'Next writ rank':'All ranks open',next?next+' graves':''),row('Pending duty',pendingTime(k)),'Gross coins per hour of travel and held work. Start in the churchyard and finish every grave. Excludes idle and book time. Older untimed trips stay in receipts. Trip fee paid once.','New ground toward the guided desk earns up to 900 s. Sign to bank it. Switching roads or choosing chapel clears pending time.', 'Signed duty counts progress toward delivery and plots, plus finished work. Stops at 10 hours.']),leaf('Receipts',coin(k.coins)+' · newest first','coins',rows)]
}
function receipt(c){
 const {k,n:s,go}=c,type=k.slips[s],i=k.slips[s+1],v=k.slips[s+2],qty=k.slips[s+3],b=k.slips[s+4]
 const rows=[],lines=[]
 if(type===1||type===2){
  rows.push(row(town(i),clerks[i]))
  for(let j=0;j<Math.min(4,qty);j++)rows.push(row(name(b+j),'№ '+(b+j+1)))
  if(type===1){
   const trip=k.tripParts[s/6]-1
   if(trip>=0&&trip<=v)lines.push(row('Riders × '+qty,coin(v-trip)),row('Trip pay',coin(trip)))
   lines.push(row('Paid',coin(v)))
  }else lines.push(row(stones[profile(b,rank[i])],'+'+v+' '+goods[rank[i]]))
 }else{
  rows.push(row([goods,parts,rig.slice(1),gear][type-3][i],'−'+coin(v)))
  if(type===5)goods.forEach((g,j)=>{if(cost[i][j+1])lines.push(row(g,'−'+cost[i][j+1]))})
  if(type===6)lines.push(row(goods[i],'−3'))
  if(type===3)lines.push(row(goods[i],'+1'))
 }
 lines.push(row('Duty to date',clock(k.slips[s+5])),row('All receipts','',()=>go('accounts'),1))
 return [leaf('Receipt',['','Delivered','Marked','Bought','Fitted','Built','Equipped'][type],'writ',rows),leaf('Account','At this entry','coins',lines)]
}
// Known awnings and parish shelters, direct distance rather than a walking route.
const cover=[['South gate',0,9],['Cottage',-5.5,15.5],['Stillroom',-5,21],['Tool shed',-8,4.5],['Chapel',0,-10.35],...roads,...shops.map(([x,z],i)=>[vendors[i]+' · stall',x,z])]
export function roadsBook(c){
 const {id,n,go,k,t}=c
 if(active!==c.session){active=c.session;pending=null}
 if(pending&&pending.split('|')[3]!==access(k,t.at).merchant)pending=null
 if(id==='roadsFilter')return [leaf('Choose roads','One list at a time','writ',filters.slice(0,6).map((f,i)=>row(f,'',()=>go('roads',10*i)))),leaf('Services','Show stops with stalls','cart',[row('All markets','',()=>go('roads',60)),row('Workshops',rig[Math.min(k.cart+1,3)],()=>go('roads',70))])]
 if(id==='roadsWrit'&&roads[n])return writ(c,n)
 if(id==='roadsLoad'&&roads[n])return load(c,n)
 if(id==='roadsNotes'&&roads[n]){
  let shelter='',dist=Infinity
  for(const [title,x,z] of cover){const d=Math.hypot(x-t.at.x,z-t.at.z);if(d<dist){dist=d;shelter=title}}
  return [leaf('On the road',town(n),'church',[c.weather||'Watch the sky.',row('Known cover',shelter),row('To shelter',Math.ceil(dist)+' m direct'),row('Back to writ','',()=>go('roadsWrit',n),1), row('One way',miles[n]+' m by road'),row('Per rider',coin(writPrice(k,n,1)-writPrice(k,n,0))),row('Trip bonus',writPrice(k,n,0)?coin(writPrice(k,n,0))+' once':'None'),row('One rider total',coin(writPrice(k,n))), 'The gate pays coins. Mark each grave for two units of stock. Fitting is part of the Workshop price. Firewood is not axle stock.', 'Scroll Roads or use Filter to compare stops. Direct means straight from where you stand.']),leaf('Provisions','Before setting out','cart',[row('Water',String(Math.max(0,4-k.waterUsed))),...['Wash','Syrup','Salve','Cordial'].map((v,i)=>row(v,String(k.dose[i]))),row('Transport',rig[k.cart],()=>go('shop'))])]
 }
 if(id==='shopStalls')return market(c)
 if(id.startsWith('shop'))return workshop(c)
 if(id.startsWith('gear'))return equipment(c)
 if(id==='accountsSlip'&&n>=0&&n<96&&n%6===0&&k.slips[n])return receipt(c)
 if(id.startsWith('accounts'))return accounts(c)
 return index(c)
}
