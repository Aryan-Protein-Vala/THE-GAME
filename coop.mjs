import WebSocket from 'ws'
import assert from 'node:assert/strict'
const host='127.0.0.1:4173'
function connect(k){
 let socket=new WebSocket('ws://'+host,{origin:'http://'+host})
 let state={socket}
 socket.on('open',()=>socket.send(JSON.stringify({k})))
 socket.on('message',m=>Object.assign(state,JSON.parse(m)))
 return state
}
let a=connect(0),b=connect(1)
let wait=ms=>new Promise(r=>setTimeout(r,ms))
await wait(600)
assert.ok(a.id!==b.id&&a.world.players[b.id]&&b.world.players[a.id])
a.socket.send(JSON.stringify({x:1,z:0,coins:10000}));await wait(500)
assert.ok(b.world.players[a.id].x>0);assert.equal(b.world.players[a.id].coins,0)
a.socket.close();await wait(350);assert.ok(!b.world.players[a.id]);b.socket.close()
console.log('Two clients joined, movement replicated, injected balance ignored, disconnect handled')
