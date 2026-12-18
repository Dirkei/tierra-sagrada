// P08. Tabletop joinery only. Centre at the surface of the free half of the desk.
// Sections are shared on both sides of each turn, including the closing seam.
export function tools(g,mill){
 const paint=(l,c,h)=>{g.surface(null);g.color(l,c,h)}
 const oak=v=>{g.surface('oak',.42);g.color(v)}
 const brass=()=>{paint(.65,.099,68);g.metalness(.52);g.roughness(.44)}
 function turn(x,z,profile,n=24){
  let last
  for(const [y,r] of profile){
   const ring=[]
   for(let i=0;i<n;i++){const a=2*Math.PI*i/n;ring.push([x+r*Math.cos(a),y,z+r*Math.sin(a)])}
   if(last)for(let i=0;i<n;i++){
    const j=(i+1)%n
    if(!r)g.tri(last[i],last[j],ring[i]);else if(last[i][0]===x&&last[i][2]===z)g.tri(last[i],ring[j],ring[i]);else g.quad(last[i],last[j],ring[j],ring[i])
   }
   last=ring
  }
 }
 function strip(a,b,w,h){
  const [x,y,z]=a,dx=b[0]-x,dz=b[2]-z,d=Math.hypot(dx,dz),u=w*dz/d*.5,v=-w*dx/d*.5
  const ring=([X,Y,Z])=>[[X-u,Y,Z-v],[X+u,Y,Z+v],[X+u,Y+h,Z+v],[X-u,Y+h,Z-v]]
  const p=ring(a),q=ring(b)
  g.quad(...p);g.quad(...q);for(let i=0;i<4;i++){const j=(i+1)%4;g.quad(p[i],p[j],q[j],q[i])}
 }
 g.save()
 if(mill){
  // Banded dry measure, loose wheat and the strike laid across its lip.
  oak(1.19);turn(0,0,[[0,0],[0,.136],[.008,.145],[.211,.148],[.22,.143],[.22,.13],[.212,.126],[.16,.126],[.16,0]],28)
  paint(.33,.018,61);g.metalness(.47);g.roughness(.46)
  for(const y of [.017,.17])turn(0,0,[[y,.144],[y+.003,.151],[y+.025,.151],[y+.028,.144]],28)
  brass();for(const z of [-.152,.152])strip([-.018,.038,z],[.018,.038,z],.006,.14)
  g.metalness(0);g.roughness(1);paint(.715,.125,80);turn(0,0,[[.195,.127],[.205,.112],[.211,.06],[.211,0]])
  for(let i=0;i<53;i++){
   let a=2.4*i,r=.016*Math.sqrt(i),x=r*Math.cos(a),z=r*Math.sin(a),y=.211-.086*Math.max(0,r-.053)
   if(i>45){x=-.31+(i-46)*.029;z=-.114+.058*Math.sin(i*7);y=0}
   paint(.74+.05*(i%3),.108,74+i%12)
   turn(x,z,[[y,.009],[y+.007,.007],[y+.011,0]],5)
  }
  oak(1.42);strip([-.266,.22,.095],[.237,.22,-.086],.037,.027)
  paint(.33,.102,247);strip([-.23,.2475,.082],[-.19,.2475,.068],.038,.003)
 }else{
  // A spindle wound with undyed wool, seated in a shallow turned bowl.
  oak(1.08);turn(0,0,[[0,0],[0,.096],[.013,.102],[.029,.133],[.069,.169],[.082,.171],[.088,.161],[.077,.15],[.031,.098],[.025,0]],28)
  paint(.48,.094,59);turn(0,0,[[.024,.009],[.11,.014],[.446,.008],[.46,0]],12)
  paint(.55,.119,40);turn(0,0,[[.028,.01],[.047,.059],[.061,.073],[.089,.072],[.106,.053],[.111,.012]])
  brass();turn(0,0,[[.065,.074],[.071,.075],[.078,.074]])
  g.metalness(0);g.roughness(.98)
  for(let i=0;i<17;i++){
   const y=.11+i*.016,r=.017+.061*Math.pow(Math.sin((i+1)*Math.PI/19),.66)
   paint(.81+.03*Math.sin(i*7),.036,83);turn(0,0,[[y,.014],[y+.002,r-.004],[y+.009,r],[y+.017,r-.004],[y+.018,.013]],16)
  }
  for(let j=0;j<3;j++){
   const x=-.115+j*.112,z=-.225+.038*(j%2)
   paint(.75+.06*j,.055,77);turn(x,z,[[0,.047],[.017,.054],[.062,.048],[.08,.028],[.083,0]],14)
   paint(.52,.122,28);for(const s of [-1,1])strip([x-.033,.079,z+s*.024],[x+.033,.079,z-s*.024],.012,.006)
  }
 }
 g.restore()
}
