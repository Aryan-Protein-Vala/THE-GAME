import {randomUUID} from 'node:crypto'
import http from 'node:http'
import {readFileSync,existsSync,writeFileSync,renameSync} from 'node:fs'
import {WebSocketServer} from 'ws'
import {realm,step,join,leave} from './realm.mjs'
const html=readFileSync(new URL('./index.html',import.meta.url))
const server=http.createServer((req,res)=>{
 if(!['/','/index.html'].includes(req.url)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html)
})
import {pathToFileURL} from 'node:url'
const snapshot=new URL('./.alderfall-'+Number(process.env.PORT||4173)+'.json',process.env.SAVE_DIR?pathToFileURL(process.env.SAVE_DIR+'/'):import.meta.url)
const w=existsSync(snapshot)?JSON.parse(readFileSync(snapshot,'utf8')):realm(),inputs={},sockets=new WebSocketServer({server,maxPayload:512})
let count=w.lastId||0
const accounts=new Map(w.profiles||[])
delete w.profiles
const sessions=new Map()
function remember(id,p){
 const key=sessions.get(id)
 if(key&&p)accounts.set(key,{bonds:p.bonds,talents:p.talents,works:p.works,kills:p.kills,sales:p.sales,craft:p.craft,secret:p.secret,smith:p.smith,covenant:p.covenant,nextCall:p.nextCall})
}
const away=Math.min(600,(Date.now()-(w.savedAt||Date.now()))/1000)
for(let t=.05;t<=away;t+=.05)step(w,{},.05)
function persist(){
 const copy=structuredClone(w)
 for(let id in copy.players){remember(id,copy.players[id]);leave(copy,id)}
 copy.profiles=[...accounts]
 copy.savedAt=Date.now();copy.lastId=count
 const tmp=new URL(snapshot.href+'.tmp')
 writeFileSync(tmp,JSON.stringify(copy));renameSync(tmp,snapshot)
}
server.on('listening',()=>{
 setInterval(persist,15000)
 for(let sig of ['SIGINT','SIGTERM'])process.once(sig,()=>{persist();process.exit(0)})
})
sockets.on('connection',(ws,req)=>{
 if(sockets.clients.size>8||!['http://'+req.headers.host,'https://'+req.headers.host].includes(req.headers.origin))return ws.close(1008)
 const id='Player '+(++count);ws.playerId=id
 let last=Date.now(),n=0
 ws.send(JSON.stringify({id}))
 ws.on('message',data=>{
 if(++n>120)return ws.close(1008)
 try{
 const u=JSON.parse(data)
 if(!w.players[id]){if(!Number.isInteger(u.k)||u.k<0||u.k>3)return;join(w,id,u.k)
 const guest=[...sessions.values()].includes(u.profile)
 const key=accounts.has(u.profile)&&!guest?u.profile:randomUUID()
 sessions.set(id,key);Object.assign(w.players[id],accounts.get(key)||{})
 ws.send(JSON.stringify({profile:key,guest}))}
 inputs[id]={x:Number.isFinite(u.x)?Math.sign(u.x)*Math.min(1,Math.abs(u.x)):0,z:Number.isFinite(u.z)?Math.sign(u.z)*Math.min(1,Math.abs(u.z)):0,run:!!u.run,action:(['strike','roll','use','parry','trade','hurt','call'].includes(u.action)||(typeof u.action==='string'&&/^(visit|talk|gift|hand|aid|reconcile|buy|hurt):[0-9]{1,2}$/.test(u.action)))?u.action:inputs[id]?.action||''}
 last=Date.now()
 }catch{ws.close(1003)}
 })
 const rate=setInterval(()=>{n=0;if(Date.now()-last>1500)inputs[id]={}},1000)
 ws.on('close',()=>{clearInterval(rate);remember(id,w.players[id]);sessions.delete(id);leave(w,id);delete inputs[id]})
})
setInterval(()=>{
 step(w,inputs,.05)
 if(!Object.keys(w.players).length)return
 for(const ws of sockets.clients){
 if(ws.readyState!==1||ws.bufferedAmount>=50000||!w.players[ws.playerId])continue
 const players={}
 for(const [id,p] of Object.entries(w.players)){
 const {bonds,msg,until,...visible}=p
 players[id]=id===ws.playerId?p:visible
 }
 ws.send(JSON.stringify({world:{...w,players}}))
 }
},50)
server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log('Alderfall ready on port '+server.address().port))
