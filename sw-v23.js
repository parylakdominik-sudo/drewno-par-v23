// Brak cache danych firmowych, tokenów i dokumentów. Sieć jest obowiązkowa.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><h1>DREWNO-PAR</h1><p>Brak połączenia z internetem. Połącz się i odśwież aplikację.</p>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));});
