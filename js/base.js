(function(){
var d=document,$$=function(s,e){return[].slice.call((e||d).querySelectorAll(s))};
var calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.ZAP='5571999586722';
window.zap=function(t){return'https://wa.me/'+ZAP+'?text='+encodeURIComponent(t)};
$$('[data-zap]').forEach(function(a){a.href=zap(a.dataset.zap);a.target='_blank';a.rel='noopener'});
/* entrada das seções */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
$$('.r').forEach(function(e){io.observe(e)});
/* vídeos: tocam ao aparecer e tentam de novo no primeiro toque */
var vs=$$('video');
function toca(v){v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){})}
var iv=new IntersectionObserver(function(es){es.forEach(function(e){e.target._v=e.isIntersecting;e.isIntersecting?toca(e.target):e.target.pause()})},{threshold:.05});
vs.forEach(function(v){iv.observe(v);v.addEventListener('canplay',function(){if(v._v)toca(v)})});
['touchstart','click','scroll'].forEach(function(n){addEventListener(n,function(){vs.forEach(function(v){if(v._v&&v.paused)toca(v)})},{passive:true})});
d.addEventListener('visibilitychange',function(){if(!d.hidden)vs.forEach(function(v){if(v._v)toca(v)})});
/* voltar ao topo */
var t=d.querySelector('.fx-t');
if(t){addEventListener('scroll',function(){t.classList.toggle('on',scrollY>500)},{passive:true});t.onclick=function(){scrollTo({top:0,behavior:calma?'auto':'smooth'})}}
/* fagulhas: sobem da brasa e reagem ao vento do dedo ou do mouse */
$$('canvas.fagulhas').forEach(function(c){
 if(calma)return;
 var x=c.getContext('2d'),W,H,P=[],vento=0,vis=false,q=+c.dataset.n||40,ult=null;
 function tam(){var r=c.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0)}
 function nova(ini){return{x:Math.random()*W,y:ini?Math.random()*H:H+8,v:.35+Math.random()*1.1,s:.7+Math.random()*1.9,f:Math.random()*6.3,a:.35+Math.random()*.65}}
 tam();addEventListener('resize',tam);for(var i=0;i<q;i++)P.push(nova(1));
 c.parentNode.addEventListener('pointermove',function(e){if(ult!==null)vento+=Math.max(-3,Math.min(3,(e.clientX-ult)*.05));ult=e.clientX},{passive:true});
 function anda(){if(!vis)return;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';vento*=.965;
  P.forEach(function(p,i){p.f+=.03;p.y-=p.v*(1+Math.abs(vento)*.5);p.x+=Math.sin(p.f)*.45+vento;
   if(p.y<-10||p.x<-30||p.x>W+30)P[i]=nova();
   var a=p.a*Math.min(1,p.y/H*1.5+.1)*(.7+.3*Math.sin(p.f*4));
   x.fillStyle='rgba(255,110,30,'+a*.22+')';x.beginPath();x.arc(p.x,p.y,p.s*3.4,0,7);x.fill();
   x.fillStyle='rgba(255,196,110,'+a+')';x.beginPath();x.arc(p.x,p.y,p.s*.8,0,7);x.fill()});
  requestAnimationFrame(anda)}
 new IntersectionObserver(function(e){var a=vis;vis=e[0].isIntersecting;if(vis&&!a){tam();anda()}}).observe(c)});
})();
