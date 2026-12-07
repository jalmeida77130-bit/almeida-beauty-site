/* Thème de Noël Almeida Beauty : actif du 1er décembre au 6 janvier inclus, chaque année.
   Bandeau « Joyeux Noël », guirlande de sapin à boules, flocons et cristaux de neige sur toute la page.
   Pour le couper tout de suite : mettre ACTIF=false. */
(function(){
var ACTIF=true;
var d=new Date(),m=d.getMonth(),j=d.getDate();
var test=/[?&]noel=1/.test(location.search);
if(!test&&(!ACTIF||!((m===11)||(m===0&&j<=6))))return;

var or='#B08A5B';
// Guirlande de sapin (motif répété) avec boules dorées et bordeaux
function swag(x,boule){
  return '<path d="M'+x+' 3 Q'+(x+80)+' 30 '+(x+160)+' 3" fill="none" stroke="#2F4A3C" stroke-width="8" stroke-dasharray="1.6 1.2" stroke-linecap="round"/>'+
  '<path d="M'+x+' 4 Q'+(x+80)+' 29 '+(x+160)+' 4" fill="none" stroke="#557A62" stroke-width="4.5" stroke-dasharray="1 2.2" stroke-linecap="round"/>'+
  '<path d="M'+x+' 2 Q'+(x+80)+' 28 '+(x+160)+' 2" fill="none" stroke="#C9A46A" stroke-width=".8" opacity=".9"/>'+
  '<line x1="'+(x+80)+'" y1="17" x2="'+(x+80)+'" y2="23" stroke="#B08A5B" stroke-width=".8"/>'+
  '<rect x="'+(x+78)+'" y="22" width="4" height="3" rx=".6" fill="#B08A5B"/>'+
  '<circle cx="'+(x+80)+'" cy="31" r="6.5" fill="'+boule+'"/>'+
  '<circle cx="'+(x+77.8)+'" cy="28.8" r="1.8" fill="#FFFFFF" opacity=".55"/>'+
  '<path d="M'+x+' 0 l1.6 3.4 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#D7B57F"/>';
}
var guirlande='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="40" viewBox="0 0 320 40">'+
  swag(0,'#C9A46A')+swag(160,'#8C4A3E')+'</svg>';
var css=document.createElement('style');
css.textContent=
'.noel-bandeau{font-family:"Jost",sans-serif;font-weight:400;text-align:center;color:#FAF6F3;background:#493F40;padding:10px 16px;margin:0;position:relative;z-index:2}'+
'.noel-bandeau em{font-family:"Cormorant Garamond",serif;font-style:italic;letter-spacing:.02em;font-size:20px;font-weight:500;color:#E2C79B}'+
'.noel-bandeau span{color:#D7B57F;margin:0 12px;font-size:11px;vertical-align:3px;display:inline-block;animation:noel-scintille 3s ease-in-out infinite}'+
'.noel-bandeau span+em+span{animation-delay:1.5s}'+
'@keyframes noel-scintille{0%,100%{opacity:.5;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}'+
'.noel-guirlande{height:40px;margin-bottom:-22px;position:relative;z-index:3;pointer-events:none;'+
'background:url("data:image/svg+xml,'+encodeURIComponent(guirlande)+'") repeat-x center top;background-size:320px 40px}'+
'.noel-flocons{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:30}'+
'@media (max-width:760px){.noel-bandeau em{font-size:17px}.noel-guirlande{height:34px;background-size:272px 34px;margin-bottom:-14px}}'+
'@media (prefers-reduced-motion: reduce){.noel-bandeau span{animation:none}}';
document.head.appendChild(css);

function demarrer(){
  var b=document.body;
  var band=document.createElement('p');
  band.className='noel-bandeau';
  band.innerHTML='<span aria-hidden="true">✦</span><em>Joyeux Noël &amp; belles fêtes</em><span aria-hidden="true">✦</span>';
  var gu=document.createElement('div');gu.className='noel-guirlande';gu.setAttribute('aria-hidden','true');
  b.insertBefore(gu,b.firstChild);
  b.insertBefore(band,b.firstChild);

  var reduit=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduit)return;
  var c=document.createElement('canvas');c.className='noel-flocons';c.setAttribute('aria-hidden','true');
  b.appendChild(c);
  var ctx=c.getContext('2d');if(!ctx)return;
  var dpr=Math.min(window.devicePixelRatio||1,2),W=0,H=0,flocons=[],dernier=0,id=null;
  var N=window.innerWidth<760?38:70;
  // Motifs pré-dessinés (rapide sur mobile) : point et cristal, blanc ou doré
  function motif(cristal,coul){
    var S=48,o=document.createElement('canvas');o.width=o.height=S;var g=o.getContext('2d');
    g.translate(S/2,S/2);g.shadowColor='rgba(140,105,60,.6)';g.shadowBlur=4;
    g.strokeStyle=g.fillStyle=coul;g.lineCap='round';
    if(!cristal){g.beginPath();g.arc(0,0,9,0,6.2832);g.fill();return o;}
    g.lineWidth=2.6;
    for(var i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.beginPath();
      g.moveTo(0,0);g.lineTo(0,-19);
      g.moveTo(0,-8);g.lineTo(-5,-13);g.moveTo(0,-8);g.lineTo(5,-13);
      g.moveTo(0,-13);g.lineTo(-3.5,-17);g.moveTo(0,-13);g.lineTo(3.5,-17);
      g.stroke();g.restore();}
    return o;
  }
  var M=[motif(false,'#FFFFFF'),motif(false,'#C9A46A'),motif(true,'#FFFFFF'),motif(true,'#C9A46A')];
  function taille(){W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  function nouveau(haut){
    var cristal=Math.random()<.45,s=cristal?8+Math.random()*9:3+Math.random()*5;
    return {x:Math.random()*W,y:haut?-20:Math.random()*H,s:s,v:14+s*2.2+Math.random()*12,
      ph:Math.random()*6.28,amp:8+Math.random()*18,a:.6+Math.random()*.35,
      rot:Math.random()*6.28,vr:(Math.random()-.5)*.8,
      img:M[(cristal?2:0)+(Math.random()<.4?1:0)]};
  }
  taille();
  for(var k=0;k<N;k++)flocons.push(nouveau(false));
  function dessiner(t){
    id=null;
    var dt=dernier?Math.min((t-dernier)/1000,.05):0;dernier=t;
    ctx.clearRect(0,0,W,H);
    for(var k=0;k<flocons.length;k++){
      var f=flocons[k];
      f.y+=f.v*dt;f.ph+=dt*.6;f.rot+=f.vr*dt;
      var x=f.x+Math.sin(f.ph)*f.amp;
      // s'estompe en bas d'écran (barre WhatsApp / Appeler sur mobile)
      var fondu=Math.min(1,Math.max(0,(H-f.y)/(H*.18)));
      ctx.globalAlpha=f.a*fondu;
      ctx.save();ctx.translate(x,f.y);ctx.rotate(f.rot);
      ctx.drawImage(f.img,-f.s,-f.s,f.s*2,f.s*2);ctx.restore();
      if(f.y>H+20)flocons[k]=nouveau(true);
    }
    if(!document.hidden)id=requestAnimationFrame(dessiner);
  }
  function relancer(){if(id===null&&!document.hidden){dernier=0;id=requestAnimationFrame(dessiner);}}
  document.addEventListener('visibilitychange',relancer);
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(taille,200);});
  relancer();
}
if(document.body)demarrer();else document.addEventListener('DOMContentLoaded',demarrer);
})();
