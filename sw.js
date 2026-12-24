// Guarda o app para abrir sem internet. Sons e fotos vêm da rede.
// Ao publicar mudanças, troque o número da versão.
const V="aves-v1",ARQ=["./","index.html","aves.js","desenho.js","sons.js","app.js","manifest.webmanifest","fonts/baloo.woff2","fonts/nunito.woff2","icons/192.png","icons/512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
