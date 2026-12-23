// Lo que une la ruta con los datos del juego en Oro, Rojo Fuego y Esmeralda: el mapa que sigue la lectura y lo que hay en cada sitio.
{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const G=window.GUIA,{on,P,save,esc,ins,L,K,M,Z,ZI,XM,PM,EI,C,CI2,MET,pk,ob,tn,fg,refP,equipo,jefe}=G,{llano}=TX;
const ancho=matchMedia('(min-width:861px)'),mapasDe=d=>[...new Set(d.flatMap(a=>{a=a.replace(/^-/,'');return ZI[a]?ZI[a].m:M[a]?[a]:(console.error('sin mapa',a),[])}))];
const NK={};for(const k of K)NK[llano(k.es)]=k;
const NM={};for(const m in M){NM[llano(M[m].n)]??=m;if(M[m].e)NM[llano(M[m].e)]??=m}for(const z of Z)NM[llano(z.es)]??=z.m[0];
const todos=Object.values(PM).flat(),porObj={},porTr={};for(const p of todos)if(p.e){if(p.l=='t'){const n=p.e.n,c=n.match(/\S+ [&y] \S+$/)?.[0]||n.split(' ').pop();for(const x of new Set([n,c]))(porTr[llano(x)]??=[]).push(p)}else for(const n of new Set([p.e.n,p.e.s].filter(Boolean)))(porObj[llano(n)]??=[]).push(p)}
const vecinos=x=>{const e=TX.etapas.find(e=>e.l.includes(x));return new Set(e?mapasDe(e.l.flatMap(l=>l.d)):[])};
const pkb=(k,x)=>`<button class="rf rp" data-k="${k.n}">${pk(k.n,.5)}${esc(x)}</button>`;
function ref(n,x,ctx){const v=llano(n);if(NK[v])return pkb(NK[v],x);
 for(const [idx,c] of [[porObj,'ro'],[porTr,'rt']]){let l=idx[v];if(!l)continue;const a=new Set(mapasDe(ctx?.d||[])),b=vecinos(ctx),q=l.filter(p=>a.has(p.m)),r=l.filter(p=>b.has(p.m));l=q.length?q:r.length?r:l;
  if(l.length>2&&!q.length&&!r.length)return null;const p=l.find(p=>!on(p.id))||l[0];return `<button class="rf ${c}" data-lo="${refP(p)}">${c=='ro'?ob(p.e.n,.7):''}${esc(x)}</button>`}
 if(NM[v])return `<button class="rf rm" data-foco="${NM[v]}">${esc(x)}</button>`;return null}
function bloque(n){const j=jefe(n);if(!j)return null;return `<div class="jefe"><header>${tn(j.fig,1.6)}<div><h3>${esc(j.n)}</h3><p>${esc(j.lu)}</p></div>${j.tope?`<p class="tope"><b>${j.tope}</b>${j.topet||'nivel máximo'}</p>`:''}</header>${j.x||''}${j.eq}</div>`}

// ---------- qué hay en cada sitio
const arr=p=>Array.isArray(p)?p:[p],ESPE=new Set(['regalo','huevo','unico','viernes','premio','cambio']),PRIM=new Set(['hierba','regalo','unico','viernes','huevo','premio','cambio','arena','cueva','roca','fondo','buceo']);
const cu=x=>{const p=arr(x.p),m=Math.max(...p);if(ESPE.has(x.t)||!m)return '';if(p.length==3&&!p[2])return m+' %, de día';if(p.length==3&&!p[0]&&!p[1])return m+' %, de noche';return m+' %'};
const nv=x=>!x.a?'':x.a==x.b?'nv. '+x.a:`nv. ${x.a}-${x.b}`;
const grupo=(t,l)=>{const v={};for(const x of l){const y=v[x.k];if(!y)v[x.k]={...x,p:[...arr(x.p)]};else{y.a=Math.min(y.a,x.a);y.b=Math.max(y.b,x.b)}}return `<div class="sv"><h5>${esc(t)}</h5><ul>${Object.values(v).sort((a,b)=>Math.max(...b.p)-Math.max(...a.p)).map(x=>`<li><button data-k="${x.k}">${pk(x.k,.75)}<b>${esc(K[x.k-1].es)}</b><small>${[nv(x),cu(x)].filter(Boolean).join('<br>')}</small></button></li>`).join('')}</ul></div>`};
function salvajes(m){const l=(XM[m]||[]).filter(x=>x.v.includes(P.ver)),t=Object.keys(MET).filter(t=>l.some(x=>x.t==t)),a=t.filter(t=>PRIM.has(t)),b=t.filter(t=>!PRIM.has(t)),f=t=>grupo(MET[t],l.filter(x=>x.t==t));
 return a.map(f).join('')+(b.length?`<details class="mas"><summary>${b.map(t=>MET[t]).join(', ')}</summary>${b.map(f).join('')}</details>`:'')}
const via=e=>[e.q&&`con ${e.q}`,e.f=='n'&&'no cuenta'].filter(Boolean).join(', ');
function cosas(m){const l=PM[m].filter(p=>p.e&&'ihg'.includes(p.l)&&!/^Tierra vacía/.test(p.e.n)),t=[['Objetos',l.filter(p=>p.l=='i')],['Ocultos',l.filter(p=>p.l=='h')],['Regalos',l.filter(p=>p.l=='g')]].filter(x=>x[1].length);
 return t.map(([n,l])=>`<div class="obs"><h5>${n}</h5><ul>${l.map(p=>`<li><button data-lo="${refP(p)}" data-v="${p.id}">${ob(p.e.n,.8)}<b>${esc(p.e.n)}</b>${via(p.e)?` <small>${esc(via(p.e))}</small>`:''}</button></li>`).join('')}</ul></div>`).join('')}
function rivales(m){const l=PM[m].filter(p=>p.l=='t');if(!l.length)return '';return `<div class="ene"><h5>Entrenadores</h5><ul>${l.map(p=>{const c=CI2[p.id],q=c?.v[0]?.[1]||[];return `<li><button data-lo="${refP(p)}" data-v="${p.id}"><b>${esc(p.e.n)}</b>${p.e.f=='m'?' <small class="rj">se pierde</small>':''}<span>${q.map(a=>`<i title="${esc(K[a[0]-1].es)}">${pk(a[0],.5)}${a[1]||''}</i>`).join('')}</span></button></li>`}).join('')}</ul></div>`}
function datos(l){const d=l.d.filter(a=>a[0]!='-');if(!d.length)return '';let nm=0;
 const h=mapasDe(d).map(m=>{const a=salvajes(m)+cosas(m)+rivales(m);if(!a)return '';nm++;return `<section><h4><button data-foco="${m}">${esc(M[m].n)}</button></h4>${a}</section>`}).join('');
 const z=new Set(d.filter(a=>ZI[a])),ex=EIex(z);if(!h&&!ex)return '';
 return `<details class="hay"${P.hay===0?'':' open'}><summary>Lo que hay ${nm>1?'en estos sitios':'aquí'}</summary>${h}${ex}</details>`}
// regalos sin un punto en el mapa
const EIex=z=>{const l=Object.values(EI).filter(e=>z.has(e.z)&&(!e.m||!PM[e.m]?.some(p=>p.id==e.id))&&e.t!='t');return l.length?`<section><h4>Te los dan</h4><ul class="dan">${l.map(e=>`<li data-v="${e.id}">${ob(e.n,.8)}<span><b>${esc(e.n)}</b> ${esc(e.o||'')}${e.q?` <small>Con ${esc(e.q)}.</small>`:''}</span></li>`).join('')}</ul></section>`:''};
D.addEventListener('toggle',e=>{if(e.target.matches?.('.hay')&&!e.target.dataset.x){P.hay=e.target.open?1:0;save()}},true);

// ---------- el mapa al lado del texto
const sec=$('#s-ruta'),wv=$('#wv'),casa=wv.parentElement;let ult='';
const LE=LECTOR({anota:G.anota,ref,bloque,datos,L,ins,on,P,save,verLogro:id=>G.irLogro(L.find(l=>l.id==id).n),
 logrosDeBloque:n=>jefe(n)?.lo||[],
 figura:l=>{const m=mapasDe(l.d)[0];return m?`<button class="fig" data-foco="${m}" aria-label="Ver ${esc(M[m].n)} en el mapa"><img src="${window.IMG?.[`img/mapas/${m}.webp`]||`img/mapas/${m}.webp`}" alt="" loading="lazy"></button>`:''},
 alCambiar:(l,e)=>{if(!G.lado())return;const q=l?.d.length?l:TX.etapas.slice(TX.etapas.indexOf(e)).flatMap(e=>e.l).find(l=>l.d.length),m=q&&mapasDe(q.d)[0];if(m&&m!=ult){ult=m;G.foco(m)}},
 trasDibujar:()=>{G.paint()},leyendo:(e,l)=>{G.leo=[e,l];window.PANEL?.pinta()},
 pie:window.IMG?'':`<p class="dsc"><a href="#" data-descarga>Descargar la guía entera</a> para usarla sin internet.</p>`});
LE.lado.insertAdjacentHTML('beforeend','<a class="mm" href="#zonas">Mapa completo</a>');
window.LADO=h=>{const a=h=='ruta'&&ancho.matches;if(a!=(wv.parentElement!=casa)){a?LE.lado.prepend(wv):casa.prepend(wv);G.ladoCambia(a);ult=''}};
D.addEventListener('click',e=>{const b=e.target.closest('[data-foco]');if(!b)return;const m=b.dataset.foco;if(G.lado()){ult=m;G.foco(m)}else G.enMapa(m)});
ancho.addEventListener('change',()=>{if(!sec.hidden){LADO('ruta');LE.abre()}});
G.lector=LE;
const pr=G.paint;LADO(location.hash.slice(1).split('/')[0]||(sec.hidden?'':'ruta'));LE.abre();
}
