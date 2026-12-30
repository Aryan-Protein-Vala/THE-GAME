import {link,openShop} from './bonds.mjs'
import {clear,mines,dist,houses} from './map.mjs'
export const projects=['Food market','Tool stall','Sun beacon','Orchard','Lantern walk','Watchtower']
export const hour=w=>(8+w.time/9)%24
export function fund(w,who,record){
 w.cash.Elders+=6;w.stage++
 let event=who+' funded '+(projects[w.stage-1]||'the watch')+'.'
 record(w,event);w.news=event;w.newsUntil=w.time+5
}
const point=([x,z])=>({x,z})
function line(a,b){
 let n=Math.ceil(dist(a,b)*3)
 for(let i=1;i<=n;i++)if(!clear(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false
 return true
}
// Cached visibility graph with corners just outside each collision volume.
let graph
function route(a,b){
 if(line(a,b))return [b]
 if(!graph){
 let nodes=[]
 for(let x=-33;x<=33;x+=3)for(let z=-33;z<=33;z+=3)if(clear(x,z))nodes.push({x,z})
 graph=nodes.map(q=>({q,edges:nodes.filter(t=>t!==q&&dist(q,t)<4.4&&line(q,t))}))
 }
 let open=[],from=new Map()
 for(let {q} of graph)if(dist(a,q)<5&&line(a,q)){open.push(q);from.set(q,null)}
 for(let q of open){
 if(dist(q,b)<6&&line(q,b)){
 let result=[b];while(q){result.unshift(q);q=from.get(q)}return result
 }
 for(let next of graph.find(n=>n.q===q).edges)if(!from.has(next)){open.push(next);from.set(next,q)}
 }
 return []
}
const homes=houses.map(([x,z,s])=>[x,z+3.7*s])
function go(b,job,xy,ix=-1){b.task=job;b.path=route(b,point(xy));b.ix=ix}
function walk(b,dt,i){
 let q=b.path[0];if(!q)return false
 let d=dist(b,q)
 if(d<(b.path.length===1?(b.task==='Mining'?1.25:.7):.14)){b.path.shift();return !!b.path.length}
 b.yaw=Math.atan2(q.x-b.x,q.z-b.z)
 let speed=2.2+i%3*.25+Math.min(.9,b.works*.15),t=Math.min(1,speed*dt/d)
 b.x+=(q.x-b.x)*t;b.z+=(q.z-b.z)*t;b.moving=1
 return true
}
export function live(w,dt,record){
 if(!w.society){
 w.society=true
 for(let [i,b] of w.bots.entries()){
 Object.assign(b,{task:'Starting out',path:[],works:0,kills:0,deals:0,energy:86+i,meal:0,act:'',left:0,job:['Prospector','Miner','Miner','Courier','Ranger','Prospector','Hunter','Guard','Merchant','Merchant'][i]})
 if(i>=8&&w.cash.Elders>=18){b.purse+=6;w.cash.Elders-=6}
 }
 }
 evening(w)
 const c=w.cash
 for(let [i,b] of w.bots.entries()){
 if(Object.values(w.players).some(p=>p.report===b.name)&&!(b.down>w.time)){
 if(b.task!=='Reporting crime')go(b,'Reporting crime',[21,14])
 walk(b,dt,i);continue
 }
 if(b.interrupt){if(!b.angry)b.moving=0;continue}
 if(indoors(w,b,i,dt)){b.left-=dt;if(b.left<=0)b.act="";continue}
 openShop(w,b)
 b.wait-=dt;b.moving=0;b.left-=dt;if(b.left<=0)b.act=''
 if(i===3||i===7){
 let courier=i===3
 let task=courier?(w.phase===1?'Delivering ore':'At the guild'):(w.phase===4?'On patrol':'At the forge')
 if(task!==b.task)go(b,task,courier?(w.phase===1?[9,-1]:[-9,-1]):w.phase===4?[21,15]:[9,0])
 walk(b,dt,i);continue
 }
 if(b.wait>0)continue
 if(walk(b,dt,i)){b.energy-=dt*.82;continue}
 let job=b.task
 b.task='Choosing work'
 let animate=(act,t)=>{Object.assign(b,{act,left:t,duration:t,wait:t})}
 if(job==='Mining'){
 if(w.stock[b.ix]&&w.claims?.[b.ix]){
 let winner=w.bots.find(t=>t.name===w.claims[b.ix])
 if(winner&&winner!==b)link(winner,b,-1)
 }
 if(!w.stock[b.ix]){
 w.claims??={};w.claims[b.ix]=b.name
 w.stock[b.ix]=26;b.load++;b.energy-=5;animate('mine',1.2);b.task='Breaking stone';continue
 }
 b.wait=.45;continue
 }
 if(job==='Hunting'){
 let f=w.foes[b.ix]
 if(!f.dead&&dist(b,f)<2.8){
 b.yaw=Math.atan2(f.x-b.x,f.z-b.z);f.hp--;f.damage=1;f.flash=.17;animate('attack1',.9);b.energy-=3
 if(f.hp<=0){f.wind=0;f.dead=25;b.kills++;b.load++;record(w,b.name+' hunted a wisp for its rune.')}
 else b.task='Hunting'
 continue
 }
 }
 if(job==='Selling'&&b.load>=2){
 if(!w.phase&&w.time>30&&w.time>=(w.openAt||0)&&c.Elders>=12&&c.Guild>=6){
 b.load-=2;c.Guild-=6;b.purse+=6;b.deals++;w.trade++;w.owner=b.name;w.phase=1;w.clock=5
 record(w,b.name+' won the guild order for 6 crowns.');w.news=b.name+' won the guild order';w.newsUntil=w.time+4
 }else if(i<8){
 let rival=w.bots.find(t=>t.name===w.owner)
 if(w.phase&&rival&&b.lastRival!==w.owner&&b!==rival){link(b,rival,-1);b.lastRival=w.owner}
 let buyer=w.bots.slice(8).find(t=>!t.interrupt&&t.purse>=4&&(b.affinity[t.name]||0)>-3&&dist(t,b)<4)
 if(buyer){link(buyer,b,1);buyer.load+=2;buyer.purse-=4;b.load-=2;b.purse+=4;b.deals++;buyer.deals++;record(w,buyer.name+' bought two supplies from '+b.name+' for 4.')}
 }
 }
 if(job==='Building'&&b.purse>=6){b.works++;b.purse-=6;fund(w,b.name,record);animate('hammer',1.4);continue}
 if(job==='Resting'){b.energy=100;b.task='Asleep';b.wait=8+i;continue}
 if(job==='Eating'&&b.purse>0){b.purse--;c.Elders++;b.energy=90;b.task='At lunch';b.wait=4;continue}
 if(job==='Trading'&&b.load>=2&&c.Elders>=5){
 b.load-=2;b.purse+=5;c.Elders-=5;b.deals++;w.trade++;record(w,b.name+' supplied the watch for 5 crowns.')
 }
 if(b.purse>=6&&(i<8||b.purse>=10)){go(b,'Building',[0,-12]);continue}
 let shop=w.shops.find(s=>s.owner===b.name)
 if(shop&&w.time>(b.shift||0)){go(b,'Tending shop',[shop.x,shop.z+1]);b.shift=w.time+58;continue}
 if(job==='Tending shop'){b.task='Serving customers';b.wait=9;continue}
 if(b.energy<12||(hour(w)>21||hour(w)<5)&&b.energy<65){go(b,'Resting',homes[b.home]);continue}
 if(b.energy<34&&b.purse&&w.stage){go(b,'Eating',[-5,5]);continue}
 if(i>=8){
 if(b.load>=2){go(b,'Trading',[21,14]);continue}
 if(b.purse<2&&c.Elders>15){b.purse+=4;c.Elders-=4;record(w,b.name+' took a 4 crown watch advance.')}
 go(b,'Buying ore',[-8+(i-8)*1.6,-.3]);b.wait=1.7;continue
 }
 if(b.load>=2){go(b,'Selling',[-9+i*.35,-1]);b.wait=1.6+Math.random()*2;continue}
 if((i===4||i===6)&&Math.random()<.65){
 let choices=w.foes.map((f,j)=>({f,j})).filter(({f})=>!f.dead&&f.max===3&&!Object.values(w.players).some(p=>dist(p,f)<5))
 let hit=choices.sort((a,c)=>dist(a.f,b)-dist(c.f,b))[0]
 if(hit){go(b,'Hunting',[hit.f.x,hit.f.z],hit.j);continue}
 }
 let options=mines.map((m,j)=>({m,j,cost:dist(b,point(m))+Math.random()*12+(w.bots.some(t=>t.task==='Mining'&&t.ix===j)?23:0)})).filter(({j})=>!w.stock[j]&&(w.time>25||j>1))
 let ore=options.sort((a,b)=>a.cost-b.cost)[0]
 if(ore)go(b,'Mining',ore.m,ore.j)
 else{go(b,'Looking for work',[i*2-8,4]);b.wait=2}
 }
}

// The most strained pair visits the inn. A peaceful village can keep the peace.
function evening(w){
 const day=Math.floor((w.time+72)/216),h=hour(w)
 if(h<17||h>=23||w.brawl?.day===day)return
 let pair=[0,2],low=0
 for(const i of [0,1,2,4,5,6,8,9])for(const j of [0,1,2,4,5,6,8,9]){
 const score=w.bots[i].affinity[w.bots[j].name]||0
 if(i<j&&score<low){low=score;pair=[i,j]}
 }
 if(!low&&day===0)link(w.bots[0],w.bots[2],-1)
 else if(!low){w.brawl={day,over:true};return}
 w.brawl={day,pair}
 w.news=pair.map(i=>w.bots[i].name).join(' and ')+' are heading to Stillwater Inn. Bring a rune.';w.newsUntil=w.time+7
}
function indoors(w,b,i,dt){
 const dispute=w.brawl,slot=dispute?.pair?.indexOf(i)??-1,h=hour(w)
 const night=h>=23||h<4
 const tavern=slot>=0&&!dispute.over&&h>=17&&h<23
 const room=tavern?2:night&&i!==3&&i!==7?b.home:null
 if(b.inRoom!=null&&b.inRoom!==room){
 const [x,z]=homes[b.inRoom]
 Object.assign(b,{x,z,task:'Leaving',wait:0,path:[],act:'',moving:1})
 delete b.inRoom
 }
 if(room==null)return false
 if(b.inRoom==null){
 const task=tavern?'Heading to Stillwater':'Walking home'
 if(b.task!==task)go(b,task,homes[room])
 if(walk(b,dt,i))return true
 if(dist(b,point(homes[room]))>1){b.task='Retrying';return false}
 b.inRoom=room;b.x=houses[room][0]+(tavern?(slot?1:-1):i%2?1:-1)*.93
 b.z=houses[room][1]+.72;b.moving=0;b.yaw=b.x>houses[room][0]?-Math.PI/2:Math.PI/2
 }
 if(!tavern){b.task='Asleep';b.energy=100;return true}
 const rival=w.bots[dispute.pair[1-slot]]
 b.task='Waiting for '+rival.name
 if(rival.inRoom!==2)return true
 dispute.fight??=w.time
 const elapsed=w.time-dispute.fight
 b.task='Brawling'
 if(elapsed>22){
 dispute.over=true;link(b,rival,-1)
 const loser=b.vital<rival.vital?b:rival
 loser.vital=Math.max(1,loser.vital-2);loser.wait=5
 w.news=loser.name+' left the inn bruised.';w.newsUntil=w.time+5;return true
 }
 if(Math.floor(elapsed/1.5)%2===slot&&!(dispute.next>w.time)){
 dispute.next=w.time+1.35;b.act='attack0';b.left=b.duration=.65;rival.flinch=w.time+.34
 rival.vital=Math.max(1,rival.vital-1)
 b.bark=slot?'I earned that contract!':'You undercut me again!';b.barkUntil=w.time+1.35
 }
 return true
}
