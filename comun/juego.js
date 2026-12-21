// Capa de juego común a todas las guías: compañero que sube de nivel, tarjeta, misión siguiente, camino de etapas, avisos, sonido y mando.
// Cada guía deja sus datos en window.GUIA (ver el final de su app.js). El progreso sigue guardado donde siempre.
{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const G=window.GUIA,{on,esc,ins}=G,P=G.P,L=G.L,A=G.etapas?G:deApp(G);
const LI=Object.fromEntries(L.map(l=>[l.id,l])),TOTP=L.reduce((s,l)=>s+l.p,0),num=n=>n.toLocaleString('es-ES');
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- adaptador para las guías de la serie principal
function deApp(g){
 const {K,E,C,SETS,LISTS,M}=g,nk=n=>K[n-1],u=a=>[...new Set(a)];
 const ORO=g.juego=='oro',MED={oro:['Zephyr','Hive','Plain','Fog','Mineral','Storm','Glacier','Rising'],k:['Boulder','Cascade','Thunder','Rainbow','Soul','Marsh','Volcano','Earth'],h:['Stone','Knuckle','Dynamo','Heat','Balance','Feather','Mind','Rain']};
 const hojas=ORO?[['johto',MED.oro],['kanto',MED.k]]:g.juego=='rojofuego'?[['kanto',MED.k]]:[['hoenn',MED.h]];
 const medallas=hojas.map(([h,l])=>({hoja:h,l:l.map((n,i)=>({n:n+' Badge',i,a:g.L.find(a=>new RegExp('la '+n+' Badge').test(a.d))}))}));
 return {juego:g.juego,titulo:'Tarjeta de entrenador',medallas,
  comps:{oro:[152,155,158],rojofuego:[1,4,7],esmeralda:[252,255,258]}[g.juego],
  nombreC:n=>nk(n).es,evo:n=>{const e=nk(n).ev[0],v=e&&+(/^nv\. (\d+)/.exec(e[1])||[])[1];return v?[e[0],v]:null},
  spr:(n,s)=>g.pk(n,s),celda:n=>n-1,
  etapas:g.RUTA.map((f,i)=>({t:f.t,cara:(g.CARA[i]||[]).slice(0,2).map(c=>g.cara(c,.95)).join(''),p:f.s.map((s,j)=>({id:`r${i}_${j}`,t:s[0],m:s[1].includes('m'),x:g.logroDe(s[0]).slice(0,2).map(l=>`<button class="lb" data-l2="${l.n}" aria-label="Ver el logro ${esc(l.t)}" title="${esc(l.t)}">${ins(l)}</button>`).join('')+(s[2]?`<button class="go" data-z="${s[2]}">Mapa</button>`:'')}))})),
  filas:[['Pokédex',SETS.d.map(e=>e.id)],['Combates',u(C.map(c=>c.id))],['Objetos',u([...SETS.i,...SETS.h].map(e=>e.id))]],
  marcas:u([...g.RUTA.flatMap((f,i)=>f.s.map((_,j)=>`r${i}_${j}`)),...E.filter(e=>e.f!='n').map(e=>e.id),...C.map(c=>c.id),...SETS.d.map(e=>e.id)]),
  cuenta:l=>{const s=l.c&&SETS[l.c];return s&&s.length>1?[s.filter(e=>on(e.id)).length,s.length]:null},
  ver:l=>g.irLogro(l.n),
  nombre:id=>{const e=E.find(e=>e.id==id);if(e)return e.n;const c=C.find(c=>c.id==id);if(c)return c.n;const k=K.find(k=>k.id==id&&(!P.eleg||!P.eleg[id]||P.eleg[id]==k.n));if(k)return k.es;const r=/^r(\d+)_(\d+)$/.exec(id);return r&&g.RUTA[r[1]]?.s[r[2]]?.[0]||null},
  rango:f=>{const i=Math.min(4,Math.floor(f*4+1e-9)),h=g.juego=='esmeralda';return {i,n:(h?['verde','bronce','cobre','plata','oro']:['azul','verde','bronce','plata','oro'])[i],c:(h?[['#f1ffed','#e6ffde','#94ee83','#52ac4a','#3b8536'],['#eefff6','#d5eee6','#94b4a4','#41735a','#2f5742'],['#fff6e6','#f6e6d5','#e6bd8b','#b48352','#8a5f30'],['#f6f6ff','#e6e6ee','#bdbdc5','#9c9c9c','#6f6f78'],['#f6f6de','#f6eeac','#e6d531','#9c7339','#7a5726']]:[['#eef8fb','#deeeff','#83bde6','#5a9ccd','#39739c'],['#eefff2','#cdf6de','#9ccdc5','#739c9c','#52837b'],['#f9f9dc','#f6eec5','#e6cd9c','#c5b47b','#a47b52'],['#f7fbfb','#eeeeee','#d5dede','#acb4ac','#838b9c'],['#fff6e6','#f6f6c5','#f6e652','#eebd00','#bd9439']])[i]}}
 };
}

// ---------- nivel: los logros valen el 80 % y el resto de marcas el 20 %. Con todos los logros, nivel 100.
const XPT=TOTP*12.5,XPM=TOTP*2.5/A.marcas.length;
function mide(){let p=0,n=0,m=0;for(const l of L)if(on(l.id)){p+=l.p;n++}for(const i of A.marcas)if(on(i))m++;
 const xp=p*10+m*XPM,f=n==L.length?1:Math.min(.9999,xp/XPT),e=5+95*f;return {p,n,m,xp,nv:Math.floor(e),r:n==L.length?1:e%1,fp:p/TOTP}}
let S=mide(),S0=S;
const forma=(b,nv)=>{let k=b,e;while((e=A.evo(k))&&nv>=e[1])k=e[0];return k};
const comp=(nv=S.nv)=>P.jc?forma(P.jc,nv):null;

// ---------- marcador superior
const IC={casa:'<svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 1h4v4H1zM7 1h4v4H7zM1 7h4v4H1zM7 7h4v4H7z"/></svg>',son:'<svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v4H7zM9 2h1v8H9z"/></svg>',mudo:'<svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5zM7 4h1v1H7zM8 5h2v2H8zM10 4h1v1h-1zM7 7h1v1H7zM10 7h1v1h-1z"/></svg>'};
const hud=$('.hud');
hud.insertAdjacentHTML('afterbegin',`<a class="casa" href="${window.IMG?'https://bazalowski.github.io/RAGuias/':'../'}" aria-label="Todas las guías" title="Todas las guías">${IC.casa}</a><button class="cmp" data-compa></button>`);
hud.insertAdjacentHTML('beforeend',`<div class="tot"><span><b id="hn"></b>/${L.length} logros</span><span><b id="hp"></b>/${num(TOTP)} puntos</span></div><button class="son" aria-pressed="false" aria-label="Sonido" title="Sonido"></button>`);
const spw=(n,s)=>`<span class="spw">${n?`<span class="mv">${A.spr(n,s)}</span>`:BOLA}</span>`;
const BOLA='<svg viewBox="0 0 16 16" width="38" height="38" shape-rendering="crispEdges" aria-hidden="true"><path fill="#17213d" d="M5 0h6v1h2v1h1v1h1v2h1v6h-1v2h-1v1h-1v1h-2v1H5v-1H3v-1H2v-1H1v-2H0V5h1V3h1V2h1V1h2z"/><path fill="#e0402b" d="M5 1h6v1h2v1h1v2h1v2h-5V6H9V5H7v1H6v1H1V5h1V3h1V2h2z"/><path fill="#fff" d="M1 9h5v1h1v1h2v-1h1V9h5v2h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1zM7 7h2v2H7z"/></svg>';
function pintaHud(){const k=comp();$('.cmp',hud).innerHTML=`${spw(k,A.juego=='pmd'?1:.86)}<span><span class="lin"><span>${k?esc(A.nombreC(k)):'Compañero'}</span><span>Nv. ${S.nv}</span></span><span class="exp" style="display:block" role="img" aria-label="Experiencia: ${Math.round(S.r*100)} % para el siguiente nivel"><i style="width:${S.r*100}%"></i></span></span>`;
 $('.cmp',hud).setAttribute('aria-label',k?`${A.nombreC(k)}, nivel ${S.nv}. Cambiar de compañero`:'Elegir compañero');$('#hn').textContent=num(S.n);$('#hp').textContent=num(S.p);
 const b=$('.son',hud);b.innerHTML=P.js?IC.son:IC.mudo;b.setAttribute('aria-pressed',!!P.js)}
$('.son',hud).onclick=()=>{P.js=P.js?0:1;G.save();pintaHud();suena('sube')};

// ---------- partida
const sec=$('#s-ruta'),phs=$$('.ph',sec),av=$('.avis',sec),nota=$(':scope>p',sec);
const hechas=i=>A.etapas[i].p.every(p=>on(p.id)),actual=()=>{const i=A.etapas.findIndex((_,i)=>!hechas(i));return i<0?A.etapas.length-1:i};
let sel=actual();
const cab=D.createElement('div');cab.innerHTML='<div id="ji"></div><div class="par"><article class="tarj" id="jt"></article><article class="mis win" id="jm" aria-live="polite"></article></div><nav class="etps" id="je" aria-label="Etapas de la ruta"></nav>';
const cols=D.createElement('div');cols.className='cols';cols.innerHTML='<div id="jl"><div class="vt"><button class="tg" id="jv"></button></div></div><aside class="lado"><section class="card" id="jo"></section><section class="card" id="jd"></section></aside>';
sec.prepend(cab);cab.after(cols);const jl=$('#jl');
if(av){const d=D.createElement('details');d.className='card avis';d.open=P.jav!==0;d.innerHTML=`<summary>${esc($('h2',av).textContent)}</summary>`;d.append(...av.childNodes);d.ontoggle=()=>{P.jav=d.open?1:0;G.save()};av.remove();jl.prepend(d)}
for(const p of phs)jl.append(p);if(nota)$('.lado').append(nota);
function vista(){jl.classList.toggle('una',!P.jva);phs.forEach((p,i)=>{p.classList.toggle('sel',i==sel);if(!P.jva)p.open=i==sel});$('#jv').textContent=P.jva?'Ver una etapa':'Ver todas las etapas'}
$('#jv').onclick=()=>{P.jva=P.jva?0:1;G.save();vista()};
function pintaIni(){$('#ji').innerHTML=P.jc?'':`<section class="ini win"><h2>Elige a tu compañero</h2><p>Sube de nivel con cada cosa que marques y evoluciona cuando le toca en el juego. Al nivel 100, juego completado.</p><div>${A.comps.map(n=>`<button data-elige="${n}"><span class="mv">${A.spr(n,A.juego=='pmd'?1.6:1.15)}</span>${esc(A.nombreC(n))}</button>`).join('')}</div></section>`}
function pintaTarj(){const r=A.rango(S.fp),t=$('#jt'),k=comp();if(t.contains(D.activeElement)&&D.activeElement.tagName=='INPUT')return;r.c.forEach((c,i)=>t.style.setProperty('--r'+(i+1),c));
 const f=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;
 t.innerHTML=`<header><h2>${A.titulo}</h2>${A.rangos?`<b style="font:25px/1 var(--px)">Rango ${r.n}</b>`:`<span class="ests" role="img" aria-label="${r.i} de 4 estrellas, tarjeta ${r.n}">${[0,1,2,3].map(i=>`<i class="${i<r.i?'on':''}"></i>`).join('')}</span>`}</header>
 <div class="tj-c"><dl class="tj-f"><div><dt><label for="jn">${A.rangos?'Equipo':'Nombre'}</label></dt><dd><input id="jn" maxlength="14" autocomplete="off" placeholder="Tu nombre" value="${esc(P.jn||'')}"></dd></div>${f('Logros',`${num(S.n)}/${L.length}`)}${f('Puntos',`${num(S.p)}/${num(TOTP)}`)}${A.filas.map(([n,l])=>f(n,`${num(l.reduce((s,i)=>s+(on(i)?1:0),0))}/${num(l.length)}`)).join('')}</dl>
 <button class="tj-p" data-compa>${spw(k,A.juego=='pmd'?2.1:1.9)}<span>${k?esc(A.nombreC(k)):'Elegir'}</span><small>${k?(e=>e?`Evoluciona al nv. ${e[1]}`:`Nivel ${S.nv}`)(A.evo(k)):'compañero'}</small></button></div>
 ${A.rangos?`<div class="rgs" aria-label="Rangos">${A.rangos.map((x,i)=>`<span class="${i<=r.i?'on':''}" style="--c:${x[2]}">${x[0]}</span>`).join('')}</div>`:A.medallas.map(m=>`<div class="meds" style="--mi:var(--med-${m.hoja})">${m.l.map(x=>`<button class="mdl ${x.a&&on(x.a.id)?'on':''}" ${x.a?`data-verl="${x.a.id}"`:''} title="${x.n}" aria-label="${x.n}${x.a&&on(x.a.id)?', conseguida':', sin conseguir'}"><i style="--n:${x.i}"></i></button>`).join('')}</div>`).join('')}`;
 $('#jn').onchange=e=>{P.jn=e.target.value.trim();G.save();resumen()}}
let misAnt='';
function pintaMis(){const i=actual(),e=A.etapas[i],q=e.p.filter(p=>!on(p.id)),m=$('#jm'),p=q[0];
 if(!p){m.innerHTML=`<h2>Ruta terminada</h2><p class="et">${S.n==L.length?'¡Juego completado al 100 %!':'Quedan logros sueltos'}</p><p class="que">${S.n==L.length?'No queda nada por hacer aquí. Elige otra partida cuando quieras.':`Te faltan ${L.length-S.n} logros. Mira los objetivos de abajo.`}</p><div class="acc">${S.n==L.length?'<a class="btn oro" style="display:inline-flex;align-items:center;text-decoration:none" href="../">Otras guías</a>':'<a class="btn oro" style="display:inline-flex;align-items:center;text-decoration:none" href="#logros">Ver logros</a>'}</div>`;misAnt='';return}
 m.innerHTML=`<h2>Tu siguiente paso, etapa ${i+1} de ${A.etapas.length}</h2><p class="et">${esc(e.t)}</p><p class="que">${esc(p.t)}${p.m?' <span class="chip m">Perdible</span>':''}</p><div class="acc"><button class="btn oro" data-id="${p.id}" role="checkbox" aria-checked="false">Hecho</button>${p.x||''}</div>${q[1]?`<div class="luego"><b>Después</b><ol>${q.slice(1,4).map(p=>`<li>${esc(p.t)}</li>`).join('')}</ol></div>`:''}`;
 if(misAnt&&misAnt!=p.id){m.classList.remove('pasa');void m.offsetWidth;m.classList.add('pasa')}misAnt=p.id}
function pintaEtps(){const a=actual(),n=$('#je');if(!n.firstChild){n.innerHTML=A.etapas.map((e,i)=>`<button class="etp" data-etp="${i}"><span class="nd"><span class="cr">${e.cara}</span><span class="bar"><i></i></span></span><span>${esc(e.t)}</span></button>`).join('')}
 $$('.etp',n).forEach((b,i)=>{const l=A.etapas[i].p,c=l.filter(p=>on(p.id)).length,ok=c==l.length;b.classList.toggle('ok',ok);b.classList.toggle('ya',i==a&&!ok);b.setAttribute('aria-pressed',i==sel);b.setAttribute('aria-label',`Etapa ${i+1}: ${A.etapas[i].t}. ${ok?'Terminada':c+' de '+l.length}`);$('.bar i',b).style.width=c/l.length*100+'%'})}
function centra(i,suave){const n=$('#je'),b=n.children[i];if(b&&n.clientWidth)n.scrollTo({left:b.offsetLeft-n.clientWidth/2+b.offsetWidth/2,behavior:suave&&!quieto()?'smooth':'auto'})}
function pintaObj(){const f=L.filter(l=>!on(l.id)).map(l=>({l,c:A.cuenta(l)}));
 const a=f.filter(x=>x.c&&x.c[0]&&x.c[0]/x.c[1]>=.25).sort((a,b)=>b.c[0]/b.c[1]-a.c[0]/a.c[1]).slice(0,3),b=f.filter(x=>!a.includes(x)&&x.l.u).sort((a,b)=>b.l.u-a.l.u).slice(0,4-a.length),t=[...a,...b];
 $('#jo').innerHTML=t.length?`<h2>Objetivos a tiro</h2><p>Los que tienes más avanzados y los que más gente consigue.</p><ul class="obj">${t.map(({l,c})=>`<li><button data-verl="${l.id}">${ins(l)}<b>${esc(l.t)}</b>${a.some(x=>x.l==l)?`<small>${c[0]} de ${num(c[1])}<div class="bar"><i style="width:${c[0]/c[1]*100}%"></i></div></small>`:`<small>Lo tiene el ${String(Math.round(l.u))} %. Vale ${l.p} ${l.p==1?'punto':'puntos'}</small>`}</button></li>`).join('')}</ul>`:'<h2>Todos los logros</h2><p>No queda ninguno. ¡Enhorabuena!</p>'}
const dia=t=>{const a=new Date(t),h=new Date();a.setHours(0,0,0,0);h.setHours(0,0,0,0);const d=Math.round((h-a)/864e5);return d<=0?'Hoy':d==1?'Ayer':d<7?`Hace ${d} días`:new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short'})};
function pintaDia(){const T=G.T(),l=Object.entries(T).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),r=[];for(const [i,t] of l){const n=LI[i]?.t||A.nombre(i);if(n)r.push([n,t]);if(r.length==5)break}
 $('#jd').innerHTML=`<h2>Diario de partida</h2>${r.length?`<ul class="dia">${r.map(([n,t])=>`<li><span>${esc(n.length>64?n.slice(0,62).replace(/\s\S*$/,'')+'…':n)}</span><time>${dia(t)}</time></li>`).join('')}</ul>`:'<p>Aquí verás lo último que marques.</p>'}`}
function resumen(){try{const i=actual(),q=A.etapas[i].p.find(p=>!on(p.id)),k=comp(),T=G.T();localStorage.setItem('ragu.'+A.juego,JSON.stringify({n:S.n,p:S.p,nv:S.nv,r:S.r,c:k?A.celda(k):null,cn:k?A.nombreC(k):'',e:q?A.etapas[i].t:'',q:q?q.t:'',jn:P.jn||'',t:Math.max(0,...Object.values(T).filter(x=>x>0))}))}catch(e){}}
let rAF=0,vivo=false;
function pinta(){S0=S;S=mide();pintaHud();if(rAF)return;rAF=requestAnimationFrame(()=>{rAF=0;pintaTarj();pintaMis();pintaEtps();pintaObj();pintaDia();resumen();if(!vivo){vivo=true;pintaIni();vista();centra(sel)}G.insPinta?.()})}
D.addEventListener('click',e=>{const t=e.target.closest('[data-etp],[data-compa],[data-elige],[data-verl]');if(!t)return;
 if(t.dataset.etp){sel=+t.dataset.etp;if(P.jva){P.jva=0;G.save()}vista();pintaEtps();centra(sel,1);suena('toca')}
 else if(t.dataset.verl){if(t.closest('dialog'))t.closest('dialog').close();A.ver(LI[t.dataset.verl])}
 else if(t.dataset.elige){P.jc=isNaN(t.dataset.elige)?t.dataset.elige:+t.dataset.elige;G.save();$('#compa')?.close();pintaIni();pinta();suena('logro');aviso(`<span class="ic">${A.spr(comp(),A.juego=='pmd'?1.1:.9)}</span><span><b>¡${esc(A.nombreC(P.jc))} viene contigo!</b><small>Toca su imagen para cambiarlo cuando quieras.</small></span>`)}
 else elige()});
function elige(){let d=$('#compa');if(!d){d=D.createElement('dialog');d.id='compa';d.setAttribute('aria-label','Compañero y nivel');D.body.append(d);d.addEventListener('click',e=>{if(e.target==d||e.target.closest('.x'))d.close()})}
 d.innerHTML=`<div class="fi"><div style="display:flex;justify-content:space-between;align-items:start;gap:12px"><h2 style="font-size:36px">Tu compañero</h2><button class="x" aria-label="Cerrar">×</button></div>
 <p>Nivel ${S.nv}. Los logros valen el 80 % de la experiencia y el resto de marcas, el 20 %. Con todos los logros llega al nivel 100.</p><p class="mut">${A.reglas||'La tarjeta gana una estrella por cada cuarto de los puntos y cambia de color en el mismo orden que en el juego.'}</p>
 <section class="ini" style="padding:0"><div>${A.comps.map(n=>{const k=forma(n,S.nv);return `<button data-elige="${n}" ${P.jc==n?'style="border-color:var(--orof)"':''}><span class="mv">${A.spr(k,A.juego=='pmd'?1.6:1.15)}</span>${esc(A.nombreC(k))}</button>`}).join('')}</div></section></div>`;d.showModal()}

// ---------- avisos
const tos=D.createElement('div');tos.id='tos';tos.setAttribute('role','status');D.body.append(tos);
function aviso(h,ms=4200){const d=D.createElement('div');d.className='to win';d.innerHTML=h;tos.append(d);while(tos.children.length>3)tos.firstChild.remove();const f=()=>{d.classList.add('fin');setTimeout(()=>d.remove(),250)};const t=setTimeout(f,ms);d.addEventListener('click',()=>{clearTimeout(t);f()});return d}
let pt=null;D.addEventListener('pointerdown',e=>{pt=[e.clientX,e.clientY,Date.now()]},true);
function mas(n){if(quieto()||!n)return;let x,y;if(pt&&Date.now()-pt[2]<900)[x,y]=pt;else{const r=D.activeElement?.getBoundingClientRect?.();if(!r||!r.width)return;x=r.left+30;y=r.top+10}const s=D.createElement('span');s.className='mas';s.textContent=`+${n} EXP`;s.style.left=Math.max(50,Math.min(innerWidth-50,x))+'px';s.style.top=Math.max(90,y)+'px';D.body.append(s);setTimeout(()=>s.remove(),950)}
// se llama desde setTick, después de guardar y pintar
function marca(id,v){const a=S0,b=S;if(!v)return;const l=LI[id],gana=Math.max(0,b.xp-a.xp);mas(gana?Math.max(1,Math.round(gana)):0);let s='toca';
 if(l){s='logro';const md=(A.medallas||[]).flatMap(m=>m.l.map(x=>({...x,h:m.hoja}))).find(x=>x.a?.id==id),
  d=aviso(`<span class="ic">${md?`<span class="mdl on" style="--mi:var(--med-${md.h})"><i style="--n:${md.i}"></i></span>`:ins(l)}</span><span><b>${md?`¡Has conseguido la ${md.n}!`:esc(l.t)}</b><small>${md?esc(l.t)+', ':'Logro conseguido, '}${l.p} ${l.p==1?'punto':'puntos'}</small></span><button class="btn s">Deshacer</button>`,5200);$('.btn',d).onclick=e=>{e.stopPropagation();G.setTick(id,false);d.remove()}}
 const i=A.etapas.findIndex(e=>e.p.some(p=>p.id==id));if(i>=0&&hechas(i)){s='nivel';aviso(`<span class="ic">${A.etapas[i].cara}</span><span><b>¡Etapa superada!</b><small>${esc(A.etapas[i].t)}</small></span>`);if(sel==i&&!P.jva){const n=actual();if(n!=i)setTimeout(()=>{sel=n;vista();pintaEtps();centra(n,1)},700)}}
 const ra=A.rango(a.fp),rb=A.rango(b.fp);if(rb.i>ra.i){s='nivel';aviso(`<span class="ic"><span class="ests"><i class="on" style="width:44px;height:44px"></i></span></span><span><b>${A.rangos?`¡Rango ${rb.n}!`:`Tu tarjeta ya es de color ${rb.n}`}</b><small>${A.rangos?'Tu equipo de rescate sube de categoría.':`Llevas ${rb.i} de 4 estrellas.`}</small></span>`)}
 if(b.nv>a.nv&&P.jc){const ka=comp(a.nv),kb=comp(b.nv);if(ka!=kb){s='';setTimeout(()=>evo(ka,kb),l?900:350)}else{s=s=='logro'?s:'nivel';if(!l)aviso(`<span class="ic">${A.spr(kb,A.juego=='pmd'?1.1:.9)}</span><span><b>¡${esc(A.nombreC(kb))} subió al nivel ${b.nv}!</b><small>${(e=>e?`Evoluciona al nivel ${e[1]}.`:b.nv==100?'¡Todo completado!':'')(A.evo(kb))}</small></span>`,2800)}}
 if(s)suena(s)}
function evo(a,b){let d=$('#evo');if(!d){d=D.createElement('dialog');d.id='evo';d.setAttribute('aria-label','Evolución');D.body.append(d)}const z=A.juego=='pmd'?3.4:2.4,na=esc(A.nombreC(a)),nb=esc(A.nombreC(b));
 d.innerHTML=`<div class="esc"><span class="v">${A.spr(a,z)}</span><span class="n">${A.spr(b,z)}</span></div><div class="win"><p>¡Anda! ¡${na} está evolucionando!</p></div>`;d.showModal();suena('evo');
 setTimeout(()=>{if(!d.open)return;const w=$('.win',d);w.innerHTML=`<p>¡Enhorabuena! Tu ${na} se ha convertido en ${nb}.</p><button class="btn oro" autofocus>Seguir</button>`;$('.btn',w).onclick=()=>d.close();$('.btn',w).focus();suena('nivel')},quieto()?300:2700)}

// ---------- sonido: notas generadas al momento, apagado de serie
let au;function suena(t){if(!P.js)return;try{au??=new AudioContext;if(au.state=='suspended')au.resume();const F={toca:[[880,.05]],sube:[[660,.06],[990,.08]],logro:[[659,.08],[784,.08],[988,.08],[1319,.2]],nivel:[[523,.09],[659,.09],[784,.09],[1047,.09],[784,.09],[1047,.26]],evo:[[392,.18],[440,.18],[392,.18],[494,.18],[392,.18],[523,.18],[392,.18],[587,.18],[659,.5]]}[t]||[];let x=au.currentTime+.01;
 for(const [h,d] of F){const o=au.createOscillator(),g=au.createGain();o.type='square';o.frequency.value=h;g.gain.setValueAtTime(.05,x);g.gain.exponentialRampToValueAtTime(.001,x+d*.95);o.connect(g).connect(au.destination);o.start(x);o.stop(x+d);x+=d}}catch(e){}}

// ---------- rareza en los logros: orden alternativo, moviendo las mismas tarjetas
const tl=$('#s-logros .tools');
function porRareza(){let r=$('#jr');const act=!!P.jr,cont=$('#ll')||$('#s-logros');if(act&&!r){r=D.createElement('div');r.id='jr';const T=[['Muy raros','Los tiene menos del 3 % de los jugadores'],['Raros','Entre el 3 y el 10 %'],['Poco comunes','Entre el 10 y el 25 %'],['Comunes','El 25 % o más'],['Sin dato','No tengo su porcentaje']];
  r.innerHTML=[3,2,1,0,4].map(i=>[T[i],i]).map(([t,i])=>`<section class="lgr" data-rz="${i}"><h3>${t[0]}</h3><p class="mut" style="margin:-6px 0 10px">${t[1]}</p><div class="lg"></div></section>`).join('');
  const l=$$('.lo',cont).map(x=>[x,L.find(q=>'l-'+q.n==x.id||'l-'+q.id==x.id)]);l.sort((a,b)=>(b[1].u||0)-(a[1].u||0));for(const [x,q] of l){const m=D.createComment('');x.before(m);x._m=m;$(`[data-rz="${q.u?x.dataset.r:4}"] .lg`,r).append(x)}
  for(const s of $$('[data-rz]',r))if(!$('.lo',s))s.remove();const p=$('.lgr',cont);p?p.before(r):cont.append(r)}
 else if(!act&&r){for(const x of $$('.lo',r))x._m.replaceWith(x);r.remove()}
 $('#jrb').setAttribute('aria-pressed',act);(G.filtra||(()=>{}))()}
G.trasLogros=()=>{const t=$('#s-logros .tools');if(!t||$('#jrb'))return;t.insertAdjacentHTML('beforeend','<button class="tg" id="jrb" aria-pressed="false">Por rareza</button>');$('#jrb').onclick=()=>{P.jr=P.jr?0:1;G.save();porRareza()};if(P.jr)porRareza()};
if(tl)G.trasLogros();

// ---------- mando: cruceta para moverse, A pulsa, B vuelve, L y R cambian de sección, stick para desplazarse
{let ant={},rep=0,act=0;const FO='a[href],button:not(:disabled),input,select,textarea,summary,[tabindex="0"]';
const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&e.checkVisibility?.({visibilityProperty:true})!==false&&getComputedStyle(e).pointerEvents!='none'&&r};
function mueve(dx,dy){const raiz=$('dialog[open]')||D.body,l=$$(FO,raiz).map(e=>[e,vis(e)]).filter(x=>x[1]),a=raiz.contains(D.activeElement)&&D.activeElement!=D.body&&vis(D.activeElement);if(!l.length)return;
 if(!a){const p=l.find(([e,r])=>r.top>=60&&e.closest('main,dialog'))||l[0];p[0].focus();return}
 const cx=a.left+a.width/2,cy=a.top+a.height/2;let m=null,md=1e9;for(const [e,r] of l){if(e==D.activeElement)continue;const x=Math.max(r.left,Math.min(cx,r.right)),y=Math.max(r.top,Math.min(cy,r.bottom)),ex=r.left+r.width/2-cx,ey=r.top+r.height/2-cy,ad=dx?ex*dx:ey*dy;if(ad<=4)continue;const lat=dx?Math.abs(y-cy):Math.abs(x-cx),d=ad+lat*3;if(d<md){md=d;m=e}}
 if(m){m.focus({preventScroll:true});m.scrollIntoView({block:'nearest',inline:'nearest'});const r=m.getBoundingClientRect();if(!m.closest('.rail,.hud,dialog')){if(r.top<90)scrollBy(0,r.top-110);if(r.bottom>innerHeight-90)scrollBy(0,r.bottom-innerHeight+110)}}else if(dy)scrollBy(0,dy*160)}
function pulsa(b){if(b==0){const e=D.activeElement;if(e&&e!=D.body){pt=null;e.click()}}
 if(b==1){const d=$('dialog[open]');if(d)d.close();else if(location.hash.includes('/'))history.back();else D.activeElement?.blur()}
 if(b==4||b==5){if($('dialog[open]'))return;const t=$$('.rail a'),i=t.findIndex(a=>a.hasAttribute('aria-current'));t[(i+(b==5?1:-1)+t.length)%t.length].click();D.activeElement?.blur()}
 const c={12:[0,-1],13:[0,1],14:[-1,0],15:[1,0]}[b];if(c)mueve(...c)}
function lee(t){const g=[...navigator.getGamepads()].find(Boolean);if(!g){act=0;return}const e={};g.buttons.forEach((b,i)=>e[i]=b.pressed);
 for(const i in e){if(e[i]&&!ant[i]){D.documentElement.classList.add('gpad');pulsa(+i);rep=t+380}else if(e[i]&&i>=12&&i<=15&&t>rep){pulsa(+i);rep=t+110}}ant=e;
 const y=Math.abs(g.axes[1])>.25?g.axes[1]:Math.abs(g.axes[3]||0)>.25?g.axes[3]:0;if(y)($('dialog[open]')||D.scrollingElement).scrollBy(0,y*16);requestAnimationFrame(lee)}
addEventListener('gamepadconnected',()=>{if(!act){act=1;requestAnimationFrame(lee)}});D.addEventListener('pointerdown',()=>D.documentElement.classList.remove('gpad'))}

addEventListener('hashchange',()=>setTimeout(()=>{if(!sec.hidden)centra(sel)},0));
window.JUEGO={pinta,marca,evo,mide:()=>S};pinta();
}
