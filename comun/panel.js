// Lo común a todas las guías: cabecera con el progreso, ruta con índice de etapas, orden de los logros, «Deshacer», mando y descarga.
// Cada guía deja sus datos en window.GUIA (final de su app.js, o comun/motor.js). El progreso se guarda donde siempre.
{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const G=window.GUIA,{on,esc,ins,P,L}=G,LI=Object.fromEntries(L.map(l=>[l.id,l])),TOTP=L.reduce((s,l)=>s+l.p,0),num=n=>n.toLocaleString('es-ES'),pts=n=>`${num(n)} ${n==1?'punto':'puntos'}`;
for(const k of ['jc','jn','js','jav','jva'])delete P[k]; // ajustes de una versión anterior
const u=a=>[...new Set(a)],cta=l=>l.reduce((n,i)=>n+(on(i)?1:0),0);
// las guías de Pokémon de la serie principal comparten forma de datos
const A=G.etapas?G:{etapas:G.RUTA.map((f,i)=>({t:f.t,p:f.s.map((s,j)=>({id:`r${i}_${j}`,t:s[0]}))})),
 filas:[['Pokédex','dex',G.SETS.d.map(e=>e.id)],['Combates','combates',u(G.C.map(c=>c.id))],['Objetos','zonas',u([...G.SETS.i,...G.SETS.h].map(e=>e.id))]],
 cuenta:l=>{const s=l.c&&G.SETS[l.c];return s&&s.length>1?[cta(s.map(e=>e.id)),s.length]:null},ver:l=>G.irLogro(l.n)};

// ---------- cabecera
const hud=$('.hud');
hud.insertAdjacentHTML('afterbegin',`<a class="casa" href="${window.IMG?window.SITIO||'#':'../'}" aria-label="Todas las guías" title="Todas las guías"><svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z"/></svg></a>`);
hud.insertAdjacentHTML('beforeend','<div class="pro"><span id="hn"></span><div class="bar"><i></i></div></div>');

// ---------- ruta: a la izquierda el índice, a la derecha una etapa
const sec=$('#s-ruta'),phs=$$('.ph',sec),av=$('.avis',sec),nota=$(':scope>p',sec),ancho=matchMedia('(min-width:861px)');
const falta=i=>A.etapas[i].p.filter(p=>!on(p.id)).length,actual=()=>A.etapas.findIndex((_,i)=>falta(i));
let sel=Math.max(0,actual());
sec.insertAdjacentHTML('afterbegin',`<ul class="res" id="jr0"></ul><div class="cols"><details class="ind"><summary><span id="jis"></span></summary><ol>${A.etapas.map((e,i)=>`<li><button data-etp="${i}"><span class="n">${i+1}</span><span>${esc(e.t)}</span><span class="cnt"></span></button></li>`).join('')}</ol></details><div class="det"><div class="bh"><button class="tg" id="joh">Ocultar lo hecho</button><button class="btn oro" id="jsig" hidden>Ir al siguiente paso</button></div></div></div>`);
const ind=$('.ind',sec),det=$('.det',sec);
if(av){const d=D.createElement('details');d.className='card avis';// abierto la primera vez; con la partida empezada o en pantallas pequeñas, plegado
 d.open=P.av===undefined?ancho.matches&&innerHeight>620&&!L.some(l=>on(l.id))&&actual()==0&&falta(0)==A.etapas[0].p.length:!!P.av;d.innerHTML=`<summary>${esc($('h2',av).textContent)} (${$$('li',av).length})</summary>`;d.append(...av.childNodes);$('summary',d).onclick=()=>setTimeout(()=>{P.av=d.open?1:0;G.save()},0);av.remove();$('.cols',sec).before(d)}
for(const p of phs){p.open=true;$('summary',p).tabIndex=-1;$('summary',p).onclick=e=>e.preventDefault();det.append(p)}
det.insertAdjacentHTML('beforeend','<div class="pas"><button class="btn s" id="jant"></button><button class="btn s" id="jpos"></button></div>');if(nota)det.append(nota);
const abre=()=>{ind.open=ancho.matches};ancho.addEventListener('change',abre);abre();$('summary',ind).onclick=e=>{if(ancho.matches)e.preventDefault()};
function etapa(i,sube){sel=i;if(!ancho.matches)ind.open=false;ruta();if(sube){const y=det.getBoundingClientRect().top;if(y<0||!ancho.matches)scrollTo(0,scrollY+y-78)}}
function ruta(){const a=actual(),m=$('#jsig');phs.forEach((p,i)=>p.classList.toggle('sel',i==sel));det.classList.toggle('oh',!!P.oh);$('#joh').setAttribute('aria-pressed',!!P.oh);
 $$('[data-etp]',ind).forEach((b,i)=>{const f=falta(i),n=A.etapas[i].p.length;b.toggleAttribute('aria-current',i==sel);b.classList.toggle('ok',!f);$('.cnt',b).textContent=f?`${n-f}/${n}`:'Hecha';b.classList.toggle('va',i==a)});
 $('#jis').textContent=`Etapa ${sel+1} de ${phs.length}: ${A.etapas[sel].t}`;
 for(const s of $$('.st.sig',det))s.classList.remove('sig');if(a>=0){const id=A.etapas[a].p.find(p=>!on(p.id)).id,r=$$('.row',phs[a]).find(r=>r.dataset.id==id);r?.closest('.st')?.classList.add('sig')}
 m.hidden=a<0||a==sel;for(const [b,d,t] of [['#jant',-1,'Anterior'],['#jpos',1,'Siguiente']]){const e=A.etapas[sel+d],q=$(b);q.style.visibility=e?'':'hidden';if(e)q.textContent=`${t}: ${e.t}`}
 $('#jr0').innerHTML=[['Logros','logros',L.map(l=>l.id)],...A.filas].map(([t,h,l])=>{const c=cta(l);return `<li><a href="#${h}"><span>${esc(t)}</span><b>${num(c)}/${num(l.length)}</b><div class="bar"><i style="width:${l.length?c/l.length*100:0}%"></i></div></a></li>`}).join('')}
$('#joh').onclick=()=>{P.oh=P.oh?0:1;G.save();ruta()};$('#jsig').onclick=()=>{etapa(actual());$('.st.sig',det)?.scrollIntoView({block:'center'})};$('#jant').onclick=()=>etapa(sel-1,1);$('#jpos').onclick=()=>etapa(sel+1,1);
ind.addEventListener('click',e=>{const b=e.target.closest('[data-etp]');if(b)etapa(+b.dataset.etp,1)});

// ---------- logros: insignias plegadas, ir a una sección, orden por porcentaje y los que están a medias
const cont=()=>$('#ll')||$('#s-logros'),grupos=()=>$$('.lgr',cont()).filter(g=>!g.dataset.rz);
function logros(){const s=$('#s-logros'),t=$('.tools',s);if(!t||$('#jse'))return;const v=$('.vit',s);
 if(v){const d=D.createElement('details');d.className='card vid';d.innerHTML='<summary>Ver todas las insignias</summary>';v.before(d);d.append(v)}
 t.insertAdjacentHTML('beforebegin','<section class="card" id="jcer" hidden></section>');
 t.insertAdjacentHTML('beforeend',`<select id="jse" aria-label="Ir a una sección"><option value="">Todas las secciones</option>${grupos().map((g,i)=>`<option value="${i}">${esc($('h3',g).firstChild.textContent.trim())}</option>`).join('')}</select><button class="tg" id="jrb" aria-pressed="false">Más conseguidos primero</button>`);
 $('#jse').onchange=e=>grupos().forEach((g,i)=>g.classList.toggle('nover',e.target.value!==''&&i!=e.target.value));$('#jrb').onclick=()=>{P.jr=P.jr?0:1;G.save();orden()};if(P.jr)orden();cerca()}
function cerca(){const c=$('#jcer');if(!c)return;const l=L.filter(l=>!on(l.id)).map(l=>[l,A.cuenta(l)]).filter(x=>x[1]&&x[1][0]).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1]).slice(0,4);c.hidden=!l.length;
 c.innerHTML=`<h2>A medias</h2><ul class="obj">${l.map(([l,c])=>`<li><button data-verl="${l.id}">${ins(l)}<b>${esc(l.t)}</b><small>${num(c[0])} de ${num(c[1])}</small><div class="bar"><i style="width:${c[0]/c[1]*100}%"></i></div></button></li>`).join('')}</ul>`}
