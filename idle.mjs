import {realm,step,join} from './realm.mjs'
import assert from 'node:assert/strict'
let w=realm();join(w,'Idle',0)
for(let t=0;t<12000;t++){
 step(w,{},.05)
 let balances=[...Object.values(w.cash),...w.bots.map(b=>b.purse)]
 assert.equal(balances.reduce((x,y)=>x+y),90);assert.ok(Math.min(...balances)>=0)
 if(t%2000===1999)console.log('Seconds',w.time.toFixed(0),'works',w.stage,'shipments',w.trade,'treasury',w.cash.Elders)
}
console.table(w.bots.map(({name,purse,deals,load,works,task,kills})=>({name,purse,deals,load,works,task,kills})))
assert.ok(w.stage>=6&&w.trade>6&&w.players.Idle.works===0)
