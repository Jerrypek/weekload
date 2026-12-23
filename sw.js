// Opens from the saved copy, so the app works offline. Updates download quietly for next time.
const C='weekload-1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('weekload-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true});
  const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok&&!x.redirected)c.put(r.mode==='navigate'?'./':r,x.clone());return x});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
