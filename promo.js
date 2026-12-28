// Partagé par l'accueil et les pages ongles, cils, visage-sourcils, montereau
// 4. Promotion -15 % : prix barrés jusqu'à la date de fin (pour retirer une offre : mettre sa date à '')
// PROMO_FIN : offre sur toutes les prestations (bandeaux .promo-lancement)
// PROMO_VISAGE_FIN : offre sur les trois soins du visage seulement (bandeaux .promo-visage)
// Après PROMO_FIN, les éléments .apres-promo (carte de fidélité) remplacent les bandeaux de l'offre
(function(){
var PROMO_FIN='2026-12-31',PROMO_VISAGE_FIN='2027-01-31',PROMO_TAUX=15;
function encours(fin){return !!fin&&new Date()<=new Date(fin+'T23:59:59');}
function chaque(sel,f){[].forEach.call(document.querySelectorAll(sel),f);}
function cacher(el){el.style.display='none';}
var tout=encours(PROMO_FIN),visage=encours(PROMO_VISAGE_FIN);
if(!tout){chaque('.promo-lancement',cacher);chaque('.apres-promo',function(el){el.hidden=false;});}
if(!visage)chaque('.promo-visage',cacher);
if(!tout&&!visage)return;
var sec=document.getElementById('prestations');if(!sec)return;
function fmt(n){return n.toFixed(2).replace('.',',').replace(',00','')+' €';}
function enPromo(nom){
  if(visage&&/glass skin|soin signature|soin visage découverte/i.test(nom))return true;
  return tout&&!/dépose|épilation au fil|french|baby boomer|nail art|strass/i.test(nom);
}
function badge(el){
  var b=document.createElement('span');b.textContent='−'+PROMO_TAUX+' %';
  b.style.cssText="margin-left:12px;vertical-align:middle;font-family:'Jost',sans-serif;font-size:14px;font-weight:500;letter-spacing:.05em;background:#8C4A3E;color:#FAF6F3;padding:4px 10px;border-radius:999px";
  el.appendChild(b);
}
[].forEach.call(sec.querySelectorAll('li'),function(li){
  var sp=li.children;
  // Offre visage seule : la pastille va sur le sous-titre « Soins visage », pas sur toute la carte
  if(!sp.length&&!tout&&/^soins visage$/i.test(li.textContent.trim())){badge(li);return;}
  if(sp.length<2)return;var p=sp[sp.length-1],nom=sp[0].textContent;
  var m=p.textContent.trim().match(/^(\d+(?:,\d+)?) €$/);if(!m)return;
  if(!enPromo(nom))return;
  var v=parseFloat(m[1].replace(',','.')),r=Math.round(v*(100-PROMO_TAUX))/100;
  p.innerHTML='<s style="color:#8E7F7C;font-weight:300;margin-right:8px">'+fmt(v)+'</s><span style="color:#8C4A3E;font-weight:500">'+fmt(r)+'</span>';
  p.setAttribute('aria-label','Prix habituel '+fmt(v)+', prix promotion '+fmt(r));
});
if(tout)[].forEach.call(sec.querySelectorAll('h3'),badge);
})();
