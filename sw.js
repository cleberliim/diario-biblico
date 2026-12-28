const CACHE='diario-brand-v2';
const ARQUIVOS=['./','index.html','manifest.webmanifest','assets/logo-diario-biblico.svg','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','versoes/nvv.js','versoes/blt.js','versoes/tft.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('diario-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const cached=await c.match(e.request,{ignoreSearch:true});
  const response=cached||await fetch(e.request);
  if(!response||!(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html')))return response;
  const html=await response.text();
  const branded=html
   .replace('<title>Meu Diário Bíblico</title>','<title>Diário da Palavra</title>')
   .replace('<link rel="icon" href="icon-192.png">','<link rel="icon" type="image/svg+xml" href="assets/logo-diario-biblico.svg">')
   .replace('<meta name="apple-mobile-web-app-title" content="Diário Bíblico">','<meta name="apple-mobile-web-app-title" content="Diário da Palavra">')
   .replace('<a class="brand" href="#">Meu Diário Bíblico</a>','<a class="brand" href="#" aria-label="Diário da Palavra — início" style="display:flex;align-items:center;gap:10px"><img src="assets/logo-diario-biblico.svg" alt="" width="42" height="42" style="display:block;flex:none;object-fit:contain"><span>Diário da Palavra</span></a>');
  const headers=new Headers(response.headers);
  headers.delete('content-length');
  return new Response(branded,{status:response.status,statusText:response.statusText,headers});
 }));
});
