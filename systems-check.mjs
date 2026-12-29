import assert from 'node:assert/strict'
import {realm,join,step} from './realm.mjs'
import {items,awaken,egoPower,staffed} from './items.mjs'
import {work} from './hearth.mjs'
import {council} from './frontier.mjs'
import {assertMoney} from './vault.mjs'
import {damage} from './stats.mjs'
const w=realm()
join(w,'Sun',1);join(w,'Moon',2)
step(w,{},.05)
const {Sun:a,Moon:b}=w.players
Object.assign(a,{maker:'Smith',ore:12,runes:10,coins:7,x:9,z:-2,blade:{maker:'Smith',tier:5,serial:3,dur:70,max:100}})
w.cash.Elders-=7
for(const cmd of ['armor','tool','accessory','enchant1','inscribe:Oath:Stand fast'])items(w,a,cmd)
assert.equal(a.blade.rune,'Leech');assert.equal(a.blade.name,'Oath')
assert.ok(a.armor.dur&&a.tool.dur&&a.accessory.dur)
awaken(a,a.blade);a.deeds=-100;assert.equal(egoPower(a),-1)
a.x=-6;a.z=8;items(w,a,'charter');items(w,a,'clerk')
work(w,a,'Sun','list');assert.equal(w.market.length,1)
delete w.players.Sun;w.profiles=[['offline',a]]
assert.ok(staffed(w,w.stores[0]));w.stage=2;w.orderAt=0
step(w,{},.05);assertMoney(w);assert.equal(w.market[0].till,7)
w.players.Sun=a;w.profiles=[];work(w,a,'Sun','collect');assertMoney(w)
assert.equal(a.taxCarry,1050)
a.enlisted=true;a.deeds=6000
Object.assign(b,{maker:'Luna',deeds:-5500,level:22,blade:{serial:44},enlisted:true,talents:{hunter:true}})
w.nextWar=w.time;council(w,.05);assert.equal(a.zone,'arena')
a.x=196;a.z=0;delete w.players.Moon
for(let i=0;i<91;i++){w.time++;council(w,1)}
assert.equal(w.era,'Golden');assert.equal(a.zone,'alderfall')
w.players.Moon=b;council(w,.05);assert.equal(b.level,10);assert.equal(b.blade,null)
assert.ok(b.talents.hunter);assert.equal(b.shards,3);council(w,.05);assert.equal(b.shards,3)
assert.equal(w.stores[0].owner,'Smith')
w.ruler=a.maker;w.nextPay=w.time-1;council(w,1);assert.ok(w.strike)
a.x=0;a.z=-13;step(w,{Sun:{action:'wages'}},.05);assert.ok(!w.strike)
assertMoney(w)
damage(w,a,w.foes[6],6);assert.equal(w.foes.filter(f=>f.summon).length,2)
console.log('Equipment, lore, ego conflict, offline sales, wages, siege disconnection, salvage, summons and conservation passed')
import {desk,quote,direct} from './director.mjs'
desk(w,a,'seedPool');assertMoney(w)
const before=w.cash.Reserve*w.poolAsh
desk(w,a,'buyAsh');assertMoney(w);assert.ok(w.cash.Reserve*w.poolAsh>=before)
a.ash=quote(w).sell;desk(w,a,'sellAsh');assertMoney(w)
w.invasion=true;direct(w);assert.equal(w.foes[6].hp,48)
assert.ok(w.epics.length)
console.log('Reserve conservation, market quotes and invasion passed')
