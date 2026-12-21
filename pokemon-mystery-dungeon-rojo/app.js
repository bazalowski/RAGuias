
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const U=p=>window.IMG?.[p]||p;document.documentElement.style.setProperty('--pok',`url("${new URL(U('img/pokemon.webp'),location.href).href}")`);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
// ---------- progreso: T[id] = marca de tiempo (positiva = hecho)
const KEY='pmdred100.v1';let T={},P={};
try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');T=j.T||{};P=j.P||{}}catch(e){}
let OK=false;try{localStorage.setItem(KEY+'.t','1');OK=localStorage.getItem(KEY+'.t')==='1';localStorage.removeItem(KEY+'.t')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({T,P}))}catch(e){}};
const on=id=>T[id]>0;
if(P.tema)document.documentElement.dataset.theme=P.tema;
// ---------- datos
const X=window.PMDX||{MX:{},SX:{},MS:{},RA:{}};
const L=LOGROS.map(a=>({id:'a'+a[0],ra:a[0],t:a[1],p:a[2],k:a[3],g:a[4],d:a[5],h:a[6],b:a[7],z:a[8],pc:(X.RA[a[0]]||[])[1]||'',cm:(window.COMENT||{})[a[0]]||''}));for(const l of L)l.u=+l.pc||0;
const spr=(n,c='')=>{const z=c=='s'?36:48,i=(X.SX[n]||[])[0]??X.MS[n];return i>=0?`<i class="spr ${c}" style="background-position:${-(i%20)*z}px ${-Math.floor(i/20)*z}px" aria-hidden="true"></i>`:`<i class="spr no ${c}" aria-hidden="true">${esc(n[0])}</i>`};
const rr=r=>r==-999?'No (se evoluciona)':r>0?(r/10).toLocaleString('es')+'%':'0% (hasta '+((r+340)/10).toLocaleString('es')+'% con bonus)';
const LI=Object.fromEntries(L.map(l=>[l.ra,l]));
const TOT=L.reduce((s,l)=>s+l.p,0);
const MZ=MAZ.map(m=>({k:m[0],n:m[1],f:m[2],u:m[3],c:m[4],b:m[5],o:m[6],l:L.filter(l=>l.z==m[0]&&l.g!='a')}));
const ZN=ZONAS.map(z=>({n:z[0],c:z[1],s:z[2].split(', '),l:L.find(l=>l.g=='a'&&l.z==z[0])}));
const sid=n=>'p-'+n.replace(/[^A-Za-z0-9]/g,c=>'_'+c.charCodeAt(0));
// ---------- piezas
const RAB='https://media.retroachievements.org/Badge/';
const COL={h:'#f5c32c',p:'#ff9d5c',x:'#7dd3c8',e:'#c9c6e6',r:'#9fdc7c',n:'#8fcdee',c:'#ff7f6b',a:'#b3c0f2'};
const sig=t=>{const w=t.replace(/[^A-Za-z0-9 ]/g,'').split(' ').filter(x=>x&&!/^(the|of|a|an|to|it|be|is|and|for|in|on|i|we)$/i.test(x));return (w[0]?.[0]||'?')+(w[1]?.[0]||'')};
const ins=(l,big)=>l.b?`<img class="ins" src="${RAB}${l.b}${on(l.id)?'':'_lock'}.png" data-b="${l.b}" data-i="${l.id}" alt="" width="64" height="64" loading="lazy">`
 :`<span class="ins gen${on(l.id)?' on':''}" data-i="${l.id}" style="--gc:${COL[l.g]}" aria-hidden="true"><b>${esc(sig(l.t))}</b><i>${l.p}</i></span>`;
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.i)return;const l=L.find(x=>x.id==i.dataset.i);l.b=null;i.outerHTML=ins(l)},true);
const row=(id,html)=>`<button class="row" role="checkbox" aria-checked="${on(id)}" data-id="${id}"><span class="bx"></span><span class="tx">${html}</span></button>`;
const chip=(t,c='')=>t?` <span class="chip ${c}">${esc(t)}</span>`:'';
const TAG={m:['Se puede fallar','m'],d:['Dinero',''],s:['Guardado','']};
const TIPO={p:'Progreso',w:'Final',m:'Se puede fallar'};
const go=l=>`<button class="go" data-go="${l.id}">${esc(l.t)} <b class="pt">${l.p}</b></button>`;
// ---------- marcar
function setTick(id,v){T[id]=v?Date.now():-Date.now();save();paint();window.JUEGO?.marca(id,v)}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-id]');if(b){setTick(b.dataset.id,!on(b.dataset.id));return}
 const g=e.target.closest('[data-go]');if(g){e.preventDefault();irLogro(g.dataset.go);return}
 const m=e.target.closest('[data-maz]');if(m){e.preventDefault();ir('mazmorras','#m-'+m.dataset.maz);return}
 const z=e.target.closest('[data-zon]');if(z){e.preventDefault();ir('amigos','#z-'+z.dataset.zon);return}
});
let SK=false;
function ir(sec,sel){if(location.hash.slice(1)!=sec){SK=true;location.hash=sec}show();const el=sel&&$(sel);if(el)setTimeout(()=>{el.scrollIntoView({block:'start'});el.classList.remove('fl');void el.offsetWidth;el.classList.add('fl')},30)}
function irLogro(id){if(F.f!='t'||F.q){F.f='t';F.q='';const s=$('#lq');if(s){s.value='';$$('[data-lf]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lf=='t'))}filtLog()}ir('logros','#l-'+id)}
// ---------- pintar estado
const cnt=ids=>ids.reduce((n,id)=>n+(on(id)?1:0),0);
function paint(){
 for(const b of $$('[data-id]'))b.setAttribute('aria-checked',on(b.dataset.id));
 for(const i of $$('img.ins[data-i]')){const w=RAB+i.dataset.b+(on(i.dataset.i)?'':'_lock')+'.png';if(i.src!=w)i.src=w;i.classList.toggle('on',on(i.dataset.i))}
 for(const i of $$('.gen[data-i]'))i.classList.toggle('on',on(i.dataset.i));
 for(const c of $$('[data-c]')){const ids=c.dataset.c.split(' ');const n=cnt(ids);c.textContent=`${n}/${ids.length}`;const bar=c.closest('.ph,.co,.za')?.querySelector('.bar i');if(bar)bar.style.width=(100*n/ids.length)+'%';c.closest('.ph,.co,.za')?.classList.toggle('ok',n==ids.length)}
 for(const v of $$('.vit button'))v.classList.toggle('on',on(v.dataset.v));
 filtLog(true);filtMaz(true);filtZon(true);
 window.JUEGO?.pinta();
}
// ---------- navegación
const SEC=[['ruta','Partida','flag'],['mazmorras','Mazmorras','stairs'],['logros','Logros','cup'],['amigos','Amigos','heart'],['jefes','Jefes','sword'],['trucos','Trucos','book']];
const ICO={ // 8x8 en píxeles: cada fila, '.' vacío, letra = color
 flag:['.a......','.abbbb..','.abbbbb.','.abbbb..','.a......','.a......','.a......','aaa.....'],
 stairs:['......aa','......ab','....aaab','....abbb','..aaabbb','..abbbbb','aaabbbbb','abbbbbbb'],
 cup:['aaaaaaaa','abbbbbba','.abbbba.','.abbbba.','..abba..','...aa...','..aaaa..','.aaaaaa.'],
 heart:['.aa..aa.','abbaabba','abbbbbba','abbbbbba','.abbbba.','..abba..','...aa...','........'],
 sword:['......aa','.....aba','....aba.','.a.aba..','..aba...','..aa....','.a..a...','a.......'],
 book:['aaaaaaa.','abbbbbba','abccccba','abbbbbba','abccccba','abbbbbba','aaaaaaaa','.aaaaaa.']};
const PAL={a:'#fff',b:'#f5c32c',c:'#2b2a5c'};
const svg=k=>`<svg class="ic" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">${ICO[k].map((r,y)=>[...r].map((c,x)=>c=='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL[c]}"/>`).join('')).join('')}</svg>`;
$('.rail').innerHTML=SEC.map(([k,n,i])=>`<a href="#${k}" data-s="${k}">${svg(i)}<span>${n}</span></a>`).join('');
function show(){const h=location.hash.slice(1)||'ruta',k=SEC.some(s=>s[0]==h)?h:'ruta';for(const [s] of SEC)$('#s-'+s).hidden=s!=k;for(const a of $$('.rail a'))a.toggleAttribute('aria-current',a.dataset.s==k);if(!$('#s-'+k).dataset.ok){R[k]();$('#s-'+k).dataset.ok=1;if(k=='logros')window.GUIA?.trasLogros?.();paint()}}
addEventListener('hashchange',()=>{show();if(!SK)scrollTo(0,0);SK=false});
// ---------- secciones
const R={};
R.ruta=()=>{
 let h=`<p class="mut">${window.IMG?'Estás usando la guía descargada.':'<a href="Pokemon_Mystery_Dungeon_Red_100.html" download>Descarga la guía</a> para usarla sin internet.'}</p>
 <div class="card avis"><h2>Lo que te obliga a repetir</h2><ul>
 <li><b>Despedir a un Pokémon</b> de una zona amiga: los 57 logros de zonas piden a todos a la vez.</li>
 <li><b>Dinero encima</b> al entrar en Wish Cave, Joyous Tower o Purity Forest, o al caer: se pierde. Solo cuenta el del banco.</li>
 <li><b>Forever Satisfied...</b> se pierde en cuanto la barriga baja de 92, y <b>No Menu</b> en cuanto pulsas B.</li>
 <li><b>Trekking...</b> pide un compañero que empiece a nivel 5 o menos: guárdate un recluta sin subir.</li>
 <li><b>Los logros de nivel</b> son del líder y del compañero originales. Elige con cabeza al principio.</li></ul></div>`;
 RUTA.forEach((f,i)=>{
  const ids=[];
  const rows=f.s.map((s,j)=>{const l=s[2]?LI[s[2]]:null,id=l?l.id:`r${i}_${j}`;ids.push(id);
   const txt=s[0]||(l?l.d:'');const tg=TAG[s[1]];
   return `<div class="st">${row(id,esc(txt)+(tg?chip(tg[0],tg[1]):'')+(l?`<small>${esc(l.t)} · ${l.p} pts</small>`:''))}${l?`<div class="xt">${ins(l)}</div>`:''}</div>`}).join('');
  h+=`<details class="card ph" ${i==0?'open':''}><summary><span class="nf">${i+1}</span><h2>${esc(f.t)}</h2><span class="cnt" data-c="${ids.join(' ')}"></span><div class="bar"><i></i></div></summary><div>${rows}</div></details>`});
 $('#s-ruta').innerHTML=h};
const F={f:'t',q:'',mf:'t',mq:'',zf:'t',zq:''};
R.logros=()=>{
 let h=`<div class="sh"><h2>Los ${L.length} logros</h2><p>Toca una insignia para ir a su logro. Marca la casilla cuando te salte.</p></div>
 <div class="vit">${L.map(l=>`<button data-go="${l.id}" data-v="${l.id}" title="${esc(l.t)}">${ins(l)}</button>`).join('')}</div>
 <div class="tools"><input type="search" id="lq" placeholder="Buscar logro, mazmorra o Pokémon" aria-label="Buscar logro"><div class="seg" role="group" aria-label="Filtro">${[['t','Todos'],['f','Faltan'],['h','Hechos']].map(([k,n])=>`<button class="tg" data-lf="${k}" aria-pressed="${k=='t'}">${n}</button>`).join('')}</div></div>`;
 for(const g in GRUPOS){const ls=L.filter(l=>l.g==g);
  h+=`<section class="lgr" data-g="${g}"><h3>${esc(GRUPOS[g][0])} <span class="cnt" data-c="${ls.map(l=>l.id).join(' ')}"></span></h3><p class="mut">${esc(GRUPOS[g][1])}</p><div class="lg">${ls.map(l=>{
   const mz=l.g!='a'&&l.z?MZ.find(m=>m.k==l.z):null,zn=l.g=='a'?ZN.find(z=>z.n==l.z):null;
   return `<article class="lo" id="l-${l.id}" data-r="${l.u?l.u<3?0:l.u<10?1:l.u<25?2:3:3}" data-q="${esc(norm(l.t+' '+l.d+' '+l.h+' '+(l.z||'')+(zn?' '+zn.s.join(' '):'')))}"><button class="a" role="checkbox" aria-checked="${on(l.id)}" data-id="${l.id}">${ins(l)}<span><h4>${esc(l.t)}</h4><p class="d">${esc(l.d)}</p></span><span class="bx"></span></button>
   <div class="sub">${l.h?`<p class="h">${esc(l.h)}</p>`:''}${l.cm?`<p class="cm">${esc(l.cm)}</p>`:''}<div class="mt"><b>${l.p} puntos</b>${l.pc?` <span class="rar" title="Jugadores de RetroAchievements que lo tienen">${l.u<3?'Muy raro':l.u<10?'Raro':l.u<25?'Poco común':'Común'}: lo tiene el ${String(l.pc).replace('.',',')} %</span>`:''}${TIPO[l.k]?chip(TIPO[l.k],l.k=='m'?'m':''):''}${mz?`<a href="#mazmorras" data-maz="${mz.k}">${esc(mz.n)}</a>`:''}${zn?`<a href="#amigos" data-zon="${zid(zn.n)}">${zn.s.length} Pokémon</a>`:''}<a href="https://retroachievements.org/achievement/${l.ra}" target="_blank" rel="noopener">RetroAchievements</a></div></div></article>`}).join('')}</div></section>`}
 $('#s-logros').innerHTML=h;
 $('#lq').addEventListener('input',e=>{F.q=norm(e.target.value);filtLog()});
 $$('[data-lf]').forEach(b=>b.addEventListener('click',()=>{F.f=b.dataset.lf;$$('[data-lf]').forEach(x=>x.setAttribute('aria-pressed',x==b));filtLog()}))};
function filtLog(soft){if(!$('#s-logros').dataset.ok&&!$('#lq'))return;if(soft&&F.f=='t'&&!F.q)return;
 for(const a of $$('.lo')){const id=a.id.slice(2);a.hidden=(F.f=='f'&&on(id))||(F.f=='h'&&!on(id))||(F.q&&!a.dataset.q.includes(F.q))}
 for(const s of $$('.lgr'))s.hidden=!$$('.lo',s).some(a=>!a.hidden)}
const zid=n=>n.replace(/[^A-Za-z0-9]/g,'');
R.mazmorras=()=>{
 let h=`<div class="sh"><h2>Las ${MZ.length} mazmorras</h2><p>Cómo se abre cada una, sus condiciones y qué hay al final. Marca las que ya has despejado.</p></div>
 <div class="tools"><input type="search" id="mq" placeholder="Buscar mazmorra, jefe o condición" aria-label="Buscar mazmorra"><div class="seg" role="group" aria-label="Filtro">${[['t','Todas'],['f','Faltan'],['h','Hechas']].map(([k,n])=>`<button class="tg" data-mf="${k}" aria-pressed="${k=='t'}">${n}</button>`).join('')}</div></div><div class="cb">`;
 MZ.forEach((m,i)=>{const ids=['d-'+m.k];
  h+=`<article class="co mz2" id="m-${m.k}" data-q="${esc(norm([m.n,m.u,m.c,m.b,m.o,...((X.MX[m.k]||{}).p||[]).map(p=>p[0])].join(' ')))}"><header><span class="nf">${i+1}</span><div><h3>${esc(m.n)}</h3><p class="mut">${esc((X.MX[m.k]||{}).f||m.f)} pisos</p></div><span class="cnt" data-c="${ids.join(' ')}" hidden></span></header><div class="cu">
  <dl class="dt"><dt>Se abre</dt><dd>${esc(m.u)}</dd>${m.c?`<dt>Condiciones</dt><dd>${esc(m.c)}</dd>`:''}${m.b!='—'?`<dt>Al final</dt><dd>${esc(m.b)}</dd>`:''}${m.o?`<dt>Ojo</dt><dd>${esc(m.o)}</dd>`:''}</dl>
  ${(x=>x?`<ul class="rg">${x.r.map(r=>`<li>${esc(r)}</li>`).join('')}</ul><details class="pkt"><summary>Pokémon que salen (${x.p.length})</summary><table><thead><tr><th>Pokémon</th><th>Pisos</th><th>Nv.</th><th>Reclutar</th></tr></thead><tbody>${x.p.map(p=>`<tr><td>${spr(p[0].split(' (')[0])}${esc(p[0])}</td><td>${p[1]==p[2]?p[1]:p[1]+'-'+p[2]}</td><td>${p[3]==p[4]?p[3]:p[3]+'-'+p[4]}</td><td>${rr(p[6])}</td></tr>`).join('')}</tbody></table></details>`:'')(X.MX[m.k])}${row('d-'+m.k,'Despejada')}${m.l.map(l=>`<div class="lr2">${ins(l)}${go(l)}</div>`).join('')}</div></article>`});
 $('#s-mazmorras').innerHTML=h+'</div>';
 $('#mq').addEventListener('input',e=>{F.mq=norm(e.target.value);filtMaz()});
 $$('[data-mf]').forEach(b=>b.addEventListener('click',()=>{F.mf=b.dataset.mf;$$('[data-mf]').forEach(x=>x.setAttribute('aria-pressed',x==b));filtMaz()}))};
function filtMaz(soft){if(!$('#mq'))return;if(soft&&F.mf=='t'&&!F.mq)return;for(const a of $$('.mz2')){const d=on('d-'+a.id.slice(2));a.hidden=(F.mf=='f'&&d)||(F.mf=='h'&&!d)||(F.mq&&!a.dataset.q.includes(F.mq))}}
R.amigos=()=>{
 const all=ZN.flatMap(z=>z.s.map(sid));
 let h=`<div class="sh"><h2>Las ${ZN.length} zonas amigas</h2><p>Marca a cada Pokémon cuando lo tengas. El logro pide a todos los de la zona a la vez: no despidas a nadie.</p></div>
 <div class="card"><b>Pokémon reclutados:</b> <span class="cnt" data-c="${all.join(' ')}"></span>. <span class="mut">Cuenta para A True Leader (150) solo si los reclutaste; los evolucionados casi siempre se consiguen evolucionando.</span></div>
 <div class="tools"><input type="search" id="zq" placeholder="Buscar zona o Pokémon" aria-label="Buscar zona o Pokémon"><div class="seg" role="group" aria-label="Filtro">${[['t','Todas'],['f','Faltan'],['h','Hechas']].map(([k,n])=>`<button class="tg" data-zf="${k}" aria-pressed="${k=='t'}">${n}</button>`).join('')}</div></div><div class="cb">`;
 for(const z of ZN){const ids=z.s.map(sid);const dn=z.s.filter(s=>DONDE[s]);
  h+=`<article class="co za" id="z-${zid(z.n)}" data-q="${esc(norm(z.n+' '+z.s.join(' ')))}"><header><div><h3>${esc(z.n)}</h3><p class="mut">${esc(z.c)}</p></div><span class="cnt" data-c="${ids.join(' ')}"></span><div class="bar"><i></i></div></header><div class="cu">
  <div class="spl">${z.s.map(s=>`<button class="sp" role="checkbox" aria-checked="${on(sid(s))}" data-id="${sid(s)}"${DONDE[s]?` title="${esc(DONDE[s])}"`:''}>${spr(s,'s')}${esc(s)}</button>`).join('')}</div>
  <details class="pkt"><summary>Dónde reclutar a cada uno</summary><table><thead><tr><th>Pokémon</th><th>Reclutar</th><th>Dónde (pisos)</th></tr></thead><tbody>${z.s.map(s=>{const x=X.SX[s]||[-1,0,[]];return `<tr><td>${spr(s)}${esc(s)}</td><td>${x[1]!==undefined?rr(x[1]):''}</td><td>${x[2].length?x[2].map(w=>{const m=MZ.find(q=>q.k==w[0]);return esc((m?m.n:w[0])+' '+(w[1]==w[2]?w[1]:w[1]+'-'+w[2]))}).join(', '):DONDE[s]?esc(DONDE[s]):'Por evolución o evento'}</td></tr>`}).join('')}</tbody></table></details>
  ${dn.length?`<ul class="dn">${dn.map(s=>`<li><b>${esc(s)}:</b> ${esc(DONDE[s])}</li>`).join('')}</ul>`:''}
  ${z.l?`<div class="lr2">${ins(z.l)}${go(z.l)}</div>`:''}</div></article>`}
 $('#s-amigos').innerHTML=h+'</div>';
 $('#zq').addEventListener('input',e=>{F.zq=norm(e.target.value);filtZon()});
 $$('[data-zf]').forEach(b=>b.addEventListener('click',()=>{F.zf=b.dataset.zf;$$('[data-zf]').forEach(x=>x.setAttribute('aria-pressed',x==b));filtZon()}))};
function filtZon(soft){if(!$('#zq'))return;if(soft&&F.zf=='t'&&!F.zq)return;for(const a of $$(".za")){const ids=$$('.sp',a).map(b=>b.dataset.id),d=ids.every(on);a.hidden=(F.zf=='f'&&d)||(F.zf=='h'&&!d)||(F.zq&&!a.dataset.q.includes(F.zq))}}
R.jefes=()=>{
 $('#s-jefes').innerHTML=`<div class="sh"><h2>Jefes y legendarios</h2><p>Tipos y qué llevar. En Red Rescue Team los tipos funcionan como en la serie principal.</p></div><div class="cb">${JEFES.map(j=>{const l=LI[j[4]];
  return `<article class="co"><header><div><h3>${esc(j[0])}</h3><p class="mut">${esc(j[1])}</p></div></header><div class="cu"><p>${j[2].split(/, |\//).map(t=>`<span class="chip">${esc(t)}</span>`).join(' ')}</p><p>${esc(j[3])}</p>${l?`<div class="lr2">${ins(l)}${go(l)}</div>`:''}</div></article>`}).join('')}</div>`};
R.trucos=()=>{
 $('#s-trucos').innerHTML=TRUCOS.map((t,i)=>`<details class="card"${i<2?' open':''}><summary>${esc(t[0])}</summary><div>${t[1]}</div></details>`).join('')+
 `<details class="card" open><summary>Tu progreso</summary><div>
 <p>Se guarda en este navegador. Para pasarlo a otro dispositivo, guárdalo en un archivo y cárgalo allí.</p>
 <p><button class="btn s" id="bxp">Guardar progreso en un archivo</button> <button class="btn s" id="bim">Cargar archivo</button> <input type="file" id="fim" accept=".json,application/json" hidden></p>
 <p><button class="btn s" id="btm">Cambiar tema claro u oscuro</button></p>
 <p><button class="btn s" id="brs">Borrar todo el progreso</button></p></div></details>
 <details class="card"><summary>Fuentes</summary><div><p>Logros y puntos: <a href="https://retroachievements.org/game/2816" target="_blank" rel="noopener">RetroAchievements</a>. Pisos, reglas, Pokémon de cada piso, probabilidad de reclutar, zonas amigas, sprites y mecánicas: sacados del código del juego (desensamblado <a href="https://github.com/pret/pmd-red" target="_blank" rel="noopener">pret/pmd-red</a>). Insignias y porcentaje de jugadores: RetroAchievements. Consejos marcados como «Jugadores»: comentarios de cada logro en RetroAchievements, resumidos.</p><p>Sin comprobar en el código: el orden de la ruta y algunos textos de cómo se abre cada mazmorra.</p><p class="pq">Guía de fans, gratuita y sin relación con Nintendo, Chunsoft ni RetroAchievements. Las insignias se cargan desde RetroAchievements.</p></div></details>`;
 $('#bxp').onclick=exp;$('#bim').onclick=()=>$('#fim').click();$('#fim').onchange=imp;
 $('#btm').onclick=()=>{const d=matchMedia('(prefers-color-scheme: dark)').matches;const cur=P.tema||(d?'dark':'light');P.tema=cur=='dark'?'light':'dark';document.documentElement.dataset.theme=P.tema;save()};
 $('#brs').onclick=()=>{if(confirm('¿Borrar todo lo marcado? No se puede deshacer.')){T={};save();paint()}}};
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({T,P})],{type:'application/json'}));a.download='PMD_Red_progreso.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function imp(e){const f=(e.target.files||[])[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);for(const k in j.T||{})if(Math.abs(j.T[k])>Math.abs(T[k]||0))T[k]=j.T[k];save();paint();alert('Progreso cargado.')}catch(x){alert('Ese archivo no es un progreso de esta guía.')}});e.target.value=''}
if(!OK){$('#ns').hidden=false;$('#nsg').onclick=exp;$('#nsc').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=imp;i.click()}}
const CARAS=[['Pikachu'],['Skarmory'],['Zapdos'],['Ninetales'],['Rayquaza'],['Kyogre'],['Jirachi'],['Wigglytuff'],['Pelipper'],['Alakazam'],['Snorlax']];
if(!$('#s-ruta').dataset.ok){R.ruta();$('#s-ruta').dataset.ok=1}
show();
const SPR=(n,s)=>{const i=(X.SX[n]||[])[0]??X.MS[n],q=48*s;return `<i class="spr" style="width:${q}px;height:${q}px;margin:0;background-size:${960*s}px auto;background-position:${-(i%20)*q}px ${-Math.floor(i/20)*q}px" aria-hidden="true"></i>`};
window.GUIA={juego:'pmd',T:()=>T,P,on,save,setTick,L,esc,ins,filtra:()=>filtLog(),titulo:'Equipo de rescate',medallas:[],
 comps:['Bulbasaur','Charmander','Squirtle','Pikachu','Chikorita','Cyndaquil','Totodile','Treecko','Torchic','Mudkip'],nombreC:n=>n,evo:n=>X.EV[n]||null,spr:SPR,celda:n=>(X.SX[n]||[])[0]??X.MS[n],
 etapas:RUTA.map((f,i)=>({t:f.t,cara:(CARAS[i]||['Pikachu']).map(n=>SPR(n,1)).join(''),p:f.s.map((s,j)=>{const l=s[2]?LI[s[2]]:null;return {id:l?l.id:`r${i}_${j}`,t:s[0]||(l?l.d:''),m:s[1]=='m',x:l?`<button class="lb" data-go="${l.id}" aria-label="Ver el logro ${esc(l.t)}" title="${esc(l.t)}">${ins(l)}</button>${l.z&&l.g!='a'?`<button class="go" data-maz="${l.z}">Mazmorra</button>`:''}`:''}})})),
 filas:[['Mazmorras',MZ.map(m=>'d-'+m.k)],['Reclutados',[...new Set(ZN.flatMap(z=>z.s.map(sid)))]]],
 marcas:[...new Set([...RUTA.flatMap((f,i)=>f.s.map((s,j)=>s[2]?null:`r${i}_${j}`)).filter(Boolean),...MZ.map(m=>'d-'+m.k),...ZN.flatMap(z=>z.s.map(sid))])],
 cuenta:l=>{const z=l.g=='a'&&ZN.find(z=>z.n==l.z);return z&&z.s.length>1?[cnt(z.s.map(sid)),z.s.length]:null},ver:l=>irLogro(l.id),
 nombre:id=>{const m=/^d-(.*)/.exec(id),r=/^r(\d+)_(\d+)$/.exec(id);if(m)return MZ.find(q=>q.k==m[1])?.n+' despejada';if(r)return RUTA[r[1]]?.s[r[2]]?.[0];for(const z of ZN)for(const s of z.s)if(sid(s)==id)return s;return null},
 rangos:[['Bronce',50,'#d9955b'],['Plata',500,'#c9d3df'],['Oro',1500,'#f6cf3e'],['Platino',3000,'#bfe3ea'],['Diamante',7500,'#8fd0ff'],['Lucario',15000,'#6f9dff']],
 rango:f=>{const R=window.GUIA.rangos,q=f*15000;let i=-1;R.forEach((r,k)=>{if(q>=r[1]-1e-6)i=k});return {i,n:i<0?'normal':R[i][0],c:[['#f4f9ff','#e2eefb','#9cc4ec','#3f74b5','#2a5288'],['#fff6ee','#f8e6d6','#e2a878','#a8683a','#7a4a26'],['#f7f9fc','#e8edf3','#c9d3df','#8c99aa','#657184'],['#fffbe8','#fbf0bd','#f3d04a','#b98a12','#8a650a'],['#f3fcfd','#dcf3f6','#a9dbe4','#4f97a6','#34707d'],['#eef9ff','#d3edff','#8fd0ff','#3c86c0','#28618f'],['#eef3ff','#d6e2ff','#7ea6ff','#3b5fc0','#2a458f']][i+1]}},
 reglas:'Los rangos son los del juego y piden la misma proporción: allí hacen falta 15.000 puntos para Lucario y aquí, todos los de RetroAchievements.'};
paint();
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io')&&!window.IMG)navigator.serviceWorker.register('sw.js').catch(()=>{});
}

