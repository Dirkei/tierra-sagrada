// Q17. No tool registration. Call only on an isolated keeper, never the build room.
import {cases} from '../keeper.js'
import {roads,clerks,rank} from '../circuit.js'
import {ledger,request,name} from '../register.js'
import {roadsBook} from '../roadLeaves.js'
import {parishBook} from '../parishLeaves.js'
export function audit(check){
 const t=having('keeper').find(o=>o.player===me),k=t.keeper
 const ctx={t,k,cases,go(){},back(){},session:1},fail=[],seen=new Set()
 k.phaseRoad=0;k.stage=0;k.assigned=1;k.cart=0;k.freight=0;k.received=0
 for(let i=0;i<4;i++){
  k.day=i
  const [list,page]=parishBook({...ctx,id:'parishWill',n:i}),[who,x,z,kg,wish]=cases[i]
  check(who,list.rows[i].l===who&&page.title===who&&page.rows.includes(wish)&&page.rows[2].r===kg+' kg'&&page.sub.includes('Fiction'))
 }
 k.day=4;k.assigned=2;k.visits=1
 const prior=parishBook({...ctx,id:'parishWill',n:0,primary:{label:'Mend',title:'Mateo Gil · family request'}})[1]
 check('Inés does not inherit Mateo’s active job',prior.rows.includes('Next family visit · Mateo Gil')&&!prior.rows.includes('Mateo Gil · family request'))
 k.assigned=1;k.approach=0;k.met=false
 let line='';const current=()=>ledger(t,k,0,s=>{line=s},false,()=>{},()=>{})
 const writ=i=>roadsBook({...ctx,id:'roadsWrit',n:i})
 for(let i=0;i<24;i++)for(let v=0;v<3;v++){
  const [town,x,z,,verb,base]=roads[i],h=rank[i];k.route=i;k.phaseRoad=0;k.rite=0;k.burials=75+v;k.met=true;t.at=[1,x,12,z-1.2];t.scan=time.now+10;t.scanned=k.burials
  const wish=request(i,k),[route,offer]=writ(i),sign=current()
  const ok=route.rows.some(r=>r.l==='Clerk'&&r.r===clerks[i])&&offer.title===town&&offer.rows.includes(wish)&&sign?.label==='Sign'&&sign.title.startsWith(clerks[i]+' · ')
  if(!ok){fail.push([i,v,'preview',sign?.label]);continue}
  sign.fn();const confirmation=line,steps=[]
  if(h){const prep=current();steps.push(prep.label);prep.fn()}
  const j=current();steps.push(j.label)
  const signed=writ(i)[1],rite=signed.rows.find(r=>r.l==='Rite')
  if(!j.promise||j.title!==wish||!wish.startsWith(base)||confirmation!==clerks[i]+': '+wish||!signed.rows.includes(wish)||!signed.sub.includes(clerks[i])||rite?.r!==steps.join(' · ')||j.label!==(h===1?'Wrap':verb)||!signed.rows.some(r=>r.l===name(k.burials)))fail.push([i,v,wish,confirmation,j.title,rite?.r,steps])
  k.burials++;if(request(i,k)!==wish)fail.push([i,v,'changed during group'])
  seen.add(wish)
 }
 check('24 desks × 3 variations',!fail.length&&seen.size===72)
 const ids=new Set();for(let i=0;i<65536;i++)ids.add(name(i))
 check('all road labels distinct from each other and chapel',ids.size===65536&&cases.every(a=>!ids.has(a[0])))
 return [seen.size,fail.length,fail.slice(0,3)]
}
