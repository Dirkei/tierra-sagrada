import {column} from './land/ground.js'
// Reconcile only generated vegetation and wayposts. The old height cannot
// identify a plant after the waterways change. Never sweep desks or NPCs.
function key(x,z){return Math.round(x*1000)+':'+Math.round(z*1000)}
export function planting(tag){
 let old=new Map(),started=false
 function begin(){
  if(started)return
  started=true
  for(let o of having(tag,'at')){
   if(tag==='stations'&&o.procession!==25&&!o.coppiceWood&&o.sierra===undefined)continue
   if(tag==='stations'&&o.at.x===-272&&o.at.z===260)continue
   let id=key(o.at.x,o.at.z)
   if(old.has(id))destroy(o);else old.set(id,o)
  }
 }
 function put(x,z,q,a=0,f=1){
  begin();let id=key(x,z),o=old.get(id),y=column(x,z)
  if(o){old.delete(id)
   if(o.sierra===q.sierra&&o.procession===q.procession&&o.coppiceWood?.form===q.coppiceWood?.form){
    if(Math.abs(o.at.y-y)>.001)o.at.y=y
    let scale=Math.fround(f),yaw=Math.fround(a)
    if(o.size?.x!==scale||o.size.y!==scale||o.size.z!==scale)o.size=[f,f,f]
    if(o.rotation?.y!==yaw||o.rotation.x!==0||o.rotation.z!==0)o.rotation=[0,a,0]
    return
   }
   destroy(o)
  }
  spawn({[tag]:true,passable:true,at:[1,x,y,z],size:[f,f,f],rotation:[0,a,0],...q})
 }
 function finish(){for(let o of old.values())destroy(o);old.clear()}
 return {put,finish}
}
