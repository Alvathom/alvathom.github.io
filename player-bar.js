// Barra Alvathom: audio unico persistente, 18 musicas, letras salvas (conferir / letra a confirmar).
(function(){'use strict';if(window.__alvBar)return;window.__alvBar=1;
var S=[
{t:'O Tempo Freou',src:'musicas/O_tempo_freiou__-_V2_0_ct47.mp3',capa:''},
{t:'Chama no Olhar (versão Arrocha)',src:'musicas/chama-no-olhar-arrocha.mp3',capa:'capa-chama-no-olhar.jpg'},
{t:'Quem Mandou Se Apaixonar',src:'musicas/quem-mandou-se-apaixonar.mp3',capa:'capa-quem-mandou-se-apaixonar.jpg'},
{t:'Superado com Deboche',src:'musicas/superado-com-deboche.mp3',capa:'capa-superado-com-deboche.jpg'},
{t:'Romance Antigo',src:'musicas/romance-antigo.mp3',capa:'capa-romance-antigo.jpg'},
{t:'Pisadinha do Coração Elétrico',src:'musicas/pisadinha-do-coracao-eletrico.mp3',capa:'capa-pisadinha-do-coracao-eletrico.jpg'},
{t:'Arrocha Pizero',src:'musicas/arrocha-pizero.mp3',capa:'capa-arrocha-pizero.jpg'},
{t:'Revoada Começou',src:'musicas/revoada-comecou.mp3',capa:'capa-revoada-comecou.jpg'},
{t:'Preta do Balanço',src:'musicas/preta-do-balanco.mp3',capa:'capa-preta-do-balanco.jpg'},
{t:'Nega Eli do Balanço',src:'musicas/nega-eli-do-balanco.mp3',capa:'capa-nega-eli-do-balanco.jpg'},
{t:'Vem Que Não Cansa (Raiz)',src:'musicas/vem-que-nao-cansa-raiz.mp3',capa:'capa-vem-que-nao-cansa.jpg'},
{t:'Perdido Entre Meus Mundos',src:'musicas/perdido-entre-meus-mundos.mp3',capa:'capa-perdido-entre-meus-mundos.jpg'},
{t:'Alvathom — The Anthem',src:'musicas/alvathom-the-anthem.mp3',capa:'capa-alvathom-the-anthem.jpg'},
{t:'Além do Eclipse',src:'musicas/alem-do-eclipse.mp3',capa:'capa-alem-do-eclipse.jpg'},
{t:'Eclipse Lunar',src:'musicas/eclipse-lunar.mp3',capa:'capa-eclipse-lunar.jpg'},
{t:'Eu Sou o Seu Chão',src:'musicas/eu-sou-o-seu-chao.mp3',capa:'capa-eu-sou-o-seu-chao.jpg'},
{t:'Rap Que Mandou Se Apaixonar',src:'musicas/rap-que-mandou-se-apaixonar.mp3',capa:'capa-rap-que-mandou-se-apaixonar.jpg'},
{t:'Risada e Saudade',src:null,capa:'capa-risada-e-saudade.jpg',link:'https://open.spotify.com/search/Risada%20e%20Saudade%20Alvathom'}];
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
function base(p){return (p||'').split('/').pop();}
var covers={};document.querySelectorAll('img[alt]').forEach(function(im){var a=im.getAttribute('alt')||'';var ti=a.replace(/^Capa( do single| da música)?\s*/i,'');if(im.src&&ti)covers[norm(ti)]=im.src;});
S.forEach(function(s){var n=norm(s.t);var h=covers[n];if(!h){Object.keys(covers).forEach(function(k){if(k.indexOf(n)!==-1||n.indexOf(k)!==-1)h=covers[k];});}if(h&&!s.capa)s.capa=h;});
var css=document.createElement('style');css.textContent=
'#alv-bar{position:fixed;left:0;right:0;bottom:0;z-index:99990;background:#111;color:#fff;display:flex;align-items:center;gap:10px;padding:8px 12px;box-shadow:0 -4px 24px rgba(0,0,0,.45);font-family:system-ui,sans-serif}'+'#alv-bar img{width:52px;height:52px;object-fit:cover;border-radius:8px;cursor:zoom-in;flex:0 0 auto;background:#333}'+'#alv-bar .tt{flex:1;min-width:0}#alv-bar .tt b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#alv-bar .tt small{opacity:.75}'+'#alv-bar button{background:#fff;color:#111;border:0;border-radius:999px;min-width:42px;height:42px;padding:0 12px;font-size:16px;cursor:pointer;flex:0 0 auto}#alv-bar button.lb{font-size:14px;font-weight:700}'+'#alv-prog{flex:1;min-width:60px}'+'#alv-panel{position:fixed;left:0;right:0;bottom:68px;z-index:99989;max-height:72vh;overflow:auto;background:#171717;color:#fff;padding:16px;font-family:system-ui,sans-serif;display:none}#alv-panel.open{display:block}'+'#alv-panel h2{margin:0 0 4px;font-size:20px}.alv-note{opacity:.75;font-size:13px}'+'.alv-row{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid #333}.alv-row img{width:64px;height:64px;object-fit:cover;border-radius:8px;cursor:zoom-in;flex:0 0 auto;background:#333}'+'.alv-info{flex:1;min-width:0}.alv-row button,.alv-link{background:#fff;color:#111;border:0;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block}'+'.alv-row details{margin-top:8px}.alv-row summary{cursor:pointer;font-weight:700}.alv-letra{white-space:pre-wrap;line-height:1.55;margin-top:8px}'+'.alv-badge{display:inline-block;background:#333;color:#ffd75e;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700;margin-left:6px}'+'#alv-light{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.96);display:none;align-items:center;justify-content:center;flex-direction:column;color:#fff;font-family:system-ui,sans-serif}#alv-light.open{display:flex}#alv-light img{max-width:100vw;max-height:88vh;object-fit:contain}'+'@media(max-width:768px){#alv-prog{display:none}#alv-bar{bottom:62px;flex-wrap:wrap;gap:6px;padding:8px}#alv-bar img{width:44px;height:44px;order:-2}#alv-bar .tt{order:-1;flex:1 1 calc(100% - 60px)}#alv-bar .tt small{display:none}#alv-panel{bottom:190px}#alv-bar button{min-width:38px;height:38px;padding:0 10px}#alv-bar button.lb{font-size:13px;margin-left:auto}}';
document.head.appendChild(css);document.body.style.paddingBottom='84px';
var panel=document.createElement('section');panel.id='alv-panel';panel.setAttribute('aria-label','Todas as músicas do Alvathom');
panel.innerHTML='<h2>Todas as músicas ('+S.length+')</h2><p class="alv-note">Toque duplo (ou clique duplo) na capa abre em tela cheia. A música continua ao rolar ou trocar de seção, enquanto o navegador permitir; no celular, fechar o app ou bloquear a tela pode pausar, dependendo do aparelho.</p>';
var rows=[];
S.forEach(function(s,i){var r=document.createElement('div');r.className='alv-row';
var act=s.src?'<button type="button" data-play="'+i+'">▶ Ouvir</button>':'<a class="alv-link" target="_blank" rel="noopener" href="'+s.link+'">Ouvir no Spotify ↗</a> <span class="alv-badge">sem áudio no site</span>';
r.innerHTML='<img alt="Capa de '+s.t+'" title="Toque duplo para ampliar"><div class="alv-info"><b>'+(i+1)+'. '+s.t+'</b><div style="margin-top:6px">'+act+'</div><details><summary>Letra</summary><div class="alv-letra">letra a confirmar</div></details></div>';
var im=r.querySelector('img');if(s.capa)im.src=s.capa;bind(im,s);panel.appendChild(r);
rows.push({img:im,letra:r.querySelector('.alv-letra'),sum:r.querySelector('summary')});});
document.body.appendChild(panel);
var bar=document.createElement('div');bar.id='alv-bar';
bar.innerHTML='<img alt="Capa da música atual" title="Toque duplo para ampliar"><div class="tt"><b></b><small>Alvathom • toque duplo na capa amplia</small></div><button type="button" data-act="prev" aria-label="Anterior">⏮</button><button type="button" data-act="toggle" aria-label="Tocar ou pausar">▶</button><button type="button" data-act="next" aria-label="Próxima">⏭</button><input id="alv-prog" type="range" min="0" max="100" value="0" aria-label="Progresso"><button type="button" class="lb" data-act="list" aria-expanded="false">Músicas ('+S.length+')</button>';
document.body.appendChild(bar);
var light=document.createElement('div');light.id='alv-light';light.innerHTML='<img alt="Capa ampliada"><p></p>';document.body.appendChild(light);
light.addEventListener('click',function(){light.classList.remove('open');if(document.fullscreenElement)document.exitFullscreen();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')light.classList.remove('open');});
function openLight(s){var im=light.querySelector('img');if(s.capa)im.src=s.capa;im.alt='Capa de '+s.t;light.querySelector('p').textContent=s.t+' — toque para fechar';light.classList.add('open');if(light.requestFullscreen){try{var p=light.requestFullscreen();if(p&&p.catch)p.catch(function(){});}catch(e){}}}
function bind(im,s){im.addEventListener('dblclick',function(){openLight(s);});var last=0;im.addEventListener('touchend',function(){var n=Date.now();if(n-last<350)openLight(s);last=n;},{passive:true});}
var audio=new Audio();audio.preload='metadata';audio.setAttribute('playsinline','');
var cur=0,barImg=bar.querySelector('img'),barTitle=bar.querySelector('.tt b'),tog=bar.querySelector('[data-act="toggle"]'),prog=bar.querySelector('#alv-prog');
function media(s){if(!('mediaSession' in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:s.t,artist:'Alvathom',album:'Studio Alvathom Music',artwork:s.capa?[{src:new URL(s.capa,location.href).href,sizes:'512x512',type:'image/jpeg'}]:[]});
navigator.mediaSession.setActionHandler('play',function(){audio.play();});navigator.mediaSession.setActionHandler('pause',function(){audio.pause();});
navigator.mediaSession.setActionHandler('previoustrack',function(){step(-1);});navigator.mediaSession.setActionHandler('nexttrack',function(){step(1);});
navigator.mediaSession.setActionHandler('seekto',function(d){if(d&&typeof d.seekTime==='number')audio.currentTime=d.seekTime;});}catch(e){}}
function load(i,play){cur=i;var s=S[i];barTitle.textContent=s.t;if(s.capa)barImg.src=s.capa;barImg.alt='Capa de '+s.t;
var fresh=barImg.cloneNode(true);barImg.replaceWith(fresh);barImg=fresh;bind(barImg,s);
if(s.src){if(!audio.src||audio.src.indexOf(base(s.src))===-1)audio.src=s.src;media(s);if(play)audio.play().catch(function(){});}}
function step(d){var i=cur;do{i=(i+d+S.length)%S.length;}while(!S[i].src);load(i,true);}
panel.addEventListener('click',function(e){var b=e.target.closest('[data-play]');if(!b)return;var i=Number(b.getAttribute('data-play'));if(i===cur&&audio.src&&!audio.paused)audio.pause();else load(i,true);});
bar.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.getAttribute('data-act');
if(a==='toggle'){if(!audio.src)load(cur,true);else if(audio.paused)audio.play().catch(function(){});else audio.pause();}
else if(a==='next')step(1);else if(a==='prev')step(-1);
else if(a==='list'){var o=panel.classList.toggle('open');b.setAttribute('aria-expanded',String(o));if(o)loadSaved();}});
prog.addEventListener('input',function(){if(audio.duration)audio.currentTime=Number(prog.value)/100*audio.duration;});
audio.addEventListener('timeupdate',function(){if(audio.duration)prog.value=String(audio.currentTime/audio.duration*100);});
audio.addEventListener('play',function(){tog.textContent='⏸';if('mediaSession' in navigator)navigator.mediaSession.playbackState='playing';});
audio.addEventListener('pause',function(){tog.textContent='▶';if('mediaSession' in navigator)navigator.mediaSession.playbackState='paused';});
audio.addEventListener('ended',function(){step(1);});
document.addEventListener('play',function(e){if(e.target!==audio&&e.target&&e.target.tagName==='AUDIO')audio.pause();},true);
var saved=false;
function loadSaved(){if(saved)return;saved=true;var sc=document.createElement('script');sc.src='canta-comigo/musicas.js';
sc.onload=function(){var list=Array.isArray(window.CANTA)?window.CANTA:((window.CANTA&&window.CANTA.musicas)||[]);
S.forEach(function(s,i){var m=list.filter(function(x){var a=norm(x.t),b=norm(s.t);return base(x.src)===base(s.src)||a===b||a.indexOf(b)!==-1||b.indexOf(a)!==-1;})[0];if(!m)return;
if(m.capa&&!s.capa){s.capa=m.capa;rows[i].img.src=m.capa;if(i===cur)barImg.src=m.capa;}
if(m.letra&&m.letra.trim()){rows[i].letra.textContent=m.letra.trim();rows[i].sum.innerHTML='Letra <span class="alv-badge">conferir</span>';}});media(S[cur]);};
document.body.appendChild(sc);}
load(0,false);loadSaved();
})();
