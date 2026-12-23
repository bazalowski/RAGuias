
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
function setTick(id,v){T[id]=v?Date.now():-Date.now();save();paint();window.PANEL?.marca(id,v)}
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
 window.PANEL?.pinta();
}
// ---------- navegación
const SEC=[['ruta','Ruta','flag'],['mazmorras','Mazmorras','stairs'],['logros','Logros','cup'],['amigos','Amigos','heart'],['jefes','Jefes','sword'],['trucos','Trucos','book']];
$('.rail').innerHTML=SEC.map(([k,n])=>`<a href="#${k}" data-s="${k}">${n}</a>`).join('');
function show(){const h=location.hash.slice(1).split('/')[0]||'ruta',k=SEC.some(s=>s[0]==h)?h:'ruta';for(const [s] of SEC)$('#s-'+s).hidden=s!=k;for(const a of $$('.rail a'))a.toggleAttribute('aria-current',a.dataset.s==k);if(k!='ruta'&&!$('#s-'+k).dataset.ok){R[k]();$('#s-'+k).dataset.ok=1;if(k=='logros')window.GUIA?.trasLogros?.();paint()}}
addEventListener('hashchange',()=>{show();if(!SK&&!/^#ruta/.test(location.hash))scrollTo(0,0);SK=false});
// ---------- secciones
const R={};
const LE_={};const F={f:'t',q:'',mf:'t',mq:'',zf:'t',zq:''};
R.logros=()=>{
 let h=`<div class="sh"><h2>Los ${L.length} logros</h2><p>Qué pide cada uno y cómo se hace. El porcentaje es el de jugadores que lo tienen.</p></div>
 <div class="tools"><input type="search" id="lq" placeholder="Buscar logro, mazmorra o Pokémon" aria-label="Buscar logro"><div class="seg" role="group" aria-label="Filtro">${[['t','Todos'],['f','Faltan'],['h','Hechos']].map(([k,n])=>`<button class="tg" data-lf="${k}" aria-pressed="${k=='t'}">${n}</button>`).join('')}</div></div>`;
 for(const g in GRUPOS){const ls=L.filter(l=>l.g==g);
  h+=`<section class="lgr" data-g="${g}"><h3>${esc(GRUPOS[g][0])} <span class="cnt" data-c="${ls.map(l=>l.id).join(' ')}"></span></h3><p class="mut">${esc(GRUPOS[g][1])}</p><div class="lg">${ls.map(l=>{
   const mz=l.g!='a'&&l.z?MZ.find(m=>m.k==l.z):null,zn=l.g=='a'?ZN.find(z=>z.n==l.z):null;
   return TX.logro({...l,lid:l.id},ins,{como:l.h?`<p class="h">${esc(l.h)}</p>`:'',jug:l.cm?esc(l.cm.replace(/^Jugadores: /,'')).replace(/^./,c=>c.toUpperCase()):'',mas:(mz?`<a href="#mazmorras" data-maz="${mz.k}">${esc(mz.n)}</a>`:'')+(zn?`<a href="#amigos" data-zon="${zid(zn.n)}">Sus ${zn.s.length} Pokémon</a>`:'')})}).join('')}</div></section>`}
 $('#s-logros').innerHTML=h;
 $('#lq').addEventListener('input',e=>{F.q=norm(e.target.value);filtLog()});
 $$('[data-lf]').forEach(b=>b.addEventListener('click',()=>{F.f=b.dataset.lf;$$('[data-lf]').forEach(x=>x.setAttribute('aria-pressed',x==b));filtLog()}))};
function filtLog(soft){if(!$('#s-logros').dataset.ok&&!$('#lq'))return;if(soft&&F.f=='t'&&!F.q)return;
 for(const a of $$('.lo')){const id=a.id.slice(2);a.hidden=(F.f=='f'&&on(id))||(F.f=='h'&&!on(id))||(F.q&&!norm(a.textContent).includes(F.q))}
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
 $('#s-trucos').innerHTML=TRUCOS.map(t=>`<section class="lgr"><h2>${esc(t[0])}</h2>${t[1]}</section>`).join('')+
 `<section class="lgr"><h2>Tu progreso</h2><div>
 <p>Se guarda en este navegador. Para pasarlo a otro dispositivo, guárdalo en un archivo y cárgalo allí.</p>
 <p><button class="btn s" id="bxp">Guardar progreso en un archivo</button> <button class="btn s" id="bim">Cargar archivo</button> <input type="file" id="fim" accept=".json,application/json" hidden></p>
 <p><button class="btn s" id="btm">Cambiar tema claro u oscuro</button></p>
 <p><button class="btn s" id="brs">Borrar todo el progreso</button></p></div></section>
 <section class="lgr"><h2>De dónde sale todo</h2><div><p>Logros y puntos: <a href="https://retroachievements.org/game/2816" target="_blank" rel="noopener">RetroAchievements</a>. Pisos, reglas, Pokémon de cada piso, probabilidad de reclutar, zonas amigas, sprites y mecánicas: sacados del código del juego (desensamblado <a href="https://github.com/pret/pmd-red" target="_blank" rel="noopener">pret/pmd-red</a>). Insignias y porcentaje de jugadores: RetroAchievements. Consejos marcados como «Jugadores»: comentarios de cada logro en RetroAchievements, resumidos.</p><p>Sin comprobar en el código: el orden de la ruta y algunos textos de cómo se abre cada mazmorra.</p><p class="pq">Guía de fans, gratuita y sin relación con Nintendo, Chunsoft ni RetroAchievements. Las insignias se cargan desde RetroAchievements.</p></div></section>`;
 $('#bxp').onclick=exp;$('#bim').onclick=()=>$('#fim').click();$('#fim').onchange=imp;
 $('#btm').onclick=()=>{const d=matchMedia('(prefers-color-scheme: dark)').matches;const cur=P.tema||(d?'dark':'light');P.tema=cur=='dark'?'light':'dark';document.documentElement.dataset.theme=P.tema;save()};
 $('#brs').onclick=()=>{if(confirm('¿Borrar todo lo marcado? No se puede deshacer.')){T={};save();paint()}}};
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({T,P})],{type:'application/json'}));a.download='PMD_Red_progreso.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function imp(e){const f=(e.target.files||[])[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);for(const k in j.T||{})if(Math.abs(j.T[k])>Math.abs(T[k]||0))T[k]=j.T[k];save();paint();alert('Progreso cargado.')}catch(x){alert('Ese archivo no es un progreso de esta guía.')}});e.target.value=''}
if(!OK){$('#ns').hidden=false;$('#nsg').onclick=exp;$('#nsc').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=imp;i.click()}}
show();
window.GUIA={juego:'pmd',on,save,setTick,P,L,esc,ins,filtra:()=>filtLog()};
// ---------- la ruta: al lado del texto, la ficha de la mazmorra de la que se habla
const NP={};for(const n of new Set([...Object.keys(X.SX),...ZN.flatMap(z=>z.s)]))NP[TX.llano(n)]=n;const zonaDe=n=>ZN.find(z=>z.s.includes(n));
const NMZ=Object.fromEntries(MZ.map(m=>[TX.llano(m.n),m.k])),NZN=Object.fromEntries(ZN.map(z=>[TX.llano(z.n),zid(z.n)]));
const fichaM=k=>{const m=MZ.find(m=>m.k==k),x=X.MX[k]||{p:[],r:[]};if(!m)return '';return `<section class="fm"><h2>${esc(m.n)}</h2><dl><dt>Pisos</dt><dd>${esc(x.f||m.f)}</dd><dt>Se abre</dt><dd>${esc(m.u)}</dd>${m.c?`<dt>Condiciones</dt><dd>${esc(m.c)}</dd>`:''}${m.b!='—'?`<dt>Al final</dt><dd>${esc(m.b)}</dd>`:''}${x.r.length?`<dt>Reglas</dt><dd>${x.r.map(esc).join('. ')}.</dd>`:''}</dl>${x.p.length?`<h5>Pokémon que salen, en qué pisos y con qué probabilidad se unen</h5><ul>${x.p.map(p=>{const n=p[0].split(' (')[0],z=zonaDe(n);return `<li><button ${z?`data-zon="${zid(z.n)}"`:'disabled'}>${spr(n)}<b>${esc(p[0].replace('(Peak)','(cima)'))}</b><small>${p[1]==p[2]?'Piso '+p[1]:'Pisos '+p[1]+'-'+p[2]}<br>${p[6]==-999?'No se une':p[6]>0?(p[6]/10).toLocaleString('es')+' %':'0 % sin ayuda'}</small></button></li>`}).join('')}</ul>`:''}</section>`};
const LE=LECTOR({anota:id=>{T[id]=Date.now();save()},L,ins,on,P,save,verLogro:irLogro,bloque:()=>null,datos:l=>l.d.length?`<div class="enm">${l.d.map(fichaM).join('')}</div>`:'',
 ref:(n,x)=>{const v=TX.llano(n);return NMZ[v]?`<button class="rf" data-maz="${NMZ[v]}">${esc(x)}</button>`:NZN[v]?`<button class="rf" data-zon="${NZN[v]}">${esc(x)}</button>`:NP[v]?(z=>`<button class="rf rp" ${z?`data-zon="${zid(z.n)}"`:''}>${spr(NP[v],'s')}${esc(x)}</button>`)(zonaDe(NP[v])):null},
 alCambiar:(l,e)=>{const c=$('.lec'),q=l?.d.length?l:e.l.find(l=>l.d.length);c.classList.toggle('solo',!q);if(q&&LE_.k!=q.d.join()){LE_.k=q.d.join();const a=$('.lado');a.innerHTML=q.d.map(fichaM).join('');a.scrollTop=0}},
 trasDibujar:()=>paint(),leyendo:(e,l)=>{GUIA.leo=[e,l];window.PANEL?.pinta()},pie:window.IMG?'':`<p class="dsc"><a href="#" data-descarga>Descargar la guía entera</a> para usarla sin internet.</p>`});
GUIA.lector=LE;
paint();LE.abre();
if('serviceWorker' in navigator&&location.protocol=='https:'&&!window.IMG)navigator.serviceWorker.register('sw.js').catch(()=>{});
}

