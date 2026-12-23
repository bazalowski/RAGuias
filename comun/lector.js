// La ruta: se lee por etapas. A la izquierda el índice, en medio el texto y, si cabe, al lado algo que sigue la lectura (el mapa).
// o = {ref, bloque, datos(lugar), ficha(logro), alCambiar(lugar,etapa), L, ins, on, P, save, pie}
window.LECTOR=o=>{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],{esc,md,linea,llano,mk,etapas}=TX,{P,save,on,L,ins}=o,sec=$('#s-ruta');
const LT={};for(const l of L)LT[llano(l.t)]=l;
const busca=t=>LT[llano(t)]||L.find(l=>llano(l.t).startsWith(llano(t)));
const MAL=window.REFMAL=[];
const perd=[];etapas.forEach((e,i)=>[{t:e.t,x:e.x},...e.l].forEach((l,j)=>{for(const m of l.x.matchAll(/(?:^|\n)((?:>.*\n?)+)/g)){const t=m[1].split('\n').map(s=>s.replace(/^>\s?/,'')).join(' ').trim();if(t.startsWith('Se pierde'))perd.push({i,j,l:l.t,t:t.replace(/^Se pierde[.:] /,'')})}}));
let cap=0,lug=0,CTX=null;
// quien venía de la ruta con casillas conserva las etapas que tenía completas y empieza donde lo dejó
if(window.ANTES&&!P.leo){const q=ANTES.findIndex(([p])=>!p.every(on));for(const [p,e] of ANTES)if(p.every(on))for(const i of e)if(!on('etapa'+i))o.anota('etapa'+i);if(q!=0||ANTES[0][0].some(on))P.leo=[(q<0?ANTES[ANTES.length-1]:ANTES[q])[1][0]-1,0]}
const ref=(c,n,x)=>{if(c=='logro'){const l=busca(n);if(!l){MAL.push('logro: '+n);return null}return `<button class="rl" data-lgr="${l.id}">${ins(l)}${esc(l.t)}</button>`}
 const r=o.ref?.(n,x,CTX);if(r==null)MAL.push(`${CTX?.t}: ${n}`);return r};
const bloque=n=>{if(n=='perdibles')return `<div class="tabla"><table class="per"><thead><tr><th>Dónde</th><th>Qué se pierde y cuándo</th></tr></thead><tbody>${perd.filter(p=>p.i!=cap).map(p=>`<tr><td><a href="#ruta/${p.i+1}-${p.j}">${p.i+1}. ${esc(p.l)}</a></td><td>${linea(p.t.replace(/[«‹]([^»›]+)[»›]/g,'$1').replace(/\[([^\]|]+)(\|[^\]]+)?\]/g,'$1'))}</td></tr>`).join('')}</tbody></table></div>`;
 const h=o.bloque?.(n,CTX);if(h==null)MAL.push('bloque: '+n);return h??''};
