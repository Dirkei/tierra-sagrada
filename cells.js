// Synoptic time only. Never stretch impact, echo, animation or action time.
export const stretch=20
// A copy can repeat a walk under exactly the same front. No binding,
// save field or weather command: this is supplied only by isolated play checks.
let offset=0
export function replayContact(start){offset=Number.isFinite(start)?start:0}
export const frontTime=seconds=>(seconds+offset)/stretch+178
// Finite tracks in parish coordinates. Five rain cells then five snow cells.
// A path's chord at a place gives the actual start/end, even if we weren't
// there at the time. Hence no grid of stored puddles, including on reconnect.
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// Only derived caches; every arrival rebuilds from the room clock.
export const local=true
let watch=-1
const tracks=[],bolts=[]
export function skyWatch(now){
 const n=Math.floor(now/360)
 if(n===watch)return tracks
 watch=n;tracks.length=0;bolts.length=0
 for(let j=0;j<2;j++)for(let i=0;i<5;i++){
  const u=n*2.37+j*1.91+i*4.25,az=i*Math.PI/2+n*1.33+j*.67+.82
  const span=i?1240+130*Math.sin(u):55*Math.sin(u)
  const mid=(j?226:69)+(i?14:5)*Math.sin(u*2.13)
  const a=windAngle(360*n+mid)+.26*Math.sin(u)
  const speed=i?15+1.7*Math.cos(u):10.4+1.1*Math.sin(u)
  const radius=i?860+115*Math.sin(u*1.31):speed*(j?46:39)
  const life=i?49+4*Math.sin(u*.72):56
  const c={x:span*Math.cos(az),z:span*Math.sin(az),vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,mid,radius,speed,begin:Math.max(j?165:18,mid-life),end:Math.min(j?292:136,mid+life),power:i?.88+.12*Math.cos(u*1.79):1}
  tracks.push(c)
  if(!j){
   for(let b=0;b<(i?4:8);b++){
    const s=i?31+23*b+4*i:23+13*b
    const t=s+1.1*Math.sin(n*3+i+b)
    if(t<c.begin+6||t>c.end-6)continue
    const ang=u*5.4+b*2.4,len=radius*(.12+.22*Math.abs(Math.sin(b*2.42+u)))
    bolts.push({t,x:c.x+(t-mid)*c.vx+len*Math.cos(ang),z:c.z+(t-mid)*c.vz+len*Math.sin(ang)})
   }
  }
 }
 bolts.sort((a,b)=>a.t-b.t)
 return tracks
}
export function lightning(now){skyWatch(now);return bolts}
export function windAngle(t){return .24+.85*Math.sin((t-69)*Math.PI/360)+.31*Math.sin((t-69)*Math.PI/120)}
export function skyAt(x,z,now,margin=0){
 const paths=skyWatch(now),t=now%360
 let rain=0,flurry=0,wet=0,snow=0,warning=0,falling=false,shade=0
 for(let i=t<149?0:5;i<(t<149?5:10);i++){
  const c=paths[i],dx=x-c.x,dz=z-c.z,r=c.radius+margin
  const side=(dx*c.vz-dz*c.vx)/c.speed
  const peak=c.mid+(dx*c.vx+dz*c.vz)/(c.speed*c.speed)
  const dist=Math.hypot(side,(t-peak)*c.speed)
  const life=smooth((t-c.begin)/14)*smooth((c.end-t)/14)
  shade=Math.max(shade,c.power*smooth((t-c.begin+16)/20)*smooth((c.end+9-t)/18)*smooth((1.36-dist/r)/.8))
  if(Math.abs(side)>=r)continue
  const half=Math.sqrt(r*r-side*side)/c.speed
  const start=Math.max(c.begin,peak-half),end=Math.min(c.end,peak+half)
  if(start>=end)continue
  if(t>start&&t<end)falling=true
  if(t>=start-16&&t<=end)warning=i<5?1:2
  const f=c.power*life*smooth((1-dist/r)/.52)
  if(i<5)rain=Math.max(rain,f);else flurry=Math.max(flurry,f)
 }
 // Lingering ground water, ice and melt. Taper grazing hits and short lives.
 for(let i=t<227?0:5;i<(t<165?5:10);i++){
  const c=paths[i],dx=x-c.x,dz=z-c.z,r=c.radius
  const side=(dx*c.vz-dz*c.vx)/c.speed
  if(Math.abs(side)>=r)continue
  const peak=c.mid+(dx*c.vx+dz*c.vz)/(c.speed*c.speed),half=Math.sqrt(r*r-side*side)/c.speed
  const start=Math.max(c.begin,peak-half),end=Math.min(c.end,peak+half)
  if(t<=start||start>=end)continue
  // Cap the buildup at the trailing edge, not the time of observation.
  // After the last flake, only thaw and drainage can change this patch.
  const deposit=c.power*smooth((1-Math.abs(side)/r)/.52)*smooth((end-start)/45)*smooth((Math.min(t,end)-start)/(i<5?33:84))
  if(i<5)wet=Math.max(wet,deposit*smooth((end+90-t)/90))
  else {
   snow=Math.max(snow,deposit*smooth((end+48-t)/56))
   wet=Math.max(wet,deposit*smooth((t-end+5)/30)*smooth((end+68-t)/40))
  }
 }
 return {rain,flurry,wet,snow,warning,falling,shade}
}
// The catchment shares one waterline. Estimate inflow once per watch from
// storm footprints over the basin instead of the viewer's local rainfall.
let basinWatch=-1,basin
export function inflow(now){
 const n=Math.floor(now/360)
 if(n===basinWatch)return basin
 basinWatch=n
 let r=0,s=0,a=0,b=0
 for(let t=20;t<295;t+=10)for(let x=-1200;x<=1200;x+=600)for(let z=-1200;z<=1200;z+=600){
  const w=skyAt(x,z,360*n+t);r+=w.rain;s+=w.flurry;a+=w.rain*t;b+=w.flurry*t
 }
 basin={rain:Math.min(1,r/87),snow:Math.min(1,s/105),r:Math.max(-10,Math.min(10,a/Math.max(1,r)-69)),s:Math.max(-10,Math.min(10,b/Math.max(1,s)-226))}
 return basin
}
