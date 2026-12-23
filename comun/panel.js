// Cabecera con el progreso, orden de los logros, «Deshacer» y mando. Se carga antes que la guía; empieza cuando ella deja sus datos en window.GUIA.
addEventListener('DOMContentLoaded',()=>{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const G=window.GUIA,{on,esc,P,L}=G,LI=Object.fromEntries(L.map(l=>[l.id,l])),num=n=>n.toLocaleString('es-ES');
const hud=$('.hud');
hud.insertAdjacentHTML('afterbegin',`<a class="casa" href="${window.IMG?window.SITIO||'#':'../'}" aria-label="Todas las guías" title="Todas las guías"><svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z"/></svg></a>`);
hud.insertAdjacentHTML('beforeend','<p class="pro"><span></span><i></i></p>');

// ---------- secciones largas (logros, trucos): índice al lado
function lateral(sec,t){if($('.ind',sec))return;const g=$$('.lgr',sec).filter(x=>$('h2,h3',x));if(g.length<3)return;const n=D.createElement('nav'),c=D.createElement('div');n.className='ind';n.setAttribute('aria-label',t);c.className='con';
 g.forEach((x,i)=>x.id||=sec.id+'-'+i);n.innerHTML=`<button class="ib" aria-expanded="false"><span></span>${t}</button><ol>${g.map(x=>`<li><a href="#${x.id}" data-sal="${x.id}">${esc($('h2,h3',x).firstChild.textContent.trim())}</a></li>`).join('')}</ol>`;
 c.append(...sec.childNodes);sec.append(n,c);sec.classList.add('con-ind');$('.ib',n).onclick=e=>{const a=n.classList.toggle('ab');e.currentTarget.setAttribute('aria-expanded',a)};
 const mira=()=>{if(sec.hidden)return;let k=0;const v=g.filter(x=>x.getClientRects().length);v.forEach((x,i)=>{if(x.getBoundingClientRect().top<160)k=i});for(const a of $$('[data-sal]',n))a.toggleAttribute('aria-current',a.dataset.sal==v[k]?.id)};
 let r=0;addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;mira()})},{passive:true});mira()}
D.addEventListener('click',e=>{const a=e.target.closest('[data-sal]');if(a){e.preventDefault();const x=$('#'+a.dataset.sal);x.hidden=false;x.scrollIntoView({block:'start'});a.closest('.ind').classList.remove('ab')}
 const d=e.target.closest('a[href$="_100.html"],[data-descarga]');if(d&&!window.IMG){e.preventDefault();descargaGuia('./',d)}});

// ---------- logros: orden por porcentaje
function logros(){const s=$('#s-logros'),t=$('.tools',s);if(!t||$('#jrb'))return;
 t.insertAdjacentHTML('beforeend','<button class="tg" id="jrb" aria-pressed="false">Más conseguidos primero</button>');
 $('#jrb').onclick=()=>{P.jr=P.jr?0:1;G.save();orden()};if(P.jr)orden();lateral(s,'Secciones')}
function orden(){const s=$('#s-logros');let r=$('#jr');const act=!!P.jr;
 if(act&&!r){r=D.createElement('div');r.id='jr';const T=['Los tiene el 25 % o más','Entre el 10 y el 25 %','Entre el 3 y el 10 %','Menos del 3 %','Sin dato'],q=l=>!l.u?4:l.u<3?3:l.u<10?2:l.u<25?1:0;
  r.innerHTML=T.map((t,i)=>`<section class="lgr" data-rz="${i}"><h2>${t}</h2><div class="lg"></div></section>`).join('');
  const l=$$('.lo',s).map(x=>[x,LI[x.dataset.a]]).sort((a,b)=>(b[1].u||0)-(a[1].u||0));for(const [x,a] of l){const m=D.createComment('');x.before(m);x._m=m;$(`[data-rz="${q(a)}"] .lg`,r).append(x)}
  for(const x of $$('[data-rz]',r))if(!$('.lo',x))x.remove();const p=$('.lgr',s);p.before(r)}
 else if(!act&&r){for(const x of $$('.lo',r))x._m.replaceWith(x);r.remove()}
 s.classList.toggle('ord',act);$('#jrb').setAttribute('aria-pressed',act);G.filtra?.()}

// ---------- pintar
const superado=()=>{const f=L.filter(l=>l.tipo=='final');return f.length>0&&L.every(l=>l.tipo!='progreso'||on(l.id))&&f.some(l=>on(l.id))};
let raf=0;function pinta(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const h=L.filter(l=>on(l.id)).length;
 $('.pro span').innerHTML=`<b>${h}</b>/${L.length}<em> logros</em>`;$('.pro i').style.width=h/L.length*100+'%';G.lector?.pinta();
 try{const a=JSON.parse(localStorage.getItem('ragu.'+G.juego)||'{}'),l=G.leo||[a.e||'',a.q||''];localStorage.setItem('ragu.'+G.juego,JSON.stringify({e:l[0],q:l[1],h:P.leo?`#ruta/${P.leo[0]+1}${P.leo[1]?'-'+P.leo[1]:''}`:a.h,b:superado()?1:0}))}catch(e){}})}
