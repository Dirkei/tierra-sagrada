import {column} from './land/ground.js'
import {sound} from 'lib/sound'
const soundStrike=()=>sound('cdn/sfx-flint-steel-short-metallic-scrape-spark.mp3')
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const mix=(a,b,q)=>a+(b-a)*q
// Approach, work against the load, then recover. The glove follows the grip, not the camera.
export function stroke(t,k,j,work,u,put,clear){
 const washing=j.road&&j.label==='Wash'
 if(!washing&&t.washKit){clear('basin');clear('basinWater');clear('rill');t.washKit=false}
 if(t.rinse&&(!washing||!work||u<.33||u>.77)){t.rinse.stop(.1);t.rinse=null}
 if(t.craft){for(const id of ['stacking','vessel','pouring','steelTool','stoneTool','spoon','pinch'])clear(id);t.craft=false}
 if(!work||j.plant===undefined)clear('sprig')
 if(t.linenKit&&!(work&&j.clothJob)){clear('linenBowl');clear('linenWater');clear('strip');t.linenKit=false}
 if(work&&j.clothJob){
  t.linenKit=true;clear('blade');clear('hatchet');clear('scoopLoad')
  const mode=k.linenStep,reach=ease(u/.22)*(1-ease((u-.83)/.17)),wave=Math.sin(u*24),yy=mode===0?1.06+.06*wave:mode===1?1.26:1.12+.025*wave
  if(!mode){put('linenBowl',{washbowl:1},-1.58,.89,16.45);put('linenWater',{washbowl:2},-1.58,1,16.45)}
  for(const sign of [-1,1]){const X=mix(t.at.x-.18,-1.6,reach),Z=mix(t.at.z+sign*.17,16.45+sign*(mode===1?.08+.29*ease((u-.3)/.45):.096),reach),Y=mix(t.at.y+.27,yy,reach);const glove=put(sign===1?'gauntlet':'offhand',{bearer:3},X,Y,Z);glove.at=[1,X,Y,Z];glove.rotation=[-.4,1.57,sign*wave*.4]}
  const strip=put('strip',{rag:true},-1.63,yy,16.45);strip.at.y=yy;strip.rotation.z=mode===2?u*16:0;strip.size=[1,1,mode===1?1+ease(u)*2:1];return
 }
 if(work&&j.plant!==undefined){
  clear('blade');clear('hatchet');clear('offhand');clear('scoopLoad')
  const p=t.at,a=t.rotation.y,q=ease(u/.53)*(1-ease((u-.63)/.37)),x=mix(p.x-.42*Math.sin(a)+.19*Math.cos(a),j.at[0],q),y=mix(p.y+.28,j.targetY,q),z=mix(p.z-.42*Math.cos(a)-.19*Math.sin(a),j.at[1],q)
  let h=put('gauntlet',{bearer:3},x,y,z);h.at=[1,x,y,z];h.rotation=[-.5*q,a,.45*Math.sin(6*u)]
  if(u>.57){let f=put('sprig',{sierra:j.plant},x,y,z);f.at=[1,x,y-.055,z];f.size=[.34,.34,.34];f.rotation=[.2,a,.45]}
  return
 }
 if(work&&j.brew){
  clear('blade');clear('hatchet');clear('scoopLoad');clear('offhand');t.craft=true
  const p=t.at,a=t.rotation.y,b=Math.sin(a),c=Math.cos(a),q=ease(u/.2)*(1-ease((u-.83)/.17)),n=j.label,pi=Math.PI,lip=k.raised?1.45:.96
  const at=(id,shape,x,y,z,roll=0)=>{let o=put(id,{stillroom:shape},x,y,z);o.at=[1,x,y,z];o.rotation.z=roll;return o}
  const glove=(X,Y,Z,left=false,roll=0)=>{const side=left?-1:1,x=mix(p.x-.48*b+side*.19*c,X,q),z=mix(p.z-.48*c-side*.19*b,Z,q),y=mix(p.y+.12,Y,q);const h=put(left?'offhand':'gauntlet',{bearer:3},x,y,z);h.at=[1,x,y,z];h.rotation=[.2,a,roll];h.size.x=side;return [x,y,z]}
  if(n==='Wind'){glove(-4.916+.242*Math.cos(j.theta),2.06+.242*Math.sin(j.theta),21.265,false,.16*Math.sin(j.theta));glove(-4.92,2.24,21.71,true);return}
  if(n==='Pump'){glove(-5.74,1.11-.124*j.press,21.63);glove(-5.74,.896,21.61,true);return}
  if(n==='Stack'||n==='Stoke'){if(k.wood){const v=ease((u-.06)/.74),x=mix(p.x-.45*b,-5,v),z=mix(p.z-.45*c,22.08,v),y=mix(p.y+.14,.24,v)+.27*Math.sin(v*pi);let log=put('stacking',{billet:{seed:3}},x,y,z);log.at=[1,x,y,z];for(const side of [-1,1])glove(x+side*.21,y+.06,z,side===1)}return}
  if(n==='Kindle'){let r=Math.min(1,u/.72),s=Math.abs(Math.sin(4*pi*r)),x=-5.03-.19*s,y=.35+.16*s;glove(x,y,21.91);glove(-4.93,.34,21.96,true);at('steelTool',13,x,y,21.97,-.51);at('stoneTool',14,-4.93,.32,22.02);let strike=Math.floor(4*r);if(strike!==t.lastSpark&&strike){soundStrike();for(let i=0;i<7;i++)spawn({at:[1,-5,.35,22.05],rotation:[0,0,0],size:[.3,.025,.3],velocity:[Math.random()-.5,.55+Math.random(),Math.random()], 'physics/body':{shape:'ball',mass:.01,mask:0},ends:time.now+.36,watchpiece:true,passable:true,stillroom:11})}t.lastSpark=strike;return}
  if(n==='Grind'){const x=-3.94+.056*Math.cos(23*u),z=22.08+.056*Math.sin(23*u),y=1+.11*Math.abs(Math.sin(16*u));at('pestle',2,x,y,z);t.resetPestle=true;glove(x,y+.23,z);glove(-3.77,1.02,22.04,true);return}
  if(n==='Turn'){let v=ease((u-.2)/.6),y=1.04+.28*Math.sin(pi*v);at('glass',5,-3.44,y,22.12,pi*v);t.resetGlass=true;glove(-3.44,y,22.04,false,.24*Math.sin(pi*v));return}
  if(n==='Add'){let v=ease((u-.12)/.59),x=-3.94-v*1.06,y=mix(1.14,lip+.16,v)+.31*Math.sin(pi*v);glove(x,y,22.1);if(u<.82){let leaf=put('pinch',{sierra:0},x,y,22.14);leaf.at=[1,x,y-.09-.18*ease((u-.72)*10),22.14];leaf.size=[.32,.32,.32]}return}
  if(n==='Empty'){const v=ease((u-.23)*2),x=-5+.42*v,y=lip+.22+.28*Math.sin(v*pi),z=22.15-.6*v;glove(x,y,z);at('vessel',9,x,y,z,-2.24*v);if(v>.91&&u<.92)at('pouring',11,x+.13,.07,z).size.y=y-.18;return}
  if(n==='Stir'){let x=-5+.18*Math.sin(u*12.56),z=22.22+.18*Math.cos(u*12.56);at('spoon',12,x,lip+.27,z);glove(x,lip+.29,z);return}
  const pour=n==='Pour',still=n==='Distil',roll=pour?2.05*q:0,x=still?-6.05:pour?-4.74:-5.04,y=still?1.08:pour?lip+.42:lip+.04+.31*(1-Math.sin(pi*u)),z=still?22:22.13
  const [X,Y,Z]=glove(x,y,z);at('vessel',pour?9:10,X,Y,Z,roll);if(still&&q>.85)at('pouring',11,-6.05,1.23,22).size.y=.055;if(pour&&q>.86)at('pouring',11,X-.17,lip-.15,Z).size.y=.51;return
 }
 if(t.handle&&(time.now>=t.handle.until||t.pushingOut&&t.handle.j.title==='Cottage door'&&k.hutHinge>=.63))t.handle=null
 if(t.handle){const h=t.handle,q=h.gate?k.hinge:h.win?k.swing[h.index]:k.hutHinge
 if(q!==h.start||time.now<h.until){if(q!==h.start)h.moving=true
 if((!h.moving||q>0&&q<1)&&time.now<h.until){j=h.j;work=true;u=t.pushingOut&&!h.gate&&!h.win?.55+.45*ease((q-.43)/.2):.55}else t.handle=null}else t.handle=null}
 if(!j.at){clear("offhand");clear("gauntlet");clear("blade");clear("hatchet");clear("scoopLoad");return}
 const p=t.at,a=t.rotation.y,c=Math.cos(a),s=Math.sin(a),x=j.at[0],z=j.at[1],name=j.label
 const kind=j.tool||0;if(j.road&&kind&&work)u=(u*4)%1
 const reach=ease(u*3.6),back=ease((u-.78)/.22),arc=Math.sin(Math.PI*u),rub=Math.sin(19*u)*arc
 function handAt(x,y,z,pitch=0,roll=0,left=false){const h=put(left?'offhand':'gauntlet',{bearer:3},x,y,z);h.at=[1,x,y,z];h.rotation=[pitch,a,roll];h.size.x=left?-1:1}
 if(washing){
  t.washKit=true
  const lift=ease((u-.14)/.17)*(1-ease((u-.76)/.16)),pour=ease((u-.30)/.12)*(1-ease((u-.71)/.10)),drain=ease((u-.34)/.42)
  const X=x+.69-.23*lift-.60*drain*lift,Y=j.targetY-.314+.49*lift,Z=z-.21-.087*lift
  const angle=(.29+.32*drain)*pour,C=Math.cos(angle),S=Math.sin(angle)
  const basin=put('basin',{washbowl:1},X,Y,Z);basin.at=[1,X,Y,Z];basin.rotation.z=angle
  const level=mix(.12-.085*drain,.149*C-.184*S,pour),water=put('basinWater',{washbowl:2},X,Y,Z)
  water.at=[1,X-.157*S,Y+level,Z];water.size=[1-.35*drain+.14*pour,1,1-.35*drain+.1*pour]
  if(work&&u>=.33&&u<=.77){
   const lip=Y+.148*C-.185*S,xx=X-.185*C-.148*S,base=j.targetY-.315
   const stream=put('rill',{washbowl:3},xx,base,Z),width=(.94+.1*Math.sin(145*u))*Math.min(1,.08+(u-.33)*24,.08+(.77-u)*27)
   stream.at=[1,xx,base,Z];stream.size=[width,lip-base,width];stream.rotation.y=33*u
   if(!t.rinse)t.rinse=sound('cdn/sfx-water-poured-from-pottery-jug.mp3',null,{gain:.57})
  }else clear('rill')
  if(work){
   clear('blade');clear('hatchet');clear('scoopLoad')
   const grab=ease(u/.14)*(1-ease((u-.92)/.08))
   for(const side of [-1,1]){
    const dx=side*.184,dz=(p.z<z?-1:1)*.09
    handAt(mix(p.x-.46*s+.2*side*c,X+dx*C-.106*S,grab),mix(p.y+.08,Y+.106*C+dx*S,grab),mix(p.z-.46*c-.2*side*s,Z+dz,grab),.18,.38*angle,side*c<0)
   }
   return
  }
 }
 if(work&&name==='Stow'&&k.armful){
 clear('blade');clear('hatchet');clear('scoopLoad')
 const o=put('armSplit'+(k.armful-1),{billet:{}},0,0,0)
 handAt(o.at.x+.12*Math.cos(o.rotation.y),o.at.y+.047,o.at.z-.12*Math.sin(o.rotation.y),.25,.4)
 handAt(p.x-.64*s-.18*c,p.y+.11,p.z-.64*c+.18*s,.1,-.22,true);return}
 if(!work&&!kind&&k.phaseRoad===3&&!k.cart&&k.freight){
 clear('blade');clear('hatchet');clear('scoopLoad');clear('offhand')
 let pitch=Math.atan(column(p.x-s*.47,p.z-c*.47)-column(p.x+s*.47,p.z+c*.47)),shift=.5+.5*Math.sin((t.gripWalk=(t.gripWalk||0)+(t.roadStep||0))*2.4),reach=.35+.009*shift
 handAt(p.x-s*reach+c*.227,p.y+.336+.006*shift+.018*pitch,p.z-c*reach-s*.227,-.42+pitch*.39,.38-.16*shift);return
 }
 if(!work&&!kind&&name!=="Lower"&&name!=="Tamp"&&!(t.haul||k.stage===5)||j.fireAction||name==='Assist'||name==='Rest'){clear('offhand');clear('gauntlet');clear('blade');clear('hatchet');clear('scoopLoad');return}
 if(!work&&(t.haul||k.stage===5)&&!kind){
  clear('blade');clear('hatchet');clear('scoopLoad');for(const side of [-1,1])handAt(p.x-.64*s+side*.18*c,p.y+.11,p.z-.64*c-side*.18*s,.1,.22*side,side<0);return
 }
 if(work&&j.road&&!kind){clear('blade');clear('hatchet');clear('scoopLoad');let h=j.targetY,r=Math.min(reach,1-back),b=name==='Brush',seal=name==='Seal'||name==='Read'||name==='Light wick',lower=name==='Inter',load=name==='Hoist'||name==='Load'
 for(let side of [-1,1]){let tx=x+(seal?-.68:side*.35)+(b?.39*rub:0),tz=z+(seal?-.27:side*.13),ty=h+(seal?.14-.11*arc:lower?.5-.21*Math.abs(rub):.16+.08*rub)
 if((load||name==='Wrap')&&t.grip){let o=t.grip,g=o.rotation.y;tx=o.at.x+side*.256*Math.cos(g);tz=o.at.z-side*.256*Math.sin(g);ty=o.at.y+.08+.035*arc}else if(load){tx=mix(tx,p.x+.23*side*c,u);tz=mix(tz,p.z-.23*side*s,u);ty=mix(ty,p.y+.51,u)}
 if(j.promise){let f=Math.sin(u*Math.PI);if(j.gesture===1){tx=x+side*.068;ty=h+.48-.33*f;tz=z-.16}else if(j.gesture===2){tx=x+side*.064;ty=h+.29-.19*f;tz=z}else if(j.gesture===3){tx=x+side*(.24-.32*f);ty=h+.19+.06*side*f;tz=z+.08*side}else{tx=x+side*(.28-.19*f);tz=z+.25*Math.sin(6.28*u)}}
 handAt(mix(p.x-.52*s+.21*side*c,tx,r),mix(p.y+.09,ty,r),mix(p.z-.52*c-.21*side*s,tz,r),.24,.19*rub,side<0)}return}
 if(kind){
  const axe=kind===11,pick=kind===7,dig=name==='Dig',fill=name==='Fill',scoop=name==='Scoop'
  clear(axe?'blade':'hatchet')
  const tool=axe?put('hatchet',{wares:3},0,0,0):put('blade',{relics:{kind}},0,0,0)
  if(!axe)tool.relics.kind=kind
  const hit=ease((u-.21)/.24),lift=ease((u-.48)/.32),power=hit*(1-lift),throwing=ease((u-.68)/.3)
  const wind=Math.sin(Math.PI*clamp(u/.42)),len=axe?.72:pick?1.02:1.08
  const tx=x+(dig?(k.cut%2?.56:-.56):scoop?.28:0),tz=z+(fill?-1.41:scoop?-.02:0)
  const target=j.road?j.targetY-.1:dig?-.25*Math.floor(k.cut/2):fill?.17+.47*(1-k.fill/5):axe?j.targetY:.04
  const restX=p.x-.94*s+.32*c,restZ=p.z-.94*c-.32*s
  let weight=work?reach*(axe||pick?1-back:1):0,tipX=mix(restX,tx+(axe?(j.radius||.24)*s:.14*c*(1-power)),weight),tipZ=mix(restZ,tz+(axe?(j.radius||.24)*c:-.14*s*(1-power)),weight)
  if(!axe&&!pick&&work){tipX=mix(tipX,scoop?x-.33:x,throwing);tipZ=mix(tipZ,fill?z:dig?z-1.32:z,throwing)}
  const high=p.y+(axe?.05:-.51)+(axe?.45:.26)*wind+.16*arc
  const tipY=mix(high,target,power),tilt=axe?1.26+.55*wind-.29*power:.84-.48*power+.42*wind+.34*lift*(1-back)
  const st=Math.sin(tilt),ct=Math.cos(tilt)
  function axis(d){return [1,tipX+s*st*d,tipY+ct*d,tipZ+c*st*d]}
  tool.at=axis(len);tool.rotation=[tilt,a,0]
  const grip=(d,left)=>{const [,gx,gy,gz]=axis(len-d);handAt(gx,gy,gz,tilt,0,left)}
  grip(.095,false);if(work)grip(.43+.075*power,true);else clear('offhand')
  if(!axe&&!pick&&work&&u>.44&&u<=1){let lump=put('scoopLoad',{relics:{kind:10}},0,0,0),q=ease((u-.44)/.11)*(1-.45*ease((u-.91)/.09));lump.at=axis(.116);lump.at.y+=.044;lump.size=[.19*q,.19*q,.15*q];lump.rotation.y=a}else clear('scoopLoad')
  return
 }
 clear('blade');clear('hatchet');clear('scoopLoad')
 const ropes=name==='Lower'||name==='Check'||name==='Rig',pair=ropes||['Lift','Drape','Gather','Lay in','Tamp','Mark'].includes(name)
 if(!pair)clear('offhand')
 let X=x,Y=j.targetY??.76,Z=z
 if(name==='Read'){X+=.44*Math.cos(3.12*ease(u));Y=1.02+.44*Math.sin(3.12*ease(u))}
 if(name==='Brush'||name==='Mend'){X=x-.13-(name==='Mend'?.18*(1-u):0);Y=.58+.07*rub}
 if(name==='Visit'){X=p.x-.27*s;Z=p.z-.27*c;Y=p.y+.34}
 if(name==='Hone'||name==='Clean'){X+=.36;Y=1-.172*Math.cos(4*Math.PI*u);Z+=.252-.172*Math.sin(4*Math.PI*u)}
 if(name==='Mark'){X+=2.48*ease(u)-1.24;Z+=.64}
 if(name==='Drape')X+=1.82*ease(u)-.92
 if(name==='Collect'){X=-7.82;Z=4.08;Y=.85+.28*ease((u-.44)*3)}
 if(name==='Lift'){Y=.485+.32*ease(u);Z+=.261}
 if(name==='Clear'){Y=.24+.35*ease((u-.5)*3);X+=.16*rub}
 if(name==='Drape'||name==='Mark'||name==='Tamp')Y=.24+.085*rub
 if(name==='Gather'||name==='Lay in'){const v=name==='Lay in'?1-ease(u):ease((u-.27)*1.4);X=mix(x,p.x-.64*s,v);Z=mix(z,p.z-.64*c,v);Y=mix(name==='Lay in'?.83:k.stage===4?-.41:.28,p.y+.1,v)}
 if(name==='Light'){X-=1.13-.18*ease((u-.4)*4);Z+=.23*ease((u-.4)*4);Y=.63-.22*ease((u-.4)*4)}
 if(name==='Open'||name==='Close'){
  if(z===9.15){const theta=1.68*k.hinge*k.hinge*(3-2*k.hinge),side=p.x<0?-1:1
   X=side*(.955-.777*Math.cos(theta)+(p.z>z?.129:-.129)*Math.sin(theta));Y=1.09;Z+=.777*Math.sin(theta)+(p.z>z?.135:-.135)*Math.cos(theta)}
  else if(j.title.includes('shutters')){const w=k.swing[x< -5.5?0:1],theta=1.83*w*w*(3-2*w);X=x+(p.x<x?-1:1)*(.394-.335*Math.cos(theta));Z=13.50+.335*Math.sin(theta);Y=1.52}
  else {X=-6.436+1.64*Math.cos(1.68*k.hutHinge);Z=12.965-1.64*Math.sin(1.68*k.hutHinge);Y=1.13+.05*arc;const face=t.pushingOut||p.z>12.965?.12:-.08;X+=face*Math.sin(1.68*k.hutHinge);Z+=face*Math.cos(1.68*k.hutHinge)}
 }
 for(const side of pair?[1,-1]:[1]){
  const amount=name==="Open"||name==="Close"?reach*(1-back):name==="Lower"||name==="Tamp"?1:reach*(1-back),pull=ropes?.105*Math.sin(14*u+side*1.57):0
  let gx=X+(pair?.21*side:0)+((['Hone','Clean','Light','Open','Close'].includes(name))?0:.104*rub),gy=Y+(name==="Light"?0:.057*arc),gz=Z
  if(name==='Tamp'){
   const pour=ease((u-.18)*1.6),angle=-.08-1.43*clamp((u-.18)*2),pitch=mainCamera?.rotation.x||0
   gx=p.x-.68*Math.sin(a-.194)+side*.288*c+.318*s*Math.sin(angle)
   gy=p.y+.136+.49*Math.sin(pitch)+.105*pour+.318*Math.cos(angle)
   gz=p.z-.68*Math.cos(a-.194)-side*.288*s+.318*c*Math.sin(angle)
  }
  if(name==='Tamp'&&u>.82&&side>0){gx=x;gy=.18+.16*Math.abs(Math.sin((u-.72)*22));gz=z}
  if(ropes){gx=x+(side<0?-.53:.49);gy=.77+Math.min(0,pull);gz=z+(p.z>z?1:-1)*(.66+.4*(gy-.78)/(.30+k.drop))}
  handAt(mix(p.x-.49*s+.24*c*side,gx,amount),mix(p.y+.18,gy,amount),mix(p.z-.49*c-.24*s*side,gz,amount),.18+.18*arc,.14*side*rub,side<0)
 }
}
