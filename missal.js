import {hint,resetTips,effects} from './inspect.js'
import {homeTier} from './simples.js'
import {fireTime} from './timber.js'
import {field} from './field.js'
import {opening,show} from './codex.js'
import {hand} from './illumination.js'
import {woolTip} from './wool.js'
import {herbGuide} from './boticaLeaves.js'
import {graveGuide} from './parishLeaves.js'
const gold='#eec488',pale='#fff0d6',wine='#6d2021',bg='rgba(25,18,19,.92)',edge='1px solid #ae8756'
const box=(style,text='',action=false)=>spawn({style:'position:absolute;'+style+';'+(action?' &:active{background:#aa5337;transform:scale(.96)}':'pointer-events:none;'),text,...action?{press:{}}:{}})
const center='display:flex;align-items:center;justify-content:center;text-align:center;',top='calc(env(safe-area-inset-top) + 13px)',right='calc(env(safe-area-inset-right) + 14px)',bottom='calc(env(safe-area-inset-bottom) + min(12vmin,50px))'
let root,title,sub,act,alt,bar,tip,nav,book,route,desk,endingBox,info
let resume,brake;let header=[],ending=0
let cardRevision=0
let lastHud
function setup(){
 cardRevision=1;lastHud=null
 root=box(`top:${top};left:13px;width:min(66vw,360px);height:86px;border-left:5px solid #892e1e;border-radius:2px;background-color:#ecd4a7;background-image:url('cdn/value.5c92672bf4d6bbbbd0aa9e24e1fdf4b782392461e99b760209961428492c8869.webp');background-size:100% 100%;box-shadow:0 3px 14px #160b0c60`)
 title=box(`top:calc(${top} + 9px);left:26px;font:600 12px Georgia,serif;letter-spacing:.7px;color:#802416`)
 sub=box(`top:calc(${top} + 27px);left:26px;font:min(4.65vw,22px) "${hand}",serif;color:#2f1a16`)
 tip=box(`top:calc(${top} + 53px);left:26px;font:14px/15px Georgia,serif;color:#391f19;max-width:min(calc(66vw - 24px),334px);overflow-wrap:anywhere`)
 book=box(`top:${top};right:${right};width:66px;height:49px;border:${edge};border-radius:4px;${center}font:20px "${hand}",serif;background:#243753f5;color:${gold}`,'Book',true)
 route=box(`top:calc(${top} + 53px);right:${right};width:66px;height:48px;border:3px double #bd975e;${center}font:18px "${hand}",serif;background:#51251eef;color:${gold}`,'Roads',true)
 header=[root,title,sub,tip,book,route].map(t=>[t,t.style])
 brake=box('display:none');act=box('display:none','',true);alt=box('display:none','',true);nav=box('');bar=box('');info=box('');desk=box('');endingBox=box('')
}

export function readBook(t,k){if(!route||!root||cardRevision!==1){if(root)for(const b of [root,title,sub,tip,book,route,act,alt,bar,nav,info,desk,brake,endingBox])if(b)destroy(b);setup()}return opening(t,k,book.press.pressed,route.press.pressed)}
function warning(k){
 const a=k.ail
 const wound=a[0]>55?'Infected cut':a[0]>0?'Cut: infection in '+Math.max(1,Math.ceil((55-a[0])/.36))+'s':''
 return [wound,k.warmth<=-.79?'Hypothermia':k.warmth<-.52?'Cold':k.warmth>.53?'Hot':'',a[1]>55?'Fever':a[1]?'Chills':'',a[2]?'Burn':'',a[3]?'Wrist strain':'',k.wetness>.12?'Wet':'',k.powder>.12?'Snowy':''].filter(Boolean).join(' · ')
}
const arrow=v=>['↑','↖','←','↙','↓','↘','→','↗'][((Math.round(v*4/Math.PI)%8)+8)%8]

