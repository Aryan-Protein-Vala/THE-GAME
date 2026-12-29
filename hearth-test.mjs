import assert from 'node:assert/strict'
import {realm,join,step} from './realm.mjs'
import {anvil,exchange,target,gauge} from './hearth.mjs'
import {assertMoney} from './vault.mjs'
import {changes,apply} from './wire.mjs'
let w=realm();join(w,'A',3);join(w,'B',1)
const a=w.players.A,b=w.players.B
Object.assign(a,anvil,{ore:6,runes:3,cores:1,maker:'One'})
Object.assign(b,exchange,{maker:'Two',coins:7});w.cash.Elders-=7
let base,full=0,delta=0
function tick(A='',B=''){
 step(w,{A:{action:A},B:{action:B}},.05);assertMoney(w)
 const s=JSON.stringify(w),t=JSON.parse(s)
 if(base){let patch=changes(base,t);full+=s.length;delta+=JSON.stringify(patch).length;apply(base,patch);assert.deepEqual(base,t)}
 base=t
}
tick('temper')
for(let i=0;i<4;i++){
 for(let n=0;n<90&&Math.abs(gauge(w.time+.05,a.forge)-target[i])>.045;n++)tick()
 tick('temper')
}
assert.equal(a.blade.tier,5);assert.equal(a.cores,0)
a.blade.dur=20;tick('repair');assert.equal(a.blade.dur,95)
Object.assign(a,exchange);tick('list')
const lot=w.market[0].lot
tick('', 'order'+lot);tick('', 'order'+lot)
assert.equal(b.coins,0);assert.equal(b.blade.serial,1);assert.equal(b.blade.maker,'One')
tick('collect');tick('collect');assert.equal(a.coins,7)
tick('duel');assert.ok(!a.duel)
tick('','duel');assert.equal(b.duel,'A')
Object.assign(a,{x:0,z:1});Object.assign(b,{x:0,z:2})
for(let i=0;i<42;i++)tick()
for(let i=0;i<5&&a.duel;i++){tick('strike');for(let j=0;j<16;j++)tick()}
assert.ok(!a.duel&&!b.duel);assert.equal(b.hp,6)
assert.ok(delta<full*.6)
console.log('Mythic forge, repair, resale protection, duel consent and patch replay passed. Patch JSON bytes vs full frames:',delta,full)
