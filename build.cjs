const fs=require('fs'),esbuild=require('esbuild'),{createHash}=require('node:crypto')
const template=fs.readFileSync('template.html','utf8')
const license='\n<!-- '+fs.readFileSync('node_modules/three/LICENSE','utf8')+' -->'
const models=require('./models.json')
fs.mkdirSync('web',{recursive:true})
function asset(kind,data){
 const name=kind+'-'+createHash('sha256').update(data).digest('hex').slice(0,12)+(kind==='game'?'.js':'.glb')
 fs.writeFileSync('web/'+name,data)
 return 'web/'+name
}
const paths=models.map((s,i)=>asset('kin'+i,Buffer.from(s,'base64')))
function build(offline){
 return esbuild.buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false,
 define:{OFFLINE:String(offline),KIN_PATHS:JSON.stringify(paths)}}).outputFiles[0].text
}
const js=build(true)
fs.writeFileSync('LivingRealm.html',template.replace('/*bundle*/',()=>js.replaceAll('</script','<\\/script'))+license)
const script=asset('game',build(false))
fs.writeFileSync('index.html',template.replace('<script>/*bundle*/</script>','<script src="'+script+'"></script>')+license)
fs.writeFileSync('web/files.json',JSON.stringify([script,...paths]))
