import {sound} from 'lib/sound'
import {sleepFire} from './fireside.js'
import {injury} from './distil.js'
const names=['Short sleep','Restored','Rested','Well rested'],minutes=[0,10,15,20],hours=[2,4,6,8]
export function strength(k){return k.rested>0?(k.sleepRank?k.sleepRank/4:1):0}
export function restName(k){return k.rested?names[(k.sleepRank||4)-1]:'No bonus'}
let history=[],last=0,boxes=[],opts=[],dial=false,choice=3,start=-1,veil,caption,skip,story=[],prev='',cancel,go,summary,duration,benefits,warnings,needle,track
function add(style,text='',tap=false){const b=spawn({style:'position:absolute;'+style,text,...tap?{press:{}}:{}});boxes.push(b);return b}
import {hint,resetTips,effects} from './inspect.js'
function clear(){resetTips('sleep');for(const b of boxes)destroy(b);boxes=[];opts=[]}
const center='display:flex;align-items:center;justify-content:center;text-align:center;',gold='#ffe1a5',button=center+'border:1px solid #ceaa64;color:'+gold+';background:#452227;border-radius:7px;font:bold 15px Georgia;'
export function remember(t,j){
 if(!j&&time.now-last<8)return
 last=time.now
 const k=t.keeper,p=t.at,m=j?.label||''
 if(m==='Rest')return
 if(m==='Hoist'||m==='Load')k.dayLoads++
 let id=/Chop|Gather|Pick/.test(m)?1:j?.road||k.freight?3:j&&(/Dig|Cover|Fill|Lower|Inter|Scoop/.test(m)||k.stage)?2:p.z>12&&p.z<26&&p.x<0?0:Math.hypot(p.x,p.z)>32?3:p.z>12?1:2
 let line=m==='Chop'?'My axe split the sky':m==='Gather'?'I carried the forest home':m==='Pick'?'The leaves unfolded in my palm':m==='Feed'||m==='Light'&&id===0?'I fed the sun':m==='Inter'?'I lowered the earth into silence':j?.brew?'I stirred the light':id===0?(k.heat?'The hearth breathed gold':'The cottage held its breath'):id===1?'The oaks rose from the earth':id===2?'The stones remembered every name':'The road turned beneath my feet'
 const eye=mainCamera
 if(!eye?.rotation)return
 const home=p.x>-8.2&&p.x<-2.8&&p.z>13&&p.z<17.7
 history.push({id:home?0:id,line,at:time.now,weight:!!j,x:eye.at.x,y:eye.at.y,z:eye.at.z,yaw:eye.rotation.y,pitch:eye.rotation.x,home});if(history.length>240)history.shift()
}
export function openDial(t){t.sleeping=true;dial=true;choice=3;prev='';draw()}
function draw(){clear();add('inset:0;background:#100d18b8;')
 const width=Math.min(canvas.safeArea[2],canvas.width-56),s=Math.min(1.24,width/355,canvas.safeArea[3]/405),x=canvas.width<560?width/2:canvas.width/2,y=canvas.height/2
 const place=(a,b,w,h)=>`left:${x+a*s}px;top:${y+b*s}px;width:${w*s}px;height:${h*s}px;`
 add(place(-168,-194,336,388)+'border-radius:160px 160px 14px 14px;border:4px double #d6b575;box-shadow:0 9px 45px #120719;background:radial-gradient(circle at 50% 40%,#765338,#291b27 68%);')
 add(place(-136,-173,272,272)+'border-radius:50%;border:3px double #d7a45c;background:repeating-conic-gradient(#fbd68b 0deg 1deg,transparent 1deg 6deg);')
 add(place(-122,-159,244,244)+'border-radius:50%;background:radial-gradient(#815127,#35243a 80%);border:1px solid #ca9c57;')
 needle=add(place(-2,-143,4,106)+'transform-origin:50% 100%;background:#ffda80;box-shadow:0 0 9px #ffab56;')
 for(let i=0;i<4;i++){let a=(i-1.5)*.92;hint('sleep',x+(Math.sin(a)*107-25)*s,y+(-37-Math.cos(a)*107-24)*s,50*s,48*s,names[i],i?effects[9+i][1]+' Lasts '+minutes[i]+' minutes.':'Refills stamina without a lasting bonus.');opts.push(add(place(Math.sin(a)*107-25,-37-Math.cos(a)*107-24,50,48)+button+'border-radius:50%;font-size:'+16*s+'px;',hours[i]+'h',true))}
 add(place(-27,-64,54,54)+center+'color:#ffdf86;font:'+45*s+'px Georgia;','☀')
 add(place(-160,-9,320,131)+'background:#291b27;border-top:1px solid #ae8854;border-bottom:1px solid #ae8854;')
 hint('sleep',x-160*s,y-9*s,320*s,131*s,'Rest bonus','Duration counts real play time. A shorter sleep replaces a longer bonus.')
 const line=(y,h,weight,sz,color='#fff0ce')=>add(place(-160,y,320,h)+center+'white-space:pre-line;color:'+color+';text-shadow:0 1px 5px #130914;font:'+weight+' '+sz*s+'px/1.24 Georgia;')
 summary=line(-7,18,700,14)
 duration=line(11,23,700,17,'#ffda80')
 benefits=line(34,49,400,12.8)
 warnings=line(84,36,700,14)
 hint('sleep',x-150*s,y+130*s,102*s,45*s,'Cancel','Leave the bed without spending time or fuel.')
 hint('sleep',x-39*s,y+130*s,189*s,45*s,'Sleep','Refill stamina and replace the previous sleep bonus.')
 cancel=add(place(-150,130,102,45)+button,'Cancel',true);go=add(place(-39,130,189,45)+button+'background:#843b26;', 'Sleep',true);select()
}
function select(){let i=choice;for(let n=0;n<4;n++)opts[n].style=opts[n].style.split(';box-shadow:')[0]+';box-shadow:'+(i===n?'0 0 0 3px #ffe38c,0 0 20px #ffa339':'none');needle.style=needle.style.split(';transform:')[0]+';transform:rotate('+((i-1.5)*.92)+'rad)';summary.text=names[i]+' · '+hours[i]+' hours'
 duration.text=i?'For '+minutes[i]+' minutes:':'No sleep bonus.'
 benefits.text=i?'Use tools '+minutes[i]+'% faster\nMove '+[0,6,9,12][i]+'% faster\nRecover stamina '+minutes[i]+'% faster':''
 warnings.text=(i?'Replaces your previous sleep bonus.':'Clears any active sleep bonus.')+'\nThe fire uses fuel while you sleep.' ;go.text=pointer.touch?'Sleep':'Sleep · Enter'}
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
let climb=3,drift=4,lids,exhaled=false,choir=false,wear=0
function dream(t,k){clear();dial=false;start=time.now;story=[]
 for(let important of [true,false])for(let m of history.slice().reverse())if(m.weight===important&&time.now-m.at<600&&!story.some(n=>n.id===m.id)&&story.length<3)story.push(m)
 if(!story.length)story.push({id:0,home:true,line:'The cottage held its breath'})
 story=story.filter(m=>m.home||Number.isFinite(m.x))
 if(!story.length)story.push({id:0,home:true,line:'The cottage held its breath'})
 wear=clamp(.56*k.awakeTime/1800+.18*k.dayLoads+.11*clamp(k.fatigue/100))
 climb=3.1+3.9*wear;drift=4.3+1.5*wear;exhaled=choir=false
 lids=add('display:none')
 story.sort((a,b)=>a.at-b.at)
 veil=add('display:none');caption=add('display:none');skip=add('right:calc(env(safe-area-inset-right) + 16px);bottom:45px;width:92px;height:42px;'+button,'Wake',true)
}
function swell(){track=sound('cdn/sfx-dreamy-ethereal-wordless-choir-swell-harp-shimmering-bells.mp3',undefined,{gain:.45})
}
export function slumber(t,k,say){if(!t.sleeping)return false
 k.speed=0;t.jumpCost=0;t.workLock=true
 for(let e of having('eye'))e.eye.look.locked=false
 if(dial){const key='gold:'+canvas.width+':'+canvas.height;if(prev&&prev!==key)draw();prev=key
 if(cancel.press.pressed||k.closeKey.pressed||k.care.pressed){clear();dial=false;t.sleeping=false;for(let e of having('eye'))e.eye.look.locked=true;return true}
 let old=choice;for(let i=0;i<4;i++)if(opts[i].press.pressed||k['row'+i].pressed)choice=i
 if(k.upLeaf.pressed)choice=(choice+3)%4;if(k.downLeaf.pressed)choice=(choice+1)%4
 if(choice!==old){select();sound('cdn/sfx-small-brass-tick.mp3',undefined,{gain:.3})}
 if(go.press.pressed||k.selectLeaf.pressed)dream(t,k);return true}
 let elapsed=time.now-start,u=elapsed-climb-drift+2.2,end=5+story.length*3.6
 if(u>end||skip.press.pressed||k.selectLeaf.pressed||k.closeKey.pressed){clear();track?.stop(.6);t.sleeping=false;for(let e of having('eye'))e.eye.look.locked=true;t.doze=0;t.reverie=null;t.sink=0;t.tired=0;k.awakeTime=0;k.dayLoads=0;k.sleepRank=choice?choice+1:0;k.rested=minutes[choice]*60;k.fatigue=0;t.shortOfBreath=false;injury(k,'Rest',say,t);sleepFire(k,hours[choice]*3600);say(names[choice]+(choice?' · '+minutes[choice]+' min':' · No bonus'),4);return true}
 const sit=clamp(elapsed/climb),blink=clamp((elapsed-climb)/drift),wake=ease((u-end+1.6)/1.6)
 t.sink=sit*(1-wake);t.doze=ease(t.sink);t.tired=wear
 if(!exhaled&&sit>.34){exhaled=true;sound('cdn/sfx-cot-straw-bedding-rustle-soft-breath.mp3',undefined,{gain:.48,rate:1-.24*wear})}
 if(!choir&&blink>.7){choir=true;swell()}
 const close=me.reduceMotion?ease(blink):.57*ease(blink/.21)-.43*ease((blink-.21)/.15)+.72*ease((blink-.36)/.21)-.51*ease((blink-.57)/.15)+.65*ease((blink-.72)/.27)
 if(blink>0&&u<2.2){const rim=99-99*close;lids.style=`position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 88% 53% at center,transparent ${Math.max(0,rim-18)}%,#130c1a ${rim+3}%);`}else lids.style='display:none'
 const i=Math.min(story.length-1,Math.floor(Math.max(0,u-2.2)/3.6)),m=story[i],v=clamp((u-2.2)/3.6-i),show=u>=2.2&&u<end-2.8
 let alpha=show?1-ease(Math.min(v,1-v)*6):ease((u-1.55)/.64)*(1-ease((u-end+2.8)/1.35))
 veil.style='position:absolute;inset:0;pointer-events:none;background:#170f27;opacity:'+alpha
 t.reverie=null
 if(show){
 // At the bed use a reverse angle on the same hearth rather than stare into the mattress.
 const a=me.reduceMotion?.5:ease(v),h=m.home&&(!m.weight||m.x===undefined)
 t.reverie={x:h?-6.92+.78*a:m.x,y:h?1.17+.26*a:m.y,z:h?14.55-.28*a:m.z,yaw:(h?-2.23:m.yaw)+.18*(a-.5),pitch:(h?-.23:m.pitch)+.14*(a-.5),a,glow:1-alpha}
 caption.style='position:absolute;bottom:19%;width:100%;text-align:center;color:#fff3c6;font:italic bold min(5vw,30px) Georgia;text-shadow:0 2px 5px black,0 0 15px #140727;opacity:'+(1-alpha);caption.text=m.line
 }else{caption.style='display:none'}return true}
