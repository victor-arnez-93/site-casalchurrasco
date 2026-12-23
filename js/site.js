(function(){
var $=function(i){return document.getElementById(i)},calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
var IT=[['Picanha','picanha','Espeto girando sobre o carvão, com a capa de gordura dourada e o centro rosado.','50% 60%'],
['Costela','costela','Assada na brasa, dourada por fora e fatiada na hora, na tábua.','50% 50%'],
['Linguiça','linguica','Dourada no espeto e cortada em rodelas para abrir o apetite.','50% 60%'],
['Frango na brasa','frango','Temperado, bem dourado por fora e suculento por dentro.','50% 75%'],
['Pão com carne desfiada','pao','Pão tostado na brasa, recheado com carne desfiada e cortado para dividir.','50% 30%'],
['Queijo na brasa','queijo','Direto da grelha, tostadinho e servido quente.','50% 40%'],
['Abacaxi na brasa','abacaxi','A sobremesa do casal: caramelizado no fogo e finalizado no prato.','50% 50%']];
var N=IT.length,PA=360/N,maq=$('maq'),aro=$('aro'),box=$('itens'),esc=[],at=-1;
/* aro da roda */
var g='',R=236,p=[],q=[];for(var i=0;i<N;i++){var a=(i*PA+90)*Math.PI/180,x=300+R*Math.cos(a),y=300+R*Math.sin(a);p.push(x+','+y);q.push((300+R*.8*Math.cos(a))+','+(300+R*.8*Math.sin(a)));
g+='<path d="M300 300L'+x+' '+y+'" stroke="#2b2420" stroke-width="17"/><path d="M300 300L'+x+' '+y+'" stroke="url(#ac2)" stroke-width="11"/>'}
aro.innerHTML='<defs><linearGradient id="ac2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="600"><stop stop-color="#cfc5b8"/><stop offset=".5" stop-color="#7d746b"/><stop offset="1" stop-color="#b8aea2"/></linearGradient></defs>'+g+'<polygon points="'+p.join(' ')+'" fill="none" stroke="#2b2420" stroke-width="20"/><polygon points="'+p.join(' ')+'" fill="none" stroke="url(#ac2)" stroke-width="13"/><polygon points="'+q.join(' ')+'" fill="none" stroke="url(#ac2)" stroke-width="6"/><circle cx="300" cy="300" r="66" fill="#1b1411" stroke="url(#ac2)" stroke-width="9"/>';
var els=IT.map(function(t,i){var b=document.createElement('button');b.className='it';b.type='button';b.setAttribute('aria-label',t[0]);b.innerHTML='<img src="../img/'+t[1]+'.webp" alt="" draggable="false" style="object-position:'+t[3]+'">';b.onclick=function(){if(!mexeu)vai(i)};box.appendChild(b);return b});
var ang=0,vel=0,alvo=null,seg=false,mexeu=false,ini=0,tocou=false,vis=false,ultA=0,W=1;
function mede(){W=maq.clientWidth}addEventListener('resize',function(){mede();poe()});
function poe(){aro.style.transform='rotate('+ang+'deg)';var m=-2,mi=0;
 els.forEach(function(e,i){var a=(ang+i*PA+90)*Math.PI/180,s=Math.sin(a),k=.82+Math.max(0,s-.55)*.75;if(s>m){m=s;mi=i}
  e.style.transform='translate('+W*(.5+.3933*Math.cos(a))+'px,'+W*(.5+.3933*s)+'px) scale('+k+')';e.style.zIndex=s>.8?3:1});
 if(mi!==at){at=mi;mostra()}}
function mostra(){var t=IT[at];els.forEach(function(e,i){e.classList.toggle('at',i===at)});$('f-nome').textContent=t[0];$('f-txt').textContent=t[2];
 var im=$('f-img');im.style.opacity=.2;setTimeout(function(){im.src='../img/'+t[1]+'.webp';im.alt=t[0];im.style.objectPosition=t[3];im.style.opacity=1},140);botao()}
function botao(){$('por').textContent=esc.indexOf(at)<0?'Colocar no churrasco':'Tirar do churrasco'}
function perto(i){var d=((-i*PA-ang)%360+540)%360-180;return ang+d}
function vai(i){tocou=true;alvo=perto((i+N)%N);vel=0;liga()}
var rod=false;function liga(){if(!rod&&vis){rod=true;requestAnimationFrame(anda)}}
function anda(){if(!vis){rod=false;return}
 if(!seg){if(alvo!==null){var d=alvo-ang;ang+=calma?d:d*.12;if(Math.abs(d)<.05){ang=alvo;alvo=null}}
  else if(Math.abs(vel)>.15){ang+=vel;vel*=.965;if(Math.abs(vel)<=.15){vel=0;alvo=perto(at)}}
  else if(!tocou&&!calma)ang+=.13;else{poe();rod=false;return}}
 poe();requestAnimationFrame(anda)}
function ac(e){var r=maq.getBoundingClientRect();return Math.atan2(e.clientY-r.top-W*.5,e.clientX-r.left-W*.5)*180/Math.PI}
maq.addEventListener('pointerdown',function(e){seg=true;mexeu=false;ini=e.clientX;ultA=ac(e);vel=0;alvo=null;tocou=true;liga()});
addEventListener('pointermove',function(e){if(!seg)return;if(Math.abs(e.clientX-ini)>6)mexeu=true;if(!mexeu)return;var a=ac(e),d=((a-ultA)%360+540)%360-180;ultA=a;ang+=d;vel=vel*.5+d*.5},{passive:true});
function solta(){if(!seg)return;seg=false;if(Math.abs(vel)<=.15)alvo=perto(at);liga();setTimeout(function(){mexeu=false},30)}
addEventListener('pointerup',solta);addEventListener('pointercancel',solta);
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){mede();poe();liga()}}).observe(maq);
$('ant').onclick=function(){vai(at-1)};$('prox').onclick=function(){vai(at+1)};
$('por').onclick=function(){tocou=true;alvo=perto(at);liga();troca(at)};
function troca(i){var k=esc.indexOf(i);k<0?esc.push(i):esc.splice(k,1);lista()}
function lista(){var u=$('l');u.innerHTML='';esc.forEach(function(i){var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=IT[i][0]+' ×';b.setAttribute('aria-label','Tirar '+IT[i][0]);b.onclick=function(){troca(i)};li.appendChild(b);u.appendChild(li)});
 els.forEach(function(e,i){e.classList.toggle('ok',esc.indexOf(i)>=0)});$('l-tit').textContent=esc.length?'No seu churrasco':'Seu churrasco ainda está vazio';botao();resumo()}
