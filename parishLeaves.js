import {name, jobs, stones, plot, pounds} from './register.js'
import {notes} from './historyNotes.js'
import {pages} from './simples.js'

const leaf=(title,sub,art,rows)=>({title,sub,art,rows})
const link=(c,l,id,n=0,r='›',side=0)=>({l,r,tap:()=>c.go(id,n,side)})
const rites=['Keep a light at her head.','Clear the east gutter, then lay the cord.','First visit Inés Martín’s grave with her daughter’s linen. Take the earlier bones from Sancha’s plot to the stone chest.','Bring aromatics and help secure the winding sheet.']
const tools={Dig:'Spade',Fill:'Spade',Loosen:'Mattock',Mark:'Cord',Rig:'Slings',Lower:'Ropes',Check:'Slings',Scoop:'Basket',Light:'Taper',Drape:'Linen',Hone:'Stone'}
function chapel(c){
 const {k,cases,primary}=c, day=k.day, done=day>=cases.length, i=c.id==='parishWill'?c.n:Math.min(day,3)
 const [who,x,z,kg,wish]=cases[i],selected=k.assigned===2||k.stage
 const state=j=>j<day?'At rest':j>day?'Later':k.stage?'Begun':selected?'Chosen':'Next'
 const list=cases.map(([l],j)=>({...link(c,l,'parishWill',j,state(j),1),blue:i===j,key:j+1}))
 const rows=[{steps:day,total:4},wish,{l:'Camposanto · '+(z<0?'N':'S')+(x<16?'W':'E'),r:kg+' kg'},rites[i]]
 if(i>day)rows.push('First keep the will of '+cases[day][0]+'.')
 else if(i===day||done){
  if(k.phaseRoad)rows.push(link(c,'Finish the signed writ','roads'))
  else if(selected&&(!done||i===k.visits%4)){
   rows.push({l:'Next · '+primary.label,r:tools[primary.label]||''},primary.title,primary.tip)
   rows.push({l:'Follow the task',r:'›',tap:()=>c.close()})
  }else if(done&&selected){
   rows.push('Next family visit · '+cases[k.visits%4][0])
  }else{
   rows.push(done?'Return for family requests after snow or thaw.':'Hold Read at the chapel table. Finish through the taper before signing a writ.')
   if(k.met||k.approach)rows.push('Choosing the chapel clears your unsigned approach.')
   rows.push({l:done?'Seek family requests':'Choose chapel will',r:'›',key:5,tap:()=>{
    if(k.phaseRoad)return c.msg('Finish the signed writ first.')
    if(k.stage||day!==k.day)return c.msg('Check the current will.')
    k.assigned=2;k.met=false;k.legBest=0;k.approach=0;c.close()
   }})
  }
 }
 rows.push(link(c,'Behind the wills','historyNote',9))
 return [leaf('Parish',day+' of 4 candles lit','church',[...list,link(c,'Road register','graves',0,String(k.burials)),link(c,'Accounts','accounts'),link(c,'Notes & controls','history')]),leaf(who,'Fiction · Will '+(i+1)+' · '+state(i),'writ',rows)]
}

