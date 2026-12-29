import {DatabaseSync} from 'node:sqlite'
import {randomBytes,scrypt,timingSafeEqual,createHash} from 'node:crypto'
import {promisify} from 'node:util'
const derive=promisify(scrypt),random=()=>randomBytes(32).toString('hex'),digest=s=>createHash('sha256').update(s).digest('hex')
const hash=(p,s)=>derive(p,s,64,{N:32768,r:8,p:3,maxmem:64*1024*1024})
export function accountsAt(path,origin,disconnect){
 const db=new DatabaseSync(path)
 db.exec('CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY, salt TEXT, pass BLOB, recovery TEXT, identity TEXT UNIQUE); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,name TEXT,expires INTEGER)')
 const cookie=origin.startsWith('https:')?'__Host-alder':'alder'
 function token(req){return digest((req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookie+'='))?.slice(cookie.length+1)||'')}
 function user(req){return db.prepare('SELECT name,identity FROM users JOIN sessions USING(name) WHERE token=? AND expires>?').get(token(req),Date.now())}
 const attempts=new Map()
 let busy=0
 async function api(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json')
 const end=(code,body)=>{res.writeHead(code);res.end(JSON.stringify(body))}
 const fail=(why='Check your handle and credentials.')=>end(400,{error:why})
 if(req.method==='GET'&&req.url==='/account')return end(200,{name:user(req)?.name||null})
 if(req.headers.origin!==origin||req.method!=='POST'||req.headers['content-type']!=='application/json')return end(403,{})
 const setCookie=value=>res.setHeader('Set-Cookie',cookie+'='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+(value?604800:0)+(cookie==='alder'?'':'; Secure'))
 if(req.url==='/account/logout'){
 const u=user(req);db.prepare('DELETE FROM sessions WHERE token=?').run(token(req));setCookie('')
 if(u)disconnect(u.identity)
 return end(200,{})
 }
 const ip=req.socket.remoteAddress
 const now=Date.now()
 for(const [k,v] of attempts)if(v.end<now)attempts.delete(k)
 const q=attempts.get(ip)||{n:0,end:now+60000};attempts.set(ip,q)
 if(++q.n>36||busy>=3)return end(429,{error:'Try again in a minute.'})
 busy++
 try{
 let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>1300)return fail()}
 const {handle,password,code}=JSON.parse(raw)
 if(typeof handle!=='string'||!/^[a-z][a-z0-9_]{2,17}$/i.test(handle))return fail('Use 3–18 letters, numbers or underscores. Start with a letter.')
 if(typeof password!=='string'||password.length<12||password.length>128)return fail('Use 12–128 characters for your passphrase.')
 const name=handle.toLowerCase(),row=db.prepare('SELECT * FROM users WHERE name=?').get(name)
 const login=req.url==='/account/login',recovery=req.url==='/account/reset'
 const salt=login&&row?row.salt:random(),result=await hash(password,salt)
 let reset
 if(login){
 if(!row||!timingSafeEqual(result,row.pass)||!db.prepare('SELECT 1 FROM users WHERE name=? AND salt=?').get(name,salt))return fail()
 }else if(recovery){
 if(!row||typeof code!=='string')return fail()
 reset=random()
 if(!db.prepare('UPDATE users SET pass=?,salt=?,recovery=? WHERE name=? AND recovery=?').run(result,salt,digest(reset),name,digest(code.trim())).changes)return fail()
 db.prepare('DELETE FROM sessions WHERE name=?').run(name);disconnect(row.identity)
 }else if(req.url==='/account/register'){
 if(db.prepare('SELECT COUNT(*) AS n FROM users').get().n>=300)return fail('This playtest is full.')
 reset=random()
 if(!db.prepare('INSERT OR IGNORE INTO users VALUES(?,?,?,?,?)').run(name,salt,result,digest(reset),random()).changes)return fail('That handle is in use.')
 }else return fail()
 const sid=random()
 db.prepare('DELETE FROM sessions WHERE expires<=? OR token=?').run(Date.now(),token(req))
 db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(sid),name,Date.now()+604800000)
 setCookie(sid);end(200,{name,reset})
 }catch{if(!res.headersSent)fail()}finally{busy--}
 }
 return {user,api}
}