function orden(){let r=$('#jr');const act=!!P.jr,c=cont();$('#jse').disabled=act;$('#jse').value='';grupos().forEach(g=>g.classList.remove('nover'));
 if(act&&!r){r=D.createElement('div');r.id='jr';const T=[['Comunes','Los tiene el 25 % o más'],['Poco comunes','Entre el 10 y el 25 %'],['Raros','Entre el 3 y el 10 %'],['Muy raros','Menos del 3 %'],['Sin dato','No tengo su porcentaje']],q=l=>!l.u?4:l.u<3?3:l.u<10?2:l.u<25?1:0;
  r.innerHTML=T.map((t,i)=>`<section class="lgr" data-rz="${i}"><h3>${t[0]}</h3><p class="mut" style="margin:-6px 0 10px">${t[1]}</p><div class="lg"></div></section>`).join('');
  const l=$$('.lo',c).map(x=>[x,L.find(q=>'l-'+q.n==x.id||'l-'+q.id==x.id)]).sort((a,b)=>(b[1].u||0)-(a[1].u||0));for(const [x,a] of l){const m=D.createComment('');x.before(m);x._m=m;$(`[data-rz="${q(a)}"] .lg`,r).append(x)}
  for(const s of $$('[data-rz]',r))if(!$('.lo',s))s.remove();const p=$('.lgr',c);p?p.before(r):c.append(r)}
 else if(!act&&r){for(const x of $$('.lo',r))x._m.replaceWith(x);r.remove()}
 $('#jrb').setAttribute('aria-pressed',act);G.filtra?.()}
