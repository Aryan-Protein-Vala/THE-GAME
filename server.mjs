import {accountsAt} from './accounts.mjs'
process.umask(0o077)
const origin=process.env.PUBLIC_ORIGIN
if(!origin&&process.env.HOST&&!['127.0.0.1','::1','localhost'].includes(process.env.HOST))throw Error('Public hosting requires PUBLIC_ORIGIN')
if(origin&&(!/^https:\/\/[^/]+$/.test(origin)&&!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)||new URL(origin).origin!==origin))throw Error('Set PUBLIC_ORIGIN to the HTTPS origin without a trailing slash')
import {vault} from './vault.mjs'
import {changes} from './wire.mjs'
import {randomUUID} from 'node:crypto'
import http from 'node:http'
import {gzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {WebSocketServer} from 'ws'
import {realm,step,join,leave} from './realm.mjs'
const html=readFileSync(new URL('./index.html',import.meta.url))
const assets=new Map(JSON.parse(readFileSync(new URL('./web/files.json',import.meta.url))).map(name=>['/'+name,readFileSync(new URL(name,import.meta.url))]))
const compressed=new Map([...assets].map(([key,data])=>[key,gzipSync(data)]))
const server=http.createServer((req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' blob: data: "+(origin?origin.replace(/^http/,'ws'):"ws:")+"; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")
 if(auth&&req.url.startsWith('/account'))return auth.api(req,res)
 if(assets.has(req.url)){
 const gzip=/\bgzip\b/.test(req.headers['accept-encoding']||'')
 res.setHeader('Vary','Accept-Encoding')
 if(gzip)res.setHeader('Content-Encoding','gzip')
 res.writeHead(200,{'Content-Type':req.url.endsWith('.glb')?'model/gltf-binary':'text/javascript','Cache-Control':'public, max-age=31536000, immutable'})
 return res.end((gzip?compressed:assets).get(req.url))
 }
 if(!['/','/index.html'].includes(req.url)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(auth?html.toString().replace('<body>','<body data-accounts>'):html)
})
import {pathToFileURL} from 'node:url'
const snapshot=new URL('./.alderfall-'+Number(process.env.PORT||4173)+'.json',process.env.SAVE_DIR?pathToFileURL(process.env.SAVE_DIR+'/'):import.meta.url)
const saves=vault(snapshot)
const w=saves.load()||realm(),inputs={},sockets=new WebSocketServer({server,maxPayload:512})
const auth=origin?accountsAt(new URL('.alderfall-accounts-'+Number(process.env.PORT||4173)+'.sqlite',snapshot),origin,key=>{
 for(const client of sockets.clients)if(client.identity===key)client.close(1008)
}):null
if(process.env.WAR_SECONDS)w.cycle=Math.max(120,Number(process.env.WAR_SECONDS)||2592000)
let count=w.lastId||0
const accounts=new Map(w.profiles||[])
delete w.profiles
const sessions=new Map()
function character(p){
 const {act,left,duration,hit,queue,socialQueue,q,target,victim,duel,duelHP,request,inv,wind,moving,msg,until,forge,...rest}=p
 return rest
}
const away=Math.min(600,(Date.now()-(w.savedAt||Date.now()))/1000)
for(let t=.05;t<=away;t+=.05)step(w,{},.05)
function persist(){
 const copy=structuredClone(w),profiles=new Map(accounts)
 for(let [id,p] of Object.entries(copy.players)){
 let key=sessions.get(id)
 if(key){profiles.set(key,character(p));delete copy.players[id]}
 else leave(copy,id)
 }
 copy.profiles=[...profiles]
 copy.savedAt=Date.now();copy.lastId=count
 saves.store(copy)
}
server.on('listening',()=>{
 setInterval(persist,5000)
 for(let sig of ['SIGINT','SIGTERM'])process.once(sig,()=>{persist();process.exit(0)})
})
sockets.on('connection',(ws,req)=>{
 const member=auth?.user(req)
 if(auth&&(!member||req.headers.origin!==origin))return ws.close(1008,'Sign in again')
 if(sockets.clients.size>Number(process.env.CAP||12))return ws.close(1013,'Village full')
 if(!auth&&!['http://'+req.headers.host,'https://'+req.headers.host].includes(req.headers.origin))return ws.close(1008)
 const id=member?'Player @'+member.name:'Player '+(++count)
 if([...sockets.clients].some(c=>c!==ws&&c.playerId===id))return ws.close(1008,'Account already playing')
 ws.playerId=id;ws.identity=member?.identity
 let last=Date.now(),n=0
 ws.send(JSON.stringify({id}))
 ws.on('message',data=>{
 if(ws.readyState!==1)return; if(++n>120)return ws.close(1008)
 try{
 const u=JSON.parse(data)
 if(!w.players[id]){if(!Number.isInteger(u.k)||u.k<0||u.k>3)return;join(w,id,u.k)
 const guest=!auth&&[...sessions.values()].includes(u.profile)
 const key=member?.identity||(accounts.has(u.profile)&&!guest?u.profile:randomUUID())
 ws.deltas=u.deltas===true
 if(!guest){
 sessions.set(id,key);Object.assign(w.players[id],accounts.get(key)||{})
 accounts.delete(key)
 w.players[id].maker??=member?.name||'Smith '+count
 persist()
 }
 if(!auth)ws.send(JSON.stringify({profile:key,guest}))}
 inputs[id]={x:Number.isFinite(u.x)?Math.sign(u.x)*Math.min(1,Math.abs(u.x)):0,z:Number.isFinite(u.z)?Math.sign(u.z)*Math.min(1,Math.abs(u.z)):0,run:!!u.run,action:(['jump','steal','rift','claim','price','skill1','skill2','skill3','stat0','stat1','stat2','stat3','stat4','stat5','temper','repair','settle','duel','cancel','swap','list','collect','strike','roll','use','parry','trade','hurt','call'].includes(u.action)||(typeof u.action==='string'&&/^order[0-9]{1,10}$/.test(u.action))||(typeof u.action==='string'&&/^(visit|talk|gift|hand|aid|reconcile|buy|hurt):[0-9]{1,2}$/.test(u.action)))?u.action:inputs[id]?.action||''}
 last=Date.now()
 }catch{ws.close(1003)}
 })
 const rate=setInterval(()=>{n=0;if(Date.now()-last>1500)inputs[id]={};if((!w.players[id]&&Date.now()-last>12000)||(auth&&auth.user(req)?.identity!==ws.identity))ws.close(1008)},1000)
 ws.on('close',()=>{clearInterval(rate);const key=sessions.get(id)
 if(key&&w.players[id]){accounts.set(key,character(w.players[id]));delete w.players[id]}else leave(w,id)
 sessions.delete(id);delete inputs[id];persist()})
})
setInterval(()=>{
 step(w,inputs,.05)
 if(!Object.keys(w.players).length)return
 for(const ws of sockets.clients){
 if(ws.readyState!==1||ws.bufferedAmount>=50000||!w.players[ws.playerId])continue
 const players={}
 for(const [id,p] of Object.entries(w.players)){
 const {bonds,msg,until,history,seen,stats,hidden,q,...visible}=p
 if(id===ws.playerId)players[id]=p
 else if(Math.hypot(p.x-w.players[ws.playerId].x,p.z-w.players[ws.playerId].z)<80)players[id]=visible
 }
 const world={...w,players,reserved:[...accounts.values(),...Object.entries(w.players).filter(([id])=>!players[id]).map(([,p])=>p)].reduce((n,p)=>n+(p.coins||0),0)}
 if(!ws.deltas){ws.send(JSON.stringify({world}));continue}
 const next=JSON.parse(JSON.stringify(world,(k,v)=>k==='path'?undefined:v))
 if(ws.base&&ws.frames++<100)ws.send(JSON.stringify({patch:changes(ws.base,next)}))
 else {ws.frames=0;ws.send(JSON.stringify({world:next}))}
 ws.base=next
 }
},50)
server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log('Alderfall ready on port '+server.address().port))
