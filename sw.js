/* TRÍADE Studio: funciona sem internet e se atualiza sozinho. Os dados ficam no aparelho (IndexedDB), não aqui. */
const V="triade-6211e33ed7";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("triade-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 /* página: tenta a versão nova, sem internet usa a guardada */
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put("./index.html",cp));return r}).catch(()=>caches.match("./index.html")));return}
 e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)));
});
