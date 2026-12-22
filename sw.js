// Newest version first, the kept one when there is no network
const KEEP='greenhorizon-0.43.0b',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','ogg-vorbis-decoder.min.js']
self.addEventListener('install',e=>e.waitUntil(caches.open(KEEP).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('greenhorizon-')&&n!==KEEP).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 const key=e.request.mode==='navigate'?'./':e.request
 e.respondWith(fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{
  if(r.ok){const copy=r.clone();e.waitUntil(caches.open(KEEP).then(c=>c.put(key,copy)))}
  return r
 }).catch(()=>caches.match(key).then(r=>r||Response.error())))
})
