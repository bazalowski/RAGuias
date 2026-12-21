{
const G=window.G,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
const U=p=>window.IMG?.[p]||p;
for(const [v,f] of [['--fig','figuras'],['--pok','pokemon'],['--tra','entrenadores'],['--mar','agua'],['--obj','objetos']])document.documentElement.style.setProperty(v,`url("${new URL(U(`img/${f}.webp`),location.href).href}")`);
// ---------- progreso: T[id] = marca de tiempo (positiva = hecho, negativa = desmarcado). Mismos nombres que la versión anterior.
const KEY='oro100.v1';let T={},P={};
try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');T=j.T||{};P=j.P||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({T,P}))}catch(e){}};
const on=id=>T[id]>0;
let OK=false,PEND=false;try{localStorage.setItem('oro100.t','1');OK=localStorage.getItem('oro100.t')==='1';localStorage.removeItem('oro100.t')}catch(e){}
P.ver=P.ver||'g';P.eleg=P.eleg||{};
// ---------- datos
const E=G.e.map(a=>({id:a[0],t:a[1],z:a[2],m:a[3],x:a[4],y:a[5],n:a[6],s:a[7],q:a[8],r:a[9],f:a[10],o:a[11],g:a[12]}));
const Z=G.z.map(a=>({id:a[0],es:a[1],en:a[2],r:a[3],m:a[4]})),ZI=Object.fromEntries(Z.map(z=>[z.id,z])),M=G.m,MK=Object.keys(M);
const X=G.x.map(a=>({m:MK[a[0]],k:a[1],t:a[2],p:Array.isArray(a[3])?a[3]:[a[3],a[3],a[3]],a:a[4],b:a[5],v:a[6]}));
const K=G.k.map(a=>({n:a[0],es:a[1],ty:a[2],st:a[3],cr:a[4],ti:a[5],oro:a[6],h:a[7],ev:a[8],id:a[9],k:a[10],tot:a[3].reduce((s,v)=>s+v,0)}));
const PRE={};K.forEach(k=>k.ev.forEach(e=>PRE[e[0]]=k.n));
const XM={},XK={};for(const x of X){(XM[x.m]??=[]).push(x);(XK[x.k]??=[]).push(x)}
const L=LOGROS.map((a,i)=>({id:'a'+(i+1),n:i+1,t:a[0],p:a[1],k:a[2],d:a[3],h:a[4],c:a[5],ra:RA[i][0],b:RA[i][1],u:RA[i][2],f:RESERVA[i]}));
const LT=Object.fromEntries(L.map(l=>[norm(l.t).replace(/[^a-z0-9]/g,''),l]));
const SETS={tj:E.filter(e=>e.t=='t'&&(e.r=='J'||e.r=='B')),tk:E.filter(e=>e.t=='t'&&(e.r=='K'||e.r=='B')),i:E.filter(e=>e.t=='i'),h:E.filter(e=>e.t=='h'&&e.f!='n'),g:E.filter(e=>e.t=='g'),tm:E.filter(e=>/^TM\d/.test(e.n)),d:G.dc.map(id=>({id}))};
for(const k in SUB)SETS[k]=SUB[k].items.map(a=>({id:a[0]}));
const cnt=l=>l.reduce((n,e)=>n+(on(e.id)?1:0),0);
// ---------- piezas
const fg=(n,s=2)=>`<span class="fg" style="--i:${n%16};--j:${n>>4};--s:${s}"></span>`;
const pk=(n,s)=>`<span class="pk" style="--i:${(n-1)%16};--j:${(n-1)>>4}${s?`;--s:${s}`:''}"></span>`;
const ob=(n,s=1)=>{const i=G.it[n]?.[0]??-1;return i<0?fg(G.ball,2*s):`<span class="ob" style="--i:${i%10};--j:${i/10|0};--s:${s}"></span>`};
const tn=(t,s=2)=>{const i=G.t.indexOf(t);return i<0?'':`<span class="tn" style="--i:${i%8};--j:${i>>3};--s:${s}"></span>`};
const row=(id,html)=>`<button class="row" role="checkbox" aria-checked="${on(id)}" data-id="${id}"><span class="bx"></span><span class="tx">${html}</span></button>`;
const chip=(t,c='')=>t?` <span class="chip ${c}">${esc(t)}</span>`:'';
const RAB='https://media.retroachievements.org/Badge/';
const ins=l=>`<img class="ins" data-l="${l.n}" src="${RAB}${l.b}${on(l.id)?'':'_lock'}.png" alt="" width="64" height="64" loading="lazy">`;
// si la insignia no carga (sin internet), se dibuja la figura de reserva
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.dataset.l)return;const [t,v]=L[i.dataset.l-1].f.split(':'),c=t=='p'?16:8,n=t=='p'?v-1:G.t.indexOf(v),im=new Image;im.onload=()=>{const q=document.createElement('canvas');q.width=q.height=56;q.getContext('2d').drawImage(im,n%c*56,(n/c|0)*56,56,56,0,0,56,56);i.dataset.v='a'+i.dataset.l;i.classList.toggle('on',on('a'+i.dataset.l));i.removeAttribute('data-l');i.style.imageRendering='pixelated';i.src=q.toDataURL()};im.src=U(`img/${t=='p'?'pokemon':'entrenadores'}.webp`)},true);
// ---------- marcar
function setTick(id,v){PEND=true;T[id]=v?Date.now():-Date.now();save();push(id);paint();window.JUEGO?.marca(id,v)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)setTick(b.dataset.id,!on(b.dataset.id))});
const LISTS={};
RUTA.forEach((f,i)=>LISTS['r'+i]=()=>f.s.map((_,j)=>({id:`r${i}_${j}`})));
Z.forEach(z=>LISTS[z.id]=()=>E.filter(e=>e.z==z.id&&e.f!='n'));
for(const k in SETS)LISTS['s-'+k]=()=>SETS[k];
for(const k in M)LISTS['m-'+k]=()=>E.filter(e=>e.m==k&&e.f!='n');
const TIERS=['Uber','OU','UUBL','UU','NUBL','NU','PUBL','PU','ZUBL','ZU','NFE','LC'];
TIERS.forEach((t,i)=>LISTS['t-'+i]=()=>K.filter(k=>k.ti==t&&k.id));
const C=G.c.map(a=>({id:a[0],n:a[1],t:G.t[a[2]],m:typeof a[3]=='number'?MK[a[3]]:'',lu:typeof a[3]=='number'?M[MK[a[3]]].n:a[3],z:a[4],j:a[5],v:a[6]})),CI2=Object.fromEntries(C.map(c=>[c.id,c]));
LISTS.cz=()=>C;Z.forEach(z=>LISTS['cz-'+z.id]=()=>C.filter(c=>c.z==z.id));
const gr=[];
const caza=k=>on(k.id)&&(/^d[sp]/.test(k.id)?!P.eleg[k.id]||P.eleg[k.id]==k.n:true);
function paint(){
 for(const b of $$('[data-id]'))b.setAttribute('aria-checked',on(b.dataset.id));
 for(const b of $$('.ent'))b.classList.toggle('on',on(b.dataset.p));
 for(const i of $$('img.ins[data-l]')){const l=L[i.dataset.l-1],u=RAB+l.b+(on(l.id)?'':'_lock')+'.png';if(i.getAttribute('src')!=u)i.src=u}
 for(const b of $$('[data-v]'))b.classList.toggle('on',on(b.dataset.v));
 for(const b of $$('[data-k]')){const k=K[b.dataset.k-1];b.classList.toggle(b.classList.contains('pb')?'c':'on',!!k.id&&caza(k));b.classList.toggle('otro',!!k.id&&on(k.id)&&!caza(k))}

 for(const el of $$('[data-c]')){const l=LISTS[el.dataset.c]?.()||[],c=cnt(l);if(el.classList.contains('bar'))el.firstChild.style.width=(l.length?c/l.length*100:0)+'%';else el.textContent=l.length?`${c}/${l.length}`:''}
 for(const b of $$('.wp')){const l=LISTS[b.dataset.zz]?.()||[];b.classList.toggle('ok',l.length&&cnt(l)==l.length)}
 for(const b of $$('[data-fr]'))b.setAttribute('aria-checked',P.fr?.[b.dataset.fr]==hoy());
 if(W)pinta();
 window.JUEGO?.pinta();
}
// ---------- navegación
const TB=[['ruta','Partida'],['zonas','Mapa'],['logros','Logros'],['dex','Pokédex'],['combates','Combates'],['trucos','Trucos']];
$('.rail').innerHTML=TB.map(t=>`<a href="#${t[0]}">${fg(G.ic[t[0]])}${t[1]}</a>`).join('');
// ---------- Ruta
const CARA=[['p:155'],['t:falkner','p:95'],['t:grunt_m','t:bugsy'],['t:whitney','p:66'],['t:morty','p:133'],['p:131'],['t:chuck','p:213'],['t:pryce','t:jasmine'],['t:executive_m','p:250'],['t:clair','p:147'],['t:will','t:koga','t:champion'],['p:170'],['t:janine','t:lt_surge','t:sabrina'],['t:misty','p:143'],['t:brock','t:blaine','t:blue'],['t:red','p:243']];
const cara=(c,s)=>c[0]=='p'?pk(+c.slice(2),s):tn(c.slice(2),s);
const first=Math.max(0,RUTA.findIndex((f,i)=>f.s.some((_,j)=>!on(`r${i}_${j}`))));
const logroDe=s=>[...s.matchAll(/«([^»]+)»/g)].map(m=>LT[norm(m[1]).replace(/[^a-z0-9]/g,'')]||L.find(l=>norm(l.t).replace(/[^a-z0-9]/g,'').startsWith(norm(m[1]).replace(/[^a-z0-9]/g,'')))).filter(Boolean);
$('#s-ruta').innerHTML=`${window.IMG?'':'<p style="margin:0 0 12px"><a href="../">Todas las guías</a>, o <a href="Pokemon_Oro_100.html" download>descárgala para usarla sin internet</a></p>'}
<div class="card avis"><h2>Lo que obliga a empezar de cero</h2><ul>
<li><b>Niveles máximos</b> de los 16 líderes: modo SET y nadie por encima al atacar.</li>
<li><b>Entrenadores de gimnasio</b> antes del líder. Al ganarle, muchos se retiran.</li>
<li><b>Eventos Rocket</b> (Pozo Slowpoke, Caoba, Trigal) y <b>primer viaje del S.S. Aqua</b>: limpia todo antes de terminar.</li>
<li><b>Ruta 24:</b> gana al recluta antes de coger la Machine Part.</li>
<li><b>Capturas únicas:</b> Sudowoodo, Snorlax, Ho-Oh, Lugia, Raikou, Entei y Suicune. Guarda antes.</li></ul></div>`+
RUTA.map((f,i)=>`<details class="card ph" ${i==first?'open':''}><summary><span class="mi">${(CARA[i]||[]).map(c=>cara(c,1)).join('')}</span><h2>${esc(f.t)}</h2><span class="cnt" data-c="r${i}"></span><div class="bar" data-c="r${i}"><i></i></div></summary><div>${f.s.map((s,j)=>{const lg=logroDe(s[0]);return `<div class="st">${row(`r${i}_${j}`,esc(s[0])+(s[1].includes('m')?chip('Perdible','m'):'')+(s[1].includes('d')?chip('Día u hora'):''))}<div class="xt">${lg.map(l=>`<button class="lb" data-l2="${l.n}" aria-label="Ver el logro ${esc(l.t)}" title="${esc(l.t)}">${ins(l)}</button>`).join('')}${s[2]?`<button class="go" data-z="${s[2]}">Mapa</button>`:''}</div></div>`}).join('')}</div></details>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-l2]');if(b)irLogro(+b.dataset.l2)});
// ---------- Pokémon salvajes
const MET={hierba:'Hierba o cueva',surf:'Surf',cana:'Old Rod',buena:'Good Rod',super:'Super Rod',arbol:'Headbutt',arbolr:'Headbutt, árboles raros',roca:'Rock Smash',plaga:'Plaga en hierba','cana+plaga':'Old Rod, con plaga','buena+plaga':'Good Rod, con plaga','super+plaga':'Super Rod, con plaga',concurso:'Concurso de bichos',regalo:'Regalo',huevo:'Huevo',unico:'Encuentro único',viernes:'Solo los viernes'},MO=Object.keys(MET);
const VER={g:'Oro',s:'Plata',c:'Cristal'},HOR=['Mañana','Día','Noche'];
const ahora=()=>{const h=new Date().getHours();return h>=4&&h<10?0:h>=10&&h<18?1:2};
const verSeg=()=>`<div class="seg" role="group" aria-label="Versión">${Object.keys(VER).map(v=>`<button class="tg" data-ver="${v}" aria-pressed="${P.ver==v}">${VER[v]}</button>`).join('')}</div>`;
const nv=x=>x.a==x.b?x.a:x.a+'-'+x.b;
const pbtn=k=>`<button class="pb" data-k="${k}">${pk(k)}<span>${esc(K[k-1].es)}</span></button>`;
function tabla(m){const l=(XM[m]||[]).filter(x=>x.v.includes(P.ver));if(!l.length)return '';const h=ahora();
 return MO.map(t=>{const r=l.filter(x=>x.t==t).sort((a,b)=>Math.max(...b.p)-Math.max(...a.p));if(!r.length)return '';
  const esp=['regalo','huevo','unico','viernes'].includes(t),var_=!esp&&r.some(x=>new Set(x.p).size>1);
  return `<div><span class="met">${MET[t]}</span><table class="en"><thead><tr><th>Pokémon</th><th>Nivel</th>${esp?'':var_?HOR.map((n,i)=>`<th class="${i==h?'now':''}">${n}</th>`).join(''):'<th>Siempre</th>'}</tr></thead><tbody>${r.map(x=>`<tr><td>${pbtn(x.k)}</td><td>${nv(x)}</td>${esp?'':(var_?x.p:[x.p[0]]).map((p,i)=>`<td class="q ${var_?'q'+i:'q1'}"><span class="${p?'':'z'}">${p?p+'%':'–'}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`}).join('')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver]');if(!b)return;P.ver=b.dataset.ver;save();for(const q of $$('[data-ver]'))q.setAttribute('aria-pressed',q.dataset.ver==P.ver);
 if(!$('#s-zonas').hidden){vistaZona()?drawZone():panel()}if($('#ficha').open)ficha(FN);paint()});
// ---------- Mapa
const S=$('#s-zonas');let W,kk=1,tx=0,ty=0,SEL=null,BUS=null;
S.innerHTML=`<div class="s-mapa" id="vm"><div class="sh"><h2>El mapa entero del juego</h2><p>Toca un objeto, un árbol o un sitio. Arrastra y amplía.</p></div>
<div class="tools"><div class="seg" role="group" aria-label="Región"><button class="tg" data-reg="J">Johto</button><button class="tg" data-reg="K">Kanto</button></div><div class="sr"><input type="search" id="q" placeholder="Buscar Pokémon, objeto o zona" aria-label="Buscar en el mapa" autocomplete="off"><div class="sl" id="qr" hidden></div></div>${verSeg()}</div>
<div class="mw"><div class="wv" id="wv" tabindex="0" aria-label="Mapa. Flechas para moverte, más y menos para ampliar"><div class="wi" id="wi"></div><canvas id="lc"></canvas><div class="cps" id="cps" role="group" aria-label="Qué se ve en el mapa"></div><button class="btn oro" id="sal" hidden></button><div class="pp" id="pp" hidden></div><div class="zc"><button data-zm="1" aria-label="Ampliar">+</button><button data-zm="-1" aria-label="Alejar">–</button></div></div><div class="pn" id="pn"></div></div></div><div id="vz" hidden></div>`;
const PUE=/Town|City|LakeOfRage|CinnabarIsland/;
const grupoDe=m=>{const z=ZI[M[m].z],b=m.replace(/(B?\d+F.*|N[EW]$|S[EW]$|Violet.*|Blackthorn(?=E).*|_.*|Outside.*|Room\d|Roof|Cave$|Lugia.*|B2F.*)$/,'');const l=z.m.filter(x=>!M[x].o||/Park|Ruins|Roof|Port|Square/.test(x)).filter(x=>x.startsWith(b)&&b.length>3);return l.length?l:[m]};
function region(r){P.reg=r;save();W=G.w[r];monta()}
// interiores: las plantas de una cueva o edificio, una al lado de otra
function entra(m){const ms=grupoDe(m),q=2+3,o={};let x=0,y=3,h=0,w=0;const an=Math.max(...ms.map(i=>M[i].w),Math.sqrt(ms.reduce((s,i)=>s+(M[i].w+q)*(M[i].h+q),0)*1.7));
 for(const i of ms){if(x&&x+M[i].w>an){x=0;y+=h+q;h=0}o[i]=[x,y];x+=M[i].w+q;h=Math.max(h,M[i].h);w=Math.max(w,x-q)}
 W={w,h:y+h,m:o,g:m};monta()}
function monta(){const r=P.reg;cierra();$('#sal').hidden=!W.g;$('#sal').textContent='Salir a '+(r=='J'?'Johto':'Kanto');for(const b of $$('[data-reg]'))b.setAttribute('aria-pressed',b.dataset.reg==r);
 const w=$('#wi');w.style.width=W.w*16+'px';w.style.height=W.h*16+'px';
 w.innerHTML=Object.entries(W.m).map(([m,p])=>{const q=M[m];return `<button class="wm" data-m="${m}" aria-label="${esc(q.n)}" style="left:${p[0]*16}px;top:${p[1]*16}px;width:${q.w*16}px;height:${q.h*16}px"><img src="${U(`img/mapas/${m}.webp`)}" alt="" draggable="false"></button><span class="wl ${PUE.test(m)||W.g?'':'r'}" data-lm="${m}" style="left:${(p[0]+q.w/2)*16}px;top:${(p[1]+(W.g?-1:PUE.test(m)?0:q.h/2))*16}px">${esc(q.n)}</span>`}).join('')+
 (W.g?[]:G.d).filter(d=>d[0]==r&&!M[d[3]].o||d[0]==r&&/Park|Ruins|Port/.test(d[3])).map(d=>`<button class="wp" data-m="${d[3]}" data-zz="${M[d[3]].z}" style="left:${d[1]*16+8}px;top:${d[2]*16+8}px" title="${esc(nomG(d[3]))}" aria-label="${esc(nomG(d[3]))}"><b></b></button>`).join('');
 encaja();marcaBus();capas();paint()}
const nomG=m=>M[m].n.replace(/,? ?\(?(B?\d+F|N[EW]|S[EW]|sala \d|entrada|interior).*$/,'').replace(/ \(lado.*$/,'');
const wv=$('#wv');
function pon(){const r=wv.getBoundingClientRect(),w=W.w*16*kk,h=W.h*16*kk;tx=w<r.width?(r.width-w)/2:Math.min(60,Math.max(r.width-w-60,tx));ty=h<r.height?(r.height-h)/2:Math.min(60,Math.max(r.height-h-60,ty));
 const i=$('#wi');i.style.transform=`translate(${tx}px,${ty}px) scale(${kk})`;i.style.setProperty('--k',kk);i.classList.toggle('px',kk>=1);i.classList.toggle('z1',kk>.2);i.classList.toggle('z2',kk>.27);pinta();ponpp()}
const kmin=()=>{const r=wv.getBoundingClientRect();return Math.min(r.width/(W.w*16),r.height/(W.h*16))*.98};
function encaja(){if(!wv.clientWidth)return;kk=kmin();const r=wv.getBoundingClientRect();if(W.g)kk=Math.min(2,kk*.95);else if(r.width<600)kk=Math.max(kk,r.height/(W.h*16));else kk*=1.3;tx=(r.width-W.w*16*kk)*.4;ty=(r.height-W.h*16*kk)*.55;pon()}
function zoom(f,x,y){const r=wv.getBoundingClientRect();x??=r.width/2;y??=r.height/2;const n=Math.min(3,Math.max(kmin(),kk*f));tx=x-(x-tx)*n/kk;ty=y-(y-ty)*n/kk;kk=n;pon()}
function vuela(m){let p=W.m[m],w=M[m].w,h=M[m].h;if(!p){const d=G.d.find(d=>d[0]==P.reg&&grupoDe(d[3]).includes(m));if(!d)return;p=[d[1]-12,d[2]-12];w=h=24}const r=wv.getBoundingClientRect();kk=Math.max(kmin(),Math.min(1.5,r.width/(w*16)*.6,r.height/(h*16)*.6));tx=r.width/2-(p[0]+w/2)*16*kk;ty=r.height/2-(p[1]+h/2)*16*kk;pon()}
{const pts=new Map;let mov=0,d0=0;
wv.addEventListener('pointerdown',e=>{if(e.target.closest('.zc,.cps,.pp,#sal'))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1)mov=0;d0=0});
addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];mov+=Math.abs(dx)+Math.abs(dy);p[0]=e.clientX;p[1]=e.clientY;
 if(pts.size==2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=wv.getBoundingClientRect();if(d0)zoom(d/d0,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);d0=d}
 if(mov>6){wv.classList.add('mv');tx+=dx/pts.size;ty+=dy/pts.size;pon()}});
const fin=e=>{pts.delete(e.pointerId);d0=0;if(!pts.size)wv.classList.remove('mv')};addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
wv.addEventListener('wheel',e=>{if(e.target.closest('.pp,.cps'))return;e.preventDefault();const r=wv.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0016),e.clientX-r.left,e.clientY-r.top)},{passive:false});
wv.addEventListener('click',e=>{const z=e.target.closest('[data-zm]');if(z)return zoom(z.dataset.zm>0?1.5:1/1.5);if(e.target.closest('.cps,.pp,#sal'))return;if(mov>8&&e.detail)return;const b=e.target.closest('[data-m]');if(e.detail){const r=wv.getBoundingClientRect(),p=cerca(e.clientX-r.left,e.clientY-r.top,!!e.target.closest('.wp'));if(p)return abre(p)}cierra();if(b){SEL=b.dataset.m;panel();if(innerWidth<700)$('#pn').scrollIntoView({block:'start',behavior:'smooth'})}});
wv.addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;const a={ArrowLeft:[80,0],ArrowRight:[-80,0],ArrowUp:[0,80],ArrowDown:[0,-80]}[e.key];if(a){e.preventDefault();tx+=a[0];ty+=a[1];pon()}if(e.key=='+')zoom(1.4);if(e.key=='-')zoom(1/1.4)})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-reg]');if(b){SEL=null;region(b.dataset.reg);panel()}});
function panel(){const p=$('#pn');for(const b of $$('#wi [data-m]'))b.toggleAttribute('aria-current',b.dataset.m==SEL);p.scrollTop=0;
 if(BUS&&!SEL){const l=dondes(BUS);const k=K[BUS-1];p.innerHTML=`<div class="pb" style="cursor:auto">${pk(BUS,1.5)}<h2>${esc(k.es)}</h2></div><p>${l.length?`Sale en ${new Set(l.map(x=>x.m)).size} sitios de ${VER[P.ver]}.`:`No aparece salvaje en ${VER[P.ver]}. Mira su ficha para conseguirlo.`}</p><p><button class="btn" data-k="${BUS}">Ver ficha</button> <button class="btn s" id="qx">Quitar búsqueda</button></p>${donde(l)}`;$('#qx').onclick=()=>{BUS=null;$('#q').value='';marcaBus();panel()};paint();return}
 if(!SEL&&!W.g){const dz=ahora(),er=[243,244,245];p.innerHTML=`<h2>${P.reg=='J'?'Johto':'Kanto'}</h2><p>Los círculos blancos son cuevas, torres, gimnasios y otros interiores. El número es lo que te queda por coger dentro. Se ponen verdes cuando terminas su zona.</p><p>Según tu reloj, en el juego ahora es <b>${['por la mañana','de día','de noche'][dz]}</b>. La mañana va de 4:00 a 9:59, el día de 10:00 a 17:59 y la noche de 18:00 a 3:59.</p>${P.reg=='J'?`<h3>Errantes</h3><p>Saltan de ruta en ruta por Johto, a nv. 40.</p>${er.filter(n=>P.ver!='c'||n!=245).map(pbtn).join('')}`:''}<h3>Todas las zonas</h3>${Z.filter(z=>z.r==P.reg||(z.r!='J'&&P.reg=='K')).map(z=>`<button class="go" style="display:flex;justify-content:space-between;width:100%;margin-bottom:4px;align-items:center" data-z="${z.id}"><span>${esc(z.es)}</span><span class="cnt" data-c="${z.id}"></span></button>`).join('')}`;paint();return}
 const ms=!SEL?Object.keys(W.m):W.m[SEL]?[SEL]:grupoDe(SEL),s0=SEL||ms[0],z=ZI[M[s0].z];
 p.innerHTML=`<h2>${esc(ms.length>1?nomG(s0):M[s0].n)}</h2><p>${!W.m[s0]?`<button class="btn oro" data-en="${s0}">Entrar</button> `:''}<button class="btn s" data-z="${z.id}" data-em="${s0}">Lista de la zona</button>${BUS?` <button class="btn s" id="qv">Volver a ${esc(K[BUS-1].es)}</button>`:''}</p>${ms.map(m=>{const t=tabla(m),q=listaM(m);return (ms.length>1&&(t||q)?`<h3>${esc(M[m].n)}</h3>`:'')+q+(t?`<details class="lm" ${q&&ms.length>1?'':'open'}><summary>Pokémon salvajes</summary>${t}</details>`:'')}).join('')}`;if(BUS)$('#qv').onclick=()=>{SEL=null;if(W.g)region(P.reg);panel()};paint()}
// ---------- Capas: todo lo que hay en cada mapa
const CAPA={i:['Objetos','#e0402b'],h:['Ocultos','#8d4be0'],f:['Bayas y Apricorns','#39a82a'],a:['Árboles Headbutt','#9be36a'],g:['Regalos y gente','#f5c32c'],u:['Pokémon únicos','#ff6fae'],t:['Entrenadores','#3f5bd6'],e:['Edificios','#ffffff'],o:['Cut, rocas y remolinos','#b9752c']};
P.cap=P.cap||{i:1,h:1,f:1,g:1,u:1};
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const EI=Object.fromEntries(E.map(e=>[e.id,e])),PM=Object.fromEntries(MK.map(m=>[m,[]]));
for(const e of E)if(e.m)PM[e.m].push({l:e.t,m:e.m,x:e.x,y:e.y,id:e.id,e,it:e.n});
for(const id in G.gi){const [m,x,y]=G.gi[id];PM[MK[m]].push({l:'g',m:MK[m],x,y,id,e:EI[id],it:EI[id].n})}
const SW=Object.fromEntries(SUB.w.items);
for(const [id,m,x,y] of G.he)PM[MK[m]].push({l:'g',m:MK[m],x,y,id,di:SW[id]});
for(const [k,m,x,y] of G.un)PM[MK[m]].push({l:'u',m:MK[m],x,y,k,id:K[k-1].id});
for(const [m,x,y,it] of G.fr)PM[MK[m]].push({l:'f',m:MK[m],x,y,it,f:`${m}_${x}_${y}`});
for(const m in G.hb)for(let i=0;i<G.hb[m].length;i+=2)PM[MK[m]].push({l:'a',m:MK[m],x:G.hb[m][i],y:G.hb[m][i+1]});
for(const [m,x,y,o] of G.ob)PM[MK[m]].push({l:'o',m:MK[m],x,y,o});
MK.forEach((m,i)=>M[m].p.forEach(p=>PM[m].push({l:'e',m,x:p[0],y:p[1],n:p[2],to:p[3],s:G.sh[`${i}:${p[0]}:${p[1]}`]})));
const ya=p=>p.f?P.fr?.[p.f]==hoy():p.l=='u'?!!p.id&&caza(K[p.k-1]):!!p.id&&on(p.id);
// índice del árbol según el código del juego: el juego suma 4 a las coordenadas del mapa
const arb=p=>{const x=p.x+4,y=p.y+4;return Math.floor((x*y+x+y)/5)%10};
const calidad=p=>{if(!/^\d+$/.test(P.tid||''))return -1;const d=(arb(p)-P.tid%10+10)%10;return d==0?2:d<5?1:0};
const ACOL=['#6f7d74','#62d0ff','#ffcf2e'];
function capas(){const c=$('#cps'),n={};for(const m in W.m)for(const p of PM[m])(n[p.l]??=[]).push(p);
 c.innerHTML=`<button class="cp" data-pe aria-pressed="${!!P.pe}">Solo lo que falta</button>`+Object.keys(CAPA).filter(k=>n[k]).map(k=>`<button class="cp" data-cp="${k}" aria-pressed="${!!P.cap[k]}"><i style="background:${CAPA[k][1]}"></i>${CAPA[k][0]} <span data-cn="${k}"></span></button>`).join('')+(n.a?`<label class="cp" id="tl" ${P.cap.a?'':'hidden'}>Tu ID n.º <input id="tid" inputmode="numeric" maxlength="5" value="${esc(P.tid||'')}" placeholder="12345"></label>`:'');
 const t=$('#tid');if(t)t.oninput=()=>{P.tid=t.value.trim();save();pinta();if(PP?.l=='a')abre(PP)};W.n=n}
$('#cps').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){const k=b.dataset.cp;P.cap[k]=P.cap[k]?0:1;b.setAttribute('aria-pressed',!!P.cap[k]);if(k=='a')$('#tl').hidden=!P.cap.a;save();cierra();pinta()}const q=e.target.closest('[data-pe]');if(q){P.pe=P.pe?0:1;q.setAttribute('aria-pressed',!!P.pe);save();pinta()}});
const HO={};for(const [k,f] of [['ob','objetos'],['pk','pokemon'],['fg','figuras']]){const i=HO[k]=new Image;i.onload=()=>{if(W)pinta()};i.src=U(`img/${f}.webp`)}
let PV=[],PP=null,raf=0;
const pinta=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;dibuja()})};
function dibuja(){const c=$('#lc'),w=wv.clientWidth,h=wv.clientHeight;if(!w||!W)return;const dp=Math.min(2,devicePixelRatio||1);if(c.width!=w*dp|0||c.height!=h*dp|0){c.width=w*dp;c.height=h*dp}
 const x=c.getContext('2d');x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,w,h);x.imageSmoothingEnabled=false;PV=[];const z=16*kk,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),busc=!!BUS&&!SEL;
 const n={};for(const m in W.m){const o=W.m[m];for(const p of PM[m]){const q=ya(p);(n[p.l]??=[0,0])[1]++;if(q)n[p.l][0]++;if(!P.cap[p.l]||P.pe&&(q||'eo'.includes(p.l))||busc&&p.l!='a')continue;
   const X=tx+(o[0]+p.x+.5)*z,Y=ty+(o[1]+p.y+.5)*z;if(X<-20||Y<-20||X>w+20||Y>h+20)continue;PV.push([X,Y,p,q])}}
 const ord='aeotfhigu';PV.sort((a,b)=>ord.indexOf(a[2].l)-ord.indexOf(b[2].l)||a[1]-b[1]);
 for(const v of PV){const [X,Y,p,q]=v;let r=p.l=='a'?lim(z*.42,2,9):p.l=='e'||p.l=='o'?lim(z*.5,3.5,11):lim(z*.8,6,17);const sel=p==PP;x.globalAlpha=q&&!sel?.5:1;
  let col=CAPA[p.l][1];if(p.l=='a'){const k=calidad(p);if(k>=0){col=ACOL[k];if(k==2)r*=1.45;if(k==0)r*=.8}}
  v[4]=r;x.beginPath();if(p.l=='h')for(let i=0;i<4;i++)x.lineTo(X+[0,1,0,-1][i]*r*1.2,Y+[-1,0,1,0][i]*r*1.2);else if(p.l=='e')x.rect(X-r*.8,Y-r*.8,r*1.6,r*1.6);else x.arc(X,Y,r,0,7);x.closePath();
  const im=p.l=='u'||p.l=='t'?1:G.it[p.it]?.[0]>=0,big=r>=11&&im&&'ihfgut'.includes(p.l);
  x.fillStyle=big?'#fffdf5':col;x.strokeStyle=sel?'#ffcf2e':big?col:p.l=='a'?'#0d1c10':'#17163e';x.lineWidth=sel?4:big?3:p.l=='a'?1:Math.max(1.5,r*.22);x.fill();x.stroke();
  if(!big&&r<11&&'ihgu'.includes(p.l)&&r>4){x.strokeStyle='#fff';x.lineWidth=1;x.stroke()}
  if(big){const s=r*1.9;if(p.l=='u'&&HO.pk.width)x.drawImage(HO.pk,(p.k-1)%16*56,((p.k-1)>>4)*56,56,56,X-s/2,Y-s/2,s,s);else if(p.l=='t'&&HO.fg.width&&p.e.g>=0)x.drawImage(HO.fg,p.e.g%16*16,(p.e.g>>4)*16,16,16,X-s*.42,Y-s*.42,s*.84,s*.84);else if(G.it[p.it]&&HO.ob.width){const i=G.it[p.it][0];x.drawImage(HO.ob,i%10*30,(i/10|0)*30,30,30,X-s/2,Y-s/2,s,s)}}
  if(q&&r>5){x.globalAlpha=1;x.strokeStyle='#17163e';x.lineWidth=r*.55;x.lineCap='round';for(const f of [0,1]){if(f){x.strokeStyle='#8fe05c';x.lineWidth=r*.3}x.beginPath();x.moveTo(X-r*.5,Y);x.lineTo(X-r*.1,Y+r*.45);x.lineTo(X+r*.6,Y-r*.5);x.stroke()}}}
 x.globalAlpha=1;for(const b of $$('[data-cn]')){const v=n[b.dataset.cn]||[0,0];b.textContent='aeo'.includes(b.dataset.cn)?v[1]:`${v[0]}/${v[1]}`}
 for(const b of $$('.wp')){const l=grupoDe(b.dataset.m).flatMap(m=>PM[m]).filter(p=>'ihg'.includes(p.l)&&!ya(p)).length;b.firstChild.textContent=l||''}}
function cerca(X,Y,pin){let b=null,d=1e9;for(const v of PV){const q=Math.hypot(v[0]-X,v[1]-Y),li=pin?v[4]:Math.max(v[4]+7,v[2].l=='a'?9:15);if(q<li&&q-('ae'.includes(v[2].l)?0:5)<d){d=q-('ae'.includes(v[2].l)?0:5);b=v[2]}}return b}
const frb=p=>`<button class="row" role="checkbox" data-fr="${p.f}" aria-checked="${ya(p)}"><span class="bx"></span><span class="tx"><b>Recogida hoy</b><small>Vuelve a salir cada día. La marca se quita sola mañana.</small></span></button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-fr]');if(!b)return;(P.fr??={});const k=b.dataset.fr;if(P.fr[k]==hoy())delete P.fr[k];else P.fr[k]=hoy();save();paint()});
const OBS={c:['Árbol de Cut','Se corta con Cut. Necesitas la Hive Badge. Vuelve a crecer al salir del mapa.'],r:['Roca de Rock Smash','Se rompe con Rock Smash. En la Ruta 40, Ciudad Orquídea, la Cueva Oscura y el Pozo Slowpoke puede salir un Krabby o un Shuckle.'],f:['Roca de Strength','Se empuja con Strength. Necesitas la Plain Badge.'],w:['Remolino','Se cruza con Whirlpool. Necesitas la Glacier Badge.']};
function arbTx(p){const q=calidad(p),l=(XM[p.m]||[]).filter(x=>x.v.includes(P.ver)),T=t=>l.filter(x=>x.t==t).sort((a,b)=>b.p[0]-a.p[0]).map(x=>`<tr><td>${pbtn(x.k)}</td><td>${x.p[0]}%</td></tr>`).join('');
 const ra=T('arbolr'),no=T('arbol'),ti=['Árbol malo: solo el 10% de las veces sale algo','Árbol bueno: el 50% de las veces sale algo','Árbol raro: el 80% de las veces sale algo'];
 return `<p>${q<0?'Escribe tu ID de entrenador en la barra del mapa y te digo qué sale en este árbol. Está en tu ficha de entrenador, en el menú START.':`<b>${ti[q]}</b>. Con tu ID, siempre será así en tu partida.`}</p>${q!=2?`<table class="en"><thead><tr><th>Si sale algo${q<0?', en un árbol normal':''}</th><th></th></tr></thead><tbody>${no}</tbody></table>`:''}${q<0||q==2?`<table class="en"><thead><tr><th>${q<0?'En un árbol raro (1 de cada 10)':'Si sale algo'}</th><th></th></tr></thead><tbody>${ra}</tbody></table>`:''}`}
function cuerpo(p){const e=p.e;
 if(p.l=='a')return ['Árbol de Headbutt',arbTx(p),fg(G.ic.zonas,2)];
 if(p.l=='o')return [OBS[p.o][0],`<p>${OBS[p.o][1]}</p>`,fg(G.ic.zonas,2)];
 if(p.l=='e'){const inn=p.to&&!W.m[p.to];return [p.n,`${p.s?`<p style="white-space:pre-line"><b>Vende:</b> ${esc(p.s)}</p>`:''}${p.to?`<p><button class="btn oro" data-en="${p.to}">${M[p.to].o?'Salir aquí':inn?'Entrar':'Ir'}</button></p>`:p.s?'':'<p class="mut">Edificio sin nada que marcar.</p>'}${PM[p.m].filter(q=>q.l=='g'&&q.x==p.x&&q.y==p.y&&q.e).map(q=>row(q.id,`<b>${esc(q.e.n)}</b><small>${esc(q.e.o)}</small>`)).join('')}`,fg(G.ic.trucos,2)]}
 if(p.l=='f'){const i=G.it[p.it];return [p.it+(i[2]?`, ${i[2]}`:''),`<p>${esc(i[1])}</p>${frb(p)}`,ob(p.it,1.4)]}
 if(p.l=='u'){const k=K[p.k-1],d=k.h.filter(h=>!/^Evoluciona/.test(h));return [k.es,`${d.map(h=>`<p>${esc(h)}</p>`).join('')}${row(k.id,'<b>Capturado</b>')}<p><button class="btn s" data-k="${p.k}">Ver ficha</button></p>`,pk(p.k,1)]}
 if(p.l=='t')return [e.n,`${e.f=='m'?`<p>${chip('Perdible','m')}</p>`:''}${row(e.id,'<b>Derrotado</b>')}${equipo(CI2[e.id])}`,tn(CI2[e.id].t,1)];
 if(p.di){const [a,b]=p.di.split(' · ');return [b.split(',')[0],`<p>Solo está los <b>${a.toLowerCase()}${/o$/.test(a)?'s':''}</b>. Te da: ${esc(b.split('→ ')[1]||'')}.</p>${row(p.id,'<b>Ya me lo ha dado</b>')}`,tn('youngster',1)]}
 const i=G.it[e.n];return [e.n+(e.s&&e.s!=e.n?`, ${e.s}`:''),`${p.l=='h'?'<p><b>Oculto.</b> No se ve: pulsa A en esa casilla, o usa el Itemfinder cerca.</p>':''}${i?`<p>${esc(i[1])}</p>`:''}${e.q?`<p>Para llegar: <b>${esc(e.q)}</b></p>`:''}${e.o?`<p>${esc(e.o)}</p>`:''}${e.f=='n'?'<p class="mut">No cuenta para el logro.</p>':''}${row(e.id,'<b>Conseguido</b>')}`,i?ob(e.n,1.4):'']}
function abre(p){PP=p;const [t,b,i]=cuerpo(p),d=$('#pp');d.innerHTML=`<div class="pt">${i}<h3>${esc(t)}</h3><button class="x" aria-label="Cerrar">×</button></div>${b}`;d.hidden=false;d.scrollTop=0;$('.x',d).onclick=cierra;ponpp();paint()}
function cierra(){PP=null;const d=$('#pp');if(d){d.hidden=true;pinta()}}
function ponpp(){const d=$('#pp');if(!PP||d.hidden||!W.m[PP.m])return;const w=wv.clientWidth,h=wv.clientHeight;if(w<520){d.style.cssText='left:8px;right:8px;bottom:8px;width:auto;max-height:55%';return}const o=W.m[PP.m],X=tx+(o[0]+PP.x+.5)*16*kk,Y=ty+(o[1]+PP.y+.5)*16*kk,dw=d.offsetWidth,dh=d.offsetHeight;let l=X+24;if(l+dw>w-8)l=X-24-dw;l=Math.max(8,Math.min(w-dw-8,l));d.style.cssText=`left:${l}px;top:${Math.max(54,Math.min(h-dh-8,Y-dh/2))}px;max-height:${h-70}px`}
function ve(p){const r=W.m[p.m]?null:(G.w.J.m[p.m]?'J':G.w.K.m[p.m]?'K':0);if(r)region(r);else if(r===0){const g=G.d.find(d=>grupoDe(d[3]).includes(p.m));if(g)P.reg=g[0];entra(p.m)}if(!P.cap[p.l]){P.cap[p.l]=1;capas()}SEL=p.m;const o=W.m[p.m],b=wv.getBoundingClientRect();kk=Math.max(kk,1.1);tx=b.width/2-(o[0]+p.x+.5)*16*kk;ty=b.height*(b.width<520?.28:.5)-(o[1]+p.y+.5)*16*kk;pon();panel();abre(p)}
const refP=p=>`${p.m}|${PM[p.m].indexOf(p)}`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-lo]');if(b){const [m,i]=b.dataset.lo.split('|');if($('#ficha').open)$('#ficha').close();irA('zonas');ve(PM[m][i]);if(innerWidth<700)wv.scrollIntoView({block:'center'})}
 const c=e.target.closest('[data-en]');if(c){const m=c.dataset.en;if(M[m].o&&G.w[G.w.J.m[m]?'J':'K'].m[m]){region(G.w.J.m[m]?'J':'K');SEL=m;vuela(m)}else if(W.m[m]){SEL=m;vuela(m)}else{entra(m);SEL=null}panel();if(innerWidth<700)wv.scrollIntoView({block:'center'})}});
