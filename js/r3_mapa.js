/* R3 — transição ao escolher o município no mapa da capa, entrada animada do mapa do município e linha de chamada em curva */
(function(){
 var NS='http://www.w3.org/2000/svg';
 function semMov(){var d=document.documentElement;if(d.classList.contains('no-motion')||d.classList.contains('a11y-rm'))return true;try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 /* 1. Capa: zoom suave até o município antes de abrir a consulta */
 var LIBERA=false;
 document.addEventListener('click',function(ev){
  if(LIBERA||semMov())return;
  var p=ev.target&&ev.target.closest&&ev.target.closest('svg.pmx-svg path.pmx-mun');if(!p)return;
  var svg=p.ownerSVGElement;if(!svg||svg.dataset.r3z)return;
  ev.stopImmediatePropagation();ev.preventDefault();
  var vb0=(svg.getAttribute('viewBox')||'0 0 100 100').split(/[\s,]+/).map(Number);
  var b=p.getBBox();var lado=Math.max(Math.max(b.width,b.height)*7,vb0[2]*.45);if(lado>vb0[2])lado=vb0[2];var alvo=[b.x+b.width/2-lado/2,b.y+b.height/2-lado/2,lado,lado];
  svg.dataset.r3z='1';svg.classList.add('r3-indo');p.classList.add('r3-alvo');
  LIBERA=true;try{p.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))}finally{LIBERA=false}
  var t0=performance.now(),dur=420;
  (function passo(now){if(!svg.isConnected)return;var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);
   svg.setAttribute('viewBox',vb0.map(function(v,i){return (v+(alvo[i]-v)*e).toFixed(2)}).join(' '));
   if(k<1)requestAnimationFrame(passo);else delete svg.dataset.r3z})(t0);
 },true);
 /* 2. Linha de chamada em curva */
 function pts(d){var n=(d.match(/-?\d+(\.\d+)?/g)||[]).map(Number),r=[];for(var i=0;i+1<n.length;i+=2)r.push([n[i],n[i+1]]);return r}
 function curva(l){var d=l.getAttribute('d')||'';if(!d||d.indexOf('C')>=0||l.dataset.r3d===d)return;var P=pts(d);if(P.length<2)return;
  var a=P[0],z=P[P.length-1],c=l.closest('svg')&&l.closest('svg').classList.contains('pmm-compact'),nd;
  if(!c){var dx=z[0]-a[0],sobe=Math.max(70,Math.abs(z[1]-a[1])*.5+60),top=Math.min(a[1],z[1])-sobe;
   nd='M'+a[0]+' '+a[1]+'C'+(a[0]+dx*.12).toFixed(1)+' '+top.toFixed(1)+' '+(z[0]-dx*.42).toFixed(1)+' '+z[1]+' '+z[0]+' '+z[1]}
  else{var dy=z[1]-a[1];nd='M'+a[0]+' '+a[1]+'C'+a[0]+' '+(a[1]+dy*.6).toFixed(1)+' '+z[0]+' '+(z[1]-dy*.6).toFixed(1)+' '+z[0]+' '+z[1]}
  l.dataset.r3d=nd;l.setAttribute('d',nd)}
 /* 3. Entrada do mapa do município: parte do município e abre para o estado */
 function entrada(svg){if(svg.dataset.r3e)return;svg.dataset.r3e='1';if(semMov())return;
  var est=svg.querySelector('.pmm-estado'),mun=svg.querySelector('.pmm-sel path, .pmm-mun');if(!est||!mun)return;
  var vb=(svg.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number),R=svg.getBoundingClientRect(),m=mun.getBoundingClientRect();
  if(!R.width||!vb[2])return;var x=(m.left+m.width/2-R.left)/R.width*vb[2]+vb[0],y=(m.top+m.height/2-R.top)/R.height*vb[3]+vb[1];
  est.style.transformOrigin=x.toFixed(1)+'px '+y.toFixed(1)+'px';svg.classList.add('r3-entra');var n=0;(function g(){if(!svg.classList.contains('r3-entra'))svg.classList.add('r3-entra');if(++n<20)requestAnimationFrame(g)})();setTimeout(function(){svg.classList.remove('r3-entra')},3200)}
 function varrer(){document.querySelectorAll('path.pmm-linha').forEach(curva);document.querySelectorAll('svg.pmm-svg').forEach(entrada)}
 new MutationObserver(function(ms){var ok=false;for(var i=0;i<ms.length;i++){var t=ms[i].target;if(ms[i].type==='attributes'){if(t.classList&&t.classList.contains('pmm-linha'))curva(t)}else ok=true}if(ok)varrer()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['d']});
 varrer();
})();
