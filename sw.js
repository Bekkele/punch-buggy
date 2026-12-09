// Opens with no signal: pages come from the network when online (so updates show up),
// and from the saved copy when offline. Libraries and fonts are cached after first use.
const C='punchbuggy-v10';
const CORE=['./','index.html','firebase-config.js','manifest.webmanifest','icon-192.png','logo.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
    return;
  }
  if(/^(www\.gstatic\.com|fonts\.gstatic\.com|fonts\.googleapis\.com)$/.test(u.hostname)&&!/firestore|identitytoolkit|securetoken/.test(u.pathname)){
    e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}));
  }
});
