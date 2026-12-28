const CACHE='diario-brand-20261228';
const ARQUIVOS=['./','index.html','manifest.webmanifest','assets/logo-diario-biblico.svg','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','versoes/nvv.js','versoes/blt.js','versoes/tft.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('diario-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// arquivos do app saem do aparelho; as imagens de outros sites são guardadas pelo próprio app
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
