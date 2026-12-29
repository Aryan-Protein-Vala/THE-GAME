import {maxStamina,guardReward,pvpDamage} from './roles.mjs'
import {items,awaken,storefront,staffed} from './items.mjs'
import {dist,clear} from './map.mjs'
export const anvil={x:9,z:-2},exchange={x:6,z:8}
export const grades=['Plain','Fine','Rare','Epic','Legendary','Mythic']
export const phases=['Blend alloy','Hold heat','Strike','Quench']
export const target=[.36,.72,.5,.24]
export const gauge=(time,f)=>.5-.5*Math.cos((time-f.start)*(2.2+f.phase*.38))
export const say=(w,p,msg)=>{p.msg=msg;p.until=w.time+4}
export function deed(w,p,n,reason){
 p.deeds=Math.max(-10000,Math.min(10000,(p.deeds||0)+n))
 p.history=[{n,reason,day:Math.floor((w.time+72)/216)+1},...(p.history||[])].slice(0,8)
}
export function sees(a,b){
 let n=Math.ceil(dist(a,b)*2)
 for(let i=1;i<n;i++)if(!clear(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.02))return false
 return true
}
export function report(w,p,id){
 p.report=undefined;p.wanted=w.time+65
 if(w.strike)return
 const guard=w.bots[7]
 guard.angry=id;guard.until=w.time+16
 w.news='Watch alert • Finn is pursuing '+id;w.newsUntil=w.time+5
}
export function work(w,p,id,cmd){
 let tell=t=>say(w,p,t)
 items(w,p,cmd)
 if(cmd==='duel'){
 let q=w.players[p.duel]
 if(q){endDuel(w,p,q,'Duel ended');return}
 let match=Object.entries(w.players).filter(([k,b])=>k!==id&&!b.duel&&dist(b,p)<5).sort((a,b)=>Number(b[1].request===id)-Number(a[1].request===id)||dist(a[1],p)-dist(b[1],p))[0]
 if(!match)return tell('Move within 5m of another player')
 let [key,b]=match
 if(b.request===id&&b.expiry>w.time){
 p.duel=key;b.duel=id;p.request=b.request='';p.untilDuel=b.untilDuel=w.time+60
 p.ready=b.ready=w.time+2
 for(let r of [p,b])say(w,r,'Duel starts in 2s • V to stop')
 }else{p.request=key;p.expiry=w.time+12;say(w,b,id+' challenges you • V to accept');tell('Challenge sent to '+key)}
 return
 }
 if(cmd==='settle'){
 if(dist(p,{x:0,z:-13})>3)return tell('Visit the elder at the keep')
 if(!(p.wanted>w.time)&&!(p.deeds<0))return tell('No penalty due')
 if(p.ore<2||p.runes<1)return tell('Restitution needs 2 ore and 1 rune')
 p.ore-=2;p.runes--;deed(w,p,Math.max(0,Math.min(300,-p.deeds)),'Restitution')
 p.wanted=0;p.report=undefined
 if(w.bots[7].angry===id)w.bots[7].until=w.time
 return tell('Watch stood down • Personal grudges remain')
 }
 if(cmd==='temper'||cmd==='repair'){
 if(dist(p,anvil)>3)return tell('Visit Bram at the eastern forge')
 if(w.locals[1].down>w.time||p.bonds?.Bram?.attacks)return tell('Bram cannot help you now')
 if(cmd==='repair'){
 if(!p.blade||p.blade.dur===p.blade.max)return tell('No repairs needed')
 if(!p.ore)return tell('Repairs cost one ore')
 p.ore--;p.blade.max-=5
 if(p.blade.max<=0){p.shards=(p.shards||0)+3;p.blade=null;return tell('Blade retired • Integrity exhausted')}
 p.blade.dur=p.blade.max;return tell('Repaired • Maximum integrity −5')
 }
 if(!p.forge){
 if(p.left>0)return tell('Finish your action first')
 if(p.ore<2||!p.runes)return tell('Bring 2 ore and 1 rune')
 if(p.blade&&p.reserve)return tell('Both slots full • List a blade at the exchange')
 p.forge={start:w.time,phase:0,total:0};return
 }
 let f=p.forge
 if(w.time-f.start<.2)return
 f.total+=Math.max(0,1-2*Math.abs(gauge(w.time,f)-target[f.phase]))
 f.phase++;f.start=w.time
 if(f.phase<4)return
 p.ore-=2;p.runes--
 let score=f.total*25+Math.min(8,(p.stats?.DEX||0)*(p.k===3?1.5:1))+(p.k===3?5:0)+Math.min(5,p.forged||0)
 let tier=score>=98&&p.cores?5:score>=92?4:score>=83?3:score>=70?2:score>=55?1:0
 if(tier===5)p.cores--
 p.forge=null;p.forged=(p.forged||0)+1
 const maker=p.maker||'Alderfall',serial=w.serial=(w.serial||0)+1
 if(p.blade)p.reserve=p.blade
 p.blade={name:['River','Ember','Frost','Dusk','Star','Sun'][tier]+'fang',maker,serial,tier,dur:100,max:100}
 awaken(p,p.blade)
 if(tier===5){w.news=maker+' forged a mythic blade';w.newsUntil=w.time+8}
 if(tier>=4&&!w.firstBlade){w.firstBlade={...p.blade};w.news='Alderfall’s first '+grades[tier]+' blade • '+maker;w.newsUntil=w.time+9}
 return tell(grades[tier]+' '+p.blade.name+'  #'+serial+' • Forged by '+maker)
 }
 if(cmd==='price'){p.price=(p.price||0)%12+1;return tell('Next listing • '+p.price+' crowns')}
 if(cmd==='swap'){if(p.reserve)[p.blade,p.reserve]=[p.reserve,p.blade];return}
 if(!/^(list|collect|order[0-9]+)$/.test(cmd))return
 const orderLot=w.market.find(s=>s.lot===Number(cmd.slice(5)))
 const stall=storefront(w,cmd.startsWith('order')?orderLot?.owner:p.maker)
 if(dist(p,exchange)>3&&(!stall||dist(p,stall)>3))return tell('Visit the exchange or the stall')
 if(cmd.startsWith('order')&&!staffed(w,stall))return tell('This shop needs its owner or a paid clerk')
 if(!p.maker)return tell('Guest characters cannot sell gear. Join with a saved profile.')
 let mine=w.market.find(s=>s.owner===p.maker)
 if(cmd==='list'){
 if(mine)return tell('Collect your last order first')
 if(!p.blade?.dur)return tell('Equip a working blade')
 w.market.push({owner:p.maker,item:p.blade,till:0,price:p.price||2+p.blade.tier,levy:w.tax||0,lot:w.lot=(w.lot||0)+1})
 p.blade=p.reserve;p.reserve=null;return tell('Your blade is on display • M to manage')
 }
 if(cmd==='collect'){
 if(!mine)return tell('No open order')
 if(mine.item&&p.blade&&p.reserve)return tell('Free a blade slot first')
 if(mine.item){if(p.blade)p.reserve=mine.item;else p.blade=mine.item}
 const due=(p.taxCarry||0)+mine.till*(150+(mine.levy||0)*(p.deeds>=5000?80:100))
 const fee=Math.floor(due/10000);p.taxCarry=due%10000
 w.duties=(w.duties||0)+fee;w.cash.Elders+=fee;p.coins+=mine.till-fee;w.market.splice(w.market.indexOf(mine),1)
 return tell(mine.item?'Blade returned':'Collected '+(mine.till-fee)+' crowns • '+fee+' tax')
 }
 let order=w.market.find(s=>s.lot===Number(cmd.slice(5)))
 if(!order?.item||mine===order)return tell('Unavailable')
 if(p.blade&&p.reserve)return tell('Both blade slots are full')
 if(p.coins<order.price)return tell('Not enough crowns')
 if(p.blade)p.reserve=p.blade
 p.blade=order.item;order.item=null;order.till=order.price;p.coins-=order.price
 tell('Equipped '+p.blade.name+' by '+p.blade.maker)
}
function endDuel(w,p,q,text){
 for(let b of [p,q])if(b){b.duel='';delete b.duelHP;say(w,b,text)}
}
export function duelHit(w,p,id,shot){
 let q=w.players[p.duel]
 if(!q||q.duel!==id||w.time<p.ready||q.inv>0||dist(shot||p,q)>(shot?.95:3.1)||!sees(p,q))return
 if(q.act==='parry'&&q.left>.24){guardReward(w,q);return true}
 q.duelHP=(q.duelHP??8)-(shot?.power??pvpDamage(w,p));q.inv=.26
 if(q.duelHP<=1)endDuel(w,p,q,id+' won the duel • No loot lost')
 return true
}
export function updateHero(w,p,id,u,dt){
 w.market??=[];p.deeds??=0;p.stamina??=100
 if(id==='You')p.maker??='Alderfall'
 if(p.duel){
 let q=w.players[p.duel]
 if(!q||q.duel!==id||w.time>p.untilDuel||dist(p,q)>14)endDuel(w,p,q,'Duel ended')
 }
 if(p.report){
 let b=w.bots.find(b=>b.name===p.report)
 if(!b||b.down>w.time||w.time>p.reportExpires)p.report=''
 else if(dist(b,w.bots[7])<3||dist(b,{x:21,z:14})<3)report(w,p,id)
 }
 if(p.forge&&(p.ore<2||p.runes<1||dist(p,anvil)>3||w.time-p.forge.start>16||u.action==='cancel'))p.forge=null
 if(p.forge&&u.action!=='temper')u.action=''
 if(u.action)work(w,p,id,u.action)
 if(u.run&&(u.x||u.z)){
 if(p.stamina<1)p.tired=true
 if(p.stamina>30)p.tired=false
 if(p.tired)u.run=false
 else p.stamina=Math.max(0,p.stamina-11*dt)
 }
 if(!u.run&&p.left<=0)p.stamina=Math.min(maxStamina(p),p.stamina+29*dt*(p.hidden?.Persistence?1.2:1))
}