// Only completed, legible road records can be visited. Never touch the job marker.
const count=k=>Math.min(65536,k.burials)
function role(k,i){
 if(!Number.isInteger(i)||i<0||i>=count(k))return -1
 const v=k.records[i]-1
 return v>=0&&v<jobs.length&&v<stones.length?v:-1
}
export function graveGuide(t,k){
 const i=t.visitingPlot
 return role(k,i)<0?null:{at:plot(i,k),label:'Grave '+(i+1)}
}
const field=i=>1+Math.floor(i/152)
// Twelve given names and eleven surnames repeat in register order.
// A full name recurs at stride 132, even after the clerk adds its number.
const cycle=12*11
function graves(c){
 const {id,n,k,t}=c,total=count(k),pin=graveGuide(t,k)
 const index=link(c,'Road register','graves')
 const entry=i=>role(k,i)<0?{l:'Illegible',r:'#'+(i+1)}:link(c,name(i%cycle),'gravesEntry',i,'#'+(i+1))
 if(id==='gravesEntry'&&role(k,n)>=0){
  const v=role(k,n),[x,z]=plot(n,k),here=t.visitingPlot===n
  const distance=Math.ceil(Math.hypot(x-t.at.x,z-t.at.z))
  const rows=[{l:'Field '+field(n),r:'Plot '+(n+1)},{l:jobs[v],r:pounds(n)+' lb'},{l:'Memorial',r:stones[v]},link(c,'Same name','gravesMatches',n%cycle),index]
  const way=[{l:'Direct distance',r:distance+' m'},n<4?'Through the east arch beside the church.': 'From the yard, pass the south gate and the stone gap. Turn east. Count rows from the north edge.',{l:'Column '+(1+(n<4?n%2:Math.floor(n/8))),r:'Row '+(1+(n<4?Math.floor(n/2):n%8))},'A grave mark leaves your work unchanged.',{l:here?'Clear grave mark':'Guide me here',r:'›',tap:()=>{
   if(role(k,n)<0)return c.msg('No legible entry.')
   if(!here)t.herbPin=null;t.visitingPlot=here?undefined:n;c.close()
  }}]
  if(here)way.push({l:'Follow mark',r:'›',tap:()=>c.close()})
  return [leaf(name(n%cycle),'Burial '+(n+1),'church',rows),leaf('Directions',n<4?'Camposanto':'South fields','writ',way)]
 }
 if(id==='gravesGiven'||id==='gravesFamily'){
  const given=id==='gravesGiven',rows=[]
  for(let j=0;j<(given?12:11);j++){
   const i=given?j:n+12*j
   if(i>=total)continue
   const l=given?name(i).split(' ')[0]:name(i)
   rows.push(link(c,l,given?'gravesFamily':'gravesMatches',i))
  }
  const heading=given?'First name':'Full name'
  return [leaf(heading,'Choose a name','writ',rows.slice(0,6)),leaf(heading,'Road burials','church',[...rows.slice(6),index])]
 }
 if(id==='gravesNumber'){
  const keys=[]
  for(let j=0;j<10;j++){
   const value=n*10+j
   keys.push(value>0&&value<=total?link(c,String(j),'gravesNumber',value):{l:String(j),r:'—'})
  }
  const chosen=n?entry(n-1):{l:'Choose digits below'}
  return [leaf('By number','Plot '+(n||'…'),'writ',[chosen,...keys.slice(0,5),index]),leaf('Digits','Plot '+(n||'…')+' of '+total,'church',[chosen,...keys.slice(5),link(c,'Erase digit','gravesNumber',Math.floor(n/10))])]
 }
 const matches=id==='gravesMatches',stride=matches?cycle:1,first=matches?n%cycle:0
 const size=Math.max(0,Math.ceil((total-first)/stride)),offset=matches?Math.floor(n/cycle):n
 const search=[link(c,'Chapel wills','parish'),link(c,'Accounts','accounts')]
 if(total)search.unshift(link(c,'By name','gravesGiven'),link(c,'By number','gravesNumber'))
 else search.push('Mark a road burial to add its name and memorial. Chapel wills are kept apart.')
 if(pin)search.push(link(c,'Marked grave','gravesEntry',t.visitingPlot,'#'+(t.visitingPlot+1)))
 const rows=[]
 for(let j=offset;j<Math.min(size,offset+5);j++)rows.push(entry(first+(size-1-j)*stride))
 if(offset+5<size)rows.push(link(c,'Older',id,n+5*stride,'›',1))
 if(offset>=5)rows.push(link(c,'Newer',id,n-5*stride,'›',1))
 if(!rows.length)rows.push('No entries yet.')
 return [leaf('Register',total+' road burials','church',search),leaf(matches?name(first):'Last rites',size?(offset+1)+'–'+Math.min(size,offset+5)+' of '+size:'Road burials','writ',rows)]
}

function history(c){
 const {id,n}=c,back=link(c,'Notes & controls','history')
 if(id==='historyNote'){
  const [title,a,b]=notes[n]
  return [leaf(title,'San Bartolomé','church',[a,back]),leaf('In the margin','Castile · 1475','writ',[b,link(c,notes[(n+1)%notes.length][0],'historyNote',(n+1)%notes.length)])]
 }
 if(id==='historyField')return [leaf('Field notes','Herbs & fire','flower',[pages[0][1],pages[0][2],link(c,'Recipes','botica'),back]),leaf('In the yard','Tools & care','keeper',['Work under the tiled roof to clean and hone worn blades. Finish both steps.','Release Lower to slow the chapel bier. Resume gently. At a field burial, if asked to brake, release Inter midway and hold again. Opening the book cannot brake for you.',link(c,'Chapel wills','parish'),link(c,'Condition','keeper')])]
 const list=notes.map(([title],i)=>link(c,title,'historyNote',i))
 return [leaf('Controls','Time runs as you read','keeper',pointer.touch?['Move with the stick. Drag to look. Hold the named action to work. Release to brake when asked.', 'Tap Sprint again to walk. Open Pouch for packed remedies or a bandage. Tap Resume to clear a personal guide.', 'Roads opens the road list. Swipe up for more. Back returns to your list. Close leaves the book.',link(c,'Field notes','historyField'),...list.slice(5,7)]:['Walk with WASD or the stick. Drag to look. Hold the named action near the work.',{l:'Work',r:'E · left click'},{l:'Care',r:'R · right click'},{l:'Book · Roads',r:'B · M'},{l:'Keeper · Satchel',r:'K · I'},{l:'Sprint · Belt hints',r:'T · P'},{l:'Turn',r:'Page up / down'},{l:'Back · Close',r:'[ · Backspace'},'Book: arrows select, Enter opens. J Parish · H Botica · ] other page · A reading options · F type · = size. 7 Workshop · 8 Gear.', 'Field: L clears a guide. 1 Bandage · 2 Wash · 3 Syrup · 4 Salve · 5 Cordial. On a remedy page press U for the named action. On a pad use the bumpers to turn, up and down to choose, A to open and B to go back.',link(c,'Field notes','historyField'),...list.slice(5,7)]),leaf('Parish notes','History & evidence','church',[...list.slice(0,5),...list.slice(7)])]
}
export function parishBook(c){
 if(c.id.startsWith('graves'))return graves(c)
 if(c.id.startsWith('history'))return history(c)
 return chapel(c)
}
