// One seed per scaffold. Detail draws from a separate stream so pruning never moves a fork.
export const surfaces={bark:'cdn/texture-dark-oak-bark-deep-vertical-cracks-lichen.png.pbr.json',plate:'cdn/texture-rusty-brown-maritime-pine-bark-deep-irregular-flaky-plates.png.pbr.json'}
function dice(n){return ()=> (n=n*16807%2147483647)/2147483647}
export const textures={silva:{source:'cdn/value.780800d06d8beba65e422673c24f633d930ed03c369e0d43e400b19d7a526b00.png'}}
// species 0 encina, 1 pinaster, 2 pinea, 3 willow, 4 alder, 5 scrub, 6 narrow quejigo, 7 cuttable
export function tree(g,id,D,terrain=false,trim=0,detailAt=null){
 const k=id>>2,v=id%4,r=dice(45251+id*27119),u=dice(3531+id*319),pine=k===1||k===2,umbrella=k===2,wet=k===3||k===4,low=k===5,narrow=k===6,cut=k===7
 const tile=pine?1:wet?k-1:narrow||low&&v%2?4:low?5:0
 const H=([6,10,8,6.3,8,3.15,7,4.5][k])*(.89+.068*v),W=[3.3,3,3.8,2.4,2,1.45,1.13,2][k]*(v===2?.88:1),R=[.255,.26,.26,.24,.24,.19,.18,.23][k],base=H*(pine?umbrella?.57:.37:low?.12:wet?.22:.31),dx=(r()-.55)*W*.31
 const bark=()=>{if(!terrain)g.metalness(30/255);g.surface(pine?'plate':'bark',1.13);if(terrain)g.color(pine?.52:.46,.044,58);else g.color(wet?.82:.97)}
 const pt=(p,a,d,h)=>[p[0]+d*Math.cos(a),p[1]+h,p[2]+d*Math.sin(a)]
 bark();g.tube([[0,cut?-.012:-.82,0],[0,.11,0],[dx*.26,base*.69,0],[dx,base,0],[dx*.57,H*.83,0]],[cut?.237:R*1.6,cut?.23:R*1.08,R*.81,R*.76,.036],cut?17:D===0?12:D===1?7:5)
 if(D===0){for(let i=0;i<6&&!cut;i++){let a=i*2.4+u()*.5,p=pt([0,0,0],a,.4,.1);g.tube([[0,.64,0],p,pt(p,a+.3,.31+u()*.43,-.29)],[R*.66,.105,.018],5)}
 for(let j=0;j<(pine?9:2);j++){let p=[dx*.32,base*(.49+j*.054),0],q=pt(p,2.4*j,pine?.25+u()*.52:.33,.03+.31*u());g.cylinder(p,q,.073,.029,5);g.surface(null);g.color(.59,.072,68);g.cylinder(q,pt(q,2.4*j,.012,.004),.031,.027,5);bark()}}
 function fan(p,a,w,h,s,l,tilt,tag){
 g.save();g.texture('silva');g.roughness(.84);g.metalness(tag);g.color(l);g.translate(...p);g.rotate(s,a,tilt);
 function V(x,y){return [w*x,y*h,w*(.41*(1-Math.abs(x))-.19*y*y+.14*x*y),((tile%3)+.5+.492*x)/3,((tile>=3?1:0)+.5-.492*y)/2]}
 for(let x=-1;x<1;x++)g.quad(V(x,-1),V(x+1,-1),V(x+1,1),V(x,1))
 g.restore()}
 const N=narrow?11:low?9:13
 for(let i=0;i<N;i++){
 let t=i/(N-1),a=i*2.4+.64*r(),d=W*(.69+.32*r())*(1-t*t*(umbrella?.48:.85)),y=base+(H-base)*((umbrella?.41:.18)+t*(umbrella?.42:.66)+.12*r()),p=[dx*(1-.39*t),base+(H*.83-base)*t*.79,0],q=pt(p,a-.39+.22*Math.cos(i*17),d*.49,(y-p[1])*.42+.115*Math.sin(i*31)),b=pt(p,a,d,y-p[1]),w=Math.min(W*.54,H*.234)*(1-.17*t)*(.88+.22*r()),h=narrow?w*1.66:umbrella?w*.68:w
 if(i<Math.ceil(trim*N/4))continue
 bark();if(D===2){
 // Two crossing tapered strips at skyline scale, not closed six-ended solids.
 for(let f of [a+1.57,a]){let x=R*(.61-.28*t),m=pt(q,f,R*.32,0),n=pt(q,f,-R*.32,0);g.quad(pt(p,f,x,0),pt(p,f,-x,0),n,m);g.quad(m,n,pt(b,f,-.021,0),pt(b,f,.021,0))}
 }else if(D===1){g.tube([p,q,b],[R*(.61-.28*t),R*.32,.021],4)}else {
 let heel=pt(p,a+.31,d*.19,(y-p[1])*.14+.11),crook=pt(q,a+.09,d*.23,(y-q[1])*.62)
 g.tube([p,heel,q,crook,b],[R*(.61-.28*t),R*(.46-.16*t),R*.32,R*.17,.021],8)
 if(i%2===0){g.save();detailAt?.(g,heel,i,0);let spur=pt(heel,a-1.12,.28,.22);g.tube([heel,spur,pt(spur,a-.57,.24,.17)],[R*.25,.033,.009],5);g.restore()}
 }
 // Identical shoulders and terminal sprays across all three distances.
 for(let j=0;j<(D===0?6:5);j++){
 const rand=dice(7753+id*739331+i*120113+j*33149),f=a+j*2.4+.47*rand(),L=.79+.16*t+.18*rand()
 const P=pt(b,f,w*(.37+.29*rand()),h*(.97*rand()-.39)),m=pt(P,f,-.26*w,-.19*h)
 const tag=(8+Math.round(6*t))/255,S=cut?.53:(j<4?.614:.458),pitch=.27+1.28*rand(),tilt=rand()-.5
 // Keep the five broad sprays in every silhouette. The spare sixth
 // carries only close shoots; it folds all the way back to its fork.
 const root=j%3?b:q
 if(D===0){
 g.save();if(j===5)detailAt?.(g,root,i,j)
 g.tube([root,m,P],[.037,.017,.005],4);g.restore()
 if(!cut){g.save();detailAt?.(g,j===5?root:m,i,j);g.surface(null);g.metalness(terrain?tag:29/255)
 for(let n=0;n<(pine?9:4);n++){
 let A=f+n*2.4,T=m.map((v,k)=>v+(P[k]-v)*(.36+.64*rand())),e=pine?.21:.119,U=pt(T,A,e,.14*rand()),M=pt(T,A,e*.55,.075),B=pt(M,A+1.57,pine?.012:.041,-.032),C=pt(M,A-1.57,pine?.012:.041,-.032)
 g.color(.4+.19*rand(),.089,pine?134:113);g.tri(T,B,M);g.tri(T,M,C);g.tri(M,B,U);g.tri(M,U,C)
 }g.restore()}}
 else if(D===1){let l=pt(m,f+1.57,.018,0),r=pt(m,f-1.57,.018,0);g.quad(pt(root,f+1.57,.036,0),pt(root,f-1.57,.036,0),r,l);g.tri(l,r,P)}
 if(cut&&D===0){
 // Break the low, eye-level sprays into arching shoots with individual blades.
 g.save();detailAt?.(g,j===5?root:P,i,j);g.surface(null);g.metalness(terrain?tag:29/255)
 for(let side of [j%2?1:-1]){
 let dir=f+side*(.58+rand()*.73),rise=h*(.71*rand()-.27),end=pt(P,dir,w*.55,rise)
 g.color(.326,.057,58);g.cylinder(P,end,.012,.003,3)
 for(let n=0;n<6;n++){
 let a=dir+(n%2?1:-1)*(.62+rand()),d=(n+.8)/7,T=pt(P,dir,w*.55*d,rise*d),len=.094+.066*rand(),dy=rand()*.134-.075,M=pt(T,a,len*.52,dy*.55+.021),U=pt(T,a,len,dy),B=pt(M,a+1.57,.036,-.017),C=pt(M,a-1.57,.036,-.019)
 g.color(.356+.156*rand()+.03*t,.084,115+rand()*19);for(let s of [-1,1]){
 let mid=s>0?B:C,back=pt(pt(T,a,len*.21,dy*.21),a+s*1.57,.024,-.006),front=pt(pt(T,a,len*.81,dy*.81),a+s*1.57,.026,-.004)
 g.tri(T,back,M);g.tri(back,mid,M);g.tri(mid,front,M);g.tri(front,U,M)
 }
 }}g.restore()
 }
 if(j<5)fan(P,f,w*S,h*S,pitch,L,tilt,tag)
 }
 }
}
