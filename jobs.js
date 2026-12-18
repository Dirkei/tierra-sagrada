// Builder-facing source of progress. Update alongside memory/game/jobs.md after each verified pass.
const queue=[
 {id:'W07',title:'Clerk greetings',verified:true,detail:'Mencía responds to recent deliveries.'},
 {id:'D00',title:'Las Eras',verified:true,detail:'The workers passed the red braid to the desk. One braid remained on return.'},
 {id:'D04',title:'Gil’s mill',verified:true,detail:'The wheel turned below the patched gate. The scales have a covered work area.'},
 {id:'D05',title:'Elena’s fold',verified:true,detail:'The pasture is passable. Both grades of wool stayed under cover on return.'},
 {id:'Q04',title:'Convoy burials',verified:true,detail:'One marker per rider, one bonus per trip. Checked the last two plots.'},
 {id:'W08',title:'District review · partial',verified:true,detail:'Three fares and markers checked. Player trials, rejoin and device costs still open.'},
 {id:'W09',title:'Valley reference sheets',verified:true,detail:'Grain, mill and pasture studied. Crossings wait on W08 and Q15.'},
 {id:'Q01',title:'First Las Eras journey',verified:true,detail:'One marker, 9 coins and 2 axle stock after rejoining.'},
 {id:'Q06',title:'Desktop baseline',verified:true,detail:'Five camera sweeps and a gate revisit recorded. Physical phone still open.'},
 {id:'Q02',title:'Interrupted jobs',verified:true,detail:'Juan reached plot two. One fare, two axle stock.'},
 {id:'Q03',title:'Legacy graves',verified:true,detail:'Checked the first four, both sides of the old field and burial 65,536.'},
 {id:'Q05',title:'Wills and road jobs',verified:true,detail:'Four wills and 24 signings tested. Both hard landings recovered.'},
 {id:'Q07',title:'First steps · partial',verified:true,detail:'Gate and grave guidance checked. A new player trial is still needed.'},
 {id:'S08',title:'Movement under strain',verified:true,detail:'Gate, cart, slope, pot and rope reversals sampled.'},
 {id:'S09',title:'Action alignment',verified:true,detail:'Interrupted reaches checked from different angles.'},
 {id:'S11',title:'Service points',verified:true,detail:'Storm approaches and occupied stops sampled.'},
 {id:'S10',title:'Routines',verified:true,detail:'Gil, hare and two workers resumed after repeated interruptions.'},
 {id:'S17',title:'Animal senses',verified:true,detail:'Hare fled on dry land, fed again and collected fresh snow.'},
 {id:'S18',title:'Hands and footing',verified:true,detail:'Both bearers follow the rails with separate steps.'},
 {id:'Q08',title:'Chapel watch',verified:true,detail:'Four gentle landings and four tapers. Las Eras paid once and the burial earned two axle stock. Travel staged.'}
]
let sheet,tab,shape
const revision='watch-1'
function box(style,text){return spawn({style,text})}
function frame(style,text,children){return spawn({style,children,press:{}})}
function draw(){
 const [x,y,w,h]=canvas.safeArea
 const i=queue.findIndex(j=>!j.verified),last=queue[i<0?queue.length-1:i-1],next=queue[i]
 const width=Math.min(410,w-(pointer.touch?66:22)),thin=h<450||w<480
 const label='font:bold 11px Georgia;letter-spacing:1.6px;color:#86502a;margin-top:'+(thin?5:13)+'px;'
 const title='font:bold '+(thin?18:22)+'px Georgia;color:#532211;margin:3px 0;'
 const copy='font:'+(thin?13:15)+'px/1.28 Georgia;color:#452e1e;'
 const row=(hdr,j)=>[box(label,hdr+'   ·   '+j.id),box(title,j.title),box(copy,j.detail||'')]
 sheet=frame(`position:absolute;z-index:105;left:${x+(w-width)/2-(pointer.touch&&w<480?24:0)}px;top:${y+h/2}px;transform:translateY(-50%);width:${width}px;padding:${thin?'9px 16px':'18px 23px'};background:linear-gradient(115deg,#ebd099,#fff0c9 48%,#dfbf88);border:5px double #70431e;box-shadow:0 8px 30px #160e09aa;display:flex;flex-direction:column;`,'',[
 box('font:bold 13px Georgia;letter-spacing:2px;color:#70261d;border-bottom:1px solid #98612e;padding-bottom:5px','PARISH WORKS   ·   BUILD ROOM'),
 ...(last?row('LAST CHECKED',last):[]),...(next?row('NEXT JOB',next):[]),
 ...(next&&queue[i+1]? [box(copy+'margin-top:8px;','Then  ·  '+queue[i+1].id+'   '+queue[i+1].title)]:[]),
 box('margin-top:10px;background:#59241b;color:#ffedbf;font:bold 14px Georgia;text-align:center;padding:8px;',next?'Send “next” in chat to start '+next.id:'All listed steps checked'),
 box('text-align:center;margin-top:6px;color:#724429;font:12px Georgia;',pointer.touch?'Tap here to close':'O   ·   Close')])
}
export function review(k,hide){
 const available=room.build&&me.builds&&!hide
 const [x,y,w,h]=canvas.safeArea,key=[x,y,w,h,pointer.touch,revision].join(':')
 if(!available||shape!==key){
  const reopen=available&&sheet
  if(tab){destroy(tab);tab=null}if(sheet){destroy(sheet);sheet=null}
  shape=key;if(!available)return
  if(reopen)draw()
 }
 if(pointer.touch&&!tab&&!sheet)tab=spawn({style:`position:absolute;left:${x+6}px;top:${y+h*.43}px;padding:10px 8px;background:#341912dc;border:1px solid #cb9b50;color:#ffe2ac;font:bold 13px Georgia;z-index:106;`,text:'Works',press:{}})
 if(k.jobsKey.pressed||tab?.press.pressed||sheet?.press.pressed){if(sheet){destroy(sheet);sheet=null}else draw();if(tab){destroy(tab);tab=null}}
}
