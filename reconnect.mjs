import assert from 'node:assert/strict'
import WebSocket from 'ws'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {realm} from './realm.mjs'
import {writeFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const port=Number(process.env.TEST_PORT||4297)
const host='127.0.0.1:'+port,folder=mkdtempSync(join(tmpdir(),'alder-check-'))
let server
async function boot(){
 server=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port),SAVE_DIR:folder,HOST:'127.0.0.1'},stdio:['ignore','pipe','inherit']})
 await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Server exited')})])
}
const sleep=n=>new Promise(r=>setTimeout(r,n))
async function enter(profile){
 const socket=new WebSocket('ws://'+host,{origin:'http://'+host})
 const a={socket}
 socket.on('message',s=>Object.assign(a,JSON.parse(s)))
 await once(socket,'open')
 socket.send(JSON.stringify({k:2,profile}))
 for(let i=0;i<50&&!a.world?.players[a.id];i++)await sleep(50)
 assert.ok(a.world.players[a.id]);assert.ok(a.profile);assert.ok(!a.world.profiles)
 return a
}
async function stop(){server.kill('SIGTERM');await once(server,'exit')}
try{
 const legacy=realm()
 legacy.cash.Elders-=9
 legacy.profiles=[['returning',{coins:9,k:3,ore:7,runes:2,blade:{serial:44,maker:'Before'},x:0,z:16}]]
 writeFileSync(join(folder,'.alderfall-'+port+'.json'),JSON.stringify(legacy))
 await boot()
 const a=await enter('returning'),b=await enter()
 a.socket.send(JSON.stringify({action:'hand:14'}))
 await sleep(500)
 assert.equal(a.world.players[a.id].bonds.Lark.trust,1)
 assert.ok(!b.world.players[b.id].bonds?.Lark)
 assert.ok(!b.world.players[a.id].bonds)
 assert.ok(!JSON.stringify(b.world).includes(a.profile))
 a.socket.close();b.socket.close();await sleep(300);await stop()
 await boot()
 const c=await enter(a.profile)
 assert.equal(c.profile,a.profile);assert.equal(c.world.players[c.id].bonds.Lark.trust,1)
 const hero=c.world.players[c.id]
 assert.equal(hero.coins,9);assert.equal(hero.ore,7);assert.equal(hero.blade.serial,44);assert.equal(hero.k,3)
 const guest=await enter(a.profile);assert.equal(guest.world.players[guest.id].coins,0);guest.socket.close()
 c.socket.close()
 console.log('Two profiles isolated. Lark remembered the returning player after server restart.')
}finally{if(server?.exitCode===null)await stop()}
