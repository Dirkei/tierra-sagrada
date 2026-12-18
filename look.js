import './weather.js'
import 'lib/clouds'
export const detailRange=[.25,1]
const grain=new Uint8Array(128*128*4)
for(let i=0,h=12;i<grain.length;i++){h=(Math.imul(h,1664525)+1013904223)|0;grain[i]=h>>>24}
export const textures={vapour:{source:'cdn/value.aa9dfeda3a2ca562a15649f87aaea7ff60bfa5103fed3f13475d99d0a1c3deb6.png'},grain:{source:grain,size:[128,128],format:'rgba8unorm'}}
export const shader=`
fn grained(uv:vec2f)->vec2f{return textureSampleLevel(grain,repeatSampler,uv,0.).rg;}
fn environment(d:vec3f)->vec3f{return mix(vec3f(.085,.061,.051),vec3f(.175,.246,.398),smoothstep(-.84,.5,d.y));}
fn cloudLayer()->vec2f{return vec2f(240.,620.);}
fn clouds(at:vec3f)->vec4f{
 let wind=cloudFlow.deck;let flex=cloudFlow.scud.zw;
 let h=(at.y-240.)/380.;
 let level=overhead(at.xz);
 let p=at.xz-wind.xy+flex*(h-.44)*68.;
 let n=cloudNoise(vec3f(p.x,at.y*1.27,p.y)*.0025);
 let q=at.xz-wind.zw-flex*h*36.;
 let torn=cloudNoise(vec3f(q.x,at.y,q.y)*.01).x;
 let billow=n.x*.83+n.w*.17+.21*(torn-.4);
 let body=smoothstep(.52,.84,billow+.26*level-.39*abs(h-.46));
 let mass=body*smoothstep(.0,.24,h)*(1.-smoothstep(.62,1.,h));
 return vec4f(mix(vec3f(.86,.81,.83),vec3f(.29,.35,.48),level)*(.72+.41*h),mass*.018);
}
fn fleece(uv:vec2f)->vec3f{return textureSampleLevel(vapour,repeatSampler,uv,0.).rgb;}
// Low scraps are sampled in world space on every frame, even when the
// light in the high clouds is being reused or the device skips that pass.
fn lowCloud(color:vec3f,d:vec3f,origin:vec3f)->vec3f{
 if(d.y<=.008||origin.y>=215.){return color;}
 let point=origin.xz+d.xz*((215.-origin.y)/max(.025,d.y));
 let a=cloudFlow.scud;let storm=overhead(point);
 let uv=(point-a.xy)/640.;
 let n=fleece(uv);let f=fleece(uv*3.+a.zw*.104+n.gb*.17);
 let m=n.x*.78+n.z*.22+(f.y-.5)*.37;
 let mask=smoothstep(.485,.72,m+storm*.31)*smoothstep(.015,.19,d.y);
 let litSide=saturate(.5+2.4*(m-fleece(uv+sunDirection().xz*.024).x));
 let copper=pow(saturate(dot(d,sunDirection())),6.);
 let blue=mix(vec3f(.095,.123,.197),vec3f(.38,.37,.445),litSide);
 let rim=vec3f(.95,.49,.23)*copper*(1.15-.83*mask);
 let tint=mix(blue+rim,vec3f(.063,.086,.147)+.12*blue,storm*.93);
 return mix(color,tint,mask*(.82+.12*storm));
}
fn fog(at:vec3f)->vec4f{
 let p=at.xz-squall.wind.zw*.26;
 let altitude=at.y-squall.runoff.z;let bed=(1.-smoothstep(-.4,1.45,altitude+grained(p*.00096).x*.75));
 let fall=skyBand(at.xz).x;
 let streak=fleece(at.xz*.004-cloudFlow.scud.xy/640.+vec2f(at.y*.0007,0.)).y;
 let curtain=fall*select(.0055,.009,squall.cell.x>=149.)*(.61+.77*streak);
 let mist=select(.00076+bed*.006+curtain,.0012,covered(at));
 return vec4f(.41,.51,.67,mist*(1.-smoothstep(6.,54.,altitude))+curtain*.137*smoothstep(16.,63.,altitude)*(1.-smoothstep(156.,224.,at.y)));
}
fn sky(d:vec3f)->vec3f{
 let moon=normalize(vec3f(.239,.53,-1.));let q=d-moon;let r=length(q)*13.5;
 var base=mix(vec3f(.76,.301,.166),vec3f(.14,.169,.282),smoothstep(-.05,.32,d.y));
 base=mix(base,vec3f(.023,.048,.111),smoothstep(.23,.85,d.y));
 // Last light on the opposite ridge, in line with the long shadows.
 let gap=max(dot(d,sunDirection()),0.);
 base+=vec3f(1.21,.52,.205)*(pow(gap,12.)*.64+pow(gap,128.)*1.65);
 base+=vec3f(.97,.184,.052)*exp(-r*.86);
 let p=d.xz/(max(d.y,.0)+.13);
 let dust=grained(p*1.65);base+=smoothstep(.974,1.,dust.x)*dust.y*smoothstep(.19,.8,d.y)*.66;
 if(r<1.04){
  let uv=q.xy*vec2f(.27,.34);let m=grained(uv).r*.45+.3*grained(uv*3.4).g+.25*grained(uv*10.).r;
  let edge=pow(min(1.,r),6.);let fire=vec3f(2.23,.202,.039);
  let disc=fire*(.12+.64*edge+.37*saturate(q.y*10.-q.x*6.))*(.49+m);
  base=mix(base,disc,1.-smoothstep(.988,1.01,r));
 }
 let reveal=1.-smoothstep(.8,2.7,r);let painted=mix(clouded(base,d),base,reveal*.82*(1.-smoothstep(10.,31.,min(squall.cell.x,360.-squall.cell.x))));
 let bolt=normalize(vec3f(squall.cell.z-camera.at.x,45.,squall.cell.w-camera.at.z));
 return lowCloud(painted,d,camera.at)+vec3f(.57,.72,1.)*squall.cell.y*(.45+4.*max(.0,dot(bolt,d)-.6));
}
// Short screen-space rays. Use the actual first surface along the view
// ray through a sample, rejecting the far side of silhouettes and the
// edges of the screen. The light's world shadows still cover offscreen.
fn closeShade(p:vec3f,n:vec3f)->vec2f{
 let delta=p-camera.at;
 let dist=length(delta);
 let nearFade=1.-smoothstep(4.+2.*camera.detail,10.+9.*camera.detail,dist);
 if(nearFade<=0.||dist<.12){return vec2f(1.);}
 let sun=sunDirection();
 let start=p+n*(.011+.0014*dist);
 var blocked=0.;
 let quality=clamp(camera.detail,.25,1.);
 let steps=i32(2.+5.*quality);
 let hut=abs(p.xz-vec2f(-5.5,15.5));
 // Fade the contact ray as the last opening shuts. A binary cutoff
 // switched every sun-facing surface in the room on the same frame.
 let enclosed=hut.x<2.68&&hut.y<2.22&&p.y<3.5-.496*hut.y;
 let gapLight=max(squall.clock.z,max(squall.openings.x,squall.openings.y));
 let sunAccess=select(1.,smoothstep(0.,.18,gapLight),enclosed);
 if(sunAccess>0.&&dot(n,sun)>.035){
  for(var i=1;i<=steps;i++){
   let u=f32(i)/f32(steps);
   let samplePoint=start+sun*(.025+.61*u*u);
   let uv=project(samplePoint,camera).xy;
   if(any(uv<=vec2f(.001))||any(uv>=vec2f(.999))){break;}
   let gap=distance(camera.at,samplePoint)-depth(uv);
   let hit=smoothstep(.006+.0008*dist,.028+.001*dist,gap)*(1.-smoothstep(.055,.13+u*.08,gap));
   let edge=min(uv,1.-uv);blocked=max(blocked,hit*smoothstep(0.,.021,min(edge.x,edge.y))*(1.-u*u*.68));
  }
 }
 // Trace a small fan on the tangent horizon to measure lost skylight in
 // corners. Fixed directions instead of a noisy random pattern per frame.
 let perp=max(.01,dot(delta,camera.forward));
 let clip=project(p,camera).xy;
 let pixelSpan=2.*tan(.5*camera.fov)*max(perp,.1);
 let scale=vec2f(camera.resolution.y/camera.resolution.x,1.)/pixelSpan;
 let slope=delta/max(.01,perp);
 // Keep the same four directions through resolution changes. Blend in
 // the outer ring instead of replacing the whole pattern in one frame.
 let count=4;
 let fine=smoothstep(.69,.91,quality)*(1.-smoothstep(6.2,8.5,dist));
 let rings=select(1,2,fine>0.);
 var dir=vec2f(.944,.330);
 let rot=vec2f(0.,1.);
 var shade=0.;
 for(var j=0;j<count;j++){
  var horizon=0.;
  for(var i=0;i<rings;i++){
   let radius=max(1.45*pixelSpan/camera.resolution.y,select(mix(.132,.058,fine),.284,i==1)*min(1.,dist*.86));
   let uv=clip+dir*radius*scale;
   if(any(uv<=vec2f(0.))||any(uv>=vec2f(1.))){break;}
   let ray=normalize(slope+(camera.right*dir.x-camera.up*dir.y)*(radius/perp));
   let z=depth(uv);
   if(abs(z-dist)>.63){continue;}
   let side=ray*z-delta;
   let d2=dot(side,side);
   let occ=saturate(dot(n,side)*inverseSqrt(d2+.00006)-.14);
   let edge=min(uv,1.-uv);let fade=smoothstep(.0,.024,min(edge.x,edge.y));
   let weight=select(1.,fine,i==1);
   horizon=max(horizon,weight*fade*occ*(1.-smoothstep(.014,.38,d2)));
  }
  shade+=horizon;
  dir=dir*rot.x+vec2f(-dir.y,dir.x)*rot.y;
 }
 return vec2f(1.-.69*nearFade*sunAccess*blocked,1.-nearFade*min(.73,1.95*shade/f32(count)));
}
struct Lit { color:vec3f,at:vec3f,normal:vec3f,roughness:f32,metalness:f32,emissive:vec3f }
fn lit(s:Lit)->vec4f{
 let p=s.at;let n=s.normal;let ground=groundFall(p.xz);
 let open=select(1.,0.,covered(p));
 var wet=open*ground.x;
 if(squall.runoff.x<.5){wet*=.32+.68*smoothstep(0.,4.,length(p.xz-vec2f(7.9,-4.)));}
 var depthSnow=open*ground.y;
 // The roof keeps its full dry footprint. Just outside, broken drips
 // and wind scour a shallow fringe instead of a ruler-straight seam.
 if(open>0. && p.y<.24 && abs(p.x)<2.5 && abs(p.z-9.)<1.8 && (wet+depthSnow)>.001){
  let reach=max(abs(p.x)-1.84,abs(p.z-9.)-1.13);
  let edge=grained(p.xz*.052);
  let falloff=smoothstep(-.035,.09+.27*edge.x+.09*edge.y,reach);
  depthSnow*=falloff;wet*=.35+.65*falloff;
 }
 // Settled precipitate stays behind even after the leaves shut.
 if(p.y<.14&&p.z>13.05&&p.z<15.72&&abs(p.x+5.5)<2.59){
  let dz=max(p.z-13.38,0.);
  let dx=abs(vec3f(p.x-dz*squall.damp.w)+vec3f(5.5,7.45,3.55));
  let a=dx/(vec3f(.94,.398,.398)+.15*dz);
  let patch=1.-smoothstep(vec3f(.68),vec3f(1.11),a);
  let puddle=patch*squall.damp.xyz;let ice=patch*squall.powder.xyz;
  wet=max(puddle.x,max(puddle.y,puddle.z))*(1.-smoothstep(.0,1.55,dz));
  depthSnow=max(ice.x,max(ice.y,ice.z))*(1.-smoothstep(.0,2.24,dz));
 }
 var rough=.5;
 if(wet>.001||depthSnow>.001){let noise=grained(p.xz*.015+p.y*.005);rough=noise.x*.42+.58*grained(p.xz*.19).y;}
 let slush=wet*smoothstep(.27,.86,wet*.42+rough*.66)*saturate(n.y*.51+.46);
 // Fine powder clings to ledges first; liquid water darkens the thinning rim.
 let tag=s.metalness*255.;let foliage=(tag>=7.75&&tag<=14.25&&abs(tag-round(tag))<.08)||abs(tag-29.)<.1;
 let coat=tag>=18.75&&tag<=26.25;let cloth=abs(tag-28.)<.12;
 let thaw=saturate(wet*1.22);let drift=dot(n.xz,squall.wind.xy)*.014;
 let up=smoothstep(.24,.94,n.y-drift);let mass=depthSnow*(1.-.36*thaw);
 var frost=0.;
 if(mass>.001&&up>.001){
  let hollow=grained(p.xz*.00093+p.y*.00027).x;
  let patch=grained(p.xz*.0057+p.y*.0026).y;
  let shelter=.37*hollow+.28*patch+.35*rough;
  let threshold=.025+.94*shelter*shelter;
  let fill=smoothstep(threshold,threshold+.31,mass*up);
  frost=(.19*mass+.81*fill)*up*(1.-.29*rough);
 }
 if(foliage){let load=saturate((tag-8.)/6.);let shed=saturate(.041*length(squall.wind.xy)+.44*thaw);
 frost*=mix(.09,.62,load)*(1.-shed)*smoothstep(.22,.68,grained(p.xz*.083+p.y*.016).x);}
 let rind=abs(tag-30.)<.1;let rut=abs(tag-31.)<.1;
 if(rind&&mass>.005){
  // Broken vertical pockets on bark. Use two axes so diagonal trunks
  // don't smear into bands. Catch on the windward lip of a fissure.
  let pocket=grained(p.xz*.091+vec2f(.014,-.009)*p.y);
  let face=dot(-squall.wind.xy,n.xz)*.022;
  let lip=smoothstep(-.32,.46,n.y+face+.29*(rough-.5));
  let trap=smoothstep(.35,.73,.52*pocket.x+.27*pocket.y+.21*rough);
  frost=max(frost,.78*mass*lip*trap);
 }
 if(rut){frost*=.12+.24*rough;}
 if(coat||cloth){frost=up*mass*select(.27,.06+.041*(tag-19.),coat);}
 frost*=.84*(1.-.47*thaw)*(1.-saturate(length(s.emissive)));
 let powder=mix(vec3f(.265,.302,.352),vec3f(.49,.54,.59),rough)*(1.-.24*thaw);
 let field=smoothstep(45.,83.,length(p.xz))*smoothstep(.59,.94,n.y);let tone=grained(p.xz*.00019).x*.62+grained(p.xz*.00065).y*.38;let mottled=mix(vec3f(.44,.63,.51),vec3f(1.28,1.11,.81),smoothstep(.19,.8,tone));var dye=mix(s.color*mix(vec3f(1.),mottled,field)*(1.-slush*.35),powder,frost);
 let metal=select(s.metalness,0.,foliage||cloth||coat||rind||rut)*(1.-frost);var polish=mix(mix(s.roughness,max(.56,s.roughness*.88),slush),.93,frost);
 if(rut){
  let grit=grained(p.xz*.29);let treadWet=1.-smoothstep(.05,.35,depthSnow);
  dye=mix(dye,vec3f(.124,.074,.041),(.09+.25*grit.g)*treadWet)*(.61+.74*grit.r);
  // Raised edges catch loose powder; compression exposes a darker core.
  let edge=smoothstep(.69,.96,s.roughness);
  dye=mix(dye*(.64+.31*edge),powder,(1.-treadWet)*edge*(.29+.31*grit.y));
  polish=mix(.9,.52,wet*(.43+.57*grit.y)*treadWet*(1.-.56*edge));
 }
 
 let flash=squall.cell.y*vec3f(1.23,1.62,2.2)*(.79+.39*n.y);
 let storm=overhead(p.xz)*select(.42,.34,squall.cell.x>=149.);
 let contact=closeShade(p,n);
 let direct=sunlight(p,n)*(1.-storm)*contact.x*mix(vec3f(.92,.955,1.),vec3f(.62,.71,.86),saturate(storm*2.3+frost*.63));
 let lamps=lamplight(p,n);
 let indirect=ambient(p,n)*(1.-storm*.23);
 var light=1.32*direct+1.23*lamps+.85*indirect*contact.y+flash*(.45+.55*contact.y);
 var sheen=1.;
 // Under the roof, separate cool light admitted at each opening from light
 // reflected off the hearthstones and plaster. Keep the firebox itself shaded.
 let q=p-vec3f(-5.5,0.,15.5);
 if(abs(q.x)<3. && abs(q.z)<2.57 && p.y<3.84-.496*abs(q.z)){
  let room=(1.-smoothstep(2.63,2.91,abs(q.x)))*(1.-smoothstep(2.23,2.47,abs(q.z)));
  // Both casements illuminate the whole room, with distance falloff.
  let win=vec2f((p.y-1.55)*.78,(q.z+2.25)*.84);
  let across=q.x+vec2f(1.95,-1.95);
  let windows=(vec2f(.007)+.436*squall.openings.xy)/(1.+dot(win,win)+across*across);
  let threshold=vec3f(q.x*.85,(p.y-1.)*.55,q.z+2.3);
  let opening=windows.x+windows.y+squall.clock.z*.77/(1.+dot(threshold,threshold));
  let spread=squall.clock.z*(.4+.6*squall.clock.z);
  let floorPool=spread*(1.-smoothstep(.24,.94,abs(q.x+.54*(1.-spread))/(.7+.29*max(0.,threshold.z))))*max(0.,n.y)/(1.+.27*dot(threshold,threshold));
  let returnGlow=spread*(1.-smoothstep(.24,2.93,p.y))*(1.-abs(n.y))/(1.+.18*dot(threshold,threshold));
  let skylight=.37*floorPool+.19*returnGlow+opening*(.57-.33*n.z);
  let fromFire=p-vec3f(-4.,.66,16.62);
  let d2=dot(fromFire,fromFire);
  let stone=squall.clock.y/(1.+.33*d2);
  let wash=stone*(.78-.31*dot(n,fromFire)*inverseSqrt(.1+d2));
  let inside=vec3f(.004,.005,.009)+.042*indirect+.052*direct+lamps*.91/(1.+.182*lamps.r)
    +vec3f(.27,.41,.68)*skylight*(1.-.48*storm)+flash*(.017+.29*skylight)
    +vec3f(.106,.034,.009)*wash*(1.-.52*smoothstep(.65,3.15,p.y));
  light=mix(light,inside,room);sheen=1.-.84*room;
 }
 // Do not apply the full skylight occlusion twice to lit edges.
 light*=mix(.77,1.,contact.y);
 if(foliage){
  let facing=dot(n,sunDirection());let rim=pow(saturate(dot(normalize(p-camera.at),sunDirection())),4.);
  let transmission=saturate(-facing)*(.084+.29*rim)*(1.-storm)*(1.-frost);
  light+=vec3f(1.,.89,.52)*transmission*mix(.3,1.,contact.y);
 }
 
 sheen*=mix(.19,1.,contact.y)*(1.-.61*slush);
 var c=dye*(1.-metal)*light+s.emissive;
 if(polish<.999||metal>0.){c+=sheen*specular(p,n,polish,mix(vec3f(.04),dye,metal));}
 // Water on the unglazed cottage pavers. The damp fringe soaks in
 // first; the broken reflective film needs a deeper deposit.
 if(wet>.0001 && p.y>.0 && p.y<.076 && p.z>13.19 && p.z<15.72 && abs(q.x)<2.59 && n.y>.55){
  let clay=grained(p.xz*.042);
  let bead=grained(p.xz*.29);
  let edgeWet=.45*clay.x+.32*rough+.23*bead.y;
  let soaked=smoothstep(.0,.26,wet*(1.48-edgeWet))*(1.-frost);
  let film=smoothstep(.04,.44,wet-.56*edgeWet)*soaked;
  c*=mix(vec3f(1.),vec3f(.42,.35,.31),soaked);
  let view=normalize(camera.at-p);
  let glint=reflect(-view,normalize(vec3f(.12*(clay.x-.5),1.,.12*(bead.x-.5))));
  let hit=p+glint*clamp((p.z-13.23)/max(.01,-glint.z),0.,7.);
  let doorLight=squall.clock.z*(1.-smoothstep(.6,1.,abs(hit.x+5.5)))*(1.-smoothstep(1.86,2.25,hit.y));
  let paneLight=dot(squall.openings.xy,1.-smoothstep(vec2f(.23),vec2f(.48),abs(hit.xx+vec2f(7.45,3.55))))*(1.-smoothstep(.27,.52,abs(hit.y-1.58)));
  let outsideLight=(doorLight+paneLight)*smoothstep(.08,.4,-glint.z);
  let sparkle=pow(saturate(dot(glint,normalize(vec3f(-6.05,1.53,17.08)-p))),32.);
  // Broken amber reflection in rainwater opposite the fire.
  let toward=vec3f(-4.,.59,16.92)-p;
  let flicker=pow(saturate(dot(normalize(toward),glint)),35.);
  c+=film*vec3f(.59,.147,.019)*squall.clock.y*flicker*(.13+.87*bead.x)/(1.+.32*dot(toward,toward));
  c+=film*(vec3f(.54,.73,1.)*(.002+.009*bead.x+.047*outsideLight*(.16+.58*clay.y+.46*bead.x)*(.42+.58*pow(1.-saturate(view.y),2.)))*(1.+squall.cell.y)+vec3f(.22,.12,.047)*sparkle);
 }
 return vec4f(fogged(c,p),1.);
}
fn pbr(color:vec3f,at:vec3f,normal:vec3f,roughness:f32,metalness:f32,emissive:vec3f)->vec3f{return lit(Lit(color,at,normal,roughness,metalness,emissive)).rgb;}
fn exposure(luminance:f32)->f32{return mix(1.31,1.04,smoothstep(.016,.41,luminance));}
fn eyeSeconds(brighter:bool)->f32{return select(1.75,.58,brighter);}
fn post(c:vec3f,uv:vec2f)->vec3f{
 let l=dot(c,vec3f(.2126,.7152,.0722));let edge=uv-.5;
 let balance=mix(vec3f(.977,.989,1.034),vec3f(1.026,1.008,.981),smoothstep(.06,.53,l));
 let reverie=eye_dreamLight(camera.thing);
 if(reverie>0.){
  let radius=length(edge);let tide=.5+.5*sin(13.*radius-1.7*camera.time+uv.y*4.);
  let tintDream=mix(vec3f(.55,.44,1.35),vec3f(1.54,1.08,.58),tide);
  let gilded=c*(1.35+.65*tintDream)+sqrt(max(c,vec3f(0.)))*tintDream*.32+vec3f(.042,.012,.058);
  return mix(c,gilded*(1.-.59*smoothstep(.23,.73,radius)),reverie);
 }
 return max(vec3f(0.),mix(vec3f(l),c,1.032)*balance*(1.-.065*smoothstep(.12,.52,dot(edge,edge))));
}
fn bloom(color:vec3f)->vec3f{return max(color-.83,vec3f(0.))*.17;}
fn tonemap(color:vec3f)->vec3f{let v=max(color,vec3f(0.));return (v*(1.79*v+.202))/(v*(1.73*v+.91)+.315);}
`
