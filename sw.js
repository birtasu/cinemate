const CACHE="cinemate-v132";
const ASSETS=["./","./index.html","./style.css?v=132","./app.js?v=132","./mood.js?v=132","./manifest.webmanifest","./icons/icon.svg"];

self.addEventListener("install",e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}));
});

self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k.startsWith("cinemate-")&&k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(
    fetch(e.request,{cache:"no-store"})
      .then(r=>{
        if(r&&r.ok){
          const copy=r.clone();
          caches.open(CACHE).then(cache=>cache.put(e.request,copy)).catch(()=>{});
        }
        return r;
      })
      .catch(()=>caches.match(e.request))
  );
});