import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {decode} from '@msgpack/msgpack'
import WebSocket from 'ws'
import assert from 'node:assert/strict'
import {apply} from './wire.mjs'
const port=4298,host='127.0.0.1:'+port,clients=[]
const count=Number(process.env.CLIENTS||100)
const wait=n=>new Promise(r=>setTimeout(r,n))
const server=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port),HOST:'127.0.0.1',PUBLIC_ORIGIN:'',CAP:String(count),BENCH:'1',SAVE_DIR:mkdtempSync(join(tmpdir(),'realm-net-'))},stdio:['ignore','pipe','inherit']})
try{
 await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Failed startup')})])
 server.stdout.on('data',v=>process.stdout.write(v))
 async function open(i){
 const socket=new WebSocket('ws://'+host,{origin:'http://'+host})
 const p={socket,send:v=>socket.send(JSON.stringify(v)),heard:0,frames:0};clients.push(p)
 socket.on('message',(data,binary)=>{
 const m=binary?decode(data):JSON.parse(data)
 if(m.audio){p.heard++;return}
 if(m.id)p.id=m.id
 if(m.world)p.w=m.world
 if(m.patch){apply(p.w,m.patch);for(const [key,row] of Object.entries(m.rows||{}))Object.assign(p.w.players[key],row)}
 if(m.world||m.patch)p.frames++
 })
 await once(socket,'open');p.send({k:i%4,deltas:true,binary:true})
 for(let j=0;j<200&&!p.w;j++)await wait(50)
 assert.ok(p.w?.players[p.id])
 return p
 }
 const a=await open(0),b=await open(1)
 const voice=Buffer.alloc(321,128);voice[0]=0
 a.send({listen:true});b.send({listen:true});await wait(150)
 a.socket.send(voice);await wait(150);assert.equal(b.heard,1)
 b.send({mute:a.id,on:true});await wait(100);a.socket.send(voice);await wait(150);assert.equal(b.heard,1)
 b.send({mute:a.id,on:false});a.send({x:1,run:true});await wait(850)
 a.socket.send(voice);await wait(150);assert.equal(b.heard,1)
 voice[0]=2;a.socket.send(voice);await wait(150);assert.equal(b.heard,2)
 console.log('Synthetic voice passed range, mute and shout tests')
 await Promise.all(Array.from({length:count-2},(_,i)=>open(i+2)))
 const initial=clients.map(c=>c.frames),start=performance.now()
 for(let t=0;t<60;t++){
 clients.forEach((c,i)=>c.send({x:Math.sin(i+t/12),z:Math.cos(i+t/12),action:t%9===0?'strike':t%8===0?'trade':''}))
 await wait(100)
 }
 const fps=clients.map((c,i)=>(c.frames-initial[i])*1000/(performance.now()-start))
 console.log('Sockets',count,'slowest updates/s',Math.min(...fps).toFixed(2))
 assert.ok(clients.every(c=>c.socket.readyState===1&&c.w.players[c.id]&&c.frames>10))
}finally{
 server.kill('SIGTERM');for(const c of clients)c.socket.terminate()
 await once(server,'exit')
}
