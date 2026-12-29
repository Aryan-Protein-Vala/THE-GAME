async function request(route,body){
 const res=await fetch('/account'+route,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 const data=await res.json()
 if(!res.ok)throw Error(data.error||'Could not connect.')
 return data
}
export async function accountMenu(play){
 if(!document.body.hasAttribute('data-accounts'))return play()
 const panel=document.getElementById('modal')
 panel.hidden=false
 const close=()=>{panel.hidden=true;panel.replaceChildren()}
 const layout=html=>{
 panel.innerHTML='<small>Alderfall Online　 /　 Shared world</small>'+html+'<p id=error role=alert></p><button id=close>Back</button>'
 panel.querySelector('#close').onclick=close
 }
 const show=data=>{
 layout('<h2>Welcome, @'+data.name+'</h2>'+(data.reset?'<p>Save this private recovery code. It is shown only once and can reset your password.</p><code style="display:block;user-select:all;overflow-wrap:anywhere;color:#ffd591;margin-bottom:18px">'+data.reset+'</code>':'')+'<button id=join class=gold>Enter shared world</button> <button id=signout>Sign out</button> <button id=invite>Copy link</button>')
 panel.querySelector('#join').onclick=()=>{close();play()}
 panel.querySelector('#invite').onclick=async e=>{await navigator.clipboard.writeText(location.origin);e.target.textContent='Copied'}
 panel.querySelector('#signout').onclick=async()=>{await request('/logout',{});form('login')}
 }
 function form(mode){
 const title={login:'Sign in',register:'Create account',reset:'Reset password'}[mode]
 layout('<h2>'+title+'</h2><p>Your handle is visible to other players. Pick a nickname and a unique passphrase.</p><form id=credentials><label>Handle<input name=handle autocomplete=username maxlength=18 pattern="[a-zA-Z][a-zA-Z0-9_]{2,17}" required></label>'+(mode==='reset'?'<label>Recovery code<input name=code required></label>':'')+'<label>'+(mode==='reset'?'New password':'Password')+'<input type=password name=password placeholder="12 or more characters" autocomplete="'+(mode==='login'?'current-password':'new-password')+'" minlength=12 maxlength=128 required></label><button class=gold>'+title+'</button></form>'+['register','login','reset'].filter(t=>t!==mode).map(t=>'<button data-mode="'+t+'">'+({register:'Create account',login:'Sign in',reset:'Forgot password?'})[t]+'</button>').join(' '))
 for(const btn of panel.querySelectorAll('[data-mode]'))btn.onclick=()=>form(btn.dataset.mode)
 const f=panel.querySelector('form')
 f.onsubmit=async e=>{
 e.preventDefault();f.querySelector('button').disabled=true
 try{const data=await request('/'+mode,Object.fromEntries(new FormData(f)));show(data)}
 catch(err){document.getElementById('error').textContent=err.message;f.querySelector('button').disabled=false}
 }
 }
 layout('<p>Connecting…</p>')
 try{const data=await request('');if(!panel.hidden)data.name?show(data):form('register')}
 catch{layout('<p>Connection unavailable. Please try again.</p>')}
}
