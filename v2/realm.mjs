export const sites=[['Guild',-9,-2],['Forge',9,-2],['Elder',0,-13],['Sunwell',-24,16],['North bell',0,-31],['Watch',21,14]]
export const mines=[[-4,9],[5,10],[-14,14],[14,7],[-23,-1],[22,-8],[-14,-21],[13,-20],[-27,23],[23,24],[0,26],[-6,-27]]
export const houses=[[-9,-6,1.1,0],[9,-6,1.1,1],[-20,-14,1,2],[20,-15,1,0],[-28,8,.93,1],[29,4,1,2],[-12,23,.9,2],[14,25,.88,0],[-22,-26,.9,1],[25,-29,.94,2]]
export const blocks=houses.map(([x,z,s])=>[x,z,3.6*s,2.9*s]).concat([[0,-19,5,3.9],[-6,-18,2,2],[6,-18,2,2],[-19,22,2,2],[0,-35,2,2]])
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function clear(x,z,r=.32){return Math.max(Math.abs(x),Math.abs(z))<35-r&&!blocks.some(([a,b,w,h])=>Math.abs(x-a)<w+r&&Math.abs(z-b)<h+r)}
const point=([x,z])=>({x,z}),near=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
export const races=['Human','Elf','Beast','Dwarf']
export function realm(){
 return {time:0,players:{},stock:mines.map(()=>0),cash:{Elders:60,Guild:12,Smith:18,Hero:0},log:['The elders issued 90 crowns.'],phase:0,clock:0,owner:'',stage:0,trade:0,
 bots:['Tova','Rune','Oren','Iris','Sable','Pip','Edda','Finn','Moss','Vale'].map((name,i)=>({name,x:[-15,14,-19,-9,16,9,-22,22,-6,7][i],z:[5,2,11,0,16,1,16,12,4,5][i],k:i%4,yaw:0,wait:i*.6,dest:-1,load:0,purse:0,job:i<3?'Miner':i<6?'Courier':i<8?'Scout':'Trader'})),
 foes:[[-11,11],[12,10],[-23,20],[22,18],[14,-24],[-12,-25],[0,-28]].map(([x,z],i)=>({x,z,ox:x,oz:z,hp:i===6?12:3,max:i===6?12:3,dead:0,cd:0,yaw:0}))}
}
export function join(w,id,k){
 w.players[id]={x:0,z:16,k,yaw:Math.PI,hp:6,ore:0,runes:0,coins:0,works:0,kills:0,secret:0,craft:0,smith:0,inv:0,act:'',left:0,combo:0,last:-5,msg:'Find the blue crystals beyond the road',until:w.time+5}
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
 const c=w.cash,s=t=>tell(w,p,t)
 if(q.bot){
 let b=w.bots.find(b=>b.name===q.name)
 if(b.name==='Sable'&&p.kills&&!p.secret){p.secret=1;s('Hidden oath • Ring the north bell with 3 runes');return}
 s(b.name+'  /  '+(b.name==='Sable'?'Prove yourself against a wisp. Then find me again.':b.load?'I have ore for the guild.':b.job==='Scout'?'The big wisp guards the north bell.':b.job==='Miner'?'There’s a well west of the ore field.':'Sable knows the old rites.'));return
 }
 switch(q.name){
 case 'Rune ore':
 if(w.stock[q.i]>0)return s('This vein is depleted')
 w.stock[q.i]=26;p.ore+=p.k===3?2:1;p.runes++;s('+'+(p.k===3?2:1)+' ore    +1 rune');break
 case 'Guild':
 if(w.phase||c.Guild<6)return s('A blade is in production. Try the forge.')
 if(c.Elders<12)return s('Treasury low • Return crowns to the elder')
 if(p.ore<2||!p.runes)return s('Bring two ore and a rune for six crowns')
 p.ore-=2;p.runes--;c.Guild-=6;p.coins+=6;w.phase=1;w.clock=5;w.owner=id
 record(w,'Guild paid '+id+' 6 crowns for rune ore.');s('6 crowns earned • Help the smith or fund the village');break
 case 'Forge':
 if(w.phase===2){w.clock=0;p.smith++;record(w,id+' tempered the blade.');if(!p.craft){p.craft=1;s('Hidden craft • Quench the blade at the Sunwell')}else s('Tempered blade • +1 damage')}
 else s(w.phase===1?'The courier is on the way.':'Help during forging to improve your blade.');break
 case 'Elder':
 if(p.coins<6)return s('Invest six crowns to grow the village')
 p.coins-=6;c.Elders+=6;w.stage++;p.works++;record(w,id+' funded public works.');s(['Market raised','Tool stall opened','The beacon burns'][w.stage-1]||'Patrol funded');break
 case 'Sunwell':
 p.hp=p.craft?8:6
 if(p.craft===1){p.craft=2;s('Wellsteel • Maximum health increased to 8');record(w,id+' discovered wellsteel.');break}
 if(p.kills&&!p.secret){p.secret=1;s('Hidden oath • Carry 3 runes to the north bell')}
 else s('Health restored • The water remembers fallen wisps');break
 case 'North bell':
 if(p.secret!==1)return s('The bell is silent. Seek Sable or the Sunwell.')
 if(p.runes<3||!w.foes[6].dead)return s('Slay the guardian and bring 3 runes')
 p.runes-=3;p.secret=2;record(w,id+' became a Dawnkeeper.');s('Dawnkeeper • Your blade now strikes twice as hard');break
 case 'Watch':s('Find Sable after defeating a wisp.');break
 }
}
function act(p,name,dur){p.act=name;p.left=dur;p.hit=false;p.duration=dur}
function playerStep(w,p,id,u,dt){
 p.inv-=dt;p.left-=dt
 if(p.left<=0){p.act='';p.moving=0
 let a=u.x||0,b=u.z||0,len=Math.hypot(a,b)
 if(len){p.yaw=Math.atan2(a,b);p.moving=u.run?2:1}
 if(u.action==='strike'){
 p.combo=w.time-p.last<1.2?(p.combo+1)%3:0;p.last=w.time
 let f=w.foes.filter(f=>!f.dead&&dist(p,f)<3.6).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 if(f)p.yaw=near(p,f)
 act(p,'attack'+p.combo,[.58,.55,.75][p.combo])
 }else if(u.action==='roll'){act(p,'roll',.64);p.inv=.5}
 else if(u.action==='use'){
 let {here}=focus(w,p)
 if(here){p.yaw=near(p,here);p.q=here;act(p,here.name==='Rune ore'?'mine':here.name==='Forge'?'hammer':'use',.85)}
 else tell(w,p,'Move closer to a person or crystal')
 }
 }
 if(p.act)p.moving=0
 let speed=p.act==='roll'?6.7:p.moving===2?(p.k===0?8.4:7):p.moving?3.6:0
 let x=p.x+Math.sin(p.yaw)*dt*speed,z=p.z+Math.cos(p.yaw)*dt*speed
 if(clear(x,p.z))p.x=x;if(clear(p.x,z))p.z=z
 if(p.act&&!p.hit&&p.left<=p.duration*.49){
 p.hit=true
 if(p.act.startsWith('attack')){
 for(let f of w.foes)if(!f.dead&&dist(p,f)<3.05&&Math.cos(near(p,f)-p.yaw)>.03){
 f.hp-=((p.k===2?2:1)+(p.smith?1:0)+(p.combo===2?1:0))*(p.secret===2?2:1);f.flash=.22
 if(f.hp<=0){f.dead=f.max>3?65:25;p.kills++;p.runes+=f.max>3?3:1;tell(w,p,f.max>3?'Guardian fallen • +3 runes':'Wisp defeated • +1 rune')}
 }
 }else if(p.act!=='roll'){use(w,p,id,p.q);delete p.q}
 }
}
const routes=[...mines.slice(0,4),[-9,0],[9,0],[0,-12],[-22,2],[20,12],[-17,19],[4,20],[-4,3],[11,16]]
function bots(w,dt){
 for(let [i,b] of w.bots.entries()){
 b.wait-=dt;b.moving=0
 if(i===3){
 b.yaw=w.phase===1?Math.PI/2:-Math.PI/2;b.z=-1
 if(w.phase===1){b.x=-9+18*(1-w.clock/5);b.moving=2}
 else if(b.x>-9){b.x=Math.max(-9,b.x-2.8*dt);b.moving=1}else b.yaw=0
 continue
 }
 if(i===7){
 let v=w.phase===4?1-w.clock/5:w.phase===3?0:Math.max(0,(b.x-9)/12-dt*.26)
 if(w.phase===2)v=Math.max(0,(b.x-9)/12-dt*.46)
 b.moving=Math.abs(9+12*v-b.x)>.001?2:0;b.yaw=w.phase===4?.67:-2.47
 b.x=9+12*v;b.z=15*v;continue
 }
 if(b.wait>0)continue
 if(b.dest<0){
 b.dest=b.purse?5:b.load?4:b.job==='Miner'&&Math.random()<.8?Math.floor(Math.random()*4):b.job==='Scout'?8+Math.floor(Math.random()*5):4+Math.floor(Math.random()*9)
 }
 let q=point(routes[b.dest])
 if(dist(q,b)<1.1){
 if(b.dest<4&&w.stock[b.dest]<=0&&w.time>18){w.stock[b.dest]=9;b.load=1}
 if(b.load&&b.dest===4){
 b.load=0;w.trade++
 if(w.cash.Guild>6){w.cash.Guild--;b.purse++;record(w,b.name+' earned 1 crown for a guild shipment.')}
 if(w.trade%3===0){let n=w.stock.findIndex(t=>t>0);if(n>=0)w.stock[n]=0}
 }
 if(b.purse&&b.dest===5){w.cash.Smith+=b.purse;b.purse=0
 w.cash.Smith--;w.cash.Guild++;record(w,b.name+' bought tools. Smith paid the guild for ore.')}
 b.dest=-1;b.wait=1+Math.random()*4;continue
 }
 b.yaw=near(b,q);let v=(1.3+i%3*.39)*dt
 let x=b.x+Math.sin(b.yaw)*v,z=b.z+Math.cos(b.yaw)*v
 if(clear(x,z)){b.x=x;b.z=z;b.moving=1}else b.dest=-1
 }
}
export function step(w,inputs,dt){
 w.time+=dt;w.stock=w.stock.map(t=>Math.max(0,t-dt))
 for(let [id,p] of Object.entries(w.players)){let u=inputs[id]||{};playerStep(w,p,id,u,dt);u.action=''}
 bots(w,dt)
 let c=w.cash
 w.clock-=dt
 if(w.phase&&w.clock<=0){
 if(w.phase===1){c.Smith-=9;c.Guild+=9;w.phase=2;w.clock=10;record(w,'Smith bought guild supplies for 9.')}
 else if(w.phase===2){c.Elders-=12;c.Hero+=12;w.phase=3;w.clock=2;record(w,'Elders released 12 for patrol.')}
 else if(w.phase===3){c.Hero-=12;c.Smith+=12;w.phase=4;w.clock=5;record(w,'Hero bought a blade for 12.')}
 else{c.Guild-=3;c.Smith-=3;c.Elders+=6;w.phase=0;record(w,'Guild and smith returned 6 in duties.')}
 }
 for(let f of w.foes){
 f.flash=Math.max(0,(f.flash||0)-dt)
 if(f.dead){f.dead=Math.max(0,f.dead-dt);if(!f.dead){f.hp=f.max;f.x=f.ox;f.z=f.oz}continue}
 f.cd-=dt
 let p=Object.values(w.players).filter(p=>Math.hypot(f.ox-p.x,f.oz-p.z)<8).sort((a,b)=>dist(a,f)-dist(b,f))[0]
 let q=p||{x:f.ox,z:f.oz};f.yaw=near(f,q)
 if(dist(f,q)>(p?1.35:.15)){let x=f.x+Math.sin(f.yaw)*dt*2,z=f.z+Math.cos(f.yaw)*dt*2;if(clear(x,z)){f.x=x;f.z=z}}
 else if(p&&f.cd<=0&&p.inv<=0){p.hp--;p.inv=1;f.cd=1.55;if(!p.hp){p.x=0;p.z=4;p.hp=p.craft===2?8:6;p.inv=3;tell(w,p,'The watch rescued you • Bag intact')}}
 }
}
