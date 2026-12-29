const {chromium}=require('playwright-core')
const failures=[]
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.HOME+'/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell',args:['--enable-unsafe-swiftshader']})
 try{
 let p=await browser.newPage({viewport:{width:1220,height:780}})
 p.on('pageerror',e=>failures.push(e.message))
 const {realm,join,step}=await import('./realm.mjs')
 let w=realm();join(w,'You',2)
 for(let i=0;i<6900;i++)step(w,{},.05)
 console.log('Night fixture stage',w.stage,'hour',(8+w.time/9)%24)
 await p.addInitScript(save=>localStorage.setItem('alderfall-age2',save),JSON.stringify(w))
 await p.goto('http://127.0.0.1:4173/');await p.click('#enter');await p.waitForTimeout(1000)
 await p.screenshot({path:'previews/night.png'})
 await p.keyboard.press('l');await p.screenshot({path:'previews/ledger.png'})
 if(failures.length)throw Error(failures.join(' '))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
