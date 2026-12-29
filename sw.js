const CACHE="pme-public-shell-v7-20261229-metodologia",ROOT=new URL("index.html",self.registration.scope).href;
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(ROOT,{cache:"reload",credentials:"omit"}))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("pme-public-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=="GET"||u.origin!==scope.origin)return;
 const isNav=req.mode==="navigate"&&[scope.pathname,new URL(ROOT).pathname].includes(u.pathname);
 const geo=u.pathname.startsWith(scope.pathname+"geo/")&&/^\d{2}\.json$/.test(u.pathname.split("/").pop())&&!u.search;
 /* dados por UF, índice, PNE, indicadores extras, divisas municipais (geo), módulos js/ e PDF-lib: URL com ?v=<hash do conteúdo>, então a cópia guardada nunca fica velha */
 const rel=u.pathname.slice(scope.pathname.length);
 const dado=/^v=[0-9a-f]{10}$/.test(u.search.slice(1))&&(/^data\/(indice|pne|diagnostico-comparativo)\.json$/.test(rel)||/^data\/uf\/\d{2}\.json$/.test(rel)||/^data\/extra\/extra_\d{2}\.json$/.test(rel)||/^geo\/\d{2}\.json$/.test(rel)||/^js\/(mapa_municipio|graficos)\.js$/.test(rel)||rel==="vendor/pdf-lib.min.js");
 if(!isNav&&!geo&&!dado)return;
 const key=isNav?ROOT:u.href;
 event.respondWith((async()=>{const c=await caches.open(CACHE);if(geo||dado){const prior=await c.match(key);if(prior)return prior}
 try{const res=await fetch(req);if(res.ok){try{await c.put(key,res.clone());if(dado){for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname===u.pathname&&o.search!==u.search)await c.delete(k)}}}catch(e){}}return res}catch(e){return await c.match(key)||Response.error()}})());
});
