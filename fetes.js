/* Horaires des fêtes, partagés par toutes les pages : remplit les éléments data-fetes.
   Chaque jour disparaît de la liste une fois passé, et la mention entière après la dernière date. */
(function(){
var JOURS=[
  ['2026-12-24','24 décembre\u00a0: 9h à 17h'],
  ['2026-12-25','25 décembre\u00a0: fermé'],
  ['2026-12-31','31 décembre\u00a0: 9h à 18h'],
  ['2027-01-01','1er janvier\u00a0: fermé']
];
var maintenant=new Date();
var restants=JOURS.filter(function(j){return maintenant<=new Date(j[0]+'T23:59:59');});
if(!restants.length)return;
[].forEach.call(document.querySelectorAll('[data-fetes]'),function(el){
  var titre=document.createElement('strong');
  titre.style.fontWeight='500';
  titre.textContent='Horaires des fêtes';
  el.appendChild(titre);
  restants.forEach(function(j){
    el.appendChild(document.createElement('br'));
    el.appendChild(document.createTextNode(j[1]));
  });
  el.hidden=false;
});
})();
