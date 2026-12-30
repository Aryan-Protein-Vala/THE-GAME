import {district,commands,investigate,crack,held,impact,counter} from './district.mjs'
import {walkable,unstick,streetTick,streetAction,interact,inside,bump,ride} from './street.mjs'
import {roles,pvpDamage,guardReward,protectedBy} from './roles.mjs'
import {direct,desk,deskCommand} from './director.mjs'
import {egoPower,staffed,storefront} from './items.mjs'
import {grow,xp,power,damage as deal} from './stats.mjs'
import {frontier,wildHit,council} from './frontier.mjs'
import {motion,groundY} from './map.mjs'
import {deed,duelHit,updateHero} from './hearth.mjs'
import {ring,call,action,people,closest,bond,wound,life,init,maxHP} from './bonds.mjs'
import {live,fund} from './society.mjs'
import {sites,mines,clear,dist} from './map.mjs'
export * from './map.mjs'
const point=([x,z])=>({x,z}),near=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
export const races=['Human','Elf','Beastman','Dwarf']
export function realm(){
 return {time:0,players:{},stock:mines.map(()=>0),cash:{Elders:60,Guild:12,Smith:18,Hero:0},log:['The elders issued 90 crowns.'],phase:0,clock:0,owner:'',stage:0,trade:0,
 bots:['Tova','Rune','Oren','Iris','Sable','Pip','Edda','Finn','Moss','Vale'].map((name,i)=>({name,x:[-15,14,-19,-9,16,9,-22,22,-6,7][i],z:[5,2,11,0,16,1,16,12,4,5][i],k:i%4,yaw:0,wait:i*.6,dest:-1,load:0,purse:0,job:i<3?'Miner':i<6?'Courier':i<8?'Scout':'Trader'})),
 foes:[[-11,11],[12,10],[-23,20],[22,18],[14,-24],[-12,-25],[0,-28]].map(([x,z],i)=>({x,z,ox:x,oz:z,hp:i===6?12:3,max:i===6?12:3,dead:0,cd:0,yaw:0}))}
}
export function join(w,id,k){
 w.players[id]={x:0,z:16,k,yaw:Math.PI,hp:6,ore:0,runes:0,coins:0,works:0,kills:0,secret:0,craft:0,smith:0,inv:0,act:'',left:0,combo:0,last:-5,msg:'Lark • Six miners never got paid. Find their stamp in the blue ore.',until:w.time+5}
}
const tell=(w,p,t)=>{p.msg=t;p.until=w.time+3.6}
function record(w,t){w.log.unshift(t);w.log.length=Math.min(9,w.log.length)}
export function leave(w,id){let p=w.players[id];if(p){w.cash.Elders+=p.coins;delete w.players[id]}}
export function focus(w,p){
 let a=sites.map(([name,x,z],i)=>({x,z,name,i}));mines.forEach(([x,z],i)=>{if(w.stock[i]<=0)a.push({x,z,name:'Rune ore',i})})
 for(let b of w.bots)a.push({name:b.name,x:b.x,z:b.z,bot:b})
 const nearest=list=>list.sort((a,b)=>dist(a,p)-dist(b,p))[0]
 let target=p.coins>=6?a[2]:p.ore>=2&&p.runes?a[0]:nearest(a.filter(q=>q.name==='Rune ore'))||a[0]
 if(p.secret===1)target=a[4]
 if(p.craft===1&&p.secret!==1)target=a[3]
 let here=nearest(a.filter(q=>!q.bot&&dist(q,p)<(q.name==='Rune ore'&&p.k===1?4:2.5)))||nearest(a.filter(q=>q.bot&&dist(q,p)<2))
 return {here,target}
}
function use(w,p,id,q){
 if(!q||dist(q,p)>4.2)return
 let keeper=w.locals?.find(b=>b.site===q.i&&b.job===q.name)
 if(keeper&&(keeper.down>w.time||p.bonds?.[keeper.name]?.attacks||p.bonds?.[keeper.name]?.trust<=-3))return tell(w,p,keeper.name+' is unavailable • R to make peace')
 const c=w.cash,s=t=>tell(w,p,t)
 if(q.bot)return action(w,p,id,w.bots.find(b=>b.name===q.name),'talk')
 switch(q.name){
 case 'Rune ore':
 if(w.stock[q.i]>0)return s('This vein is depleted')
 const discovery=!p.case;if(discovery)p.case=1;w.stock[q.i]=26;if(p.tool?.dur){p.ore++;p.tool.dur--}p.mined=(p.mined||0)+1;xp(p,12);if(w.era==='Golden'&&p.mined%6===0)p.ore++;p.ore+=p.k===3?2:1;p.runes++;s(discovery?'You found an iron stamp. Take it inside Bram’s smithy.':'+'+(p.k===3?2:1)+' ore    +1 rune');break
 case 'Guild':
 if(w.phase||c.Guild<6)return s('A blade is in production. Try the forge.')
 if(c.Elders<12)return s('Treasury low • Return crowns to the elder')
 if(p.ore<2||!p.runes)return s('Bring two ore and a rune for six crowns')
 p.ore-=2;p.runes--;c.Guild-=6;p.coins+=6;p.contracts=(p.contracts||0)+1;deed(w,p,p.contracts<12?100:15,"Fair contract");xp(p,30);w.phase=1;w.clock=5;w.owner=id
 record(w,'Guild paid '+id+' 6 crowns for rune ore.');s('6 crowns earned • Help the smith or fund the village');break
 case 'Forge':
 if(w.phase===2){w.clock=0;p.smith++;record(w,id+' tempered the blade.');if(!p.craft){p.craft=1;s('Hidden craft • Quench the blade at the Sunwell')}else s('Tempered blade • +1 damage')}
 else s(w.phase===1?'The courier is on the way.':'Help during forging to improve your blade.');break
 case 'Elder':
 if(p.coins<6)return s('Invest six crowns to grow the village')
 p.coins-=6;p.works++;xp(p,45);deed(w,p,p.works<=6?250:50,'Public works');fund(w,id,record);s(['Market raised','Tool stall opened','The beacon burns'][w.stage-1]||'Patrol funded');break
 case 'Sunwell':
 p.hp=maxHP(p)
 if(p.craft===1){p.craft=2;p.hp=maxHP(p);s('Wellsteel • Maximum health increased to 8');record(w,id+' discovered wellsteel.');break}
 if(p.kills&&!p.secret){p.secret=1;s('Hidden oath • Carry 3 runes to the north bell')}
 else s('Health restored • The water remembers fallen wisps');break
 case 'North bell':
 if(ring(w,p,id))return
 if(p.secret!==1)return s('The bell is silent. Seek Sable or the Sunwell.')
 if(p.runes<3||!w.foes[6].dead)return s('Slay the guardian and bring 3 runes')
 p.runes-=3;p.secret=2;record(w,id+' became a Dawnkeeper.');s('Dawnkeeper • Your blade now strikes twice as hard');break
 case 'Watch':s('Find Sable after defeating a wisp.');break
 }
}
function act(p,name,dur){p.act=name;p.left=dur;p.hit=false;p.duration=dur}
function advanceShot(w,p,id,dt){
 const s=p.shot
 if(!s)return
 s.x+=s.dx*dt;s.z+=s.dz*dt
 if(s.until<=w.time||!clear(s.x,s.z,.05)||dist(s,p)>17){p.shot=null;return}
 if(duelHit(w,p,id,s)||wildHit(w,p,id,s)){p.shot=null;return}
 if(p.duel)return
 const f=w.foes.find(v=>!v.dead&&dist(s,v)<.94)
 if(!f)return
 deal(w,p,f,s.damage)
 if(s.freeze){f.slow=w.time+3;f.stun=w.time+1.2;f.wind=0}
 p.shot=null
}
function playerStep(w,p,id,u,dt){
 if(ride(w,p,u))return
 unstick(w,p)
 advanceShot(w,p,id,dt)
 if(p.zone==='arena'&&['swap','duel','rift','call'].includes(u.action))u.action=''
 if(p.watch&&w.war&&u.action!=='spectate'){u.action='';u.x=u.z=0}
 if(p.sneaking)u.run=false
 p.inv=Math.max(0,(p.inv||0)-dt);p.left=Math.max(0,(p.left||0)-dt);updateHero(w,p,id,u,dt)
 if(deskCommand(u.action))desk(w,p,u.action)
 grow(w,p,u.action,dt);frontier(w,p,id,u.action)
 motion(p,dt,u.action==='jump'&&p.left<=0,(x,z)=>walkable(w,x,z))
 p.tradePath??=p.k
 if(commands(u.action)){
 if(u.action==='sweep'||u.action==='lunge'){
 if(p.zone!=='alderfall'||p.duel||inside(p)>=0||p.left>0||held(w,id))return
 if(p.stamina<15)return tell(w,p,'Catch your breath')
 if(u.x||u.z)p.yaw=Math.atan2(u.x||0,u.z||0)
 p.stamina-=15;p.tech=u.action;p.combo=u.action==='sweep'?1:0
 act(p,'attack'+p.combo,p.tech==='sweep'?.68:.5)
 if(p.tech==='lunge'){
 const gap=Math.min(2.5,...w.foes.filter(f=>!f.dead&&Math.cos(near(p,f)-p.yaw)>.87).map(f=>dist(p,f)))
 const push=Math.max(0,gap-1.2)*7
 p.vx=Math.sin(p.yaw)*push;p.vz=Math.cos(p.yaw)*push
 }
 return
 }
 if(p.left<=0||!['lift','clinch','castoff'].includes(u.action))investigate(w,p,id,u.action)
 return
 }
 if(held(w,id)&&['strike','hurt','roll'].includes(u.action))return tell(w,p,'H to throw the crate or Y to set it down')
 if(u.action==='use'&&p.left<=0&&streetAction(w,p)){
 interact(w,p,id)
 if(!p.riding)act(p,'social',.55)
 return
 }
 if(inside(p)>=0&&(u.action==='use'||u.action==='hurt'||u.action?.includes(':'))){tell(w,p,'Approach the worktable or step outside');return}
 if(p.zone==='abyss'&&u.action==='use')u.action=''
 if(u.action==='skill3'&&p.k===0&&p.diplomat>w.time)u.action='parry'
 if(u.action==='call')call(w,p,id)
 if(p.left<=0&&p.socialQueue){u.action=u.action||p.socialQueue;p.socialQueue=''}
 if(u.action?.startsWith('inscribe:'))return
 if(u.action?.includes(':')){
 let [cmd,index]=u.action.split(':'),b=people(w)[Number(index)]
 if(!b)return
 if(cmd==='visit'){
 if(dist(p,b)<=3.3&&!b.angry){b.busy=w.time+8;b.yaw=Math.atan2(p.x-b.x,p.z-b.z)}
 return
 }
 if(p.left>0){p.socialQueue=u.action;return}
 if(cmd==='hurt'){u.action='hurt';p.target=b.name}
 else{
 if(cmd!=='buy'&&dist(b,p)>3.3)return
 p.yaw=Math.atan2(b.x-p.x,b.z-p.z)
 if(cmd==='hand'&&dist(p,b)>1.02&&!b.angry){
 let x=b.x-Math.sin(p.yaw)*1.02,z=b.z-Math.cos(p.yaw)*1.02
 if(walkable(w,x,z)) {p.x=x;p.z=z}
 }
 action(w,p,id,b,cmd)
 if(!b.angry)b.busy=w.time+1
 act(p,'social',.75);return
 }
 }
 if(u.action==='hurt'&&p.left<=0){
 let b=people(w).find(b=>b.name===p.target)||closest(w,p,2.9);p.target=''
 if(!b||dist(b,p)>2.95||b.down>w.time)return tell(w,p,'Move within striking reach of a standing villager')
 p.yaw=Math.atan2(b.x-p.x,b.z-p.z);p.victim=b.name;p.combo=0
 act(p,'attack0',.58)
 }

 if(u.action==='trade'&&p.deeds>-1000){
 let cost=p.talents?.merchant?3:2;let b=w.bots.find(b=>b.job==='Merchant'&&dist(p,b)<3&&b.purse>=cost&&!(b.down>w.time)&&!p.bonds?.[b.name]?.attacks&&!(p.bonds?.[b.name]?.trust<0))
 if(b&&p.ore){p.ore--;b.load++;b.purse-=cost;p.coins+=cost;b.deals++;p.sales=(p.sales||0)+1;record(w,b.name+' bought ore from '+id+' for '+cost+'.');tell(w,p,'Sold one ore for '+cost+' crowns')}
 else tell(w,p,'Bring ore to a merchant with 2 crowns')
 }
 if(p.left>0&&p.left<.29&&['strike','roll','parry'].includes(u.action))p.queue=u.action
 if(p.left<=0&&p.queue){u.action=u.action||p.queue;p.queue=''}
 if(u.action==='parry'&&p.act?.startsWith('attack')&&p.hit){p.left=0;p.queue=''}

 if(p.left<=0){p.act='';p.moving=0
 let a=u.x||0,b=u.z||0,len=Math.hypot(a,b)
 if(len){p.yaw=Math.atan2(a,b);p.moving=u.run?2:1}
 let cost=({parry:8,roll:17,strike:[10,0,8,14][p.k]})[u.action]||0
 if(p.stamina<cost){tell(w,p,'Catch your breath');return}
 p.stamina-=cost
 if(u.action==='parry'){
 let f=w.foes.filter(f=>!f.dead&&dist(p,f)<4).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 if(w.players[p.duel])p.yaw=near(p,w.players[p.duel]);else if(f)p.yaw=near(p,f)
 act(p,'parry',.64)
 }else if(u.action==='strike'){
 if(p.k===1&&p.shot)return tell(w,p,'Let the spell land')
 p.combo=w.time-p.last<1.4?(p.combo+1)%3:0;p.last=w.time
 let f=w.foes.filter(f=>!f.dead&&dist(p,f)<(p.k===1?10:3.6)).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 if(w.players[p.duel])p.yaw=near(p,w.players[p.duel]);else if(f)p.yaw=near(p,f)
 act(p,'attack'+p.combo,roles[p.k].beats[p.combo]/(p.fury>w.time?1.35:1))
 }else if(u.action==='roll'){act(p,'roll',.64);p.inv=.5}
 else if(u.action==='use'){
 let {here}=focus(w,p)
 if(here){p.yaw=near(p,here);p.q=here;act(p,here.name==='Rune ore'?'mine':here.name==='Forge'?'hammer':'use',.85)}
 else tell(w,p,'Move closer to a person or crystal')
 }
 }
 if(p.act)p.moving=0
 let speed=p.act==='roll'?6.7:p.k!==1&&p.act.startsWith('attack')&&!p.hit&&w.foes.some(f=>!f.dead&&dist(p,f)>1.65&&dist(p,f)<4)?(p.k===2?4:2.4):p.moving===2?(p.k===0?8.4:7):p.moving?3.6:0
 if(p.sneaking)speed*=.48
 if(held(w,id))speed*=.57
 speed*=1+Math.min(.4,power(p,"AGI")*.012)
 const ease=p.act?1:Math.min(1,dt*(speed?14:18))
 p.walkX=(p.walkX||0)*(1-ease)+Math.sin(p.yaw)*ease*speed
 p.walkZ=(p.walkZ||0)*(1-ease)+Math.cos(p.yaw)*ease*speed
 let x=p.x+dt*p.walkX,z=p.z+dt*p.walkZ
 p.slope=Math.atan2(groundY(x,z)-groundY(p.x,p.z),Math.hypot(x-p.x,z-p.z))*180/Math.PI
 if(p.grounded&&p.slope>42){x=p.x;z=p.z}
 if(walkable(w,x,p.z))p.x=x;if(walkable(w,p.x,z))p.z=z
 if(speed&&inside(p)<0)for(let resident of people(w)){
 let d=dist(p,resident)
 if(d>0&&d<.82&&!(resident.down>w.time)){
 let a=near(resident,p),nx=resident.x+Math.sin(a)*.82,nz=resident.z+Math.cos(a)*.82
 if((p.moving===2||p.act==='roll')&&Math.cos(p.yaw-near(p,resident))>.35)bump(w,p,id,resident)
 if(walkable(w,nx,nz)){p.x=nx;p.z=nz}
 }
 }
 if(p.act&&!p.hit&&p.left<=p.duration*.49){
 p.hit=true
 if(p.victim){
 wound(w,p,id,people(w).find(b=>b.name===p.victim));p.victim=''
 }else if(p.act.startsWith('attack')){
 const tech=p.tech;delete p.tech
 if(p.zone==='alderfall'&&!p.duel&&!w.foes.some(f=>!f.dead&&dist(p,f)<3.6&&Math.cos(near(p,f)-p.yaw)>0))crack(w,p,id)
 if(tech){
 for(const f of w.foes)if(!f.dead&&dist(p,f)<(tech==='sweep'?3:3.6)&&Math.cos(near(p,f)-p.yaw)>(tech==='sweep'?-.45:.87)){
 counter(w,p,f)
 deal(w,p,f,tech==='sweep'?1:2)
 f.slam=id;f.slamEnd=w.time+.45;f.wind=0;f.stun=w.time+.55
 f.vx=Math.sin(near(p,f))*13;f.vz=Math.cos(near(p,f))*13
 }
 return
 }
 if(p.k===1){
 const freeze=p.combo===2||p.blade?.rune==='Frost'&&p.blade.dur>0
 const damage=(2+(p.smith?1:0)+(p.combo===2?1:0))*(p.secret===2?2:1)+Math.floor(power(p,'MAG')/4)+(p.blade?.dur?1+Math.floor(p.blade.tier/2):0)+(p.riposte>w.time?4:0)
 p.shot={x:p.x,z:p.z,dx:Math.sin(p.yaw)*19,dz:Math.cos(p.yaw)*19,until:w.time+.63,power:pvpDamage(w,p),damage,freeze}
 if(p.blade?.dur)p.blade.dur--
 p.riposte=0
 return
 }
 duelHit(w,p,id);wildHit(w,p,id)
 if(p.k===3&&p.combo===2){p.px=p.x;p.pz=p.z;p.pulse=w.time+.8}
 if(p.blade?.dur)p.blade.dur--
 for(let f of w.foes)if(!f.dead&&dist(p,f)<(p.k===3&&p.combo===2?3.8:3.05)&&(p.k===3&&p.combo===2||Math.cos(near(p,f)-p.yaw)>.03)){
 let damage=((p.k===2||p.k===3?2:1)+(p.smith?1:0)+(p.combo===2?1:0))*(p.secret===2?2:1)+(p.riposte>w.time?4:0)+(p.talents?.hunter?1:0)+(p.oil>w.time?2:0)
 if(p.blade?.dur)damage+=1+Math.floor(p.blade.tier/2)
 damage+=Math.floor(power(p,'STR')/4)+Math.min(3,Math.floor((p.blade?.echo||0)/5))
 if(p.blade?.cursed&&p.blade.dur&&p.zone==='abyss')damage+=2
 if(Object.values(w.players).some(q=>q.banner?.until>w.time&&dist(q.banner,p)<5))damage++
 if(p.blade?.dur){
 const bonus=egoPower(p)
 damage=bonus<0?1:damage+bonus
 if(p.blade.rune==='Leech')p.hp=Math.min(maxHP(p),p.hp+1)
 if(p.blade.rune==='Frost')f.slow=w.time+4
 }
 f.crit=Math.random()<Math.min(.4,(power(p,'AGI')+power(p,'DEX'))*.008)
 if(f.crit)damage*=2
 if(f.stun>w.time)damage*=2
 else if(f.kind==='Sentinel')damage=Math.max(1,damage-1)
 f.poise=Math.max(0,(f.poise??(f.max>3?8:3))-(p.combo===2?5:p.k===3?3:1)-Math.floor(power(p,'STR')/5))
 counter(w,p,f);deal(w,p,f,damage)
 if(f.poise===0||p.riposte>w.time){
 const push=p.k===2?16:8
 f.vx=Math.sin(near(p,f))*push;f.vz=Math.cos(near(p,f))*push
 f.wind=0;f.cd=1.1;f.stun=w.time+2
 }

 }
 p.riposte=0
 }else if(p.act!=='social'&&p.act!=='roll'&&p.act!=='parry'){use(w,p,id,p.q);delete p.q}
 }
}
export function step(w,inputs,dt){
 init(w);w.market??=[];w.time+=dt;council(w,dt);direct(w);
 if(w.stage>=2&&w.time>=(w.orderAt||0)){
 w.orderAt=w.time+35
 const listing=w.market.find(s=>staffed(w,storefront(w,s.owner))&&s.item&&s.item.dur>=40&&w.cash.Elders>=s.price+24)
 if(listing){w.cash.Elders-=listing.price;listing.till=listing.price;record(w,'Watch bought '+listing.item.name+' for '+listing.price);listing.item=null}
 }
 district(w,dt);streetTick(w,dt)
 w.stock=w.stock.map((t,i)=>t>0&&t<=dt&&Object.values(w.players).some(p=>dist(p,point(mines[i]))<1.2)?.5:Math.max(0,t-dt))
 for(let [id,p] of Object.entries(w.players)){let u=inputs[id]||{};playerStep(w,p,id,u,dt);u.action=''}
 life(w,dt);live(w,dt,record)
 let c=w.cash
 w.clock-=dt
 if(w.phase&&w.clock<=0){
 if(w.phase===1){c.Smith-=9;c.Guild+=9;w.phase=2;w.clock=10;record(w,'Smith bought guild supplies for 9.')}
 else if(w.phase===2){c.Elders-=12;c.Hero+=12;w.phase=3;w.clock=2;record(w,'Elders released 12 for patrol.')}
 else if(w.phase===3){c.Hero-=12;c.Smith+=12;w.phase=4;w.clock=5;record(w,'Hero bought a blade for 12.')}
 else{c.Guild-=3;c.Smith-=3;c.Elders+=6;w.phase=0;w.openAt=w.time+9;record(w,'Guild and smith returned 6 in duties.')}
 }
 for(let [index,f] of w.foes.entries()){
 f.kind??=['Cinder','Briar','Sentinel'][index%3]
 if(index===6)f.kind=w.invasion?'Ash sovereign':'Bell guardian'
 f.flash=Math.max(0,(f.flash||0)-dt)
 f.poise??=f.max>3?8:3
 if(f.stun&&w.time>=f.stun){f.poise=f.max>3?8:3;f.stun=0}
 if(f.dead&&f.summon)continue
 if(f.dead){f.orb=null;f.dead=Math.max(0,f.dead-dt);if(!f.dead){f.poise=f.max>3?8:3;f.enraged=false;f.hp=f.max;f.x=f.ox;f.z=f.oz}continue}
 impact(w,f,dt)
 if(f.vx||f.vz)motion(f,dt,false)
 if(f.stun>w.time)continue
 f.cd-=dt
 if(f.orb){
 const o=f.orb;o.x+=o.dx*dt;o.z+=o.dz*dt
 if(o.end<w.time||!clear(o.x,o.z)){f.orb=null;continue}
 if(!Object.values(w.players).some(p=>dist(o,p)<.85))continue
 f.wind=.001
 }
 if(f.wind>0){
 f.wind-=dt
 if(f.wind<=0){
 if(f.cast&&!f.orb){
 f.cast=false;f.orb={x:f.x,z:f.z,dx:Math.sin(f.yaw)*7,dz:Math.cos(f.yaw)*7,end:w.time+1.4};continue
 }
 const source=f.orb||f,range=f.orb?.95:f.radius
 f.orb=null
 f.cd=f.enraged?.25:f.max>3?1.1:1.55
 for(let p of Object.values(w.players)){
 if(p.riding||inside(p)>=0||p.duel||dist(p,{x:6,z:8})<3||dist(source,p)>range||p.y>groundY(p.x,p.z)+1||p.inv>0)continue
 if(p.act==='parry'&&p.left>.24-Math.min(.14,power(p,'DEX')*.004)-(p.hidden.Composure?.015:0)){
 p.guardMark=index;p.guards=(p.guards||0)+1;f.poise=0;f.stun=w.time+2
 if(p.diplomat>w.time)p.mana+=18
 guardReward(w,p);f.cd=2;f.flash=.21;f.damage=0;tell(w,p,'Perfect guard • Strike now for +4 damage');continue
 }
 if(protectedBy(w,p)){p.inv=.6;tell(w,p,"Shielded by a Vanguard");continue}
 let hurt=f.max>3||f.kind==='Sentinel'?2:1
 if(p.hidden.Indomitable&&p.hp<=maxHP(p)/4)hurt=1
 if(p.armor?.dur){p.armor.dur--;if(p.armor.dur%3===0)hurt--}
 if(p.blade?.dur&&p.blade.rune==='Ward'&&!(p.ward>w.time)){hurt=0;p.ward=w.time+12}
 p.hp-=hurt;p.inv=1;p.vx=Math.sin(f.yaw)*7;p.vz=Math.cos(f.yaw)*7
 if(p.hp<=0){p.falls=(p.falls||0)+1;p.x=0;p.z=16;p.hp=maxHP(p);p.inv=3;tell(w,p,'The watch rescued you • Bag intact')}
 }
 }
 continue
 }
 let p=Object.values(w.players).filter(p=>!p.riding&&inside(p)<0&&!p.duel&&dist(p,{x:6,z:8})>=3&&Math.hypot(f.ox-p.x,f.oz-p.z)<8).sort((a,b)=>dist(a,f)-dist(b,f))[0]
 let q=p||{x:f.ox,z:f.oz};f.yaw=near(f,q)
 const speed=(f.kind==='Briar'?3.35:f.kind==='Sentinel'?1.3:2)*(f.slow>w.time?.3:1)
 if(p&&f.kind==='Cinder'&&dist(f,p)>2.6&&dist(f,p)<7&&f.cd<=0){
 f.cast=true;f.wind=.65;f.radius=1;continue
 }
 if(dist(f,q)>(p?(f.kind==='Cinder'?3:1.35):.15)){let x=f.x+Math.sin(f.yaw)*dt*speed,z=f.z+Math.cos(f.yaw)*dt*speed;if(clear(x,z)){f.x=x;f.z=z}}
 else if(p&&f.cd<=0){f.cast=false;f.radius=f.enraged?4:f.max>3||f.kind==='Cinder'?3.4:2.15;f.wind=f.enraged?.55:f.max>3||f.kind==='Sentinel'?.9:.68}
 }
}
