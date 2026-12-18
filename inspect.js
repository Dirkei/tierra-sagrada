const groups={field:[],belt:[],home:[],book:[],sleep:[]}
export function resetTips(group){groups[group].length=0}
export function hint(group,x,y,w,h,title,body,pane=null){groups[group].push({x,y,w,h,title,body,pane})}
let free=false,mode='field',card,head,copy,px=0,py=0,held=0
// Catch the return click above HUD buttons so it never spends a belt item.
let returnArea
export function inspect(t,k,menu,sleep){
 mode=sleep?'sleep':menu?'book':'field'
 if(menu||sleep||pointer.touch)free=false
 else if(free&&(returnArea?.press.pressed||pointer.down)){free=false;t.workLock=true}
 else if(k.inspectKey.pressed){free=!free;t.workLock=true}
 if(free!==!!t.inspecting){
  if(free)returnArea=spawn({style:'position:absolute;inset:0;z-index:99;cursor:default;',press:{}})
  else if(returnArea){destroy(returnArea);returnArea=null}
 }
 if(!menu&&!sleep&&!pointer.touch)for(const e of having('eye')){if(free&&!t.inspecting){t.faceYaw=e.eye.look.turn;t.facePitch=e.eye.look.tilt}if(free||t.inspecting)e.eye.look.locked=!free}
 t.inspecting=free
}
const base='position:absolute;pointer-events:none;z-index:100;'
on('frame',(now,dt)=>{
 const x=pointer.x,y=pointer.y,[sx,sy,w,h]=canvas.safeArea
 if(!pointer.down||Math.hypot(px-x,py-y)>9){held=0;px=x;py=y}else held+=dt
 let hit=null
 if(pointer.touch?held>.42:free||mode!=='field')for(const group of mode==='field'?['field','home','belt']:[mode])for(const r of groups[group]){
 const p=r.pane;if(p&&(p.sc.style==='display:none'||y<p.clipTop||y>p.clipBottom))continue
 const dy=y-r.y+(p?p.sc.scroll.y:0)
 if(x>=r.x&&x<=r.x+r.w&&dy>=0&&dy<=r.h)hit=r
 }
 if(!hit){if(card&&card.style!=='display:none')card.style='display:none';return}
 if(!card){head=spawn({text:'',style:'color:#7c291b;font:bold 17px/20px Georgia;border-bottom:1px solid #b78d59;padding-bottom:4px;'});copy=spawn({text:'',style:'color:#341e14;font:15px/19px Georgia;padding-top:4px;'});card=spawn({style:'display:none',children:[head,copy]})}
 const W=Math.min(286,w-56),X=Math.max(sx+4,Math.min(sx+w-W-47,x+16)),Y=y>sy+h*.52?y-16:y+22
 const css=base+`left:${X}px;top:${Y}px;width:${W}px;${Y<y?'transform:translateY(-100%);':''}background:linear-gradient(105deg,#dcc192,#fff1cf 38%,#ecd4a7);padding:9px 13px;border:4px double #663f23;border-radius:5px;box-shadow:0 4px 13px #160a07af;`
 if(card.style!==css)card.style=css
 if(head.text!==hit.title)head.text=hit.title;if(copy.text!==hit.body)copy.text=hit.body
})
export const effects=[['Open cut','Bandage before infection.'],['Infected cut','Slows tool work and causes fever. Pilgrim wash clears infection.'],['Chills','Movement slows. Stay warm and dry to recover.'],['Fever','Movement slows by 24%. Check for infection before taking Vigil syrup.'],['Burn','Slows tool work. Bell salve treats burns.'],['Wrist strain','Slows movement and work. Rest or take Road cordial.'],['Cold','Cold hands slow your work. Warm up by the hearth.'],['Hypothermia','Severe cold slows work and movement. Get warm and dry.'],['Overheated','Heat slows work and movement. Step away from the fire.'],['Wet wool','Heavy clothing slows work and movement. Warmth speeds drying.'],['Restored','Tools and stamina recovery +10%. Movement +6%.'],['Rested','Tools and stamina recovery +15%. Movement +9%.'],['Well rested','Tools and stamina recovery +20%. Movement +12%.'],['Pilgrim wash','Double stamina recovery.'],['Vigil syrup','Sprinting costs half as much stamina.'],['Bell salve','Move 17% faster hauling freight.'],['Road cordial','Move 20% faster on the road.'],['Home warmth','Faster drying, thawing and recovery from cold.'],['Sprint','Faster travel at the cost of stamina.'],['Snow on wool','Snow weighs you down. Shelter stops more settling.']]
