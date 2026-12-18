import {images,hand,widths} from './illumination.js'
import {sound} from 'lib/sound'
import {keeperBook} from './keeperLeaves.js'
import {parishBook} from './parishLeaves.js'
import {boticaBook} from './boticaLeaves.js'
import {roadsBook} from './roadLeaves.js'
const red='#8e251d',ink='#2d1916',cream='#ffedbe',blue='#243e5b',turn='cdn/sfx-thick-paper-page-turned.mp3'
const groups=['keeper','roads','parish','botica'], readers=[keeperBook,roadsBook,parishBook,boticaBook]
const ribbon=id=>/^(roads|shop|gear)/.test(id)?1:/^(parish|graves|history|accounts)/.test(id)?2:/^(botica|hearth|recipe|herb)/.test(id)?3:0
let trail=[],reading=false,restore=null
let anchor=null,refresh=0
let current=null,session=0,plain=false,large=false,message='',until=0,focus=-1,keys=[],last='',book,panes=[],bar=[],actions=[],both=true,job='',used=0
const off='display:none',abs='position:absolute;',center='display:flex;align-items:center;justify-content:center;text-align:center;'
import {hint,resetTips,effects} from './inspect.js'
const box=(press=false)=>spawn({style:off,text:'',...press?{press:{}}:{}})
function init(){
 book=box(true)
 for(let i=0;i<2;i++){
  let bg=box(),items=[]
  for(let j=0;j<30;j++)items.push(box(true),box(true))
  const sc=spawn({style:off,scroll:{},children:items})
  panes.push({bg,items,sc,cue:box(true),y:0})
 }
 for(let j=0;j<16;j++)bar.push(box(true))
}
function snapshot(){return {page:current,y:panes.map((p,i)=>both||current.side===i?p.sc.scroll.y:current.saved?.[i]||0),focus}}
function reverseLeaf(){const v=snapshot();restore=v;change({...current,side:1-current.side,saved:v.y})}
function change(c){anchor=null;for(const eye of having("eye"))eye.eye.look.locked=!c;current=c;session++;focus=-1;last='';until=0;for(const p of panes)p.sc.scroll.y=0;sound(turn)}
function home(id,n=0,side=0){trail=[];reading=false;restore=null;current=null;go(id,n,side)}
function go(id,n=0,side=0){
 if(id==='satchel'){id='keeper';side=1}
 if(id==='boticaHerbs'&&!both)side=1
 if(id==='roads'&&current?.id==='roadsFilter'){
  if(trail[trail.length-1]?.page.id==='roads')trail.pop()
 }else if(current&&(current.id!==id||current.n!==n&&['herb','recipe','remedy','roadsWrit','accountsSlip'].includes(id))){
  const at=trail.findIndex(v=>v.page.id===id&&v.page.n===n)
  if(at>=0){restore=trail[at];trail.length=at}
  else{trail.push(snapshot());if(trail.length>12)trail.shift()}
 }
 reading=false
 if(id==='roadsWrit'&&!both)side=1
 change({id,n,side})
}
function close(){trail=[];restore=null;reading=false;change(null);book.style=off;for(const p of panes)p.bg.style=p.sc.style=p.cue.style=off;for(const b of bar)b.style=off;actions=[];keys=[]}
function back(){
 if(reading){reading=false;last='';focus=-1;return}
 if(trail.length){restore=trail.pop();change(restore.page);focus=restore.focus;return}
 const root=groups[ribbon(current.id)]
 if(current.id===root&&(!current.side||both)&&!current.n)close()
 else home(root)
}
function flip(){if(!both)reverseLeaf();else alternate(1)}
function options(){reading=!reading;focus=-1;last=''}
function msg(s){message=s;until=time.now+3.5;last=''}
function alternate(dir){
 if(!both&&(dir>0&&!current.side||dir<0&&current.side)){reverseLeaf();return}
 const g=ribbon(current.id);home(groups[(g+dir+4)%4],0,dir<0&&!both?1:0)
}
// Read before the stall, duty counter and pot. No action from a hidden page survives navigation.
export function opening(t,k,b,m){
 let target=t.openTrade?'shop':current&&k.parishKey.pressed?'parish':current&&k.boticaKey.pressed?'botica':k.sheetKey.pressed?'keeper':k.inventoryKey.pressed?'satchel':m||k.routes.pressed?'roads':b||k.book.pressed?'book':''
 t.openTrade=false
 if(target){if(!book)init();both=canvas.safeArea[2]>715
  if(current&&(target==='book'||target==='roads'&&current.id==='roads'))close()
  else if(target==='book'&&k.phaseRoad)home('roadsWrit',k.route,1)
  else if(target==='book'&&k.stage)home('parish',0,1)
  else home(target==='book'?'keeper':target)
 }else if(current){
  if(k.closeKey.pressed||k.row8.pressed)close()
  else if(k.backLeaf.pressed)back()
  else if(k.readKey.pressed)options()
  else if(k.fontKey.pressed){plain=!plain;last=''}
  else if(k.sizeKey.pressed){large=!large;last=''}
  else if(k.flipKey.pressed)flip()
  else if(k.before.pressed||k.after.pressed)alternate(k.after.pressed?1:-1)
  else if(k.upLeaf.pressed||k.downLeaf.pressed){
   focus=focus<0?(k.downLeaf.pressed?0:actions.length-1):(focus+(k.downLeaf.pressed?1:actions.length-1)+actions.length)%actions.length
   const a=actions[focus];if(a?.pane)a.pane.sc.scroll.y=Math.max(0,a.y-48);last=''
  }else if(k.selectLeaf.pressed&&focus>=0){last='';actions[focus]?.fn()}
  else if(k.row5.pressed)home('roads');else if(k.row6.pressed)go('shop');else if(k.row7.pressed)go('gear')
  else{
   const touch=actions.find(a=>a.pane&&a.b.press.pressed)
   if(touch)anchor={text:touch.b.text,b:touch.b,y:touch.pane.sc.scroll.y,x:pointer.x,py:pointer.y}
   const hit=actions.find(a=>(a.pane?anchor?.b===a.b&&anchor.text===a.b.text&&a.b.press.released&&Math.abs(a.pane.sc.scroll.y-anchor.y)<5&&(!pointer.touch||Math.hypot(pointer.x-anchor.x,pointer.y-anchor.py)<14):a.b.press.pressed)||a.key&&k['row'+(a.key-1)].pressed||a.dose&&k.treatKey.pressed)
   if(hit){anchor=null;last='';hit.fn()}else if(anchor&&!anchor.b.press.held&&!anchor.b.press.pressed)anchor=null
  }
 }
 return !!current
}
const face=()=>plain?'Georgia,serif':`"${hand}",serif`
function em(s){let w=0;for(let i=0;i<s.length;i++)w+=widths[s.charCodeAt(i)]||565;return w*.001*(plain?1.22:1.03)}
function lines(t,w){let out=[],s='';for(let word of t.split(/\s+/)){if(s&&em(s+' '+word)>w){out.push(s);s=''}s+=(s?' ':'')+word}if(s)out.push(s);return out.join('\n')}
function bind(b,fn,key,pane,y,dose){
 if(!fn)return
 if(actions.length===focus)b.style+=';border:3px solid #ffbc38;background-color:#422114;color:#fff5d3;'
 actions.push({b,fn,key,pane,y,dose})
}
function plate(name){
 if(images[name])return `background-image:url('${images[name]}');background-size:100% 100%;`
 const n=({church:0,cart:1,coins:2,writ:3,flower:4,flask:5,hearth:6,seal:7,herb4:8,herb7:9,herb0:10,herb5:11})[name]??4
 return `background-image:url('${images.mini}');background-size:400% 300%;background-position:${n%4*100/3}% ${Math.floor(n/4)*50}%;`
}
function rect(x,y,w,h){return abs+`left:${x}px;top:${y}px;width:${w}px;height:${h}px;`}
function safeCue(){return canvas.safeArea[0]+canvas.safeArea[2]-(canvas.width<540?101:48)}
const gloss={Spade:'Condition of the digging edge. Hone it at the workshop bench.',Mattock:'Breaks hard ground. A sharp edge saves work.',Fitness:'Injuries and illness slow work and walking. This is not a death timer.',Breath:'Stamina spent on jumping and sprinting. Stand still to refill faster.',Purse:'Coins earned from contracts and trade.',Hearth:'Check the fire, fuel and stored room warmth.',Wound:'Fresh cuts can be bandaged. Infection needs Pilgrim wash.',Illness:'Warm, dry clothing helps recovery once infection clears.', 'Split fuel':'Billets for the hearth and herbal remedies.', 'Condition & pace':'See what is slowing your walk and work.', 'Pilgrim wash':'Clears infection and doubles stamina recovery.', 'Vigil syrup':'Treats fever and halves sprint cost.', 'Bell salve':'Treats burns and increases loaded travel speed.', 'Road cordial':'Relieves wrist strain and improves road speed.'}
function panel(p,leaf,x,y,w,h,side,writ){
 const short=h<340,pad=w*(!both?Math.max(.145,54/w):.06),outer=w*(side?.239:.194),width=w-pad-outer,X=x+(side?pad:outer),Y=y+h*(short?.105:.116),H=h*(short?.808:.804)
 p.clipTop=Y;p.clipBottom=Y+H
 p.bg.style=rect(x,y,w,h)+'z-index:32;pointer-events:none;'+(writ?'':plate(side?'right':'left'))
 p.sc.style=rect(X,Y,width,H)+'z-index:33;overflow-y:auto;overflow-x:hidden;pointer-events:auto;'
 const size=Math.round(Math.min(32,Math.max(18,Math.min(w*.052,h*.04)))*(large?1.18:1)*(plain?.88:1)),gap=Math.max(pointer.touch||!both?48:32,Math.min(H*.091,size*2.17)),lh=Math.ceil(size*1.18)
 let j=0,top=0
 function part(text,style,fn,key,dose){const b=p.items[j++];if(!b)return;if(fn&&!b.press)b.press={};b.style=style+(fn?'pointer-events:auto; &:hover{background-color:#b57a3640} &:active{background-color:#ad713566}':'pointer-events:none;');b.text=text;bind(b,fn,key,p,top,dose)}
 const pic=leaf.art==='map',ht=short?49:Math.min(w*.31,H*(!both&&leaf.rows.length>=8?.182:.245))*(pic?1.69:1),iw=Math.min(ht*.96,width*(pic?.48:.398)),tw=width-iw-7
 part('',rect(0,0,iw,ht)+plate(leaf.art))
 const header=String(leaf.title),fs=Math.max(18,Math.min(size*2.1,tw/em(header),ht*.51)),sub=String(leaf.sub||''),ss=Math.max(14,Math.min(size*.94,tw/Math.max(1,em(sub))))
 hint('book',X,Y,width,ht,header,sub||'Scroll to read this page.',p)
 const tt=lines(header,tw/fs),st=lines(sub,tw/ss),hh=tt.split('\n').length*fs*1.08,sh=st.split('\n').length*ss*1.2,ty=Math.max(0,(ht-hh-sh-7)/2)
 part(tt,rect(iw+6,ty,tw,hh)+`font:${fs}px/1.08 ${face()};color:${ink};white-space:pre;`)
 part(st,rect(iw+7,ty+hh+3,tw,sh+4)+`border-top:1px solid #a23c2a99;color:${red};font:${ss}px/1.2 ${face()};white-space:pre;`)
 top=Math.max(ht,hh+sh+8)+5
 for(const row of leaf.rows){
  if(!row)continue
  if(typeof row==='string'){
   const body=lines(row,(width-8)/size),height=body.split('\n').length*lh+9
   hint('book',X,Y+top,width,height,header,row.slice(0,165),p)
   part(body,rect(3,top,width-6,height)+`white-space:pre;font:${size}px/${lh}px ${face()};color:${ink};`);top+=height;continue
  }
  if(row.total){const height=Math.min(40,gap);part('',rect(2,top+4,width-4,26)+'background:repeating-linear-gradient(#99372d95 0px,#99372d95 1px,transparent 1px,transparent 8px);');for(let f=0;f<row.total;f++){part('',rect((f+.48)*width/row.total,top+6+((f*3+1)%5)*4,8,7)+`border:1px solid #63332d;background:${f<row.steps?ink:'#eed4b2'};`)}top+=height;continue}
  const left=String(row.l??''),right=String(row.r??''),sign=row.tap&&right!=='›'?' ›':'',icon=leaf.art==='satchel'&&!row.blue?['Water','Fuel billets','Spade','Mattock','Marigold','Yarrow','Pilgrim wash'].indexOf(left):-1,indent=icon>=0&&width>217?Math.min(gap,48):0,sum=em(left)+em(right+sign),font=Math.max(16,Math.min(size*1.14,(width-21-indent)/Math.max(sum,1))),two=sum*font>width-15-indent
  const a=two?lines(left,(width-15)/font):left,b=two?lines(right+sign,(width-15)/font):right+sign
  const split=two&&!!b,sep=split?a.split('\n').length*font*1.14:0
  const height=Math.max(row.tap?gap:gap*.88,((split?b:a).split('\n').length*font*1.14+sep+6))
  hint('book',X,Y+top,width,height,left.slice(0,46),[right,gloss[left]||(row.tap?(row.blue?'Select to confirm this action.':'Select to see details.'):'') ,row.key?'Key '+row.key:''].filter(Boolean).join(' · ')||header,p)
  const style=`font:${font}px/1.14 ${face()};white-space:pre;display:flex;align-items:center;`,button=row.blue&&row.tap
  part(a,rect(0,top,width,height)+style+`padding:0 6px ${split?height-sep-4:0}px ${indent+6}px;border-bottom:1px solid #ac574e90;color:${button?cream:row.red?red:ink};`+(button?`background:${blue};border:3px double #bd9452;`:'')+(row.tap&&!button?'border-left:2px solid #a94028;':''),row.tap,row.key,current.id==='remedy'&&side===0&&row.blue)
  if(indent)part('',rect(3,top+(height-indent+4)/2,indent-4,indent-4)+`background-image:url('${images.goods}');background-size:800% 100%;background-position:${icon*100/7}% 0%;`)
  if(b)part(b,rect(0,top+sep,width-6,height-sep)+style+`justify-content:flex-end;color:${button?cream:row.tap||row.red?red:ink};`)
  top+=height
 }
 while(j<p.items.length){let b=p.items[j++];if(b.style!==off)b.style=off}
 if(top>H+3)hint('book',side?Math.min(safeCue(),X+width):X-48,Y+H-48,48,48,'More on this page','Scroll over the page to read the rest.')
 p.cue.style=top>H+3?rect(side?Math.min(safeCue(),X+width):X-48,Y+H-48,48,48)+center+`z-index:35;color:${cream};background:#61251ec9;border:2px solid #d2a569;border-radius:50%;font:bold 21px serif;` :off
 if(top>H+3)bind(p.cue,()=>{p.sc.scroll.y=p.sc.scroll.y>=p.sc.scroll.end-2?0:p.sc.scroll.y+H*.77})
}
export function show(c,risk){
 if(!current)return
 const {id,n,side}=current,{k}=c,group=ribbon(id),reader=id.startsWith('accounts')?roadsBook:readers[group]
 if(last&&time.now<refresh&&time.now>refresh-.1&&!k.treatKey.pressed&&!anchor){for(const p of panes)if(p.cue.style!==off)p.cue.text=p.sc.scroll.y>=p.sc.scroll.end-2?'↑':'↓';return}
 refresh=time.now+.095
 const pair=reader({...c,id,n,session,go,back,close,msg}),[sx,sy,sw,sh]=canvas.safeArea,compact=sh<480
 both=sw>715
 const h=Math.min(sh-(compact?120:140),1110),w=Math.min((sw-8)/(both?2:1),Math.max(365,h*(compact?1.8:.795))),W=both?2*w:w,x=sx+(sw-W)/2,y=sy+(sh-h-(compact?22:30))/2
 const label=time.now<until?message:'Time runs · '+(risk||c.weather)
 const sig=JSON.stringify([id,n,side,pair,sx,sy,sw,sh,plain,large,pointer.touch,reading,focus,label])
 for(const p of panes)if(p.cue.style!==off)p.cue.text=p.sc.scroll.y>=p.sc.scroll.end-2?'↑':'↓'
 if(last===sig)return;last=sig;actions=[];used=0
 const writ=id==='roadsWrit'&&both
 resetTips('book');book.style=rect(0,0,canvas.width,canvas.height)+'z-index:30;background:#100908cb;'
 function nav(label,fn,X,Y,B,H,color,fs){hint('book',X,Y,B,H,label,({Keeper:'Check health, tools and supplies.',Roads:'Choose a destination and compare jobs.',Parish:'Review burial records and duties.',Botica:'Browse remedies and brewing recipes.',Back:'Return to the previous page.',Aa:'Change text size and lettering.',Next:'Turn to the next entry.',Close:'Return to the world.'})[label]||'Switch the reading view.');const b=bar[used++];b.style=rect(X,Y,B,H)+center+`z-index:36;color:${cream};font:${Math.min(fs,(B-6)/Math.max(1,em(label)))}px/1.05 ${face()};background:${color};border:3px double #bc9057; &:hover{background-color:#965130} &:active{background-color:#af6d42}`;b.text=label;bind(b,fn)}
 const navW=Math.min(W,880),navX=x+(W-navW)/2
 for(let i=0;i<4;i++)nav(['Keeper','Roads','Parish','Botica'][i],()=>home(groups[i]),navX+i*navW/4,y-48,navW/4-2,48,group===i?'#922f26':'#371b17',both?24:19)
 const paper=bar[used++];paper.style=writ?rect(x,y,W,h)+'z-index:31;pointer-events:none;'+plate('charter'):off
 for(let i=0;i<2;i++){
  const p=panes[i];if(!both&&side!==i){p.sc.style=p.bg.style=p.cue.style=off;continue}
  panel(p,pair[i],x+(both?i*w:0),y,w,h,i,writ)
 }
 if(restore){for(let i=0;i<2;i++)panes[i].sc.scroll.y=restore.y[i];restore=null}
 const other=pair[1-side].title
 const pageName=other.length<=15?other:side?'Overview':'Details'
 let tabs=[['Back',back],['Aa',options],...(reading?[[plain?'Ink':'Plain',()=>{plain=!plain;last=''}],[large?'A−':'A+',()=>{large=!large;last=''}]]:[]),both?['Next',()=>alternate(1)]:[pageName,flip],['Close',close]]
 const ax=Math.min(W,665),aw=ax/tabs.length
 tabs.forEach(([s,fn],i)=>nav(s,fn,x+(W-ax)/2+i*aw,y+h,aw-1,48,i===tabs.length-1?'#802922':i===tabs.length-2?blue:'#311c15',both?21:18))
 const line=bar[used++]
 hint('book',sx,sy+sh-(compact?22:30),sw,compact?22:30,'Time continues','Weather, conditions and timed bonuses keep changing while you read.')
 for(let i=used;i<bar.length;i++)bar[i].style=off;line.style=rect(sx,sy+sh-(compact?22:30),sw,compact?22:30)+center+`z-index:34;pointer-events:none;font:${Math.min(16,sw/(label.length*.53))}px Georgia,serif;color:${cream};`;line.text=label
}
