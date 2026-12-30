import {realm,step,join} from './realm.mjs'
import {assertMoney} from './vault.mjs'
import assert from 'node:assert/strict'
const w=realm();join(w,'Visitor',1)
const fights=new Set(),sleep=new Set()
for(let i=0;i<72000;i++){
 step(w,{},.05)
 if(i%20)continue
 assertMoney(w)
 if(w.brawl?.fight)fights.add(w.brawl.day)
 for(const b of w.bots){
 assert(Number.isFinite(b.x+b.z+b.purse))
 if(b.task==='Asleep')sleep.add(b.name)
 }
}
assert(w.trade>30&&w.stage>=6&&fights.size>0&&sleep.size>=6)
console.log('3600 simulated seconds',w.trade,'shipments',w.stage,'projects and patrols',fights.size,'disputes',sleep.size,'residents slept')
