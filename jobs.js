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
 {id:'Q08',title:'Chapel watch',verified:true,detail:'Four gentle landings and four tapers. Las Eras paid once and the burial earned two axle stock. Travel staged.'},
 {id:'Q10',title:'Road guide',verified:true,detail:'One-way distance, pay for one rider, Workshop costs and woodcutting notes reconciled.'},
 {id:'S11',title:'Service in rain',verified:true,detail:'All 24 clerks answered under shelter in heavy rain. One passenger lifted at each desk. Travel staged.'},
 {id:'Q11',title:'All roads',verified:true,detail:'24 full carriage trips in copies. One fare, one grave and two goods each. Valhondo bank repaired.'},
 {id:'Q12',title:'Trade and progression',verified:true,detail:'12 stalls checked. Three Las Eras burials earned the handcart. No duplicate fitting fees.'},
 {id:'Q13',title:'Care and crafting',verified:true,detail:'Eight herbs, four remedies and two bandages checked. Sleep gave no free sheets.'},
 {id:'Q14',title:'Fire and forestry',verified:true,detail:'Eight fuels, ten rack slots, partial cuts and 512 wild sites checked. All 12 oaks recovered with timers shortened.'},
 {id:'Q15',title:'Exposure and repairs',verified:true,detail:'Four ruts packed in rain. Eight crossings, frozen ground, thaw, wet wool, shelter and stamina recovery checked.'},
 {id:'Q16',title:'Long-term balance',verified:true,detail:'Compared all four road lengths and group pay. Timed the first cart, projected wagon and carriage costs and time. Prices unchanged.'},
 {id:'S03',title:'Weather and impact effects',verified:true,detail:'Snow blew off coats and settled again. Checked an oak fall, sparks, drafts and the ford both ways. Fire kept burning out of sight.'},
 {id:'S04',title:'Contact sounds',verified:true,detail:'Boot, wheel, hoof and axe contacts sampled. Loaded carriage crossed the ford both ways. No new steps at rest.'},
 {id:'S05',title:'Tree detail',verified:true,detail:'Eight canopy types checked. One oak kept its crown through the fall, yielded six billets and grew back.'},
 {id:'S06',title:'Low foliage',verified:true,detail:'Reeds sprang back. Bearers left separate footsteps. Checked loaded wheels and picking between two herbs.'},
 {id:'S07',title:'Surface detail',verified:true,detail:'Snow filled bootprints. Digging and repairs cleared local tracks. Checked the gate and a loaded carriage.'},
 {id:'S12',title:'Habitat rules',verified:true,detail:'Checked 24 settlement edges, the burial ground and six regions. Picked mallow in rain and crossed the ford.'},
 {id:'S13',title:'Return visits',verified:true,detail:'Two rounds at all 24 desks. Signed work, graves and picked herbs survived leaving and returning in test copies.'},
 {id:'S14',title:'Distant settlements',verified:true,detail:'Checked 24 ridge approaches in copies. All three kilns kept smoking. Torrealba’s wall stopped the keeper twice.'},
 {id:'S15',title:'Lasting changes',verified:true,detail:'Snow tracks melted on return. Mud prints stayed. Checked a four-rider carriage, a path repair and two family requests.'},
 {id:'S16',title:'Sound through spaces · partial',verified:true,detail:'Rain and six latch actions checked. A steady sound across a moving door still needs a retest while standing still.'},
 {id:'S02',title:'Light and shelter',verified:true,detail:'Six latch actions, firelight, river and roof checks. All 24 desks sheltered, six newly covered. Watch floor shimmer on devices.'},
 {id:'S19',title:'Stability · partial',verified:true,detail:'Gate returns matched. Fixed two overlaps when switching controls. Sustained performance and heat on a real phone remain open.'},
 {id:'Q17',title:'Evidence and names',verified:true,detail:'Four fictional wills traced to parish notes. All 72 request variations matched the Book and field tasks in a copy.'},
 {id:'Q18',title:'Asset origins',verified:true,detail:'128 references and 110 material layers checked. No missing files found. Some art and lettering rights remain unconfirmed.'},
 {id:'P05',title:'Las Eras · cart turn',verified:true,detail:'A shallow wheel groove crosses the stone at the lane entrance to the threshing floor.'},
 {id:'P06',title:'Las Eras · store plank',verified:true,detail:'A lighter oak plank fits around the posts at the loading edge of the grain store.'},
 {id:'P07',title:'Spare writ cloth',verified:true,detail:'Clerks set the folded linen down under cover when it rains. Torrealba’s outdoor delivery is wrapped.'},
 {id:'P08',title:'Desk work by trade',verified:true,detail:'Gil measures grain. Elena keeps a wool spindle and bound samples beside the writ.'},
 {id:'P09',title:'Exposed plaster',verified:true,detail:'Broken lime reveals stone at the grain store. Flakes rest on the boards and by the stained wall outside.'},
 {id:'P10',title:'Moss on the stair',verified:true,detail:'Moss gathers along the sheltered edges of the four chapel steps. The approach to the doors stays bare.'},
 {id:'P11',title:'Soot above the vent',verified:true,detail:'Smoke rises through the cottage chimney. Soot stays on the clay lip when the last coals die.'},
 {id:'P12',title:'Fresh mortar',verified:true,detail:'Fresh lime follows the chapel pier joints and fans out between the arch stones. Older mortar sits farther back.'},
 {id:'P13',title:'Glance before handoff',detail:'Have the worker glance at the parcel before moving it, then look away when you leave.'}
]
let sheet,tab,shape
const revision='mortar-1'
function box(style,text){return spawn({style,text})}
function frame(style,text,children){return spawn({style,children,press:{}})}
function draw(){
 const [x,y,w,h]=canvas.safeArea
 const i=queue.findIndex(j=>!j.verified),last=queue[i<0?queue.length-1:i-1],next=queue[i]
 const width=Math.min(h<360?560:410,w-(pointer.touch?66:22)),thin=h<450||w<480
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
 if(pointer.touch&&!tab&&!sheet)tab=spawn({style:`position:absolute;left:${x+(w>=610?164:6)}px;top:${y+(w>=610?145:h*.43)}px;padding:10px 8px;background:#341912dc;border:1px solid #cb9b50;color:#ffe2ac;font:bold 13px Georgia;z-index:106;`,text:'Works',press:{}})
 if(k.jobsKey.pressed||tab?.press.pressed||sheet?.press.pressed){if(sheet){destroy(sheet);sheet=null}else draw();if(tab){destroy(tab);tab=null}}
}
