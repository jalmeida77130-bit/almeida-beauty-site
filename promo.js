// Partagé par l'accueil et les pages ongles, cils, visage-sourcils
// 4. Promotion -15 % : prix barrés jusqu'à la date de fin (pour retirer : mettre PROMO_FIN à '' ou supprimer ce bloc)
// Après cette date, les éléments .apres-promo (carte de fidélité) remplacent les bandeaux de l'offre
(function(){
var PROMO_FIN='2026-12-31',PROMO_TAUX=15;
if(!PROMO_FIN||new Date()>new Date(PROMO_FIN+'T23:59:59')){[].forEach.call(document.querySelectorAll('.promo-lancement'),function(el){el.style.display='none';});[].forEach.call(document.querySelectorAll('.apres-promo'),function(el){el.hidden=false;});return;}
var sec=document.getElementById('prestations');if(!sec)return;
function fmt(n){return n.toFixed(2).replace('.',',').replace(',00','')+' €';}
[].forEach.call(sec.querySelectorAll('li'),function(li){
  var sp=li.children;if(sp.length<2)return;var p=sp[sp.length-1],nom=sp[0].textContent;
  var m=p.textContent.trim().match(/^(\d+(?:,\d+)?) €$/);if(!m)return;
  if(/dépose|épilation au fil|french|baby boomer|nail art|strass/i.test(nom))return;
  var v=parseFloat(m[1].replace(',','.')),r=Math.round(v*(100-PROMO_TAUX))/100;
  p.innerHTML='<s style="color:#8E7F7C;font-weight:300;margin-right:8px">'+fmt(v)+'</s><span style="color:#8C4A3E;font-weight:500">'+fmt(r)+'</span>';
  p.setAttribute('aria-label','Prix habituel '+fmt(v)+', prix promotion '+fmt(r));
});
[].forEach.call(sec.querySelectorAll('h3'),function(h){
  var b=document.createElement('span');b.textContent='−'+PROMO_TAUX+' %';
  b.style.cssText="margin-left:12px;vertical-align:middle;font-family:'Jost',sans-serif;font-size:14px;font-weight:500;letter-spacing:.05em;background:#8C4A3E;color:#FAF6F3;padding:4px 10px;border-radius:999px";
  h.appendChild(b);
});
})();
