import http from 'node:http'
import {readFileSync} from 'node:fs'
import {WebSocketServer} from 'ws'
import {realm,step,join,leave} from './realm.mjs'
const html=readFileSync(new URL('./index.html',import.meta.url))
const server=http.createServer((req,res)=>{
 if(!['/','/index.html'].includes(req.url)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html)
})
const w=realm(),inputs={},sockets=new WebSocketServer({server,maxPayload:512})
let count=0
sockets.on('connection',(ws,req)=>{
 if(sockets.clients.size>8||!['http://'+req.headers.host,'https://'+req.headers.host].includes(req.headers.origin))return ws.close(1008)
 const id='Player '+(++count)
 let last=Date.now(),n=0
 ws.send(JSON.stringify({id}))
 ws.on('message',data=>{
 if(++n>120)return ws.close(1008)
 try{
 const u=JSON.parse(data)
 if(!w.players[id]){if(!Number.isInteger(u.k)||u.k<0||u.k>3)return;join(w,id,u.k)}
 inputs[id]={x:Number.isFinite(u.x)?Math.sign(u.x)*Math.min(1,Math.abs(u.x)):0,z:Number.isFinite(u.z)?Math.sign(u.z)*Math.min(1,Math.abs(u.z)):0,run:!!u.run,action:['strike','roll','use'].includes(u.action)?u.action:inputs[id]?.action||''}
 last=Date.now()
 }catch{ws.close(1003)}
 })
 const rate=setInterval(()=>{n=0;if(Date.now()-last>1500)inputs[id]={}},1000)
 ws.on('close',()=>{clearInterval(rate);leave(w,id);delete inputs[id]})
})
setInterval(()=>{if(!Object.keys(w.players).length)return;step(w,inputs,.05);const msg=JSON.stringify({world:w});for(let ws of sockets.clients)if(ws.readyState===1&&ws.bufferedAmount<50000)ws.send(msg)},50)
server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log('Alderfall ready on port '+server.address().port))
