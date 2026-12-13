(()=>{
 'use strict';
 // Oryginalny interfejs korzysta z łańcucha google.script.run. Brak automatycznego ponawiania zapisów.
 function runner(success,failure,user){return new Proxy(Object.create(null),{get(_t,name){
  if(name==='withSuccessHandler')return fn=>runner(fn,failure,user);
  if(name==='withFailureHandler')return fn=>runner(success,fn,user);
  if(name==='withUserObject')return o=>runner(success,failure,o);
  if(typeof name!=='string'||name==='then')return undefined;
  return (...args)=>{(async()=>{
   let data;
   try{const res=await fetch('/api/v23',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({method:name,args})});data=await res.json();if(!res.ok||!data.ok){if(res.status===401){const m='Sesja wygasła. Skopiuj niezapisane dane i zaloguj się ponownie.';throw Error(m);}throw Error(data.error||'Błąd V23');}}
   catch(e){if(typeof failure==='function')failure(e,user);else console.error(e.message);return;}
   if(typeof success==='function')success(data.result,user);
  })();};
 }});}
 window.google={script:{run:runner(),url:{getLocation:fn=>fn({hash:location.hash.slice(1),parameter:Object.fromEntries(new URLSearchParams(location.search)),parameters:{}})},history:{replace:(_s,p,h)=>history.replaceState(null,'',location.pathname+(p&&Object.keys(p).length?'?'+new URLSearchParams(p):'')+(h?'#'+h:''))}}};
 window.dpBridgeLogout=async()=>{if(!confirm('Wylogować? Niezapisane zmiany zostaną utracone.'))return;try{const r=await fetch('/auth/logout',{method:'POST'});if(!r.ok)throw Error();location.replace('/');}catch{alert('Nie udało się wylogować. Spróbuj ponownie.');}};
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw-v23.js').catch(()=>{});
})();
