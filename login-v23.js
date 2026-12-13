'use strict';
const f=document.querySelector('#login'),btn=document.querySelector('#submit'),msg=document.querySelector('#message');
f.addEventListener('submit',async e=>{e.preventDefault();btn.disabled=true;msg.textContent='Logowanie…';try{const r=await fetch('/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:document.querySelector('#email').value,password:document.querySelector('#password').value})});const a=await r.json();if(!r.ok||!a.ok)throw Error(a.error||'Logowanie nieudane');f.reset();location.replace('/panel');}catch(e){msg.textContent=e.message;}finally{btn.disabled=false;}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw-v23.js').catch(()=>{});
