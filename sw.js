// Keeps the page itself on the phone, so it opens at once. Nothing personal passes through here.
const V='972eef19',F=['./','index.html','mind.js','orb.wasm','dots.wasm','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.search&&u.search!='?talk')return;
e.respondWith(caches.open(V).then(async c=>{const k=e.request.mode=='navigate'?'./':e.request,had=await c.match(k),get=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(had){e.waitUntil(get.catch(()=>{}));return had}return get}))});
