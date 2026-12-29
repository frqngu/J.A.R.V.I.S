// Keeps the page itself on the phone, so it opens at once. Nothing personal passes through here.
const V='dcf626dc',F=['./','index.html','mind.js','orb.wasm','dots.wasm','icon.png','manifest.webmanifest','ear.js'];
const BIG='big-1',HEAVY=/\/(?:voice\.onnx|crowd\.bin|ort[^/]*)$/;  // large files that never change: fetched once
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!=V&&k!=BIG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.search&&u.search!='?talk')return;
if(HEAVY.test(u.pathname)){e.respondWith(caches.open(BIG).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(u.pathname,r.clone());return r}));return}
e.respondWith(caches.open(V).then(async c=>{const k=e.request.mode=='navigate'?'./':e.request,had=await c.match(k),get=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(!had)return get;
// the newest copy if it comes quickly, otherwise the one on the phone
e.waitUntil(get.catch(()=>{}));return Promise.race([get.catch(()=>had),new Promise(y=>setTimeout(()=>y(had),1200))])}))});
