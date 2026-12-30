import {decode} from '@msgpack/msgpack'
import {hear,leaveAudio,audioLabel,voicePanel} from './voice.js'
import {plots} from './items.mjs'
import {chronicle} from './chronicle.js'
import {danger,portal} from './frontier.mjs'
import {groundY} from './map.mjs'
import {accountMenu} from './login.js'
import {touchControls} from './touch.js'
import {sheet,status} from './smith-ui.js'
import {anvil,exchange} from './hearth.mjs'
import {oathEffects} from './oath.js'
import {interactions,journal,nearby} from './social-ui.js'
import {allies,finale,people,goods,relation,maxHP,init} from './bonds.mjs'
import {inside,rooms,streetAction,desk,remark} from './street.mjs'
import {houses} from './map.mjs'
import {skills} from './stats.mjs'
import {roles} from './roles.mjs'
import {regalia,carryPose} from './regalia.js'
import {wolf} from './wolf.js'
import {hour,projects} from './society.mjs'
import {awakening} from './intro.js'
import {sound,activate,ambience} from './effects.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {apply} from './wire.mjs'
const models=OFFLINE?require('./models.json'):KIN_PATHS
import {realm,join,step,focus,races,dist,clear,sites,mines} from './realm.mjs'
import {valley,group,wisp} from './valley.js'
const $=id=>document.getElementById(id),scene=new T.Scene(),cam=new T.PerspectiveCamera(53,1,.08,260),r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
document.body.prepend(r.domElement);r.shadowMap.enabled=!matchMedia('(pointer:coarse)').matches;r.shadowMap.type=T.PCFSoftShadowMap
window.onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1:1.35));r.setSize(innerWidth,innerHeight)};onresize()
let scenery=valley(scene),oaths=oathEffects(scene)
const key='alderfall-age2',saved=JSON.parse(localStorage.getItem(key)||'null')
let k=saved?.players.You.k??2,w=realm(),id='You',playing=false,online=false,ws,keys={},pending='',yaw=0,pitch=.31,zoom=5.6,drag=false,stage=0,paused=false
let personalKeys=[]
let stepTime=0,oldCoins=0,oldHp=6,rigs=[],avatars=new Map(),preview,labels=[],sparks=[],time=0,last=0,ui=0,tick=0,shake=0
import {props,guide,hints} from './field.js'
import {objective,obstacle,held,progress,units,orders} from './district.mjs'
const renderProps=props(scene,burst,sound)
let arrival=-100
function skipArrival(){arrival=-100;$('arrival').hidden=true}
function field(){
 if(!playing||contact||!$('modal').hidden)return
 skipArrival();keys={};paused=!online
 if(document.pointerLockElement)document.exitPointerLock()
 guide(w,w.players[id],a=>{track='';pending=a},dismiss)
}
$('fieldOpen').onclick=field
$('fieldBar').onpointerdown=e=>{
 const a=e.target.closest('[data-do]')?.dataset.do
 if(a&&!contact&&$('modal').hidden)pending=a
}
const mobs=w.foes.map((f,i)=>wisp(scene,f.max>3,i))
const warnings=mobs.map(()=>{
 let m=new T.Mesh(new T.RingGeometry(.91,1,54),new T.MeshBasicMaterial({color:0xff4f31,side:T.DoubleSide,transparent:true,opacity:.85,depthWrite:false}))
 m.rotation.x=-Math.PI/2;scene.add(m);return m
})
const clips={social:'Interact',recoil:'Hit_A',attack0:'1H_Melee_Attack_Slice_Diagonal',attack1:'1H_Melee_Attack_Slice_Horizontal',attack2:'1H_Melee_Attack_Chop',roll:'Dodge_Forward',mine:'1H_Melee_Attack_Chop',hammer:'1H_Melee_Attack_Chop',use:'Interact',walk:'Walking_A',run:'Running_A',idle:'Idle'}
function actor(i,npc=false){
 let root=group(scene),rig=clone(rigs[i].scene);root.add(rig)
 let mix=new T.AnimationMixer(rig),actions={}
 for(let [key,name] of Object.entries(clips)){
 const motion=i===1&&key.startsWith('attack')?'Interact':i===3&&key.startsWith('attack')?'1H_Melee_Attack_Chop':name
 let clip=rigs[i].animations.find(a=>a.name===motion);if(clip)actions[key]=mix.clipAction(clip.clone())
 }
 let slot,weapon
 rig.traverse(m=>{
 if(m.name==='handslotr'||m.name==='handslot_r')slot=m
 if(!m.isMesh)return
 m.castShadow=m.receiveShadow=true
 if(!m.isSkinnedMesh){m.visible=m.name.endsWith('_Cape')||(!npc&&m.name==='Knight_Helmet');if(m.name==='1H_Sword')weapon=m}
 })
 const kit=regalia(rig,i,npc),carry=carryPose(rig)
 if(weapon){weapon.material=weapon.material.clone();weapon.visible=!npc;weapon.castShadow=true}
 const wag=i===2?wolf(rig):null
 let ward=new T.Mesh(new T.TorusGeometry(.94,.046,6,44),new T.MeshBasicMaterial({color:0x70fafa,transparent:true,opacity:.84}))
 root.add(ward);ward.position.set(0,1,.54)
 let sack=new T.Mesh(new T.DodecahedronGeometry(.32),new T.MeshStandardMaterial({color:0xbb7835,flatShading:true}))
 root.add(sack);sack.position.set(.29,.93,-.41)
 let pick=group(slot||root)
 function part(c,x,y,z,a,b,d){let m=new T.Mesh(new T.BoxGeometry(a,b,d),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);pick.add(m)}
 part(0x70472c,0,.33,0,.066,1.05,.066);part(0xb0c9de,0,.8,0,.74,.16,.14)
 if(weapon&&slot){pick.position.copy(weapon.position);pick.quaternion.copy(weapon.quaternion)};pick.visible=false
 let trail=new T.Mesh(new T.RingGeometry(1.75,1.91,36,1,.12,2.37),new T.MeshBasicMaterial({color:0xffeea9,transparent:true,side:T.DoubleSide,depthWrite:false}));root.add(trail);trail.position.y=1.07;trail.visible=false
 rig.scale.set(...[[1,1,1],[1,1.04,1],[1.1,1.11,1.1],[1.16,.82,1.16]][i])
 return {root,run(p,dt){
 rig.rotation.x=p.grounded===false?-.16:p.sneaking?.24:0
 rig.position.y=p.sneaking?-.19:0
 wag?.(time,p.moving);ward.visible=p.act==='parry'&&p.left>.24;sack.visible=!!p.load
 let a=p.act||(p.moving===2?'run':p.moving?'walk':'idle'),next=actions[a]||actions.idle
 if(next!==this.current||p.left>this.prev+.1){
 this.current?.fadeOut(.105);next.reset().fadeIn(.085).play()
 if(p.act&&a!=='parry'){next.setLoop(T.LoopOnce,1);next.clampWhenFinished=true;next.setDuration(p.duration)}
 this.current=next
 }
 this.prev=p.left;mix.update(dt);kit(p,time);if(p.carrying)carry()
 if(weapon?.material?.emissive)weapon.material.emissive.setHex(p.blade?.dur?[0x211200,0x005522,0x0035bd,0x7108c9,0xb75504,0xf0a326][p.blade.tier]:0)
 pick.visible=i!==3&&(a==='mine'||a==='hammer');if(weapon)weapon.visible=!npc&&!p.carrying&&!pick.visible&&a!=='use'
 let v=1-p.left/p.duration
 trail.material.color.setHex([0xffeea9,0x65eeff,0xff7631,0xffb234][i]);trail.visible=i!==1&&a.startsWith('attack')&&v>.25&&v<.8
 if(trail.visible){trail.rotation.set(Math.PI/2+.33*(p.combo===0?1:-1),0,-v*3.8);trail.material.opacity=Math.sin((v-.25)/.55*Math.PI)*.74}
 if(i!==1&&p.hit&&!this.didHit&&a!=='roll'&&a!=='use'&&a!=='social'&&a!=='parry'){
 let point=p.q||{x:p.x+Math.sin(p.yaw)*1.5,z:p.z+Math.cos(p.yaw)*1.5}
 burst(point.x,point.z,a==='mine'?0x65ffff:0xffcc63,9)
 }
 this.didHit=p.hit
 }}
}
const sparkGeo=new T.OctahedronGeometry(.068)
function burst(x,z,color,count){
 let mat=new T.MeshBasicMaterial({color})
 for(let i=0;i<count;i++){let m=new T.Mesh(sparkGeo,mat);scene.add(m);m.position.set(x,groundY(x,z)+.88,z);sparks.push({m,v:new T.Vector3(Math.random()*5-2.5,Math.random()*4,Math.random()*5-2.5),life:.47})}
}
function animate(name,p,dt,npc=false){
 let a=avatars.get(name)
 if(!a){a=actor(p.k,npc)
 if(p.job){
 let hue=[...name].reduce((sum,c)=>sum*33+c.charCodeAt(0),0)%360
 a.root.traverse(m=>{
 if(m.isMesh&&/body|cape/i.test(m.name)){
 m.material=m.material.clone()
 m.material.color.setHSL(hue/360,.53,.72)
 }
 })
 if(p.job==='Merchant'||p.job==='Elder'||p.job==='Chronicler'){
 let pin=new T.Mesh(new T.OctahedronGeometry(.085),new T.MeshStandardMaterial({color:0xffc056,emissive:0x7d3f0c}))
 pin.position.set(.15,1.06,.29);a.root.add(pin)
 }
 }
 avatars.set(name,a);a.root.position.set(p.x,p.y??groundY(p.x,p.z),p.z)}
 if(!a.arts&&!p.job){
 a.arts={}
 for(const [name,color] of [['shot',0x95fff7],['bolt',0x86edff],['turret',0xffad4c],['banner',0xf35627]]){
 const m=new T.Mesh(name==='banner'?new T.BoxGeometry(.8,1.5,.09):new T.OctahedronGeometry(name==='bolt'||name==='shot'?.21:.55),new T.MeshBasicMaterial({color}))
 a.arts[name]=m;scene.add(m)
 }
 }
 for(const [key,m] of Object.entries(a.arts||{})){
 const v=p[key];m.visible=v?.until>w.time
 if(m.visible){m.position.set(v.x,groundY(v.x,v.z)+1.1,v.z);m.rotation.y=time}
 }
 let g=a.root,rate=1-Math.exp(-dt*22)
 g.position.lerp(new T.Vector3(p.x,p.y??groundY(p.x,p.z),p.z),rate)
 g.rotation.y+=Math.atan2(Math.sin(p.yaw-g.rotation.y),Math.cos(p.yaw-g.rotation.y))*rate
 rigPose(a,p)
 if(name===id){
 if(p.left>(a.prev||0))sound(p.act==='roll'?'roll':p.act?.startsWith('attack')?'swing':'')
 if(p.hit&&!a.didHit&&['mine','hammer'].includes(p.act))sound('mine')
 if(p.moving&&time>=stepTime){sound('step');stepTime=time+(p.moving===2?.235:.345)}
 if(p.coins!==oldCoins)sound('trade')
 if(p.hp<oldHp){sound('impact');shake=.11}
 oldCoins=p.coins;oldHp=p.hp
 }
 a.run(!p.job&&held(w,name)?{...p,carrying:true}:p,dt)
}
function rigPose(a,p){
 if(a.air&&p.grounded){burst(p.x,p.z,0xdabc8a,5);sound('step')}
 a.air=p.grounded===false
}
function choose(i){
 k=i;if(preview)scene.remove(preview.root);preview=actor(i)
 $('choices').innerHTML=races.map((v,j)=>'<button class="'+(j===i?'on':'')+'"><i>'+['✧','☽','♢','⚒'][j]+'</i>'+v+'</button>').join('')
 Array.from($('choices').children).forEach((b,j)=>b.onclick=()=>choose(j))
 $('trait').innerHTML='<b>'+roles[k].name+'　·　'+roles[k].weapon+'</b><br>'+roles[k].tip
 if(document.body.hasAttribute('data-accounts')){
 $('multi').className='gold';$('enter').className='';$('enter').before($('multi'))
 $('multi').textContent='Join shared village　 ⟶';$('enter').textContent='Play solo'
 return
 }
 $('enter').textContent=(saved?.players.You.k===i?'Continue in Alderfall':'Enter Alderfall')+'　 ⟶'
}
function start(shared){
 activate()
 if(!shared&&saved&&saved.players.You.k!==k&&!confirm('Replace your solo save with a new character?'))return
 if(shared){
 online=true;ws=new WebSocket(location.origin.replace(/^http/,'ws'))
 ws.binaryType='arraybuffer'
 ws.onopen=()=>ws.send(JSON.stringify({k,binary:true,deltas:true,profile:document.body.hasAttribute('data-accounts')?undefined:localStorage.getItem('alder-profile')}))
 ws.onmessage=e=>{let msg=typeof e.data==="string"?JSON.parse(e.data):decode(new Uint8Array(e.data));if(msg.personal){
 const p=w.players[id]
 for(const k of personalKeys)delete p[k]
 personalKeys=Object.keys(msg.personal)
 Object.assign(p,msg.personal);return
 }if(msg.audio){hear(msg,w,id,yaw);return}if(msg.patch){apply(w,msg.patch);for(const [key,row] of Object.entries(msg.rows||{}))Object.assign(w.players[key],row);return}if(msg.profile){if(!localStorage.getItem('alder-profile')||!msg.guest)localStorage.setItem('alder-profile',msg.profile)}else if(msg.id)id=msg.id;else{w=msg.world;if(!playing&&w.players[id])begin()}}
 ws.onclose=e=>{leaveAudio();$('multi').disabled=false;$('enter').disabled=false;$('multi').textContent=(e.reason||'Disconnected')+' • Try again';if(playing){$('modal').hidden=false;$('modal').innerHTML='<h2>Connection lost</h2><button id=restart>Return to title</button>';$('restart').onclick=()=>location.reload()}}
 }else{online=false;if(saved?.players.You.k===k){
 w=saved
 let elapsed=Math.min(600,Math.max(0,(Date.now()-(w.savedAt||Date.now()))/1000)),old=w.stage
 let player=w.players.You;w.players={}
 for(let t=.05;t<=elapsed;t+=.05)step(w,{},.05)
 w.players.You=player
 if(w.stage>old){player.msg='While you were away • '+(w.stage-old)+' projects funded';player.until=w.time+6}
 }else join(w,id,k);begin()}
}
let contact='',track='',opened=0,completed=false
function dismiss(){
 contact='';paused=false;$('social').hidden=true;$('modal').hidden=true;keys={}
}
function meet(){
 let p=w.players[id],b=nearby(w,p)
 if(!b)return directory()
 keys={};contact=b.name;opened=time;paused=!online
 if(online&&ws.readyState===1)ws.send(JSON.stringify({action:'visit:'+people(w).indexOf(b)}))
 interactions(w,p,b,cmd=>pending=cmd,dismiss)
}
function equipment(){
 keys={};paused=!online
 sheet(w,w.players[id],a=>{if(a==='forge'||a==='stall')track=a;else pending=a},dismiss)
}
$('equipment').onclick=equipment
function directory(){
 keys={};paused=!online;journal(w,w.players[id],name=>track=name,dismiss)
}
$('prompt').onclick=()=>{if($('prompt').textContent.startsWith('Z'))pending='rift';else meet()}
$('journal').onclick=directory
let firstAt=-100
function begin(){
 const player=w.players[id]
 if(!player.mined&&!player.kills&&!player.case&&Math.hypot(player.x,player.z-16)<1.5&&!sessionStorage.getItem('arrival')){
 arrival=time;sessionStorage.setItem('arrival','1')
 }
 if(!w.players[id].originDone&&!w.players[id].mined&&!w.players[id].kills)firstAt=w.time
 init(w)
 playing=true;completed=!!w.players[id].covenant;stage=w.stage;scene.remove(preview.root);$('intro').hidden=true;$('hud').hidden=false;ui=0
}
function save(){if(playing&&!online){w.savedAt=Date.now();localStorage.setItem(key,JSON.stringify(w))}}
window.onpagehide=save;setInterval(save,2000)
$('enter').onclick=()=>start(false);$('multi').onclick=()=>accountMenu(()=>{if(playing)return;$('multi').disabled=$('enter').disabled=true;start(true)})
function modal(win=false){
 keys={};paused=!online;$('modal').hidden=false
 $('modal').innerHTML='<small>Alderfall　 /　 '+(online?'Shared village':'Solo village')+'</small><h2>'+(win?'The beacon burns':'Realm ledger')+'</h2><p>'+ (win?'The market and tool stall are open. Explore the wilds or return to the title.':'Deliver 2 ore and 1 rune to the guild. Invest 6 crowns with the elder. Race rivals to fund six projects. Sell spare ore to Moss or Vale with T. Guard with F when the warning ring turns gold.')+'</p><small>'+(90+(w.advanced||0))+' crowns · '+(w.advanced||0)+' treasury advance　 ·　 '+w.trade+' NPC shipments</small><p>'+Object.entries({...w.cash,Offline:w.reserved||0,Exchange:(w.market||[]).reduce((n,s)=>n+s.till,0),Villagers:w.bots.reduce((n,b)=>n+b.purse,0),...Object.fromEntries(Object.entries(w.players).map(([i,p])=>[i,p.coins]))}).map(([a,b])=>a+' '+b).join('　')+'</p><div id=log>'+w.log.slice(0,6).join('<br>')+'</div><button class=gold id=close>Keep exploring</button> <button id=again>'+(online?'Leave village':'New realm')+'</button>'
 let ranks=[...w.bots,...Object.entries(w.players).map(([name,p])=>({...p,name,job:'Adventurer',task:'Exploring',purse:p.coins}))].sort((a,b)=>(b.works-a.works)||(b.kills-a.kills))
 $('log').insertAdjacentHTML('beforebegin','<small>Village standings · '+w.stage+' funded</small><table><thead><tr><th>Resident</th><th>Activity</th><th>Gold</th><th>Builds</th><th>Kills</th></tr></thead><tbody>'+ranks.map(b=>'<tr><td>'+b.name+'</td><td>'+(b.task||b.job)+'</td><td>'+b.purse+'</td><td>'+b.works+'</td><td>'+b.kills+'</td></tr>').join('')+'</tbody></table><small>Recent events</small>')
 $('close').onclick=()=>{paused=false;$('modal').hidden=true}
 if(online&&document.body.hasAttribute('data-accounts')){
 const out=document.createElement('button');out.textContent='Sign out';$('modal').append(out)
 out.onclick=async()=>{const res=await fetch('/account/logout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(res.ok)location.reload();else out.textContent='Sign out failed • Retry'}
 }
 $('again').onclick=()=>{if(online||confirm('Replace your solo village?')){playing=false;if(!online)localStorage.removeItem(key);location.reload()}}
}
$('book').onclick=()=>modal();$('action').onclick=()=>pending=$('action').textContent.startsWith('Z')?'rift':'use'
$('voice').onclick=()=>{if(online&&playing){keys={};voicePanel(ws,w,id,dismiss)}}
function hero(){
 keys={};paused=!online
 chronicle(w,w.players[id],a=>pending=a,dismiss)
}
$('stats').onclick=hero
window.onkeydown=e=>{
 if(!playing||e.repeat)return
 if(arrival>0){skipArrival();if(e.code==='Escape')return}
 if(e.code==='KeyU'){if($('modal').hidden)field();else dismiss();return}
 if(e.code==='Escape'&&!contact&&$('modal').hidden&&!$('origin').hidden&&!w.players[id]?.forge){firstAt=-100;$('origin').hidden=true;return}
 if(contact){if(['Escape','KeyR','Tab'].includes(e.code))dismiss();return}
 if(e.code==='Tab'){e.preventDefault();if($('modal').hidden)directory();else $('close')?.click();return}
 if(e.code==='Escape'&&w.players[id]?.forge&&$('modal').hidden){pending='cancel';return}
 if(['Escape','KeyL'].includes(e.code)){if($('modal').hidden)modal();else $('close')?.click();return}
 if(!$('modal').hidden)return
 keys[e.code]=true
 if(e.code==='Space'){e.preventDefault();pending='jump'}
 if(e.code==='KeyO')r.domElement.requestPointerLock?.()?.catch(()=>{})
 if(e.code==='KeyP')hero()
 if(e.code==='KeyJ')pending=e.shiftKey?'sweep':'lunge'
 if(e.code==='KeyH')pending=held(w,id)?'castoff':'clinch'
 if(e.code==='KeyI')pending='practice'
 if(e.code==='KeyY')pending=$('fieldBar').querySelector('[data-do="ship"],[data-do="turnIn"],[data-do="peace"],[data-do="inspect"]')?.dataset.do||'lift'
 if(/^Digit[789]$/.test(e.code)&&$('fieldBar').querySelector('[data-do=weigh2]')){pending='weigh'+(Number(e.code[5])-5);return}
 if(/^Digit[56]$/.test(e.code))pending='resolve'+(Number(e.code[5])-5)
 if(/^Digit[789]$/.test(e.code))pending='glyph'+(Number(e.code[5])-7)
 if(e.code==='KeyK')pending='sneak'
 if(e.code==='KeyG')pending='steal'
 if(e.code==='KeyZ')pending='rift'
 if(e.code==='Digit4')pending='call'
 if(/^Digit[123]$/.test(e.code))pending='skill'+e.code[5]
 if(e.code==='KeyM')equipment()
 if(e.code==='KeyB')pending='temper'
 if(e.code==='KeyN'&&online)$('voice').click()
 if(e.code==='KeyV')pending='duel'
 if(e.code==='KeyE')pending='use'
 if(e.code==='KeyF')pending='parry'
 if(e.code==='KeyT')pending='trade'
 if(e.code==='KeyR')meet()
 if(e.code==='KeyC')pending='call'
 if(e.code==='KeyX')pending='hurt'
 if(e.code==='KeyQ')pending='roll'
}
window.onkeyup=e=>keys[e.code]=false;window.onblur=()=>{keys={};drag=false}
let moved=0
r.domElement.oncontextmenu=e=>e.preventDefault()
r.domElement.onpointerdown=e=>{if(playing&&arrival>0){skipArrival();return}if(playing&&!contact&&$('modal').hidden){drag=true;moved=0;r.domElement.setPointerCapture(e.pointerId)}}
window.onpointerup=e=>{
 if(drag&&moved<6&&e.pointerType==='mouse'&&!contact&&$('modal').hidden)pending=e.button===2?'parry':'strike'
 drag=false
}
window.onpointermove=e=>{if(drag||document.pointerLockElement){moved+=Math.abs(e.movementX)+Math.abs(e.movementY);yaw+=e.movementX*.006;pitch=T.MathUtils.clamp(pitch+e.movementY*.004,.03,1.12)}}
window.onwheel=e=>{if($('modal').hidden)zoom=T.MathUtils.clamp(zoom+e.deltaY*.004,3,11)}
let stickX=0,stickZ=0,stickRun=false
touchControls($('pad'),(x,z,run)=>{stickX=x;stickZ=z;stickRun=run},cmd=>{
 if(!playing||contact||!$('modal').hidden)return
 if(cmd==='interact')$('action').click()
 else if(cmd==='meet')meet()
 else pending=cmd
})
function input(){
 let x=(+!!keys.KeyD)-(+!!keys.KeyA),z=(+!!keys.KeyS)-(+!!keys.KeyW)
 if(stickX||stickZ){x=stickX;z=stickZ}
 if(contact||!$('modal').hidden)x=z=0
 let u={x:x*Math.cos(yaw)-z*Math.sin(yaw),z:x*Math.sin(yaw)+z*Math.cos(yaw),run:stickRun||keys.ShiftLeft||keys.ShiftRight,action:pending};pending='';return u
}
function radar(p,target){
 let c=$('map').getContext('2d');c.save();c.clearRect(0,0,300,300);c.fillStyle='#132e32eb';c.fillRect(0,0,300,300);c.translate(150,150);c.rotate(-yaw)
 function mark(x,z,r,color){let a=(x-p.x)*5,b=(z-p.z)*5;c.fillStyle=color;c.beginPath();c.arc(a,b,r,0,Math.PI*2);c.fill()}
 c.fillStyle='#53605a';c.fillRect(-175-p.x*5,-10-p.z*5,350,20);c.fillRect(-10-p.x*5,-175-p.z*5,20,350)
 if(w.foes[p.quarry])mark(w.foes[p.quarry].x,w.foes[p.quarry].z,12,'#70ffde')
 sites.forEach(([,x,z])=>mark(x,z,7,'#ffddb1'));mines.forEach(([x,z],i)=>{if(!w.stock[i])mark(x,z,4,'#64e6eb')})
 for(let f of w.foes)if(!f.dead)mark(f.x,f.z,6,'#ff7557')
 for(let b of people(w))mark(b.x,b.z,4,(p.bonds?.[b.name]?.trust||0)<0?'#f26a55':'#dde9bf')
 for(let s of w.shops)mark(s.x,s.z,6,'#e199ff')
 for(let q of Object.values(w.players))if(q!==p)mark(q.x,q.z,6,'#72ff84')
 let scale=Math.min(1,27/(dist(p,target)||1));mark(p.x+(target.x-p.x)*scale,p.z+(target.z-p.z)*scale,10,'#ffbd37')
 c.rotate(yaw);c.fillStyle='white';c.beginPath();c.moveTo(0,-17);c.lineTo(11,11);c.lineTo(0,6);c.lineTo(-11,11);c.fill();c.restore()
}
function hud(p){
 if($('arts').dataset.kin!==String(p.k)){
 $('arts').dataset.kin=p.k
 $('arts').replaceChildren(...skills[p.k].map((skill,i)=>{
 const key=document.createElement('button')
 key.textContent=(i+1)+'　'+skill
 key.onclick=()=>{if(!contact&&$('modal').hidden)pending='skill'+(i+1)}
 return key
 }))
 }
 for(const [i,b] of Array.from($('arts').children).entries())b.disabled=p.cool>w.time||p.mana<[12,24,18][i]
 awakening(p,w.time-firstAt);ambience(p,hour(w),yaw)
 $('voice').hidden=!online
 if(online){$('voice').textContent=audioLabel();$('voice').classList.toggle('hot',audioLabel().includes('MIC'))}
 let {target,here}=focus(w,p)
 let selected=track.startsWith('@')?w.shops.find(s=>s.owner===track.slice(1)):people(w).find(b=>b.name===track)
 if(track==='forge')selected={...anvil,name:'Bram’s forge'}
 if(track==='stall')selected={...exchange,name:'Blade exchange'}
 if(selected)target=selected
 else if(!p.covenant&&allies(p).length>=3)target={name:'North bell',x:0,z:-31}
 const room=inside(p)
 const story=!selected&&!p.riding&&(!p.zone||p.zone==='alderfall')&&!(p.case>=4)&&!p.covenant&&!p.secret&&!p.craft
 if(story){
 if(!p.case)target=mines.map(([x,z],i)=>({x,z,i,name:'Rune ore'})).filter(q=>!w.stock[q.i]).sort((a,b)=>dist(p,a)-dist(p,b))[0]||target
 if(p.case===1||p.case===2){
 const i=p.case===1?1:0
 target={...desk(i),name:rooms[i]}
 if(room!==i)target.z=houses[i][1]+houses[i][2]*3.25
 }
 if(p.case===3)target=w.locals[4]
 }
 const mystery=!selected&&p.zone==='alderfall'&&objective(w,p)
 if(mystery)target=mystery
 radar(p,target)
 let contactable=nearby(w,p)
 $('prompt').textContent=contactable?'R　'+contactable.name+'   ·   '+relation(p.bonds?.[contactable.name]):''
 const zoneLabel=danger(p)?'⚔ OPEN PVP · 40% MATERIAL RISK':p.z<-19?'⚠ OPEN PVP AHEAD':online?'ALDERFALL  •  '+Object.keys(w.players).length+' ONLINE':'A L D E R F A L L'
 $('stats').innerHTML='<small>'+roles[p.k].name+'　 /　 '+(p.secret===2?'Dawnkeeper':'Lv '+(p.level||0))+'</small><br><b>♢ '+p.coins+'</b>　 '+p.ore+' ore　 '+p.runes+' runes　·　'+Math.floor(p.mana??60)+' MP　 P'
 let h=hour(w)
 $('area').textContent=zoneLabel+'  ·  '+String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0')
 $('news').textContent=w.newsUntil>w.time?w.news:p.nextCall>w.time?'Starcall returns in '+Math.ceil(p.nextCall-w.time)+'s':finale(w,p)
 let direction=Math.atan2(target.x-p.x,p.z-target.z)-yaw
 $('task').innerHTML='<small>'+(p.craft===1&&p.secret!==1?'Hidden craft':p.secret===1?'Hidden oath':w.stage>=6?'Patrols funded · '+(w.stage-6):projects[w.stage]+'　'+w.stage+' / 6')+'</small><br><b><span style="display:inline-block;transform:rotate('+direction+'rad)">↑</span> '+(selected?(selected.name||selected.owner+'’s shop'): {Elder:'Fund the village',Guild:'Trade at the guild','Rune ore':'Gather rune ore',Sunwell:'Quench your blade','North bell':w.foes[6].dead?'Ring the bell':'Defeat the guardian'}[target.name])+' · '+Math.round(dist(p,target))+'m</b><br>'+(['Guild needs 2 ore + 1 rune','Courier en route','Forge open • Help the smith','Hero buying a blade','Patrol underway'][w.phase])+(w.phase?'　'+Math.ceil(w.clock)+'s':'')
 $('action').textContent=here?'E　 '+(here.bot?'Talk to '+here.name:({'Rune ore':'Mine crystal',Guild:'Trade with guild',Elder:'Speak to elder',Forge:'Work at forge',Sunwell:'Drink from well','North bell':'Ring bell',Watch:'Ask the watch'}[here.name])):''
 let merchant=w.bots.find(b=>b.job==='Merchant'&&dist(b,p)<3&&b.purse>=(p.talents?.merchant?3:2)&&!(b.down>w.time)&&!(p.bonds?.[b.name]?.trust<0))
 if(merchant&&p.ore)$('action').textContent='E  Interact   ·   T  Sell ore to '+merchant.name+'  +'+(p.talents?.merchant?3:2)
 $('toast').textContent=p.riposte>w.time?'Perfect guard • Strike now':p.until>w.time?p.msg:'';$('hp').style.width=p.hp/maxHP(p)*100+'%';$('shade').style.opacity=p.inv>.68?.75:0
 if(p.zone==='abyss'){
 $('task').innerHTML='<small>ABYSSAL RIFT　 /　 '+(p.ash||0)+' ash</small><br>North · Penance　 South · Return<br>West · Market　 East · Forge'
 $('action').textContent=dist(p,portal)<3?'Z　 Return':'E　 Interact'
 }else if(dist(p,{x:0,z:-31})<3)$('prompt').textContent='Z　 Step into the Rift'
 if(story){
 const cue=['Mine a blue vein','Inside Bram’s smithy','Inside the guildhall','Return to Lark'][p.case||0]
 const lead=['Six workers went unpaid','Heat the iron stamp','Open the wage ledger','Or burn the page at the forge'][p.case||0]
 $('task').innerHTML='<small>THE MISSING WAGES</small><br><b><span style="display:inline-block;transform:rotate('+direction+'rad)">↑</span> '+cue+' · '+Math.round(dist(p,target))+'m</b><br>'+lead
 }
 if(mystery){
 $('task').innerHTML='<small>'+mystery.name+'</small><br><b><span style="display:inline-block;transform:rotate('+direction+'rad)">↑</span> '+(mystery.detour||rooms[mystery.i])+' · '+Math.round(dist(p,target))+'m</b><br>'+(obstacle(w,p)||(mystery.stage===2?'Choose a side':'Y　Search the table'))
 }
 if(p.charter){
 const list=progress(p).filter(([,v,n])=>v<n)
 $('news').textContent=orders[p.charter.index][0]+' · '+(list.length?list.map(([k,v,n])=>v+'/'+n+' '+units[k]).join(' · '):'Claim inside guildhall')
 }
 hints(w,p,id)
 if(room>=0){
 $('area').textContent=rooms[room];$('action').textContent='';$('prompt').textContent=streetAction(w,p)?'':'Approach the table · Exit south'
 }
 if(p.riding){$('area').textContent='Ore line';$('task').textContent='E  ·  Step down at any time'}
 const useLabel=streetAction(w,p)
 if(useLabel)$('action').textContent='E　 '+useLabel
 if(p.sneaking)$('area').textContent+=' · SNEAK'
 if(p.zone==='arena'||p.watch){
 $('task').textContent=p.watch?'Spectator · Drag to orbit · P to leave':'Seal · '+(p.side?'Eclipse':'Dawn')+' · '+p.warHP+' HP'
 $('action').textContent=''
 $('area').textContent='THE CROWN ARENA'
 }
 if(w.war)$('news').textContent=['Gate siege','Generals clash','Throne duel'][w.war.round]+' • '+w.war.score.map(Math.floor).join(' / ')
 let n=0
 function tag(x,y,z,name){
 let t=new T.Vector3(x,y+groundY(x,z),z).project(cam)
 if(t.z<0||t.z>1||Math.abs(t.x)>.94||Math.abs(t.y)>.75)return
 let el=labels[n]??=$('labels').appendChild(document.createElement('span'));n++;el.className='tag';el.textContent=name;el.hidden=false;el.style.left=(1+t.x)*50+'%';el.style.top=(1-t.y)*50+'%'
 }
 labels.forEach(l=>l.hidden=true)
 if(room>=0){
 for(const b of w.bots)if(b.inRoom===room)tag(b.x,2.22,b.z,b.name+' · '+(b.barkUntil>w.time?b.bark:b.task))
 const a=desk(room);tag(a.x,1.84,a.z,rooms[room])
 return
 }
 for(const o of w.cargo||[])if(!o.by&&!o.fly&&!o.gone&&dist(p,o)<4.2)tag(o.x,1.26,o.z,o.loot?(o.weapon?'Dock knife':'Salvage'):o.owner==null?'Supply crate':w.bots[o.owner].name+'’s cargo')
 const quarry=w.foes[p.quarry]
 if(quarry&&!quarry.dead)tag(quarry.x,2.34,quarry.z,'◇　Quarry')
 if(w.cart&&dist(p,w.cart)<11)tag(w.cart.x,2.8,w.cart.z,w.cart.until>w.time?w.cart.line:'Ore cart · E to ride')
 houses.forEach(([x,z,s],i)=>{if(dist(p,{x,z:z+3*s})<7)tag(x,3.55*s,z+2.85*s,rooms[i]+' · Walk in')})
 for(let [name,x,z] of sites)if(dist(p,{x,z})<13&&dist(p,{x,z})>=5)tag(x,2.37,z,name)
 if(dist(p,exchange)<13)tag(6,3,8,'Blade exchange')
 if(target.name==='Rune ore')tag(target.x,2.2,target.z,'◆')
 const speaker=people(w).filter(b=>dist(p,b)<2.75&&!b.angry&&!(b.down>w.time)).sort((a,b)=>dist(p,a)-dist(p,b))[0]
 for(let b of people(w))if(dist(p,b)<5||selected===b){
 const voice=b.barkUntil>w.time?b.bark:b===speaker&&remark(p,b)
 const label=b.wind>0?'⚠ Guard':b.down>w.time?'Wounded':voice||(b.vital<8?b.vital+'/8':b.task||b.job)
 tag(b.x,b.down>w.time?.9:2.52,b.z,b.name+' · '+label)
 }
 for(const [x,z] of plots)if(dist(p,{x,z})<9){
 const shop=w.stores?.find(s=>s.x===x&&s.z===z)
 tag(x,shop?3.2:1,z,shop?shop.owner+' · '+(shop.paid>w.time?shop.clerk+' on duty':'M · Shop'):'M · Vacant plot')
 }
 for(let s of w.shops)if(dist(p,s)<9)tag(s.x,3,s.z,s.owner+' · '+goods[s.type])
 for(let [i,q] of Object.entries(w.players))if(i!==id&&dist(p,q)<45)tag(q.x,2.5,q.z,i)
 for(let f of w.foes)if(!f.dead&&dist(f,p)<9)tag(f.x,f.max>3?3.4:2.4,f.z,f.wind>0?'⚠  Guard or dodge':(f.stun>w.time?'Staggered':f.kind||'Wisp')+'  '+f.hp+'/'+f.max+' · '+(f.poise??3)+' poise')
}
function frame(now){
 let dt=Math.min(.065,(now-last)/1000);last=now;time+=dt
 if(playing&&!paused){
 yaw+=((+!!keys.ArrowRight)-(+!!keys.ArrowLeft))*dt*2.45
 if(w.players[id]&&inside(w.players[id])>=0)yaw=0
 tick+=dt
 while(tick>=.05){tick-=.05;let u=input();if(online){if(ws.readyState===1)ws.send(JSON.stringify(u))}else step(w,{[id]:u},.05)}
 if(!completed&&w.players[id]?.covenant&&$('modal').hidden&&!contact){
 completed=true;keys={};paused=!online
 let p=w.players[id]
 $('modal').innerHTML='<small>✦　 The third voice　 /　 Oath fulfilled</small><h2>The bell answers</h2><p>'+p.covenant.join(', ')+' stood with you. Their names will stay in your journal.</p><aside>Starcall unlocked</aside><p>Press C to heal nearby players and strike wisps within seven metres. Your power grows with the number of friends who still trust you.</p><button id=close class=gold>Return to Alderfall</button>'
 $('modal').hidden=false;$('close').onclick=dismiss
 }
 if(stage<3&&w.stage>=3&&w.players[id]?.msg==='The beacon burns'&&w.players[id].until>w.time)modal(true);stage=w.stage
 }
 renderProps(w,w.players[id]);scenery(w,dt,w.players[id]);oaths(w)
 if(!w.locals)init(w)
 for(let [i,b] of people(w).entries()){
 let a=b.flinch>w.time?['recoil',.3,b.flinch-w.time]:b.wind>0?['attack1',.75,b.wind]:b.gesture>w.time?['social',.85,b.gesture-w.time]:b.site===1&&w.phase===2?['hammer',1,1-time%1]:null
 animate(b.name,a?{...b,act:a[0],duration:a[1],left:a[2]}:b,dt,![4,6,7,13].includes(i)&&!b.angry)
 let av=avatars.get(b.name)
 av.root.visible=b.inRoom==null||!!w.players[id]&&inside(w.players[id])===b.inRoom
 if(!av.warning){
 let ring=warnings[0].clone();ring.material=ring.material.clone();scene.add(ring);av.warning=ring
 }
 av.warning.visible=b.wind>0&&!(b.down>w.time)
 if(av.warning.visible){av.warning.position.set(b.x,groundY(b.x,b.z)+.1,b.z);av.warning.scale.setScalar(b.site!=null?3.1:2.6);av.warning.material.color.setHex(b.wind<.36?0xffda64:0xf44325)}
 av.root.rotation.z=T.MathUtils.damp(av.root.rotation.z,b.down>w.time?1.54:b.task==='Asleep'?1.28:0,12,dt)
 if(b.vital<av.vital){burst(b.x,b.z,0xffbe73,15);sound('impact');shake=.1}
 av.vital=b.vital
 }
 while(mobs.length<w.foes.length){
 mobs.push(wisp(scene,false,0));const ring=warnings[0].clone();ring.material=ring.material.clone();scene.add(ring);warnings.push(ring)
 }
 mobs.forEach((g,i)=>{let f=w.foes[i]
 if(!f){g.visible=warnings[i].visible=false;if(g.orb)g.orb.visible=false;return}
 if(!g.orb){g.orb=new T.Mesh(new T.IcosahedronGeometry(.28),new T.MeshBasicMaterial({color:0xff6b19}));scene.add(g.orb)}
 g.orb.visible=!!f.orb&&!f.dead
 if(f.orb)g.orb.position.set(f.orb.x,groundY(f.orb.x,f.orb.z)+.85,f.orb.z)
 g.scale.setScalar(f.enraged?1.95:f.max>3?1.7:1)
 g.visible=!f.dead;g.position.set(f.x,groundY(f.x,f.z)+(i===6?1.72:1.05)+.14*Math.sin(time*4+i),f.z);g.rotation.y=f.yaw;g.rotation.z=f.flash?Math.sin(f.flash*26)*.42:0
 let circle=warnings[i];circle.visible=!f.dead&&f.wind>0
 if(circle.visible){circle.position.set(f.x,groundY(f.x,f.z)+.095,f.z);circle.scale.setScalar(f.radius);circle.material.color.setHex(f.wind<.36?0xffda64:0xf44325);g.position.y+=.32}
 if(f.flash&&!g.was){burst(f.x,f.z,0xff8863,16);if(playing&&w.players[id]&&dist(w.players[id],f)<6){
 let marker=document.createElement('b'),pt=new T.Vector3(f.x,groundY(f.x,f.z)+2,f.z).project(cam)
 marker.className='damage';marker.textContent=f.damage===0?'GUARD':(f.crit?'CRIT ':'')+'−'+(f.damage||1);marker.style.left=(1+pt.x)*50+'%';marker.style.top=(1-pt.y)*50+'%';$('labels').appendChild(marker);setTimeout(()=>marker.remove(),690)
 shake=.12;sound('impact')}}g.was=f.flash})
 for(let a of sparks){a.m.position.addScaledVector(a.v,dt);a.v.y-=9*dt;a.life-=dt;a.m.scale.setScalar(Math.max(0,a.life*2));if(a.life<=0){scene.remove(a.m);a.m.material.dispose()}}
 sparks=sparks.filter(a=>a.life>0)
 if(!playing){
 preview.root.position.set(0,0,9);preview.root.rotation.y=-.38+Math.sin(time*.64)*.11;preview.run({},dt)
 cam.position.set(.3+Math.sin(time*.18)*.47,1.32+Math.sin(time*.24)*.08,12.83);cam.lookAt(-cam.aspect*(k===0?.89:k===3?.93:.84),1.05,9)
 }else{
 let p=w.players[id]
 if(p){
 for(let [i,q] of Object.entries(w.players))animate(i,q,dt)
 for(let [i,a] of avatars)if(i.startsWith('Player ')&&!w.players[i]){scene.remove(a.root);for(const m of Object.values(a.arts||{}))scene.remove(m);avatars.delete(i)}
 let pos=avatars.get(id).root.position
 scene.fog.density=p.zone==='abyss'?.051:.0185
 if(p.zone==='abyss')scene.fog.color.setHex(0x6c192e)
 if(Math.abs(pos.x-p.x)>50)pos.set(p.x,p.y||0,p.z)
 let d=zoom,dx=-Math.sin(yaw)*Math.cos(pitch),dz=Math.cos(yaw)*Math.cos(pitch)
 for(let l=.45;l<zoom;l+=.15)if(Math.max(Math.abs(pos.x+dx*l),Math.abs(pos.z+dz*l))<34.9&&!clear(pos.x+dx*l,pos.z+dz*l,.05)){d=Math.max(.5,l-.22);break}
 shake=Math.max(0,shake-dt)
 cam.position.set(pos.x+dx*d+Math.random()*shake,pos.y+1.22+Math.sin(pitch)*d,pos.z+dz*d);cam.lookAt(pos.x,pos.y+1.21,pos.z);cam.updateMatrixWorld()
 const room=inside(p)
 if(room>=0){
 const [rx,rz,s]=houses[room],y=groundY(rx,rz)
 cam.position.set(rx+(pos.x-rx)*.25,y+4.45*s,rz+5.65*s)
 cam.lookAt(rx,y+.8*s,rz);cam.updateMatrixWorld()
 }
 if(p.watch&&w.war){
 cam.position.set(196-Math.sin(yaw)*zoom*1.7,5+pitch*10,Math.cos(yaw)*zoom*1.7)
 cam.lookAt(196,0,0);cam.updateMatrixWorld()
 }
 if(arrival>0){
 const t=(time-arrival)/6.8
 if(t>=1)skipArrival()
 else{
 const a=(1-t)**2
 cam.position.set(-11*a,2.95+19*a,21.32+6*a)
 cam.lookAt(0,1.21,16-18*a);cam.updateMatrixWorld()
 $('arrival').hidden=false
 $('arrival').innerHTML='<small>THE LIVING REALM　 /　 ALDERFALL</small>'+(t<.48?'Six names missing from the payroll.':'Somebody kept the wages.')+'<small>ANY KEY TO SKIP</small>'
 }
 }
 if((ui-=dt)<=0){hud(p);ui=.075}
 status(w,p)
 }
 }
 if(avatars.has(id))avatars.get(id).root.visible=true
 if(contact){
 let b=people(w).find(b=>b.name===contact)
 if(!b||online&&time-opened>8)dismiss()
 else if(dist(b,w.players[id])<3.5){
 let g=avatars.get(b.name).root,a=Math.atan2(w.players[id].x-b.x,w.players[id].z-b.z)-.68
 g.rotation.y=a+.35;avatars.get(id).root.visible=false
 let h=groundY(b.x,b.z)+(b.down>w.time?.52:1.1)
 cam.position.set(b.x+3.15*Math.sin(a),h+.43,b.z+3.15*Math.cos(a))
 cam.lookAt(b.x-.62*cam.aspect*Math.cos(a),h,b.z+.62*cam.aspect*Math.sin(a))
 }
 }
 r.render(scene,cam);requestAnimationFrame(frame)
}
Promise.all(models.map(data=>OFFLINE?new GLTFLoader().parseAsync(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer,''):new GLTFLoader().loadAsync(data))).then(all=>{
 rigs=all;choose(k);$('enter').disabled=false;$('multi').hidden=location.protocol==='file:';requestAnimationFrame(frame)
}).catch(e=>{$('trait').textContent='Unable to load characters. '+e.message;console.error(e)})
