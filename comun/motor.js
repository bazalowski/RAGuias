// Motor de las guías hechas con guia.json. No hay que tocarlo para añadir un juego: lee window.DATOS, que escribe herramientas/montar.py.
{
const D=window.DATOS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
const U=p=>window.IMG?.[p]||p,num=n=>n.toLocaleString('es-ES'),px=D.tema.pixel===false?'':' px';
// texto con formato mínimo: **negrita**, [enlace](https://…), listas con «- » y párrafos separados por una línea en blanco
const linea=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
const md=t=>String(t??'').trim().split(/\n\s*\n/).filter(Boolean).map(b=>{const l=b.split('\n');let h='',u=[];const c=()=>{if(u.length)h+=`<ul>${u.map(x=>`<li>${linea(x)}</li>`).join('')}</ul>`;u=[]};for(const x of l){if(/^\s*- /.test(x))u.push(x.replace(/^\s*- /,''));else if(/^### /.test(x)){c();h+=`<h3>${linea(x.slice(4))}</h3>`}else{c();h+=`<p>${linea(x)}</p>`}}c();return h}).join('');

// ---------- progreso: T[id] = marca de tiempo (positiva = hecho, negativa = desmarcado)
const KEY=D.clave;let T={},P={},OK=false;
try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');T=j.T||{};P=j.P||{}}catch(e){}
try{localStorage.setItem(KEY+'.t','1');OK=localStorage.getItem(KEY+'.t')=='1';localStorage.removeItem(KEY+'.t')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({T,P}))}catch(e){}},on=id=>T[id]>0,cnt=l=>l.reduce((n,i)=>n+(on(i)?1:0),0);
if(P.tema)document.documentElement.dataset.theme=P.tema;
function setTick(id,v){T[id]=v?Date.now():-Date.now();save();paint();window.PANEL?.marca(id,v)}

// ---------- datos
const COL=D.colecciones||[],IT={};COL.forEach((c,k)=>c.items.forEach(i=>{i._=`${c.id}-${i.id}`;i.c=c;i.k=k;IT[i._]=i}));
const L=D.logros.map(l=>({...l,ra:l.id,id:'a'+l.id,t:l.titulo,p:l.puntos,d:l.desc,u:+l.pct||0,b:l.insignia})),LR=Object.fromEntries(L.map(l=>[l.ra,l]));
const JE=(D.jefes||[]).map(j=>({...j,_:'j-'+j.id})),MP=D.mapas||[],GR=D.grupos||[],PINT=['#e0402b','#8d4be0','#f5c32c','#19a3a3','#ff6fae','#3f5bd6','#4fa83d','#b9752c'];
const idP=p=>p.logro?'a'+p.logro:'r-'+p.id;
const LS={};D.ruta.forEach((e,i)=>LS['r'+i]=e.pasos.map(idP));COL.forEach(c=>{LS['c-'+c.id]=c.items.map(i=>i._);for(const i of c.items)(LS['z-'+c.id+'-'+(i.zona||'')]??=[]).push(i._)});
MP.forEach(m=>LS['m-'+m.id]=[...new Set(m.puntos.map(p=>p.item))]);GR.forEach(g=>LS['g-'+g.id]=L.filter(l=>l.grupo==g.id).map(l=>l.id));LS.j=JE.map(j=>j._);
const enMapa={};for(const m of MP)for(const p of m.puntos)enMapa[p.item]??=m.id;

// ---------- piezas
const RAB='https://media.retroachievements.org/Badge/',sig=t=>{const w=t.replace(/[^\p{L}\p{N} ]/gu,'').split(' ').filter(Boolean),g=w.filter(x=>x.length>2);if(g.length>1)w.splice(0,w.length,...g);return ((w[0]?.[0]||'?')+(w[1]?.[0]||'')).toUpperCase()};
const gen=l=>`<span class="ins gen${on(l.id)?' on':''}" data-gi="${l.id}" aria-hidden="true"><b>${esc(sig(l.t))}</b></span>`;
const ins=l=>l.b?`<img class="ins" data-i="${l.id}" src="${RAB}${l.b}${on(l.id)?'':'_lock'}.png" alt="" width="64" height="64" loading="lazy">`:gen(l);
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.i)return;const l=L.find(x=>x.id==i.dataset.i);l.b=null;i.outerHTML=gen(l)},true);
const img=(p,z,c='')=>p?`<img class="spi${px} ${c}" src="${esc(U(p))}" alt="" style="width:${z}px;height:${z}px" loading="lazy">`:'';
const row=(id,h)=>`<button class="row" role="checkbox" aria-checked="${on(id)}" data-id="${esc(id)}"><span class="bx"></span><span class="tx">${h}</span></button>`;
const chip=(t,c='')=>t?` <span class="chip ${c}">${esc(t)}</span>`:'';
const lb=l=>`<button class="lb" data-go="${l.id}" aria-label="Ver el logro ${esc(l.t)}" title="${esc(l.t)}">${ins(l)}</button>`;
const bm=i=>enMapa[i]?`<button class="go" data-pin="${esc(i)}">Mapa</button>`:'';
const extra=p=>[...(p.logro?[p.logro]:[]),...(p.logros||[])].slice(0,3).map(i=>lb(LR[i])).join('')+(p.mapa?`<button class="go" data-map="${esc(p.mapa)}">Mapa</button>`:'');
const RAR=u=>u<3?0:u<10?1:u<25?2:3,NR=['Muy raro','Raro','Poco común','Común'],TIPO={progreso:'Progreso',final:'Final',perdible:'Perdible'};
const seg=(k,v)=>`<div class="seg" role="group" aria-label="Filtro">${[['t','Todo'],['f','Falta'],['h','Hecho']].map(([a,n])=>`<button class="tg" data-f="${k}:${a}" aria-pressed="${(P['f_'+k]||'t')==a}">${n}</button>`).join('')}</div>`;