$('#sal').onclick=()=>{const g=W.g;region(P.reg);SEL=(G.d.find(d=>d[0]==P.reg&&grupoDe(d[3]).includes(g))||[])[3]||null;if(SEL)vuela(SEL);panel()};
function listaM(m){const G_=[['i','Objetos'],['h','Ocultos'],['g','Regalos y gente'],['f','Bayas y Apricorns'],['u','Pokémon únicos'],['t','Entrenadores']];
 return G_.map(([l,t])=>{const q=PM[m].filter(p=>p.l==l);if(!q.length)return '';return `<details class="lm" ${l=='t'?'':'open'}><summary>${t} <span class="cnt mut">${q.length}</span></summary>${q.map(p=>{const a=`<button class="lo2" data-lo="${refP(p)}" aria-label="Verlo en el mapa">${l=='u'?pk(p.k,.6):l=='t'?(p.e.g>=0?fg(p.e.g,2):fg(G.ball)):p.di?fg(G.ic.ruta):ob(p.it)}</button>`;
  return `<div class="lr">${a}${p.f?`<button class="row" role="checkbox" data-fr="${p.f}" aria-checked="${ya(p)}"><span class="bx"></span><span class="tx"><b>${esc(p.it)}</b> <span class="mut">hoy</span></span></button>`:l=='u'?row(p.id,`<b>${esc(K[p.k-1].es)}</b>`):p.di?row(p.id,esc(p.di)):row(p.id,`<b>${esc(p.e.n)}</b>${p.e.s&&p.e.s!=p.e.n&&l!='t'?` <span class="mut">${esc(p.e.s)}</span>`:''}${chip(p.e.q)}${l=='t'?`<small>${esc(p.e.s)}</small>`:''}`)}</div>`}).join('')}</details>`}).join('')}
