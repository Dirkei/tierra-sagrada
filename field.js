import {hint,resetTips,effects} from './inspect.js'
import {homeTier} from './simples.js'
import {hand} from './illumination.js'
const ink='#271b15',cream='#fff3ce',shadow='text-shadow:1px 1px 2px black,-1px -1px 3px black,0 1px 4px black;',mid='display:flex;align-items:center;justify-content:center;text-align:center;'
let pool=[],pos=0,stamp='',rose=[],mark,old='',lastAngle=999
function item(x,y,w,h,s,v=''){
 const b=pool[pos]??(pool[pos]=spawn({style:'display:none',text:''}));pos++
 b.style=`position:absolute;pointer-events:none;left:${x}px;top:${y}px;width:${w}px;height:${h}px;color:${cream};${s}`;b.text=v;return b
}
export function field(c,active,detail='',brake='',help='',pin='',resume='',end=false,conditions=false){
 if(!active){if(stamp){for(const b of pool)b.style='display:none';stamp=''}return}
 const {j,k,t,near,delta,progress,notice,weather}=c,[sx,sy,w,h]=canvas.safeArea,mobile=pointer.touch,portrait=mobile&&w<610,S=mobile?.87:Math.min(1.6,Math.max(.76,Math.min(w/1300,h/710))),cx=sx+w/2,Y=sy+Math.round(18*S),W=mobile&&!portrait?Math.min(w-478,240):Math.round(280*S),H=Math.round(34*S),fs=Math.round(16*S),right=sx+w-62,F=`font:bold ${fs}px Georgia,serif;`,label=F+shadow,aligned=label+'text-align:right;',short=w<940
 const lower=near&&j.label==='Lower'&&k.stage===10,inter=near&&j.label==='Inter'&&j.tip.includes('Release')
 const icons=seals(t,k)
 const sig=[11,!k.ail[0]||k.ail[0]>55?0:Math.ceil((55-k.ail[0])/.36),t.inspecting,j.blocked,icons.join(':'),conditions,mobile,resume,end,lower?Math.round(k.v*100):0,3,sx,sy,w,h,detail,brake,help,pin,j.title,j.tip,j.label,near,Math.ceil(j.dist),notice,weather,Math.floor(progress*100),k.coins,k.rite].join('|')
 if(sig!==stamp){stamp=sig;resetTips('field');pos=0;lastAngle=999
 item(cx-W/2,Y,W,H,`background:url('cdn/value.3e79a00dd8676cba3b83cb52ab28c36fd2651ad6405f6b2a5e7cd1cb7e201aa9.webp') center/100% 100%;`)
 for(let n=0;n<8;n++)rose[n]=item(cx,Y,36,H,mid+`font:bold ${fs*.85}px Georgia;color:${ink};`,['N','NE','E','SE','S','SW','W','NW'][n])
 item(cx-5,Y+H*.74,10,14,mid+'color:#4a2e18;font:15px Georgia;','▲')
 mark=item(cx,Y-10,24,22,mid+shadow+'font:bold 21px Georgia;color:#ffd36b;','◆')
 item(cx-Math.min(W,w*.47),Y+H+3,Math.min(W*2,w*.94),fs*1.6,mid+label,pin||(near?'':(j.way||j.title)+'   ·   '+Math.ceil(j.dist)+' m'))
 if(resume||j.promise&&near&&!portrait)item(cx-Math.min(W,w*.47),Y+H+fs*1.85,Math.min(W*2,w*.94),fs*1.3,mid+label+'color:#ffe097;',resume||j.tip)
 const A=mobile?Math.min(226,w-171):Math.floor(Math.min(295*S,w*.275)),T=Math.round(15*S),B=sy+(portrait?75:20*S),L=sx+17*S
 item(L,B,A,103*S,`background:linear-gradient(95deg,#cab285,#fbefd3 23%,#ebdab7 85%,#cdb588);border:5px double #523419;box-shadow:0 0 0 2px #21150e,0 4px 8px #10080788;`)
 item(L+14*S,B+10*S,A-28*S,41*S,`font:bold ${Math.min(19*S,(A-26*S)/(j.title.length*.43))}px Georgia;color:#56271d;border-bottom:1px solid #a58450;display:flex;align-items:center;`,j.title)
 item(L+14*S,B+56*S,A-28*S,55*S,`font:${T}px/1.13 Georgia;color:${ink};`,brake||j.tip)
 hint('field',L,B,A,103*S,j.title,j.blocked||j.tip||'Follow the diamond to the next task.')
 hint('field',cx-W/2,Y-12,W,H+14,'Compass','Turn until the gold diamond sits in the middle. Arrows point to targets behind you.')
 hint('field',cx-W,Y+H,W*2,fs*3,'Destination',pin||j.way||j.title)
 if(!mobile){item(right-185*S,B,185*S,28*S,aligned,'Book   B     ·     Roads   M')
 item(right-185*S,B+28*S,185*S,50*S,aligned+`color:#f6d395;font-size:${fs*.9}px;`,weather)
 item(right-185*S,B+70*S,185*S,22*S,aligned+`color:#ffdc95;font-size:${fs*.8}px;`,t.inspecting?'Click or N   ·   Look':'N   ·   Cursor')
 hint('field',right-185*S,B,92*S,28*S,'Book · B','Inventory, remedies, contracts and parish records.')
 hint('field',right-93*S,B,93*S,28*S,'Roads · M','Compare destinations, earnings and loads.')
 hint('field',right-185*S,B+28*S,185*S,42*S,'Forecast','Local conditions ahead. Wet and snowy wool slow you down.')
 hint('field',right-185*S,B+70*S,185*S,24*S,'Cursor · N','Click anywhere or press N again to look around.')
 if(near||help){const y=sy+Math.min(h*.68,h-176*S-22)
 hint('field',right-325*S,y,325*S,62*S,j.title,j.blocked||j.tip||'Hold E to work.')
 if(help)hint('field',right-325*S,y+62*S,325*S,34*S,'Secondary action · R',help)
 item(right-325*S,y,325*S,26*S,aligned,near?j.blocked||j.title:'')
 for(const [j2,name,key] of [[0,near&&!j.blocked&&j.auto===undefined?'Hold · '+j.label:'','E'],[1,help,'R']])if(name){const y2=y+(30+j2*34)*S;item(right-306*S,y2,262*S,30*S,aligned+'display:flex;align-items:center;justify-content:flex-end;',name);item(right-35*S,y2,35*S,27*S,mid+F+'background:#e8dfc9;color:#231815;border:2px outset #bcac89;',key)}
 if(progress)item(right-185*S,y-10,185*S*Math.min(1,progress),5,'background:#ffd370;border:1px solid #583819;')}
 }else item(sx+w-161,B+94,101,28,aligned+`font-size:12px;color:#ffdb97;`,weather)
 if(j.promise&&near){let l=(j.center-.136)*100,h2=l+27.2
 item(cx-W/2,sy+h*(mobile?portrait?.51:.6:.65),W,13,`border:2px solid #edc687;background:linear-gradient(to right,#503023 ${l}%,#ffd36b ${l}%,#ffd36b ${h2}%,#503023 ${h2}%);`)
 item(cx-W/2+progress*W-2,sy+h*(mobile?portrait?.51:.6:.65)-3,4,19,'background:white;')}
 if(lower||inter){const v=Math.min(1,lower?k.v/1.6:k.sink)
 item(cx-W/2,sy+h*(mobile?portrait?.51:.6:.65),W,13,'border:2px solid #edc687;background:linear-gradient(to right,'+(lower?'#54885a 52.5%,#982f21 52.5%':'#822e21 28%,#54885a 28%,#54885a 88%,#822e21 88%')+');')
 item(cx-W/2+v*W-2,sy+h*(mobile?portrait?.51:.6:.65)-3,4,19,'background:white;')}
 if(end)item(cx-W,sy+h*.29,W*2,40,mid+label+'color:#ffdc94;font-size:22px;','The watch is kept')
 // Leave the clerk and the timing bar clear. Keep room for the compass tip.
 const lineY=mobile?sy+(portrait?254:106):Math.max(B+108*S,Y+H+fs*3.25)
 item(cx-w*(mobile&&!portrait?.155:.31),lineY,w*(mobile&&!portrait?.31:.62),fs*2.55,mid+label,notice)
 if(notice)hint('field',cx-w*.31,lineY,w*.62,fs*2.55,'Notice',notice||'')
 if(j.promise||lower||inter)hint('field',cx-W/2,sy+h*(mobile?portrait?.51:.6:.65)-5,W,24,'Timing',j.tip||'Release in the gold band.')
 const alertSize=mobile?(detail.length>64?11:13):fs
 const span=Math.min(mobile?Math.min(w-50,portrait?310:258):w*.72,Math.max(120,detail.length*alertSize*.56+32))
 const tall=conditions&&detail.length*alertSize*.55>span-16
 const stripH=mobile?(tall?detail.length>64?50:39:29):S*(tall?49:28)
 item(cx-span/2-(portrait?17:0),mobile?lineY+36:sy+h-82*S-28-stripH,span,stripH,mid+label+(conditions?`background:linear-gradient(90deg,#401316ed,#62201df5,#401316ed);border:3px double #ce9a65;border-radius:5px;color:#ffe8c5;font-size:${alertSize}px;`:''),detail)
 if(detail)hint('field',cx-span/2-(portrait?17:0),mobile?lineY+36:sy+h-82*S-28-stripH,span,stripH,'Field notes',detail)
 const rowX=portrait?cx-17:cx
 const rowY=mobile?(portrait?sy+248:sy+105):sy+h-82*S-34-stripH
 showSeals(k,icons,rowX,rowY,mobile?portrait?w-60:Math.max(180,w-470):w*.58,mobile?portrait?34:28:Math.round(36*S))
 for(let a=pos;a<pool.length;a++)pool[a].style='display:none'
 }
 const yaw=t.rotation.y,ang=Math.round(yaw*W),d=Math.atan2(Math.sin(delta),Math.cos(delta)),dx=Math.round(Math.max(-1,Math.min(1,-d/1.05))*W*.42)
 if(lastAngle!==ang){lastAngle=ang;for(let n=0;n<8;n++){const a=n*Math.PI/4+yaw,r=Math.atan2(Math.sin(a),Math.cos(a));rose[n].style=Math.abs(r)>1.04?'display:none':`position:absolute;pointer-events:none;left:${cx-18+r*W*.33}px;top:${Y}px;width:36px;height:${H}px;${mid}font:bold ${fs*.85}px Georgia;color:${ink};`}}
 const style=`position:absolute;pointer-events:none;left:${cx+dx-12}px;top:${Y-13}px;width:24px;height:22px;${mid}${shadow}font:bold 21px Georgia;color:#ffd36b;`;if(mark.style!==style)mark.style=style;mark.text=d>1.05?'◀':d< -1.05?'▶':'◆'
}
// Gilt seals: red conditions first, followed by active benefits.
function seals(t,k){
 const a=k.ail,list=[]
 if(a[0])list.push(a[0]>55?1:0)
 if(a[1])list.push(a[1]>55?3:2)
 if(a[2])list.push(4)
 if(a[3])list.push(5)
 if(k.warmth<=-.79)list.push(7)
 else if(k.warmth<-.52)list.push(6)
 else if(k.warmth>.53)list.push(8)
 if(k.wetness>.12)list.push(9)
 if(k.powder>.12)list.push(19)
 if(k.rested>0)list.push(8+(k.sleepRank||4))
 for(let i=0;i<4;i++)if(k.boons[i]>0)list.push(13+i)
 if(homeTier(t,k)>0)list.push(17)
 if(k.rushing)list.push(18)
 return list
}
function showSeals(k,list,cx,y,span,size){
 const n=list.length;if(!n)return
 const step=Math.min(size+4,Math.floor(span/n)),d=step-4
 for(let j=0;j<n;j++){
  const i=list[j],entry=effects[i],sec=i===0?Math.ceil((55-k.ail[0])/.36):0
  hint('field',cx+(j-n/2)*step,y-d-2,step,d+4,entry[0],entry[1]+(i===0?' Infection in '+Math.max(1,sec)+'s.':''))
  item(cx+(j-n/2)*step+2,y-d,d,d,`border-radius:50%;background:url('cdn/value.8948145ab016e63eae6bd4069bac5c030dbe6649f9926ea775193aa4c91223a9.webp') ${i%5*25}% ${Math.floor(i/5)*100/3}% / 500% 400% no-repeat;box-shadow:0 2px 4px #150c08,0 0 0 1px ${i<10||i===19?'#962620':'#338460'};`)
 }
}
