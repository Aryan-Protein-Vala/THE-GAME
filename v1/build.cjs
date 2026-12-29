const fs=require('fs')
const js=require('esbuild').buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync('LivingRealm.html',fs.readFileSync('template.html','utf8').replace('/*bundle*/',()=>js.replaceAll('</script','<\\/script')))
fs.appendFileSync('LivingRealm.html','\n<!-- '+fs.readFileSync('node_modules/three/LICENSE','utf8')+' -->')
fs.copyFileSync('LivingRealm.html','index.html')
