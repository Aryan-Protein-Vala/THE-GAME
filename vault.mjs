import {DatabaseSync} from 'node:sqlite'
import {fileURLToPath} from 'node:url'
import {existsSync,readFileSync} from 'node:fs'
export function vault(legacy){
 const file=fileURLToPath(legacy)
 const db=new DatabaseSync(file.replace(/\.json$/,'.sqlite'))
 db.exec('PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; CREATE TABLE IF NOT EXISTS saves (slot INTEGER PRIMARY KEY, payload TEXT NOT NULL)')
 const save=db.prepare('INSERT OR REPLACE INTO saves(slot,payload) VALUES(1,?)')
 return {
 load(){const s=db.prepare('SELECT payload FROM saves WHERE slot=1').get()
 return s?JSON.parse(s.payload):existsSync(file)?JSON.parse(readFileSync(legacy,'utf8')):null},
 store(w){assertMoney(w);save.run(JSON.stringify(w))}
 }
}
// The treasury advances only the amount backed by sleeping characters.
// Retire the advance when funds return, retaining a working patrol reserve.
export function backDeposits(w,profiles){
 const deposits=Array.from(profiles).reduce((n,p)=>n+(p.coins||0),0)
 const old=w.advanced||0
 const change=Math.max(deposits-old,-Math.max(0,w.cash.Elders-30))
 w.advanced=old+change
 w.cash.Elders+=change
}
export function assertMoney(w){
 const money=[...Object.values(w.cash),...w.bots.map(b=>b.purse),...Object.values(w.players).map(p=>p.coins),...(w.profiles||[]).map(([,p])=>p.coins??0),...(w.market||[]).map(s=>s.till)]
 if(!Number.isSafeInteger(w.advanced??0)||(w.advanced??0)<0||!money.every(v=>Number.isSafeInteger(v)&&v>=0)||money.reduce((a,b)=>a+b,0)!==90+(w.advanced??0))throw Error('Unbalanced village. Previous save retained.')
}
