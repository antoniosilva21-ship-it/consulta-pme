/* R3 — selos institucionais no topo da capa e capa inicial com foco no mapa */
(function(){
 var SEL=[
  ['A','A S Silva','Consultoria','as'],
  ['PME','Plano Municipal','2027–2037','pme'],
  ['PNE','Plano Nacional','2026–2036','pne'],
  ['FNE','Fórum Nacional','de Educação','fne']];
 function faixa(){var d=document.createElement('div');d.className='r3-selos';d.setAttribute('role','list');d.setAttribute('aria-label','Realização e referências da consulta');
  SEL.forEach(function(s){var i=document.createElement('div');i.className='r3-selo r3-'+s[3];i.setAttribute('role','listitem');
   var e=document.createElement('span');e.className='r3-emb';e.setAttribute('aria-hidden','true');e.textContent=s[0];
   var t=document.createElement('span');t.className='r3-tx';var b=document.createElement('b');b.textContent=s[1];var m=document.createElement('span');m.textContent=s[2];t.append(b,m);
   var sr=document.createElement('span');sr.className='sr';sr.textContent=s[0]+' – ';i.append(sr,e,t);d.appendChild(i)});return d}
 function aplicar(){document.querySelectorAll('.pc-seals').forEach(function(x){x.remove()});var hd=document.querySelector('#view .cp > .cp-hd');if(!hd)return;
  var sec=hd.parentElement;
  if(!(hd.previousElementSibling&&hd.previousElementSibling.classList.contains('r3-selos')))sec.insertBefore(faixa(),hd);
  var home=!!hd.querySelector('.d-feat');hd.classList.toggle('r3-home',home);
  if(home){hd.querySelectorAll(':scope > .pc-seals, :scope > .d-hero-lead').forEach(function(x){x.remove()})}
  else{hd.querySelectorAll(':scope > .pc-seals').forEach(function(x){x.remove()})}}
 function ini(){aplicar();new MutationObserver(function(){aplicar()}).observe(document.body,{childList:true,subtree:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ini);else ini();
})();