const dondes=n=>(XK[n]||[]).filter(x=>x.v.includes(P.ver));
const equipo=c=>c.v.map((v,i)=>{const t=v[1].map(p=>`<div class="rv"><button class="pb" data-k="${p[0]}" aria-label="Ficha de ${esc(K[p[0]-1].es)}">${pk(p[0],1)}</button><div><b>${esc(K[p[0]-1].es)} nv. ${p[1]}</b>${p[3]?` <span class="mut">lleva ${esc(p[3])}</span>`:''}<br>${p[2].map(j=>{const m=G.mv[j-1];return `<span>${esc(m[0])} <i>${esc(m[1])}</i></span>`}).join('')}</div></div>`).join('')+`<p class="mut pr2">Premio: ${v[2].toLocaleString('es-ES')} ₽</p>`;return v[0]?`<details class="rvz" ${i==0&&!/^Revancha/.test(v[0])?'open':''}><summary>${esc(v[0])}</summary>${t}</details>`:t}).join('');
const pmax=x=>Math.max(...x.p);
const hora=x=>new Set(x.p).size==1?'':x.p.map((p,i)=>p?HOR[i].toLowerCase()+' '+p+'%':'').filter(Boolean).join(', ');
const ESP=['regalo','huevo','unico','viernes'];
const donde=l=>l.length?`<table class="don"><tbody>${[...l].sort((a,b)=>pmax(b)-pmax(a)||b.b-a.b).map(x=>`<tr><td><button data-em2="${x.m}">${esc(M[x.m].n)}</button><br><span class="mut">${MET[x.t]}, nv. ${nv(x)}${hora(x)?'. '+hora(x)[0].toUpperCase()+hora(x).slice(1):''}</span></td><td class="p">${ESP.includes(x.t)?'':pmax(x)+'%'}</td></tr>`).join('')}</tbody></table>`:'';
function marcaBus(){const w=$('#wi'),s=new Set(BUS?dondes(BUS).map(x=>x.m):[]);w.classList.toggle('bus',!!BUS);for(const b of $$('.wm',w))b.classList.toggle('hit',s.has(b.dataset.m));for(const b of $$('.wl',w))b.classList.toggle('hit',s.has(b.dataset.lm));for(const b of $$('.wp',w))b.classList.toggle('hit',grupoDe(b.dataset.m).some(m=>s.has(m)))}
function buscaPk(n){BUS=n;SEL=null;irA('zonas');$('#q').value=K[n-1].es;const r={J:0,K:0};for(const x of dondes(n))for(const q of 'JK')if(G.w[q].m[x.m]||G.d.some(d=>d[0]==q&&grupoDe(d[3]).includes(x.m)))r[q]++;region(r.J>=r.K?'J':'K');panel()}
function enMapa(m){const r=G.w.J.m[m]||G.d.some(d=>d[0]=='J'&&grupoDe(d[3]).includes(m))?'J':'K';irA('zonas');if(G.w[r].m[m])region(r);else{P.reg=r;entra(m)}SEL=m;vuela(m);panel()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-em2]');if(b){$('#ficha').close();enMapa(b.dataset.em2)}});
// buscador
const LOC={};for(const m in PM)for(const p of PM[m])if(p.id&&p.e)LOC[p.id]=p;
const q=$('#q'),qr=$('#qr');
q.oninput=()=>{const v=norm(q.value.trim());if(!v){qr.hidden=true;BUS=null;marcaBus();panel();return}
 const a=K.filter(k=>norm(k.es).includes(v)||String(k.n)==v).sort((a,b)=>norm(b.es).startsWith(v)-norm(a.es).startsWith(v)).slice(0,6),b=MK.filter(m=>norm(M[m].n+' '+M[m].e).includes(v)).slice(0,6),c=v.length<2?[]:E.filter(x=>norm([x.n,x.s,x.o].join(' ')).includes(v)).slice(0,30);
 qr.innerHTML=a.map(k=>`<button data-bp="${k.n}">${pk(k.n,.8)}<span><b>${esc(k.es)}</b><small>Dónde sale</small></span></button>`).join('')+b.map(m=>`<button data-bm="${m}">${fg(G.ic.zonas)}<span><b>${esc(M[m].n)}</b><small>${esc(ZI[M[m].z].es)}</small></span></button>`).join('')+c.map(x=>`<button ${LOC[x.id]?`data-lo="${refP(LOC[x.id])}"`:`data-z="${x.z}" data-e="${x.id}"`}>${x.t=='t'?x.g>=0?fg(x.g):fg(G.ball):ob(x.n)}<span><b>${esc(x.n)}</b>${x.s&&x.t!='t'?' '+esc(x.s):''}<small>${esc(x.m?M[x.m].n:ZI[x.z].es)}${on(x.id)?', ya lo tienes':''}</small></span></button>`).join('')||'<p style="padding:8px;margin:0">Nada con ese nombre. Prueba en inglés, como sale en el juego.</p>';qr.hidden=false};
