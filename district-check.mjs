import assert from 'node:assert/strict'
import {realm,join,step,inside} from './realm.mjs'
import {tales,caches,held,herbs,commands,objective,heat} from './district.mjs'
import {desk,walkable} from './street.mjs'
function setup(){
 const w=realm();join(w,'A',0);join(w,'B',1)
 const p=w.players.A
 const tick=(action='',id='A',x=0,z=0)=>step(w,{[id]:{action,x,z}},.05)
 const wait=n=>{while(n-->0)tick()}
 const at=(x,z)=>Object.assign(p,{x,z,vx:0,vz:0,walkX:0,walkZ:0})
 const room=n=>at(desk(n).x,desk(n).z+1.4)
 tick();return {w,p,tick,wait,at,room}
}
{
 const {w,p,tick,wait,at,room}=setup()
 for(const [x,z] of [...herbs,...caches])assert(walkable(w,x,z),[x,z].join())
 at(-3,15.4);Object.assign(w.players.B,{x:-3,z:15})
 tick('lift');tick('lift','B')
 assert(held(w,'A'));assert(!held(w,'B'))
 tick('castoff');wait(15)
 const o=w.cargo[0];assert(o.loot)
 at(o.x,o.z);tick('lift')
 assert.equal(p.blade.name,'Dock knife');assert(o.gone)
 at(4,14.2);Object.assign(w.bots[0],{x:4,z:15,wait:5})
 tick('lift');assert(p.inquiry);assert(p.wanted>w.time)
 tick('lift');p.ore=2;room(3);tick('inspect')
 assert(!p.inquiry&&p.ore===0)
}
for(const end of [0,1]){
 const {w,p,tick,room,at}=setup()
 for(let i=0;i<6;i++){
 tick('tale'+i);room(tales[i][1]);tick('inspect')
 assert.equal(p.chapter,1)
 room(tales[i][2])
 if(i===0){tick('inspect');assert.equal(p.chapter,1);tick('weigh3')}
 if(i===1){for(const [x,z] of herbs.slice(0,2)){at(x,z);tick('inspect')};room(4);tick('inspect')}
 if(i===2){
 tick('career1');room(9);tick('practice')
 room(8);for(const g of p.pattern)tick('glyph'+g)
 assert.equal(p.mastery[1],1);room(1);tick('inspect')
 }
 if(i===3){at(19,15);tick('inspect');room(8);tick('inspect')}
 if(i===4){
 w.time+=34;tick('inspect');assert.equal(p.chapter,1)
 assert.equal(objective(w,p).i,7);room(7);tick('inspect');room(2);tick('inspect')
 }
 if(i===5){tick('inspect');assert.equal(p.chapter,1);w.time=132;tick('inspect')}
 assert.equal(p.chapter,2,'stage '+i+' '+p.msg)
 room(tales[i][3]);tick('resolve'+end)
 assert.equal(p.ends[i],end)
 tick('tale'+i);assert.equal(p.tale,undefined)
 }
 for(const [x,z] of caches){at(x,z);tick('inspect')}
 assert.equal(p.found.length,12)
 assert.equal(JSON.parse(JSON.stringify(w)).players.A.ends[4],end)
}
{
 const {w,p,tick,at,room}=setup()
 tick('career3');room(1);p.ore=2;tick('practice')
 for(let j=0;j<100&&p.heatAt;j++)tick(Math.abs(heat({...w,time:w.time+.05},p)-.72)<.13?'practice':'')
 assert.equal(p.mastery[3],1)
 tick('career2');at(-11,12);tick('practice');tick('practice');tick()
 assert.equal(p.mastery[2],1)
}
{
 const {w,p,at,tick,wait}=setup()
 at(-11,12.4);const f=w.foes[0];f.wind=.1;f.radius=3;tick('parry');wait(14);tick('lunge');wait(7)
 assert.equal(p.mastery[0],1)
}
{
 const {w,p,at,tick,wait}=setup()
 const f=w.foes[0];at(-3,17);f.x=-3;f.z=15.5
 tick('clinch');assert.equal(p.grip,0)
 tick('clinch');wait(10)
 assert(f.dead&&w.cargo[0].loot)
}
{
 const {w,p,tick,wait,room}=setup()
 wait(1620)
 for(let j=0;j<870&&!w.brawl?.fight;j++)tick()
 assert(w.brawl.fight)
 p.runes=1;room(2);tick('peace')
 assert(w.brawl.over&&p.runes===0)
 wait(15);assert(w.brawl.pair.every(i=>w.bots[i].inRoom==null))
}
assert(!commands('resolve2')&&!commands('career9'))
console.log('Shared cargo, theft, restitution, 12 outcomes, secrets, four trades, grapple impact and inn mediation passed')
{
 const {w,p,at,tick,room}=setup()
 p.mined=6
 tick('orderJob0')
 assert.equal(p.charter.start.ore,6)
 room(0);tick('turnIn');assert(!p.records)
 for(const [x,z] of herbs.slice(0,3)){at(x,z);tick('inspect')}
 p.mined+=2;room(0);tick('turnIn')
 assert(p.records[0]>0&&w.bestRuns[0].seconds===p.records[0])
 const reward=p.runes;tick('turnIn');assert.equal(reward,p.runes)
 tick('orderJob11');at(-3,15.2);tick('lift')
 at(-9,-2);tick('ship')
 assert.equal(p.shipped,1);assert(!held(w,'A'))
 for(let i=0;i<16;i++)assert(commands('orderJob'+i))
 assert(!commands('orderJob16'))
 console.log('Commission baseline, reward, record and shipment passed')
}
