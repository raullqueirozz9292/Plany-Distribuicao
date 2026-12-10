// Fluxo — PWA, atualizado em 2026-12-09.
const CACHE='fluxo-github-20261210-v10';
const BASE=new URL('./',self.registration.scope);
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-32.png','./favicon.ico'].map(s=>new URL(s,BASE).href);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fluxo-github-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request, url=new URL(r.url);
  if(r.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(BASE).pathname))return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-store'}).then(response=>{
      if(response.ok){let copy=response.clone();caches.open(CACHE).then(c=>c.put(BASE.href,copy));}
      return response;
    }).catch(()=>caches.match(BASE.href)));return;
  }
  e.respondWith(fetch(r).then(response=>{
    if(response.ok){let copy=response.clone();caches.open(CACHE).then(c=>c.put(r,copy));}
    return response;
  }).catch(()=>caches.match(r)));
});
