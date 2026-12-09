// Keeps the app opening with no signal: serves the last saved copy, refreshes it in the background.
const C='punchbuggy-v2';
const CORE=['./','index.html','firebase-config.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  const ok=u.origin===location.origin||/(^|\.)(gstatic\.com|googleapis\.com)$/.test(u.hostname)&&!/firestore|identitytoolkit|securetoken/.test(u.hostname);
  if(!ok)return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
