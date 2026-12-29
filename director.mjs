import {dist} from './map.mjs'
export function epic(w,key,text){
 w.epics??=[]
 if(w.epics.some(e=>e.key===key))return
 w.epics.unshift({key,text,day:1+Math.floor((w.time+72)/216)})
 w.news='A new epic • '+text;w.newsUntil=w.time+8
}
export function direct(w){
 if(w.firstBlade)epic(w,'smith',w.firstBlade.maker+' kindled the first legendary forge.')
 if(w.stage>=6)epic(w,'village','The six works of Alderfall stand complete.')
 if(w.hunts>=50)epic(w,'hunts','Fifty hunts have secured the road to the bell.')
 if(w.invasion&&!w.brood){
 w.brood=true
 const boss=w.foes[6]
 Object.assign(boss,{dead:0,hp:48,max:48,wind:0,cd:2,enraged:false,kind:'Ash sovereign',x:0,z:-28})
 epic(w,'brood'+w.nextWar,'Three eclipses have called the Ash Sovereign to the northern bell.')
 }
 if(!w.invasion&&w.brood){w.brood=false;w.foes[6].max=12;epic(w,'saved'+w.nextWar,'The Ash Sovereign fell. The northern bell tolls again.')}
}
export const deskCommand=a=>['seedPool','buyAsh','sellAsh','buySeal','spendSeal'].includes(a)
export function quote(w){
 const crowns=w.cash.Reserve||0,ash=w.poolAsh||0
 return {buy:Math.floor(ash/(crowns+1)),sell:crowns>1?Math.ceil(ash/(crowns-1)):0}
}
export function desk(w,p,a){
 const tell=t=>{p.msg=t;p.until=w.time+4}
 if(dist(p,{x:0,z:-13})>3&&dist(p,{x:106,z:0})>3)return tell('Visit the keep or Ash Market')
 if(a==='seedPool'){
 if(w.cash.Reserve||!w.ruler||p.maker!==w.ruler||w.cash.Elders<30)return tell('The council needs 30 crowns and an empty reserve')
 w.cash.Elders-=6;w.cash.Reserve=6;w.poolAsh=36
 return tell('Reserve opened • 6 crowns and 36 ash')
 }
 const {buy,sell}=quote(w)
 p.ash??=0;p.seals??=0
 if(a==='buyAsh'&&buy&&p.coins){
 p.coins--;w.cash.Reserve++;p.ash+=buy;w.poolAsh-=buy
 return tell('Received '+buy+' ash')
 }
 if(a==='sellAsh'&&sell&&p.ash>=sell){
 p.coins++;w.cash.Reserve--;p.ash-=sell;w.poolAsh+=sell
 return tell('Received one crown')
 }
 if(a==='buySeal'&&p.ash>=6){p.ash-=6;p.seals++;return tell('Sovereign seal minted')}
 if(a==='spendSeal'&&p.seals){p.seals--;p.cores=(p.cores||0)+1;return tell('Seal exchanged for a forge core')}
 tell('Insufficient funds or liquidity')
}
