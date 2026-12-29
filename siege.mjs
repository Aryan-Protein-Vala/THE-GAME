import {epic} from './director.mjs'
import {dist} from './map.mjs'
import {maxHP} from './bonds.mjs'
export const centre={x:196,z:0}
export const inArena=p=>p.zone==='arena'
export const siegeAction=a=>typeof a==='string'&&/^(enlist|wages|spectate|sneak|bounty|wardens|levy([0-9]|1[0-5]))$/.test(a)
const message=(w,p,msg)=>{p.msg=msg;p.until=w.time+5}
export function petitions(w,p,id,a){
 if(!siegeAction(a))return
 if(a==='sneak'){p.sneaking=!p.sneaking;return}
 if(a==='enlist'&&!w.war){p.enlisted=!p.enlisted;return message(w,p,p.enlisted?'Enlisted for the next siege':'Withdrew from siege')}
 if(a==='spectate'&&w.war&&!inArena(p)){p.watch=!p.watch;return}
 if(a==='bounty'&&dist(p,{x:21,z:14})<4){
 if(p.deeds<1000)return message(w,p,'Protector standing required')
 const mark=Object.entries(w.players).find(([k,q])=>k!==id&&q.deeds<=-1000&&!inArena(q)&&!(q.pardon>w.time))
 if(!mark)return message(w,p,'No open bounty')
 p.mark=mark[0];return message(w,p,'Watch contract • '+p.mark)
 }
 if(!p.maker||p.maker!==w.ruler||dist(p,{x:0,z:-13})>3)return
 if(a.startsWith('levy'))w.tax=Number(a.slice(4))
 if((a==='wages'||a==='wardens')&&w.cash.Elders>=26){
 w.cash.Elders-=2;w.bots[7].purse+=2
 if(a==='wages'){w.nextPay=w.time+216;w.strike=false;w.morale=Math.min(100,w.morale+12)}
 else w.patrol=w.time+216
 message(w,p,a==='wages'?'Watch paid':'Patrol commissioned')
 }
}
function returnHome(p){
 if(!p.home)return
 Object.assign(p,p.home);delete p.home;delete p.side;delete p.warHP
 p.inv=4;p.vx=p.vy=p.vz=0;p.act='';p.left=0;p.enlisted=false
}
export function restore(w,p){
 if(p.home&&p.battle!==w.war?.start){
 const result=w.results?.[p.maker]
 if(result?.battle===p.battle&&result.loss){
 if(p.level>10){p.level=10;p.xp=0;p.points=50;p.stats={DEX:Math.min(3,p.masterpieces||0)}}
 if(p.blade?.serial===result.weapon&&p.blade){p.shards=(p.shards||0)+3;p.blade=null}
 p.title=''
 }else if(result?.battle===p.battle&&result.win)p.title=p.side?'Eclipse champion':'Golden champion'
 returnHome(p);p.hp=Math.min(maxHP(p),p.hp)
 }
 if(!w.war)p.watch=false
}
export function siege(w,dt){
 if(w.ruler){
 w.nextPay??=w.time+216
 if(w.time>w.nextPay){w.strike=true;w.morale=Math.max(0,w.morale-dt*.5)}
 }else{w.strike=false;w.nextPay=null}
 w.cycle??=2592000;w.nextWar??=w.time+w.cycle
 for(const p of Object.values(w.players))restore(w,p)
 if(w.time>=w.nextWar&&!w.war){
 w.nextWar=w.time+w.cycle
 const eligible=Object.entries(w.players).filter(([,p])=>p.enlisted&&p.maker&&!p.duel&&!p.forge)
 const teams=[1,-1].map(sign=>eligible.filter(([,p])=>sign*p.deeds>=1000).sort(([,a],[,b])=>sign*(b.deeds-a.deeds)+(b.level||0)-(a.level||0)).slice(0,6))
 if(!(teams[0][0]?.[1].deeds>=5000&&teams[1][0]?.[1].deeds<=-5000))return
 w.war={start:w.time,light:teams[0][0][0],dark:teams[1][0][0],teams:[[],[]],score:[0,0],round:0,until:w.time+90}
 teams.forEach((team,i)=>team.forEach(([id,p],j)=>{
 w.war.teams[i].push({id,maker:p.maker,weapon:p.blade?.serial})
 p.home={x:p.x,z:p.z,y:p.y||0,zone:p.zone||'alderfall'}
 Object.assign(p,{zone:'arena',battle:w.time,side:i,x:196+(j%3-1)*2,z:i?-9:9,warHP:12,inv:2,watch:false,act:'',left:0,vx:0,vz:0,vy:0})
 }))
 w.news='The siege begins • Hold the central seal';w.newsUntil=w.time+7
 }
 const war=w.war
 if(!war)return
 war.round=Math.min(2,Math.floor((w.time-war.start)/30))
 for(const [side,team] of war.teams.entries())for(const {id} of team){
 const p=w.players[id]
 if(p&&inArena(p)&&dist(p,centre)<5-war.round&&(war.round<2||team[0].id===id))war.score[side]+=dt*(war.round+1)
 }
 if(w.time<war.until)return
 const [l,d]=war.score
 w.era=l===d?'Truce':l>d?'Golden':'Eclipse'
 w.results??={}
 for(const [i,team] of war.teams.entries())for(const m of team){
 w.results[m.maker]={battle:war.start,loss:war.score[i]<war.score[1-i],win:war.score[i]>war.score[1-i],weapon:m.weapon}
 }
 w.chronicle=[{era:w.era,light:war.light,dark:war.dark,score:war.score.map(Math.floor)},...(w.chronicle||[])].slice(0,12)
 w.invasion=w.chronicle.length>=3&&w.chronicle.slice(0,3).every(c=>c.era==='Eclipse')
 epic(w,'siege'+war.start,war.light+' and '+war.dark+' fought for the seal • '+w.era+' era')
 w.news=w.era+' era • '+(w.invasion?'The ancient brood rises':'The siege ends');w.newsUntil=w.time+9;w.war=null
 for(const p of Object.values(w.players))restore(w,p)
}
export function siegeHit(w,p,q){
 if(q.side===p.side||!w.war)return
 q.warHP-=p.combo===2?4:2;q.inv=.45
 if(q.warHP<=0){
 w.war.score[p.side]+=5;q.warHP=12;q.x=196;q.z=q.side?-11:11;q.inv=2
 }
}
