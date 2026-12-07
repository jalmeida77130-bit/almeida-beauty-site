/* Thème de Noël Almeida Beauty : actif du 1er décembre au 6 janvier inclus, chaque année.
   Bandeau « Joyeux Noël », suspensions dorées épurées, flocons et cristaux de neige sur toute la page.
   Pour le couper tout de suite : mettre ACTIF=false. */
(function(){
var ACTIF=true;
var d=new Date(),m=d.getMonth(),j=d.getDate();
var test=/[?&]noel=1/.test(location.search);
if(!test&&(!ACTIF||!((m===11)||(m===0&&j<=6))))return;

var or='#B08A5B';
// Suspensions dorées épurées : fils fins, cercle, étoile, losange (motif répété)
var G='#B08A5B',G2='#D7B57F';
function fil(x,y){return '<line x1="'+x+'" y1="1" x2="'+x+'" y2="'+y+'" stroke="'+G+'" stroke-width=".7"/>';}
function etoile(x,y,r){return '<path d="M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r*.8)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r*.8)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'z" fill="'+G2+'"/>';}
var guirlande='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="52" viewBox="0 0 300 52">'+
  fil(30,24)+'<circle cx="30" cy="31" r="7" fill="none" stroke="'+G+'" stroke-width="1"/><circle cx="30" cy="31" r="2" fill="'+G2+'"/>'+
  fil(95,12)+etoile(95,20,8)+
  fil(160,32)+'<path d="M160 33l6 7-6 9-6-9z" fill="none" stroke="'+G+'" stroke-width="1"/><path d="M154 40h12" stroke="'+G+'" stroke-width=".7"/>'+
  fil(222,18)+'<circle cx="222" cy="24" r="5.5" fill="'+G2+'"/><circle cx="220.3" cy="22.3" r="1.5" fill="#FFFFFF" opacity=".6"/>'+
  fil(270,8)+etoile(270,14,5)+
  '</svg>';
var css=document.createElement('style');
css.textContent=
'.noel-bandeau{font-family:"Jost",sans-serif;font-weight:400;text-align:center;color:#FAF6F3;background:#493F40;padding:10px 16px;margin:0;position:relative;z-index:2}'+
'.noel-bandeau em{font-family:"Cormorant Garamond",serif;font-style:italic;letter-spacing:.02em;font-size:20px;font-weight:500;color:#E2C79B}'+
'.noel-bandeau span{color:#D7B57F;margin:0 12px;font-size:11px;vertical-align:3px;display:inline-block;animation:noel-scintille 3s ease-in-out infinite}'+
'.noel-bandeau span+em+span{animation-delay:1.5s}'+
'@keyframes noel-scintille{0%,100%{opacity:.5;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}'+
'.noel-guirlande{border-top:1px solid #B08A5B;height:52px;margin-bottom:-26px;position:relative;z-index:3;pointer-events:none;'+
'background:url("data:image/svg+xml,'+encodeURIComponent(guirlande)+'") repeat-x center top;background-size:300px 52px}'+
'.noel-flocons{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:30}'+
'@media (max-width:760px){.noel-bandeau em{font-size:17px}.noel-guirlande{height:44px;background-size:254px 44px;margin-bottom:-18px}}'+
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
