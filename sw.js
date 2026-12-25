const C='ncs-v21';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'vendor/eng.traineddata.gz', 'vendor/pdf-lib.min.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'vendor/tesseract-core-lstm.wasm.js', 'vendor/tesseract-core-simd-lstm.wasm.js', 'vendor/tesseract.min.js', 'vendor/worker.min.js'])).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// bundled tools: saved copy first. App files: network first, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));}return r;});
  e.respondWith(e.request.url.includes('/vendor/')?caches.match(e.request).then(m=>m||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})));});
