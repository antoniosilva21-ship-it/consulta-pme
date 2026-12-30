/* R3 offline (Agente 7) - colar dentro de um <script> logo antes de "<!-- /AUD69 --></body>" (depois do módulo de envio confiável).
   1) 1ª visita: assim que o service worker assume, pede a ele que guarde índice, PNE, dados da UF, mapa e PDF-lib já baixados.
   2) Prazos da consulta: guarda a última configuração recebida do servidor; sem internet usa essa cópia e, quando a conexão volta,
      busca de novo antes de reenviar (evita "O envio está fechado agora" causado pelo prazo-padrão usado offline).
   3) Pede armazenamento persistente (o navegador não apaga o rascunho para liberar espaço).
   4) Memória cheia: se o rascunho não couber, avisa a pessoa em vez de mostrar "Salvo neste aparelho".
   5) Mensagem clara para município nunca aberto neste aparelho sem internet; tenta de novo sozinho quando a conexão volta. */
(function(){"use strict";if(window.__offlineR3)return;window.__offlineR3=true;
const off=()=>navigator.onLine===false;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
/* 1) aquecer o cache do service worker */
function aquecer(){try{const sw=navigator.serviceWorker&&navigator.serviceWorker.controller;if(!sw)return;const o=location.origin,b=o+location.pathname.replace(/[^/]*$/,""),u=new Set();
 performance.getEntriesByType("resource").forEach(e=>{if(e.name.startsWith(b))u.add(e.name)});
 const D=window.PME_DATA;if(D&&D.V){u.add(b+"data/indice.json?v="+D.V.idx);u.add(b+"data/pne.json?v="+D.V.pne);if(D.V.pdf)u.add(b+"vendor/pdf-lib.min.js?v="+D.V.pdf);
  Object.keys(D.uf||{}).forEach(k=>{if(D.V.uf&&D.V.uf[k])u.add(b+"data/uf/"+k+".json?v="+D.V.uf[k])});
  const c=String(typeof S!=="undefined"&&S.cur||"").slice(0,2);if(D.V.uf&&D.V.uf[c])u.add(b+"data/uf/"+c+".json?v="+D.V.uf[c])}
 sw.postMessage({tipo:"pme-guardar",urls:[...u]})}catch(e){}}
if("serviceWorker"in navigator){navigator.serviceWorker.addEventListener("controllerchange",()=>setTimeout(aquecer,400));
 window.addEventListener("load",()=>setTimeout(aquecer,2500));
 try{const D=window.PME_DATA;if(D&&typeof D.getUF==="function"){const g=D.getUF;D.getUF=function(c){const p=g.apply(this,arguments);Promise.resolve(p).then(()=>setTimeout(aquecer,300),()=>{});return p}}}catch(e){}}
/* 2) prazos da consulta guardados */
const cfgKey=c=>"cpub-cfg:"+c;
if(typeof cpCfgCarregar==="function"){const orig=cpCfgCarregar;cpCfgCarregar=async function(c){const r=await orig.apply(this,arguments);
 try{const s=S.cpCfg;if(s&&s.cod===c){if(!s.erro&&s.cfg&&s.cfg.inicio)ls.set(cfgKey(c),{cfg:s.cfg,em:Date.now()});
  else if(s.erro){const g=ls.get(cfgKey(c));if(g&&g.cfg){s.cfg=g.cfg;if(S.cur===c)try{render()}catch(e){}}}}}catch(e){}return r}}
function recarregarCfg(c){if(!c||!S.cpCfg||S.cpCfg.cod!==c||!S.cpCfg.erro)return Promise.resolve();S.cpCfg=null;S.cpCfgCarr=null;return cpCfgCarregar(c)}
if(typeof cpEnviar==="function"){const orig=cpEnviar;cpEnviar=async function(c){if(!off())try{await recarregarCfg(c)}catch(e){}return orig.apply(this,arguments)}}
/* 3) armazenamento persistente (Chrome/Android concede sem perguntar a sites usados com frequência) */
let pediu=false;function persistir(){if(pediu)return;pediu=true;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{})}catch(e){}}
/* 4) memória cheia */
let cheia=false,avisou=false;const MSG_CHEIA="Memória do aparelho cheia: suas últimas respostas não puderam ser salvas. Libere espaço (apague fotos ou vídeos) e continue com esta página aberta.";
function conferir(c){const t=S.cp&&S.cp[c];if(!t||t.et==="ok")return;const g=ls.get(cpRascKey(c));const ok=!!g&&g.et===t.et&&g.i===t.i&&JSON.stringify(g.resp||{})===JSON.stringify(t.resp||{});
 let cabe=true;if(!ok){try{localStorage.setItem("cpub-teste","x".repeat(JSON.stringify(t).length+64));localStorage.removeItem("cpub-teste")}catch(e){cabe=false;try{localStorage.removeItem("cpub-teste")}catch(e){}}}
 cheia=!ok&&!cabe;if(cheia&&!avisou){avisou=true;try{toast(MSG_CHEIA)}catch(e){}}if(!cheia)avisou=false;selo()}
if(typeof cpRascSalvar==="function"){const orig=cpRascSalvar;cpRascSalvar=function(c){const r=orig.apply(this,arguments);persistir();setTimeout(()=>conferir(c),900);return r}}
function selo(){const s=document.getElementById("ec-selo");if(!s||s.hidden)return;const t=s.querySelector(".ec-txt");if(cheia&&/^Salvo neste aparelho/.test(t.textContent)){s.dataset.estado="pendente";t.textContent="Não salvo: memória do aparelho cheia"}}
/* 5) município nunca aberto neste aparelho, sem internet */
const DICA="Sem internet. Este município ainda não foi aberto neste aparelho. Os municípios que você já abriu com internet funcionam sem conexão. Quando a internet voltar, a página carrega sozinha.";
function dica(){const v=document.getElementById("view");if(!v)return;const e=v.querySelector(".cp-err,[role=alert]");if(!e||!/carregar/i.test(e.textContent))return;
 let d=v.querySelector("#pme-off-dica");if(off()){if(!d){d=document.createElement("p");d.id="pme-off-dica";d.className="nota";d.setAttribute("role","status");e.after(d)}if(d.textContent!==DICA)d.textContent=DICA}else if(d)d.remove()}
if(typeof render==="function"){const orig=render;render=function(){const r=orig.apply(this,arguments);try{selo();dica()}catch(e){}return r}}
window.addEventListener("offline",()=>setTimeout(dica,50));
window.addEventListener("online",()=>{const v=document.getElementById("view"),e=v&&v.querySelector(".cp-err,[role=alert]");
 if(e&&/carregar/i.test(e.textContent)){const b=v.querySelector('[data-pme="recarregar-pagina"]');setTimeout(()=>{if(b)b.click();else location.reload()},800);return}
 const c=typeof S!=="undefined"&&S.cur;if(c)recarregarCfg(c).catch(()=>{})});
window.offlineR3={aquecer,conferir:c=>conferir(c),cheia:()=>cheia};
})();
