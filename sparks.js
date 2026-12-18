export const schema={vx:'f32',vy:'f32',vz:'f32',life:'f32',spin:'f32'}
export const local=true
export function step(t,dt){const e=t.sparks,r=(t.ends-time.now)/e.life;if(r<=0)return;e.vy-=dt*3.6;t.at.x+=dt*(e.vx+.105*Math.sin(e.spin+time.now*23));t.at.z+=dt*e.vz;t.at.y+=dt*e.vy;t.rotation.z+=dt*e.spin;let v=Math.min(1,r*2.4);t.size=[v,v*(1+Math.abs(e.vy)*.48),v];if(t.at.y<.21||t.at.y>1.09&&t.at.z>16.7)destroy(t)}
