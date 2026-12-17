const C='en-bible2027-ec6c1b5f';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('en-bible2027-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.url.endsWith('.woff2')&&e.request.url.includes('/bible-en/fonts/'))return e.respondWith(caches.open('en-font2027').then(async c=>{const h=await c.match(e.request.url);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(e.request.url,r.clone());return r}));if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')))});