G.trasLogros=logros;logros();
D.addEventListener('click',e=>{const b=e.target.closest('[data-verl]');if(b)return A.ver(LI[b.dataset.verl]);
 const a=e.target.closest('a[href$="_100.html"],[data-descarga]');if(a&&!window.IMG){e.preventDefault();descargaGuia('./',a)}});

// ---------- pintar
// «superado» en RetroAchievements: todos los logros de progreso y al menos uno de final. Solo si la guía trae los tipos.
const superado=()=>{const f=L.filter(l=>l.tipo=='final');return f.length>0&&L.every(l=>l.tipo!='progreso'||on(l.id))&&f.some(l=>on(l.id))};
let raf=0;function pinta(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const h=L.filter(l=>on(l.id)),p=h.reduce((s,l)=>s+l.p,0),a=actual(),q=a<0?null:A.etapas[a].p.find(x=>!on(x.id));
 $('#hn').innerHTML=`<b>${h.length}/${L.length}</b> logros<span class="pu">, ${num(p)}/${pts(TOTP)}</span>`;$('.pro i',hud).style.width=h.length/L.length*100+'%';ruta();cerca();
 try{localStorage.setItem('ragu.'+G.juego,JSON.stringify({e:q?A.etapas[a].t:'',q:q?q.t:'',b:superado()?1:0}))}catch(e){}})}
