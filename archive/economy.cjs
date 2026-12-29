const fs=require('fs'),assert=require('assert')
const code=fs.readFileSync('game.js','utf8')
const $=()=>({}),save=()=>{},say=()=>{},npcs=[,,, {position:{set(){}},rotation:{}}]
eval(code.slice(code.indexOf("const key="),code.indexOf('let saved'))+code.slice(code.indexOf('function pay'),code.indexOf('function modal'))+`
let s=fresh(0)
for(let i=0;i<100;i++){
 if(s.coins.Elders<12||i>20)pay('You','Elders',6,'Build')
 pay('Guild','You',6,'Ore')
 phase(1,4)
 for(let t of [4,7,5]){
 production(t)
 assert.equal(Object.values(s.coins).reduce((x,y)=>x+y),90)
 assert(Math.min(...Object.values(s.coins))>=0)
 }
 assert.equal(s.phase,0)
 assert.equal(s.coins.Guild,12)
 assert.equal(s.coins.Smith,18)
}
console.log('100 orders balanced')
`)