let inspect, warmthMeter,fireClock,warmthKey=''
function showWarmth(t,k,hidden){
 resetTips('home')
 const {x,z}=t.at
 const tier=homeTier(t,k)
 if(hidden||tier<0){
  if(fireClock)fireClock.style='display:none'
  if(warmthKey){warmthMeter.style='display:none';warmthKey=''}
  return
 }
 const [sx,sy,w,h]=canvas.safeArea,pc=!pointer.touch&&canvas.width>=600
 const scale=pc?Math.min(1.6,Math.max(.76,Math.min(w/1300,h/710))):1
 const value=Math.round(100*k.roomHeat),clock=k.firing&&k.heat>0?(k.heat<=300?'Embers ':'Fire ')+fireTime(k.heat):'',key=['room',clock,value,sx,sy,scale,pc,w,h].join(':')
 if(tier>=0&&!hidden){const x=sx+(pc?17*scale:13),y=sy+(pc?123*scale+10:w<610?171:112);hint('home',x,y,218,29,'Home warmth','Every 25% increases drying and recovery. Close openings to keep heat in.');if(clock)hint('home',x+(pc?224:0),y+(pc?0:31),162,30,'Hearth','Burn time left. Sleeping consumes fuel too.')}
 if(key===warmthKey)return
 warmthKey=key
 warmthMeter??=box('display:none')
 const left=sx+(pc?17*scale:13),y=sy+(pc?123*scale+10:w<610?171:112)
 warmthMeter.text='Home Warmth '+value+'%  '+['','Ⅰ','Ⅱ','Ⅲ','Ⅳ'][tier]+(tier<4?' → '+(tier+1)*25+'%':'')
 fireClock??=box('display:none')
 fireClock.text=clock
 fireClock.style=clock?`position:absolute;pointer-events:none;left:${left+(pc?224:0)}px;top:${y+(pc?0:31)}px;background:#271910ed;color:#ffdf9a;border:1px solid #ac8656;border-radius:4px;padding:4px 8px;font:bold 13px Georgia;`:'display:none'
 warmthMeter.style=`position:absolute;pointer-events:none;left:${left}px;top:${y}px;width:218px;height:29px;display:flex;align-items:center;justify-content:center;white-space:nowrap;font:bold ${tier<4?12:14}px Georgia;color:#fff5db;text-shadow:0 1px 2px #1d0902,0 0 4px #1d0902;border:2px solid #d4ab6c;border-radius:5px;box-shadow:0 0 0 1px #29160b,0 2px 5px #170b0799,inset 0 1px 4px #160900b3;background:linear-gradient(to bottom,#ffdc932e,transparent 45%,#210e064d),linear-gradient(to right,#ac4319 0%,#e99b30 ${value}%,#2b1c15 ${value}%);`
}
export function hud(c){
 showWarmth(c.t,c.k,c.open||c.t.registerOpen)
 const {t,j,k,name,cooling,progress,near,delta,climb,pit,service,weather,notice,done,home,open}=c
 if(!resume)resume=box('display:none','Resume',true)
 if(pointer.touch&&!open&&resume.press.pressed&&resume.style!=='display:none'){t.visitingPlot=undefined;t.herbPin=null;t.stallPin=null}
 if((open||!pointer.touch)&&resume.style!=='display:none')resume.style='display:none'
 const controls={open,release:act.press.released,work:near&&(act.press.held||act.press.pressed),care:!!(climb||pit||service)&&alt.press.pressed}
 if(inspect&&(open||!pointer.touch)&&inspect.style!=="display:none")inspect.style="display:none"
 if(open||!pointer.touch&&canvas.width<600)field(c,false)
 if(open){if(lastHud!=='off'){for(const i of [root,title,sub,tip,book,route,act,alt,bar,nav,info,desk,endingBox,brake])i.style='display:none';lastHud='off'}show(c,warning(k));return controls}
 const help=climb||pit?'Step out':service?'Clean':''
 ending=t.watchUntil||0
 if(t.stallPin&&(t.vendor||t.herbPin!=null||t.visitingPlot!==undefined))t.stallPin=null
 const guide=herbGuide(t,k)||graveGuide(t,k)||t.stallPin,dx=guide?guide.at[0]-t.at.x:0,dz=guide?guide.at[1]-t.at.z:0
 const pin=guide?guide.label+' '+arrow(Math.atan2(-dx,-dz)-t.rotation.y)+' '+Math.ceil(Math.hypot(dx,dz))+' m':''
 const conditions=warning(k),risk=conditions||(t.rejoin&&j.road?'Rejoining route':woolTip)
 const inter=j.label==='Inter'&&near&&j.road&&k.route!==undefined
 const brakeText=inter&&j.tip.includes('Release')?(k.rite===1?'Brake set · hold again':k.sink>.28&&k.sink<.88?'Release now to brake':j.tip):k.stage===10&&near&&j.label==='Lower'?(k.v>.77?'Release to brake':k.v===0&&progress?'Stopped · hold to resume':j.tip):''
 if(pointer.touch||canvas.width>=600){
 const mode=pointer.touch?'touch':'pc'
 if(lastHud!==mode){for(const b of [root,title,sub,tip,book,route,act,alt,bar,nav,info,desk,endingBox,brake])b.style='display:none';lastHud=mode}
 const fire=j.brew?k.wood+' billets · '+(k.coal?Math.ceil(k.coal)+' s fire':'Cold pot'):j.fireAction?k.wood+' billets · '+fireTime(k.heat)+' · room '+Math.round(k.roomHeat*100)+'%':''
 const end=time.now<ending
 if(pointer.touch){
 const [sx,sy,w,h]=canvas.safeArea,topM=sy+(w<610?75:17),bottomM=sy+h+(w<610?0:60)
 function tap(b,x,y,width,text,on=true){const css=on?`position:absolute;left:${x}px;top:${y}px;width:${width}px;height:45px;${center}background:linear-gradient(#492a20f5,#231511ef);border:3px double #c69f60;color:#fff0c7;font:bold 15px Georgia;border-radius:6px;box-shadow:0 2px 5px #10070688;&:active{background:#864129;}`:'display:none';if(b.style!==css)b.style=css;if(b.text!==text)b.text=text}
 tap(book,sx+w-146,topM,88,'Book');tap(route,sx+w-146,topM+47,88,'Roads');tap(resume,w<610?sx+w-146:sx+w-240,w<610?topM+124:topM,88,'Resume',!!pin)
 if(me.builds&&room.build){inspect??=box('display:none','',true);tap(inspect,sx+w-53,topM,44,'◎');t.tapTrace=inspect.press.pressed}
 tap(act,sx+w-157,bottomM-158,149,'Hold · '+j.label,near&&!j.blocked&&j.auto===undefined)
 tap(alt,sx+w-162,bottomM-210,106,help,!!help)
 bar.style=progress?`position:absolute;left:${sx+w-152}px;top:${bottomM-164}px;height:6px;width:${138*Math.min(1,progress)}px;background:#ffd977;`:'display:none'
 }
 field(guide?{...c,delta:Math.atan2(-dx,-dz)-t.rotation.y}:c,true,[conditions?'':risk,fire,pointer.touch&&near?j.blocked:null].filter(Boolean).join(' · '),brakeText,help,guide?guide.label+' · '+Math.ceil(Math.hypot(dx,dz))+' m':'',guide?'Work '+arrow(delta)+' '+Math.ceil(j.dist)+(pointer.touch?' m':' m · L resume'):'',end,false);return controls
 }
 const fields=[j.title,j.tip,j.label,home,done,near,notice,help,Math.ceil(progress*100),k.stage,k.day,k.wood,Math.ceil(k.heat),k.heat>300,k.coins,k.rested>0,weather,pointer.touch,ending>time.now,brakeText,risk,pin,canvas.width,canvas.height]
 if(j.brew)fields.push(Math.ceil(k.coal))
 if(!near||pin)fields.push(Math.round(delta*4/Math.PI),Math.ceil(j.dist))
 if(progress)fields.push(cooling,act.press.held,k.work.held)
 if(lastHud&&fields.length===lastHud.length&&fields.every((v,i)=>v===lastHud[i]))return controls
 lastHud=fields
 for(const [b,st] of header)if(b!==sub&&b.style!==st)b.style=st
 title.text=j.road?'ROADS   ✦   '+k.coins+' COINS':home?'SAN BARTOLOMÉ   ✦   CROFT':(done?'IV': ['I','II','III','IV'][k.day])+'   ✦   '+(k.stage?name:'CASTILE  ·  1475')
 if(!pointer.touch&&canvas.width>=500){book.text='B  Book';route.text='M  Roads';route.style+=';width:98px';book.style+=';width:98px'}else{book.text='Book';route.text='Roads'}
 resume.style=pin&&pointer.touch?`position:absolute;left:190px;top:calc(${top} + 90px);width:92px;height:48px;${center}background:#243753f5;color:${gold};border:${edge};font:bold 15px Georgia;`:'display:none'
 const onPaper=Math.min(360,canvas.width*.66)-29
 const wording=(pointer.touch&&!near&&j.road?j.title.split(' · ').slice(-2).join(' · '):j.title).replace(' · family request',' · care');sub.text=wording;sub.style=header[2][1]+';font-size:'+Math.max(13,Math.min(22,onPaper/(wording.length*.54)))+'px';tip.text=brakeText?brakeText:j.fireAction==='kindle'&&near&&progress>0&&!act.press.held&&!k.work.held?(cooling?'Cooling · hold Light to resume':'Paused · hold Light to resume'):j.tip
 if(!brake)brake=box('display:none');brake.style=k.stage===10&&j.label==='Lower'&&near&&!open?`position:absolute;top:calc(${top} + 95px);left:108px;width:min(39vw,164px);height:10px;border:1px solid #ffeed6;background:linear-gradient(to right,#659874 52.5%,#922d22 52.5%);pointer-events:none`: 'display:none'
 if(k.stage===10&&j.label==='Lower'&&near&&!open){brake.style+=`;background:linear-gradient(to right,#659874 0%,#659874 ${Math.min(52.5,k.v*62.5)}%,#ab3831 ${Math.min(52.5,k.v*62.5)}%,#ab3831 ${k.v*62.5}%,#231812 ${k.v*62.5}%,#231812 100%)`}
 const b=`position:absolute;right:${right};width:min(30vw,124px);height:min(16vmin,68px);${center}border-radius:32px;border:${edge};color:${pale};font:bold min(3.45vw,14px) Georgia,serif;box-shadow:0 3px 9px #170e1444;&:active{background:#b64930;transform:scale(.96)};`
 act.style=(!near||j.blocked||open||j.auto!==undefined?'display:none':b+`bottom:${bottom};background:${wine};`);act.text=(pointer.touch?'Hold ':'Hold E · ')+j.label
 alt.style=help&&!open?b+`bottom:calc(${bottom} + min(18vmin,78px));background:${bg}`:'display:none';alt.text=pointer.touch?help:'R  '+help
 bar.style=progress>0&&!open?`position:absolute;left:18px;top:calc(${top} + 83px);height:8px;width:calc(min(66vw,360px) * ${Math.min(.98,progress)});background:repeating-linear-gradient(to right,${gold} 0px,${gold} 7px,#933926 7px,#933926 11px);pointer-events:none`:'display:none'
 if(pointer.touch&&!near&&j.road){tip.text=arrow(delta)+' '+Math.ceil(j.dist)+' m · '+(t.rejoin?'Rejoining route':j.label);sub.style+=';max-width:'+onPaper+'px;white-space:nowrap;font-size:'+Math.max(10,Math.min(20,onPaper/(.64*wording.length)))+'px'}
 const base='position:absolute;pointer-events:none;'+center+'background:rgba(27,19,19,.84);border-radius:18px;color:'+pale+';'
 nav.style=!open&&(!near&&!(pointer.touch&&j.road)||pin)?base+`top:calc(${top} + ${homeTier(t,k)>=0?191:90}px);left:13px;width:175px;height:34px;font:bold 16px sans-serif`:'display:none';nav.text=pin||['↑','↖','←','↙','↓','↘','→','↗'][((Math.round(delta*4/Math.PI)%8)+8)%8]+'  '+Math.ceil(j.dist)+' m'

 const compact=canvas.safeArea[3]<460
 const label=(!pointer.touch&&risk?risk+'  ·  '+weather:risk||weather)+(pin?'   ·   Work '+arrow(delta)+' '+Math.ceil(j.dist)+' m':'')
 info.style=base+`bottom:calc(env(safe-area-inset-bottom) + 6px);left:50%;transform:translateX(-50%);width:min(96vw,445px);min-height:29px;color:${risk?'#ffbe91':gold};font:min(3.7vw,14px) Georgia,serif;`
 info.text=label
 const text=(pointer.touch&&notice&&/infection|fever|cut ·/i.test(notice)&&risk?null:notice)||(j.brew?k.wood+' billets · '+(k.coal?Math.ceil(k.coal)+' s fire':'Cold pot'):'')
 desk.style=text?base+`left:calc(50% - min(41vw,178px) - env(safe-area-inset-right) * .5);width:min(82vw,356px,calc(100vw - env(safe-area-inset-right) - 26px));min-height:32px;padding:3px 8px;top:calc(env(safe-area-inset-top) + ${homeTier(t,k)>=0?169:compact?112:140}px);font:14px Georgia,serif;`:'display:none';desk.text=text
 endingBox.style=!notice&&time.now<ending?base+`left:10%;width:80%;top:29%;height:60px;border:${edge};color:${gold};font:22px Georgia,serif`:'display:none';endingBox.text='The watch is kept'
 return controls
}

export function bedtime(){
 field(null,false)
 for(const i of [root,title,sub,tip,book,route,act,alt,bar,nav,info,desk,endingBox,brake,resume,inspect,warmthMeter,fireClock])if(i)i.style='display:none'
 lastHud='off';warmthKey=''
}
