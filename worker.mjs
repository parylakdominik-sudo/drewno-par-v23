const methods=["aclMoje", "aiV11Set", "aiV11Status", "aiV13SaveKey", "aiV13Test", "crmPobierzBazeKlientow", "crmZapiszKlienta", "dodajKlientaZPaneluBocznego", "dodajKosztZPanelu", "dodajPozycjeSrodkaTrwalegoZPanelu", "dodajPracownikaDoListy", "dodajWpisKapitaluZPanelu", "dpGpsFile", "dpMobile", "dpTrack", "edytujZlecenieWPanelu", "generujPdfAnalizyPodzialuKosztow", "generujPdfDlaKlientaPoNazwie", "generujPdfPorownaniaPrognozyZPartia", "generujPdfPrognozy", "kapitalV9Rozlicz", "korygujUzyskMpsWpisu", "optymalizujZamowieniaDoPrognozy", "pobierzDaneDoPanelu", "simPanelSet", "simPanelStatus", "smsAutoUstaw", "smsDiagnozujOdbiorSerwerSMS", "smsGmailOdbierzTeraz", "smsGmailWlaczAutomatycznyOdbior", "smsOdswiezSkrzynke", "smsPobierzDanePanelu", "smsPobierzPrzychodzaceTeraz", "smsPobierzStatusAutomatycznegoOdbioru", "smsPobierzZgodeKlienta", "smsTestPolaczenia", "smsUtworzZamowienieRecznieZeZgloszenia", "smsWlaczAutomatycznePobieranie", "smsWyslijWiadomosci", "smsZapiszEdycjeZgloszenia", "smsZapiszKonfiguracje", "usunKosztZRejestruArkusza", "usunPdfZArchiwum", "usunWpisKapitaluZPanelu", "usunZapisanaPrognozeWPanelu", "usunZapisanyRaportWPanelu", "utworzArkuszCennik", "utworzSrodekTrwalyZPanelu", "v10RaportProdukcji", "v10ZapiszProdukcje", "v1111Get", "v1111Move", "v1111Set", "v1112Thread", "v11134Ready", "v11134RetryUncertain", "v122Install", "v122OrderRevision", "v122RunNow", "v122Settings", "v122Status", "v12SalesStats", "v13Payment", "v13Repair", "v13RepairList", "v1412OrderPanel", "v14Auto", "v15PilotConfigure", "v173ManualSend", "v173ManualStatus", "v177CorrectPurchase", "v177Get", "v177SaveAssignment", "v179DetailedReport", "v179Pending", "v17OdblokujPowiadomienia", "v182ProfitPdf", "v182ProfitReport", "v183Manual", "v18CorrectOrder", "v18CostsPdf", "v18DemandPdf", "v191RouteDelete", "v191RoutePdf", "v191RoutePreview", "v191RouteSave", "v191RouteSaved", "v192CapitalPdf", "v192KapitalStatus", "v192PrzesunKapital", "v193AuditPdf", "v193AuditReport", "v193PayoutPdf", "v194OrderQuote", "v19AddRule", "v19Stats", "v20Calendar", "v20Companies", "v20CreateCompany", "v20Get", "v20History", "v20LegacyConfig", "v20LegacyConfigSave", "v20ReportPdf", "v20RouteEstimate", "v20RoutePdf", "v20Save", "v23AssetAdd", "v23CostAdd", "v23FuelIssue", "v23Get", "v23MachineAdd", "v23MeterPreview", "v23MeterSave", "v23PayAdd", "v23ReleaseReservations", "v23Route", "v23StockCount", "zamknijTraseKierowcyZPanelu", "zapiszCennikWPanelu", "zapiszPrognozeWPanelu", "zapiszRaportWPanelu", "zmienStatusKlientaWPanelu"];
const allow=new Set(methods), enc=new TextEncoder();
const hdr={'Cache-Control':'no-store, private','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; worker-src 'self'; manifest-src 'self'"};
const json=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{...hdr,'Content-Type':'application/json; charset=utf-8',...extra}});
const redirect=(path,cookie)=>new Response(null,{status:303,headers:{...hdr,Location:path,...(cookie?{'Set-Cookie':cookie}:{})}});
const clear='dp23_session=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict';
function cookie(req){return (req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('dp23_session='))?.slice(13)||'';}
function configuration(env){if(!/^[a-f0-9]{64}$/.test(env.DP_BRIDGE_KEY||'')||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(env.DP_GAS_URL||'')||!/^[a-f0-9-]{36}$/i.test(env.DP_OWNER_UID||''))throw Error('Most nie został skonfigurowany.');}
async function supaConfig(env){
 const url=String(env.SUPABASE_URL||'').trim(),key=String(env.SUPABASE_PUBLISHABLE_KEY||'').trim();
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)||key.includes('TUTAJ'))throw Error('Ustaw SUPABASE_URL i SUPABASE_PUBLISHABLE_KEY w zmiennych runtime Cloudflare.');
 return {url,key};
}
async function owner(env,token,config){
 if(typeof token!=='string'||token.length>8192||!/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token))return null;
 const {url,key}=config||await supaConfig(env);const headers={apikey:key,Authorization:'Bearer '+token};
 const u=await fetch(url+'/auth/v1/user',{headers,redirect:'manual'});if(!u.ok)return null;const user=await u.json();if(user.id!==env.DP_OWNER_UID)return null;
 const role=await fetch(url+'/rest/v1/rpc/erp_is_owner',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:'{}',redirect:'manual'});if(!role.ok||await role.json()!==true)return null;return user;
}
async function asset(env,path){const a=await env.ASSETS.fetch(new Request('https://assets.local'+path));if(!a.ok)return new Response('Brak pliku aplikacji.',{status:404,headers:hdr});return new Response(a.body,{status:200,headers:{...hdr,'Content-Type':a.headers.get('Content-Type')||'application/octet-stream'}});}
async function readJson(req,max=700000){const text=await req.text();if(text.length>max)throw Error('Zbyt duże żądanie.');return JSON.parse(text);}
function hex(buffer){return Array.from(new Uint8Array(buffer),n=>n.toString(16).padStart(2,'0')).join('');}
async function bridge(env,user,method,args){
 const nonce=hex(crypto.getRandomValues(new Uint8Array(16)));const payload=JSON.stringify({v:1,uid:user.id,ts:Date.now(),nonce,method,args});const key=await crypto.subtle.importKey('raw',enc.encode(env.DP_BRIDGE_KEY),{name:'HMAC',hash:'SHA-256'},false,['sign']);const sig=hex(await crypto.subtle.sign('HMAC',key,enc.encode(payload)));
 const url=env.DP_GAS_URL+'?dpbridge=v1';let r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({payload,sig}),redirect:'manual'});
 // ContentService odsyła do jednorazowego URL; nigdy nie powtarzamy POST.
 if([301,302,303].includes(r.status)){const target=new URL(r.headers.get('Location')||'https://invalid.local');if(target.protocol!=='https:'||target.hostname!=='script.googleusercontent.com'||target.username||target.password||target.port)throw Error('Google nie udostępnił mostu. Sprawdź wdrożenie.');r=await fetch(target,{method:'GET',redirect:'manual'});}
 if(!r.ok)throw Error('Google HTTP '+r.status+'. Nie ponawiaj zapisu bez sprawdzenia danych.');let out;try{out=await r.json();}catch{throw Error('Google zwrócił stronę zamiast odpowiedzi mostu. Sprawdź wdrożenie.');}
 if(out.id!==nonce||typeof out.ok!=='boolean')throw Error('Most odrzucił żądanie lub nie potwierdził wyniku. Sprawdź konfigurację i stan danych.');return out;
}
export default {async fetch(req,env){
 const url=new URL(req.url),p=url.pathname;
 try{
 if(req.method==='GET'&&['/manifest.webmanifest','/icon-192.png','/icon-512.png','/bridge-v23.js','/login-v23.js','/sw-v23.js'].includes(p))return asset(env,p);
 if(req.method==='GET'&&p==='/')return asset(env,'/index.html');
 if(req.method==='POST'&&req.headers.get('Origin')!==url.origin)return json({ok:false,error:'Nieprawidłowe źródło żądania.'},403);
 if(req.method==='POST'&&p==='/auth/logout')return json({ok:true},200,{'Set-Cookie':clear});
 if(p==='/auth/login'&&req.method==='POST'){
  configuration(env);const c=await supaConfig(env),b=await readJson(req,8192);if(typeof b.email!=='string'||typeof b.password!=='string'||b.email.length>320||b.password.length>1024)return json({ok:false,error:'Nieprawidłowe dane.'},400);
  const r=await fetch(c.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({email:b.email,password:b.password}),redirect:'manual'});
  if(!r.ok)return json({ok:false,error:'Logowanie odrzucone. Sprawdź dane lub spróbuj później.'},401);const a=await r.json();if(!await owner(env,a.access_token,c))return json({ok:false,error:'Brak uprawnień właściciela.'},403);
  const age=Math.min(3600,Math.max(1,Math.floor(Number(a.expires_in)||3600)-10));return json({ok:true},200,{'Set-Cookie':`dp23_session=${a.access_token}; Path=/; Max-Age=${age}; Secure; HttpOnly; SameSite=Strict`});
 }
 if(p==='/panel'&&req.method==='GET'){configuration(env);if(!await owner(env,cookie(req)))return redirect('/',clear);return asset(env,'/panel-v23.html');}
 if(p==='/api/v23'&&req.method==='POST'){
  configuration(env);const u=await owner(env,cookie(req));if(!u)return json({ok:false,error:'Sesja wygasła lub brak dostępu. Zaloguj się ponownie.'},401);
  const b=await readJson(req);if(!allow.has(b.method)||!Array.isArray(b.args)||b.args.length>20)return json({ok:false,error:'Niedostępna metoda.'},400);
  const out=await bridge(env,u,b.method,b.args);return json(out,out.ok?200:409);
 }
 return new Response('Nie znaleziono.',{status:404,headers:hdr});
 }catch(e){return json({ok:false,error:String(e?.message||'Błąd połączenia').slice(0,800)},502);}
}};
