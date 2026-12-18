// Seeded plant portraits. The petal clusters and stalks keep their
// anchors; folds and small leaf pairs simplify before the whole plant.
export function sprigs(g,k,lod,r){
 const type=k>10?k-5:k,spike=type===4||type===6,umbel=type===7||type===5
 const height=[.58,.42,.4,.36,.55,.47,.59,1.02][type],width=[.009,.046,.018,.026,.011,.02,.039,.008][type]
 const hue=[275,350,325,74,298,49,282,92][type]
 for(let i=0;i<(type>5?10:13);i++){
  const a=i*2.4,h=height*(.57+r()*.57),x=Math.sin(a)*.26*r(),z=Math.cos(a)*.26*r()
  g.color(.43,.075,123);g.cylinder([0,-.025,0],[x,h,z],.009,.004,4)
  for(let j=1;j<7;j++){
   const l=.39+r()*.21+(type===6?.09:0),w=width*(1.22-.055*j),len=type===2?.069:type===7?.16:.12
   if(lod>1&&j%2===0)continue
   g.save();g.translate(x*j/8,h*j/8,z*j/8);g.rotate(-.4,a+j*3,0)
   g.color(l,type===6?.047:.082,119+type*3)
   const root=[0,0,0],tip=[0,.02,len],L=[-w,.012,len*.52],R=[w,.018,len*.52]
   if(lod===1){const m=[0,.027,len*.48];g.tri(root,L,m);g.tri(L,tip,m);g.color(l+.049,.067,118+type*3);g.tri(root,m,R);g.tri(m,tip,R)
    if(umbel)for(let s of [-1,1])g.tri(root,m,[s*.05,.012,len*.78])
   }else g.quad(root,L,tip,R)
   g.restore()
  }
  const n=type===3?12:umbel?7:spike?8:5
  if(spike){g.color(.49,.067,128);g.cylinder([x,h,z],[x,h+.139,z],.006,.003,4)}
  for(let j=0;j<n;j++){
   const b=a+j*(spike?2.4:Math.PI*2/n),s=Math.sin(b),c=Math.cos(b),H=h+(spike?j*.018:0)
   const d=umbel?.067:spike?.038:type===2?.033:.059,w=type===3?.012:.019
   const root=[x,H,z],tip=[x+s*d,H+(umbel?.056:type===1?.045:.022),z+c*d]
   g.color(.74+.09*Math.cos(j*4),.149,hue)
   if(umbel){g.color(.58,.08,110);g.tri(root,[x+.004,H,z+.003],tip);g.color(.8,.15,hue)
    const [X,Y,Z]=tip;g.quad([X-.021,Y,Z],[X,Y+.028,Z+.022],[X+.021,Y,Z],[X,Y+.013,Z-.022])
   }else{
    const X=x+s*d*.72,Z=z+c*d*.72,Y=tip[1]-.012
    g.quad(root,[X-c*w,Y,Z+s*w],tip,[X+c*w,Y+.008,Z-s*w])
   }
  }
  if(!spike&&!umbel){g.color(.77,.159,80);g.cylinder([x,h-.014,z],[x,h+.016,z],.021,.015,6)}
 }
}
