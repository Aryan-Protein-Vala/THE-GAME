import WebSocket from 'ws'
import {randomBytes} from 'node:crypto'
import {apply} from './wire.mjs'
import assert from 'node:assert/strict'
const url=process.env.TEST_URL,origin=process.env.TEST_ORIGIN||url
const wait=n=>new Promise(r=>setTimeout(r,n))
async function post(path,body,cookie=''){
 const res=await fetch(url+'/account/'+path,{method:'POST',headers:{origin,cookie,'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)})
 const reply=await res.json()
 return {...reply,status:res.status,cookie:res.headers.get('set-cookie')?.split(';')[0]}
}
async function join(cookie){
 const socket=new WebSocket(url.replace(/^http/,'ws'),{origin,headers:{cookie},handshakeTimeout:8000})
 const player={socket}
 socket.on('open',()=>socket.send(JSON.stringify({k:1,deltas:true})))
 socket.on('message',m=>{let msg=JSON.parse(m);if(msg.id)player.id=msg.id;if(msg.world)player.w=msg.world;if(msg.patch)apply(player.w,msg.patch)})
 socket.on('error',e=>console.error(e.message))
 for(let i=0;!player.w&&i<100;i++)await wait(100)
 assert.ok(player.w,'No authenticated world frame')
 return player
}
const account=()=>({handle:'qa'+randomBytes(5).toString('hex'),password:randomBytes(20).toString('hex')})
const x=account(),y=account()
const a=await post('register',x),b=await post('register',y)
assert.ok(a.reset&&b.reset,'Registration failed')
assert.equal((await post('login',{...x,password:y.password})).status,400)
async function rejected(cookie,from){
 const s=new WebSocket(url.replace(/^http/,'ws'),{origin:from,headers:{cookie},handshakeTimeout:10000})
 s.on('open',()=>s.send(JSON.stringify({k:1})))
 const code=await new Promise((resolve,reject)=>{s.on('error',reject);s.on('close',resolve);s.on('message',()=>reject(Error('Unexpected admission')))})
 assert.equal(code,1008)
}
await rejected('',origin)
await rejected(a.cookie,'https://example.invalid')
const one=await join(a.cookie),two=await join(b.cookie)
await rejected(a.cookie,origin)
one.socket.send(JSON.stringify({x:1,z:0,coins:10000}))
await wait(950)
assert.ok(two.w.players[one.id].x>0&&one.w.players[two.id])
assert.equal(two.w.players[one.id].coins,0)
const pos=one.w.players[one.id].x
one.socket.send(JSON.stringify({action:'orderJob0'}))
two.socket.send(JSON.stringify({action:'tale3'}))
await wait(1100)
assert.equal(one.w.players[one.id].charter?.index,0)
assert.equal(two.w.players[two.id].tale,3)
assert(!two.w.players[one.id].charter)
one.socket.close();two.socket.close();await wait(600)
const reset=await post('reset',{...x,password:y.password,code:a.reset})
assert.ok(reset.reset&&reset.reset!==a.reset)
const z=await post('login',{...x,password:y.password})
const again=await join(z.cookie);assert.equal(again.id,one.id);assert.equal(again.w.players[again.id].charter?.index,0);assert.ok(again.w.players[again.id].x>=pos)
again.socket.close()
await post('logout',{},z.cookie);await rejected(z.cookie,origin);await post('logout',{},reset.cookie);await post('logout',{},b.cookie)
console.log('PASS',url,'registration, wrong password, two authenticated players, movement, balance validation, reset, login, persistence and logout')
