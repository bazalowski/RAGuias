// Hace en el momento el archivo único de una guía, con todo dentro, para usarla sin internet. Así no hay que guardar copias pesadas en el repositorio.
async function descargaGuia(dir,boton){
 const base=new URL(dir,location.href),antes=boton?.textContent,di=t=>{if(boton)boton.textContent=t};if(boton?.dataset.ocupado)return;if(boton)boton.dataset.ocupado=1;
 const trae=async(u,como)=>{const r=await fetch(new URL(u,base));if(!r.ok)throw Error(u);return r[como]()};
 const dato=async u=>{const b=await trae(u,'blob');return new Promise((ok,mal)=>{const f=new FileReader;f.onload=()=>ok(f.result);f.onerror=mal;f.readAsDataURL(b)})};
 try{di('Preparando…');let [h,lista]=await Promise.all([trae('./','text'),trae('archivos.json','json')]);const IMG={};let n=0;const cola=[...lista.img];
  await Promise.all(Array.from({length:8},async()=>{for(let u;u=cola.pop();){IMG[u]=await dato(u);if(++n%10==0)di(`Preparando ${Math.round(n/lista.img.length*100)} %`)}}));
  const junta=async(t,re,f)=>{const m=[...t.matchAll(re)],v=await Promise.all(m.map(x=>f(x[1])));let i=0;return t.replace(re,()=>v[i++])};
  h=await junta(h,/<link rel="stylesheet" href="([^"]+)">/g,async u=>{const c=await trae(u,'text'),b=new URL(u,base);return '<style>'+await junta(c,/url\((img\/[^)]+)\)/g,async i=>`url(${await dato(new URL(i,b))})`)+'</style>'});
  h=await junta(h,/url\((img\/[^)]+)\)/g,async i=>`url(${await dato(i)})`);
  let primero=true;h=await junta(h,/<script src="([^"]+)"><\/script>/g,async u=>{const s=await trae(u,'text'),p=primero;primero=false;return (p?`<script>window.IMG=${JSON.stringify(IMG)};window.SITIO=${JSON.stringify(new URL('../',base).href)};</`+'script>':'')+'<script>'+s+'</'+'script>'});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=lista.nombre;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);di('Descargada');setTimeout(()=>di(antes),3000);
 }catch(e){di('No se ha podido. Prueba con conexión');setTimeout(()=>di(antes),5000)}
 if(boton)delete boton.dataset.ocupado}