q.onkeydown=e=>{if(e.key=='Escape')qr.hidden=true;if(e.key=='Enter')$('button',qr)?.click()};q.onfocus=()=>{if(q.value&&!BUS)q.oninput()};
qr.addEventListener('click',e=>{const a=e.target.closest('[data-bp]'),b=e.target.closest('[data-bm]');qr.hidden=true;if(a)buscaPk(+a.dataset.bp);if(b){BUS=null;enMapa(b.dataset.bm)}if(e.target.closest('[data-lo]')){BUS=null;marcaBus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.sr'))qr.hidden=true});
// ---------- Zona con detalle
const vistaZona=()=>location.hash.startsWith('#zonas/');
const TY={t:'Entrenadores',i:'Objetos',h:'Ocultos',g:'Regalos',m:'TM'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b||b.tagName!='BUTTON')return;if($('#ficha').open)$('#ficha').close();const m=b.dataset.em;irA('zonas/'+b.dataset.z);scrollTo(0,0);if(b.dataset.e)setTimeout(()=>flash(b.dataset.e),200);else if(m)setTimeout(()=>$(`.mp[data-mm="${m}"]`)?.scrollIntoView({block:'start'}),60)});
const entry=(e,n)=>`<div class="rw${e.m?'':' nm'}" id="e-${e.id}">${e.m?`<button class="no ${e.t}" data-f="${e.id}" aria-label="Ver en el mapa">${n}</button>`:''}${row(e.id,`<b>${esc(e.n)}</b>${e.s&&e.s!=e.n&&e.t!='t'?` <span class="mut">${esc(e.s)}</span>`:''}${e.f=='m'?chip('Perdible','m'):''}${e.f=='n'?chip('No cuenta'):''}${chip(e.q)}${e.r=='B'?chip('Johto y Kanto'):''}${e.t=='t'&&e.s?`<small>${esc(e.s)}</small>`:''}${e.o?`<small>${esc(e.o)}</small>`:''}`)}</div>`;
function drawZone(){const i=Math.max(0,Z.findIndex(z=>z.id==P.z)),z=Z[i],pv=Z[i-1],nx=Z[i+1],ex=E.filter(e=>e.z==z.id&&!e.m);
 const OP=(a,b,n)=>`<optgroup label="${n}">${Z.slice(a,b).map(y=>`<option value="${y.id}" ${y.id==z.id?'selected':''}>${esc(y.es)}</option>`).join('')}</optgroup>`;
 let h=`<div class="zh"><button class="btn bk" data-vm>Volver al mapa</button><h2>${esc(z.es)} <span class="cnt mut cz" style="font-size:20px" data-c="${z.id}"></span></h2><button class="nv" ${pv?`data-z="${pv.id}"`:'disabled'} aria-label="Zona anterior">‹</button><button class="nv" ${nx?`data-z="${nx.id}"`:'disabled'} aria-label="Zona siguiente">›</button></div>
 <div class="tools"><select id="zs" aria-label="Ir a otra zona">${OP(0,24,'Johto')}${OP(24,99,'Liga, barco y Kanto')}</select><button class="tg" id="fp" aria-pressed="${!!P.fp}">Solo pendientes</button>${verSeg()}</div>`;
 if(ex.length)h+=`<div class="card"><h3 style="font-size:28px">Regalos y MT</h3><div>${ex.map(e=>entry(e)).join('')}</div></div>`;
 for(const k of z.m){const m=M[k];let l=E.filter(e=>e.m==k),n=0;l.sort((a,b)=>'tih'.indexOf(a.t)-'tih'.indexOf(b.t)||a.y-b.y);const t=tabla(k);
  h+=`<div class="card mp" data-mm="${k}"><h3>${esc(m.n)} <small>${esc(m.e)}</small> <small class="cnt" data-c="m-${k}"></small>${m.d?chip('Oscura: lleva Flash'):''}<button class="go" data-em2="${k}">Ver en el mapa entero</button></h3><div><div class="cv" tabindex="0"><div class="ci"></div></div><div class="ky"></div></div><div>${l.length?l.map(e=>(e._n=++n,entry(e,n))).join(''):'<p class="mut">Aquí no hay nada que marcar.</p>'}</div>${t?`<details class="sal" ${l.length?'':'open'}><summary>${pk((XM[k].filter(x=>x.v.includes(P.ver))[0]||XM[k][0]).k)} Pokémon salvajes</summary><div class="eg">${t}</div></details>`:''}</div>`}
 const v=$('#vz');v.innerHTML=h;for(const c of $$('.mp',v))drawMap(c);
 if(P.fp)for(const r of $$('.rw',v))r.hidden=on($('.row',r).dataset.id);
 $('#zs').onchange=e=>irA('zonas/'+e.target.value);$('#fp').onclick=()=>{P.fp=P.fp?0:1;save();drawZone()};paint()}
function drawMap(c,esc_){const k=c.dataset.mm,m=M[k],cv=$('.cv',c),w=cv.clientWidth||320,ci=$('.ci',c);
 const fit=w/(m.w*16),s=esc_||Math.max(innerWidth<700?1.25:1,Math.min(2.5,fit));c.dataset.s=s;
 ci.style.cssText=`width:${m.w*16*s}px;height:${m.h*16*s}px;--s:${s}`;
 ci.innerHTML=`<img src="${U(`img/mapas/${k}.webp`)}" alt="Mapa de ${esc(m.n)}" width="${m.w*16}" height="${m.h*16}" loading="lazy">`+m.p.map((p,i)=>`<${p[3]?`button data-ir="${p[3]}"`:'span'} class="dr" title="${esc(p[2])}" aria-label="Puerta: ${esc(p[2])}" style="left:${(p[0]*16+8)*s}px;top:${(p[1]*16+8)*s}px">${String.fromCharCode(65+i%26)}</${p[3]?'button':'span'}>`).join('')+
 E.filter(e=>e.m==k).map(e=>`<button class="ent ${e.t}" data-p="${e.id}" title="${esc(e.n)}" aria-label="${esc(e.n)}" style="left:${e.x*16*s}px;top:${e.y*16*s}px">${e.g>=0?fg(e.g,s):''}<b>${e._n}</b></button>`).join('');
 const D={north:'Norte',south:'Sur',east:'Este',west:'Oeste'},lk=(t,n)=>n?`<button data-ir="${n}">${esc(t)}</button>`:esc(t);
 $('.ky',c).innerHTML=(m.w*16*2.5>w*1.05?`<div class="mz"><button class="go" data-es="-1">Alejar</button><button class="go" data-es="1">Ampliar</button></div>`:'')+m.c.map(a=>`<b>${D[a[0]]}:</b> ${lk(a[1],a[2])}`).concat(m.p.map((p,i)=>`<b>${String.fromCharCode(65+i%26)}</b> ${lk(p[2],p[3])}`)).join(', ')}
function flash(id){const p=$(`.ent[data-p="${id}"]`),r=$('#e-'+id);if(r){r.hidden=false;r.scrollIntoView({block:'center'});r.classList.remove('fl');void r.offsetWidth;r.classList.add('fl')}if(p)flash2(p)}
function flash2(p){p.classList.remove('fl');void p.offsetWidth;p.classList.add('fl');const b=p.closest('.cv');b.scrollTo({left:p.offsetLeft-b.clientWidth/2,top:p.offsetTop-b.clientHeight/2,behavior:'smooth'})}
$('#vz').addEventListener('click',e=>{const a=e.target.closest('.ent'),b=e.target.closest('[data-f]'),c=e.target.closest('[data-ir]'),d=e.target.closest('[data-es]');if(a)flash(a.dataset.p);
 if(b){const p=$(`.ent[data-p="${b.dataset.f}"]`);if(p){const q=p.closest('.cv').getBoundingClientRect();if(q.bottom<160||q.top>innerHeight-120)p.closest('.mp').scrollIntoView({block:'start'});flash2(p)}}
 if(c){const m=c.dataset.ir,z=M[m].z;if(z!=P.z)irA('zonas/'+z);setTimeout(()=>$(`.mp[data-mm="${m}"]`)?.scrollIntoView({block:'start'}),60)}
 if(d){const q=d.closest('.mp'),v=$('.cv',q),x=(v.scrollLeft+v.clientWidth/2)/v.scrollWidth,y=(v.scrollTop+v.clientHeight/2)/v.scrollHeight;drawMap(q,Math.min(4,Math.max(.5,q.dataset.s*(d.dataset.es>0?1.5:1/1.5))));v.scrollTo(x*v.scrollWidth-v.clientWidth/2,y*v.scrollHeight-v.clientHeight/2);paint()}
 if(e.target.closest('[data-vm]')){irA('zonas')}});
// ---------- Logros
const rar=u=>u<3?'Muy raro':u<10?'Raro':u<25?'Poco común':'Común';
const TOT={i:'El juego marca 142 porque 5 se suman solos.'};
const lo=(n,c)=>{const a=L[n-1],l=a.c&&SETS[a.c],sb=SUB[a.c],me=/Part 1/.test(a.t);
 return `<article class="lo" id="l-${n}" data-a="${a.id}" data-kk="${a.k}" data-r="${a.u<3?0:a.u<10?1:a.u<25?2:3}"><button class="a" role="checkbox" aria-checked="${on(a.id)}" data-id="${a.id}">${ins(a)}<span><h4>${esc(a.t)}</h4><p class="d">${esc(a.d)}</p>${a.h?`<p class="h">${esc(a.h)}</p>`:''}<span class="mt"><b>${a.p} punto${a.p>1?'s':''}</b>${a.k=='m'?chip('Perdible','m'):''}<span class="rar" title="Jugadores que lo tienen en RetroAchievements">${rar(a.u)}: lo tiene el ${String(a.u.toFixed(1)).replace('.',',')} %</span></span></span><span class="bx"></span></button>${l?`<div class="sub"><div class="bar" data-c="s-${a.c}"><i></i></div><span class="cnt" data-c="s-${a.c}"></span> <span class="mut">${me?`Necesitas ${Math.ceil(l.length/2)}.`:TOT[a.c]||''}</span>${sb?(a.c=='u'?`<div class="uo">${sb.items.map(i=>`<button role="checkbox" aria-checked="${on(i[0])}" data-id="${i[0]}">${i[1]}</button>`).join('')}</div>`:sb.items.map(i=>row(i[0],esc(i[1]))).join(''))+(sb.n?`<p class="pq">${esc(sb.n)}</p>`:''):''}</div>`:''}</article>`};
const lid=n=>LIDER[n]||norm(n).replace(/[^a-z]/g,'');
const CB=COMBATES,CI=Object.fromEntries(CB.map(c=>[c[0],c]));
$('#s-logros').innerHTML=`<div class="sh"><h2>Los 72 logros</h2><p>Toca una insignia para ir a ella. Se encienden al marcarlas.</p></div><div class="vit">${L.map(l=>`<button data-l2="${l.n}" data-v="${l.id}" title="${esc(l.t)}" aria-label="${esc(l.t)}">${ins(l)}</button>`).join('')}</div>
<div class="tools"><input type="search" id="lq" placeholder="Buscar un logro" aria-label="Buscar un logro"><button class="tg" id="lp">Pendientes</button><button class="tg" id="lm">Solo perdibles</button></div><div id="ll"></div>`;
function drawL(){$('#ll').innerHTML=GIMNASIOS.map(g=>`<section class="lgr"><h3>Medallas de ${g[0]}</h3><div class="lg">${g[1].map(x=>{const c=CI[x[0]];return `<div class="gy"><header>${tn(lid(x[0]),2)}<div><h3>${esc(x[0])}</h3><span class="mut">${esc(c[1])}</span></div><div class="tope">${c[2]}<small>nivel máx.</small></div></header>${lo(x[1])}${lo(x[2])}</div>`}).join('')}</div></section>`).join('')+TEMAS.map((t,i)=>{LISTS['g'+i]=()=>t[2].map(n=>({id:'a'+n}));return `<section class="lgr"><h3>${esc(t[0])} <span class="cnt" data-c="g${i}"></span></h3><p class="mut" style="margin:-6px 0 10px">${esc(t[1])}</p><div class="lg">${t[2].map(n=>lo(n)).join('')}</div></section>`}).join('');fL()}
function fL(){const v=norm($('#lq').value.trim());for(const c of $$('#ll .lo'))c.hidden=!!(P.lm&&c.dataset.kk!='m'||P.lp&&on(c.dataset.a)||v&&!norm(c.textContent).includes(v));for(const g of $$('#ll .gy'))g.hidden=!$('.lo:not([hidden])',g);for(const g of $$('#ll .lgr'))g.hidden=!$('.lo:not([hidden])',g);paint()}
function tgl(id,key,fn){const b=$(id);b.setAttribute('aria-pressed',!!P[key]);b.onclick=()=>{P[key]=P[key]?0:1;b.setAttribute('aria-pressed',!!P[key]);save();fn()}}
tgl('#lp','lp',fL);tgl('#lm','lm',fL);$('#lq').oninput=fL;drawL();
function irLogro(n){P.lp=P.lm=0;$('#lq').value='';for(const i of ['#lp','#lm'])$(i).setAttribute('aria-pressed',false);irA('logros');fL();const c=$('#l-'+n);c.scrollIntoView({block:'center'});c.classList.remove('fl');void c.offsetWidth;c.classList.add('fl')}
// ---------- Pokédex
const TT=[...new Set(K.flatMap(k=>k.ty))].sort((a,b)=>a.localeCompare(b));
const COT={Uber:'Los más poderosos. Prohibidos en las partidas normales',OU:'Los mejores de los permitidos',UUBL:'Demasiado buenos para UU',UU:'Segunda línea',NUBL:'Demasiado buenos para NU',NU:'Tercera línea',PUBL:'Demasiado buenos para PU',PU:'Cuarta línea',ZUBL:'Demasiado buenos para ZU',ZU:'Los más flojos ya evolucionados',NFE:'Les falta una evolución',LC:'Primera fase, sin evolucionar'};
const COL={Normal:'#6d6d58',Lucha:'#a32a22',Volador:'#6a58c4',Veneno:'#8a348a',Tierra:'#8a6a1c',Roca:'#7d6d24',Bicho:'#647412',Fantasma:'#5b4580',Acero:'#5f5f80',Fuego:'#b84d0c',Agua:'#2f5fd0',Planta:'#3a7f22',Eléctrico:'#8a6b00',Psíquico:'#c92a5e',Hielo:'#2b7d7d',Dragón:'#5320d6',Siniestro:'#54402f'};
$('#s-dex').innerHTML=`<div class="sh"><h2>Pokédex</h2><p>Llevas <b class="cnt" data-c="s-d" style="color:var(--ink)"></b> de los que pide el logro.</p></div>
<div class="tools"><input type="search" id="dq" placeholder="Nombre, número o ruta" aria-label="Buscar en la Pokédex"><div class="seg" role="group" aria-label="Ordenar"><button class="tg" data-or="t">Por tier</button><button class="tg" data-or="p">Por estadísticas</button><button class="tg" data-or="n">Por número</button></div><select id="dt" aria-label="Tipo"><option value="">Todos los tipos</option>${TT.map(t=>`<option>${t}</option>`).join('')}</select><button class="tg" id="dp">Pendientes</button><button class="tg" id="du">Únicos</button><button class="tg" id="da">Por amistad</button><button class="tg" id="dm">Marcar al tocar</button></div>
<details class="card" style="padding:10px 16px"><summary style="cursor:pointer;font-weight:700;min-height:28px">Qué significan los tiers y cuáles cuentan</summary><p><b>De más a menos poderoso.</b> Son los tiers competitivos oficiales de la 2.ª generación, los de Smogon tal como los aplica Pokémon Showdown. Dentro de cada tier van ordenados por la suma de sus estadísticas base, sacadas del juego.</p><p>NFE y LC son Pokémon a los que les falta evolucionar: no compiten en la lista y por eso van al final. Si prefieres solo números, pulsa «Por estadísticas».</p><p>Los que salen apagados no se consiguen en Oro sin intercambiar con otra consola.</p><p>El logro pide 199: una línea de inicial, una evolución por piedra y todo lo que Oro permite sin intercambiar con otra consola. Si marcas un inicial o una evolución con piedra, el resto de su grupo queda cubierto.</p></details><div id="dl"></div>`;
for(const k of K)k._t=norm([k.es,k.n,k.ty.join(' '),k.h.join(' '),...new Set((XK[k.n]||[]).filter(x=>x.v.includes('g')).map(x=>M[x.m].n))].join(' '));
const dk=(k,t)=>`<button class="dk t${TIERS.indexOf(k.ti)} ${k.oro?'':'nox'}" data-k="${k.n}">${t?`<span class="tl">${k.ti}</span>`:''}${pk(k.n)}<span>${esc(k.es)}</span><small>${P.dor=='n'?k.n:k.tot}</small></button>`;
function drawD(){const v=norm($('#dq').value.trim()),t=$('#dt').value,o=P.dor||'t';for(const b of $$('[data-or]'))b.setAttribute('aria-pressed',b.dataset.or==o);
 const l=K.filter(k=>(!v||k._t.includes(v))&&(!t||k.ty.includes(t))&&(!P.dp||k.id&&!on(k.id))&&(!P.du||k.k=='u')&&(!P.da||k.k=='a'));if(o!='n')l.sort((a,b)=>b.tot-a.tot||a.n-b.n);
 $('#dl').innerHTML=!l.length?'<p class="card">No hay ninguno con esos filtros.</p>':o!='t'?`<div class="dg solo">${l.map(k=>dk(k,1)).join('')}</div>`:TIERS.map((t,i)=>{const q=l.filter(k=>k.ti==t);return q.length?`<section class="ti t${i}"><header><h3>${t}</h3><p>${COT[t]}</p><span class="cnt" data-c="t-${i}"></span></header><div class="dg">${q.map(k=>dk(k)).join('')}</div></section>`:''}).join('');paint()}
$('#dq').oninput=drawD;$('#dt').onchange=drawD;tgl('#dp','dp',drawD);tgl('#du','du',drawD);tgl('#da','da',drawD);tgl('#dm','dmk',()=>{});
for(const b of $$('[data-or]'))b.onclick=()=>{P.dor=b.dataset.or;save();drawD()};
function tocaK(k){if(!k.id)return;if(/^d[sp]/.test(k.id)){if(on(k.id)&&!caza(k)){P.eleg[k.id]=k.n;save();paint();return}if(!on(k.id))P.eleg[k.id]=k.n;else delete P.eleg[k.id]}setTick(k.id,!on(k.id))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=K[b.dataset.k-1];if(P.dmk&&b.classList.contains('dk')&&b.closest('#dl')&&k.id)tocaK(k);else ficha(k.n)});
// ---------- Ficha
let FN=0;const FI=$('#ficha'),SN=['PS','Ataque','Defensa','Velocidad','At. Esp.','Def. Esp.'];
function ficha(n){FN=n;const k=K[n-1],l=dondes(n),ya=k.id&&caza(k),otro=k.id&&on(k.id)&&!ya;let b=n;while(PRE[b])b=PRE[b];
 const arb=x=>{const q=K[x-1];return `<button data-k="${x}">${pk(x)}<span>${esc(q.es)}</span></button>`+(q.ev.length>1?`<div>${q.ev.map(e=>`<div class="evs"><span class="e">${esc(e[1])}</span>${arb(e[0])}</div>`).join('')}</div>`:q.ev.map(e=>`<span class="e">${esc(e[1])}</span>${arb(e[0])}`).join(''))};
 const gp=k.id&&/^d[sp]/.test(k.id)?K.filter(q=>q.id==k.id&&q.n!=n).map(q=>q.es):[];
 FI.innerHTML=`<div class="fi"><div class="cab">${pk(n)}<div style="align-self:center"><span class="mut">N.º ${n}</span><h2>${esc(k.es)}</h2>${k.ty.map(t=>`<span class="tp" style="background:${COL[t]}">${t}</span>`).join('')}</div><button class="x" aria-label="Cerrar">×</button></div>
 ${k.id?`<p><button class="btn ${ya?'s':'oro'}" id="fk">${ya?'Capturado. Quitar marca':otro?'Cambiar mi elección a este':'Marcar como capturado'}</button></p>${gp.length?`<p class="mut">Para el logro basta con uno de este grupo: ${esc([k.es,...gp].join(', '))}.</p>`:''}`:'<p class="mut">No cuenta para el logro de los 199.</p>'}
 <h3>Cómo conseguirlo en ${VER[P.ver]}</h3>${k.h.length&&P.ver=='g'?`<ul>${k.h.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:''}<div class="tools">${verSeg()}${l.length?`<button class="btn s" id="fm">Ver en el mapa</button>`:''}</div>${l.length?donde(l):`<p class="mut">No aparece salvaje en ${VER[P.ver]}${P.ver!='g'?' ni se regala':''}.</p>`}
 <h3>Poder</h3><div class="tt"><div class="t${TIERS.indexOf(k.ti)}"><span class="gr">${k.ti}</span><p><b>${COT[k.ti]}.</b> Tier competitivo de la 2.ª generación.</p></div><div><span class="gr co">${k.tot}</span><p><b>Puesto ${[...K].sort((a,b)=>b.tot-a.tot).findIndex(q=>q.tot==k.tot)+1} de 251</b> por suma de estadísticas base.</p></div></div>
 ${K[b-1].ev.length?`<h3>Evolución</h3><div class="evs">${arb(b)}</div>`:''}
 <h3>Estadísticas base</h3><div class="sts">${k.st.map((s,i)=>`<span>${SN[i]}</span><b>${s}</b><div class="bar"><i style="width:${s/255*100}%"></i></div>`).join('')}</div><p class="mut">Ratio de captura: ${k.cr} de 255. ${k.cr<=45?'Cuesta mucho.':k.cr<120?'Cuesta un poco.':'Cae fácil.'}</p></div>`;
 $('.x',FI).onclick=()=>FI.close();const f=$('#fk');if(f)f.onclick=()=>{tocaK(k);ficha(n)};const m=$('#fm');if(m)m.onclick=()=>{FI.close();buscaPk(n)};
 if(!FI.open)FI.showModal();FI.scrollTop=0;paint()}
FI.addEventListener('click',e=>{if(e.target==FI)FI.close()});FI.addEventListener('close',()=>{if(!$('#s-dex').hidden&&P.dp)drawD()});
// ---------- Combates
const slug=s=>'c-'+norm(s).replace(/[^a-z]/g,''),NU=Object.fromEntries(K.map(k=>[norm(k.es),k.n]));
const EQ=[157,181,64,195,130,214,250,124];
$('#s-combates').innerHTML=`<div class="tools"><div class="seg" role="group" aria-label="Qué combates"><button class="tg" data-cb="l">Líderes y equipo</button><button class="tg" data-cb="t">Todos los combates</button></div></div><div id="ct" hidden><div class="sh"><h2>Todos los combates</h2><p>Llevas <b class="cnt" data-c="cz" style="color:var(--ink)"></b>. Dinero sin Amulet Coin, que lo duplica.</p></div><div class="tools"><input type="search" id="cq" placeholder="Entrenador, Pokémon, ataque o lugar" aria-label="Buscar un combate"><button class="tg" id="cpd">Pendientes</button><button class="tg" id="cpm">Solo perdibles</button><button class="tg" id="cpj">Solo jefes</button></div><div id="cl"></div></div><div id="cd"><div class="sh"><h2>Nivel máximo por líder</h2><p>En el orden recomendado y siempre en modo SET. Cuenta el nivel de quien ataca.</p></div><div class="cap">${CB.filter(c=>c[2]).map(c=>`<a href="#combates" data-go="${slug(c[0])}">${tn(lid(c[0]),1.25)}<b>${c[2]}</b>${esc(c[0])}</a>`).join('')}</div>
<h2 class="s">Equipo recomendado</h2><div class="eqp">${EQUIPO.map((e,i)=>`<div><button class="pb" data-k="${EQ[i]}" aria-label="Ficha">${pk(EQ[i],1.3)}</button><p><b>${esc(e[0])}</b><br><span class="mut">${esc(e[1])}.</span> ${esc(e[2])}</p></div>`).join('')}</div><p><b>Segundo equipo para Kanto:</b> tras la Liga tu equipo pasará de 50 y 7 de los 8 líderes piden 50 o menos. Guarda en el PC un Kadabra, un Quagsire y un Tentacruel por debajo de 39, y un Ampharos por debajo de 47.</p>
<h2 class="s">Equipos rivales</h2><div class="cb">${CB.map(c=>`<article class="co" id="${slug(c[0])}"><header>${tn(lid(c[0]),2.5)}<div><h3>${esc(c[0])}</h3><span class="mut">${esc(c[1])}</span></div>${c[2]?`<div class="tope">${c[2]}<small>nivel máx.</small></div>`:''}</header><div class="cu"><p>${esc(c[3])}</p>${G.b[c[0]].map(p=>`<div class="rv"><button class="pb" data-k="${NU[norm(p[0])]}" aria-label="Ficha de ${esc(p[0])}">${pk(NU[norm(p[0])],1)}</button><div><b>${esc(p[0])} nv. ${p[1]}</b><br>${p[2].map(m=>`<span>${esc(m[0])} <i>${esc(m[1])}</i></span>`).join('')}</div></div>`).join('')}</div></article>`).join('')}</div></div>`;
// todos los entrenadores del juego
for(const c of C)c._t=norm([c.n,c.lu,ZI[c.z].es,...c.v.flatMap(v=>v[1].flatMap(p=>[K[p[0]-1].es,...p[2].flatMap(i=>G.mv[i-1])]))].join(' '));
const perd=c=>EI[c.id]?.f=='m'||/^a(2|5|7|9|11|13|16|19|37|39|41|43|45|47|49|51)$/.test(c.id);
const tarj=c=>`<article class="cc" data-cid="${c.id}"><div class="ch">${tn(c.t,1.5)}<div><h4>${esc(c.n)}</h4><span class="mut">${esc(c.lu)}</span><br>${perd(c)?chip('Perdible','m'):''}${EI[c.id]?.q?chip(EI[c.id].q):''}</div>${LOC[c.id]?`<button class="go" data-lo="${refP(LOC[c.id])}">Mapa</button>`:''}</div>${row(c.id,`<b>Derrotado</b>${EI[c.id]?.o?`<small>${esc(EI[c.id].o)}</small>`:''}`)}${equipo(c)}</article>`;
const cfil=c=>(!P.cpd||!on(c.id))&&(!P.cpm||perd(c))&&(!P.cpj||c.j);
function drawC(){const v=norm($('#cq').value.trim()),d=$('#cl');if(v){const l=C.filter(c=>cfil(c)&&c._t.includes(v));d.innerHTML=`<p>${l.length} combate${l.length==1?'':'s'}${l.length>60?'. Se ven los 60 primeros':''}.</p><div class="cb">${l.slice(0,60).map(tarj).join('')}</div>`}
 else{const ab=new Set($$('#cl details.cz[open]').map(x=>x.dataset.cz));if(!ab.size){const f=Z.find(z=>C.some(c=>c.z==z.id&&!on(c.id)));if(f)ab.add(f.id)}
 d.innerHTML=Z.map(z=>{const l=C.filter(c=>c.z==z.id&&cfil(c));return l.length?`<details class="card ph cz" data-cz="${z.id}" ${ab.has(z.id)?'open':''}><summary><span class="mi">${[...new Set(l.map(c=>c.t))].slice(0,3).map(t=>tn(t,1)).join('')}</span><h2>${esc(z.es)}</h2><span class="cnt" data-c="cz-${z.id}"></span><div class="bar" data-c="cz-${z.id}"><i></i></div></summary><div class="cb"></div></details>`:''}).join('')||'<p class="card">No hay ninguno con esos filtros.</p>';for(const x of $$('details.cz',d)){const f=()=>{const b=$('.cb',x);if(x.open&&!b.firstChild){b.innerHTML=C.filter(c=>c.z==x.dataset.cz&&cfil(c)).map(tarj).join('');paint()}};x.ontoggle=f;f()}}paint()}
function cbv(t){P.cbv=t;save();for(const b of $$('[data-cb]'))b.setAttribute('aria-pressed',b.dataset.cb==t);$('#ct').hidden=t!='t';$('#cd').hidden=t=='t';if(t=='t'&&!$('#cl').firstChild)drawC()}
for(const b of $$('[data-cb]'))b.onclick=()=>cbv(b.dataset.cb);
$('#cq').oninput=drawC;tgl('#cpd','cpd',drawC);tgl('#cpm','cpm',drawC);tgl('#cpj','cpj',drawC);cbv(P.cbv||'l');
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();$('#'+a.dataset.go).scrollIntoView({block:'start'})}});
// ---------- Trucos
$('#s-trucos').innerHTML=TRUCOS.map((t,i)=>`<details class="card" id="t-${t.id}" ${i<2?'open':''}><summary>${esc(t.t)}</summary><div>${t.b}</div></details>`).join('')+
`<details class="card" id="bk"><summary>Copia de seguridad del progreso</summary><div><p>Tu progreso se guarda solo en este navegador. Para pasarlo a otro aparato, usa un archivo o un código.</p><p><button class="btn" id="fgu">Guardar en un archivo</button> <button class="btn" id="fc">Cargar archivo</button><input type="file" id="fi" accept=".txt,text/plain" hidden aria-label="Archivo de progreso"></p><p><button class="btn" id="bc">Copiar código</button> <span id="bm" class="mut" role="status"></span></p><textarea id="bt" rows="3" aria-label="Código de progreso" placeholder="Pega aquí un código"></textarea><p><button class="btn s" id="bi">Cargar código</button> <button class="btn s" id="br">Borrar todo el progreso</button></p></div></details>
<div class="card"><h2 style="font-size:27px">Aspecto</h2><p>Los colores siguen a tu dispositivo. Aquí puedes fijarlos.</p><div class="seg" role="group" aria-label="Aspecto"><button class="tg" data-th="">Automático</button><button class="tg" data-th="light">Día</button><button class="tg" data-th="dark">Noche</button></div></div>
<div class="card"><h2 style="font-size:27px">De dónde sale todo</h2><ul><li><a href="https://retroachievements.org/game/576">Página del set en RetroAchievements</a>: logros, insignias y porcentajes, consultados en diciembre de 2026.</li><li><a href="https://github.com/pret/pokegold">pret/pokegold</a>, el código del juego descompilado: mapas, figuras, entrenadores, posiciones, equipos y apariciones de Oro y Plata.</li><li><a href="https://simplyblgdev.github.io/Pokemon/Johto">Mapa interactivo de Johto de SimplyBLG</a>: apariciones de Cristal, regalos y la idea de buscar por Pokémon. Donde no coincidía con el código del juego en Oro y Plata, manda el código.</li><li><a href="https://github.com/PokeAPI/sprites">PokeAPI</a>: imágenes de los Pokémon en Oro e iconos de los objetos. Los iconos son de juegos posteriores: en Oro los objetos no tienen dibujo.</li><li>Bulbapedia (<a href="https://bulbapedia.bulbagarden.net/wiki/Headbutt_tree">árboles de Headbutt</a> y <a href="https://bulbapedia.bulbagarden.net/wiki/Berry_tree">de bayas</a>) y <a href="https://projectpokemon.org/docs/other/generation-2-headbutt-mechanics-r100/">Project Pokémon</a>: cómo funcionan los árboles, comprobado con el código del juego.</li><li><a href="https://github.com/smogon/pokemon-showdown">Pokémon Showdown</a> para los tiers.</li><li><a href="https://docs.google.com/spreadsheets/d/14Z5YAdTwTsdiJixyFk3yRff2-S-N2pE-__t2j16kZLE/edit">Checklist de tomojin</a>: qué cuenta y qué no.</li><li><a href="https://docs.retroachievements.org/guidelines/users/global-leaderboard-and-achievement-hunting-rules.html">Normas de RetroAchievements</a> y <a href="https://bulbapedia.bulbagarden.net/wiki/Cloning_glitches">Bulbapedia</a> para el glitch de clonación.</li></ul><p class="pq">Guía de fans, gratuita y sin relación con Nintendo, Game Freak ni RetroAchievements. Pokémon, sus mapas y sus imágenes son de sus dueños.</p></div>`;
const tema=t=>{if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;for(const b of $$('[data-th]'))b.setAttribute('aria-pressed',b.dataset.th==(t||''))};
if(P.th)tema(P.th);else for(const b of $$('[data-th]'))b.setAttribute('aria-pressed',b.dataset.th=='');
for(const b of $$('[data-th]'))b.onclick=()=>{P.th=b.dataset.th;save();tema(P.th)};
// contraseña del reloj: suma de bytes de ID (2), 5 primeras letras del nombre y dinero (3)
const CH={' ':127,'(':154,')':155,':':156,';':157,'[':158,']':159,'-':227,'?':230,'!':231,'.':232,'/':243,',':244};
function cbt(c){const a=c.charCodeAt(0);if(a>64&&a<91)return a+63;if(a>96&&a<123)return a+63;if(a>47&&a<58)return a+198;return CH[c]??null}
function pw(){const n=$('#pw-n').value,i=$('#pw-i').value.trim(),d=$('#pw-d').value.trim(),o=$('#pw-o');if(!n||!/^\d+$/.test(i)||!/^\d+$/.test(d)||+i>65535||+d>999999){o.textContent='-----';return}
 let s=(i>>8)+(i&255)+(d>>16)+(d>>8&255)+(d&255);for(const c of n.slice(0,5)){const b=cbt(c);if(b==null){o.textContent='¿letra?';return}s+=b}o.textContent=String(s).padStart(5,'0')}
$('#pw').oninput=pw;$('#pw').onsubmit=e=>e.preventDefault();
const code=()=>'ORO1:'+Object.keys(T).filter(on).join('.');
$('#bc').onclick=async()=>{$('#bt').value=code();try{await navigator.clipboard.writeText(code());$('#bm').textContent='Copiado'}catch(e){$('#bt').select();$('#bm').textContent='Cópialo del cuadro'}};
$('#bi').onclick=()=>{const c=$('#bt').value.trim();if(!c.startsWith('ORO1:')){$('#bm').textContent='Ese código no es válido. Tiene que empezar por ORO1:';return}const n=c.slice(5).split('.').filter(i=>/^[a-z]+[\w]*$/i.test(i));const t=Date.now();for(const i of n)if(!on(i)){T[i]=t;push(i)}save();paint();$('#bm').textContent=n.length+' marcas cargadas'};
const guarda=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code()],{type:'text/plain'}));const d=new Date(),z=n=>String(n).padStart(2,'0');a.download=`Progreso_Oro_${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}.txt`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);PEND=false;$('#bm').textContent='Archivo guardado en Descargas'};
$('#fgu').onclick=$('#nsg').onclick=guarda;$('#fc').onclick=$('#nsc').onclick=()=>$('#fi').click();
$('#fi').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#bt').value=(await f.text()).trim();$('#bi').click();e.target.value='';if(!OK)alert($('#bm').textContent)};
$('#ns').hidden=OK;$('#sync').textContent=OK?'Guardado en este navegador':'Esta ventana no guarda';
addEventListener('beforeunload',e=>{if(!OK&&PEND)e.preventDefault()});
let arm=0;$('#br').onclick=e=>{if(!arm){arm=1;e.target.textContent='¿Seguro? Pulsa otra vez';setTimeout(()=>{arm=0;e.target.textContent='Borrar todo el progreso'},4000);return}const t=-Date.now();for(const i in T)if(T[i]>0){T[i]=t;push(i)}save();paint();$('#bm').textContent='Progreso borrado'};
// ---------- secciones
let HA=null;
function irA(h){if(location.hash!='#'+h)location.hash=h;show()}
function show(){const full=location.hash.slice(1);if(full===HA&&HA)return;HA=full;let [h,z]=full.split('/');const ids=TB.map(t=>t[0]);if(!ids.includes(h))h=ids.includes(P.tab)?P.tab:'ruta';P.tab=h;
 for(const t of ids)$('#s-'+t).hidden=t!=h;for(const a of $$('.rail a'))a.toggleAttribute('aria-current',a.hash=='#'+h);
 if(h=='zonas'){const d=z&&ZI[z];$('#vm').hidden=!!d;$('#vz').hidden=!d;if(d){P.z=z;drawZone()}else{if(!W){region(P.reg||'J');panel()}else if(!SEL&&!BUS)encaja()}}
 if(h=='dex'&&!$('#dl').firstChild)drawD();save();scrollTo(0,0)}
addEventListener('hashchange',show);
let rwi=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-rwi)>20){rwi=innerWidth;if($('#s-zonas').hidden)return;if(vistaZona()){for(const c of $$('#vz .mp'))drawMap(c);paint()}else encaja()}});
// ---------- sincronización (solo actúa en la versión con conexión)
let DB=null,UID=null;const dirty=new Set();let tm=0;
const cat=id=>id.match(/^[a-z]+/i)[0].slice(0,1);
function push(id){dirty.add(cat(id));if(DB){clearTimeout(tm);tm=setTimeout(flush,900)}}
let busy=false;
async function flush(){if(!DB||busy)return;busy=true;const st=$('#sync');try{for(const c of [...dirty]){dirty.delete(c);const ref=DB.doc(`data/users/${UID}/${c}`);const s=await ref.get();const m=s.exists?{...(s.data().m||{})}:{};let ch=!s.exists;for(const i in T)if(cat(i)==c&&Math.abs(T[i])>Math.abs(m[i]||0)){m[i]=T[i];ch=true}merge(m);if(ch)await ref.set({m})}st.textContent='Sincronizado'}catch(e){st.textContent='Sin sincronizar, guardado aquí'}busy=false;if(dirty.size)tm=setTimeout(flush,3000)}
function merge(m){let c=false;for(const i in m){const v=+m[i];if(Number.isFinite(v)&&/^[\w]+$/.test(i)&&Math.abs(v)>Math.abs(T[i]||0)){T[i]=v;c=true}}if(c){save();paint()}return c}
(async()=>{try{const u=await window.claude?.use?.('user'),d=await window.claude?.use?.('db');if(!u||!d)return;const id=await u.id();if(!id)return;UID=id;DB=d;
 d.collection('data/users/'+id).onSnapshot(s=>{for(const x of s.docs)merge(x.data().m||{});$('#sync').textContent='Sincronizado'},()=>{$('#sync').textContent='Guardado en este navegador'});
 for(const i in T)dirty.add(cat(i));if(dirty.size)flush()}catch(e){}})();
window.GUIA={juego:'oro',T:()=>T,P,on,save,setTick,L,K,E,C,M,SETS,LISTS,RUTA,CARA,cara,pk,ins,esc,logroDe,irLogro,filtra:fL};
show();paint();
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io')&&!window.IMG)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