const tos=D.createElement('div');tos.id='tos';tos.setAttribute('role','status');D.body.append(tos);let tt=0;
function marca(id,v){const l=LI[id];if(!l)return;clearTimeout(tt);tos.innerHTML=`<div class="to"><span><b>${esc(l.t)}</b> ${v?'conseguido':'desmarcado'}</span><button>Deshacer</button></div>`;$('button',tos).onclick=()=>{G.setTick(id,!v);tos.innerHTML=''};tt=setTimeout(()=>tos.innerHTML='',5000)}

// ---------- mando: cruceta para moverse, A pulsa, B vuelve, L y R cambian de sección, stick para desplazarse
{let ant={},rep=0,act=0;const FO='a[href],button:not(:disabled),input,select,textarea,summary,[tabindex="0"]';
const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&e.checkVisibility?.({visibilityProperty:true})!==false&&getComputedStyle(e).pointerEvents!='none'&&r};
function mueve(dx,dy){const raiz=$('dialog[open]')||D.body,l=$$(FO,raiz).map(e=>[e,vis(e)]).filter(x=>x[1]&&x[1].bottom>-400&&x[1].top<innerHeight+400),a=raiz.contains(D.activeElement)&&D.activeElement!=D.body&&vis(D.activeElement);if(!l.length)return;
 if(!a||a.bottom<0||a.top>innerHeight){const p=l.find(([e,r])=>r.top>=60&&r.top<innerHeight&&e.closest('.cap,.con,main,dialog'))||l[0];if(dy&&!$('dialog[open]')&&!p)return scrollBy(0,dy*200);p[0].focus({preventScroll:true});return}
 const cx=a.left+a.width/2,cy=a.top+a.height/2;let m=null,md=1e9;for(const [e,r] of l){if(e==D.activeElement)continue;const x=Math.max(r.left,Math.min(cx,r.right)),y=Math.max(r.top,Math.min(cy,r.bottom)),ex=r.left+r.width/2-cx,ey=r.top+r.height/2-cy,ad=dx?ex*dx:ey*dy;if(ad<=4)continue;const lat=dx?Math.abs(y-cy):Math.abs(x-cx),d=ad+lat*3;if(d<md){md=d;m=e}}
 // leyendo: si lo siguiente queda lejos, se desplaza la página en vez de saltarse el texto
 if(m&&dy){const r=m.getBoundingClientRect();if(r.top>innerHeight-60||r.bottom<70)return scrollBy({top:dy*innerHeight*.45,behavior:'smooth'})}
 if(m){m.focus({preventScroll:true});m.scrollIntoView({block:'nearest',inline:'nearest'})}else if(dy)scrollBy({top:dy*innerHeight*.45,behavior:'smooth'})}
function pulsa(b){if(b==0){const e=D.activeElement;if(e&&e!=D.body)e.click()}
 if(b==1){const d=$('dialog[open]');if(d)d.close();else history.back()}
 if(b==4||b==5){if($('dialog[open]'))return;const t=$$('.rail a'),i=t.findIndex(a=>a.hasAttribute('aria-current'));t[(i+(b==5?1:-1)+t.length)%t.length].click();D.activeElement?.blur()}
 const c={12:[0,-1],13:[0,1],14:[-1,0],15:[1,0]}[b];if(c)mueve(...c)}
function lee(t){const g=[...navigator.getGamepads()].find(Boolean);if(!g){act=0;return}const e={};g.buttons.forEach((b,i)=>e[i]=b.pressed);
 for(const i in e){if(e[i]&&!ant[i]){D.documentElement.classList.add('gpad');pulsa(+i);rep=t+380}else if(e[i]&&i>=12&&i<=15&&t>rep){pulsa(+i);rep=t+140}}ant=e;
 const y=Math.abs(g.axes[1])>.25?g.axes[1]:Math.abs(g.axes[3]||0)>.25?g.axes[3]:0;if(y)($('dialog[open]')||D.scrollingElement).scrollBy(0,y*16);requestAnimationFrame(lee)}
addEventListener('gamepadconnected',()=>{if(!act){act=1;requestAnimationFrame(lee)}});D.addEventListener('pointerdown',()=>D.documentElement.classList.remove('gpad'))}
window.PANEL={pinta,marca,lateral};G.trasLogros=logros;logros();const tr=$('#s-trucos');if(tr.firstChild)lateral(tr,'Temas');pinta();
});