// aviso al marcar un logro, por si ha sido sin querer
const tos=D.createElement('div');tos.id='tos';tos.setAttribute('role','status');D.body.append(tos);let tt=0;
function marca(id,v){const l=LI[id];if(!l)return;clearTimeout(tt);tos.innerHTML=`<div class="to"><span><b>${esc(l.t)}</b> ${v?'marcado como conseguido':'desmarcado'}</span><button class="btn s">Deshacer</button></div>`;$('.btn',tos).onclick=()=>{G.setTick(id,!v);tos.innerHTML=''};tt=setTimeout(()=>tos.innerHTML='',5000)}

// ---------- mando: cruceta para moverse, A pulsa, B vuelve, L y R cambian de sección, stick para desplazarse
{let ant={},rep=0,act=0;const FO='a[href],button:not(:disabled),input,select,textarea,summary:not([tabindex="-1"]),[tabindex="0"]';
const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&e.checkVisibility?.({visibilityProperty:true})!==false&&getComputedStyle(e).pointerEvents!='none'&&r};
function mueve(dx,dy){const raiz=$('dialog[open]')||D.body,l=$$(FO,raiz).map(e=>[e,vis(e)]).filter(x=>x[1]),a=raiz.contains(D.activeElement)&&D.activeElement!=D.body&&vis(D.activeElement);if(!l.length)return;
 if(!a){const p=l.find(([e,r])=>r.top>=60&&e.closest('main,dialog'))||l[0];p[0].focus();return}
 const cx=a.left+a.width/2,cy=a.top+a.height/2;let m=null,md=1e9;for(const [e,r] of l){if(e==D.activeElement)continue;const x=Math.max(r.left,Math.min(cx,r.right)),y=Math.max(r.top,Math.min(cy,r.bottom)),ex=r.left+r.width/2-cx,ey=r.top+r.height/2-cy,ad=dx?ex*dx:ey*dy;if(ad<=4)continue;const lat=dx?Math.abs(y-cy):Math.abs(x-cx),d=ad+lat*3;if(d<md){md=d;m=e}}
 if(m){m.focus({preventScroll:true});m.scrollIntoView({block:'nearest',inline:'nearest'});const r=m.getBoundingClientRect();if(!m.closest('.rail,.hud,dialog')){if(r.top<90)scrollBy(0,r.top-110);if(r.bottom>innerHeight-90)scrollBy(0,r.bottom-innerHeight+110)}}else if(dy)scrollBy(0,dy*160)}
function pulsa(b){if(b==0){const e=D.activeElement;if(e&&e!=D.body)e.click()}
 if(b==1){const d=$('dialog[open]');if(d)d.close();else if(location.hash.includes('/'))history.back();else D.activeElement?.blur()}
 if(b==4||b==5){if($('dialog[open]'))return;const t=$$('.rail a'),i=t.findIndex(a=>a.hasAttribute('aria-current'));t[(i+(b==5?1:-1)+t.length)%t.length].click();D.activeElement?.blur()}
 const c={12:[0,-1],13:[0,1],14:[-1,0],15:[1,0]}[b];if(c)mueve(...c)}
function lee(t){const g=[...navigator.getGamepads()].find(Boolean);if(!g){act=0;return}const e={};g.buttons.forEach((b,i)=>e[i]=b.pressed);
 for(const i in e){if(e[i]&&!ant[i]){D.documentElement.classList.add('gpad');pulsa(+i);rep=t+380}else if(e[i]&&i>=12&&i<=15&&t>rep){pulsa(+i);rep=t+110}}ant=e;
 const y=Math.abs(g.axes[1])>.25?g.axes[1]:Math.abs(g.axes[3]||0)>.25?g.axes[3]:0;if(y)($('dialog[open]')||D.scrollingElement).scrollBy(0,y*16);requestAnimationFrame(lee)}
addEventListener('gamepadconnected',()=>{if(!act){act=1;requestAnimationFrame(lee)}});D.addEventListener('pointerdown',()=>D.documentElement.classList.remove('gpad'))}
window.PANEL={pinta,marca};pinta();
}
