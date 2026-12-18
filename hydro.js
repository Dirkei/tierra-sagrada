import {inflow,frontTime} from './cells.js'
import {column} from './land/ground.js'
import {bank} from './waters.js'
export {channel as waterKind} from './waters.js'
// Catchment-wide runoff lags the storm. A single level across adjoining tiles;
// fords stay ankle deep even at the crest. The last frost drains into spring.
function rise(t,a,b){let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
export function level(){
 const t=frontTime(time.now)%360,c=inflow(frontTime(time.now)),a=t-c.r,b=t-c.s
 return 10+.04*c.rain*(rise(a,40,111)-rise(a,111,189))-.034*c.snow*(rise(b,181,243)-rise(b,243,297))+.024*c.snow*(rise(b,264,300)-rise(t,300+c.s,360))
}
export function depthAt(x,z){return bank(x,z)>.22?0:Math.max(0,level()-column(x,z))}
