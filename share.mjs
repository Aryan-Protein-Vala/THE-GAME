import {spawn} from 'node:child_process'
import {mkdirSync,writeFileSync} from 'node:fs'
import net from 'node:net'
import {once} from 'node:events'
const port=4189
const check=net.createServer()
check.listen(port,'127.0.0.1')
try {await once(check,'listening')}
catch {console.error('Alderfall sharing port is busy. Close the previous sharing session first.');process.exit(1)}
mkdirSync('.build-history',{recursive:true})
const ssh=spawn('ssh',['-F','/dev/null','-o','UserKnownHostsFile=.build-history/hosts','-o','StrictHostKeyChecking=accept-new','-o','IdentityAgent=none','-o','IdentityFile=none','-o','BatchMode=yes','-o','ConnectTimeout=12','-o','ServerAliveInterval=30','-o','ExitOnForwardFailure=yes','-p443','-T','-R0:127.0.0.1:'+port,'a.pinggy.io'])
let server,log=''
const stop=()=>{check.close();ssh.kill();server?.kill()}
for(const signal of ['SIGINT','SIGTERM','SIGHUP'])process.once(signal,stop)
ssh.once('exit',()=>{console.log('Sharing stopped. Reopen Share Alderfall for a new address.');check.close();server?.kill()})
const timeout=setTimeout(()=>{console.error('Tunnel unavailable');stop()},25000).unref()
for(const stream of [ssh.stdout,ssh.stderr])stream.on('data',chunk=>{
 if(server)return
 log=(log+chunk).slice(-4096)
 const origin=log.match(/https:\/\/[a-z0-9-]+\.free\.pinggy\.net\b/)?.[0]
 if(!origin)return
 clearTimeout(timeout)
 check.close()
 server=spawn(process.execPath,['server.mjs'],{env:{...process.env,HOST:'127.0.0.1',PORT:String(port),WAR_SECONDS:process.env.WAR_SECONDS||"600",PUBLIC_ORIGIN:origin},stdio:['ignore','pipe','inherit']})
 server.once('exit',()=>ssh.kill())
 server.stdout.once('data',async()=>{
 try{
 const res=await fetch(origin+'/account',{signal:AbortSignal.timeout(15000)})
 if(!res.ok||(await res.json()).name!==null)throw Error('Unexpected account response')
 writeFileSync('.build-history/url',origin+'\n',{mode:0o600})
 console.log('Send only to friends. Anyone with the address may join.\n'+origin+'\nKeep the Mac awake and this window open. The free link lasts up to 60 minutes. Press Control-C to stop.')
 }catch(e){console.error('Public check failed',e.message);stop()}
 })
})
