// new version online: use it. No connection: use the copy saved last time.
const V='sc-8185f92297',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sc-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('index.html');
    const net=fetch(r).then(q=>{if(q.ok)c.put('index.html',q.clone());return q;});
    if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),3500))]);})());return;}
  e.respondWith(caches.match(r).then(q=>q||fetch(r)));});
