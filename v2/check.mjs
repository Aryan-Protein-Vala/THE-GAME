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
 w.stock.fill(0);use(mines[8]);use(mines[9]);use(sites[0].slice(1));assert.equal(p.coins,6)
 tick(103);use([9,-2]);assert.equal(p.smith,i+1)
 if(i===0){use([-24,16]);assert.equal(p.craft,2)}
 use([0,-13]);tick(500)
 }
 assert.equal(w.stage,3)
 p.x=-11;p.z=10
 for(let i=0;i<3;i++)tick(18,{action:'strike'})
 assert.ok(p.kills>0);use([-24,16]);assert.equal(p.secret,1)
 p.x=0;p.z=-28
 for(let i=0;i<7;i++)tick(18,{action:'strike'})
 assert.ok(w.foes[6].dead>0);use([0,-31]);assert.equal(p.secret,2)
 leave(w,'B');tick(500);console.log('Kin',k,'completed beacon, wellsteel and north bell')
}
