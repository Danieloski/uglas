// copia dell'app sul telefono: si apre subito anche senza rete e si aggiorna per la volta dopo
const CACHE='intonazione';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const cache=caches.open(CACHE);
  const fresh=cache.then(c=>fetch(e.request).then(async res=>{if(res.ok)await c.put(key,res.clone());return res}));
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(cache.then(c=>c.match(key)).then(hit=>hit||fresh));
});
