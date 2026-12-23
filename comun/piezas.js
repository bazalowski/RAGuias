// Lo que usan todas las guías antes de empezar: el formato de los textos (ruta.md, trucos.md) y la ficha de un logro.
//   # Etapa            ## Lugar (Nombre en el juego) | mapa      ### Apartado
//   «Logro»  se consigue ahí    ‹Logro›  solo se nombra    [Cosa] o [como lo digo|Cosa]  objeto, Pokémon, sitio…
//   > Se pierde. …     > Truco. …     @ Jefe     - lista     1. lista     | tabla |     **negrita**     [texto](https://…)
window.TX=(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const des=s=>s.replace(/&(amp|lt|gt|quot|#39);/g,(m,c)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[c]));
const llano=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9?!♀♂]/g,'');
const linea=(s,ref)=>{const h=[],g=x=>x==null?null:(h.push(x),`\u0001${h.length-1}\u0002`);return esc(s)
 .replace(/\[([^\]|]+)\]\(((?:https:\/|#)[^\s)]+)\)/g,(m,t,u)=>`<a href="${u}"${u[0]=='#'?'':' target="_blank" rel="noopener"'}>${t}</a>`)
 .replace(/([«‹])([^»›]+)[»›]/g,(m,a,t)=>g(ref?.('logro',des(t),a=='«'))??m)
 .replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g,(m,t,n)=>g(ref?.('cosa',des(n||t),des(t)))??t)
 .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])_([^_]+)_/g,'$1<i>$2</i>').replace(/([(“]?)\u0001(\d+)\u0002([.,;:)”!?]*)/g,(m,a,i,z)=>a||z?`<span class="nw">${a}${h[i]}${z}</span>`:h[i])};
// un trozo de texto entero. bloque(nombre) dibuja las líneas «@ Nombre»
function md(t,ref,bloque){const o=[],l=String(t??'').trim().split('\n');let i=0;const L=s=>linea(s,ref);
 while(i<l.length){const x=l[i].trim();
  if(!x){i++;continue}
  if(x.startsWith('### ')){o.push(`<h3>${L(x.slice(4))}</h3>`);i++;continue}
  if(x.startsWith('@ ')){o.push(bloque?.(x.slice(2).trim())??'');i++;continue}
  if(x[0]=='>'){const q=[];while(i<l.length&&l[i].trim()[0]=='>')q.push(l[i++].trim().slice(1).trim());const s=q.join(' '),m=s.match(/^(Se pierde|Truco|Ojo)[.:] /);o.push(`<p class="nota ${{'Se pierde':'pierde',Truco:'truco',Ojo:'pierde'}[m?.[1]]||''}">${m?`<b>${m[1]}.</b> `+L(s.slice(m[0].length)):L(s)}</p>`);continue}
  if(x[0]=='|'){const f=[];while(i<l.length&&l[i].trim()[0]=='|')f.push(l[i++].trim().replace(/^\||\|$/g,'').split(/\|(?![^\[]*\])/).map(c=>c.trim()));const c=/^:?-+/.test(f[1]?.[0]||'')?f.splice(0,2)[0]:null;
   o.push(`<div class="tabla"><table>${c?`<thead><tr>${c.map(y=>`<th>${L(y)}</th>`).join('')}</tr></thead>`:''}<tbody>${f.map(r=>`<tr>${r.map(y=>`<td>${L(y)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);continue}
  const u=/^- /,n=/^\d+\. /,re=u.test(x)?u:n.test(x)?n:0;
  if(re){const q=[];while(i<l.length&&l[i].trim()&&(re.test(l[i].trim())||/^\s/.test(l[i]))){const s=l[i++].trim();re.test(s)?q.push(s.replace(re,'')):q[q.length-1]+=' '+s}o.push(`<${re==u?'ul':'ol'}>${q.map(s=>`<li>${L(s)}</li>`).join('')}</${re==u?'ul':'ol'}>`);continue}
  const q=[];while(i<l.length&&l[i].trim()&&!/^(### |@ |>|\||- |\d+\. )/.test(l[i].trim()))q.push(l[i++].trim());o.push(`<p>${L(q.join(' '))}</p>`)}
 return o.join('')}
// una etapa: título, entrada y lugares. En «## Lugar | a, -b» se enseña lo que hay en a; b solo mueve el mapa
function etapa(t){const [cab,...r]=String(t).trim().split(/\n(?=## )/),[h,...e]=cab.split('\n');
 return {t:h.replace(/^# /,'').trim(),x:e.join('\n').trim(),l:r.map(s=>{const [c,...q]=s.split('\n'),m=c.slice(3).match(/^(.*?)(?:\s*\(([^()]*)\))?(?:\s*\|\s*(.+))?$/);
  return {t:m[1].trim(),en:m[2]||'',d:(m[3]||'').split(',').map(a=>a.trim()).filter(Boolean),x:q.join('\n').trim()}})}}
const etapas=(window.RUTA||window.DATOS?.ruta||[]).map(etapa);
// en qué lugar de la ruta se consigue cada logro
const EN={};etapas.forEach((e,i)=>[{t:e.t,x:e.x},...e.l].forEach((l,j)=>{for(const m of l.x.matchAll(/«([^»]+)»/g))EN[llano(m[1])]??={h:`#ruta/${i+1}-${j}`,n:i+1,t:l.t}}));
// los logros de cada líder se consiguen donde sale su combate («@ Líder»)
for(const [n,...g] of (window.GIMNASIOS||[]).flatMap(x=>x[1]))etapas.forEach((e,i)=>e.l.forEach((l,j)=>{if(l.x.split('\n').includes('@ '+n))for(const k of g)if(window.LOGROS[k-1])EN[llano(LOGROS[k-1][0])]??={h:`#ruta/${i+1}-${j+1}`,n:i+1,t:l.t}}));
const enRuta=t=>EN[llano(t)];
const mk=(id,a='Marcar',b='Hecho',c='')=>`<button class="mk ${c}" role="checkbox" aria-checked="false" data-id="${esc(id)}"><span>${a}</span><span>${b}</span></button>`;
const pct=u=>String((+u).toFixed(1)).replace('.',',')+' %';
const TIPO={m:'Se puede perder',perdible:'Se puede perder'};
// ficha de un logro, igual en todas las guías
function logro(a,ins,{como='',jug='',extra='',mas=''}={}){const r=enRuta(a.t),p=TIPO[a.k||a.tipo];
 return `<article class="lo" id="l-${a.lid??a.n??a.id}" data-a="${a.id}" data-kk="${a.k||a.tipo||''}" data-r="${a.u?a.u<3?0:a.u<10?1:a.u<25?2:3:3}">${ins(a)}<div><h4>${esc(a.t)}</h4><p class="d">${esc(a.d)}</p>${como}${jug?`<p class="jug"><b>Lo que cuentan los jugadores.</b> ${jug}</p>`:''}${extra}<p class="mt"><span>${a.p} ${a.p==1?'punto':'puntos'}</span>${p?`<span class="rj">${p}</span>`:''}${a.u?`<span>Lo tiene el ${pct(a.u)}</span>`:''}${r?`<a href="${r.h}">Etapa ${r.n}, ${esc(r.t)}</a>`:''}${mas}</p></div>${mk(a.id,'Marcar','Conseguido')}</article>`}
return {esc,des,llano,linea,md,etapa,etapas,enRuta,mk,logro,pct}})();
