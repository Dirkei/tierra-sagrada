import {hint,resetTips,effects} from './inspect.js'
import {restName} from './siesta.js'
import {health,linenReason} from './simples.js'
import {pounds} from './register.js'
import {hand} from './illumination.js'
const art='cdn/value.91490b78c443290519e9f26e68949303361a3346ed14098a45475ad84f808d3a.webp'
const names=['Bandage','Wash','Syrup','Salve','Cordial'],tips=['Fresh cuts','Infection','Fever','Burns','Strain']
const frame='background:linear-gradient(#41231df5,#211413fa);border:3px double #d2a665;box-shadow:0 3px 7px #120b08a0;',mid='display:flex;align-items:center;justify-content:center;',gold='#ffdda0'
let hints,parts=[],last='',i=0
function put(x,y,w,h,style,text='',hit=false){const b=parts[i]??(parts[i]=spawn({style:'display:none',text:'',...hit?{press:{}}:{}}));i++;const css=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;color:${gold};${hit?'':'pointer-events:none;'}${style}`;if(b.style!==css)b.style=css;if(b.text!==text)b.text=text}
function icon(n,x,y,d){const width=[144,178,150,192,120,198][n],cx=[72,237,410,593,763,926][n];put(x,y,d,d,`background:url('${art}') ${d/2-cx*d/282}px center / ${1024*d/282}px ${341*d/282}px no-repeat;clip-path:inset(0 ${(1-width/282)*50}%);`)}
export function belt(t,k,on,mass,run,confirm){
 if(hints&&!on)hints.style="display:none"
 if(!on){if(last){last='';for(const b of parts)b.style='display:none'}return -1}
 const [sx,sy,w,h]=canvas.safeArea,small=w<970,scale=Math.max(.48,Math.min(1.44,w/1190,h/650)),d=Math.max(53,Math.round(73*scale)),x=sx+Math.round((w-d*5)/2),bottom=sy+h-(h<495?162:42),y=bottom-d-16,fs=Math.max(12,Math.round(d*.19)),font=`font:bold ${fs}px Georgia,serif;`,script=`font:${Math.round(d*.225)}px "${hand}",serif;`,hp=Math.max(0,health(k)),st=Math.ceil(100-k.fatigue),load=k.freight?(k.cart?k.freight+' aboard':pounds(k.burials)+' lb'):k.stage===9?mass+' kg':(k.armful?k.armful+(k.armful===1?' billet':' billets'):'Empty hands'),state=t.shortOfBreath?'Recovering':pointer.touch?k.rushing?'Sprinting':'Walking':run?k.rushing?'T   Walk':'Shift   Sprint':'Walking'
 if(pointer.touch){
 hints??=spawn({style:'display:none',text:'',press:{}})
 if(hints.press.pressed)t.beltHelp=!t.beltHelp
 const st=`position:absolute;left:${sx+(w<610?5:(w-209)/2)}px;top:${sy+h-35}px;width:${Math.min(209,w*.54)}px;height:35px;z-index:3;`
 if(hints.style!==st)hints.style=st
 }else if(hints)hints.style='display:none'
 const key=['inspectRest',k.sleepRank,pointer.touch,linenReason(k),sx,sy,w,h,k.rolls,hp,st,load,state,k.coins,t.beltHelp,confirm,Math.ceil(k.rested),...names.slice(1).map((_,j)=>k.dose[j]+':'+Math.ceil(k.boons[j]))].join('|')
 let hit=-1;for(let j=0;j<5;j++)if(parts[j*5]?.press?.pressed)hit=j
 if(key===last)return hit;last=key;i=0;resetTips('belt')
 for(let j=31;j<parts.length;j++)if(parts[j].style!=='display:none')parts[j].style='display:none'
 const touch=pointer.touch,W=touch?Math.min(209,w*.54):Math.round(310*scale),X=touch?sx+(w<610?7:(w-W)/2):sx+(w-W)/2,Y=touch?sy+h-34:sy+h-68*scale-(scale<.83?15:0),H=touch?32:45*scale,sz=touch?Math.min(46,Math.floor((w-Math.min(157,w*.405)-4)/5)):Math.max(27,Math.round(42*scale)),shade='text-shadow:0 1px 3px black,1px 1px 2px black;',F=`font:bold ${Math.max(11,Math.round(13*scale))}px Georgia;`
 const baseY=Y
 for(let j=0;j<5;j++){
 const Y=touch?baseY-54:baseY
 const l=touch?sx+(w<610?w-5*sz-4:(w-5*sz)/2)+j*sz:X-sz*(5-j)-10,n=j?k.dose[j-1]:k.rolls,s=j?Math.ceil(k.boons[j-1]):0,active=j&&confirm===j-1,clock=s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):''
 const desc=j?effects[12+j]:['Bandage','Dress a fresh cut before infection.']
 hint('belt',l-2,Y-22,sz,sz+22,(j+1)+' · '+desc[0],(j?'Treats '+tips[j].toLowerCase()+'. ':'')+desc[1]+' '+n+' left.'+(clock?' Active: '+clock:''))
 put(l,Y,sz-2,sz,`border-radius:50%;border:3px double #b99a5e;background:${s?'#acc794':'#d4bb87'};box-shadow:inset 0 0 8px #351906,0 2px 5px #120904;`,'',true)
 icon(j,l,Y,sz)
 put(l-2,Y-4,16,16,mid+F+'background:#311b11;border:1px solid #bc964e;',touch?names[j][0]:String(j+1))
 put(l+sz-16,Y+sz-15,16,16,mid+F+'color:white;background:#241716;border-radius:50%;',String(n))
 put(l,Y-22,sz,20,mid+F+shade+`font-size:${Math.min(13,sz*.35)}px;`,active?'↻':clock)
 }
 hint('belt',X,Y,W,H*.55,'Health · '+hp+' / 100','Injuries and illness lower health. Check the red seals for causes.')
 hint('belt',X,Y+H*.55,W,H*.45,'Stamina · '+st+' / 100','Jumping and sprinting drain stamina. Stand still for faster recovery.')
 put(X,Y,W,H,`background:url('cdn/value.39f52bc8201c12397b356a2f227fb9a2635087a3888578ef3a3d8b5c7e572056.webp') center/100% 100%;`)
 for(let j=0;j<2;j++){
 const v=j?st:hp
 put(X+W*.138,Y+H*(j?.56:.21),W*.724,H*(j?.21:.35),`background:linear-gradient(to right,${j?'#e9b944':'#ae2723'} ${v}%,#271816 ${v}%);box-shadow:inset 0 1px 3px #210f08;`)
 put(X+(j?.87:0)*W,Y,W*.13,H,mid+shade+F,String(v))
 }
 const remaining=Math.ceil(k.rested), stamp=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0')
 const sideWidth=touch?w<610?w-W-16:(w-W)/2-15:Math.min(260*scale,X-25)
 hint('belt',X+W+9,Y,sideWidth,H,'Carrying · '+load,'Heavy loads slow movement. Spend coins at roadside markets.')
 put(X+W+9,Y,sideWidth,H,shade+F+'white-space:pre-line;display:flex;align-items:center;', (touch&&remaining?'\n':state+'\n')+load+' · '+k.coins+' coins')
 if(remaining){
 const bw=touch?Math.min(sideWidth,172):Math.max(172,177*scale),bh=touch?16:Math.round(25*Math.max(1,scale))
 hint('belt',X+W+8,touch?Y:Y-bh-4,bw,bh,restName(k)+' · '+stamp,effects[8+(k.sleepRank||4)][1])
 put(X+W+8,touch?Y:Y-bh-4,bw,bh,mid+shade+`background:linear-gradient(90deg,#372119f5,#22151efa);border:1px solid #d6ac63;border-radius:5px;color:#ffe2a0;font:bold ${touch?11:Math.max(13,14*scale)}px Georgia;`,restName(k)+' · '+stamp+' left')
 }
 if(t.beltHelp&&touch)put(sx+w/2-132,sy+h-(w<610?302:193),264,62,mid+frame+F+'white-space:pre-line;text-align:center;', 'Bandage · cuts    Wash · infection\nSyrup · fever    Salve · burns    Cordial · strain')
 if(t.beltHelp&&!touch)put(sx,sy+h-19,w,16,mid+F+shade+'white-space:nowrap;',names.map((v,j)=>(j+1)+' '+v+' · '+(j?tips[j]:linenReason(k)||tips[j])).join('     |     '))
 return hit
}