sec.innerHTML=`<div class="lec"><nav class="ind" aria-label="Etapas"><button class="ib" aria-expanded="false"></button><ol></ol></nav><article class="cap"></article><aside class="lado" aria-label="Mapa"></aside></div>`;
const ind=$('.ind',sec),ib=$('.ib',ind),art=$('.cap',sec),idc=i=>'etapa'+(i+1);
const logrosDe=e=>[...new Set([e.x,...e.l.map(l=>l.x+(l.x.match(/^@ .+$/gm)||[]).map(b=>(o.logrosDeBloque?.(b.slice(2).trim())||[]).map(t=>`«${t}»`).join('')).join(''))].join('\n').match(/«[^»]+»/g)||[])].map(t=>busca(t.slice(1,-1))).filter((l,i,a)=>l&&a.indexOf(l)==i);
function indice(){$('ol',ind).innerHTML=etapas.map((e,i)=>`<li${i==cap?' class="act"':''}><a href="#ruta/${i+1}"${i==cap?' aria-current="true"':''}><span>${i+1}</span>${esc(e.t)}</a>${i==cap?`<ul>${e.l.map((l,j)=>`<li><a href="#ruta/${i+1}-${j+1}" data-lg="${j+1}">${esc(l.t)}</a></li>`).join('')}</ul>`:''}</li>`).join('');pinta()}
function pinta(){$$('ol>li',ind).filter(x=>x.parentElement.matches('ol')).forEach((x,i)=>x.classList.toggle('ok',on(idc(i))));for(const a of $$('[data-lg]',ind))a.toggleAttribute('aria-current',a.dataset.lg==lug)}
function dibuja(){const e=etapas[cap],lo=logrosDe(e),s=etapas[cap+1],a=etapas[cap-1];CTX={t:e.t,d:[]};
 let h=`<header><p class="nu">Etapa ${cap+1} de ${etapas.length}</p><h1>${esc(e.t)}</h1><div class="entr">${md(e.x,ref,bloque)}</div></header>`;
 e.l.forEach((l,j)=>{CTX=l;h+=`<section class="lug" id="lug-${j+1}"><h2>${esc(l.t)}${l.en?` <small lang="en">${esc(l.en)}</small>`:''}</h2>${o.figura?.(l)||''}${md(l.x,ref,bloque)}${o.datos?.(l)||''}</section>`});
 CTX=null;
 if(lo.length)h+=`<section class="fin"><h2>Logros de esta etapa</h2><p>Al terminarla te deberían haber saltado estos. Si falta alguno, mira su explicación antes de seguir.</p><ul class="lgs">${lo.map(l=>`<li>${ins(l)}<button class="lk" data-lgr="${l.id}"><b>${esc(l.t)}</b><span>${esc(l.d)}</span></button>${mk(l.id,'Marcar','Conseguido')}</li>`).join('')}</ul></section>`;
 h+=`<footer class="pas">${mk(idc(cap),'Marcar la etapa como terminada','Etapa terminada')}${s?`<a class="sig" href="#ruta/${cap+2}"><small>Siguiente etapa</small>${esc(s.t)}</a>`:''}${a?`<a class="ant" href="#ruta/${cap}"><small>Anterior</small>${esc(a.t)}</a>`:''}${o.pie||''}</footer>`;
 art.innerHTML=h;ib.innerHTML=`<span>${cap+1}</span>${esc(e.t)}`;indice();o.trasDibujar?.(art)}
function cambia(j,f){const e=etapas[cap];if(j==lug&&!f)return;lug=j;pinta();P.leo=[cap,lug];save();o.leyendo?.(e.t,j?e.l[j-1].t:'');o.alCambiar?.(j?e.l[j-1]:e.l[0],e)}
let quieto=0;
let esp=0;function mira(){if(sec.hidden)return;const f=quieto-performance.now();if(f>0){clearTimeout(esp);esp=setTimeout(mira,f+20);return}let j=0;const y=Math.min(innerHeight*.42,300);$$('.lug',art).forEach((x,i)=>{if(x.getBoundingClientRect().top<y)j=i+1});if(scrollY<40)j=0;cambia(j)}
let r=0;addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;mira()})},{passive:true});
function abre(){const [h,x='']=location.hash.slice(1).split('/');if(sec.hidden)return;const m=x.match(/^(\d+)(?:-(\d+))?$/);let c=cap,l=0;
 if(m){c=Math.min(etapas.length,Math.max(1,+m[1]))-1;l=+(m[2]||0)}else if(!abre.ya&&Array.isArray(P.leo)){[c,l]=P.leo;c=Math.min(c||0,etapas.length-1)}else if(abre.ya){o.alCambiar?.(lug?etapas[cap].l[lug-1]:etapas[cap].l[0],etapas[cap]);return}
 const nueva=c!=cap||!abre.ya;abre.ya=1;cap=c;if(nueva)dibuja();ind.classList.remove('ab');ib.setAttribute('aria-expanded',false);l=Math.min(l,etapas[cap].l.length);
 quieto=performance.now()+300;const s=l?$('#lug-'+l,art):null;s?s.scrollIntoView({block:'start'}):scrollTo(0,0);cambia(l,1);o.repinta?.()}
ib.onclick=()=>{const a=ind.classList.toggle('ab');ib.setAttribute('aria-expanded',a);if(a)$('.act',ind)?.scrollIntoView({block:'nearest'})};
D.addEventListener('click',e=>{const b=e.target.closest('[data-lgr]');if(b)return o.verLogro(b.dataset.lgr);if(ind.classList.contains('ab')&&!e.target.closest('.ind')){ind.classList.remove('ab');ib.setAttribute('aria-expanded',false)}});
addEventListener('hashchange',()=>{if(/^#ruta/.test(location.hash)||!sec.hidden)abre()});
return {abre,pinta,etapas,lado:$('.lado',sec),revisa(){const c=cap;for(cap=0;cap<etapas.length;cap++)dibuja();cap=c;dibuja();return MAL}}};
