import {realm,join,leave,step,sites,mines} from './realm.mjs'
import assert from 'node:assert/strict'
for(let k=0;k<4;k++){
 const w=realm();join(w,'A',k);join(w,'B',1)
 let p=w.players.A
 function tick(n,u={}){
 for(let i=0;i<n;i++){
 step(w,{A:u},.05)
 let list=[...Object.values(w.cash),...w.bots.map(b=>b.purse),...Object.values(w.players).map(p=>p.coins)]
 assert.equal(list.reduce((a,b)=>a+b),90);assert.ok(Math.min(...list)>=0)
 }}
 function use([x,z]){Object.assign(p,{x,z});tick(20,{action:'use'})}
 for(let i=0;i<3;i++){
 for(let tries=0;tries<10&&p.ore<2;tries++){
 let index=(8+tries)%mines.length;w.stock[index]=0;use(mines[index])
 }
 for(let attempt=0;attempt<3&&!p.coins;attempt++){
 let patience=1100
 while(w.phase&&--patience)tick(1)
 use(sites[0].slice(1))}
 assert.equal(p.coins,6)
 tick(103);use([9,-2]);assert.equal(p.smith,i+1)
 if(i===0){use([-24,16]);assert.equal(p.craft,2)}
 use([0,-13]);tick(500)
 }
 assert.equal(p.works,3);assert.ok(w.stage>=3)
 // Rival hunters may land the finishing blow first. Hunt another live wisp.
 for(let hunt=0;hunt<5&&!p.kills;hunt++){
 let prey=w.foes.find(f=>!f.dead&&f.max===3)
 if(!prey){tick(510);continue}
 p.x=prey.x;p.z=prey.z+1
 for(let i=0;i<3;i++)tick(18,{action:'strike'})
 }
 assert.ok(p.kills>0);use([-24,16]);assert.equal(p.secret,1)
 p.x=0;p.z=-27
 for(let i=0;i<7;i++)tick(18,{action:'strike'})
 assert.ok(w.foes[6].dead>0);use([0,-31]);assert.equal(p.secret,2)
 leave(w,'B');tick(500);console.log('Kin',k,'completed beacon, wellsteel and north bell')
}

const w=realm();join(w,'Wolf',2)
const p=w.players.Wolf,f=w.foes[0]
p.x=f.x;p.z=f.z+1
step(w,{},.05);assert.ok(f.wind>0)
for(let i=0;i<14;i++)step(w,{Wolf:{action:i===9?'parry':''}},.05)
assert.equal(p.hp,6);assert.ok(p.riposte>w.time)
for(let i=0;i<15;i++)step(w,{Wolf:{action:'strike'}},.05)
assert.ok(f.dead>0)
console.log('Guard and riposte succeeded')
