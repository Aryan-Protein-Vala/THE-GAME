import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id), scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.08,190),r=new T.WebGLRenderer({antialias:true})
document.body.prepend(r.domElement)
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,1.45));r.setSize(innerWidth,innerHeight)};onresize()
scene.background=new T.Color(0xa5dbe7);scene.fog=new T.FogExp2(0xffebc8,.018)
scene.add(new T.HemisphereLight(0xfffaff,0xc1b7c4,1.78))
let sun=new T.DirectionalLight(0xffebbb,2.18);sun.position.set(22,36,17);scene.add(sun);r.shadowMap.enabled=true;sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,far:110});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035
const group=(p=scene,x=0,y=0,z=0)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g},land=group(),cube=new T.BoxGeometry(),cone=new T.ConeGeometry(1,1,7),rock=new T.DodecahedronGeometry(),mats={}
function shape(p,c,x,y,z,w,h,d,geo=cube,rot=0){
 let m=new T.Mesh(geo,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:true}));p.add(m);m.scale.set(w,h,d);m.position.set(x,y,z);m.rotation.z=rot;m.castShadow=m.receiveShadow=true;return m}
let seed=15,rand=()=> (seed=seed*16807%2147483647)/2147483647
const wood=0x613c30,gold=0xe9aa43,slate=0x364656,cream=0xffdfa1
shape(land,0x80ab54,0,-.31,0,64,.6,64)
shape(land,0x43b5bc,0,-.72,0,185,.3,185)
let blocks=[]
function house(x,z,c,s=1){
 let g=group(land,x,0,z);g.scale.setScalar(s);blocks.push([x,z,2.6*s,1.96*s])
 shape(g,cream,0,1.55,0,4.8,3.1,3.6)
 for(let j of [-1,1]){
 shape(g,c,j*1.44,3.94,0,3.65,.32,4.6,cube,-j*.63)
 shape(g,wood,j*1.44,3.85,2.27,3.65,.28,.22,cube,-j*.63)
 for(let i of [1,2.3])shape(g,wood,i*j,1.55,1.82,.16,3.1,.16)
 shape(g,slate,j*1.62,1.7,1.86,.87,1.14,.15)
 for(let k of [-1,1])shape(g,0xffbf4f,j*1.62+k*.19,1.7,1.96,.3,.92,.1)
 }
 shape(g,cream,0,3.1,0,3.36,3.36,3.58,cube,.785)
 shape(g,wood,0,3,1.87,5,.23,.2);shape(g,wood,0,1,1.86,1.46,2.15,.2)
 shape(g,gold,.43,1,2,.14,.14,.1);shape(g,slate,1.74,4,-.74,.68,2.6,.7)
 shape(g,c,0,3.84,1.95,.86,1.45,.1);shape(g,gold,0,3.91,2.03,.41,.41,.07,cube,.785)
}
house(-8,-4,0x296579);house(8,-4,0xad4731);house(0,-13,0x644578,1.23)
for(let i of [-1,1]){house(i*19,-16,0xb55530,.84);house(i*23,-8,0x42667c,.73)}
for(let i of [-1,1])shape(land,0xd6b575,0,0,0,i<0?3:46,.022,i<0?42:3)
for(let x of [-8,8])shape(land,0xd6b575,x,.01,-1,2,.02,3)
for(let i=0;i<85;i++){let a=i*2.4,d=50+rand()*30,h=10+rand()*27;shape(land,0x587988,Math.sin(a)*d,-2,Math.cos(a)*d,15,h*2,15,cone);shape(land,0xfff7e4,Math.sin(a)*d,h*.73-2,Math.cos(a)*d,4.15,h*.55,4.15,cone)}
for(let i=0;i<2900;i++){
 let x=rand()*63-31.5,z=rand()*63-31.5,s=.6+rand()
 if(Math.abs(x)<2||Math.abs(z)<2||blocks.some(([a,b,w,d])=>Math.abs(x-a)<w+1&&Math.abs(z-b)<d+1))continue
 if(i<490&&(Math.abs(x)>25||Math.abs(z)>23||Math.abs(x)>12&&z<-19)){
 shape(land,wood,x,s,z,.39,2*s,.39)
 for(let j=0;j<3;j++)shape(land,[0x17574c,0x257459,0x42905d][j],x,(2+j*1.08)*s,z,(1.75-.32*j)*s,2.9*s,(1.75-.32*j)*s,cone)
 }else if(i%8==0){shape(land,0x528343,x,.18,z,.05,.36,.05);shape(land,i%16?0xffce45:0xfff4d7,x,.39,z,.17,.15,.17)}
 else shape(land,i%2?0x98bb51:0x689743,x,.09,z,.095,.29*s,.08,cube,rand()-.5)
}
// Batch scenery for integrated graphics
land.updateMatrixWorld();let geos=[]
land.traverse(m=>{if(!m.isMesh)return;let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);let colors=new Float32Array(g.attributes.position.count*3);for(let i=0;i<colors.length;i+=3)m.material.color.toArray(colors,i);g.setAttribute('color',new T.BufferAttribute(colors,3));geos.push(g)})
let terrain=new T.Mesh(mergeGeometries(geos),new T.MeshStandardMaterial({vertexColors:true,flatShading:true}));terrain.receiveShadow=terrain.castShadow=true;scene.remove(land);scene.add(terrain);geos=[]
const races=['Human','Elf','Beast','Dwarf'],robes=[0x24699a,0x228468,0xa33b31,0xb56927]
function actor(k,color=robes[k]){
 let g=group(),skin=[0xc48459,0xeabc8c,0xae6935,0xd28a58][k],hair=[0x462a26,0xfad987,0x55322a,0x943722][k]
 if(k==3)g.scale.set(1.14,.84,1.14)
 g.legs=[-1,1].map(j=>{let l=group(g,j*.177,.67,0);shape(l,slate,0,-.3,0,.29,.55,.34);shape(l,wood,0,-.54,.03,.32,.26,.46);return l})
 shape(g,color,0,1,0,.73,.78,.48);shape(g,color,0,.91,-.29,.84,1.16,.14).rotation.x=.2
 shape(g,wood,0,.84,0,.79,.15,.53);shape(g,gold,0,.84,.29,.2,.16,.06)
 shape(g,skin,0,1.72,0,.77,.72,.68);shape(g,hair,0,2.06,-.05,.86,.24,.8)
 shape(g,hair,-.21,1.94,.36,.48,.17,.1,cube,.18)
 for(let j of [-1,1]){
 shape(g,hair,j*.37,1.89,-.1,.14,.34,.65)
 shape(g,0x172124,j*.18,1.7,.35,.082,.13,.04)
 shape(g,wood,j*.18,1.824,.36,.16,.044,.04,cube,j*.14)
 if(k==1)shape(g,skin,j*.48,1.76,0,.36,.14,.18,cube,j*.52)
 if(k==2)shape(g,skin,j*.31,2.21,0,.2,.44,.23,cone)
 shape(g,color,j*.5,1.1,0,.27,.49,.4);shape(g,skin,j*.5,.85,0,.25,.25,.32)
 shape(g,slate,j*.48,1.34,0,.37,.22,.53);shape(g,gold,j*.48,1.24,0,.39,.06,.54)
 }
 if(k==3)shape(g,hair,0,1.34,.36,.71,.5,.24)
 if(k==2)shape(g,cream,0,1.51,.4,.39,.22,.18)
 shape(g,gold,0,1.32,.29,.21,.21,.08,cube,.785)
 let sword=g.sword=group(g,-.53,.88,.2);sword.rotation.z=.52
 shape(sword,gold,0,.2,0,.52,.09,.14);shape(sword,0xd5f6ff,0,.78,0,.16,1.12,.08);shape(sword,0xe5fcff,0,1.43,0,.11,.2,.07,cone)
 return g
}
const places={Guild:[-8,-1.45],Smith:[8,-1.45],Elder:[0,-9.7],Guard:[13,4]}
const npcs=Object.values(places).map(([x,z],i)=>{let g=actor([1,3,0,2][i],[0x1a827a,0x80291e,0x7b518d,0x375d89][i]);g.position.set(x,0,z);return g})
let nodes=[],enemies=[],buildings=[]
for(let [x,z] of [[-6,7],[6,9],[-12,13],[15,10],[-19,-5],[21,5],[-6,-19],[11,-15],[3,19],[-15,3]]){
 let g=group(scene,x,0,z);shape(g,slate,0,.15,0,.92,.55,.78,rock)
 for(let j of [-1,0,1])shape(g,0x42f5f5,j*.38,.78,0,.25,j?.84:1.35,.25,cone,-j*.37)
 let gem=shape(g,0x65ffff,0,1.88,0,.32,.32,.32,cube,.785)
 nodes.push({x,z,g,gem})
}
for(let [x,z] of [[-10,10],[13,13],[-19,8],[7,-20]]){
 let g=group(scene,x,0,z);shape(g,0x6d398c,0,.58,0,.92,.76,.8,rock)
 for(let j of [-1,1]){shape(g,cream,j*.46,1.23,0,.18,.63,.18,cone,-j*.33);shape(g,0xff923f,j*.23,.75,.71,.25,.12,.08,cube,j*.3)}
 enemies.push({x,z,g})
}
for(let i=0;i<3;i++){
 let g=group(scene,[-5,5,0][i],0,[-6,-6,2.8][i]);buildings.push(g)
 if(i<2){
 for(let j of [-1,1])shape(g,wood,j*1.23,1.36,0,.16,2.72,.16)
 for(let j=-3;j<=3;j++)shape(g,j%2?cream:i?0xbe4c33:0x27758d,j*.45,2.56,0,.45,.21,2.3).rotation.x=.19
 shape(g,wood,0,.6,0,2.6,1.2,.89)
 for(let j=-2;j<=2;j++)shape(g,i?gold:0xabd24b,j*.44,1.34,0,.24,.23,.25,rock)
 }else{shape(g,slate,0,.25,0,1.5,.5,1.5);shape(g,gold,0,1.74,0,.44,3,.44);shape(g,0x50ffef,0,3.65,0,.66,.92,.66,rock)}
}
const key='alderfall-v1',fresh=k=>({k,x:0,z:6,hp:5,ore:0,runes:0,t:0,stage:0,phase:0,timer:0,coins:{Elders:60,Guild:12,Smith:18,Hero:0,You:0},log:['Elders issue 90 crowns • 12 to Guild, 18 to Smith'],cool:[],dead:[],hits:[],deeds:0})
let saved=JSON.parse(localStorage.getItem(key)||'null'),s,player,playing=false,keys={},zoom=1,attack=0,hurt=0,notice=0,near,goal,labels=[],walk=0
function choose(k){
 if(player)scene.remove(player);s=saved?.k===k?saved:fresh(k);player=actor(k)
 $('choices').innerHTML=races.map((v,i)=>'<button class="'+(i===k?'on':'')+'"><i>'+['✧','☽','♢','⚒'][i]+'</i>'+v+'</button>').join('')
 Array.from($('choices').children).forEach((b,i)=>b.onclick=()=>choose(i))
 $('trait').textContent=['Roadborn  ·  Run 20% faster','Rune sight  ·  Gather from farther away','Wild strength  ·  Defeat wisps in one hit','Stonecraft  ·  Mine double ore'][k]
 $('enter').innerHTML=(s===saved?'Continue in Alderfall':'Enter Alderfall')+'<span>⟶</span>'
}
choose(saved?.k??0)
function save(){if(playing)localStorage.setItem(key,JSON.stringify(s))}
onpagehide=save;setInterval(save,1500)
$('enter').onclick=()=>{if(saved&&saved!==s&&!confirm('Start a new character and replace your saved realm?'))return;playing=true;$('intro').hidden=true;$('hud').hidden=false;save();update()}
const dist=(x,z)=>Math.hypot(s.x-x,s.z-z)
function say(msg){$('toast').textContent=msg;notice=3}
function pay(a,b,n,reason){
 if(s.coins[a]<n)throw Error('Insufficient funds')
 s.coins[a]-=n;s.coins[b]+=n;s.log.unshift(a+' → '+b+'　'+n+' ♢　'+reason);s.log.length=Math.min(s.log.length,14)
}
function phase(n,t){s.phase=n;s.timer=t;save()}
function production(dt){
 s.timer-=dt
 if(s.phase===1&&s.timer<=0){pay('Smith','Guild',9,'Rune ore');phase(2,7);say('The smith bought your materials. Help at the forge or let him work.')}
 if(s.phase===2&&s.timer<=0){pay('Elders','Hero',12,'Patrol budget');pay('Hero','Smith',12,'Runeblade');phase(3,5);say('The hero bought a runeblade and left on patrol.')}
 if(s.phase===3&&s.timer<=0){for(let a of ['Guild','Smith'])pay(a,'Elders',3,'Village duty');s.deeds++;phase(0,0);say('Patrol complete • The guild is taking orders again.')}
 let guard=npcs[3],f=s.phase===3?Math.sin(Math.PI*s.timer/5):0
 guard.position.set(13+f*9,0,4+f*5);guard.rotation.y=f?1:0
}
function modal(win=false){
 keys={};$('modal').hidden=false
 $('modal').innerHTML='<small>Alderfall　 /　 '+(win?'Age I complete':'Public accounts')+'</small><h2>'+(win?'The beacon burns':'Realm ledger')+'</h2><p>'+(win?'Your deliveries raised two market stalls and lit the village beacon. Keep trading or start a new realm.':'The elders issued 90 crowns. Each order pays you 6. The smith buys the bundle for 9 and sells a blade for 12. Both shops return 3 in duties after patrol. Your contributions fund the next patrol.')+'</p><small>Balances　 ·　 '+Object.values(s.coins).reduce((a,b)=>a+b)+' crowns</small><p>'+Object.entries(s.coins).map(([k,v])=>k+' '+v).join('　')+'</p><small>Chronicle　 /　 Newest first</small><div id=log>'+s.log.slice(0,8).join('<br>')+'</div><button class=gold id=close>Keep exploring</button> <button id=again>New realm</button>'
 $('close').onclick=()=>{$('modal').hidden=true}
 $('again').onclick=()=>{if(confirm('Replace your local village and character with a new realm?')){playing=false;localStorage.removeItem(key);location.reload()}}
}
$('book').onclick=()=>modal()
function update(){
 let targets=[]
 function add(name,x,z,action,fn,range=3){targets.push({name,x,z,action,fn,d:dist(x,z),range})}
 nodes.forEach(({x,z,g},i)=>{
 g.visible=!(s.cool[i]>s.t)
 if(g.visible)add('Rune ore',x,z,'Mine rune ore',()=>{s.ore+=s.k===3?2:1;s.runes++;s.cool[i]=s.t+22;say('+'+(s.k===3?2:1)+' ore　+1 rune')},s.k===1?5:2.7)
 })
 add('Guild',...places.Guild,s.coins.Elders<12?'Treasury low • Fund the elder':s.phase?'Order in progress':s.ore>=2&&s.runes?'Sell 2 ore + 1 rune　+6 ♢':'Need 2 ore + 1 rune',()=>{
 if(s.coins.Elders<12||s.phase||s.ore<2||!s.runes)return
 s.ore-=2;s.runes--;pay('Guild','You',6,'Materials');phase(1,4);say('Earned 6 crowns • The guild is shipping your bundle.')
 })
 add('Smith',...places.Smith,s.phase===2?'Hammer the blade':'Inspect forge',()=>{if(s.phase===2){s.timer=0;s.log.unshift('You helped forge a runeblade');s.deeds++}else say('The smith needs a shipment from the guild.')})
 add('Elder',...places.Elder,s.coins.You>=6?'Contribute 6 ♢':'Ask about work',()=>{
 if(s.coins.You<6)return say('Mine two cyan outcrops and sell a bundle at the guild.')
 pay('You','Elders',6,'Public works');s.stage++;s.deeds++;say(['Food stall built','Tool stall built','Beacon lit'][s.stage-1]||'Patrol funded');save();if(s.stage===3)modal(true)
 })
 add('Hero',npcs[3].position.x,npcs[3].position.z,'Talk to hero',()=>say('Strike purple wisps with Space for extra runes.'))
 buildings.forEach((g,i)=>g.visible=s.stage>i)
 let find=n=>targets.find(a=>a.name===n)
 goal=s.coins.You>=6?find('Elder'):s.ore>=2&&s.runes?find('Guild'):targets.filter(a=>a.name==='Rune ore').sort((a,b)=>a.d-b.d)[0]||find('Guild')
 near=targets.filter(a=>a.d<a.range).sort((a,b)=>a.d-b.d)[0]
 $('action').textContent=near?'E　 '+near.action:''
 let angle=Math.atan2(goal.x-s.x,s.z-goal.z)
 $('stats').innerHTML='<small>'+races[s.k]+'　·　Lv '+Math.floor(s.deeds/2)+'　·　'+'♥'.repeat(s.hp)+'</small><b>♢ '+s.coins.You+'</b>　'+s.ore+' ore　 '+s.runes+' runes'
 $('task').innerHTML='<small>'+(s.stage>=3?'Free roam':'Light the beacon　 '+s.stage+' / 3')+'</small><h2 style="font-size:21px"><span style="display:inline-block;transform:rotate('+angle+'rad)">↑</span> '+({Elder:'Fund the village',Guild:'Visit the guild','Rune ore':'Gather rune ore'}[goal.name])+' · '+Math.round(goal.d)+'m</h2>'+(['Guild needs 2 ore + 1 rune','Guild → Smith · Delivering','Smith · Forging runeblade','Hero · On patrol'][s.phase])+(s.phase?'　'+Math.ceil(s.timer)+'s':'')
 labels.forEach(l=>l.hidden=true)
 let i=0
 for(let a of targets){
 if(a!==goal&&(a.d>15||a.name==='Rune ore'&&a!==near))continue
 let p=new T.Vector3(a.x,2.85,a.z).project(cam)
 if(p.z>1||p.y>.64||p.y<-.66)continue
 let el=labels[i]??= $('labels').appendChild(document.createElement('div'));i++;el.hidden=false;el.className='tag'+(goal===a?' target':'');el.textContent=(goal===a?'◆ ':'')+a.name;el.style.left=(1+p.x)*50+'%';el.style.top=(1-p.y)*50+'%'
 }
}
function interact(){if(playing&&$('modal').hidden){near?.fn();update();save()}}
$('action').onclick=interact
onkeydown=e=>{
 if(!playing||e.repeat)return
 if(e.code==='KeyL'||e.code==='Escape'){if(!$('modal').hidden)$('modal').hidden=true;else modal();return}
 if(!$('modal').hidden)return
 keys[e.code]=true
 if(e.code==='KeyE')interact()
 if(e.code==='Space'&&attack<=0){
 e.preventDefault();attack=.42
 enemies.forEach(({g},i)=>{if(g.visible&&dist(g.position.x,g.position.z)<3.1){
 s.hits[i]=(s.hits[i]||0)+1
 if(s.hits[i]>=2||s.k===2){s.hits[i]=0;s.dead[i]=s.t+26;s.runes++;s.deeds++;say('Wisp defeated　+1 rune')}else say('Wisp wounded • Strike again')
 }})
 }
}
onkeyup=e=>keys[e.code]=false;onblur=()=>keys={};onwheel=e=>zoom=T.MathUtils.clamp(zoom+e.deltaY*.001,.68,1.65)
let last=performance.now(),ui=0
function frame(now){
 let dt=Math.min((now-last)/1000,.08),t=now/1000;last=now
 if(!playing){
 player.position.set(0,0,6);player.rotation.y=-.43+Math.sin(t*.6)*.15
 cam.position.set(.35,1.65,9.85);cam.lookAt(-1.42,1.06,6);cam.rotateY(-.06)
 }else if($('modal').hidden){
 s.t+=dt;attack-=dt;hurt-=dt;notice-=dt;if(notice<0)$('toast').textContent=''
 let x=(+!!keys.KeyD)-(+!!keys.KeyA),z=(+!!keys.KeyS)-(+!!keys.KeyW),v=(keys.ShiftLeft||keys.ShiftRight?8:4.7)*(s.k===0?1.2:1)*dt/(Math.hypot(x,z)||1)
 function pass(x,z){return Math.max(Math.abs(x),Math.abs(z))<31.6&&!blocks.some(([a,b,w,d])=>Math.abs(a-x)<w+.22&&Math.abs(b-z)<d+.22)}
 if(pass(s.x+x*v,s.z))s.x+=x*v;if(pass(s.x,s.z+z*v))s.z+=z*v
 if(x||z){player.rotation.y=Math.atan2(x,z);walk+=v*2.6}else walk=0
 player.position.set(s.x,Math.abs(Math.sin(walk))*.09,s.z);player.legs.forEach((l,i)=>l.rotation.x=Math.sin(walk)*(i?1:-1)*.66)
 player.sword.rotation.x=attack>0?Math.sin(attack*7.48)*1.85:0
 enemies.forEach(({x,z,g},i)=>{
 g.visible=!(s.dead[i]>s.t);if(!g.visible)return
 let p=g.position,d=dist(p.x,p.z),chase=d<5&&dist(x,z)<7
 p.x+=((chase?s.x:x)-p.x)*dt*.73;p.z+=((chase?s.z:z)-p.z)*dt*.73;p.y=.15+.14*Math.sin(t*5);g.rotation.y=Math.atan2(s.x-p.x,s.z-p.z)
 if(d<1.4&&hurt<=0){s.hp--;hurt=1.5;say('Wisp hit!　Space to strike');if(!s.hp){s.x=0;s.z=1;s.hp=5;say('Rescued by the guard • Bag intact')}}
 })
 production(dt);cam.position.set(s.x,10*zoom,s.z+10*zoom);cam.lookAt(s.x,0,s.z-1.4);cam.updateMatrixWorld()
 if((ui-=dt)<=0){update();ui=.08}
 }
 nodes.forEach(n=>n.gem.rotation.y=t*2);r.render(scene,cam);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
