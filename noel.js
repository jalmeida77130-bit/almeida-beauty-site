/* Thème de Noël Almeida Beauty : actif du 1er décembre au 6 janvier inclus, chaque année.
   Bandeau doré discret + fin liseré doré + quelques flocons légers en haut de page.
   Pour le couper tout de suite : mettre ACTIF=false. */
(function(){
var ACTIF=true;
var d=new Date(),m=d.getMonth(),j=d.getDate();
var test=/[?&]noel=1/.test(location.search);
if(!test&&(!ACTIF||!((m===11)||(m===0&&j<=6))))return;

var or='#B08A5B';
var css=document.createElement('style');
css.textContent=
'.noel-bandeau{font-family:"Jost",sans-serif;font-weight:400;font-size:13px;letter-spacing:.18em;text-transform:uppercase;text-align:center;'+
'color:#FAF6F3;background:#493F40;padding:9px 16px;margin:0;position:relative;z-index:2}'+
'.noel-bandeau em{font-family:"Cormorant Garamond",serif;font-style:italic;text-transform:none;letter-spacing:.02em;font-size:18px;font-weight:500;color:#E2C79B}'+
'.noel-bandeau span{color:#D7B57F;margin:0 10px;font-size:10px;vertical-align:2px}'+
'.noel-lisere{height:1px;background:linear-gradient(90deg,rgba(176,138,91,0),'+or+' 30%,#D7B57F 50%,'+or+' 70%,rgba(176,138,91,0));opacity:.8}'+
'.noel-flocons{position:absolute;left:0;top:0;width:100%;height:100vh;pointer-events:none;z-index:30}'+
'@media (max-width:760px){.noel-bandeau{font-size:11px;letter-spacing:.14em}.noel-bandeau em{font-size:16px}}';
document.head.appendChild(css);

function demarrer(){
  var b=document.body;
  var band=document.createElement('p');
  band.className='noel-bandeau';
  band.innerHTML='<span aria-hidden="true">✦</span><em>Belles fêtes de fin d’année</em><span aria-hidden="true">✦</span>';
  var lis=document.createElement('div');lis.className='noel-lisere';lis.setAttribute('aria-hidden','true');
  b.insertBefore(lis,b.firstChild);
  b.insertBefore(band,b.firstChild);

  var reduit=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduit)return;
  var c=document.createElement('canvas');c.className='noel-flocons';c.setAttribute('aria-hidden','true');
  b.appendChild(c);
  var ctx=c.getContext('2d');if(!ctx)return;
  var dpr=Math.min(window.devicePixelRatio||1,2),W=0,H=0,flocons=[],visible=true,dernier=0,id=null;
  var N=window.innerWidth<760?14:26;
  function taille(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  function nouveau(haut){
    var r=1.4+Math.random()*2.8;
    return {x:Math.random()*W,y:haut?-10:Math.random()*H,r:r,v:8+r*5+Math.random()*6,
      ph:Math.random()*6.28,amp:6+Math.random()*14,a:.4+Math.random()*.4,
      dore:Math.random()<.45};
  }
  taille();
  for(var k=0;k<N;k++)flocons.push(nouveau(false));
  function dessiner(t){
    id=null;
    var dt=dernier?Math.min((t-dernier)/1000,.05):0;dernier=t;
    ctx.clearRect(0,0,W,H);
    for(var k=0;k<flocons.length;k++){
      var f=flocons[k];
      f.y+=f.v*dt;f.ph+=dt*.6;
      var x=f.x+Math.sin(f.ph)*f.amp;
      // s'estompe vers le bas de l'écran pour ne pas couvrir le texte
      var fondu=Math.max(0,1-f.y/(H*.95));
      ctx.globalAlpha=f.a*fondu;
      ctx.fillStyle=f.dore?'#C9A46A':'#FFFFFF';
      if(!f.dore){ctx.shadowColor='rgba(176,138,91,.55)';ctx.shadowBlur=3;}else{ctx.shadowBlur=0;}
      ctx.beginPath();ctx.arc(x,f.y,f.r,0,6.2832);ctx.fill();
      if(f.y>H)flocons[k]=nouveau(true);
    }
    if(visible&&!document.hidden)id=requestAnimationFrame(dessiner);
  }
  function relancer(){if(id===null&&visible&&!document.hidden){dernier=0;id=requestAnimationFrame(dessiner);}}
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){visible=e[0].isIntersecting;relancer();}).observe(c);}
  document.addEventListener('visibilitychange',relancer);
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(taille,200);});
  relancer();
}
if(document.body)demarrer();else document.addEventListener('DOMContentLoaded',demarrer);
})();
