const fs=require('fs'),assert=require('assert'),esbuild=require('esbuild')
const source=fs.readFileSync('game.js','utf8').replace('new T.WebGLRenderer({antialias:true})','({shadowMap:{},setPixelRatio(){},setSize(){},render(){}})')
const elements={}
Object.assign(global,{innerWidth:1200,innerHeight:800,devicePixelRatio:1,requestAnimationFrame(){},localStorage:{getItem(){return null},setItem(){}},document:{body:{prepend(){}},createElement(){return {style:{}}},getElementById(id){return elements[id]??={hidden:true,children:[],appendChild(a){return a}}}}})
for(let k of ['onresize','onpagehide','onkeydown','onkeyup','onblur','onwheel'])global[k]=null
const test=`
for(let k=0;k<4;k++){
 choose(k);$('enter').onclick();$('modal').hidden=true;frame(last+16)
 function use(x,z){s.x=x;s.z=z;update();interact()}
 for(let i=0;i<3;i++){
 s.t+=25;use(-6,7);use(6,9);use(-8,-1.45);production(4);use(8,-1.45);production(.1);production(5);use(0,-9.7)
 }
 assert.equal(s.stage,3);assert.equal($('modal').hidden,false);assert.equal(s.coins.Elders,60)
}
console.log('All four races completed three village upgrades');process.exit()
`
eval(esbuild.buildSync({stdin:{contents:source+test,resolveDir:process.cwd()},bundle:true,platform:'node',write:false}).outputFiles[0].text)
