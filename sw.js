const CACHE="pme-public-shell-v22.2-20261230-zoom-proporcional",ROOT=new URL("index.html",self.registration.scope).href,NAV_ESPERA=6000;
/* R3 offline (Agente 7): (1) mensagem "pme-guardar" da página guarda os dados que a 1ª visita baixou antes de o SW assumir;
   (2) navegação: rede primeiro, mas com internet fraca (sem resposta em 6 s) entrega a cópia guardada e atualiza por trás;
   (3) limpeza de versões antigas mantida (caches pme-public-shell-* e ?v= anterior do mesmo arquivo). */
function tipo(u){const scope=new URL(self.registration.scope);if(u.origin!==scope.origin)return null;
 const rel=u.pathname.slice(scope.pathname.length);
 if(rel.startsWith("geo/")&&/^\d{2}\.json$/.test(u.pathname.split("/").pop())&&!u.search)return"geo";
 /* dados por UF, índice, PNE, indicadores extras, divisas municipais (geo), módulos js/ e PDF-lib: URL com ?v=<hash do conteúdo> */
 if(/^v=[0-9a-f]{10}$/.test(u.search.slice(1))&&(/^data\/(indice|pne|diagnostico-comparativo)\.json$/.test(rel)||/^data\/uf\/\d{2}\.json$/.test(rel)||/^data\/extra\/extra_\d{2}\.json$/.test(rel)||/^geo\/\d{2}\.json$/.test(rel)||/^js\/(mapa_municipio|graficos|offline_r3)\.js$/.test(rel)||rel==="vendor/pdf-lib.min.js"))return"dado";
 return null}
async function guardar(c,u,res){try{await c.put(u.href,res);for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname===u.pathname&&o.search!==u.search)await c.delete(k)}}catch(e){}}
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(ROOT,{cache:"reload",credentials:"omit"}))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("pme-public-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",event=>{const d=event.data||{};if(d.tipo!=="pme-guardar"||!Array.isArray(d.urls))return;
 event.waitUntil((async()=>{const c=await caches.open(CACHE);let n=0;for(const s of d.urls.slice(0,80)){let u;try{u=new URL(s)}catch(e){continue}if(!tipo(u)||await c.match(u.href))continue;
  try{const res=await fetch(u.href,{credentials:"omit"});if(res.ok){await guardar(c,u,res);n++}}catch(e){}}
  if(event.source)try{event.source.postMessage({tipo:"pme-guardado",n})}catch(e){}})())});
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=="GET"||u.origin!==scope.origin)return;
 const isNav=req.mode==="navigate"&&[scope.pathname,new URL(ROOT).pathname].includes(u.pathname);
 const t=tipo(u);
 if(!isNav&&!t)return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);
  if(t){const prior=await c.match(u.href);if(prior)return prior;
   try{const res=await fetch(req);if(res.ok){if(t==="dado")await guardar(c,u,res.clone());else{try{await c.put(u.href,res.clone())}catch(e){}}}return res}catch(e){return await c.match(u.href)||Response.error()}}
  const guardada=await c.match(ROOT);
  const rede=fetch(req).then(async res=>{if(res.ok){try{await c.put(ROOT,res.clone())}catch(e){}}return res});
  if(!guardada)return rede.catch(()=>Response.error());
  event.waitUntil(rede.catch(()=>null));
  return Promise.race([rede.catch(()=>guardada),new Promise(r=>setTimeout(()=>r(guardada),NAV_ESPERA))]);})());
});
