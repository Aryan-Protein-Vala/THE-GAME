import {realm,join,step} from './realm.mjs'
import {assertMoney} from './vault.mjs'
import assert from 'node:assert/strict'
const w=realm(),inputs={},times=[]
for(let i=0;i<100;i++)join(w,'Bot'+i,i%4)
for(let t=0;t<600;t++){
 for(let i=0;i<100;i++)inputs['Bot'+i]={x:Math.sin(i+t/55),z:Math.cos(i+t/55),action:t%19===0?'strike':t%23===0?'trade':t%59===0?'skill1':''}
 const start=performance.now()
 step(w,inputs,.05);assertMoney(w)
 times.push(performance.now()-start)
}
times.sort((a,b)=>a-b)
console.log('100 simulated actors, 600 ticks, no network. Milliseconds p95',times[570],'worst',times.at(-1))
assert.ok(times[570]<50)