// ---------- navegación
const ICO={flag:['.a......','.abbbb..','.abbbbb.','.abbbb..','.a......','.a......','.a......','aaa.....'],map:['aa.aa.aa','abbabbba','abbabcba','abcabbba','abbabbba','abbacbba','abbabbba','aa.aa.aa'],cup:['aaaaaaaa','abbbbbba','.abbbba.','.abbbba.','..abba..','...aa...','..aaaa..','.aaaaaa.'],box:['.aaaaaa.','abbbbbba','abbbbbba','aaaccaaa','abbccbba','abbbbbba','abbbbbba','aaaaaaaa'],sword:['......aa','.....aba','....aba.','.a.aba..','..aba...','..aa....','.a..a...','a.......'],book:['aaaaaaa.','abbbbbba','abccccba','abbbbbba','abccccba','abbbbbba','aaaaaaaa','.aaaaaa.']};
const svg=k=>`<svg class="ic" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${ICO[k].map((r,y)=>[...r].map((c,x)=>c=='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" class="p${c}"/>`).join('')).join('')}</svg>`;
const NOM=D.nombres||{},SEC=[['ruta','Ruta','flag',1],['mapas',NOM.mapas||'Mapas','map',MP.length],['logros','Logros','cup',1],['coleccion',NOM.coleccion||'Colección','box',COL.length],['jefes',NOM.jefes||'Jefes','sword',JE.length],['trucos','Trucos','book',1]].filter(s=>s[3]);
$('.rail').innerHTML=SEC.map(([k,n,i])=>`<a href="#${k}" data-s="${k}">${svg(i)}<span>${esc(n)}</span></a>`).join('');
$('main').insertAdjacentHTML('beforeend',SEC.map(([k])=>`<section id="s-${k}" ${k=='trucos'?'class="tr"':''} hidden></section>`).join(''));
const R={},hecho={};let SK=false;
function show(){const [h]=location.hash.slice(1).split('/'),k=SEC.some(s=>s[0]==h)?h:'ruta';for(const [s] of SEC)$('#s-'+s).hidden=s!=k;for(const a of $$('.rail a'))a.toggleAttribute('aria-current',a.dataset.s==k);haz(k);if(k=='mapas')encaja()}
function haz(k){if(hecho[k])return;hecho[k]=1;R[k]();if(k=='logros')window.GUIA?.trasLogros?.();paint()}
addEventListener('hashchange',()=>{show();if(!SK)scrollTo(0,0);SK=false});
function ir(k,sel){if(location.hash.slice(1)!=k){SK=true;location.hash=k}show();const e=sel&&$(sel);if(e){for(let d=e.closest('details');d;d=d.parentElement.closest('details'))d.open=true;setTimeout(()=>{e.scrollIntoView({block:'center'});e.classList.remove('fl');void e.offsetWidth;e.classList.add('fl')},40)}}
const irLogro=id=>{P.f_l='t';P.q_l='';if(hecho.logros){$('#lq').value='';marcaSeg();filtra()}ir('logros','#l-'+id)};

// ---------- pintar
function paint(){
 for(const b of $$('[data-id]'))b.setAttribute('aria-checked',on(b.dataset.id));
 for(const i of $$('img.ins[data-i]')){const l=L.find(x=>x.id==i.dataset.i),w=RAB+l.b+(on(l.id)?'':'_lock')+'.png';if(i.getAttribute('src')!=w)i.src=w}
 for(const i of $$('[data-gi]'))i.classList.toggle('on',on(i.dataset.gi));for(const v of $$('.vit button'))v.classList.toggle('on',on(v.dataset.go));
 for(const c of $$('[data-c]')){const l=LS[c.dataset.c]||[],n=cnt(l);if(c.classList.contains('bar'))c.firstChild.style.width=(l.length?n/l.length*100:0)+'%';else c.textContent=l.length?`${n}/${l.length}`:'';c.closest('.ph,.co')?.classList.toggle('ok',!!l.length&&n==l.length)}
 for(const p of $$('.pin'))p.classList.toggle('on',on(p.dataset.p));filtra();window.PANEL?.pinta()}
const marcaSeg=()=>{for(const b of $$('[data-f]')){const [k,v]=b.dataset.f.split(':');b.setAttribute('aria-pressed',(P['f_'+k]||'t')==v)}};
function filtra(){for(const [k,s] of [['l','.lo'],['c','.itm'],['j','.jef']]){const f=P['f_'+k]||'t',q=norm(P['q_'+k]);for(const e of $$(s)){const h=on(e.dataset.k);e.hidden=f=='f'&&h||f=='h'&&!h||!!q&&!e.dataset.q.includes(q)}}
 for(const g of $$('.lgr'))if(g.closest('#s-logros,#s-coleccion')&&g.id!='jr')g.hidden=!$('.lo:not([hidden]),.itm:not([hidden])',g);
 for(const p of $$('.pin'))p.hidden=!!(P.pe&&on(p.dataset.p))||!!(P.oc||{})[p.dataset.cc]}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-id]'))return setTick(b.dataset.id,!on(b.dataset.id));
 if(b=q('[data-go]'))return irLogro(b.dataset.go);
 if(b=q('[data-f]')){const [k,v]=b.dataset.f.split(':');P['f_'+k]=v;save();marcaSeg();return filtra()}
 if(b=q('[data-pin]')){const i=b.dataset.pin;if(P.oc)delete P.oc[IT[i].c.id];P.pe=on(i)?0:P.pe;MA=enMapa[i];ir('mapas');mapa();return pin(i,true)}
 if(b=q('[data-map]')){MA=b.dataset.map;ir('mapas');return mapa()}
 if(b=q('[data-it]')){P.col=IT[b.dataset.it].c.id;P.f_c='t';P.q_c='';hecho.coleccion=0;return ir('coleccion','#i-'+CSS.escape(b.dataset.it))}});
document.addEventListener('input',e=>{const k=e.target.dataset?.q2;if(k){P['q_'+k]=e.target.value;filtra()}});

// ---------- secciones
R.ruta=()=>{$('#s-ruta').innerHTML=`${window.IMG?'':'<p class="mut"><a href="#" data-descarga>Descarga la guía</a> para usarla sin internet.</p>'}${(D.obligaARepetir||[]).length?`<div class="card avis"><h2>Lo que obliga a repetir</h2><ul>${D.obligaARepetir.map(t=>`<li>${linea(t)}</li>`).join('')}</ul></div>`:''}`+
 D.ruta.map((e,i)=>`<details class="card ph"><summary><span class="nf">${i+1}</span><h2>${esc(e.titulo)}</h2><span class="cnt" data-c="r${i}"></span><div class="bar" data-c="r${i}"><i></i></div></summary><div>${e.texto?md(e.texto):''}${e.pasos.map(p=>{const l=p.logro&&LR[p.logro];return `<div class="st">${row(idP(p),linea(p.texto||l.d)+(p.perdible?chip('Perdible','m'):'')+(l?`<small>${esc(l.t)}, ${l.p} ${l.p==1?'punto':'puntos'}</small>`:''))}<div class="xt">${extra(p)}</div></div>`}).join('')}</div></details>`).join('')};
R.logros=()=>{P.q_l='';const s=$('#s-logros');s.innerHTML=`<div class="sh"><h2>Los ${L.length} logros</h2><p>Toca una insignia para ir a su logro.</p></div><div class="vit">${L.map(l=>`<button data-go="${l.id}" title="${esc(l.t)}" aria-label="${esc(l.t)}">${ins(l)}</button>`).join('')}</div>
 <div class="tools"><input type="search" id="lq" data-q2="l" placeholder="Buscar un logro" aria-label="Buscar un logro">${seg('l')}</div>`+GR.map(g=>`<section class="lgr"><h3>${esc(g.titulo)} <span class="cnt" data-c="g-${esc(g.id)}"></span></h3>${g.texto?`<p class="mut">${linea(g.texto)}</p>`:''}<div class="lg">${L.filter(l=>l.grupo==g.id).map(l=>{const c=l.cuenta&&LS['c-'+l.cuenta];return `<article class="lo" id="l-${l.id}" data-k="${l.id}" data-r="${l.u?RAR(l.u):3}" data-q="${esc(norm([l.t,l.d,l.como,l.jugadores].join(' ')))}"><button class="a" role="checkbox" aria-checked="${on(l.id)}" data-id="${l.id}">${ins(l)}<span><h4>${esc(l.t)}</h4><p class="d">${esc(l.d)}</p></span><span class="bx"></span></button><div class="sub">${l.como?`<div class="h">${md(l.como)}</div>`:''}${l.jugadores?`<div class="cm"><p><b>Jugadores.</b> ${linea(l.jugadores)}</p></div>`:''}${c?`<div class="bar" data-c="c-${esc(l.cuenta)}"><i></i></div><span class="cnt" data-c="c-${esc(l.cuenta)}"></span>`:''}<div class="mt"><b>${l.p} ${l.p==1?'punto':'puntos'}</b>${chip(TIPO[l.tipo],l.tipo=='perdible'?'m':'')}${l.u?`<span class="rar">${NR[RAR(l.u)]}: lo tiene el ${String(l.u).replace('.',',')} %</span>`:''}${D.ra?`<a href="https://retroachievements.org/achievement/${l.ra}" target="_blank" rel="noopener">RetroAchievements</a>`:''}</div></div></article>`}).join('')}</div></section>`).join('')};
R.coleccion=()=>{const c=COL.find(c=>c.id==P.col)||COL[0];P.q_c='';let z=[...new Set(c.items.map(i=>i.zona||''))];const suelta=z.length>c.items.length*.6;if(suelta)z=[''];/* una zona por objeto: mejor una sola lista */$('#s-coleccion').innerHTML=`<div class="sh"><h2>${esc(c.titulo)} <span class="cnt mut" style="font-size:22px" data-c="c-${esc(c.id)}"></span></h2>${c.texto?`<p>${linea(c.texto)}</p>`:''}</div>
 <div class="tools">${COL.length>1?`<div class="seg" role="group" aria-label="Colección">${COL.map(x=>`<button class="tg" data-col="${esc(x.id)}" aria-pressed="${x==c}">${esc(x.titulo)}</button>`).join('')}</div>`:''}<input type="search" data-q2="c" placeholder="Buscar por nombre o sitio" aria-label="Buscar en la colección">${seg('c')}</div>`+
 z.map(n=>`<section class="lgr">${n?`<h3>${esc(n)} <span class="cnt" data-c="z-${esc(c.id)}-${esc(n)}"></span></h3>`:''}<div class="its">${c.items.filter(i=>suelta||(i.zona||'')==n).map(i=>`<div class="itm" id="i-${esc(i._)}" data-k="${esc(i._)}" data-q="${esc(norm([i.nombre,i.zona,i.donde,i.nota].join(' ')))}">${img(i.img,48)}${row(i._,`<b>${esc(i.nombre)}</b>${i.perdible?chip('Perdible','m'):''}${i.donde||suelta&&i.zona?`<small>${linea([suelta&&i.zona,i.donde].filter(Boolean).join('. '))}</small>`:''}${i.nota?`<small>${linea(i.nota)}</small>`:''}`)}${bm(i._)}</div>`).join('')}</div></section>`).join('');
 for(const b of $$('[data-col]'))b.onclick=()=>{P.col=b.dataset.col;save();R.coleccion();paint()}};
R.jefes=()=>{P.q_j='';$('#s-jefes').innerHTML=`<div class="sh"><h2>${esc(NOM.jefes||'Jefes')} <span class="cnt mut" style="font-size:22px" data-c="j"></span></h2></div><div class="tools"><input type="search" data-q2="j" placeholder="Buscar" aria-label="Buscar un jefe">${seg('j')}</div><div class="cb">${JE.map(j=>`<article class="co jef" id="${esc(j._)}" data-k="${esc(j._)}" data-q="${esc(norm([j.nombre,j.lugar,j.debil,j.como].join(' ')))}"><header>${img(j.img,72)||'<span></span>'}<div><h3>${esc(j.nombre)}</h3>${j.lugar?`<span class="mut">${esc(j.lugar)}</span>`:''}</div></header><div class="cu">${j.debil?`<p><b>Punto débil:</b> ${linea(j.debil)}</p>`:''}${md(j.como)}${row(j._,'<b>Derrotado</b>')}${(j.logros||[]).length?`<div class="xt">${j.logros.map(i=>lb(LR[i])).join('')}</div>`:''}</div></article>`).join('')}</div>`};
R.trucos=()=>{const t=[...(D.mecanicas||[]).length?[{titulo:'Mecánicas ocultas para exprimir el juego',texto:D.mecanicas.map(m=>`### ${m.titulo}\n${m.texto}`).join('\n\n')}]:[],...(D.trucos||[])];
 $('#s-trucos').innerHTML=t.map((x,i)=>`<details class="card"${i<2?' open':''}><summary>${esc(x.titulo)}</summary><div>${md(x.texto)}</div></details>`).join('')+`<details class="card" open><summary>Tu progreso</summary><div><p>Se guarda en este navegador. Para pasarlo a otro dispositivo, guárdalo en un archivo y cárgalo allí. Para llevarte todos los juegos a la vez, hazlo desde la portada.</p><p><button class="btn s" id="bxp">Guardar progreso en un archivo</button> <button class="btn s" id="bim">Cargar archivo</button><input type="file" id="fim" accept=".json,application/json" hidden></p><p><button class="btn s" id="btm">Cambiar tema claro u oscuro</button> <button class="btn s" id="brs">Borrar todo el progreso</button></p></div></details>
 <details class="card"><summary>De dónde sale todo</summary><div>${D.fuentes.length?`<ul>${D.fuentes.map(f=>`<li>${linea(f)}</li>`).join('')}</ul>`:''}${(D.sinComprobar||[]).length?`<h3>Sin comprobar</h3><ul>${D.sinComprobar.map(f=>`<li>${linea(f)}</li>`).join('')}</ul>`:''}<p class="pq">Guía de fans, gratuita y sin relación con los autores del juego ni con RetroAchievements. El juego y sus imágenes son de sus dueños.</p></div></details>`;
 $('#bxp').onclick=exp;$('#bim').onclick=()=>$('#fim').click();$('#fim').onchange=imp;
 $('#btm').onclick=()=>{const c=P.tema||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');P.tema=c=='dark'?'light':'dark';document.documentElement.dataset.theme=P.tema;save()};
 $('#brs').onclick=()=>{if(confirm('¿Borrar todo lo marcado en esta guía? No se puede deshacer.')){for(const i in T)if(T[i]>0)T[i]=-Date.now();save();paint()}}};
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({guia:D.id,T,P})],{type:'application/json'}));a.download=`progreso-${D.id}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function imp(e){const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.guia!=D.id)throw 0;for(const k in j.T)if(Number.isFinite(j.T[k])&&Math.abs(j.T[k])>Math.abs(T[k]||0))T[k]=j.T[k];save();paint();alert('Progreso cargado.')}catch(x){alert('Ese archivo no es un progreso de esta guía.')}}

// ---------- mapas
let MA=MP[0]?.id,Z=0;
R.mapas=()=>{const s=$('#s-mapas');s.innerHTML=`<div class="tools">${MP.length>1?`<select id="ms" aria-label="Elegir mapa">${MP.map(m=>`<option value="${esc(m.id)}">${esc(m.titulo)}</option>`).join('')}</select>`:`<h2 style="font-size:32px">${esc(MP[0].titulo)}</h2>`}<button class="tg" id="mpe">Solo lo que falta</button>${COL.filter(c=>c.items.some(i=>enMapa[i._])).map(c=>`<button class="tg cap2" data-oc="${esc(c.id)}"><i style="background:${PINT[COL.indexOf(c)%8]}"></i>${esc(c.titulo)}</button>`).join('')}</div><div class="mpw"><div class="mpv" tabindex="0"><div class="mpi"></div></div><div class="zc"><button data-z2="1.4" aria-label="Ampliar">+</button><button data-z2=".714" aria-label="Alejar">–</button></div></div><div class="card" id="mpp"></div>`;
 const m=$('#ms');if(m)m.onchange=()=>{MA=m.value;mapa()};$('#mpe').onclick=()=>{P.pe=P.pe?0:1;save();capas();filtra()};
 for(const b of $$('[data-oc]'))b.onclick=()=>{(P.oc??={})[b.dataset.oc]=P.oc?.[b.dataset.oc]?0:1;save();capas();filtra()};
 for(const b of $$('[data-z2]'))b.onclick=()=>{zoom(+b.dataset.z2)};mapa()};
const capas=()=>{$('#mpe').setAttribute('aria-pressed',!!P.pe);for(const b of $$('[data-oc]'))b.setAttribute('aria-pressed',!P.oc?.[b.dataset.oc])};
function mapa(){haz('mapas');const m=MP.find(x=>x.id==MA),i=$('.mpi');if($('#ms'))$('#ms').value=MA;
 i.innerHTML=`<img class="${px}" src="${esc(U(m.img))}" alt="${esc(m.titulo)}" width="${m.ancho}" height="${m.alto}">`+m.puntos.map(p=>{const t=IT[p.item];return `<button class="pin" data-p="${esc(p.item)}" data-cc="${esc(t.c.id)}" title="${esc(t.nombre)}" aria-label="${esc(t.nombre)}" style="left:${p.x/m.ancho*100}%;top:${p.y/m.alto*100}%;--c:${PINT[t.k%8]}"></button>`}).join('');
 $('#mpp').innerHTML=`<p style="margin:0"><b>${esc(m.titulo)}</b> <span class="cnt" data-c="m-${esc(m.id)}"></span>. Toca un punto para ver qué es y marcarlo.</p>`;Z=0;encaja();capas();paint()}
const mini=()=>{const m=MP.find(x=>x.id==MA),v=$('.mpv');return Math.min(v.clientWidth/m.ancho,v.clientHeight/m.alto)};
function encaja(){const v=$('.mpv');if(!v?.clientWidth)return;const m=MP.find(x=>x.id==MA);if(!Z){v.style.height='';v.style.height=Math.max(220,Math.min(v.clientHeight,m.alto*v.clientWidth/m.ancho))+'px'}Z=Math.max(Z,mini())||1;$('.mpi').style.width=m.ancho*Z+'px';$('.mpi').style.height=m.alto*Z+'px'}
function zoom(f){const v=$('.mpv'),x=(v.scrollLeft+v.clientWidth/2)/v.scrollWidth,y=(v.scrollTop+v.clientHeight/2)/v.scrollHeight;Z=Math.min(8,Math.max(mini(),Z*f));encaja();v.scrollTo(x*v.scrollWidth-v.clientWidth/2,y*v.scrollHeight-v.clientHeight/2)}
function pin(id,ve){const i=IT[id],b=$(`.pin[data-p="${CSS.escape(id)}"]`),v=$('.mpv');for(const p of $$('.pin'))p.toggleAttribute('aria-current',p==b);
 $('#mpp').innerHTML=`<div class="itm">${img(i.img,48)}${row(id,`<b>${esc(i.nombre)}</b>${i.perdible?chip('Perdible','m'):''}<small>${linea([i.zona,i.donde].filter(Boolean).join('. '))}</small>${i.nota?`<small>${linea(i.nota)}</small>`:''}`)}<button class="go" data-it="${esc(id)}">Ver en la lista</button></div>`;
 if(ve&&b)requestAnimationFrame(()=>{if(Z<mini()*2)zoom(2);v.scrollTo(b.offsetLeft-v.clientWidth/2,b.offsetTop-v.clientHeight/2);v.scrollIntoView({block:'center'})})}
document.addEventListener('click',e=>{const p=e.target.closest('.pin');if(p)pin(p.dataset.p)});
{let a=null;addEventListener('pointerdown',e=>{const v=e.target.closest?.('.mpv');if(v&&e.pointerType=='mouse'&&!e.target.closest('.pin')){a=[e.clientX,e.clientY,v.scrollLeft,v.scrollTop,v];e.preventDefault()}});addEventListener('pointermove',e=>{if(a)a[4].scrollTo(a[2]-e.clientX+a[0],a[3]-e.clientY+a[1])});addEventListener('pointerup',()=>a=null)}
addEventListener('resize',()=>{if(MP.length&&hecho.mapas&&!$('#s-mapas').hidden){Z=0;encaja()}});

// ---------- panel común (comun/panel.js)
R.ruta();hecho.ruta=1;
window.GUIA={juego:D.id,on,save,setTick,P,L,esc,ins,filtra,
 etapas:D.ruta.map(e=>({t:e.titulo,p:e.pasos.map(p=>({id:idP(p),t:(p.texto||LR[p.logro].d).replace(/\*\*/g,'')}))})),
 filas:[...COL.map(c=>[c.titulo,'coleccion',LS['c-'+c.id]]),...(JE.length?[[NOM.jefes||'Jefes','jefes',LS.j]]:[])].slice(0,5),
 cuenta:l=>{const c=l.cuenta&&LS['c-'+l.cuenta];return c&&c.length>1?[cnt(c),c.length]:null},ver:l=>irLogro(l.id)};
if(!OK)$('main').insertAdjacentHTML('afterbegin','<div class="card warn"><h2>Así abierta, la guía no guarda tu progreso</h2><p>Tu navegador bloquea el guardado, quizá por el modo privado. Ábrela en una ventana normal.</p></div>');
show();paint();
if('serviceWorker' in navigator&&location.protocol=='https:'&&!window.IMG)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
