import {dist} from './map.mjs'
export const roles=[
 {name:'Vanguard',weapon:'Sword & shield',tip:'Guard to protect nearby allies. Counter with your sword.',beats:[.46,.43,.62]},
 {name:'Arcanist',weapon:'Moonstaff',tip:'Fire bolts at range. Every third cast freezes its target.',beats:[.52,.49,.68]},
 {name:'Ravager',weapon:'Bare claws',tip:'Chain fast swipes into a crushing knockback.',beats:[.36,.34,.53]},
 {name:'Blacksmith',weapon:'Forge hammer',tip:'Break poise with heavy blows. The third hit shakes the ground.',beats:[.6,.56,.78]}
]
export const maxStamina=p=>100+2*(p.stats?.STA||0)
export function guardReward(w,p){
 p.riposte=w.time+2
 p.stamina=Math.min(maxStamina(p),(p.stamina??100)+25)
}
export function protectedBy(w,p){
 return !p.duel&&Object.values(w.players).some(q=>q!==p&&q.k===0&&!q.duel&&q.act==='parry'&&q.left>0&&dist(q,p)<3.5)
}
export function pvpDamage(w,p){
 const b=p.blade?.dur?p.blade:null
 const stat=p.k===1?(p.stats?.MAG||0)*1.45:(p.stats?.STR||0)*(p.k===2?1.45:1)
 const weapon=b?1+Math.floor(b.tier/2)+Math.min(2,Math.floor((b.echo||0)/5)):0
 const base=2+(p.combo===2?1:0)+(p.riposte>w.time?2:0)+(p.k===2||p.k===3?1:0)
 return Math.min(5,base+Math.floor(stat/5)+weapon)+(b?.cursed&&p.zone==='abyss'?2:0)
}
