// Device-local impressions, not part of a plant or a save. Age on the
// actual play clock, even in a weather replay or across an hour boundary.
const limit=32,history=new Float64Array(limit*4)
let next=0,live=0
const trail=new Float32Array(4+4*limit)
export const buffers={hoofTrail:trail}
export function press(x,z,k){
 const i=next*4
 history[i]=x;history[i+1]=z;history[i+2]=time.now;history[i+3]=k===2?.34:k===3?.25:.31
 next=(next+1)%limit;live=Math.min(limit,live+1)
}
on('frame',()=>{
 if(!live)return
 let count=0
 for(let n=0;n<live;n++){
  const i=((next+limit-1-n)%limit)*4,age=time.now-history[i+2]
  if(age<0||age>=2.5){live=n;break}
  const a=Math.min(1,Math.max(0,(age-.14)/2.36)),gain=(1-a*a*(3-2*a))*Math.min(1,(limit-n)/9)
  const j=4+4*count++
  trail[j]=history[i];trail[j+1]=history[i+1];trail[j+2]=gain;trail[j+3]=history[i+3]
 }
 trail[0]=count;gpu.writeBuffer(trail,0,16+count*16)
})
