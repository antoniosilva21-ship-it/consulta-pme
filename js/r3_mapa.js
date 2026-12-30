/* R3 — linha de chamada em curva, sem duplicar a transição nativa do mapa.
   A seleção e os controles de zoom são responsabilidade exclusiva do mapa principal.
   Não intercepta cliques, não cria eventos sintéticos nem reinicia animações. */
(function () {
  "use strict";
  function pts(d) {
    var n=(d.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi)||[]).map(Number),r=[];
    for(var i=0;i+1<n.length;i+=2)r.push([n[i],n[i+1]]);
    return r;
  }
  function curva(l) {
    var d=l.getAttribute("d")||"";
    if(!d||/[Cc]/.test(d))return;
    var P=pts(d);if(P.length<2)return;
    var a=P[0],z=P[P.length-1],svg=l.closest("svg"),c=svg&&svg.classList.contains("pmm-compact"),nd;
    if(!c){
      var dx=z[0]-a[0],sobe=Math.max(70,Math.abs(z[1]-a[1])*.5+60),top=Math.min(a[1],z[1])-sobe;
      nd="M"+a[0]+" "+a[1]+"C"+(a[0]+dx*.12).toFixed(1)+" "+top.toFixed(1)+" "+(z[0]-dx*.42).toFixed(1)+" "+z[1]+" "+z[0]+" "+z[1];
    }else{
      var dy=z[1]-a[1];
      nd="M"+a[0]+" "+a[1]+"C"+a[0]+" "+(a[1]+dy*.6).toFixed(1)+" "+z[0]+" "+(z[1]-dy*.6).toFixed(1)+" "+z[0]+" "+z[1];
    }
    if(d!==nd)l.setAttribute("d",nd);
  }
  function examinar(node,linhas){
    if(node.nodeType!==1)return;
    if(node.matches("path.pmm-linha"))linhas.add(node);
    node.querySelectorAll("path.pmm-linha").forEach(function(l){linhas.add(l)});
  }
  var view=document.getElementById("view")||document.body;
  if(!view)return;
  var linhas=new Set();
  examinar(view,linhas);linhas.forEach(curva);
  if(typeof MutationObserver==="function")new MutationObserver(function(ms){
    var linhas=new Set();
    ms.forEach(function(m){
      if(m.type==="attributes"){
        if(m.target.matches("path.pmm-linha"))linhas.add(m.target);
      }else{
        m.addedNodes.forEach(function(n){examinar(n,linhas)});
      }
    });
    linhas.forEach(function(l){if(l.isConnected)curva(l)});
  }).observe(view,{childList:true,subtree:true,attributes:true,attributeFilter:["d"]});
})();