function resumo(){$('res').textContent=esc.length?'Vai junto no pedido: '+esc.map(function(i){return IT[i][0].toLowerCase()}).join(', ')+'.':''}
/* prato com o nome */
var pr=$('pr'),h='<defs><radialGradient id="lo"><stop offset=".55" stop-color="#fbf8f2"/><stop offset=".62" stop-color="#ddd5c8"/><stop offset=".66" stop-color="#fffdf9"/><stop offset=".95" stop-color="#f6f1e8"/><stop offset="1" stop-color="#cfc5b5"/></radialGradient><path id="arco" d="M300 511A211 211 0 1 1 300.1 511"/></defs>';
var c='';for(i=0;i<=360;i+=2){var rr=286+5*Math.cos(i*28*Math.PI/180/1),aa=i*Math.PI/180;c+=(i?'L':'M')+(300+rr*Math.cos(aa)).toFixed(1)+' '+(300+rr*Math.sin(aa)).toFixed(1)}
c='';for(i=0;i<720;i++){aa=i*Math.PI/360;rr=287+4*Math.cos(aa*36);c+=(i?'L':'M')+(300+rr*Math.cos(aa)).toFixed(1)+' '+(300+rr*Math.sin(aa)).toFixed(1)}
h+='<path d="'+c+'z" fill="url(#lo)"/>';
/* cubos de abacaxi */
var sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}
var cu=[];for(i=0;i<19;i++){var r=122*Math.sqrt((i+.5)/19),t=i*2.39996;cu.push([300+r*Math.cos(t)+rnd()*10,306+r*.92*Math.sin(t)+rnd()*8,31+rnd()*8,rnd()*70-35])}
cu.sort(function(a,b){return a[1]-b[1]});
cu.forEach(function(k){var s=k[2];h+='<g transform="translate('+k[0]+' '+k[1]+') rotate('+k[3]+')"><path d="M0 '+-s+'L'+s*1.1+' '+-s*.45+'L0 '+s*.1+'L'+-s*1.1+' '+-s*.45+'z" fill="#ffe07a"/><path d="M'+-s*1.1+' '+-s*.45+'L0 '+s*.1+'V'+s+'L'+-s*1.1+' '+s*.45+'z" fill="#f9c638"/><path d="M'+s*1.1+' '+-s*.45+'L0 '+s*.1+'V'+s+'L'+s*1.1+' '+s*.45+'z" fill="#e8a321"/><path d="M'+-s*.6+' '+-s*.62+'L'+s*.35+' '+-s*.14+'M'+-s*.15+' '+-s*.85+'L'+s*.75+' '+-s*.38+'" stroke="#a65a10" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M'+-s*1.1+' '+-s*.45+'L0 '+s*.1+'L'+s*1.1+' '+-s*.45+'M0 '+s*.1+'V'+s+'" stroke="#fff3c0" stroke-width="1.6" fill="none" opacity=".8"/></g>'});
var z='M190 262C250 215 330 250 405 228S420 285 340 282 185 300 205 330 330 312 410 326 390 385 310 372 215 372 250 402 330 415 372 398';
h+='<path d="'+z+'" fill="none" stroke="#7d0d14" stroke-width="10" stroke-linecap="round"/><path d="'+z+'" fill="none" stroke="#b81f28" stroke-width="6" stroke-linecap="round"/><path d="'+z+'" fill="none" stroke="#ff8d86" stroke-width="1.6" stroke-dasharray="26 40" stroke-linecap="round" opacity=".8" transform="translate(-1 -2)"/>';
h+='<text font-size="66" text-anchor="middle"><textPath href="#arco" startOffset="50%" id="tx"></textPath></text>';pr.innerHTML=h;
function ev(){return document.querySelector('[name=ev]:checked').value}
var ant='';function escreve(){var n=$('nome').value.trim().toUpperCase(),e=ev();
 var t=e==='aniversário'?'PARABÉNS '+(n||'DONA MARIA'):(n||(e==='casamento'?'ANA E JOÃO':'NOSSA EQUIPE'));if(t===ant)return;var ig=0;while(ig<t.length&&t[ig]===ant[ig])ig++;ant=t;
 var x=$('tx');x.textContent='';t.split('').forEach(function(l,i){var s=document.createElementNS('http://www.w3.org/2000/svg','tspan');s.textContent=l===' '?'\u00a0':l;if(i<ig)s.style.animation='none';else s.style.animationDelay=(i-ig)*.05+'s';x.appendChild(s)});
 x.parentNode.setAttribute('font-size',t.length>20?58:68);pr.setAttribute('aria-label','Prato de abacaxi com o texto '+t+' escrito em calda')}
$('nome').addEventListener('input',escreve);
document.querySelectorAll('[name=ev]').forEach(function(r){r.addEventListener('change',function(){var e=ev();$('rot').textContent=e==='casamento'?'Nomes no prato':e==='aniversário'?'Nome no prato':'Nome da empresa ou do grupo';$('nome').placeholder=e==='casamento'?'Ex.: Ana e João':e==='aniversário'?'Ex.: Dona Maria':'Ex.: Nossa equipe';escreve()})});
$('ped').addEventListener('submit',function(e){e.preventDefault();var d=$('data').value.split('-'),n=$('nome').value.trim(),m='Olá! Vim pelo site e quero um orçamento de churrasco.\n\nFesta: '+ev();
 if(n)m+='\nNome no prato: '+n;if(d.length===3)m+='\nData: '+d[2]+'/'+d[1]+'/'+d[0];if($('qtd').value.trim())m+='\nConvidados: '+$('qtd').value.trim();if($('loc').value.trim())m+='\nLocal: '+$('loc').value.trim();
 if(esc.length)m+='\nQuero na brasa: '+esc.map(function(i){return IT[i][0]}).join(', ');window.open(zap(m),'_blank','noopener')});
mede();poe();lista();escreve();
})();
