/* Cuentas Claras · pantallas */
'use strict';
const I={
 cam:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 back:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
 lupa:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
 gear:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
 plus:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
 home:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 cal:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 res:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 bell:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/></svg>',
 cloud:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8a4 4 0 0 1-.5 10z"/></svg>',
 ppl:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/></svg>',
 sun:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>',
 lock:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
 xls:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l8 8M16 8l-8 8"/></svg>',
 save:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-4-4 4 4 4-4"/><path d="M5 19h14"/></svg>',
 ia:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
 info:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg>',
 fp:'<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 11v3a8 8 0 0 0 1.5 4.7M8.5 8.8A4 4 0 0 1 16 11v1.5M6 12a6 6 0 0 1 1-3.4M16 16a13 13 0 0 1-.4 3M9 21a12 12 0 0 1-1-5v-3M12 3a9 9 0 0 1 8.5 6M3.5 9A9 9 0 0 1 7 4.6M20 14a20 20 0 0 1-.2 2.5"/></svg>'
};
const CATS=['Hogar','Servicios','Créditos','Celular','Otros'];

/* ---------- utilidades de pantalla ---------- */
let F={},vistaActual='',refrescando=false,MES_NUEVA=null;
/* un aviso sin botón no tapa un "Deshacer" que sigue corriendo: sale encima de él */
function toast(t,ms=3200,accion){const des0=document.querySelector('.toast.deshacer');document.querySelectorAll('.toast').forEach(x=>{if(!accion&&x===des0)return;x.remove()});const d=document.createElement('div');d.className='toast'+(!accion&&des0?' arriba':'');d.setAttribute('role','status');d.textContent=t;
  /* Deshacer dura 15 s (por si fue un accidente) y muestra los segundos que quedan */
  let iv=0;if(accion){const b=document.createElement('button');b.className='tbtn';b.textContent=accion.texto;b.onclick=()=>{clearInterval(iv);d.remove();accion.fn()};d.appendChild(b);
    const des=accion.texto==='Deshacer';ms=Math.max(ms,des?15000:6000);if(des){d.classList.add('deshacer');const fin=Date.now()+ms,pinta=()=>{b.textContent='Deshacer · '+Math.max(1,Math.ceil((fin-Date.now())/1000))+' s'};pinta();iv=setInterval(()=>{if(!d.isConnected)return clearInterval(iv);pinta()},1000)}}
  document.body.appendChild(d);setTimeout(()=>{clearInterval(iv);d.remove()},ms)}
function hoja(html){cerrarHoja();const s=document.createElement('div');s.className='sheet';s.id='hoja';s.dataset.h=location.hash;s.innerHTML=`<div class="box" role="dialog" aria-modal="true">${html}</div>`;s.addEventListener('click',e=>{if(e.target===s)cerrarHoja()});document.body.appendChild(s);const f=s.querySelector('input,button');if(f)f.focus();return s}
/* una ventana abierta en otra pantalla se cierra al salir de ella (atrás, pestañas, etc.). Jei, 22 dic: "Corregir este pago" se quedaba abierta */
addEventListener('hashchange',()=>{const h=$('#hoja');if(h&&(h.dataset.cerrarAlSalir||h.dataset.h!==location.hash))cerrarHoja()});
/* listas desplegables: en vez de la lista del celular (blanca, con botones redondos), una ventana con el diseño de la app.
   El <select> queda escondido y guarda el valor; al elegir se avisa igual que si se hubiera cambiado a mano */
function mejorarSelects(){document.querySelectorAll('select.in:not([data-mej])').forEach(sel=>{sel.dataset.mej='1';
  const b=document.createElement('button');b.type='button';b.className='in selbtn';const st=sel.getAttribute('style');if(st)b.setAttribute('style',st);
  b.setAttribute('aria-haspopup','dialog');if(sel.getAttribute('aria-label'))b.setAttribute('aria-label',sel.getAttribute('aria-label'));
  const pinta=()=>{const o=sel.options[sel.selectedIndex];b.innerHTML=`<span>${esc(o?o.text:'Elegir')}</span><i aria-hidden="true">▾</i>`};pinta();sel._pinta=pinta;sel.addEventListener('change',pinta);
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();abrirSelPop(sel,b)});sel.style.display='none';sel.after(b)})}
function cerrarSelPop(){const p=$('.selpop');if(p)p.remove()}
function abrirSelPop(sel,b){cerrarSelPop();const lab=sel.id&&document.querySelector('label[for="'+sel.id+'"]');const tit=(lab&&lab.textContent)||sel.getAttribute('aria-label')||'Elige una opción';
  const p=document.createElement('div');p.className='selpop';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label',tit);
  p.innerHTML=`<div class="selbox"><b class="seltit">${esc(tit)}</b><div class="selops">${[...sel.options].map((o,i)=>`<button type="button" class="selop${i===sel.selectedIndex?' on':''}" data-i="${i}" ${o.disabled?'disabled':''}><span>${esc(o.text)}</span>${i===sel.selectedIndex?'<i aria-hidden="true">✓</i>':''}</button>`).join('')}</div><button type="button" class="btn o sm selno">Cancelar</button></div>`;
  p.addEventListener('click',e=>{e.stopPropagation();const op=e.target.closest('.selop');if(op&&!op.disabled){const i=+op.dataset.i;cerrarSelPop();if(i!==sel.selectedIndex){sel.selectedIndex=i;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}if(sel._pinta)sel._pinta();if(b&&b.isConnected)b.focus();return}
    if(e.target===p||e.target.closest('.selno'))cerrarSelPop()});
  document.body.appendChild(p);const on=p.querySelector('.selop.on')||p.querySelector('.selop');if(on){on.focus();on.scrollIntoView({block:'nearest'})}}
addEventListener('hashchange',cerrarSelPop);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.selpop'))cerrarSelPop()});
new MutationObserver(()=>{if(document.querySelector('select.in:not([data-mej])'))mejorarSelects()}).observe(document.documentElement,{childList:true,subtree:true});
/* Inicio: deslizar hacia abajo desde arriba para traer lo último de la nube (como en Chrome) */
let ptr=null;
function ptrEl(){let e=$('#ptr');if(!e){e=document.createElement('div');e.id='ptr';e.className='ptr';e.innerHTML='<span>⟳</span>';document.body.appendChild(e)}return e}
addEventListener('touchstart',e=>{const v=rutaActual().v;if((v&&v!=='inicio')||window.scrollY>2||e.touches.length!==1||document.querySelector('.sheet,.selpop,.guia,.lado.on,.vprev,#lock:not([hidden]),#splash:not(.out)')){ptr=null;return}
  ptr={y:e.touches[0].clientY,x:e.touches[0].clientX,d:0}},{passive:true});
addEventListener('touchmove',e=>{if(!ptr||ptr.cargando)return;const dy=e.touches[0].clientY-ptr.y,dx=Math.abs(e.touches[0].clientX-ptr.x);if(dx>Math.abs(dy)||window.scrollY>2){ptr=null;const el=$('#ptr');if(el)el.remove();return}
  if(dy<=0)return;ptr.d=dy;const el=ptrEl(),t=Math.min(dy,130);el.style.transform=`translate(-50%,${t*0.7}px) rotate(${t*2.4}deg)`;el.style.opacity=Math.min(1,t/70);el.classList.toggle('listo',dy>90)},{passive:true});
addEventListener('touchend',async()=>{if(!ptr)return;const d=ptr.d;ptr=null;const el=$('#ptr');if(!el)return;
  if(d>90){el.classList.add('cargando');el.style.transform='translate(-50%,62px)';let ok=false;try{ok=await sincronizar({forzar:true})}catch(e){}
    try{revisarRecordatorios()}catch(e){}render();toast(ok?'Listo: al día con la nube':navigator.onLine?'Se muestra lo guardado; la nube no respondió':'Sin internet: se muestra lo guardado en el celular',2500)}
  el.remove()});
function cerrarHoja(){if(typeof pararEscaneo==='function')pararEscaneo();const s=$('#hoja');if(s){s.remove();const f=s._alCerrar;s._alCerrar=null;if(f)f()}}
function confirmar(titulo,texto,si,{peligro}={}){return new Promise(ok=>{const s=hoja(`<h3>${esc(titulo)}</h3><p class="hint" style="font-size:.9rem">${texto}</p><button class="btn ${peligro?'d':'p'}" id="hSi">${esc(si)}</button><button class="btn o" id="hNo">Cancelar</button>`);s._alCerrar=()=>ok(false);s.querySelector('#hSi').onclick=()=>{s._alCerrar=null;cerrarHoja();ok(true)};s.querySelector('#hNo').onclick=()=>{cerrarHoja()}})}
function bar(titulo,atras='#inicio',extra=''){return`<div class="bar"><a class="ib" href="${atras}" data-back aria-label="Volver">${I.back}</a><h1>${esc(titulo)}</h1>${extra}</div>`}
function tabs(on){const n=avisosNuevos();const t=(h,ic,l,k)=>`<a href="${h}" class="${on===k?'on':''}" ${on===k?'aria-current="page"':''}>${ic}${l}${k==='avisos'&&n?`<span class="badge" aria-label="${n} nuevos">${n}</span>`:''}</a>`;
  return`<nav class="tabs" aria-label="Secciones">${t('#inicio',I.home,'Inicio','inicio')}${t('#calendario',I.cal,'Calendario','calendario')}${t('#buscar',I.lupa,'Buscar','buscar')}${t('#resumen',I.res,'Resumen','resumen')}${t('#avisos',I.bell,'Avisos','avisos')}</nav>`}
/* barra lateral derecha: una pestaña en el borde abre el panel con todas las secciones */
let ladoAbierto=false;
function lateral(v){const n=avisosNuevos();const it=(h,ic,l,k)=>`<a href="${h}" data-act="ladoIr" data-h="${h}" class="${v===k?'on':''}">${ic}<span>${l}</span>${k==='avisos'&&n?`<span class="badge">${n}</span>`:''}</a>`;
  return`<button class="lado-tab" data-act="ladoAbrir" aria-label="Abrir secciones" aria-expanded="${ladoAbierto}">‹</button>
  <div class="lado-fondo" data-act="ladoCerrar" ${ladoAbierto?'':'hidden'}></div>
  <nav class="lado ${ladoAbierto?'on':''}" aria-label="Secciones"><b class="lado-t">Ir a</b>
   ${it('#inicio',I.home,'Inicio','inicio')}${it('#calendario',I.cal,'Calendario','calendario')}${it('#resumen',I.res,'Resumen','resumen')}${it('#avisos',I.bell,'Avisos','avisos')}
   <hr>${it('#pagar','<span class="lado-i">$</span>','Registrar pago','pagar')}${it('#subir','<span class="lado-i">📎</span>','Subir comprobante','subir')}${it('#nueva','<span class="lado-i">+</span>','Nueva cuenta','nueva')}${it('#menu',I.gear,'Menú','menu')}</nav>`}
/* ---------- invitación con QR ---------- */
/* el enlace siempre apunta a la página pública: en el APK location es "localhost", que no abre nada en otro celular */
const SITIO_WEB='https://jessfenix87.github.io/cuentas-claras/';
function linkInvitacion(){const base=/\.github\.io$/.test(location.hostname)?location.origin+location.pathname:SITIO_WEB;return base+'?invitar='+encodeURIComponent(DB.hogar.codigo)}
/* imagen PNG del QR con el código debajo, para mandarla junto con el texto de la invitación */
function qrPng(txt,codigo){try{const q=qrcode(0,'M');q.addData(txt);q.make();const n=q.getModuleCount(),cel=12,m=4*cel,w=n*cel+2*m,alto=w+100;
  const cv=document.createElement('canvas');cv.width=w;cv.height=alto;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,alto);x.fillStyle='#000';
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))x.fillRect(m+c*cel,m+r*cel,cel,cel);
  x.textAlign='center';x.fillStyle='#17604A';x.font='bold 40px sans-serif';x.fillText(String(codigo).split('').join(' '),w/2,w+28);
  x.fillStyle='#555';x.font='22px sans-serif';x.fillText('Invitación a Cuentas Claras',w/2,w+70);
  return new Promise(ok=>cv.toBlob(ok,'image/png'))}catch(e){return Promise.resolve(null)}}
function qrSvg(txt){try{const q=qrcode(0,'M');q.addData(txt);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){return''}}
function codigoDeQR(t){t=String(t||'').trim();try{const u=new URL(t);const c=u.searchParams.get('invitar');if(c)return c.toUpperCase()}catch(e){}return/^[A-Z0-9-]{4,12}$/i.test(t)?t.toUpperCase():''}
let escaneo=null;
function pararEscaneo(){if(escaneo){escaneo.vivo=false;if(escaneo.stream)escaneo.stream.getTracks().forEach(t=>t.stop());escaneo=null}}
async function cargarJsQR(){if(window.jsQR)return;await new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/jsQR.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
const fmtIn=v=>{const n=money(v);return n?fmt(n):''};
const sw=(on,act,lab)=>`<button type="button" class="sw ${on?'on':''}" role="switch" aria-checked="${on}" aria-label="${esc(lab)}" data-act="${act}"><i></i></button>`;
const chip=k=>`<span class="chip k-${k}">${ESTADO[k]}</span>`;
/* perfil: foto y desde cuándo se muestra el historial. Lo mío se guarda también en el celular
   (cc-perfil) por si la nube todavía no lo devuelve; gana el más reciente (pmod). */
function perfilDe(pid){const p=todasPersonas().find(x=>x.id===pid)||{};const l=pid===SES.pid?store.get('cc-perfil'):null;
  return l&&(+l.pmod||0)>(+p.pmod||0)?{foto:l.foto||'',hist:+l.hist||0}:{foto:p.foto||'',hist:+p.hist||0}}
function guardarPerfil(cambio){const p=yo();const ant=perfilDe(p.id);const n=Object.assign({},ant,cambio,{pmod:Date.now()});
  p.foto=n.foto;p.hist=n.hist;p.pmod=n.pmod;store.set('cc-perfil',n);guardar('hogar',DB.hogar);return ant}
const avIn=pid=>{const f=perfilDe(pid).foto;return f&&/^data:image\/(jpeg|png|webp);base64,/.test(f)?`<img src="${f}" alt="">`:esc(iniDe(pid))};
const avatar=(pid,cls='')=>`<span class="av ${dotCls(pid)} ${cls}">${avIn(pid)}</span>`;
function descargar(blob,nombre){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
/* elegir archivo: mientras está abierta la cámara o la galería la app queda en segundo plano;
   ccEligiendo evita que una actualización se instale justo ahí y se pierda el archivo elegido */
function inputArchivo(accept,capture,multi,fin){const i=document.createElement('input');i.type='file';i.accept=accept;if(capture)i.capture='environment';else if(multi)i.multiple=true;
  i.style.cssText='position:fixed;left:-9999px;width:1px;height:1px;opacity:0';document.body.appendChild(i);window.ccEligiendo=Date.now();
  const listo=()=>{window.ccEligiendo=0;removeEventListener('focus',alVolver);setTimeout(()=>i.remove(),0)};
  const alVolver=()=>setTimeout(()=>{if(!(i.files&&i.files.length))listo()},1500);addEventListener('focus',alVolver);
  i.onchange=()=>{const fs=[...(i.files||[])];listo();fin(fs)};i.click()}
function pedirArchivos(accept,capture){return new Promise(ok=>inputArchivo(accept,capture,true,ok))}
function pedirArchivo(accept,capture){return new Promise(ok=>inputArchivo(accept,capture,false,fs=>ok(fs[0])))}
/* privacidad: una cuenta "Solo mía" de otra persona, o una compartida en la que no estás, no se ve aquí (ni ella, ni sus pagos, recibos o avisos) */
const puedoVer=c=>!!c&&(esDeCuenta(c,yo().id)||!!SES.local);
const pagoVisible=p=>{const c=porId('cuentas',p.cuentaId);return!c||puedoVer(c)};
function visibles(){return vivos('cuentas').filter(puedoVer)}
/* un aviso se ve si no lo ocultaste y su cuenta no fue eliminada (al Deshacer la cuenta, vuelven) */
const deCuentaBorrada=a=>{if(!a.cuentaId)return false;const c=porId('cuentas',a.cuentaId);return!!(c&&c.borrado)};
function avisosVisibles(){const me=yo().id;return vivos('avisos').filter(a=>(!a.privado||a.pid===me)&&(!Array.isArray(a.para)||!a.para.length||a.para.includes(me)||a.pid===me)&&!(a.ocultos||[]).includes(me)&&!deCuentaBorrada(a)&&avisoDeCuentaVisible(a))}
function avisoDeCuentaVisible(a){if(!a.cuentaId)return true;const c=porId('cuentas',a.cuentaId);return!c||puedoVer(c)}
function avisosNuevos(){if(!DB)return 0;return avisosVisibles().filter(a=>a.pid!==yo().id&&!a.privado&&!LEIDOS[a.id]).length}

/* indicador de sincronización (como la señal del celular): ✓ todo en la nube · ⏳ N por subir · nube tachada sin internet */
function estadoSync(){const n=Object.keys(COLA).length;if(!navigator.onLine)return{k:'off',n,t:n?n+'':'',l:'Sin internet'+(n?': '+n+' cambio(s) esperando para subir':'. Lo que hagas se guarda en el celular')};
  if(n)return{k:'cola',n,t:n+'',l:n+' cambio(s) por subir a la nube'};return{k:'ok',n,t:'',l:'Todo guardado en la nube'}}
const IC_SYNC={ok:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10a4 4 0 0 1-1 7.9z"/><path d="M9.5 13.5l2 2 3.5-3.8"/></svg>',
  cola:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10a4 4 0 0 1-1 7.9z"/><path d="M12 16v-5M9.8 13l2.2-2.2 2.2 2.2"/></svg>',
  off:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 9 8.2M12.5 6.1A6 6 0 0 1 18 10a4 4 0 0 1 1.9 7.4M3 3l18 18"/></svg>'};
function indSync(){if(!SES||!DB||!enNube())return'';const e=estadoSync();return`<a class="sync-ind s-${e.k}" href="#ajustes/nube" aria-label="${esc(e.l)}" title="${esc(e.l)}">${IC_SYNC[e.k]}${e.t?`<b>${e.t}</b>`:''}</a>`}
let ultSync='';function pintarSync(){const el=document.querySelector('.sync-ind');if(!el)return;const h=indSync();if(h===ultSync)return;ultSync=h;const t=document.createElement('div');t.innerHTML=h;const n=t.firstElementChild;if(n){n.classList.add('cambia');el.replaceWith(n)}}

/* ---------- enrutador ---------- */
function rutaActual(){const h=location.hash.replace(/^#/,'')||'';const [v,...r]=h.split('/');return{v,arg:r.join('/')}}
let caminoSaltar=false,navAtras=false;const CAMINO=[location.hash];addEventListener('hashchange',()=>{const h=location.hash;if(caminoSaltar){caminoSaltar=false;return}if(CAMINO[CAMINO.length-2]===h){CAMINO.pop();navAtras=true}else CAMINO.push(h);if(CAMINO.length>50)CAMINO.shift()});
function ir(h){if(location.hash===h)render();else location.hash=h}
/* cambia de pantalla sin dejar la anterior en el historial (la flecha vuelve a donde venías) */
function irSin(h){if(location.hash===h)render();else{CAMINO.pop();CAMINO.push(h);caminoSaltar=true;location.replace(location.pathname+location.search+h)}}
window.addEventListener('hashchange',()=>render());
/* las animaciones de entrada (#app.anim) se quitan al terminar: si no, cada refresco de la sincronización las repetía y la pantalla parpadeaba */
let ultimoHtml='',animTimer=0,enRefresco=false;
function render({suave}={}){
  aplicarTema();
  let {v,arg}=rutaActual();
  const entrada=['bienvenida','entrar','crear','invitado'];
  if(!SES||!DB){if(!entrada.includes(v))v='bienvenida'}
  else if(!CFG.accesoListo)v='acceso';
  else if(entrada.includes(v)||!v||!VISTAS[v])v='inicio';
  const clave=v+'/'+arg;let anim='';if(clave!==vistaActual){const TAB=['inicio','calendario','buscar','resumen','avisos'];const va=(vistaActual||'').split('/')[0];
    anim=TAB.includes(v)&&TAB.includes(va)?(TAB.indexOf(v)>TAB.indexOf(va)?'izq':'der'):(navAtras?'atras':'adelante');navAtras=false;F={};vistaActual=clave;window.scrollTo(0,0);
    if(v==='inicio'&&MES_NUEVA){const m=MES_NUEVA;MES_NUEVA=null;F.mes=m.mes;setTimeout(()=>{if(rutaActual().v!=='inicio')return;const h=hoja(`<h3>📅 Cuenta guardada en ${esc(ymNombre(m.mes))}</h3><p class="hint" style="font-size:.9rem">${esc(m.nombre)}${m.limite?' vence el '+esc(fDia(m.limite))+'.':'.'}</p><button class="btn p" id="hSi">Entendido</button>`);h.querySelector('#hSi').onclick=()=>cerrarHoja()},350)}
    if(BORR_PEND&&location.hash===BORR_PEND.h){Object.assign(F,BORR_PEND.F);const auto=BORR_PEND.auto;BORR_PEND=null;setTimeout(()=>toast(auto?'Recuperé lo que llevabas escrito':'Sigue donde quedaste'),300)}}
  const html=VISTAS[v](arg)+(SES&&DB&&CFG.accesoListo&&!entrada.includes(v)&&v!=='acceso'?lateral(v):'');const ap=$('#app');
  /* refresco suave (sincronización en segundo plano): solo se tocan los pedazos que cambiaron, sin repetir animaciones ni recargar fotos */
  if(suave&&!anim){if(html===ultimoHtml)return;morph(ap,html);ultimoHtml=html;enRefresco=true;try{const post=POST[v];if(post)post(arg)}finally{enRefresco=false}return}
  ap.innerHTML=html;ultimoHtml=html;
  if(anim){ap.dataset.anim=anim;ap.classList.remove('anim');void ap.offsetWidth;ap.classList.add('anim');clearTimeout(animTimer);animTimer=setTimeout(()=>ap.classList.remove('anim'),800)}
  const post=POST[v];if(post)post(arg);if(v==='nueva'||v==='pagar')guardarBorradorPronto();
  document.title=(v==='inicio'?'':cap(v)+' · ')+'Cuentas Claras';}
/* ===== borrador: lo que llevas escrito en Nueva/Editar cuenta o Registrar pago se guarda en el celular.
   Si la app se cierra o se recarga (por ejemplo al salir un momento), al volver ofrece "Continuar donde quedaste" ===== */
let BORR_PEND=null,borrT=0;
const esFormBorrador=h=>/^#(nueva|pagar)(\/|$)/.test(h||'');
/* un formulario o una hoja abierta: no recargar ni instalar actualizaciones (se perdería lo escrito) */
function formAbierto(){return/^#(nueva|pagar|elegir|subir|importar|ajustes\/excel)/.test(location.hash)||!!document.querySelector('.sheet,#pdfFull,.guia,.selpop,.toast.deshacer')}
function datosBorrador(){const o={};Object.keys(F).forEach(k=>{const v=F[k];if(v instanceof Blob||typeof v==='function'||k==='reciboIA')return;o[k]=v});return JSON.parse(JSON.stringify(o))}
function guardarBorrador(){const h=location.hash;if(!esFormBorrador(h))return;const con=/^#nueva/.test(h)?!!(F.nombre||F.valor):!!(F.valorTocado||F.fechaPago);
  if(!con){const b=store.get('cc-borrador');if(b&&b.h===h)store.del('cc-borrador');return}
  const c=/^#pagar\/(.+)/.exec(h);const cu=c&&porId('cuentas',c[1]);
  store.set('cc-borrador',{h,F:datosBorrador(),t:Date.now(),tipo:/^#nueva\/./.test(h)?'editar':/^#nueva/.test(h)?'nueva':'pago',nombre:F.nombre||(cu&&cu.nombre)||''})}
function guardarBorradorPronto(){clearTimeout(borrT);borrT=setTimeout(guardarBorrador,400)}
function leerBorrador(){const b=store.get('cc-borrador');if(!b||!b.h||Date.now()-(b.t||0)>2*864e5){if(b)store.del('cc-borrador');return null}return b}
/* si saliste del formulario tú (Guardar, Cancelar o atrás), el borrador ya no hace falta */
addEventListener('hashchange',e=>{const de='#'+String(e.oldURL||'').split('#')[1];if(esFormBorrador(de)&&location.hash!==de){clearTimeout(borrT);const b=store.get('cc-borrador');if(b&&b.h===de){store.del('cc-borrador');if(document.querySelector('.borr'))render()}}});
/* al abrir la app en el mismo formulario (se recargó), lo recupera solo */
{const b=leerBorrador();if(b&&location.hash===b.h)BORR_PEND=Object.assign({},b,{auto:true})}
function bannerBorrador(){const b=leerBorrador();if(!b||location.hash===b.h)return'';const que=b.tipo==='pago'?'un pago a medio registrar':b.tipo==='editar'?'cambios sin guardar':'una cuenta a medio llenar';
  return`<div class="msg w borr"><span>📝 Tenías ${que}${b.nombre?': <b>'+esc(b.nombre)+'</b>':''}.</span><div class="row2" style="margin-top:6px"><button class="btn p sm" data-act="borrSeguir">Continuar donde quedaste</button><button class="btn o sm" data-act="borrQuitar">Descartar</button></div></div>`}
function refrescar(){if(swipeAbierto||document.querySelector('.guia'))return;const {v}=rutaActual();if(['nueva','pagar','elegir','subir','importar','importarPagos','ajustes','entrar','crear','invitado','acceso','recibo'].includes(v))return;render({suave:true})}
/* cambia el DOM actual por el nuevo nodo por nodo: lo que no cambió se queda quieto (sin parpadeo) */
function morph(el,html){const t=document.createElement(el.tagName);t.innerHTML=html;morphHijos(el,t)}
function morphHijos(a,b){const ak=[...a.childNodes],bk=[...b.childNodes];
  for(let i=0;i<Math.max(ak.length,bk.length);i++){const x=ak[i],y=bk[i];if(!x)a.appendChild(y);else if(!y)x.remove();else morphNodo(x,y)}}
function morphNodo(x,y){if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName){x.replaceWith(y);return}
  if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;return}
  if(x.__miniatura&&x.getAttribute('data-thumb')===y.getAttribute('data-thumb'))return; /* miniatura ya dibujada */
  for(const at of [...x.attributes])if(!y.hasAttribute(at.name))x.removeAttribute(at.name);
  for(const at of [...y.attributes])if(x.getAttribute(at.name)!==at.value)x.setAttribute(at.name,at.value);
  if(x.nodeName==='INPUT'||x.nodeName==='TEXTAREA'||x.nodeName==='SELECT'){if(document.activeElement!==x&&x.value!==y.value&&x.type!=='file')x.value=y.value;return}
  morphHijos(x,y)}
function aplicarTema(){const t=CFG.tema==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):CFG.tema==='oscuro'?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.setProperty('--fs',CFG.letra+'px');const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#0F2E24':'#17604A'}

/* ---------- eventos (delegados) ---------- */
const ACT={};
/* efecto al tocar: teclas del PIN (se ilumina dentro de su círculo) y círculos de perfil */
document.addEventListener('pointerdown',e=>{const k=e.target.closest('.pad button,.av,.ini.ico');if(!k)return;k.classList.remove('toque');void k.offsetWidth;k.classList.add('toque');setTimeout(()=>k.classList.remove('toque'),450)},{passive:true});
ACT.escanearQR=async()=>{
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('Este navegador no deja usar la cámara. Escribe el código.');
  const h=hoja(`<h3>Escanea el QR de invitación</h3><div class="scan"><video id="qrVid" playsinline muted></video><div class="marco"></div></div><p class="hint" id="qrMsg">Apunta la cámara al QR que te muestra la otra persona.</p><button class="btn o" id="qrNo">Cancelar</button>`);
  h.querySelector('#qrNo').onclick=()=>{pararEscaneo();cerrarHoja()};
  try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});escaneo={stream,vivo:true};
    const v=h.querySelector('#qrVid');v.srcObject=stream;await v.play();
    let det=null;if('BarcodeDetector' in window){try{if((await BarcodeDetector.getSupportedFormats()).includes('qr_code'))det=new BarcodeDetector({formats:['qr_code']})}catch(e){}}
    if(!det)await cargarJsQR();
    const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
    const paso=async()=>{if(!escaneo||!escaneo.vivo)return;let txt='';
      try{if(det){const r=await det.detect(v);if(r[0])txt=r[0].rawValue}else if(v.videoWidth){const w=Math.min(640,v.videoWidth),hh=Math.round(v.videoHeight*w/v.videoWidth);cv.width=w;cv.height=hh;cx.drawImage(v,0,0,w,hh);const r=jsQR(cx.getImageData(0,0,w,hh).data,w,hh);if(r)txt=r.data}}catch(e){}
      const cod=codigoDeQR(txt);
      if(cod){pararEscaneo();cerrarHoja();F.codigo=cod;render();toast('Código leído: '+cod);return}
      if(txt){const m=$('#qrMsg');if(m)m.textContent='Ese QR no es una invitación de Cuentas Claras.'}
      setTimeout(paso,250)};paso()}
  catch(e){pararEscaneo();cerrarHoja();toast('No se pudo abrir la cámara. Revisa el permiso o escribe el código.')}};
ACT.irSin=a=>irSin(a.dataset.h);
ACT.ladoAbrir=()=>{ladoAbierto=true;render()};ACT.ladoCerrar=()=>{const l=document.querySelector('.lado');const f=document.querySelector('.lado-fondo');if(l&&!matchMedia('(prefers-reduced-motion: reduce)').matches){l.classList.add('sale');if(f)f.classList.add('sale');setTimeout(()=>{ladoAbierto=false;render()},190)}else{ladoAbierto=false;render()}};ACT.ladoIr=a=>{ladoAbierto=false;if(location.hash===a.dataset.h)render();else ir(a.dataset.h)};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-back]');if(b&&history.length>1&&b.dataset.back!=='no'){e.preventDefault();history.back();return}
  const a=e.target.closest('[data-act]');if(a&&ACT[a.dataset.act]){e.preventDefault();ACT[a.dataset.act](a,e)}
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();if(g.dataset.swipe&&swipeHecho)return;ir(g.dataset.go)}});
document.addEventListener('input',e=>{const el=e.target.closest('[data-f]');if(!el)return;
  /* campos de plata: $ y puntos de miles mientras se escribe */
  if(el.dataset.money!==undefined||el.dataset.pct!==undefined){const peg=pegadoDe(el,e);
    if(el.dataset.money!==undefined){if(peg!==null){const n=money(peg);el.value=n?fmt(n):''}else plataEscrita(el,e)}
    else{if(peg!==null){const n=pctDe(peg);el.value=n?n.toFixed(2).replace('.',','):''}else pctEscrita(el)}
    el._prev=el.value;try{el.setSelectionRange(el.value.length,el.value.length)}catch(_){}}F[el.dataset.f]=el.type==='checkbox'?el.checked:el.value;if(el.dataset.live&&LIVE[el.dataset.live])LIVE[el.dataset.live](el);if(esFormBorrador(location.hash))guardarBorradorPronto()});
const LIVE={};
/* pegar valores (Jei, 23 dic: "Empieza"): si entra más de un carácter de golpe (el teclado del celular a veces manda lo pegado como si se
   escribiera), se toma como pegado y se lee el número entero. Devuelve el texto pegado o null si es escritura normal */
function pegadoDe(el,e){const t=e&&e.inputType||'',ant=el._prev!=null?el._prev:(el.defaultValue||''),v=el.value;
  const es=/^insertFrom(Paste|Drop)$/.test(t)||t==='insertReplacementText'||v.length-ant.length>1;if(!es||!v.replace(/\D/g,''))return null;
  return ant&&v.startsWith(ant)&&v.length>ant.length?v.slice(ant.length):v}
/* tasa pegada: "23.88%" o "23,88" → 23,88; "24%" → 24. Con punto y coma, el último es el decimal */
function pctDe(v){let s=String(v||'').replace(/[^\d.,]/g,'');const k=Math.max(s.lastIndexOf('.'),s.lastIndexOf(','));if(k>=0)s=s.slice(0,k).replace(/[.,]/g,'')+'.'+s.slice(k+1).replace(/[.,]/g,'');const n=parseFloat(s)||0;return n>0?Math.min(999.99,Math.round(n*100)/100):0}
/* tasas de interés como un cajero (Jei, 23 dic: "Empieza"): siempre 2 decimales y la coma se corre sola. 1 → 0,01 · 19 → 0,19 · 199 → 1,99 */
function pctEscrita(el){const d=el.value.replace(/\D/g,'').replace(/^0+/,'').slice(0,5);el.value=d?(+d/100).toFixed(2).replace('.',','):''}
document.addEventListener('change',e=>{const el=e.target.closest('input[type=checkbox][data-f]');if(!el||F[el.dataset.f]===el.checked)return;F[el.dataset.f]=el.checked;if(el.dataset.live&&LIVE[el.dataset.live])LIVE[el.dataset.live](el)});
/* campo de plata mientras se escribe: "$ 54.876" y, si escribes coma (o punto al final, según el teclado), hasta 2 centavos: "$ 54.876,33".
   Lo pegado se lee entero: "54.876,33" o "54,876.33" */
function plataEscrita(el,e){let v=el.value;
  if(e&&e.inputType==='insertFromPaste'){const n=money(v);el.value=n?fmt(n):'';return}
  v=v.replace(/\.$/,',');const i=v.indexOf(',');
  const ent=(i<0?v:v.slice(0,i)).replace(/\D/g,'').replace(/^0+(?=\d)/,''),dec=i<0?null:v.slice(i+1).replace(/\D/g,'').slice(0,2);
  if(!ent&&dec===null){el.value='';return}
  el.value='$ '+(ent||'0').replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(dec===null?'':','+dec)}

const VISTAS={},POST={};

/* =================== ENTRADA =================== */
VISTAS.bienvenida=()=>`<div class="hero">
  <div class="logo" aria-hidden="true">$</div>
  <div><h1>Cuentas Claras</h1><p style="margin:8px 0 0;opacity:.9">Las cuentas de la casa, claras entre los dos.</p></div>
  <ul><li>Cada uno ve qué está pagado y qué falta</li><li>Avisos cuando el otro paga</li><li>Recibos guardados en la nube</li></ul>
  <div style="flex:1"></div>
  <a class="btn m" href="#entrar">Iniciar sesión</a>
  <a class="btn o" href="#crear">Crear cuenta</a>
  <button class="lnk" data-go="#invitado">Me invitaron: tengo un código</button>
</div>`;
let codigoPendiente='';
function vLogin(modo){
  if(codigoPendiente&&modo==='invitado'){F.codigo=codigoPendiente;codigoPendiente=''}
  const t={entrar:'Iniciar sesión',crear:'Crear cuenta',invitado:'Entrar con código de invitación'}[modo];
  const nube=!!nubeUrl();
  return`${bar(t,'#bienvenida')}<form class="form" id="fLogin" autocomplete="on" novalidate>
  ${modo!=='entrar'?`<div><label class="l" for="lNom">Tu nombre</label><input class="in" id="lNom" data-f="nombre" autocomplete="given-name" required value="${esc(F.nombre||'')}"></div>`:''}
  <div><label class="l" for="lMail">Correo</label><input class="in" id="lMail" type="email" data-f="correo" autocomplete="email" inputmode="email" required value="${esc(F.correo||'')}"></div>
  <div><label class="l" for="lPw">Contraseña</label><input class="in" id="lPw" type="password" data-f="clave" autocomplete="${modo==='entrar'?'current-password':'new-password'}" required minlength="8">${modo!=='entrar'?'<p class="hint" style="margin-top:6px">Mínimo 8 caracteres.</p>':''}</div>
  ${modo==='entrar'?'<button type="button" class="btn o sm" data-act="olvide" style="align-self:flex-start">¿Olvidaste tu contraseña?</button>':''}
  ${modo!=='crear'?`<div><label class="l" for="lCod">Código de invitación ${modo==='entrar'?'(solo si te invitaron)':''}</label><div class="cod-row"><input class="in" id="lCod" data-f="codigo" autocomplete="off" autocapitalize="characters" value="${esc(F.codigo||'')}"><button type="button" class="btn o" data-act="escanearQR" style="width:auto;padding:0 14px" aria-label="Escanear código QR">📷 QR</button></div>${modo==='invitado'?'<p class="hint" style="margin-top:6px">Escribe el código o toca 📷 QR y apunta la cámara al QR que te muestra la otra persona.</p>':''}</div>`:''}
  ${!nube?`<p class="msg w">Esta app aún no está conectada a la nube: tus datos quedan solo en este celular. ${modo==='invitado'?'Para usar un código de invitación primero hay que conectar la nube.':''}</p>`:''}
  <button class="btn p" type="submit" id="lGo">${modo==='crear'?'Crear cuenta':'Entrar'}</button>
  ${modo==='entrar'&&CFG.pin&&store.get('cc-ses-guardada')?'<button type="button" class="btn o" data-act="entrarPin">Entrar con PIN o huella</button>':''}
</form>`}
VISTAS.entrar=()=>vLogin('entrar');VISTAS.crear=()=>vLogin('crear');VISTAS.invitado=()=>vLogin('invitado');
const postLogin=modo=>()=>{$('#fLogin').onsubmit=async e=>{e.preventDefault();
  const correo=norm(F.correo||''),clave=F.clave||'',nombre=(F.nombre||'').trim(),codigo=(F.codigo||'').trim().toUpperCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo))return toast('Escribe un correo válido.');
  if(clave.length<8)return toast('La contraseña debe tener mínimo 8 caracteres.');
  if(modo!=='entrar'&&!nombre)return toast('Escribe tu nombre.');
  const btn=$('#lGo');btn.disabled=true;btn.innerHTML='<span class="spin"></span>';
  try{
    if(nubeUrl()){
      const acc=modo==='entrar'?(codigo?'unirse':'entrar'):modo==='crear'?'registrar':'unirse';
      const j=await api(acc,{correo,clave,nombre,codigo});
      SES={correo,nombre:j.nombre,pid:j.pid,token:j.token,local:false};store.set('cc-ses',SES);
      DB=nuevoDB(j.hogar.personas);DB.hogar=j.hogar;COLA={};store.set('cc-cola',COLA);CFG.ultimoSync=0;saveCfg();saveDB();
      await sincronizar({forzar:true});
    }else{
      if(modo==='invitado'){toast('Para usar un código de invitación primero hay que conectar la nube.');return}
      const loc=store.get('cc-local-cuenta');
      if(modo==='entrar'){
        if(!loc||loc.correo!==correo){toast('No hay una cuenta con ese correo en este celular.');return}
        if(await hashClave(clave,loc.sal)!==loc.hash){toast('La contraseña no coincide.');return}
        SES={correo,nombre:loc.nombre,pid:loc.pid,local:true};if(!DB)DB=store.get('cc-db')||nuevoDB([{id:loc.pid,nombre:loc.nombre},{id:uid(),nombre:'Persona B'}]);
      }else{
        if(loc&&store.get('cc-db')&&!(await confirmar('Ya hay una cuenta en este celular','Si creas otra, se reemplaza la de <b>'+esc(loc.correo)+'</b> y sus datos de este celular.','Crear cuenta nueva',{peligro:true})))return;
        const pid=uid(),sal=uid();SES={correo,nombre,pid,local:true};
        store.set('cc-local-cuenta',{correo,nombre,pid,sal,hash:await hashClave(clave,sal)});
        DB=nuevoDB([{id:pid,nombre,correo},{id:uid(),nombre:'Persona B'}]);await idb.clear().catch(()=>{});
      }
      store.set('cc-ses',SES);saveDB();
    }
    store.set('cc-ses-guardada',1);sessionStorage.setItem('cc-ok','1');
    ir(CFG.accesoListo?'#inicio':'#acceso');
  }catch(err){toast(errorTexto(err))}
  finally{if(document.body.contains(btn)){btn.disabled=false;btn.textContent=modo==='crear'?'Crear cuenta':'Entrar'}}}};
POST.entrar=postLogin('entrar');POST.crear=postLogin('crear');POST.invitado=postLogin('invitado');
function errorTexto(e){const m={'sin-nube':'La app no está conectada a la nube.','credenciales':'El correo o la contraseña no coinciden.','existe':'Ya hay una cuenta con ese correo. Inicia sesión.','codigo':'El código de invitación no es válido.','lleno':'Ese hogar aún no acepta más de dos personas: falta actualizar el Cerebro a la versión 2.8.0.','bloqueo':'Demasiados intentos. Espera 10 minutos.','codigo-recuperar':'El código no es válido o ya venció.','otro-hogar':'Ya compartes cuentas con otras personas. Para unirte a otro hogar, primero sal del tuyo: Menú › Salir de este hogar.','solo':'Eres la única persona de este hogar: no hay de dónde salir.','accion':'Esta opción necesita el Cerebro 2.9.0: falta pegarlo y publicar Nueva versión.'};
  if(e.name==='AbortError')return'La nube tardó demasiado. Revisa tu internet e intenta otra vez.';
  if(e instanceof TypeError)return'Sin conexión con la nube. Revisa tu internet.';return m[e.message]||('No se pudo completar: '+e.message)}
ACT.olvide=()=>{
  if(!nubeUrl()){hoja(`<h3>¿Olvidaste tu contraseña?</h3><p class="hint" style="font-size:.9rem">Como esta app aún no está conectada a la nube, la contraseña solo está en este celular y no se puede recuperar por correo. Puedes crear una cuenta nueva (los datos de este celular se reemplazan) o restaurar una copia de seguridad después.</p><button class="btn p" data-act="cerrarHoja">Entendido</button>`);return}
  const s=hoja(`<h3>Recuperar contraseña</h3><p class="hint" style="font-size:.9rem">Te enviamos un código a tu correo.</p><label class="l" for="rMail">Correo</label><input class="in" id="rMail" type="email" value="${esc(F.correo||'')}"><button class="btn p" id="rEnv">Enviarme el código</button>
   <div id="rPaso2" hidden style="display:flex;flex-direction:column;gap:10px"><label class="l" for="rCod">Código que te llegó</label><input class="in" id="rCod" inputmode="numeric" autocomplete="one-time-code"><label class="l" for="rPw">Contraseña nueva</label><input class="in" id="rPw" type="password" autocomplete="new-password"><button class="btn p" id="rOk">Cambiar contraseña</button></div>
   <button class="btn o" data-act="cerrarHoja">Cancelar</button>`);
  s.querySelector('#rPaso2').hidden=true;s.querySelector('#rPaso2').style.display='none';
  s.querySelector('#rEnv').onclick=async()=>{try{await api('recuperar',{correo:norm(s.querySelector('#rMail').value)});toast('Si el correo está registrado, te llegará un código.');const p=s.querySelector('#rPaso2');p.hidden=false;p.style.display='flex'}catch(e){toast(errorTexto(e))}};
  s.querySelector('#rOk').onclick=async()=>{const pw=s.querySelector('#rPw').value;if(pw.length<8)return toast('Mínimo 8 caracteres.');try{await api('restablecer',{correo:norm(s.querySelector('#rMail').value),codigo:s.querySelector('#rCod').value.trim(),clave:pw});cerrarHoja();toast('Listo: ya puedes entrar con tu contraseña nueva.')}catch(e){toast(errorTexto(e))}}};
ACT.cerrarHoja=()=>cerrarHoja();
ACT.entrarPin=()=>{const s=store.get('cc-ses-ultima');if(s){SES=s;store.set('cc-ses',SES);DB=store.get('cc-db');sessionStorage.removeItem('cc-ok');ir('#inicio');bloquear()}};

/* ---------- elegir acceso (correo, PIN, huella) ---------- */
VISTAS.acceso=()=>{
  if(F.pin===undefined){F.pin=!!CFG.pin;F.huella=!!CFG.huella}
  const o=(k,t,s,on,dis)=>`<button type="button" class="opt ${on?'on':''}" data-act="accTog" data-k="${k}" ${dis?'disabled style="opacity:.5"':''} aria-pressed="${on}"><span class="radio" style="border-radius:6px"></span><span style="flex:1"><b>${t}</b><br><span class="small">${s}</span></span></button>`;
  const pide=['correo y contraseña (si cierras sesión)'];if(F.pin)pide.unshift('PIN de 4 dígitos');if(F.huella)pide.unshift('huella');
  return`<div class="form" style="padding-top:calc(30px + env(safe-area-inset-top))"><h2 style="margin:0">¿Cómo quieres entrar la próxima vez?</h2>
  <p class="hint" style="font-size:.9rem">Puedes activar una, dos o todas. Si la huella falla, te pide el PIN; si olvidas el PIN, entras con tu correo.</p>
  ${o('correo','Correo y contraseña','Siempre activo',true,true)}
  ${o('pin','PIN de 4 dígitos','Rápido y privado: queda cifrado solo en este celular',F.pin)}
  ${o('huella','Huella','Usa la huella o el rostro guardados en tu celular'+(F.sinHuella?' · este celular o navegador no lo permite':''),F.huella,F.sinHuella)}
  <div class="msg"><b>Al abrir la app te pedirá:</b><span>${esc(pide.length>1?pide.slice(0,-1).join(' o ')+(F.pin||F.huella?'':''):'')}${F.pin||F.huella?'':'nada: entra directo (tu sesión queda abierta)'}</span></div>
  <button class="btn p" data-act="accOk">${F.pin||F.huella?'Configurar y entrar':'Entrar'}</button></div>`};
POST.acceso=async()=>{if(F.sinHuella===undefined){F.sinHuella=!(await huellaPosible());if(F.sinHuella){F.huella=false;render()}}};
ACT.accTog=a=>{const k=a.dataset.k;if(k==='correo')return;F[k]=!F[k];render()};
ACT.accOk=async()=>{
  if(F.pin&&!CFG.pin){const pin=await pedirPinNuevo();if(!pin)return;CFG.sal=uid();CFG.pin=await hashClave(pin,CFG.sal)}
  if(!F.pin){CFG.pin=null}
  if(F.huella&&!CFG.huella){try{CFG.huella=await crearHuella()}catch(e){toast('No se pudo registrar la huella. Puedes activarla después en Seguridad.')}}
  if(!F.huella)CFG.huella=null;
  CFG.accesoListo=true;saveCfg();store.set('cc-ses-ultima',SES);sessionStorage.setItem('cc-ok','1');ir('#inicio')};
function pedirPinNuevo(){return new Promise(ok=>{let p1=null;
  const pinta=(t,v)=>`<h3>${t}</h3><div class="dots" style="justify-content:center">${[0,1,2,3].map(i=>`<i style="border-color:var(--brand)" class="${i<v.length?'f':''}"></i>`).join('')}</div>`;
  let v='';const s=hoja(`<div id="pT">${pinta('Crea tu PIN de 4 dígitos','')}</div><input class="in" id="pIn" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" aria-label="PIN" style="text-align:center;letter-spacing:12px;font-size:1.4rem"><button class="btn o" id="pNo">Cancelar</button>`);
  s.querySelectorAll('.dots i.f').forEach(i=>i.style.background='var(--brand)');
  const inp=s.querySelector('#pIn');inp.focus();
  inp.oninput=()=>{inp.value=inp.value.replace(/\D/g,'').slice(0,4);v=inp.value;
    if(v.length===4){if(!p1){p1=v;inp.value='';v='';s.querySelector('#pT').innerHTML=pinta('Escríbelo otra vez','')}else if(v===p1){cerrarHoja();ok(p1)}else{p1=null;inp.value='';v='';s.querySelector('#pT').innerHTML=pinta('No coinciden. Crea tu PIN otra vez','');toast('Los PIN no coinciden.')}}};
  s.querySelector('#pNo').onclick=()=>{cerrarHoja();ok(null)}})}

/* ---------- bloqueo con PIN o huella ---------- */
let pinBuf='',intentos=0;
function bloquear(){
  if(!SES||!CFG.accesoListo||(!CFG.pin&&!CFG.huella))return;if(sessionStorage.getItem('cc-ok'))return;
  const L=$('#lock');L.hidden=false;pinBuf='';
  L.innerHTML=`<div class="logo" aria-hidden="true">$</div><div style="display:flex;align-items:center;gap:10px"><span class="av avJ">${avIn(yo().id)}</span><b>${esc(yo().nombre)}</b></div>
   <h2 id="lkT" style="margin:6px 0 0;font-size:1.2rem">${CFG.pin?'Ingresa tu PIN':'Usa tu huella para entrar'}</h2>
   ${CFG.pin?`<div class="dots" id="lkD">${'<i></i>'.repeat(4)}</div><p id="lkM" role="status" style="min-height:20px;margin:0;font-size:.85rem"></p>
   <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="t" data-k="bio" ${CFG.huella?'':'disabled style="visibility:hidden"'} aria-label="Usar huella">${I.fp}</button><button data-k="0">0</button><button class="t" data-k="del">Borrar</button></div>`:`<button class="ib" style="width:96px;height:96px;color:#fff" data-k="bio" aria-label="Usar huella">${I.fp}</button><p id="lkM" role="status" style="margin:0;font-size:.85rem">Toca la huella para entrar</p>`}
   <div style="flex:1"></div><button class="lnk" style="background:transparent;border:0;color:#fff;text-decoration:underline;min-height:44px;cursor:pointer" data-k="correo">Entrar con correo</button>`;
  L.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;
    if(k==='bio'){try{await pedirHuella();desbloquear()}catch(_){$('#lkM').textContent=CFG.pin?'No se reconoció la huella; usa tu PIN.':'No se reconoció la huella.'}return}
    if(k==='correo'){entrarConCorreo();return}
    if(k==='del'){pinBuf=pinBuf.slice(0,-1)}else if(pinBuf.length<4)pinBuf+=k;
    $('#lkD').innerHTML=[0,1,2,3].map(i=>`<i class="${i<pinBuf.length?'f':''}"></i>`).join('');
    if(pinBuf.length===4){const ok=await hashClave(pinBuf,CFG.sal)===CFG.pin;if(ok)desbloquear();else{intentos++;pinBuf='';$('#lkM').textContent=intentos>=5?'Demasiados intentos: entra con tu correo.':'PIN incorrecto';$('#lkD').innerHTML='<i></i>'.repeat(4);if(intentos>=5)entrarConCorreo()}}};
  if(CFG.huella){const ir=()=>{if($('#splash')){setTimeout(ir,250);return}if(!$('#lock').hidden&&document.visibilityState==='visible')pedirHuella().then(desbloquear).catch(()=>{})};setTimeout(ir,300)}}
/* desbloquear con transición: el candado se agranda y se desvanece mientras la app aparece (sin corte brusco) */
function desbloquear(){sessionStorage.setItem('cc-ok','1');intentos=0;const L=$('#lock');if(L.classList.contains('sale'))return;
  const fin=()=>{L.hidden=true;L.innerHTML='';L.classList.remove('sale');document.getElementById('app').classList.remove('entra')};
  const ap=document.getElementById('app');ap.classList.remove('entra');void ap.offsetWidth;ap.classList.add('entra');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)fin();else{L.classList.add('sale');setTimeout(fin,460)}
  sincronizar()}
function entrarConCorreo(){const s=hoja(`<h3>Entrar con tu correo</h3><p class="hint">${esc(SES.correo)}</p><label class="l" for="ecPw">Contraseña</label><input class="in" id="ecPw" type="password" autocomplete="current-password"><button class="btn p" id="ecOk">Entrar</button><button class="btn o" data-act="cerrarHoja">Cancelar</button>`);
  s.style.zIndex=70;s.querySelector('#ecOk').onclick=async()=>{const pw=s.querySelector('#ecPw').value;
    try{if(SES.local){const loc=store.get('cc-local-cuenta');if(!loc||await hashClave(pw,loc.sal)!==loc.hash)return toast('La contraseña no coincide.')}
      else{const j=await api('entrar',{correo:SES.correo,clave:pw});SES.token=j.token;store.set('cc-ses',SES)}
      cerrarHoja();desbloquear()}catch(e){toast(errorTexto(e))}}}
/* si la app se recargó en segundo plano (actualización), cuenta desde que saliste: el PIN se pide igual que siempre */
let ocultoDesde=document.hidden?(+sessionStorage.getItem('cc-oculto')||Date.now()):0;
document.addEventListener('visibilitychange',()=>{if(document.hidden){ocultoDesde=Date.now();try{sessionStorage.setItem('cc-oculto',String(ocultoDesde))}catch(e){}if(esFormBorrador(location.hash)){clearTimeout(borrT);guardarBorrador()}if(webNueva&&!formAbierto())location.reload()}else{if(ocultoDesde&&Date.now()-ocultoDesde>3*60e3){sessionStorage.removeItem('cc-ok');bloquear()}try{sessionStorage.removeItem('cc-oculto')}catch(e){}sincronizar();revisarRecordatorios();revisarVersionWeb()}});
/* app web (navegador): si se publicó una versión nueva, se recarga sola la próxima vez que salgas de la app */
let webNueva=false,webVisto=0;
setInterval(()=>{if(!document.hidden)revisarVersionWeb()},60e3); /* con la página en pantalla revisa cada 5 min */
async function revisarVersionWeb(){if(typeof NATIVO!=='undefined'&&NATIVO||webNueva||!navigator.onLine||Date.now()-webVisto<5*60e3)return;webVisto=Date.now();
  try{const t=await(await fetch('core.js?t='+Date.now(),{cache:'no-store'})).text();const mv=t.match(/const VERSION\s*=\s*'([\d.]+)'\s*,\s*ARREGLO\s*=\s*(\d+)/);if(!mv)return;
    const pt=(v,a)=>{const p=String(v).split('.').map(n=>+n||0);return((p[0]*100+(p[1]||0))*100+(p[2]||0))*100+(+a||0)};
    if(pt(mv[1],mv[2])>pt(VERSION,ARREGLO)){webNueva=true;barraVersion(mv[1]+(+mv[2]?' revisión '+((t.match(/ARREGLO_TXT\s*=\s*(\d+)/)||[])[1]||mv[2]):''),()=>location.reload())}}catch(e){}}
/* aviso fijo arriba "Versión X lista" en cualquier pantalla. En Inicio (o Calendario, Resumen, Avisos, Menú) el botón dice
   "Actualizar ya"; en un formulario (Nueva cuenta, Pagar, Importar…) o con algo abierto dice "Ir a Inicio y actualizar"
   y antes avisa que lo que no se haya guardado en esa pantalla se pierde */
const PANT_FORM=['nueva','pagar','elegir','subir','importar','importarPagos','ajustes','recibo'];
const enFormulario=()=>PANT_FORM.includes(rutaActual().v);
const algoAbierto=()=>enFormulario()||!!document.querySelector('.sheet,#pdfFull,.guia');
let BARRA=null;
function barraVersion(v,aplicar){BARRA={v,aplicar};pintarBarra();if(!BARRA.reloj)BARRA.reloj=setInterval(pintarBarra,1000)}
window.barraVersion=barraVersion;
function pintarBarra(){if(!BARRA)return;let b=$('#ccUpd');
  if(!b){b=document.createElement('div');b.id='ccUpd';b.setAttribute('role','status');
    b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(8px + env(safe-area-inset-top));z-index:60;display:flex;align-items:center;gap:10px;background:#17604A;color:#fff;padding:6px 6px 6px 14px;border-radius:18px;font-size:.85rem;box-shadow:0 6px 20px rgba(0,0,0,.25);width:max-content;max-width:92vw';
    b.innerHTML='<span style="line-height:1.25"></span><button type="button" style="background:#E7B53C;color:#14213D;border:0;border-radius:999px;padding:6px 12px;font-weight:600;font-size:.85rem;white-space:nowrap;flex:none"></button>';
    b.querySelector('button').onclick=actualizarDesdeBarra;document.body.appendChild(b)}
  const ab=algoAbierto(),tx='Versión '+BARRA.v+' lista'+(ab?' · se instala en Inicio':''),bt=ab?'Ir a Inicio y actualizar':'Actualizar ya';
  if(b.querySelector('span').textContent!==tx)b.querySelector('span').textContent=tx;if(b.querySelector('button').textContent!==bt)b.querySelector('button').textContent=bt}
async function actualizarDesdeBarra(){if(!BARRA)return;
  if(algoAbierto()){const fm=enFormulario();
    const ok=await confirmar('¿Ir a Inicio y actualizar?',fm?'Estás en una pantalla con datos por llenar: <b>lo que no hayas guardado aquí se pierde</b>. Si prefieres, guarda primero y luego toca el botón otra vez.':'Se cierra lo que tienes abierto y la app se actualiza.',fm?'Salir sin guardar y actualizar':'Ir a Inicio y actualizar',{peligro:fm});
    if(!ok)return;cerrarHoja();cerrarPdfFull();document.querySelectorAll('.guia').forEach(g=>g.remove());if(location.hash!=='#inicio')location.hash='#inicio';await new Promise(r=>setTimeout(r,350))}
  toast('Actualizando a la versión '+BARRA.v+'…',4000);setTimeout(()=>BARRA.aplicar(),300)}

/* =================== INICIO =================== */
VISTAS.inicio=()=>{
  const mes=F.mes||ymHoy(),tab=F.tab||'todas',qui=!!CFG.vistaQui,hoyM=ymHoy();
  let cs=visibles().filter(c=>{const m=ym(c.limite||c.corte||hoyISO());if(m===mes)return true;if(mes===hoyM&&m<mes)return!calc(c).completo;return false});
  const xs=new Map(cs.map(c=>[c.id,calc(c)]));
  /* varias cuotas vencidas sin pagar de la misma cuenta: un solo renglón (la más reciente) con el total que se debe;
     así el número grande es lo que debes y el total de la quincena no cuenta doble */
  const agr=new Map();{const gs={};cs.forEach(c=>{const x=xs.get(c.id);if(c.serie&&x.k==='vencida')(gs[c.serie]=gs[c.serie]||[]).push(c)});
    Object.values(gs).filter(g=>g.length>1).forEach(g=>{g.sort((a,b)=>a.limite.localeCompare(b.limite)||String(a.id).localeCompare(String(b.id)));const rep=g[g.length-1],v=vencInfo(rep);
      if(!v||v.n<2)return;agr.set(rep.id,{total:v.total,n:v.n,iguales:g.every(o=>o.valor===rep.valor)});g.slice(0,-1).forEach(o=>agr.set(o.id,null))});
    cs=cs.filter(c=>agr.get(c.id)!==null)}
  const valorRenglon=c=>agr.get(c.id)?agr.get(c.id).total:c.valor;
  const n={venc:0,ac:0,pag:0};cs.forEach(c=>{const k=xs.get(c.id).k;if(k==='pagado')n.pag++;else if(k==='vencida')n.venc++;else if(k==='acerca')n.ac++});
  /* tocar un cuadro (Vencidas, Vencen pronto, Pagadas) deja solo esas cuentas; tocarlo otra vez las muestra todas */
  const est=F.est||'',okEst=k=>!est||(est==='pag'?k==='pagado':est==='ac'?k==='acerca':k==='vencida');
  let list=cs.filter(c=>(tab==='todas'||(tab==='comp'?c.compartida:!c.compartida))&&okEst(xs.get(c.id).k));
  const ordK={vencida:0,acerca:1,pendiente:2,pagado:3};
  list.sort((a,b)=>(qui?0:ordK[xs.get(a.id).k]-ordK[xs.get(b.id).k])||String(a.limite).localeCompare(String(b.limite)));
  const qcfg=DB.hogar.cfg||{q1d:1,q1h:15,q2d:16};
  const nombresQ={q1:`1.ª quincena · del ${qcfg.q1d} al ${qcfg.q1h}`,q2:`2.ª quincena · del ${qcfg.q2d} a fin de mes`,mes:'Mensuales'};
  let html='';
  const tarjeta=c=>{const x=xs.get(c.id);return`<div class="recw"><button class="recdel" data-act="borrarCuentaSw" data-id="${c.id}" tabindex="-1">Eliminar</button><button class="bill" data-go="#detalle/${c.id}" data-swipe="${c.id}" data-swdel="borrarCuentaSw" aria-label="${esc(c.nombre)}. Desliza a la izquierda para eliminar"><span class="ini ico">${iconoDe(c)}</span><span class="mid"><span class="nm">${esc(c.nombre)}</span><span class="small">${!qui&&quincenaDe(c)!=='mes'?`<span class="qtag">${quincenaDe(c)==='q1'?'1.ª':'2.ª'} quincena</span> `:''}${esc(subLinea(c,x,agr.get(c.id)))}</span></span><span class="right"><b style="font-size:.9rem">${fmt(valorRenglon(c))}</b>${descVigente(c,c.limite)?`<span class="small" title="Con descuento">🏷️ ${fmt(ahorroDesc(valorNormalDe(c),c.desc))} menos</span>`:''}${chip(x.k)}</span></button></div>`};
  if(qui){['q1','q2','mes'].forEach(q=>{const g=list.filter(c=>quincenaDe(c)===q);if(!g.length)return;html+=`<div class="ghead"><b>${nombresQ[q]}</b><span class="small">Total ${fmt(g.reduce((t,c)=>t+valorRenglon(c),0))}</span></div>`+g.map(tarjeta).join('')})}
  else html=list.map(tarjeta).join('');
  if(!list.length)html=`<div class="empty">${cs.length?(est?'No hay cuentas '+({venc:'vencidas',ac:'que venzan pronto',pag:'pagadas'})[est]+' aquí.<br><button class="lnk" data-act="filtroEst" data-k="'+est+'">Ver todas</button>':'No hay cuentas en este filtro.'):'Aún no hay cuentas en '+ymNombre(mes)+'.<br>Toca <b>+</b> para agregar la primera.'}</div>`;
  const ps=personas();
  return`<div class="top"><div class="line"><div><span style="font-size:.82rem;opacity:.85">Hola,</span><h1 style="margin:0;font-size:1.4rem">${esc(yo().nombre)}</h1></div>
   <div style="display:flex;align-items:center;gap:2px">${indSync()}${ps.map((p,i)=>`<a class="ib" href="#persona/${p.id}" aria-label="Ver lo que pagó ${esc(p.nombre)}"><span class="av av${colorDe(p.id)}">${avIn(p.id)}</span></a>`).join('')}<a class="ib" href="#menu" aria-label="Menú" style="color:#fff">${I.gear}</a></div></div>
   <div class="stats" role="group" aria-label="Filtrar por estado">${[['venc','Vencidas',n.venc],['ac','Vencen pronto',n.ac],['pag','Pagadas',n.pag]].map(([k,l,v])=>`<button type="button" class="${est===k?'on':''}${k==='venc'&&v?' rojo':''}" data-act="filtroEst" data-k="${k}" aria-pressed="${est===k}"><span>${l}</span><b>${v}</b>${est===k?'<i aria-hidden="true">✕</i>':''}</button>`).join('')}</div></div>
  <main>${bannerBorrador()}${bannerRespaldo()}
   <div class="line" style="margin:-4px 0 -6px"><button class="ib" data-act="mes" data-d="-1" aria-label="Mes anterior">${I.back}</button><b style="font-size:.95rem">${cap(ymNombre(mes))}</b><button class="ib" data-act="mes" data-d="1" aria-label="Mes siguiente" style="transform:scaleX(-1)">${I.back}</button></div>
   <div class="segc"><button class="${qui?'':'on'}" data-act="vistaQ" data-q="0">Mensual</button><button class="${qui?'on':''}" data-act="vistaQ" data-q="1">Por quincena</button></div>
   <div class="pills">${[['todas','Todas'],['comp','Compartidas'],['mias','Solo mías']].map(([k,l])=>`<button class="pill ${tab===k?'on':''}" data-act="tab" data-t="${k}">${l}</button>`).join('')}</div>
   ${list.length&&(CFG.asomos||0)<6?'<p class="deslz swhint"><i>‹</i> Desliza una cuenta a la izquierda para eliminarla</p>':''}${html}</main>
  <button class="fab" data-go="#nueva" aria-label="Agregar cuenta">${I.plus}</button>${tabs('inicio')}`};
/* Jei, 24 dic: lupa de Inicio. Busca por nombre o categoría en todos los meses; una fila por cuenta con su cuota más cercana
   (la primera sin pagar; si todas están pagadas, la última). Solo cuentas que puedes ver (las "Solo mía" de otro no salen) */
function resultadosBusqueda(q){const n=norm(String(q||'').trim());if(!n)return'<p class="hint" style="text-align:center;margin-top:24px">Escribe el nombre o la categoría de la cuenta.</p>';
  const gs={};visibles().forEach(c=>{if(!norm(c.nombre||'').includes(n)&&!norm(c.categoria||'').includes(n))return;(gs[c.serie||c.id]=gs[c.serie||c.id]||[]).push(c)});
  const ordK={vencida:0,acerca:1,pendiente:2,pagado:3};
  const fil=Object.values(gs).map(g=>{g.sort((a,b)=>String(a.limite||a.corte||'').localeCompare(String(b.limite||b.corte||'')));const c=g.find(o=>!calc(o).completo)||g[g.length-1];return{c,x:calc(c)}})
    .sort((a,b)=>ordK[a.x.k]-ordK[b.x.k]||String(a.c.nombre).localeCompare(String(b.c.nombre)));
  if(!fil.length)return`<div class="empty">No encontré cuentas con "${esc(String(q).trim())}".</div>`;
  return fil.map(({c,x})=>`<button class="bill" data-go="#detalle/${c.id}" aria-label="${esc(c.nombre)}"><span class="ini ico">${iconoDe(c)}</span><span class="mid"><span class="nm">${esc(c.nombre)}</span><span class="small">${esc(subLinea(c,x))}</span></span><span class="right"><b style="font-size:.9rem">${fmt(c.valor)}</b>${chip(x.k)}</span></button>`).join('')}
VISTAS.buscar=()=>`<div class="bar buscabar"><input class="in" id="bQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="Buscar cuenta…" aria-label="Buscar cuenta" data-f="q" data-live="buscar" value="${esc(F.q||'')}"><a class="ib" href="#inicio" data-back aria-label="Cerrar búsqueda">✕</a></div><main id="bRes">${resultadosBusqueda(F.q)}</main>${tabs('buscar')}`;
LIVE.buscar=el=>{const r=$('#bRes');if(r)r.innerHTML=resultadosBusqueda(el.value)};
POST.buscar=()=>{if(enRefresco)return;const i=$('#bQ');if(i){i.focus();try{i.setSelectionRange(i.value.length,i.value.length)}catch(_){}}};
ACT.mes=a=>{F.mes=ymAdd(F.mes||ymHoy(),+a.dataset.d);render()};
ACT.vistaQ=a=>{CFG.vistaQui=a.dataset.q==='1';saveCfg();render()};
ACT.tab=a=>{F.tab=a.dataset.t;render()};
ACT.filtroEst=a=>{F.est=F.est===a.dataset.k?'':a.dataset.k;render()};
function bannerRespaldo(){if(enNube()||!vivos('cuentas').length)return'';const l=store.get('cc-lastbk');const d=l?Math.floor((Date.now()-l)/864e5):null;if(d!==null&&d<CFG.bkfreq)return'';if((store.get('cc-bksnooze')||0)>Date.now())return'';
  return`<div class="bkbar" role="status"><span style="flex:1"><b>${d===null?'Aún no tienes una copia de seguridad':'Tu última copia fue hace '+d+' días'}</b><br>Tus datos están solo en este celular.</span><button class="btn m sm" data-act="respaldo">Descargar</button><button class="ib" data-act="bkLater" aria-label="Después">✕</button></div>`}
ACT.bkLater=()=>{store.set('cc-bksnooze',Date.now()+864e5);render()};

/* =================== DETALLE =================== */
function descPago(p,c){const n=esc(nombreDe(p.pid));const v=fmt(p.valor);
  if(p.tipo==='devolucion')return`${n} le devolvió ${v} a ${esc(nombreDe(p.para))} (su parte)`;
  if(p.tipo==='medias'){const ds=deudasDe(p).filter(d=>d&&d.valor);return`${n} pagó completo ${v}${ds.map(d=>' · '+esc(nombreDe(d.de))+' le debe '+fmt(d.valor)).join('')}`}
  if(p.tipo==='completo')return`${n} pagó completo ${v} · lo asumió todo`;
  if(p.tipo==='individual')return`${n} pagó ${v}`;
  const part=parte(c,p.pid);return`${n} aportó ${v}${p.valor>=part?' (su parte completa)':''}`}
const DIV={mitad:'Mitad y mitad',porc:'Porcentaje',una:'La paga una persona',fijo:'Valor fijo'};
const divNombre=(k,n)=>k==='mitad'&&n>2?'Partes iguales':DIV[k];
/* quiénes pueden aparecer como "¿Quién pagó?" en una cuenta */
const quienesPago=c=>c&&c.compartida?personas().filter(p=>entreDe(c).includes(p.id)):personas();
const esUna=c=>!!(c&&c.compartida&&c.division&&c.division.tipo==='una');
VISTAS.detalle=id=>{
  const c=porId('cuentas',id);if(!c||c.borrado)return bar('Cuenta')+'<main><div class="empty">Esta cuenta ya no existe.</div></main>';
  if(!puedoVer(c))return bar('Cuenta')+'<main><div class="empty">'+(c.compartida?'Esta cuenta se comparte entre '+esc(listaNombres(entreDe(c).map(nombreDe)))+' y no te incluye.':'Esta cuenta es solo de '+esc(nombreDe(c.duenio))+'.')+'</div></main>';
  const x=calc(c),ps=personas();
  let aportes='';
  if(esUna(c)){const q=c.division.quien,ots=entreDe(c).filter(id=>id!==q);
    aportes=`<div class="card"><div class="line"><b>Pagado</b><b>${fmt(Math.min(x.total,c.valor))} de ${fmt(c.valor)}</b></div><div class="prog"><i style="width:${Math.min(100,x.total/c.valor*100)}%"></i></div>
     <div class="line" style="gap:10px">${avatar(q)}<span style="flex:1">La paga solo <b>${esc(nombreDe(q))}</b>${q===yo().id?' (tú)':''}</span></div>
     <p class="hint" style="margin:0">${ots.length===1?esc(nombreDe(ots[0]))+(ots[0]===yo().id?' (tú)':'')+' la ve y recibe los avisos, pero no aporta ni debe nada.':ots.length?esc(listaNombres(ots.map(id=>nombreDe(id)+(id===yo().id?' (tú)':''))))+' la ven y reciben los avisos, pero no aportan ni deben nada.':'Nadie más la ve.'}</p>${x.resta&&!x.completo&&x.total?`<p class="hint">Faltan ${fmt(x.resta)}.</p>`:''}</div>`}
  else if(c.compartida){const ms=quienesPago(c);
    /* sin "le toca a" por persona: se ve lo pagado de la cuota, quién ha pagado y cuánto falta; las deudas solo salen si se anotó "a medias" */
    const quienes=ms.filter(p=>(x.ap[p.id]||0)>0);
    aportes=`<div class="card"><div class="line"><b>Pagado</b><b style="white-space:nowrap">${fmt(Math.min(x.total,c.valor))} de ${fmt(c.valor)}</b></div><div class="prog"><i style="width:${Math.min(100,c.valor?x.total/c.valor*100:0)}%"></i></div>
     <p class="hint">Compartida entre ${esc(listaNombres(ms.map(p=>p.nombre)))}. Al registrar el pago se elige quién pagó y si fue a medias o completo.</p>
     ${quienes.map(p=>`<div class="line" style="gap:10px">${avatar(p.id)}<span style="flex:1">${esc(p.nombre)} pagó</span><b>${fmt(x.ap[p.id])}</b></div>`).join('')}
     ${!x.completo&&x.resta?`<div class="line msg w" style="flex-direction:row"><span>Falta por pagar</span><b>${fmt(x.resta)}</b></div>`:''}
     ${x.deudas.filter(d=>d.pendiente>0).map(d=>`<div class="msg w"><span>Era a medias: <b>${esc(nombreDe(d.de))}</b> le debe a <b>${esc(nombreDe(d.para))}</b> su parte, <b>${fmt(d.pendiente)}</b>.</span>${d.de===yo().id||SES.local?`<button class="btn o sm" data-act="devolver" data-id="${c.id}" data-de="${d.de}" data-para="${d.para}" data-v="${d.pendiente}">${d.de===yo().id?'Ya le devolví su parte':'Registrar que '+esc(nombreDe(d.de))+' ya devolvió'}</button>`:''}</div>`).join('')}
     ${(()=>{const pc=x.pagos.filter(q=>q.tipo!=='devolucion').sort((a,b)=>(b.fecha+b.mod).localeCompare(a.fecha+a.mod))[0];return pc&&puedeCorregirPago(c,pc)?`<button class="lnk corr" data-act="editarPago" data-p="${pc.id}"><b>✏ Corregir pago</b><span>Quién pagó, cómo${c.serie?' o el mes':''}</span></button>`:c.serie?`<button class="lnk" style="align-self:flex-start;min-height:32px;padding:2px 0" data-act="moverCuota" data-id="${c.id}">📅 ¿Te equivocaste de mes? Mover esta cuota</button>`:''})()}</div>`;
  }else aportes=`<div class="card"><div class="line"><b>Pagado</b><b>${fmt(Math.min(x.total,c.valor))} de ${fmt(c.valor)}</b></div><div class="prog"><i style="width:${Math.min(100,x.total/c.valor*100)}%"></i></div>${x.resta&&!x.completo?`<p class="hint">Faltan ${fmt(x.resta)}.</p>`:''}</div>`;
  const todosRec=vivos('recibos').filter(r=>r.cuentaId===c.id).sort((a,b)=>b.fecha.localeCompare(a.fecha));
  /* la factura que leyó la IA va aparte: no es un comprobante de pago ni cuenta como pago */
  const facs=todosRec.filter(r=>r.tipo==='factura'),recs=todosRec.filter(r=>r.tipo!=='factura');
  const facHtml=facs.map(r=>`<div class="recw"><button class="recdel" data-act="borrarRecibo" data-id="${r.id}" tabindex="-1">Eliminar</button><button class="rec desl fac" data-go="#recibo/${r.id}" data-swipe="${r.id}" aria-label="Factura de ${esc(c.nombre)}. Desliza a la izquierda para eliminar"><span class="tyw"><span class="ty" data-thumb="${r.id}">${/pdf/.test(r.mime)?'PDF':'FOTO'}</span><i class="fmt">${fmtArch(r)}</i></span><span style="flex:1;min-width:0"><b>Factura de ${esc(c.nombre)}</b><br><span class="small">${fmtArch(r)} · Leída con IA · la agregó ${esc(nombreDe(r.pid))} el ${fDia(r.fecha)}</span><br><span class="small">Toca para ver en grande</span><br><span class="deslz" aria-hidden="true"><i>⬅</i> Desliza para eliminar 🗑</span></span></button></div>`).join('');
  const recHtml=recs.length?recs.map(r=>{const visto=(r.vistoPor||[]).filter(p=>p!==r.pid&&ps.some(q=>q.id===p));const ot=(c.compartida?entreDe(c):ps.map(q=>q.id)).some(id=>id!==r.pid);
    return`<div class="recw"><button class="recdel" data-act="borrarRecibo" data-id="${r.id}" tabindex="-1">Eliminar</button><button class="rec desl" data-go="#recibo/${r.id}" data-swipe="${r.id}" aria-label="Comprobante de ${esc(nombreDe(r.pid))}. Desliza a la izquierda para eliminar"><span class="tyw"><span class="ty" data-thumb="${r.id}">${/pdf/.test(r.mime)?'PDF':'FOTO'}</span><i class="fmt">${fmtArch(r)}</i></span><span style="flex:1;min-width:0"><b>Comprobante de ${esc(nombreDe(r.pid))}</b><br><span class="small">${[fmtArch(r),(r.pagoId&&porId('pagos',r.pagoId))?'Pago de '+fmt(porId('pagos',r.pagoId).valor):'',fDia(r.fecha),ot?(visto.length?'Visto por '+esc(listaNombres(visto.map(nombreDe)))+' ✓':'Sin ver todavía'):''].filter(Boolean).join(' · ')}</span><br><span class="small">Toca para ver en grande</span><br><span class="deslz" aria-hidden="true"><i>⬅</i> Desliza para eliminar 🗑</span></span></button></div>`}).join(''):'<p class="hint">Aún no hay comprobantes.</p>';
  const conRec=new Set(recs.map(r=>r.pagoId).filter(Boolean));
  const hist=x.pagos.slice().sort((a,b)=>(b.fecha+b.mod).localeCompare(a.fecha+a.mod)).map(p=>`<div><span class="small" style="flex:none;width:48px">${fDia(p.fecha)}</span><span style="flex:1">${descPago(p,c)}${conRec.has(p.id)?` <span class="small">· ${(rs=>'📎 con '+(rs.length>1?rs.length+' comprobantes':'comprobante')+' ('+[...new Set(rs.map(fmtArch))].join(', ')+')')(recs.filter(r=>r.pagoId===p.id))}</span><br><button class="lnk" style="min-height:32px;padding:2px 0" data-act="adjPago" data-c="${c.id}" data-p="${p.id}">📎 Agregar otro comprobante</button>`:`<br><button class="btn o sm" style="margin-top:6px;min-height:36px" data-act="adjPago" data-c="${c.id}" data-p="${p.id}">📎 Adjuntar comprobante a este pago</button>`}</span></div>`).join('')||`<p class="hint">${c.serie&&hermanas(c).length?'Esta cuota ('+esc(etqCuota(c))+') aún no tiene pagos.':'Aún no hay pagos.'}</p>`;
  /* el historial es de la cuota abierta; debajo, los pagos de las otras cuotas de la misma cuenta */
  const otrasP=hermanas(c).map(o=>[o,calc(o)]).filter(([o,y])=>y.pagos.some(p=>p.tipo!=='devolucion')).sort((a,b)=>b[0].limite.localeCompare(a[0].limite)).slice(0,6);
  const histOtras=otrasP.length?`<p class="sec">Pagos de otras cuotas</p><div class="card">${otrasP.map(([o,y])=>`<button class="line" data-go="#detalle/${o.id}" style="background:none;border:0;padding:6px 0;text-align:left;color:inherit;font:inherit;width:100%"><span>Cuota de ${esc(etqCuota(o))}<br><span class="small">${y.completo?'Pagada':'Pagado en parte'}${y.ult?' · último pago el '+fDia(y.ult):''}</span></span><b>${fmt(Math.min(y.total,o.valor))}</b></button>`).join('')}</div>`:'';
  return`${bar(c.nombre,'#inicio',`<button class="ib" data-go="#nueva/${c.id}" aria-label="Editar cuenta"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg></button>`)}
  <main><div class="card"><span class="small">${esc(c.categoria||'')} · ${c.compartida?'Compartida':'Solo '+(c.duenio===yo().id?'mía':'de '+esc(nombreDe(c.duenio)))}${c.periodo==='quincenal'?' · '+(c.quincena===2?'2.ª':'1.ª')+' quincena':''}${c.cuotas?' · '+cuotaTexto(c):''}${c.tasa||c.tasaMora?'<br>'+[c.tasa?(()=>{const x=tasasDeCuenta(c);return'Tasa '+[x.tasaEM?x.tasaEM+' % E.M.':'',x.tasaEA?x.tasaEA+' % E.A.':''].filter(Boolean).join(' · ')})():'',c.tasaMora?'Mora '+numTxt(+c.tasaMora)+' % E.A.':''].filter(Boolean).join(' · '):''}</span>
   <div class="line"><h2 style="margin:0;font-size:1.35rem">${iconoDe(c)} ${esc(c.nombre)}</h2>${chip(x.k)}</div>
   <span class="small">${c.corte?'Corte: '+fDia(c.corte)+' · ':''}Pagar hasta: ${fDia(c.limite)}${{mes:' · cada mes',quincena:' · cada quincena'}[repiteDe(c)]||''}</span>
   ${(()=>{const v=x.k==='vencida'?vencInfo(c):null;return v&&v.n>1?`<b style="font-size:1.4rem">${fmt(v.total)}</b><span class="small">Total vencido: ${v.n} cuotas · esta cuota es de ${fmt(c.valor)}</span>`:`<b style="font-size:1.4rem">${fmt(c.valor)}</b>`})()}${(()=>{const d=descVigente(c,c.limite);if(!d)return'';const mesN=k=>MESES[+k.slice(5)-1]+' '+k.slice(0,4);return`<div class="msg ok" style="margin-top:8px"><span>🏷️ <b>Con descuento: ${descTexto(valorNormalDe(c),d)}</b> en esta cuota, hasta ${d.hastaFecha?'el '+fDiaA(d.hastaFecha):mesN(d.hasta)}. Valor normal ${fmt(valorNormalDe(c))}; desde ${mesN(ym(addMonthsISO(d.hasta+'-01',1)))} vuelve a ese valor.</span></div>`})()}${c.nota?`<div class="notabox"><div class="notahd"><span>📝 Nota</span><button class="btn o sm notacp" data-act="copiarNota" data-id="${c.id}">📋 Copiar</button></div><p class="nota">${esc(c.nota)}</p></div>`:''}</div>
  ${vencidasSerie(c,x)}${cuotaRepetida(c)}
  ${aportes}
  ${x.completo?'':`<button class="btn m" data-go="#pagar/${c.id}">Registrar pago</button>`}
  ${tiraCuotas(c)}
  ${!c.compartida&&c.serie&&repiteDe(c)!=='no'?`<button class="lnk corr" data-act="moverCuota" data-id="${c.id}"><b>📅 Mover un mes atrás o adelante (esta y las siguientes)</b></button>`:''}
  ${bloqueRepite(c,x)}
  ${c.link?`<button class="btn o" data-act="irPagar" data-u="${esc(c.link)}">Ir a pagar ↗</button><p class="hint">"Ir a pagar" abre la página de pagos de la empresa.</p>`:''}
  ${facs.length?`<p class="sec" style="margin:0">Factura de la empresa</p><div class="recs">${facHtml}</div>`:''}
  <div class="line"><p class="sec" style="margin:0">Recibos adjuntos</p>${recs.length?`<button class="btn o sm" style="min-height:34px" data-act="bajarRecibos" data-c="${c.id}">⬇ Descargar todos (${recs.length})</button>`:''}</div><div class="recs">${recHtml}</div>${pagoParaRecibo(c)?`<button class="btn vp" data-act="agrRec" data-c="${c.id}">📎 Agregar comprobante</button><p class="hint">Se agrega uno más: no quita ni reemplaza los que ya están. Queda pegado al pago más reciente que aún no tenga comprobante (si todos tienen, al más reciente). Para otro pago, usa los botones de ese pago en el Historial.</p>`:`<p class="hint">Registra el pago para adjuntar su comprobante.</p>`}
  <p class="sec">Historial${c.serie&&hermanas(c).length?' de esta cuota':''}</p><div class="card hist">${hist}</div>${histOtras}
  ${puedeQuitarCuota(c)?`<button class="btn o sm" data-act="quitarCuota" data-id="${c.id}" style="align-self:center;margin-top:8px">Quitar solo esta cuota (${esc(etqCuota(c))})</button>`:''}
  ${(()=>{/* los dos botones rojos juntos, uno al lado del otro (Jei, 23 dic). Anular pago anula el pago más reciente de esta cuota */
    const pu=x.pagos.filter(q=>q.tipo!=='devolucion').sort((a,b)=>((b.fecha||'')+(b.mod||0)).localeCompare((a.fecha||'')+(a.mod||0)))[0];
    return`<div class="pagobt rojos">${pu?`<button class="btn sm pba" data-act="anularPago" data-p="${pu.id}">⊘ Anular pago</button>`:''}<button class="btn d sm" data-act="borrarCuenta" data-id="${c.id}">Eliminar esta cuenta</button></div>`})()}</main>`};
/* ---- una cuota sola (no toda la cuenta) ----
   periodo de una cuota: el mes (o el día exacto si se repite cada quincena); dos cuotas de la misma cuenta no deben compartirlo */
const claveCuota=(o,rep)=>(rep||repiteDe(o))==='quincena'?o.limite:ym(o.limite);
const etqCuota=o=>fDia(o.limite)+(pISO(o.limite).getFullYear()!==new Date().getFullYear()?' '+pISO(o.limite).getFullYear():'');
function hermanas(c){return c&&c.serie?vivos('cuentas').filter(o=>o.serie===c.serie&&o.id!==c.id):[]}
const tienePagos=o=>vivos('pagos').some(p=>p.cuentaId===o.id);
/* se puede quitar una cuota sola si no tiene pagos y la app no la va a volver a crear:
   si está repetida (otra cuota del mismo periodo) o si después de ella hay otra cuota de la cuenta */
function puedeQuitarCuota(c){if(!c||!c.serie||tienePagos(c))return false;const hs=hermanas(c);if(!hs.length)return false;
  return hs.some(o=>claveCuota(o,repiteDe(c))===claveCuota(c))||hs.some(o=>o.limite>c.limite)}
function cuotaRepetida(c){const hs=hermanas(c).filter(o=>claveCuota(o,repiteDe(c))===claveCuota(c));if(!hs.length)return'';
  return`<div class="msg w"><span>⚠️ Esta cuenta tiene <b>${hs.length===1?'otra cuota':hs.length+' cuotas más'}</b> con la misma fecha (${esc(listaNombres(hs.map(etqCuota)))}). Si sobra, quítala con <b>Quitar solo esta cuota</b>, abajo.</span></div>`}
ACT.quitarCuota=async a=>{const c=porId('cuentas',a.dataset.id);if(!puedeQuitarCuota(c))return toast('Esta cuota no se puede quitar sola: tiene pagos o es la única.');
  if(!(await confirmar('¿Quitar la cuota de '+etqCuota(c)+'?','Se quita solo esta cuota de '+esc(c.nombre)+'. Las demás cuotas de la cuenta siguen igual y la cuenta se sigue repitiendo.','Quitar esta cuota',{peligro:true})))return;quitarCuotaYa(c)};
function quitarCuotaYa(c){c.borrado=true;c.limpiada=true;c.quitadaSola=true;guardar('cuentas',c);
  if(c.compartida&&personas().length>1)guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:c.id,para:entreDe(c),t1:`${T(yo().id)} quitó la cuota de ${etqCuota(c)} de ${c.nombre}`,t2:'Las demás cuotas siguen igual.',tag:'Cuenta editada',fecha:Date.now()});
  const otra=hermanas(c).sort((x,y)=>Math.abs(dias(x.limite,c.limite))-Math.abs(dias(y.limite,c.limite)))[0];
  toast('Cuota quitada',6000,{texto:'Deshacer',fn:()=>{c.borrado=false;delete c.limpiada;delete c.quitadaSola;guardar('cuentas',c);render();toast('Cuota recuperada')}});irSin(otra?'#detalle/'+otra.id:'#inicio')}
/* cuenta vencida: cuánto lleva así y, si hay varias cuotas sin pagar, cuántas y cuánto suman */
function vencidasSerie(c,x){if(x.completo||x.k!=='vencida')return'';const v=vencInfo(c);if(!v)return'';
  return`<div class="msg w"><span>⚠️ Lleva <b>${v.lleva} vencida</b>, desde el ${fDiaA(v.desde)}.${v.n>1?` Debes <b>${v.n} cuotas</b>: en total <b>${fmt(v.total)}</b>${c.compartida&&v.mia&&v.mia<v.total?' (tu parte: '+fmt(v.mia)+')':''}.`:''}</span>${v.n>1?'<span>Cada una se paga aparte; pasa de una a otra con la tira de cuotas.</span>':''}</div>`}
POST.detalle=()=>{miniaturas();deslizables();if(enRefresco)return;const on=document.querySelector('.cuo.on');if(on)on.scrollIntoView({inline:'center',block:'nearest'})};
POST.inicio=()=>{deslizables();asomarDesliz();if(!CFG.guiaVista&&!enRefresco)setTimeout(()=>guia({auto:true}),900)};
/* =================== GUÍA DE USO (interactiva) ===================
   Un recorrido con "reflector": oscurece la pantalla, ilumina una parte y explica para qué sirve.
   Sale sola la primera vez y se repite desde Menú › Guía de uso. */
/* cada paso: [qué iluminar (o null), título, texto corto, "Ver más" opcional]. Lo corto se lee de un vistazo;
   el detalle queda plegado para quien lo quiera. El signo $ camina de paso en paso y salta al llegar. */
const PASOS_GUIA=[
 [null,'👋 ¡Hola! Te muestro la app','En un par de minutos ves lo principal. Puedes saltarla cuando quieras.','Usa <b>Siguiente</b> y <b>Atrás</b>, o las flechas del teclado. Esta guía queda siempre en <b>Menú › Guía de uso</b>.'],
 ['.stats','Tu mes de un vistazo','Tres cuadros: <b>Vencidas</b> (el número sale en rojo si hay alguna), <b>Vencen pronto</b> (faltan 5 días o menos) y <b>Pagadas</b>. Las que están al día no salen en los cuadros. <b>Toca un cuadro</b> para ver solo esas.','<ul><li><b>Al día</b>: falta más de 5 días para la fecha límite.</li><li><b>Al día, vence pronto</b>: faltan 5 días o menos.</li><li><b>Vencida</b>: ya pasó la fecha. Si debes varias cuotas, sale el total vencido en grande y cuántos meses lleva.</li></ul>Toca otra vez el cuadro para quitar el filtro.'],
 ['main .segc','Mes o quincena','Mira todo el mes o agrupa las cuentas por quincena.','Cada cuenta guarda su quincena (1.ª o 2.ª) aunque suba arriba por estar vencida. Los días de cada quincena se cambian en <b>Menú › Quincenas</b>.'],
 ['main .pills','Compartidas o solo tuyas','Filtra la lista. Las cuentas <b>"Solo mía"</b> son privadas: los demás no las ven.','En los totales del hogar, las "Solo mía" de la otra persona entran como <b>un solo número</b>, sin nombres ni detalle.'],
 ['main .bill','Cada cuenta','Tócala para ver el detalle y <b>registrar un pago</b>. El borde rojo de la derecha recuerda que puedes <b>deslizarla ←</b> para eliminarla; antes te pide confirmar.','<ul><li>Al deslizar aparece el rojo con 🗑 <b>Eliminar</b>; pasada la mitad dice <b>Suelta para eliminar</b>.</li><li>Después de eliminar tienes <b>15 segundos</b> para tocar <b>Deshacer</b>, con la cuenta regresiva en el botón.</li><li>Si la cuenta ya tenía pagos, queda guardada en <b>Menú › Archivo</b> con sus comprobantes, por si hay un reclamo.</li></ul>'],
 [null,'📄 El detalle de una cuenta','Ahí ves cuánto se ha pagado, quién pagó y cuánto falta. También <b>Registrar pago</b>, <b>Ir a pagar</b> y <b>Editar</b>.','<ul><li><b>Ir a pagar</b> abre la página de pago de la empresa. Si la pones en una cuenta, te ofrece copiarla a las demás de la misma empresa. Y al crear una cuenta nueva sin link (a mano, con la IA o desde Excel), toma sola el de otra cuenta de la misma empresa; lo ves en el formulario y lo puedes cambiar.</li><li>La <b>nota</b> sale en un recuadro con <b>Copiar</b>, para pegarla en otra página (por ejemplo un número de contrato).</li><li><b>¿Debes facturas anteriores?</b> crea las cuotas que se te pasaron, cada una vencida y aparte.</li><li><b>Quitar solo esta cuota</b> borra una cuota sin tocar las demás.</li><li><b>Mover una cuota de mes</b>: si una cuota quedó en el mes equivocado, toca <b>✏ Corregir pago</b> y luego <b>📅 Mover un mes atrás o adelante (esta y las siguientes)</b> (o <b>¿Te equivocaste de mes?</b>; en las cuentas <b>Solo mía</b>, el enlace verde debajo de las cuotas por mes) y elige <b>Un mes atrás</b> o <b>Un mes adelante</b>. Esa cuota y las que vienen detrás se corren con sus pagos y comprobantes (y, si tiene un descuento por meses, sus fechas también); las anteriores no se tocan. Antes de guardar ves cómo queda, y si ya hay una cuota en ese mes no te deja ponerla encima. Tienes 15 segundos para Deshacer.</li><li>En los créditos, <b>Editar › Para que el saldo quede más exacto</b> tiene tres cuadros: tasa <b>% E.M.</b>, tasa <b>% E.A.</b> (cada una por su lado; para el saldo se usa la E.M. si la pones, si no la E.A.) y tasa de <b>mora % E.A.</b>. Se escriben solo los números y la coma se pone sola, con dos decimales: 1, 9, 9 queda 1,99. También puedes <b>pegar</b> la tasa como venga (23.88% o 23,88); salen debajo del nombre en el detalle.</li><li>Las listas para elegir (por ejemplo "Más atrás") abren una ventana con el diseño de la app.</li></ul>'],
 ['nav.tabs a[href="#buscar"]','🔍 Buscar','Toca <b>Buscar</b> en la barra de abajo, entre Calendario y Resumen, y escribe el nombre o la categoría: busca en <b>todos los meses</b>.','<ul><li>Sale una fila por cuenta con su cuota más cercana, el valor y el estado. Tócala para ver el detalle.</li><li>Cierra con <b>✕</b> o con el gesto atrás.</li><li>Las cuentas "Solo mía" de la otra persona no salen.</li></ul>'],
 ['.fab','Agregar una cuenta','Con <b>+</b> creas una cuenta nueva. Queda <b>semitransparente</b> para no tapar las cuentas; al tocarlo vuelve a su amarillo. Con la IA la llenas con la foto o el PDF de la factura.','<ul><li>Si la primera cuota cae en <b>otro mes</b> (por ejemplo, vence en enero y estás en diciembre), al guardar Inicio abre ese mes y una ventana te avisa: <b>📅 Cuenta guardada en enero 2027</b>. Esa cuenta sale en Inicio cuando miras su mes (flechas ‹ › junto al mes).</li><li>Eliges <b>Compartida</b> o <b>Solo mía</b>, si es mensual o quincenal y si se repite cada mes o cada quincena.</li><li><b>🏷️ Descuento por unos meses</b>: marca la casilla, elige <b>$ menos</b> o <b>% menos</b>, cuánto, y <b>Por meses</b> (cuántos) o <b>Hasta una fecha</b> (aplica a las cuotas que vencen hasta ese día). Empieza en la cuota que estás creando o editando; esas cuotas salen con el valor rebajado y después vuelven solas al valor normal. Apenas escribes el valor, cuánto y los meses, te dice de cuánto es el descuento (la fecha solo hace falta para saber desde y hasta qué mes): en pesos y en % (el equivalente), por mes y cuánto ahorras en total; en el detalle y en Inicio sale "🏷️ $ X menos".</li><li><b>¿Desde cuándo la debes?</b> sirve si ya viene vencida (con <b>Otra fecha</b> para el día exacto).</li><li>La factura que leyó la IA queda guardada en la cuenta, en <b>Factura de la empresa</b>.</li><li>Siempre revisas lo que llenó la IA antes de guardar.</li></ul>'],
 [null,'🤝 Cuentas compartidas','Se reparten <b>mitad y mitad</b>. Al registrar el pago eliges <b>¿Quién pagó?</b> y <b>¿Cómo pagaste?</b>','<ul><li>Si registras un pago en una cuota que ya está pagada por completo, te pregunta <b>¿Ya registraste este pago?</b> antes de guardarlo, para que no quede contado dos veces.</li><li><b>Pago completo a medias</b>: pagaste todo y el otro queda debiéndote su mitad. Cuando te la devuelva, se registra la devolución.</li><li><b>Pago completo</b>: lo asumes todo y nadie queda debiendo.</li><li>Quien paga puede cambiar de un mes a otro: se decide en cada pago.</li><li>Si te equivocaste en <b>¿Quién pagó?</b>, <b>¿Cómo pagaste?</b> o en el <b>monto</b>, toca <b>✏ Corregir pago</b> (debajo dice "Quién pagó, cómo o el mes"), arriba en el detalle. Al final de la pantalla están, uno al lado del otro, <b>⊘ Anular pago</b> (anula el pago más reciente de la cuota) y <b>Eliminar esta cuenta</b>. En <b>Monto pagado</b> corriges el valor (por ejemplo, si la IA leyó mal el comprobante): si la cuota estaba pagada justo, su valor sigue al pago y queda pagada; las demás cuotas no cambian. La deuda se recalcula; la fecha y los comprobantes no cambian, y tienes 15 segundos para Deshacer.</li></ul>'],
 ['.top a[href^="#persona"]','Lo que pagó cada uno','Toca un círculo: salen <b>todas las cuentas del mes</b> por quincena, con total, pagado y lo que falta.','<ul><li>Las cuentas mensuales se suman en la 1.ª quincena.</li><li>Abajo ves lo que esa persona pagó de su bolsillo, lo que pagó de meses anteriores y las deudas anotadas con "Pago completo a medias".</li></ul>'],
 ['.sync-ind','La nube','✓ es que todo está guardado. Si sale un número, son cambios esperando para subir.','Sin internet puedes seguir usando la app: los cambios se guardan en el celular y se suben solos cuando vuelve la conexión. En Inicio, <b>desliza hacia abajo</b> desde arriba para traer lo último (como en Chrome); también está <b>Sincronizar ahora</b> en <b>Menú › Nube</b>.'],
 ['nav.tabs','Las pestañas','Calendario con las fechas, <b>Resumen</b> del mes y Avisos de lo que hacen los demás.','<ul><li><b>Resumen</b>: arriba, una tarjeta por persona con lo que pagó de su bolsillo; luego <b>una tarjeta por crédito</b> con cuotas pagadas y lo que debes (con centavos si es el saldo de tu banco; los aproximados, con ≈, en pesos enteros) (si anotas el saldo de tu banco, los pagos de ese día o antes ya cuentan dentro de ese saldo); y lo pagado y lo que falta del mes, <b>Por categoría</b> (cada cuenta dice si está pagada, vence pronto o vencida) y <b>Descargar Excel</b>: trae una hoja <b>Resumen</b> con tarjetas por quincena, estado y categoría (total, pagado, falta y una barra de avance), y las hojas Cuentas y Pagos con el estado en color. Se ve igual en Excel y en Google Sheets.</li><li>Los avisos también te llegan con la app cerrada. Si no te llegan, revisa <b>Menú › Notificaciones</b>.</li></ul>'],
 ['.lado-tab','Todo a la mano','Esta pestaña del borde abre todas las secciones: Registrar pago, <b>Subir comprobante</b> y Menú.'],
 [null,'📎 Comprobantes','Van en cuentas ya pagadas. Desde la app del banco usa <b>Compartir → Cuentas Claras</b>, o <b>Agregar comprobante</b> en el detalle.','<ul><li><b>Agregar comprobante</b> suma otro; no reemplaza el que ya está.</li><li>Si compartes un comprobante de una cuenta que <b>ya pagaste</b> (pago de los últimos 30 días), te pregunta: <b>Agregarlo a ese pago</b> (viene marcado) o <b>Es un pago nuevo</b> (cuota siguiente).</li><li>Con <b>Compartir</b> se guarda lo que llega de la otra app; ahí no se buscan archivos. Para buscar uno en el celular, usa <b>Agregar comprobante</b> en el detalle.</li><li>Cada comprobante dice su <b>formato</b> (PDF, JPG, PNG, WEBP o HEIC; si no se reconoce, "Archivo"): en la esquina de la miniatura, al inicio de su línea y en el Historial ("📎 con comprobante (PDF)").</li><li>El borde rojo a la derecha de cada comprobante recuerda que puedes <b>deslizarlo ←</b> para quitarlo.</li><li><b>Vista previa</b> lo abre completo, en una ventana encima, solo con la marca de fondo (sin la franja de abajo). Tócalo para verlo en tamaño real.</li><li>Todos se guardan en Drive con su calidad original y los descargas desde <b>Menú › Respaldo</b>.</li></ul>'],
 [null,'📥 Excel','En <b>Menú › Excel</b> importas cuentas o pagos desde tu propio Excel, y exportas el mes.','Al importar eliges si cada cuenta es compartida o "Solo mía". La app empareja cada fila con su cuenta (la IA ayuda con las que no se llaman igual) y te deja revisar antes de guardar.'],
 [null,'📲 Invitar a alguien','En <b>Menú › Personas</b> toca <b>Invitar a alguien más</b> y luego <b>Compartir invitación</b>: se manda un enlace y la imagen del QR.','Quien recibe la invitación toca el enlace, o en la app elige <b>Me invitaron: tengo un código</b> y escanea el QR o escribe el código. El hogar acepta a todas las personas que quieran.'],
 [null,'👤 Tu cuenta','En <b>Menú › Personas</b>, toca tu nombre: ahí están <b>Cerrar sesión</b>, <b>Salir de este hogar</b> y <b>Eliminar mi cuenta</b>.','<ul><li><b>Cerrar sesión</b> sube primero lo que tengas pendiente. Si no hay internet, te avisa antes de perder algo.</li><li><b>Salir de este hogar</b>: te vas con tus cuentas "Solo mía"; los demás conservan las compartidas con todo el historial.</li><li><b>Eliminar mi cuenta</b> pide tu contraseña.</li></ul>'],
 [null,'🔄 Actualizaciones','La app se actualiza sola. Si quieres revisar ya, ve a <b>Menú › Acerca de › Buscar actualización</b>. Ahí ves tu versión, por ejemplo <b>2.10.0 revisión 68</b>: cada revisión es un ajuste pequeño.','Mientras llenas una cuenta, registras un pago, eliges un archivo o importas, la app espera a que termines antes de actualizarse. Y si sales a mitad de un formulario y la app se cierra, al volver te ofrece <b>Continuar donde quedaste</b>.']];
function guia({auto}={}){
  if(document.querySelector('.guia'))return;
  if($('#splash')||!$('#lock').hidden||rutaActual().v!=='inicio'&&rutaActual().v!==''){if(auto)setTimeout(()=>{if(rutaActual().v==='inicio'||!location.hash)guia({auto})},1200);return}
  if(auto&&CFG.guiaVista)return;CFG.guiaVista=1;saveCfg();
  const pasos=PASOS_GUIA.filter(([sel])=>!sel||document.querySelector(sel));let i=0,antes=-1,tMas=0;
  const g=document.createElement('div');g.className='guia';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label','Guía de uso');
  g.innerHTML='<div class="guia-luz"></div><div class="guia-card" role="document"><div class="guia-pista" aria-hidden="true"><span class="guia-mas"><b>$</b></span></div><span class="small guia-cont"></span><h3></h3><div class="guia-tx"></div><div class="guia-bt"><button class="lnk cerrar" data-g="fin">Saltar</button><span style="flex:1"></span><button class="btn o sm" data-g="atras">Atrás</button><button class="btn p sm" data-g="sig">Siguiente</button></div></div>';
  document.body.appendChild(g);const luz=g.querySelector('.guia-luz'),card=g.querySelector('.guia-card'),mas=g.querySelector('.guia-mas');
  /* el $ camina hasta la posición del paso (de izquierda a derecha según el avance) y salta al llegar */
  const mover=()=>{if(i===antes)return;const f=pasos.length>1?i/(pasos.length-1):0;mas.style.left=`calc(${(f*100).toFixed(2)}% - ${(f*34).toFixed(1)}px)`;
    mas.classList.toggle('atras',i<antes);clearTimeout(tMas);mas.classList.remove('salta');
    if(antes<0){void mas.offsetWidth;mas.classList.add('salta')}else{mas.classList.add('anda');tMas=setTimeout(()=>{mas.classList.remove('anda');void mas.offsetWidth;mas.classList.add('salta')},650)}
    antes=i};
  const ubicar=()=>{const sel=pasos[i][0];const el=sel&&document.querySelector(sel);
    if(!el){luz.style.cssText='left:50%;top:40%;width:0;height:0';card.style.cssText='top:50%;transform:translateY(-50%)';return}
    const r=el.getBoundingClientRect(),m=6;
    luz.style.cssText=`left:${r.left-m}px;top:${r.top-m}px;width:${r.width+m*2}px;height:${r.height+m*2}px`;
    const abajo=r.bottom+m+12,alto=card.offsetHeight||180;
    if(abajo+alto<innerHeight-10)card.style.cssText=`top:${abajo}px`;else card.style.cssText=`top:${Math.max(10,r.top-m-12-alto)}px`};
  const pinta=()=>{const [sel,t,x,mx]=pasos[i];const el=sel&&document.querySelector(sel);
    card.querySelector('h3').textContent=t;card.querySelector('.guia-tx').innerHTML=`<p>${x}</p>`+(mx?`<details class="guia-det"><summary>Ver más</summary><div>${mx}</div></details>`:'');
    const d=card.querySelector('.guia-det');if(d)d.addEventListener('toggle',ubicar);
    card.querySelector('.guia-cont').textContent=(i+1)+' de '+pasos.length;
    g.querySelector('[data-g=atras]').hidden=i===0;g.querySelector('[data-g=sig]').textContent=i===pasos.length-1?'¡Listo!':'Siguiente';
    if(el)el.scrollIntoView({block:'center',behavior:'instant'});ubicar();mover()};
  const cerrar=()=>{clearTimeout(tMas);g.classList.add('sale');setTimeout(()=>g.remove(),200);removeEventListener('resize',ubicar);document.removeEventListener('keydown',tecla)};
  const tecla=e=>{if(e.key==='Escape')cerrar();if(e.key==='ArrowRight')g.querySelector('[data-g=sig]').click();if(e.key==='ArrowLeft'&&i)g.querySelector('[data-g=atras]').click()};
  g.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const k=b.dataset.g;if(k==='fin')return cerrar();if(k==='atras'){i=Math.max(0,i-1);pinta();return}if(i>=pasos.length-1)return cerrar();i++;pinta()};
  addEventListener('resize',ubicar);document.addEventListener('keydown',tecla);pinta();requestAnimationFrame(ubicar);g.querySelector('[data-g=sig]').focus()}
ACT.guiaVer=()=>{if(rutaActual().v==='inicio')guia();else{ir('#inicio');setTimeout(()=>guia(),500)}};
/* cuentas que se repiten: aviso de la siguiente cuota y botón Terminar */
/* todas las cuotas de la misma cuenta, para ir y volver (‹ ›) */
function tiraCuotas(c){if(!c.serie)return'';const cs=vivos('cuentas').filter(o=>o.serie===c.serie).sort((a,b)=>a.limite.localeCompare(b.limite));if(cs.length<2)return'';
  const i=cs.findIndex(o=>o.id===c.id),ant=cs[i-1],sig=cs[i+1];
  const et=o=>{const d=pISO(o.limite);return(repiteDe(o)==='quincena'?d.getDate()+' ':'')+MESES[d.getMonth()].slice(0,3)+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')};
  return`<div class="card cuotas"><div class="line"><b>Cuotas de ${esc(c.nombre)}</b><span class="small">${i+1} de ${cs.length}${c.cuotas?' · '+cuotaTexto(c):''}</span></div>
   <div class="cuo-nav"><button class="ib" data-act="irSin" data-h="#detalle/${ant?ant.id:''}" ${ant?'':'disabled'} aria-label="Cuota anterior">‹</button>
   <div class="cuo-lista">${cs.map(o=>{const k=calc(o).k;return`<button class="cuo ${o.id===c.id?'on':''} k-${k}" data-act="irSin" data-h="#detalle/${o.id}"><b>${et(o)}</b><span>${ESTADO[k]}</span></button>`}).join('')}</div>
   <button class="ib" data-act="irSin" data-h="#detalle/${sig?sig.id:''}" ${sig?'':'disabled'} aria-label="Cuota siguiente">›</button></div>
   ${sig?`<span class="small">Siguiente${sig.cuotas?' ('+cuotaTexto(sig)+')':''}: pagar hasta ${fDia(sig.limite)} · ${fmt(sig.valor)}</span>`:''}</div>`}
function bloqueRepite(c,x){const r=repiteDe(c);if(r==='no'&&!c.fin)return'';
  const sg=siguienteDe(c);let h='';
  /* la siguiente cuota se ve en la tira de cuotas (arriba), sin recuadro aparte */
  if(x.completo&&esUltimaCuota(c))h+=`<div class="msg"><b>✓ Pagaste la última cuota (${c.cuota} de ${c.cuotas})</b><span>Esta cuenta ya terminó: no se crean más.</span></div>`;
  if(c.fin)return h+`<div class="card"><b>Esta cuenta ya no se repite</b><p class="hint" style="margin:0">La terminaste: no se crean más cuotas. Si fue un error, edítala y elige otra vez "Cada mes" o "Cada quincena".</p></div>`;
  if(r!=='no'&&!esUltimaCuota(c))h+=`<div class="card"><b>¿Ya terminaste de pagar esta cuenta?</b><p class="hint" style="margin:0">Por ejemplo, si cancelaste el crédito antes. Deja de crearse y queda en el historial.</p><button class="btn d" data-act="terminarSerie" data-id="${c.id}">Terminar: no crear más</button></div>`;
  return h}
ACT.terminarSerie=async a=>{const c=porId('cuentas',a.dataset.id);if(!c)return;
  if(!(await confirmar('¿Terminar '+c.nombre+'?','No se crearán más cuotas. Las ya pagadas quedan en el historial.'+(siguienteDe(c)&&!calc(siguienteDe(c)).pagos.length?' La siguiente cuota, que aún no tiene pagos, se quita.':''),'Terminar')))return;
  const serie=vivos('cuentas').filter(o=>o.serie===c.serie);const quitadas=[];
  serie.forEach(o=>{if(o.limite>c.limite&&!calc(o).pagos.length){o.borrado=true;quitadas.push(o)}o.fin=true;guardar('cuentas',o,{silencio:true})});programarSync();render();
  toast('Listo: '+c.nombre+' ya no se repite',6000,{texto:'Deshacer',fn:()=>{serie.forEach(o=>{o.fin=false;if(quitadas.includes(o))o.borrado=false;guardar('cuentas',o,{silencio:true})});programarSync();render();toast('Se repite otra vez')}})};
let swipeHecho=false,swipeAbierto=false;
/* pista de que las cuentas se deslizan: la primera se asoma un poco a la izquierda y deja ver el rojo de Eliminar.
   Una vez por cada vez que se abre la app, las primeras 6 veces (luego queda solo el borde rojo de cada tarjeta) */
let asomoHecho=false;
function asomarDesliz(){if(asomoHecho||enRefresco)return;const b=document.querySelector('main .recw .bill[data-swipe]');if(!b)return;asomoHecho=true;
  if((CFG.asomos||0)>=6||matchMedia('(prefers-reduced-motion: reduce)').matches)return;CFG.asomos=(CFG.asomos||0)+1;saveCfg();
  setTimeout(()=>{if(!b.isConnected||swipeAbierto)return;b.classList.add('asomo');setTimeout(()=>b.classList.remove('asomo'),1700)},700)}
/* deslizar ← : pasado el 40 % del ancho (o un deslizón rápido) se elimina solo, sin tocar botón; el Deshacer queda como red */
function deslizables(){document.querySelectorAll('[data-swipe]').forEach(el=>{if(el.__desliza)return;el.__desliza=true;let x0=null,dx=0,t0=0;
  const fondo=()=>el.closest('.recw').querySelector('.recdel');
  el.addEventListener('pointerdown',e=>{x0=e.clientX;dx=0;t0=e.timeStamp;el.style.transition='none';try{el.setPointerCapture(e.pointerId)}catch(_){}});
  el.addEventListener('pointermove',e=>{if(x0===null)return;dx=Math.min(0,e.clientX-x0);if(Math.abs(e.clientX-x0)>8){swipeHecho=true;swipeAbierto=true}
    el.style.transform=`translateX(${dx}px)`;const f=fondo();if(f){const ya=-dx>el.offsetWidth*.4;f.classList.toggle('listo',ya);if(el.classList.contains('bill'))f.textContent=ya?'Suelta para eliminar':'Eliminar'}});
  const fin=e=>{if(x0===null)return;x0=null;const W=el.offsetWidth,rapido=e&&e.timeStamp-t0<260&&-dx>70;el.style.transition='transform .2s';
    if(-dx>W*.4||rapido){el.style.transform='translateX(-110%)';const w=el.closest('.recw');if(w){w.style.transition='height .2s .15s,opacity .2s .15s';w.style.height=w.offsetHeight+'px';requestAnimationFrame(()=>{w.style.height='0';w.style.opacity='0'})}
      setTimeout(()=>{swipeAbierto=false;ACT[el.dataset.swdel||'borrarRecibo']({dataset:{id:el.dataset.swipe}})},330)}
    else{el.style.transform='';const f=fondo();if(f)f.classList.remove('listo');swipeAbierto=false}
    setTimeout(()=>{swipeHecho=false},50)};
  el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin);
  el.addEventListener('keydown',e=>{if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();ACT[el.dataset.swdel||'borrarRecibo']({dataset:{id:el.dataset.swipe}})}})})}
ACT.borrarRecibo=a=>{swipeAbierto=false;const r=porId('recibos',a.dataset.id);if(!r)return;r.borrado=true;guardar('recibos',r);render();
  toast('Comprobante eliminado',6000,{texto:'Deshacer',fn:()=>{r.borrado=false;guardar('recibos',r);render();toast('Comprobante recuperado')}})};
/* PDF: el WebView de Android no muestra PDF en un iframe (queda en blanco), así que se dibujan sus páginas con pdf.js (Mozilla, Apache-2.0, en lib/pdfjs) */
let pdfjsLib=null;async function pdfjs(){if(!pdfjsLib){const m=await import('./lib/pdfjs/pdf.min.js');m.GlobalWorkerOptions.workerSrc=new URL('lib/pdfjs/pdf.worker.min.js',location.href).href;pdfjsLib=m}return pdfjsLib}
async function abrirPdf(blob){const L=await pdfjs();return L.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false}).promise}
async function pintarPagina(doc,n,ancho){const pg=await doc.getPage(n);const v1=pg.getViewport({scale:1});const esc=ancho/v1.width;const vp=pg.getViewport({scale:esc});
  const cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:x,viewport:vp}).promise;return cv}
/* formato del comprobante (Jei, 23 dic: "Empieza"): PDF, JPG, PNG, WEBP o HEIC; si no se reconoce, "Archivo" */
function fmtArch(r){const m=String(r&&r.mime||'').toLowerCase(),n=String(r&&r.nombre||'').toLowerCase(),x=(n.match(/\.([a-z0-9]+)$/)||[])[1]||'';
  if(/pdf/.test(m)||x==='pdf')return'PDF';if(/jpe?g/.test(m)||/^jpe?g$/.test(x))return'JPG';if(/png/.test(m)||x==='png')return'PNG';if(/webp/.test(m)||x==='webp')return'WEBP';if(/hei[cf]/.test(m)||/^hei[cf]$/.test(x))return'HEIC';return'Archivo'}
async function miniaturas(){for(const el of document.querySelectorAll('[data-thumb]')){if(el.__miniatura===el.dataset.thumb)continue;const r=porId('recibos',el.dataset.thumb);if(!r)continue;
  if(/pdf/.test(r.mime)){try{const b=await idb.get(r.id).catch(()=>null);if(!b)continue;const doc=await abrirPdf(b);const cv=await pintarPagina(doc,1,Math.max(120,el.clientWidth*2||120));cv.className='pdfmini';el.innerHTML='';el.appendChild(cv);el.__miniatura=r.id;doc.destroy()}catch(e){}continue}const b=await idb.get(r.id).catch(()=>null);if(b){const u=URL.createObjectURL(b);el.innerHTML=`<img src="${u}" alt="">`;el.__miniatura=r.id}}}
ACT.irPagar=a=>{const u=a.dataset.u;const url=/^https?:\/\//i.test(u)?u:'https://'+u;window.open(url,'_blank','noopener')};
ACT.devolver=async a=>{const c=porId('cuentas',a.dataset.id),de=a.dataset.de,para=a.dataset.para,v=+a.dataset.v;
  if(!(await confirmar('¿Registrar devolución?',`${esc(nombreDe(de))} le devolvió a ${esc(nombreDe(para))} ${fmt(v)}, su parte de ${esc(c.nombre)}.`,'Sí, registrar')))return;
  const p={id:uid(),cuentaId:c.id,pid:de,para,tipo:'devolucion',valor:v,fecha:hoyISO(),creadoPor:yo().id,creada:Date.now()};guardar('pagos',p);
  guardar('avisos',{id:uid(),tipo:'devolucion',pid:de,cuentaId:c.id,para:entreDe(c),t1:`${T(de)} le devolvió a ${T(para)} su parte de ${c.nombre}: ${fmt(v)}`,t2:'Ya nadie debe nada en este pago.',tag:'Devolución',fecha:Date.now()});
  toast('Devolución registrada');render()};
/* eliminar una cuenta: si se repite, se van también sus otras cuotas sin pagar completas; las pagadas quedan en el historial y la serie se detiene */
function planBorrado(c){const serie=c.serie?vivos('cuentas').filter(o=>o.serie===c.serie):[c];
  const quitar=serie.filter(o=>o.id===c.id||!calc(o).completo),quedan=serie.filter(o=>!quitar.includes(o));return{quitar,quedan}}
/* Archivo: si está activo, una cuenta eliminada que tenía pagos se guarda (con sus pagos y comprobantes) en Menú › Archivo */
const archivoOn=()=>CFG.archivo!==false;
function borrarCuentaYa(c){const {quitar,quedan}=planBorrado(c);const antes=[];const guarda=(col,r)=>{antes.push([col,r,r.borrado,r.fin,r.archivada,r.archPor,r.archQuitada])};const ar=Date.now();
  quitar.forEach(o=>{guarda('cuentas',o);const conPagos=archivoOn()&&vivos('pagos').some(p=>p.cuentaId===o.id);o.borrado=true;o.fin=true;if(conPagos){o.archivada=ar;o.archPor=yo().id;delete o.archQuitada}guardar('cuentas',o,{silencio:true});
    vivos('pagos').filter(p=>p.cuentaId===o.id).forEach(p=>{guarda('pagos',p);p.borrado=true;if(conPagos)p.archivada=ar;guardar('pagos',p,{silencio:true})});
    vivos('recibos').filter(r=>r.cuentaId===o.id).forEach(r=>{guarda('recibos',r);r.borrado=true;if(conPagos)r.archivada=ar;guardar('recibos',r,{silencio:true})})});
  quedan.forEach(o=>{guarda('cuentas',o);o.fin=true;guardar('cuentas',o,{silencio:true})});programarSync();
  const pon=(r,k,v)=>{if(v===undefined)delete r[k];else r[k]=v};
  return()=>{antes.forEach(([col,r0,bo,fi,arc,apor,aq])=>{const r=porId(col,r0.id)||r0;pon(r,'borrado',bo);pon(r,'fin',fi);pon(r,'archivada',arc);pon(r,'archPor',apor);pon(r,'archQuitada',aq);guardar(col,r,{silencio:true})});programarSync();if(typeof sincronizar==='function')setTimeout(()=>sincronizar(),300)}}
ACT.borrarCuenta=async a=>{const c=porId('cuentas',a.dataset.id);const {quitar,quedan}=planBorrado(c);const arch=archivoOn()&&quitar.some(o=>vivos('pagos').some(p=>p.cuentaId===o.id));
  const extra=quitar.length===2?' También se quita la otra cuota sin pagar de esta cuenta.':quitar.length>2?' También se quitan las otras '+(quitar.length-1)+' cuotas sin pagar de esta cuenta.':'';
  if(!(await confirmar('¿Eliminar '+c.nombre+'?','Se quita de la lista con sus pagos y recibos.'+extra+(repiteDe(c)!=='no'?' No se crearán más.':'')+(quedan.length?' Las cuotas pagadas completas quedan en el historial.':'')+(arch?'<br><br>🗄️ Sus pagos y comprobantes quedan guardados en <b>Menú › Archivo</b> por si hay un reclamo.':''),'Eliminar',{peligro:true})))return;
  const deshacer=borrarCuentaYa(c);ir('#inicio');toast('Cuenta eliminada',6000,{texto:'Deshacer',fn:()=>{deshacer();render();toast(c.nombre+' recuperada')}})};
/* copiar la nota tal cual (con sus saltos de línea) para pegarla en otra página */
ACT.copiarNota=async a=>{const c=porId('cuentas',a.dataset.id);if(!c||!c.nota)return;const t=c.nota;let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch(e){try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(e2){}}
  toast(ok?'Nota copiada':'No se pudo copiar: mantén presionado el texto y elige Copiar')};
ACT.borrSeguir=()=>{const b=leerBorrador();if(!b)return render();BORR_PEND=b;ir(b.h)};
ACT.borrQuitar=()=>{store.del('cc-borrador');render()};
ACT.borrarCuentaSw=async a=>{swipeAbierto=false;const c=porId('cuentas',a.dataset.id);if(!c)return;
  /* al deslizar no se borra de una: primero un aviso para confirmar (por si fue sin querer) */
  const conPagos=vivos('pagos').some(p=>p.cuentaId===c.id);
  if(!(await confirmar('¿Eliminar '+c.nombre+'?','La deslizaste para eliminarla. '+(conPagos?'Tiene pagos registrados'+(archivoOn()?': quedan guardados en <b>Menú › Archivo</b>.':'.'):'No tiene pagos registrados.')+' Si fue sin querer, toca <b>Cancelar</b>.','Eliminar',{peligro:true}))){render();return}
  const deshacer=borrarCuentaYa(c);render();
  toast(c.nombre+(c.archivada?' eliminada · queda en el Archivo':' eliminada'),6000,{texto:'Deshacer',fn:()=>{deshacer();render();toast(c.nombre+' recuperada')}})};
/* corregir un pago ya registrado cuando hubo un error en "¿Quién pagó?" o "¿Cómo pagaste?" (cuentas compartidas).
   Cambia quién lo pagó y si fue a medias o completo; la deuda se vuelve a calcular igual que al registrar. El monto, la fecha y los
   comprobantes se quedan. Si ya hay una devolución de esa deuda, se pide anular y registrar de nuevo. Con aviso a los demás y Deshacer. */
function puedeCorregirPago(c,p){return!!(c&&c.compartida&&p&&p.tipo!=='devolucion'&&quienesPago(c).length>1)}
function deudasCorregidas(c,p,q,tipo){if(tipo!=='medias')return[];
  const otros=vivos('pagos').filter(x=>x.cuentaId===c.id&&x.id!==p.id&&x.tipo!=='devolucion');const ap=id=>r2(otros.filter(x=>x.pid===id).reduce((t,x)=>t+(+x.valor||0),0));
  const rem=id=>r2(Math.max(0,parte(c,id)-ap(id)));let resto=r2(Math.max(0,(+p.valor||0)-rem(q)));const ds=[];
  entreDe(c).filter(id=>id!==q).forEach(id=>{const d=r2(Math.min(rem(id),resto));resto=r2(resto-d);if(d>0)ds.push({de:id,para:q,valor:d})});return ds}
ACT.editarPago=async a=>{const p=porId('pagos',a.dataset.p);if(!p||p.borrado)return;const c=porId('cuentas',p.cuentaId);if(!puedeCorregirPago(c,p))return;
  const conDev=p.tipo==='medias'&&deudasDe(p).some(d=>vivos('pagos').some(x=>x.cuentaId===c.id&&x.tipo==='devolucion'&&x.pid===d.de&&x.para===d.para));
  if(conDev){await confirmar('Este pago ya tiene una devolución','Ya se registró que devolvieron la parte de este pago. Para corregirlo, anula el pago (y su devolución) y regístralo otra vez.','Entendido');return}
  const ps=quienesPago(c);const tipo0=p.tipo==='medias'?'medias':p.tipo==='aporte'?'aporte':'completo';let q=p.pid,tipo=tipo0;
  /* Jei, 28 dic: "Monto pagado" (la IA puede leer mal el valor). Si la cuota estaba pagada justo, su valor sigue al pago y queda pagada (X de X) */
  const v0=+p.valor||0,cv0=+c.valor||0,tot0=r2(vivos('pagos').filter(x=>x.cuentaId===c.id&&x.tipo!=='devolucion').reduce((t,x)=>t+(+x.valor||0),0)),justo=calc(c).completo&&Math.abs(tot0-cv0)<1;let m=v0;
  const cvDe=mm=>justo?r2(cv0+mm-v0):cv0;
  const txt=()=>{const ds=deudasCorregidas(Object.assign({},c,{valor:cvDe(m)}),Object.assign({},p,{valor:m}),q,tipo);return tipo==='medias'?(ds.length?ds.map(d=>`<b>${esc(nombreDe(d.de))}</b> le deberá a <b>${esc(nombreDe(d.para))}</b> ${fmt(d.valor)}`).join('<br>'):'Nadie quedará debiendo: ya estaba puesta la parte de los demás.'):tipo==='completo'?`<b>${esc(nombreDe(q))}</b> lo asume todo: nadie queda debiendo.`:'Queda como aporte parcial, como estaba.'};
  const pinta=sh=>{sh.querySelectorAll('[data-q]').forEach(b=>{b.classList.toggle('on',b.dataset.q===q);b.setAttribute('aria-pressed',b.dataset.q===q)});sh.querySelectorAll('[data-t]').forEach(b=>{b.classList.toggle('on',b.dataset.t===tipo);b.setAttribute('aria-pressed',b.dataset.t===tipo)});sh.querySelector('#epRes').innerHTML=txt()};
  const ok=await new Promise(fin=>{const sh=hoja(`<h3>Corregir este pago</h3><p class="hint" style="font-size:.9rem">${esc(c.nombre)} · ${fmt(p.valor)} · ${fDia(p.fecha)}. La fecha y los comprobantes no cambian.</p>
    <label class="l" for="epMonto" style="margin:0">Monto pagado</label><input class="in" id="epMonto" inputmode="decimal" data-f="epMonto" data-money value="${esc(fmt(v0))}">
    <span class="l" style="margin:0">¿Quién pagó?</span><div class="pills">${ps.map(x=>`<button type="button" class="pill" data-q="${x.id}">${esc(x.id===yo().id?nombreDe(x.id)+' (tú)':nombreDe(x.id))}</button>`).join('')}</div>
    <span class="l" style="margin:6px 0 0">¿Cómo pagaste?</span><div class="pills">${[['medias','Pago completo a medias'],['completo','Pago completo'],...(tipo0==='aporte'?[['aporte','Aporte parcial (como estaba)']]:[])].map(([k,l])=>`<button type="button" class="pill" data-t="${k}">${l}</button>`).join('')}</div>
    <div class="msg" style="margin-top:8px"><span id="epRes"></span></div>
    <button class="btn p" id="epSi">Guardar corrección</button>${c.serie?`<button class="btn o" id="epMes">📅 Mover un mes atrás o adelante (esta y las siguientes)</button>`:''}<button class="btn o" id="hNo">Cancelar</button>`);
    pinta(sh);const mi=sh.querySelector('#epMonto');mi.addEventListener('input',()=>setTimeout(()=>{m=money(mi.value)||0;sh.querySelector('#epRes').innerHTML=txt()},0));sh.onclick=e=>{const b=e.target.closest('[data-q],[data-t]');if(b){if(b.dataset.q)q=b.dataset.q;if(b.dataset.t)tipo=b.dataset.t;pinta(sh);return}
      if(e.target.closest('#epSi')){m=money(mi.value)||0;if(!(m>0)){toast('Escribe el monto pagado.');return}sh._alCerrar=null;cerrarHoja();fin(true)}else if(e.target.closest('#epMes')){cerrarHoja();setTimeout(()=>ACT.moverCuota({dataset:{id:c.id}}),0)}else if(e.target.closest('#hNo'))cerrarHoja()};sh._alCerrar=()=>fin(false)});
  if(!ok)return;m=r2(m);const cambiaM=Math.abs(m-v0)>=0.005;if(q===p.pid&&tipo===tipo0&&!cambiaM){toast('No cambiaste nada');return}
  const antes={pid:p.pid,tipo:p.tipo,deuda:p.deuda,deudas:p.deudas,valor:p.valor,cvalor:c.valor};
  if(cambiaM){p.valor=m;if(justo&&cvDe(m)!==cv0){c.valor=cvDe(m);guardar('cuentas',c,{silencio:true})}}
  const ds=deudasCorregidas(c,p,q,tipo);
  p.pid=q;if(tipo!=='aporte')p.tipo=tipo;p.deuda=ds[0]||null;if(ds.length)p.deudas=ds;else delete p.deudas;p.corregido=Date.now();guardar('pagos',p,{silencio:true});
  const descA=(antes.tipo==='medias'?'a medias':antes.tipo==='aporte'?'aporte parcial':'completo'),descN=(tipo==='medias'?'a medias':tipo==='aporte'?'aporte parcial':'completo');
  if(personas().length>1)guardar('avisos',{id:uid(),tipo:'edicion',pid:yo().id,cuentaId:c.id,pagoId:p.id,para:entreDe(c),t1:`${T(yo().id)} corrigió un pago de ${c.nombre}`+(cambiaM?` (${fmt(antes.valor)} → ${fmt(p.valor)})`:` (${fmt(p.valor)})`)+(q!==antes.pid||tipo!==tipo0?`: ${T(antes.pid)} ${descA} → ${T(q)} ${descN}`:''),
    t2:ds.length?ds.map(d=>`${T(d.de)} le debe a ${T(d.para)} ${fmt(d.valor)}`).join(' · '):'Ahora nadie debe nada de este pago.',tag:'Pago corregido',fecha:Date.now()},{silencio:true});
  programarSync();render();
  toast('Pago corregido',15000,{texto:'Deshacer',fn:()=>{p.pid=antes.pid;p.tipo=antes.tipo;p.deuda=antes.deuda;p.valor=antes.valor;if(antes.deudas)p.deudas=antes.deudas;else delete p.deudas;delete p.corregido;guardar('pagos',p,{silencio:true});
    if(c.valor!==antes.cvalor){c.valor=antes.cvalor;guardar('cuentas',c,{silencio:true})}
    const av=vivos('avisos').filter(x=>x.tag==='Pago corregido'&&x.pagoId===p.id).pop();if(av){av.borrado=true;guardar('avisos',av,{silencio:true})}programarSync();render();toast('Pago como estaba')}})};
/* anular un pago hecho por error: la cuota vuelve a pendiente; si al pagarla se creó la siguiente y esa no tiene pagos, se quita.
   El comprobante se puede pasar a otro pago de la misma cuenta o quitar con el pago. Todo con Deshacer. */
/* mover desde esta cuota un mes atrás o adelante (Jei, 23 dic: "así como dices, empieza"): la elegida y todas las que vienen detrás
   se corren con sus pagos y comprobantes pegados; las anteriores no se tocan. No pisa una cuota que ya esté en ese mes. Con Deshacer */
const mesTxt=s=>s?MESES[+s.slice(5,7)-1].toLowerCase()+' '+s.slice(0,4):'';
function planMover(c,n){const ser=c.serie?vivos('cuentas').filter(o=>o.serie===c.serie&&o.limite).sort((a,b)=>a.limite.localeCompare(b.limite)):[c];
  const mov=ser.filter(o=>o.limite>=c.limite),prev=ser.filter(o=>o.limite<c.limite).pop()||null,r=repiteDe(c);
  const nuevo=o=>addMonthsISO(o.limite,n);let choque=null;
  if(prev){const nl=nuevo(c);if(!(nl>prev.limite)||(r==='mes'&&ym(nl)<=ym(prev.limite)))choque=prev}
  let fin=null;if(c.cuotas){const u=mov[mov.length-1];const k=Math.max(0,c.cuotas-(+u.cuota||1));fin={antes:addMonthsISO(u.limite,k),despues:addMonthsISO(nuevo(u),k)}}
  return{mov,prev,choque,fin,nuevo}}
ACT.moverCuota=async a=>{const c=porId('cuentas',a.dataset.id);if(!c||c.borrado||!c.serie)return;let n=1;
  const pinta=sh=>{const pl=planMover(c,n);sh.querySelectorAll('[data-n]').forEach(b=>{b.classList.toggle('on',+b.dataset.n===n);b.setAttribute('aria-pressed',+b.dataset.n===n)});
    const est=o=>{const x=calc(o);return x.completo?'pagada':x.total>0?'con abono':'sin pagar'};
    const filas=pl.mov.slice(0,4).map(o=>`<li>${o.cuotas?'Cuota '+o.cuota+': ':''}${fDia(o.limite)} → <b>${fDia(pl.nuevo(o))}</b> · ${est(o)}</li>`).join('')+(pl.mov.length>4?`<li>y ${pl.mov.length-4} más</li>`:'');
    sh.querySelector('#mcPrev').innerHTML=pl.choque?`<div class="msg w">⚠️ No se puede: ya hay una cuota de ${esc(mesTxt(pl.choque.limite))} (${fDia(pl.choque.limite)}, ${est(pl.choque)}). Moverla atrás la pondría encima de esa.</div>`
      :`<ul class="small" style="margin:4px 0 0;padding-left:18px">${filas}</ul>${pl.fin?`<p class="small" style="margin:6px 0 0">La última cuota (${c.cuotas} de ${c.cuotas}) quedaría en <b>${esc(mesTxt(pl.fin.despues))}</b>, antes en ${esc(mesTxt(pl.fin.antes))}.</p>`:''}`;
    sh.querySelector('#mcSi').disabled=!!pl.choque};
  const ok=await new Promise(fin=>{const sh=hoja(`<h3>Mover desde esta cuota</h3><p class="hint" style="font-size:.9rem">${esc(c.nombre)} · cuota de ${esc(mesTxt(c.limite))}. Esta y las que vienen detrás se corren con sus pagos y comprobantes; las anteriores no se tocan. El reparto no cambia.</p>
    <div class="pills"><button type="button" class="pill" data-n="-1">‹ Un mes atrás</button><button type="button" class="pill" data-n="1">Un mes adelante ›</button></div>
    <div id="mcPrev"></div><button class="btn p" id="mcSi">Mover</button><button class="btn o" id="hNo">Cancelar</button>`);
    pinta(sh);sh.onclick=e=>{const b=e.target.closest('[data-n]');if(b){n=+b.dataset.n;pinta(sh);return}
      if(e.target.closest('#mcSi')){if(planMover(c,n).choque)return;sh._alCerrar=null;cerrarHoja();fin(true)}else if(e.target.closest('#hNo'))cerrarHoja()};sh._alCerrar=()=>fin(false)});
  if(!ok)return;const pl=planMover(c,n);if(pl.choque)return toast('No se movió: ya hay una cuota en ese mes.');
  const antes=pl.mov.map(o=>[o,o.limite,o.corte,o.desc?JSON.parse(JSON.stringify(o.desc)):null]);
  /* el descuento por meses se corre con las cuotas (Jei, 23 dic: "soluciona esa") */
  pl.mov.forEach(o=>{const nl=pl.nuevo(o);if(o.corte)o.corte=addMonthsISO(o.corte,n);o.limite=nl;
    if(o.desc){if(o.desc.desde)o.desc.desde=ymAdd(o.desc.desde,n);if(o.desc.hasta)o.desc.hasta=ymAdd(o.desc.hasta,n);if(o.desc.hastaFecha)o.desc.hastaFecha=addMonthsISO(o.desc.hastaFecha,n)}
    guardar('cuentas',o,{silencio:true})});
  const dir=n>0?'un mes adelante':'un mes atrás';
  const av={id:uid(),tipo:'edicion',pid:yo().id,cuentaId:c.id,para:c.compartida?entreDe(c):undefined,privado:!c.compartida,t1:`${T(yo().id)} movió ${c.nombre} ${dir}, desde la cuota de ${mesTxt(antes[0][1])}`,
    t2:pl.mov.length===1?`La cuota pasó del ${fDia(antes[0][1])} al ${fDia(c.limite)}.`:`${pl.mov.length} cuotas corridas: la primera ahora vence el ${fDia(c.limite)}.`,tag:'Cuota movida',fecha:Date.now()};
  guardar('avisos',av,{silencio:true});LEIDOS[av.id]=1;store.set('cc-leidos',LEIDOS);programarSync();render();
  toast('Cuota movida '+dir,15000,{texto:'Deshacer',fn:()=>{antes.forEach(([o,l,co,de])=>{const x=porId('cuentas',o.id)||o;x.limite=l;if(co)x.corte=co;if(de)x.desc=de;guardar('cuentas',x,{silencio:true})});
    const a2=porId('avisos',av.id);if(a2){a2.borrado=true;guardar('avisos',a2,{silencio:true})}programarSync();render();toast('Cuotas como estaban')}})};
ACT.anularPago=async a=>{const p=porId('pagos',a.dataset.p);if(!p||p.borrado)return;const c=porId('cuentas',p.cuentaId);if(!c)return;
  const recs=vivos('recibos').filter(r=>r.pagoId===p.id);
  const otros=(c.serie?vivos('cuentas').filter(o=>o.serie===c.serie):[c]).flatMap(o=>vivos('pagos').filter(q=>q.cuentaId===o.id&&q.id!==p.id).map(q=>({q,o}))).sort((x,y)=>(y.q.fecha+y.q.mod).localeCompare(x.q.fecha+x.q.mod)).slice(0,4);
  const etq=o=>o.limite?MESES[+o.limite.slice(5,7)-1].slice(0,3)+' '+o.limite.slice(0,4):o.nombre;
  const dest=await new Promise(ok=>{const sh=hoja(`<h3>¿Anular este pago?</h3><p class="hint" style="font-size:.9rem">${esc(descPagoPlano(p,c))} · ${fDia(p.fecha)}. La cuota ${c.cuotas?c.cuota+' de '+c.cuotas+' ':''}(${esc(etq(c))}) vuelve a quedar pendiente${personas().length>1&&c.compartida?' y se avisa a '+(personas().length>2?'los demás':esc(otrosNombres())):''}.</p>
    ${recs.length?`<b style="font-size:.9rem">¿Qué hago con ${recs.length===1?'su comprobante':'sus '+recs.length+' comprobantes'}?</b>${otros.map(({q,o})=>`<button class="btn o" data-d="${q.id}">Pasarlo al pago del ${fDia(q.fecha)} (${esc(etq(o))}, ${fmt(q.valor)})</button>`).join('')}<button class="btn o" data-d="borrar">Quitarlo junto con el pago</button>`:`<button class="btn d" data-d="borrar">Anular pago</button>`}
    <button class="btn o" data-d="no">Cancelar</button>`);sh.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;cerrarHoja();ok(b.dataset.d==='no'?null:b.dataset.d)}});
  if(!dest)return;const antes=[];const guarda=(col,r)=>antes.push([col,r,r.borrado,r.pagoId,r.cuentaId]);
  guarda('pagos',p);p.borrado=true;guardar('pagos',p,{silencio:true});
  const destP=dest!=='borrar'&&porId('pagos',dest);
  recs.forEach(r=>{guarda('recibos',r);if(destP){r.pagoId=destP.id;r.cuentaId=destP.cuentaId}else r.borrado=true;guardar('recibos',r,{silencio:true})});
  /* la siguiente cuota que se creó por este pago y aún no tiene pagos */
  if(c.serie&&!calc(c).completo)vivos('cuentas').filter(o=>o.serie===c.serie&&o.limite>c.limite&&!vivos('pagos').some(q=>q.cuentaId===o.id)&&(o.creada||0)>=(p.creada||p.mod||0)-1000).forEach(o=>{guarda('cuentas',o);o.borrado=true;guardar('cuentas',o,{silencio:true})});
  if(personas().length>1&&c.compartida)guardar('avisos',{id:uid(),tipo:'anulado',pid:yo().id,cuentaId:c.id,para:entreDe(c),t1:`${T(yo().id)} anuló un pago de ${c.nombre}: ${fmt(p.valor)}`,t2:`Era de la cuota ${c.cuotas?c.cuota+' de '+c.cuotas+' ':''}(${etq(c)}), que vuelve a quedar pendiente.`,tag:'Pago anulado',fecha:Date.now()},{silencio:true});
  programarSync();render();
  toast('Pago anulado',8000,{texto:'Deshacer',fn:()=>{antes.reverse().forEach(([col,r,bo,pg,cu])=>{r.borrado=bo;if(col==='recibos'){r.pagoId=pg;r.cuentaId=cu}guardar(col,r,{silencio:true})});
    const av=vivos('avisos').filter(x=>x.tipo==='anulado'&&x.cuentaId===c.id).pop();if(av){av.borrado=true;guardar('avisos',av,{silencio:true})}programarSync();render();toast('Pago recuperado')}})};
/* mover un pago a otra cuota de la misma cuenta (ej.: pagaste "la de diciembre" y era la de noviembre).
   Se lleva su comprobante y lo que se devolvió de ese pago; la cuota de origen vuelve a pendiente o vencida. Con Deshacer. */
ACT.moverPago=async a=>{const p=porId('pagos',a.dataset.p);if(!p||p.borrado)return;const c=porId('cuentas',p.cuentaId);if(!c)return;
  const ESTq=o=>{const y=calc(o);return y.completo?'Pagada':y.k==='vencida'?'Vencida':y.total>0?'Pagada en parte':'Al día'};
  const ops=hermanas(c).sort((x,y)=>{const ax=calc(x).completo?1:0,ay=calc(y).completo?1:0;return ax-ay||x.limite.localeCompare(y.limite)});
  if(!ops.length)return toast('Esta cuenta no tiene otras cuotas.');
  const destId=await new Promise(ok=>{const sh=hoja(`<h3>¿A qué cuota pasa este pago?</h3><p class="hint" style="font-size:.9rem">${esc(descPagoPlano(p,c))} · ${fDia(p.fecha)}. Ahora está en la cuota de ${esc(etqCuota(c))}.</p>
    ${ops.map(o=>`<button class="btn o" data-d="${o.id}">Cuota de ${esc(etqCuota(o))}${o.cuotas?' ('+o.cuota+' de '+o.cuotas+')':''} · ${ESTq(o)} · ${fmt(o.valor)}</button>`).join('')}<button class="btn o" data-d="">Cancelar</button>`);
    sh.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;cerrarHoja();ok(b.dataset.d||null)}});
  if(!destId)return;const d=porId('cuentas',destId);if(!d)return;
  const yaPag=calc(d).completo;
  if(!(await confirmar('¿Pasar el pago a la cuota de '+etqCuota(d)+'?','El pago de '+fmt(p.valor)+' queda en la cuota de '+esc(etqCuota(d))+(yaPag?' (que ya estaba pagada: quedaría con un pago de más)':'')+'. La de '+esc(etqCuota(c))+' vuelve a quedar '+(c.limite<hoyISO()?'vencida':'pendiente')+(calc(c).total-p.valor>0.005?' (con lo demás que tenga pagado)':'')+'.'+(personas().length>1&&c.compartida?' Se avisa a '+esc(listaNombres(entreDe(c).filter(id=>id!==yo().id).map(nombreDe)))+'.':''),'Pasar el pago')))return;
  const antes=[];const mueve=(col,r)=>{antes.push([col,r,r.cuentaId]);r.cuentaId=d.id;guardar(col,r,{silencio:true})};
  mueve('pagos',p);
  /* lo que se devolvió de ese pago (pagos "completo a medias") va con él */
  if(p.tipo==='medias')deudasDe(p).forEach(dd=>vivos('pagos').filter(q=>q.cuentaId===c.id&&q.tipo==='devolucion'&&q.pid===dd.de&&q.para===dd.para).forEach(q=>mueve('pagos',q)));
  vivos('recibos').filter(r=>r.pagoId===p.id).forEach(r=>mueve('recibos',r));
  /* como al anular: si al pagar se creó la cuota siguiente y la de origen ya no queda pagada, esa siguiente (sin pagos) se quita */
  const quitadas=[];if(c.serie&&!calc(c).completo)vivos('cuentas').filter(o=>o.serie===c.serie&&o.id!==d.id&&o.limite>c.limite&&!vivos('pagos').some(q=>q.cuentaId===o.id)&&(o.creada||0)>=(p.creada||p.mod||0)-1000).forEach(o=>{quitadas.push(o);o.borrado=true;guardar('cuentas',o,{silencio:true})});
  if(personas().length>1&&c.compartida)guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:d.id,para:entreDe(c),t1:`${T(yo().id)} pasó un pago de ${c.nombre} (${fmt(p.valor)}) a la cuota de ${etqCuota(d)}`,t2:`Antes estaba en la de ${etqCuota(c)}, que vuelve a quedar ${calc(c).completo?'pagada':c.limite<hoyISO()?'vencida':'pendiente'}.`,tag:'Pago movido',fecha:Date.now()});
  programarSync();ir('#detalle/'+d.id);
  toast('Pago pasado a la cuota de '+etqCuota(d),8000,{texto:'Deshacer',fn:()=>{antes.reverse().forEach(([col,r,cu])=>{r.cuentaId=cu;guardar(col,r,{silencio:true})});quitadas.forEach(o=>{o.borrado=false;guardar('cuentas',o,{silencio:true})});
    const av=vivos('avisos').filter(x=>x.tag==='Pago movido'&&x.cuentaId===d.id).pop();if(av){av.borrado=true;guardar('avisos',av,{silencio:true})}programarSync();ir('#detalle/'+c.id);toast('Pago devuelto a la cuota de '+etqCuota(c))}})};
const descPagoPlano=(p,c)=>textoPlano(descPago(p,c).replace(/<[^>]+>/g,''));
/* agregar comprobante desde Recibos adjuntos: va al pago más reciente sin comprobante (si todos tienen, al más reciente); sin pagos no hay botón */
function pagoParaRecibo(c){const ps=vivos('pagos').filter(p=>p.cuentaId===c.id&&p.tipo!=='devolucion').sort((a,b)=>(b.fecha+(b.mod||'')).localeCompare(a.fecha+(a.mod||'')));
  const con=new Set(vivos('recibos').filter(r=>r.cuentaId===c.id).map(r=>r.pagoId).filter(Boolean));return ps.find(p=>!con.has(p.id))||ps[0]||null}
ACT.agrRec=async a=>{const c=porId('cuentas',a.dataset.c);if(!c)return;const p=pagoParaRecibo(c);if(!p)return toast('Registra el pago para adjuntar su comprobante.');const f=await elegirComprobante();if(!f)return;
  await guardarRecibo(f,c.id,p.id);toast('Comprobante guardado en el pago de '+fmt(p.valor)+' del '+fDia(p.fecha));render()};
ACT.adjPago=async a=>{const f=await elegirComprobante();if(!f)return;await guardarRecibo(f,a.dataset.c,a.dataset.p);toast('Comprobante agregado a ese pago');render()};
/* la hoja se cierra al elegir, al cancelar, con el botón atrás del celular (busca data-k="no") o si sales de la pantalla */
function elegirComprobante(){return new Promise(ok=>{const s=hoja(`<h3>Agregar comprobante</h3><button class="btn p" data-k="f">Tomar foto</button><button class="btn o" data-k="g">Elegir de la galería</button><button class="btn o" data-k="p">Elegir PDF</button><button class="btn o" data-k="no">Cancelar</button>`);
  s.dataset.cerrarAlSalir='1';
  s.onclick=async e=>{if(e.target===s)return ok(null);const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;cerrarHoja();if(k==='no')return ok(null);ok(await pedirArchivo(k==='p'?'application/pdf':'image/*',k==='f'))}})}
async function guardarRecibo(file,cuentaId,pagoId,fecha,tipo){const id=uid();await idb.set(id,file);const ext=(file.name&&file.name.includes('.'))?'':(/pdf/.test(file.type)?'.pdf':'.jpg');
  return guardar('recibos',{id,cuentaId,pagoId,pid:yo().id,disp:DISP,nombre:(file.name||(tipo==='factura'?'factura':'comprobante'))+ext,...(tipo?{tipo}:{}),mime:file.type||'application/octet-stream',tam:file.size,fecha:fecha||hoyISO(),vistoPor:[yo().id]})}

/* =================== REGISTRAR PAGO (y "Guardar recibo" desde Compartir) =================== */
function pendientesPara(sel){const hoyM=ymHoy();return visibles().filter(c=>c.id===sel||(!calc(c).completo&&ym(c.limite)<=ymAdd(hoyM,1))).sort((a,b)=>String(a.limite).localeCompare(b.limite))}
function calcPago(){
  const c=porId('cuentas',F.sel);if(!c)return null;const x=calc(c);const ms=c.compartida?entreDe(c):[];
  let q=esUna(c)?c.division.quien:(F.quien||yo().id);
  if(c.compartida&&!esUna(c)&&!ms.includes(q)){q=ms.includes(yo().id)?yo().id:ms[0];F.quien=q}
  /* los demás que comparten la cuenta (sin quien pagó) y a quiénes les llega el aviso (sin quien lo registra) */
  const os=ms.filter(id=>id!==q),avisa=ms.filter(id=>id!==yo().id);const o={id:os[0]||'_b'};
  const nom=c.nombre;let tipo,sug,deudas=[],t1,t2,tag;
  if(esUna(c)){tipo='una';sug=x.resta}
  else if(!c.compartida){tipo='individual';sug=x.resta}
  else{const rem=id=>r2(Math.max(0,parte(c,id)-(x.ap[id]||0)));const myRem=rem(q);
    tipo=F.modo||'medias';sug=tipo==='aporte'?myRem:x.resta;F._myRem=myRem;F._rems=os.map(id=>[id,rem(id)])}
  const v=F.valorTocado?money(F.valor):sug;
  if(tipo==='una'){t1=`${T(q)} pagó el recibo de ${nom} por ${fmt(v)}`;t2=v<x.resta?`Faltan ${fmt(x.resta-v)} para completarlo.`:`La paga solo ${T(q)}: ${os.length?listaNombres(os.map(T))+(os.length===1?' no debe':' no deben')+' nada.':'nadie más debe nada.'}`;tag='La paga '+nombreDe(q);tipo='individual'}
  else if(tipo==='individual'){t1=`${T(q)} pagó el recibo de ${nom} por ${fmt(v)}`;t2=v<x.resta?`Faltan ${fmt(x.resta-v)} para completarlo.`:'Es solo '+(q===yo().id?'tuya':'suya')+': queda en el historial.';tag=c.duenio===yo().id?'Solo mía':'Solo de '+nombreDe(c.duenio)}
  else if(tipo==='aporte'){const ft={};personas().forEach(p=>ft[p.id]=r2(Math.max(0,parte(c,p.id)-(x.ap[p.id]||0)-(p.id===q?v:0))));if(v>=x.resta)personas().forEach(p=>ft[p.id]=0);t1=`${T(q)} aportó ${fmt(v)} al recibo de ${nom}`;t2=faltasTexto(c,ft);tag='Aporte parcial'}
  else if(tipo==='medias'){/* lo que pagó de más quien pagó todo se reparte como deuda de cada uno de los demás, hasta su parte */
    let resto=r2(Math.max(0,v-F._myRem));F._rems.forEach(([id,r])=>{const d=r2(Math.min(r,resto));resto=r2(resto-d);if(d>0)deudas.push({de:id,para:q,valor:d})});
    t1=`${T(q)} pagó completo el recibo de ${nom} por ${fmt(v)}`;
    t2=deudas.length===1?`Era a medias: ${T(deudas[0].de)} le debe a ${T(q)} su parte, ${fmt(deudas[0].valor)}.`:deudas.length?`Era a medias: a ${T(q)} le deben su parte ${listaNombres(deudas.map(d=>T(d.de)+' ('+fmt(d.valor)+')'))}.`:`${os.length===1?T(os[0])+' ya había puesto su parte':'Los demás ya habían puesto su parte'}: nadie debe nada.`;tag='Pago completo a medias'}
  else{t1=`${T(q)} pagó completo el recibo de ${nom} por ${fmt(v)}`;t2=`${T(q)} lo asumió todo: nadie debe nada.`;tag='Pago completo'}
  return{c,x,tipo,valor:v,sug,deudas,deuda:deudas[0]||null,t1,t2,tag,q,o,avisa}}
/* Registrar pago, "Guardar recibo" (llega desde Compartir de otra app) y "Subir comprobante" (desde la app,
   para cuando la otra app no tiene Compartir). Pasos numerados: 1 comprobante · 2 cuenta · 3 valor y fecha. */
const urlDe=f=>f.__url||(f.__url=URL.createObjectURL(f));
function tirasComprobantes(conRecibo,compartido){const fs=F.archivos||[];
  return`<div class="comps">${fs.map((f,i)=>`<div class="comp">${/pdf/.test(f.type)||/\.pdf$/i.test(f.name||'')?'<span class="comp-pdf">PDF</span>':`<img src="${urlDe(f)}" alt="">`}<span class="comp-n">${esc(f.name||'comprobante')}</span><button type="button" class="comp-x" data-act="pQuitar" data-i="${i}" aria-label="Quitar ${esc(f.name||'comprobante')}">✕</button></div>`).join('')}
   ${compartido?'':`<button type="button" class="comp comp-mas" data-act="pAgregar"><b>＋</b><span>${fs.length?'Agregar otro':conRecibo?'Elegir comprobante':'Adjuntar (opcional)'}</span></button>`}</div>`}
/* Jei, 24 dic (Guardar recibo desde Compartir): si la cuenta ya tiene un pago de los últimos 30 días (en esta cuota o en otra de la misma cuenta),
   se ofrece agregar el comprobante a ese pago en vez de crear un pago nuevo en la cuota siguiente */
function pagoReciente(c){if(!c)return null;const lim=(()=>{const d=new Date();d.setDate(d.getDate()-30);return isoOf(d)})();let mejor=null;
  [c,...hermanas(c)].forEach(o=>vivos('pagos').forEach(p=>{if(p.cuentaId!==o.id||p.tipo==='devolucion'||!p.fecha||p.fecha<lim)return;
    if(!mejor||(p.fecha+(p.creada||0))>(mejor.p.fecha+(mejor.p.creada||0)))mejor={p,cuota:o}}));return mejor}
const mesCuota=o=>{const d=pISO(o.limite||o.corte||hoyISO());return MESES[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():'')};
function vPagar(id,modo){const compartido=modo===true,subir=modo==='subir',conRecibo=compartido||subir;
  /* entrando desde una cuenta (Registrar pago en su detalle): solo esa cuenta, sin la lista de las demás */
  const cFija=id&&!modo?porId('cuentas',id):null;const fija=!!cFija&&!cFija.borrado&&!calc(cFija).completo;
  if(F.sel===undefined){F.sel=id||(pendientesPara()[0]||{}).id;F.quien=yo().id;F.modo='medias';F.archivos=F.archivos||[];if(fija&&!cFija.compartida)F.quien=cFija.duenio}
  if(fija)F.sel=cFija.id;
  if(compartido&&!F.cargado){F.cargado=true;cargarCompartidos().then(fs=>{F.cargaLista=true;if(fs.length)F.archivos=fs;if(rutaActual().v==='elegir')render()})}
  const titulo=compartido?'Guardar recibo':subir?'Subir comprobante':'Registrar pago';
  const cs=fija?[cFija]:pendientesPara(F.sel);
  if(!cs.length)return`${bar(titulo)}<main><div class="empty">No hay cuentas pendientes.<br><a href="#nueva" style="color:var(--brand);font-weight:600">Crear una cuenta</a></div></main>`;
  const r=calcPago();const c=r&&r.c;const nA=(F.archivos||[]).length;
  const opt=(on,act,data,tit,sub,der='')=>`<button type="button" class="opt ${on?'on':''}" data-act="${act}" ${data} aria-pressed="${on}"><span class="radio"></span><span style="flex:1;min-width:0"><b>${tit}</b><br><span class="small">${sub}</span></span>${der}</button>`;
  const paso=(n,t,sub='')=>`<div class="paso"><span class="paso-n">${n}</span><span><b>${t}</b>${sub?`<br><span class="small">${sub}</span>`:''}</span></div>`;
  const bloqueRec=`<div class="card">${paso(conRecibo?1:3,conRecibo?'El comprobante':'Comprobante del pago',compartido?(nA?'✓ '+(nA===1?'Llegó':'Llegaron '+nA)+' desde otra app o una web.':F.cargaLista?'No llegó ningún comprobante.':'Cargando lo que compartiste…'):subir?'La foto o el PDF que te dio el banco o la app donde pagaste.':'Opcional: la foto o el PDF del pago.')}${tirasComprobantes(conRecibo,compartido)}</div>`;
  const pr=compartido&&c?pagoReciente(c):null,aEse=!!pr&&(F.aEseId===F.sel?F.aEse!==false:true);
  return`${bar(titulo,id?'#detalle/'+id:'#inicio')}<main class="pagar">
   ${conRecibo?bloqueRec:''}
   ${fija?(()=>{const x=calc(cFija),v=x.k==='vencida'?vencInfo(cFija):null;return`<div class="card">${paso(1,'Cuenta que vas a pagar')}
    <div class="line"><span class="ini ico">${iconoDe(cFija)}</span><span style="flex:1;min-width:0"><b>${esc(cFija.nombre)}</b><br><span class="small">${esc(subLinea(cFija,x))}</span></span><b style="font-size:.95rem">${fmt(cFija.valor)}</b></div>
    ${v&&v.n>1?`<p class="hint" style="margin:0">Este pago es para la cuota de ${fDia(cFija.limite)}. Las otras ${v.n-1===1?'cuota vencida se paga':v.n-1+' cuotas vencidas se pagan'} aparte.</p>`:''}
    ${(()=>{const vieja=hermanas(cFija).filter(o=>o.limite<cFija.limite&&!calc(o).completo).sort((a,b)=>a.limite.localeCompare(b.limite))[0];return vieja?`<div class="msg w"><span>La cuota de <b>${esc(etqCuota(vieja))}</b> es más vieja y sigue sin pagar.</span><a href="#pagar/${vieja.id}" style="color:var(--brand);font-weight:600">Aplicar este pago a la de ${esc(etqCuota(vieja))}</a></div>`:''})()}
    <a href="#pagar" class="small" style="color:var(--brand);font-weight:600;align-self:flex-start">Pagar otra cuenta</a></div>`})():`<div class="card">${paso(conRecibo?2:1,'¿Qué cuenta pagaste?')}
   ${cs.map(k=>{const x=calc(k);return opt(k.id===F.sel,'pSel',`data-id="${k.id}"`,esc(k.nombre),esc(subLinea(k,x)),`<b style="font-size:.85rem">${fmt(k.valor)}</b>`)}).join('')}${pr?`<div class="msg w" style="flex-direction:column;align-items:stretch;gap:8px"><span><b>${esc(c.nombre)}</b> ya tiene un pago de ${fmt(pr.p.valor)} del ${esc(fDia(pr.p.fecha))} (cuota de ${esc(mesCuota(pr.cuota))}). ¿Qué hago con este comprobante?</span>
    ${opt(aEse,'pAEse','data-v="1"','Agregarlo a ese pago','No se crea un pago nuevo')}${opt(!aEse,'pAEse','data-v="0"','Es un pago nuevo (cuota de '+esc(mesCuota(c))+')','Se guarda como un pago más')}</div>`:''}</div>`}
   ${aEse?'':`<div class="card">${paso(conRecibo?3:2,'¿Cuánto y cuándo?')}
   ${c&&!esUna(c)&&(c.compartida||SES.local)&&quienesPago(c).length>1?`<span class="l" style="margin:0">¿Quién pagó?</span><div class="pills">${quienesPago(c).map(p=>`<button class="pill ${F.quien===p.id?'on':''}" data-act="pQuien" data-p="${p.id}">${esc(p.nombre)}${p.id===yo().id?' (tú)':''}</button>`).join('')}</div>`:''}
   ${c&&esUna(c)?`<p class="hint">La paga solo ${esc(nombreDe(c.division.quien))}${c.division.quien===yo().id?' (tú)':''}: no hay partes que dividir.</p>`:''}
   ${c&&c.compartida&&!esUna(c)?`<span class="l" style="margin:0">¿Cómo pagaste?</span>${[['medias','Pago completo a medias',quienesPago(c).length>2?'Pagué todo, los demás me deben su parte':'Pagué todo, la otra persona me debe su parte'],['completo','Pago completo','Pagué todo, nadie debe nada']].map(([k,t,s])=>opt(F.modo===k,'pModo',`data-m="${k}"`,t,s)).join('')}`:''}
   <div><label class="l" for="pVal">Valor que pagaste</label><input class="in" id="pVal" inputmode="decimal" data-f="valor" data-live="pago" data-money value="${esc(fmtIn(F.valorTocado?F.valor:(r?r.sug:'')))}" style="font-size:1.2rem;font-weight:700"></div>
   <div><label class="l" for="pFecha">Fecha del pago <span class="small">(opcional)</span></label><div style="display:flex;gap:8px;align-items:center"><input class="in" id="pFecha" type="date" max="${hoyISO()}" value="${esc(F.fechaPago||'')}" data-f="fechaPago" data-live="pFecha" style="flex:1">${F.fechaPago?'<button class="btn o sm" data-act="pHoy" style="width:auto">Hoy</button>':''}</div>
    <p class="hint" id="pFechaHint">${F.fechaPago&&F.fechaPago!==hoyISO()?'Se guarda como pagado el '+fLarga(F.fechaPago)+'.':'Si lo dejas vacío, queda pagado hoy, en este momento.'}</p></div></div>`}
   ${conRecibo?'':bloqueRec}
   ${conRecibo?'':'<p class="hint">Tip: si pagaste en otra app, compártele el comprobante a Cuentas Claras, o usa <a href="#subir" style="color:var(--brand);font-weight:600">Subir comprobante</a>.</p>'}
   ${aEse?'':'<div class="msg" id="pMsg"></div>'}
   <button class="btn p" data-act="pGuardar">${aEse?'Guardar comprobante'+(nA>1?'s':'')+' en el pago del '+esc(fDia(pr.p.fecha)):conRecibo?'Guardar pago y comprobante'+(nA>1?'s':''):'Guardar pago de '+(c?esc(c.nombre):'')}</button></main>`}
LIVE.pago=()=>{F.valorTocado=true;pintarMsgPago()};
const fLarga=iso=>{const d=pISO(iso);return d.getDate()+' de '+MESES[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' de '+d.getFullYear():'')};
/* fecha del pago: vacía = hoy (ahora). No se aceptan fechas futuras. */
function fechaPagoOk(){const f=F.fechaPago||'';if(!f)return hoyISO();if(!/^\d{4}-\d{2}-\d{2}$/.test(f))return null;return f>hoyISO()?null:f}
LIVE.pFecha=()=>{const h=$('#pFechaHint');if(!h)return;const f=F.fechaPago||'';h.style.color='';
  if(f&&f>hoyISO()){h.textContent='La fecha no puede ser después de hoy.';h.style.color='var(--bt)'}else h.textContent=f&&f!==hoyISO()?'Se guarda como pagado el '+fLarga(f)+'.':'Si lo dejas vacío, queda pagado hoy, en este momento.';pintarMsgPago()};
const conFecha=(t,f)=>(t?t.replace(/[\s.]*$/,'')+'. ':'')+'Pagado el '+fLarga(f)+'.';
ACT.pHoy=()=>{F.fechaPago='';render()};
function pintarMsgPago(){const r=calcPago();const el=$('#pMsg');if(!r||!el)return;const priv=!r.c.compartida;const fp=fechaPagoOk();if(fp&&fp!==hoyISO())r.t2=conFecha(r.t2,fp);
  el.innerHTML=`<span class="small" style="color:inherit;opacity:.8">${priv?'Se guarda así'+(r.q===yo().id?' (no se avisa a '+(personas().length>2?'los demás':esc(otrosNombres()))+')':'')+':':r.avisa.length?'A '+esc(listaNombres(r.avisa.map(nombreDe)))+' le llegará:':'Se guarda así:'}</span><b>${textoAviso(r.t1)}</b><span>${textoAviso(r.t2)}</span>`}
VISTAS.pagar=id=>vPagar(id,false);VISTAS.elegir=()=>vPagar(null,true);VISTAS.subir=()=>vPagar(null,'subir');
POST.pagar=POST.elegir=POST.subir=()=>pintarMsgPago();
ACT.pSel=a=>{F.sel=a.dataset.id;F.valorTocado=false;const c=porId('cuentas',F.sel);if(c&&!c.compartida)F.quien=c.duenio;render()};
ACT.pQuien=a=>{F.quien=a.dataset.p;F.valorTocado=false;render()};
ACT.pModo=a=>{F.modo=a.dataset.m;F.valorTocado=false;render()};
ACT.pFile=async a=>{const k=a.dataset.k;const fs=await pedirArchivos(k==='p'?'application/pdf':'image/*',k==='f');if(fs.length){F.archivos=(F.archivos||[]).concat(fs);render()}};
ACT.pQuitar=a=>{const f=F.archivos.splice(+a.dataset.i,1)[0];if(f&&f.__url)URL.revokeObjectURL(f.__url);render()};
ACT.pAgregar=async()=>{const f=await new Promise(ok=>{const s=hoja(`<h3>Agregar comprobante</h3><button class="btn p" data-k="f">📷 Tomar foto</button><button class="btn o" data-k="g">🖼️ Elegir de la galería</button><button class="btn o" data-k="p">📄 Elegir PDF</button><button class="btn o" data-k="x">Cancelar</button>`);
  s.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;cerrarHoja();if(k==='x')return ok([]);ok(await pedirArchivos(k==='p'?'application/pdf':'image/*',k==='f'))}});
  if(f.length){F.archivos=(F.archivos||[]).concat(f);render()}};
ACT.pAEse=a=>{F.aEseId=F.sel;F.aEse=a.dataset.v==='1';render()};
ACT.pGuardar=async a=>{const r=calcPago();if(!r)return;
  if(rutaActual().v==='elegir'){const pr=pagoReciente(r.c);if(pr&&(F.aEseId===F.sel?F.aEse!==false:true)){const fs=F.archivos||[];if(!fs.length)return toast('Todavía no llega el comprobante.');
    a.disabled=true;for(const f of fs)await guardarRecibo(f,pr.cuota.id,pr.p.id,pr.p.fecha);limpiarCompartidos();
    toast((fs.length>1?'Comprobantes guardados':'Comprobante guardado')+' en el pago de '+fmt(pr.p.valor)+' del '+fDia(pr.p.fecha));irSin('#detalle/'+pr.cuota.id);return}}if(!(r.valor>0))return toast('Escribe el valor que pagaste.');
  if(rutaActual().v==='subir'&&!(F.archivos||[]).length)return toast('Agrega la foto o el PDF del comprobante.');
  const fecha=fechaPagoOk();if(!fecha)return toast('La fecha del pago no puede ser después de hoy.');const antes=fecha!==hoyISO();
  {const d=pagoRepetido(r.c);if(d&&!(await confirmar('¿Ya registraste este pago?',`Esta cuota ya está pagada${d.valor?` (último pago: ${fmt(d.valor)} de ${esc(nombreDe(d.pid))}${d.fecha?' el '+esc(fDia(d.fecha)):''})`:''}. Si es el mismo pago, no lo guardes otra vez: quedaría contado dos veces.`,'Es otro pago, guardar')))return}
  if(antes)r.t2=conFecha(r.t2,fecha);
  a.disabled=true;
  const p={id:uid(),cuentaId:r.c.id,pid:r.q,tipo:r.tipo,valor:r.valor,fecha,deuda:r.deuda,deudas:r.deudas.length?r.deudas:undefined,creadoPor:yo().id,creada:Date.now()};guardar('pagos',p);
  for(const f of F.archivos||[])await guardarRecibo(f,r.c.id,p.id,fecha);
  guardar('avisos',{id:uid(),tipo:'pago',pid:r.q,cuentaId:r.c.id,pagoId:p.id,para:r.c.compartida?entreDe(r.c):undefined,t1:r.t1,t2:r.t2,tag:r.tag,fecha:Date.now(),fechaPago:fecha,privado:!r.c.compartida,recibo:(F.archivos||[]).length>0});
  LEIDOS[DB.avisos[DB.avisos.length-1].id]=1;store.set('cc-leidos',LEIDOS);
  if(rutaActual().v==='elegir')limpiarCompartidos();
  toast(r.c.compartida&&r.avisa.length?'Pago guardado. Se le avisa a '+listaNombres(r.avisa.map(nombreDe))+'.':'Pago guardado.');
  /* volver al detalle sin dejar el formulario de pago en el historial (la flecha no regresa al formulario) */
  const {v,arg}=rutaActual();if(v==='pagar'&&arg===r.c.id&&history.length>1&&CAMINO[CAMINO.length-2]==='#detalle/'+r.c.id)history.back();else irSin('#detalle/'+r.c.id)};
async function cargarCompartidos(){try{const c=await caches.open('cc-compartido');const ks=await c.keys();const fs=[];for(const k of ks){const r=await c.match(k);const b=await r.blob();fs.push(new File([b],decodeURIComponent(r.headers.get('X-Nombre')||'comprobante'),{type:b.type}))}return fs}catch(e){return[]}}
async function limpiarCompartidos(){try{await caches.delete('cc-compartido')}catch(e){}}

/* =================== NUEVA / EDITAR CUENTA =================== */
VISTAS.nueva=id=>{
  const ed=id?porId('cuentas',id):null;
  if(!F.init){F.init=1;if(ed)Object.assign(F,{nombre:ed.nombre,categoria:ed.categoria||'Otros',valor:String(ed.valor),corte:ed.corte||'',limite:ed.limite||'',periodo:ed.periodo||'mensual',quincena:ed.quincena||1,compartida:!!ed.compartida,div:(ed.division||{}).tipo||'mitad',a:String((ed.division||{}).a??''),quienPaga:(ed.division||{}).quien||yo().id,entre:ed.compartida?entreDe(ed):personas().map(p=>p.id),...porDeF(ed),repite:repiteDe(ed),cuotas:ed.cuotas?String(ed.cuotas):'',cuota:String(ed.cuota||1),credito:ed.credito?String(ed.credito):'',saldo:'',seguro:ed.seguro?String(ed.seguro):'',tasa:ed.tasa?String(ed.tasa).replace('.',','):'',tasaU:ed.tasaU||'EM',...tasasDeCuenta(ed),tasaMora:ed.tasaMora?numTxt(ed.tasaMora):'',link:ed.link||'',recordar:recordarDe(ed),nota:ed.nota||'',icono:ed.icono||''});
    else Object.assign(F,{nombre:'',categoria:'Servicios',valor:'',corte:'',limite:'',periodo:'mensual',quincena:1,compartida:true,div:'mitad',a:'',quienPaga:yo().id,entre:personas().map(p=>p.id),repite:'mes',cuotas:'',cuota:'1',link:'',recordar:{d3:true,d1:true,dia:true,vence:true},nota:'',icono:'',vencN:0})}
  if(!F.descInit){F.descInit=1;const dv=ed&&descVigente(ed,ed.limite);Object.assign(F,dv?{descOn:true,descTipo:dv.tipo,descV:String(dv.v),descMeses:String(mesesDesc(ed.limite,dv.hasta)),descModo:dv.hastaFecha?'fecha':'meses',descHasta:dv.hastaFecha||'',valor:String(valorNormalDe(ed))}:{descOn:false,descTipo:'monto',descV:'',descMeses:'3',descModo:'meses',descHasta:''})}
  const ps=personas(),qc=DB.hogar.cfg||{q1d:1,q1h:15,q2d:16};
  const seg=(on,act,d,l)=>`<button type="button" class="${on?'on':''}" data-act="${act}" data-v="${d}">${l}</button>`;
  const iaOk=CFG.ia;
  return`${bar(ed?'Editar cuenta':'Nueva cuenta',ed?'#detalle/'+id:'#inicio')}<main>
  ${ed?'':`${iaOk?`<button class="btn o" data-act="iaRecibo" id="iaBtn">${I.ia} Llenar con foto del recibo (IA)</button>`:''}${F.reciboIA?`<p class="hint" style="margin:0">📄 Al guardar, la factura que leyó la IA queda guardada en la cuenta (sección "Factura de la empresa"), para todos los que la comparten. <button class="lnk d" data-act="iaQuitarFac">No guardarla</button></p>`:''}<button class="btn o sm" data-go="#importar" style="align-self:center">¿Tienes varias? Importar desde Excel</button>`}
  <div><label class="l" for="nNom">Nombre de la cuenta</label><input class="in" id="nNom" data-f="nombre" data-live="icono" value="${esc(F.nombre)}" placeholder="Ej.: Energía"></div>
  <div class="card ico-card"><div class="line"><span class="ini ico big" id="nIco">${F.icono||iconoAuto({nombre:F.nombre,categoria:F.categoria})}</span><span style="flex:1"><b>Ícono</b><br><span class="small" id="nIcoTxt">${F.icono?'Elegido por ti':'Automático: según el nombre o la categoría'}</span></span><button type="button" class="btn o sm" data-act="nIcoVer">${F.verIco?'Listo':'Cambiar'}</button></div>
   ${F.verIco?`<div class="ico-grid"><button type="button" class="pill ${!F.icono?'on':''}" data-act="nIco" data-v="">Automático</button>${ICONOS_ELEGIR.map(e=>`<button type="button" class="ico-op ${F.icono===e?'on':''}" data-act="nIco" data-v="${e}" aria-label="Ícono ${e}">${e}</button>`).join('')}</div>`:''}</div>
  <div><span class="l">Categoría</span><div class="pills">${CATS.map(k=>`<button type="button" class="pill ${F.categoria===k?'on':''}" data-act="nCat" data-v="${k}">${k}</button>`).join('')}</div></div>
  <div><label class="l" for="nVal">Valor</label><input class="in" id="nVal" data-f="valor" data-live="parts" data-money inputmode="decimal" value="${esc(fmtIn(F.valor))}" placeholder="$ 0"></div>
  <div class="card descbox"><label class="line" style="gap:10px;cursor:pointer"><span style="flex:1"><b>🏷️ Descuento por unos meses</b><br><span class="small">Opcional. Por ejemplo, una promoción de 3 meses.</span></span><input type="checkbox" data-f="descOn" data-live="desc" ${F.descOn?'checked':''} aria-label="Tiene descuento"></label>
   <div id="descCampos" ${F.descOn?'':'hidden'}><div class="segc" style="margin:8px 0">${seg(F.descTipo!=='pct','descTipo','monto','$ menos')}${seg(F.descTipo==='pct','descTipo','pct','% menos')}</div>
    <div class="row2"><div><label class="l" for="nDescV">${F.descTipo==='pct'?'Porcentaje':'Cuánto menos'}</label><input class="in" id="nDescV" data-f="descV" data-live="desc" inputmode="decimal" value="${esc(F.descV)}" placeholder="${F.descTipo==='pct'?'Ej.: 20':'$ 0'}"></div><div class="descm" ${F.descModo==='fecha'?'hidden':''}><label class="l" for="nDescM">¿Por cuántos meses?</label><input class="in" id="nDescM" data-f="descMeses" data-live="desc" inputmode="numeric" value="${esc(F.descMeses)}" placeholder="3"></div><div class="descf" ${F.descModo==='fecha'?'':'hidden'}><label class="l" for="nDescH">¿Hasta qué fecha?</label><input class="in" id="nDescH" type="date" data-f="descHasta" data-live="desc" value="${esc(F.descHasta||'')}"></div></div>
    <div class="segc" style="margin:8px 0 0">${seg(F.descModo!=='fecha','descModo','meses','Por meses')}${seg(F.descModo==='fecha','descModo','fecha','Hasta una fecha')}</div>
    <p class="hint" id="nDescTx" style="margin-top:6px"></p></div></div>
  <div class="row2"><div><label class="l" for="nCor">Fecha de corte <span class="small">(opcional)</span></label><input class="in" id="nCor" type="date" data-f="corte" value="${esc(F.corte)}"></div><div><label class="l" for="nLim">Pagar hasta <span class="small">(obligatoria)</span></label><input class="in" id="nLim" type="date" data-f="limite" data-live="lim" value="${esc(F.limite)}"></div></div>
  <p class="hint"><b>Pagar hasta</b> es el último día para pagar sin que se venza. <b>Fecha de corte</b> es el día en que cierran la factura (sale en recibos de tarjetas de crédito y algunos servicios); solo la ves en el detalle y en el Calendario. Si no la sabes o no aplica, déjala vacía.</p>${'<div id="nVenc"></div>'}
  <div><span class="l">¿Cómo la quieres organizar?</span><div class="segc">${seg(F.periodo==='mensual','nPer','mensual','Mensual')}${seg(F.periodo==='quincenal','nPer','quincenal','Quincenal')}</div></div>
  ${F.periodo==='quincenal'?`<div><span class="l">¿En qué quincena entra?</span><div class="row2"><button type="button" class="pill ${F.quincena===1?'on':''}" data-act="nQ" data-v="1" style="min-height:44px">1.ª · del ${qc.q1d} al ${qc.q1h}</button><button type="button" class="pill ${F.quincena===2?'on':''}" data-act="nQ" data-v="2" style="min-height:44px">2.ª · del ${qc.q2d} a fin de mes</button></div></div>`:''}
  <div><span class="l">¿De quién es esta cuenta?</span><div class="segc">${seg(F.compartida,'nComp','1','Compartida')}${seg(!F.compartida,'nComp','0','Solo mía')}</div></div>
  ${F.compartida?(()=>{const ms=entreF(),ots=ms.filter(id=>id!==F.quienPaga),avs=ms.filter(id=>id!==yo().id).map(nombreDe);return`<div class="card">
   ${ps.length>2?`<span class="l" style="margin:0">¿Con quién se comparte?</span><div class="pills">${ps.map(p=>{const on=ms.includes(p.id),fijo=p.id===yo().id&&!SES.local;return`<button type="button" class="pill ${on?'on':''}" data-act="nEntre" data-v="${p.id}" aria-pressed="${on}" ${fijo?'disabled':''}>${on?'✓ ':''}${esc(p.nombre)}${p.id===yo().id?' (tú)':''}</button>`}).join('')}</div><p class="hint" style="margin:0">Solo quienes marques ven esta cuenta, ponen su parte y reciben sus avisos.</p>`:''}
   <p class="hint" style="margin:0">Se reparte <b>mitad y mitad</b>. Al registrar cada pago eliges quién pagó y si fue <b>a medias</b> (la otra persona te debe su parte) o <b>completo</b> (nadie debe nada).</p>${F.div!=='mitad'?`<p class="hint" style="margin:0">Esta cuota quedó guardada como "${esc(divNombre(F.div,ms.length))}${F.div==='una'?' '+esc(nombreDe(F.quienPaga)):''}" y se mantiene así.</p>`:''}<div id="nParts"></div>${avs.length?`<p class="hint">${esc(listaNombres(avs))} ${avs.length===1?'recibirá':'recibirán'} un aviso de que creaste esta cuenta.</p>`:''}</div>`})():''}
  <div class="card"><b>¿Se repite?</b><div class="pills">${[['no','No'],['mes','Cada mes'],['quincena','Cada quincena']].map(([k,l])=>`<button type="button" class="pill ${F.repite===k?'on':''}" data-act="nRep" data-v="${k}" aria-pressed="${F.repite===k}">${l}</button>`).join('')}</div>
   ${F.repite==='no'?'<p class="hint">Se paga una sola vez.</p>':`<p class="hint">Al pagarla, la app crea sola la siguiente con la próxima fecha${F.repite==='quincena'?' (15 días después)':' (el mes siguiente)'}.</p>
   <div class="row2"><div><label class="l" for="nCuotas">¿Cuántas cuotas son? (opcional)</label><input class="in" id="nCuotas" inputmode="numeric" data-f="cuotas" data-live="cuotas" value="${esc(F.cuotas)}" placeholder="Sin fin"></div>
   <div id="nCuotaW" ${money(F.cuotas)>1?'':'hidden'}><label class="l" for="nCuota">Esta es la cuota n.º</label><input class="in" id="nCuota" inputmode="numeric" data-f="cuota" data-live="cuotas" value="${esc(F.cuota)}"></div></div>
   <div id="nCredW" ${money(F.cuotas)>1?'':'hidden'}><label class="l" for="nCred">Valor total del crédito (opcional)</label><input class="in" id="nCred" inputmode="numeric" data-f="credito" data-money value="${esc(fmtIn(F.credito||''))}" placeholder="Ej.: $ 2.000.000"><p class="hint" style="margin-top:4px">En Resumen verás la cuota frente al total, cuánto debes y cuánto llevas pagado.</p>
    <details class="feat" ${F.saldo||F.seguro||F.tasa?'open':''}><summary>Para que el saldo quede más exacto (opcional)</summary>
     <label class="l" for="nSaldo">Saldo que debes hoy (según tu banco)</label><input class="in" id="nSaldo" inputmode="numeric" data-f="saldo" data-money value="${esc(fmtIn(F.saldo||''))}" placeholder="Ej.: $ 169.003">
     <p class="hint" style="margin-top:4px">Si lo anotas, manda sobre el cálculo. Desde ahí la app sigue restando cada cuota que pagues.</p>
     <div class="row2"><div><label class="l" for="nSeg">Seguro u otros cargos por cuota</label><input class="in" id="nSeg" inputmode="numeric" data-f="seguro" data-money value="${esc(fmtIn(F.seguro||''))}" placeholder="$ 0"></div>
     <div></div></div>
     <div class="row3"><div><label class="l" for="nTasaEM">Tasa % E.M.</label><input class="in" id="nTasaEM" inputmode="numeric" data-pct data-f="tasaEM" value="${esc(F.tasaEM||'')}" placeholder="Ej.: 1,99"></div>
      <div><label class="l" for="nTasaEA">Tasa % E.A.</label><input class="in" id="nTasaEA" inputmode="numeric" data-pct data-f="tasaEA" value="${esc(F.tasaEA||'')}" placeholder="Ej.: 26,67"></div>
      <div><label class="l" for="nMora">Mora % E.A.</label><input class="in" id="nMora" inputmode="numeric" data-pct data-f="tasaMora" value="${esc(F.tasaMora||'')}" placeholder="Ej.: 28,02"></div></div>
     <p class="hint" style="margin-top:4px">Escribe la tasa mensual (E.M.), la anual (E.A.) o las dos: cada cuadro va por su lado. Para el saldo se usa la E.M. si la pones; si no, la E.A. La tasa de mora es la que cobra el banco si te atrasas (opcional).</p>
     <p class="hint" style="margin-top:4px">Si no pones la tasa, la app la calcula con el valor del crédito, la cuota y el número de cuotas.</p></details></div>
   <p class="hint">Ej.: un crédito de 24 cuotas. Al pagar la última, se termina sola. Déjalo vacío si no tiene fin (luz, internet).</p>`}</div>
  <div><label class="l" for="nLink">Página para pagar (opcional)</label><input class="in" id="nLink" type="url" inputmode="url" data-f="link" data-live="linkMano" value="${esc(F.link)}" placeholder="https://"><p class="hint" id="nLinkAuto" style="margin-top:6px;color:var(--brand)" ${F.linkAuto?'':'hidden'}>${F.linkAuto?txtLinkAuto():''}</p><p class="hint" style="margin-top:6px">Con esto aparece el botón "Ir a pagar" en la cuenta.</p></div>
  <div><span class="l">Recordarme</span><div class="pills">${[['d3','3 días antes'],['d1','1 día antes'],['dia','El día'],['vence','Si se vence']].map(([k,l])=>`<button type="button" class="pill ${F.recordar[k]?'on':''}" data-act="nRec" data-v="${k}" aria-pressed="${!!F.recordar[k]}">${F.recordar[k]?'✓ ':''}${l}</button>`).join('')}</div>${F.recordar.vence?'<p class="hint" style="margin-top:6px">Si se vence, te avisa al día siguiente, a los 3 y a los 7 días, y luego una vez por semana hasta que la pagues.</p>':''}</div>
  <div><label class="l" for="nNota">Nota (opcional)</label><textarea class="in" id="nNota" data-f="nota" rows="2">${esc(F.nota)}</textarea></div>
  <button class="btn p" data-act="nGuardar">${ed?'Guardar cambios':'Guardar cuenta'}</button></main>`};
POST.nueva=()=>{LIVE.parts();LIVE.venc();LIVE.desc()};
/* con quién se comparte, según el formulario (en orden del hogar; tú siempre incluido) */
function entreF(){const ps=personas();if(ps.length<=2)return ps.map(p=>p.id);const e=F.entre||[];return ps.map(p=>p.id).filter(id=>e.includes(id)||(id===yo().id&&!SES.local))}
const numPor=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:NaN};
/* porcentajes de una cuenta para el formulario: F['por:'+id] */
function porDeF(c){const o={};const d=c&&c.division;if(!d||d.tipo!=='porc')return o;const e=entreDe(c);
  if(d.por)e.forEach(id=>o['por:'+id]=String(d.por[id]??''));else if(e[0])o['por:'+e[0]]=String(d.a??50);return o}
/* la división que sale del formulario. sumaAntes = suma de los % escritos (sin el último, que pone el resto) */
function divisionDeF(ms){if(F.div==='una')return{tipo:'una',quien:ms.includes(F.quienPaga)?F.quienPaga:(ms.includes(yo().id)?yo().id:ms[0])};
  if(F.div==='porc'){const por={};let s=0;ms.forEach((id,i)=>{const x=i===ms.length-1?Math.round(Math.max(0,100-s)*100)/100:Math.max(0,numPor(F['por:'+id])||0);por[id]=x;s+=x});return{tipo:'porc',por,a:por[ms[0]]}}
  if(F.div==='fijo')return{tipo:'fijo',a:money(F.a)};return{tipo:'mitad'}}
LIVE.parts=()=>{LIVE.desc();const el=$('#nParts');if(!el)return;const v=money(F.valor);const ms=entreF();const c={compartida:true,valor:v,entre:ms,division:divisionDeF(ms)};const pp=partes(c);
  el.innerHTML=ms.map(id=>`<div class="line" style="padding:4px 0">${avatar(id)}<span style="flex:1">Parte de ${esc(nombreDe(id))}</span><b>${F.div==='porc'?(c.division.por[id]||0).toLocaleString('es-CO')+' % · ':''}${fmt(pp[id]||0)}</b></div>`).join('')};
LIVE.lim=()=>{LIVE.venc();LIVE.desc();const d=F.limite?pISO(F.limite).getDate():0;const qc=DB.hogar.cfg||{q1h:15};if(d&&F.periodo==='quincenal'){const q=d<=qc.q1h?1:2;if(q!==F.quincena){F.quincena=q;render()}}};
/* tasas: E.M. ↔ E.A. se calculan una a partir de la otra */
const numDe=v=>{const n=parseFloat(String(v??'').replace(/[^\d.,]/g,'').replace(',','.'));return n>0?n:0};
const numTxt=n=>(Math.round(n*100)/100).toFixed(2).replace('.',',');
const emAea=em=>(Math.pow(1+em/100,12)-1)*100,eaAem=ea=>(Math.pow(1+ea/100,1/12)-1)*100;
/* cada cuadro es independiente (Jei, 23 dic: "Empieza con la 1"): se muestra lo que se escribió; las cuentas viejas solo tienen la que se guardó */
function tasasDeCuenta(c){const em=c.tasaEM!=null?+c.tasaEM:(c.tasa&&c.tasaU!=='EA'?+c.tasa:0),ea=c.tasaEA!=null?+c.tasaEA:(c.tasa&&c.tasaU==='EA'?+c.tasa:0);return{tasaEM:em>0?numTxt(em):'',tasaEA:ea>0?numTxt(ea):''}}


LIVE.icono=()=>{const el=$('#nIco');if(el&&!F.icono)el.textContent=iconoAuto({nombre:F.nombre,categoria:F.categoria});sugerirLink()};
ACT.nIcoVer=()=>{F.verIco=!F.verIco;render()};
ACT.nIco=a=>{F.icono=a.dataset.v||'';F.verIco=false;render()};
ACT.nCat=a=>{F.categoria=a.dataset.v;render()};
ACT.nPer=a=>{F.periodo=a.dataset.v;LIVE.lim();render()};
ACT.nQ=a=>{F.quincena=+a.dataset.v;render()};
ACT.nComp=a=>{F.compartida=a.dataset.v==='1';render()};
ACT.nQuienPaga=a=>{F.quienPaga=a.dataset.v;render()};
ACT.nEntre=a=>{const id=a.dataset.v;if(id===yo().id&&!SES.local)return;const e=new Set(entreF());if(e.has(id))e.delete(id);else e.add(id);F.entre=[...e];
  if(F.div==='porc')ACT.nDiv({dataset:{v:'porc'}});else render()};
ACT.nDiv=a=>{F.div=a.dataset.v;F.a='';if(F.div==='porc'){const ms=entreF();Object.keys(F).filter(k=>k.indexOf('por:')===0).forEach(k=>delete F[k]);const b=Math.floor(100/ms.length);ms.slice(0,-1).forEach(id=>F['por:'+id]=String(b))}render()};
/* descuento: cuánto queda y hasta cuándo, mientras se escribe */
/* cuántas cuotas mensuales caen desde "Pagar hasta" hasta la fecha de término (sin "Pagar hasta" no se puede contar) */
function mesesHasta(lim,fin){if(!lim||!fin||fin<lim)return 0;let n=0;while(n<120&&addMonthsISO(lim,n)<=fin)n++;return n}
function descBase(){if(!F.descOn)return null;const v=F.descTipo==='pct'?parseFloat(String(F.descV||'').replace(/[^\d.,]/g,'').replace(',','.')):money(F.descV);
  const porFecha=F.descModo==='fecha';const n=porFecha?mesesHasta(F.limite,F.descHasta):Math.round(+String(F.descMeses||'').replace(/\D/g,''));
  if(!(v>0))return null;if(porFecha){if(!F.descHasta)return null}else if(!(n>=1))return null;return{tipo:F.descTipo==='pct'?'pct':'monto',v,n,porFecha,fin:porFecha?F.descHasta:null}}
function descDeF(){const b=descBase();if(!b||!F.limite||!(b.n>=1))return null;return Object.assign(b,{desde:ym(F.limite),hasta:ym(addMonthsISO(F.limite,b.n-1))},b.porFecha?{hastaFecha:b.fin}:{})}
/* el cálculo sale apenas hay valor, cuánto y meses; la fecha solo hace falta para decir desde y hasta qué mes */
LIVE.desc=()=>{const w=$('#descCampos');if(w)w.hidden=!F.descOn;const el=$('#nDescTx');if(!el)return;const b=descBase(),vn=money(F.valor);
  if(!F.descOn){el.textContent='';return}
  if(!b){el.textContent=(F.descTipo==='pct'?'Escribe el porcentaje':'Escribe cuánto menos')+(F.descModo==='fecha'?' y hasta qué fecha.':' y por cuántos meses.');return}
  if(b.tipo==='pct'&&b.v>100){el.textContent='El porcentaje no puede pasar de 100.';return}
  if(!vn){el.textContent='Escribe el valor de la cuenta arriba para calcular el descuento.';return}
  if(b.tipo==='monto'&&b.v>vn){el.textContent='El descuento es mayor que el valor de la cuenta.';return}
  if(b.porFecha&&F.limite&&!b.n){el.textContent='La fecha de término es antes de "Pagar hasta": el descuento empieza en esa cuota.';return}
  const q=F.repite==='quincena',nq=q?b.n*2:b.n,a=ahorroDesc(vn,b);
  let h=`🏷️ <b>${descTexto(vn,b)}</b> ${q?'por quincena':'al mes'} · pagas <b>${fmt(aplicarDesc(vn,b))}</b>${nq>1&&b.n?' · en total ahorras <b>'+fmt(r2(a*nq))+'</b>':''}.`;
  const d=descDeF();const mesN=s=>MESES[+s.slice(5)-1]+' '+s.slice(0,4);
  h+=d?`<br>${d.n===1?'Solo en '+mesN(d.desde):'De '+mesN(d.desde)+' a '+mesN(d.hasta)} (${d.n===1?'1 mes':d.n+' meses'}${d.porFecha?', hasta el '+fDiaA(d.hastaFecha):''}). Desde ${mesN(ym(addMonthsISO(F.limite,d.n)))} vuelve a <b>${fmt(vn)}</b>.`
    :`<br><span class="small">Pon la fecha de "Pagar hasta" para saber desde y hasta qué mes va (empieza en esa cuota).</span>`;
  el.innerHTML=h};
/* $ menos / % menos: se cambia ahí mismo, sin volver a dibujar el formulario (así no se pierde el toque ni lo escrito) */
/* por meses o hasta una fecha: se cambia ahí mismo */
ACT.descModo=a=>{F.descModo=a.dataset.v==='fecha'?'fecha':'meses';document.querySelectorAll('[data-act="descModo"]').forEach(b=>{const on=b.dataset.v===F.descModo;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  const m=$('.descm'),f=$('.descf');if(m)m.hidden=F.descModo==='fecha';if(f)f.hidden=F.descModo!=='fecha';LIVE.desc()};
ACT.descTipo=a=>{const pct=a.dataset.v==='pct';F.descTipo=pct?'pct':'monto';
  document.querySelectorAll('[data-act="descTipo"]').forEach(b=>{const on=b.dataset.v===F.descTipo;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  const l=$('label[for="nDescV"]'),i=$('#nDescV');if(l)l.textContent=pct?'Porcentaje':'Cuánto menos';if(i){i.placeholder=pct?'Ej.: 20':'$ 0';i.value='';F.descV='';i.focus()}LIVE.desc()};
ACT.nRep=a=>{F.repite=a.dataset.v;if(F.repite==='quincena'&&F.periodo!=='quincenal'){F.periodo='quincenal';LIVE.lim()}render()};
LIVE.cuotas=()=>{['#nCuotaW','#nCredW'].forEach(k=>{const w=$(k);if(w)w.hidden=!(money(F.cuotas)>1)});LIVE.venc()};
/* cuenta nueva con "Pagar hasta" ya pasado: ¿desde cuándo la debes? (cada mes o quincena vencida queda como cuota aparte) */
function vencMax(){const rep=F.repite||'no',cuotas=money(F.cuotas)>1?money(F.cuotas):0,cuota=cuotas?Math.max(1,Math.min(cuotas,money(F.cuota)||1)):1;
  return{rep,cuotas,cuota,max:rep==='no'?0:Math.min(rep==='quincena'?24:12,cuotas?cuota-1:99)}}
/* al editar: cuotas de antes de la fecha elegida, sin pagar y sin ningún pago, que sobran si eliges una fecha más reciente
   (las que tienen algún pago o aporte no se tocan nunca) */
function inicioVenc(n){const {rep}=vencMax();const fe=vencOtraF();if(fe)return fe[0].limite;return n?planVencida({limite:F.limite,corte:F.corte,repite:rep},n).atras[0].limite:F.limite}
/* la cuota actual aún no vence pero se deben facturas de antes: se puede elegir cuántas si la anterior ya venció */
/* también cuando la cuota que editas ya está pagada (ej.: pagaste la de dic y debes la de nov) */
const edEnForm=()=>{const r=rutaActual();return r.v==='nueva'&&r.arg?porId('cuentas',r.arg):null};
const editaPagada=()=>{const e=edEnForm();return!!e&&calc(e).completo};
function anterioresPosibles(){const rep=F.repite||'no';if(!F.limite||(F.limite<hoyISO()&&!editaPagada())||rep==='no'||!vencMax().max)return false;
  const a=planVencida({limite:F.limite,corte:F.corte,repite:rep},1).atras[0];return!!a&&a.limite<hoyISO()}
function sobranVencidas(ed,n){if(!ed||!ed.serie||!F.vencTocado||!F.limite||((F.limite>=hoyISO()||calc(ed).completo)&&!anterioresPosibles()))return[];const ini=inicioVenc(n);
  return vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id&&o.limite&&o.limite<ini&&!calc(o).completo&&!vivos('pagos').some(p=>p.cuentaId===o.id)).sort((a,b)=>a.limite.localeCompare(b.limite))}
function conPagosAntes(ed,n){if(!ed||!ed.serie)return[];const ini=inicioVenc(n);return vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id&&o.limite&&o.limite<ini&&!calc(o).completo&&vivos('pagos').some(p=>p.cuentaId===o.id))}
/* al abrir Editar: marca la opción que coincide con la cuota atrasada sin pagar más vieja que ya hay (solo se quita algo si tú cambias la opción) */
function vencActual(ed){const {rep,max}=vencMax();if(!ed||!ed.serie||!max)return 0;const key=l=>rep==='quincena'?l:ym(l);const at=planVencida({limite:F.limite,corte:F.corte,repite:rep},max).atras;
  const otras=vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id&&!calc(o).completo);const i=at.findIndex(a=>otras.some(o=>key(o.limite)===key(a.limite)));return i<0?0:at.length-i}
/* lo que quedaría debiendo: las cuotas vencidas sin pagar que ya existen en esa cuenta + las que se crearían (sin repetir mes) */
function vencPreview(ed,n){const {rep,cuotas,cuota}=vencMax(),v=money(F.valor),hoy=hoyISO();const key=l=>rep==='quincena'?l:ym(l);
  const p=ed&&!F.vencTocado?planVencida({limite:F.limite,corte:F.corte,repite:rep,cuota,cuotas},0):planAtras(n,{cuota,cuotas});const otras=ed&&ed.serie?vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id):[];const m=new Map();
  const quitar=new Set(sobranVencidas(ed,n).map(o=>o.id));
  otras.forEach(o=>{if(!o.limite||o.limite>=hoy||quitar.has(o.id))return;const y=calc(o);if(!y.completo)m.set(key(o.limite),{l:o.limite,v:y.resta})});
  const pagadaE=ed&&calc(ed).completo;p.vencidas.forEach(l=>{const k=key(l);if(m.has(k)||otras.some(o=>key(o.limite)===k)||(pagadaE&&k===key(F.limite)))return;m.set(k,{l,v:ed&&k===key(F.limite)?Math.max(0,v-calc(ed).total):v})});
  const a=[...m.values()].sort((x,y)=>x.l.localeCompare(y.l));return{N:a.length,total:a.reduce((t,x)=>t+x.v,0),desde:a.length?a[0].l:F.limite}}
/* "Otra fecha": eliges el día en que venció la factura más vieja; las demás atrasadas van con ese mismo día hasta la actual */
function atrasDesdeFecha(f){const rep=F.repite||'no';if(!f||!F.limite||rep==='no'||f>=F.limite||f>=hoyISO())return null;const out=[];let c={limite:f,corte:'',repite:rep},g=0;
  while(g++<60&&(rep==='mes'?ym(c.limite)<ym(F.limite):dias(c.limite,F.limite)>=7)){out.push({limite:c.limite,corte:''});c=Object.assign({},c,siguienteFecha(c))}return out.length?out:null}
const vencOtraF=()=>F.vencOtra?atrasDesdeFecha(F.vencFecha):null;
function planAtras(n,extra){const rep=F.repite,o=Object.assign({limite:F.limite,corte:F.corte,repite:rep},extra||{}),fe=vencOtraF();
  if(fe){const hoy=hoyISO();return{atras:fe,vencidas:fe.map(a=>a.limite).filter(l=>l<hoy).concat(planVencida(o,0).vencidas)}}return planVencida(o,n)}
/* antes de guardar: si elegiste "Otra fecha", que sea válida */
function errorOtraFecha(){if(!F.vencOtra||F.repite==='no'||!(F.limite<hoyISO()||anterioresPosibles()))return'';const fe=vencOtraF(),mx=vencMax().max;
  if(!fe)return'Elige la fecha en que venció la factura más vieja: antes de la de '+fDia(F.limite)+(F.limite>=hoyISO()?' y antes de hoy':'')+', y de '+(F.repite==='quincena'?'una quincena':'un mes')+' anterior.';
  if(fe.length>mx)return'Esa fecha es muy atrás: son '+fe.length+' cuotas y el máximo aquí es '+mx+'.';return''}
LIVE.venc=src=>{if(src&&src.id==='nVencMas'){F.vencTocado=true;F.vencOtra=false}const el=$('#nVenc');if(!el)return;const fut=!!F.limite&&(F.limite>=hoyISO()||editaPagada());if(!F.limite||(fut&&!anterioresPosibles())){el.innerHTML='';return}const edV=(()=>{const {arg}=rutaActual();return arg?porId('cuentas',arg):null})();
  const {rep,cuotas,cuota,max}=vencMax(),v=money(F.valor);if(edV&&F.vencN===undefined)F.vencN=vencActual(edV);
  if(rep==='no'){el.innerHTML=`<div class="msg w"><span>⚠️ Con esta fecha queda <b>vencida</b> desde el ${fDia(F.limite)}.</span><span>Como se paga una sola vez, el valor no cambia. Si es de todos los meses y debes varios, elige <b>Cada mes</b> en "¿Se repite?" y aquí podrás decir desde cuándo la debes.</span></div>`;return}
  const fe=vencOtraF();const n=F.vencOtra?(fe?fe.length:0):Math.min(+F.vencN||0,max);F.vencN=n;
  const per=k=>rep==='quincena'?(k===1?'1 quincena':k+' quincenas'):(k===1?'1 mes':k+' meses');
  const desde=k=>k?planVencida({limite:F.limite,corte:F.corte,repite:rep},k).atras[0].limite:F.limite;
  const pill=k=>k==='f'?`<button type="button" class="pill ${F.vencOtra?'on':''}" data-act="nVenc" data-v="f" aria-pressed="${!!F.vencOtra}">${F.vencOtra?'✓ ':''}Otra fecha</button>`:`<button type="button" class="pill ${n===k&&!F.vencOtra?'on':''}" data-act="nVenc" data-v="${k}" aria-pressed="${n===k&&!F.vencOtra}">${n===k&&!F.vencOtra?'✓ ':''}${fut?(k?(k===1?'1 · '+fDia(desde(1)):k+' · desde '+fDia(desde(k))):'No'):(k?'Hace '+per(k)+' · '+fDia(desde(k)):'Solo esta · '+fDia(F.limite))}</button>`;
  const ks=[0,1,2,3].filter(k=>k<=max).concat(max?['f']:[]);
  const mas=max>3?`<div><label class="l" for="nVencMas">Más atrás</label><select class="in" id="nVencMas" data-f="vencN" data-live="venc" style="width:auto"><option value="${n<=3?n:0}" ${n<=3||F.vencOtra?'selected':''}>Elegir…</option>${Array.from({length:max-3},(_,i)=>i+4).map(k=>`<option value="${k}" ${n===k&&!F.vencOtra?'selected':''}>Hace ${per(k)} · ${fDia(desde(k))}</option>`).join('')}</select></div>`:'';
  const tope=(()=>{const x=pISO(F.limite>=hoyISO()?hoyISO():F.limite);x.setDate(x.getDate()-1);return isoOf(x)})(),eo=errorOtraFecha();
  const otra=F.vencOtra?`<div><label class="l" for="nVencF">¿Cuándo venció la factura más vieja que debes?</label><input class="in" type="date" id="nVencF" data-f="vencFecha" data-live="venc" value="${esc(F.vencFecha||'')}" max="${tope}" style="width:auto"> <button type="button" class="lnk d" style="min-height:36px;padding:2px 6px" data-act="nVencQuitar">✕ Quitar otra fecha</button>${eo&&F.vencFecha?`<p class="hint" style="margin:4px 0 0;color:var(--danger,#c0392b)">${esc(eo)}</p>`:''}</div>`:'';
  const pv=vencPreview(edV,n),N=pv.N;
  const extra=(()=>{const q=sobranVencidas(edV,n),cp=conPagosAntes(edV,n);const nm=o=>fDia(o.limite);return(q.length?`<br><b>Al guardar se quita${q.length>1?'n':''} ${q.length===1?'la cuota':'las cuotas'} de ${listaNombres(q.map(nm))}</b> (no ${q.length>1?'tienen':'tiene'} pagos).`:'')+(cp.length?`<br>${cp.length===1?'La de':'Las de'} ${listaNombres(cp.map(nm))} ${cp.length>1?'tienen':'tiene'} pagos: se ${cp.length>1?'dejan':'deja'} como ${cp.length>1?'están':'está'}.`:'')})();
  if(fut){el.innerHTML=`<div class="card"><span class="l" style="margin:0">¿Debes facturas anteriores a la de ${fDia(F.limite)}?</span><div class="pills">${ks.map(pill).join('')}</div>${otra}${mas}
   <p class="hint" style="margin:0">${N?`Debes <b>${N===1?'1 cuota anterior':N+' cuotas anteriores'}</b> (desde el ${fDia(pv.desde)})${pv.total?': <b>'+fmt(pv.total)+'</b> vencido':''}. Cada una queda aparte y vencida, para pagarlas de a una; la de ${fDia(F.limite)} ${editaPagada()?'ya está pagada y no cambia':'sigue pendiente'}.${edV&&n?' Las que ya estén en la app no se repiten.':''}`:'Si debes facturas de meses anteriores, elige cuántas: se crean como vencidas, una por cada '+(rep==='quincena'?'quincena':'mes')+'.'}${extra}</p></div>`;return}
  el.innerHTML=`<div class="card"><span class="l" style="margin:0">⚠️ ${edV?'Está':'Queda'} vencida. ¿Desde cuándo la debes?</span><div class="pills">${ks.map(pill).join('')}</div>${otra}${mas}
   <p class="hint" style="margin:0">${N>1?`Debes <b>${N} cuotas</b> (desde el ${fDia(pv.desde)})${v?': en total <b>'+fmt(pv.total)+'</b>':''}. Cada una queda aparte, para pagarlas de a una.${edV&&n?' Las que ya estén en la app no se repiten.':''}`:`Debes 1 cuota${v?' de '+fmt(v):''}. Si la debes desde antes, elige desde cuándo.`}${cuotas&&max===0?' Es la cuota 1: no hay cuotas anteriores.':''}${extra}</p></div>`};
/* tocar otra vez "Otra fecha" (o "Quitar otra fecha") anula esa selección: vuelve a lo que estaba elegido antes, sin fecha */
ACT.nVencQuitar=()=>{F.vencOtra=false;F.vencFecha='';F.vencN=F.vencNAntes!==undefined?F.vencNAntes:0;delete F.vencNAntes;F.vencTocado=true;LIVE.venc();const b=$('#nVenc [data-v="f"]');if(b)b.focus()};
ACT.nVenc=a=>{if(a.dataset.v==='f'&&F.vencOtra)return ACT.nVencQuitar();if(a.dataset.v==='f'){F.vencNAntes=+F.vencN||0;F.vencOtra=true;if(!F.vencFecha){const p=planVencida({limite:F.limite,corte:F.corte,repite:F.repite},1).atras[0];if(p&&p.limite<hoyISO())F.vencFecha=p.limite}}else{F.vencOtra=false;F.vencN=+a.dataset.v}F.vencTocado=true;LIVE.venc();if(F.vencOtra){const i=$('#nVencF');if(i)i.focus()}};
ACT.nRec=a=>{F.recordar[a.dataset.v]=!F.recordar[a.dataset.v];render()};
ACT.nGuardar=async()=>{
  const {arg}=rutaActual();const ed=arg?porId('cuentas',arg):null;
  const nombre=(F.nombre||'').trim(),valor=money(F.valor);
  if(!nombre)return toast('Escribe el nombre de la cuenta.');if(!(valor>0))return toast('Escribe el valor.');if(!F.limite)return toast('Elige la fecha "Pagar hasta".');
  if(F.corte&&F.corte>F.limite)return toast('La fecha de corte no puede ser después de "Pagar hasta".');
  let link=(F.link||'').trim();if(link&&!/^https?:\/\//i.test(link))link='https://'+link;
  const entre=F.compartida?entreF():null;
  if(entre&&entre.length<2)return toast('Marca al menos a una persona más para compartirla, o elige "Solo mía".');
  const division=F.compartida?divisionDeF(entre):null;
  if(division&&division.tipo==='fijo'&&!(division.a>0&&division.a<=valor))return toast('El valor fijo debe estar entre $ 1 y el valor de la cuenta.');
  if(division&&division.tipo==='porc'){const es=entre.slice(0,-1);if(es.some(id=>!(numPor(F['por:'+id])>=0&&numPor(F['por:'+id])<=100)))return toast('Cada porcentaje debe estar entre 0 y 100.');
    if(es.reduce((t,id)=>t+numPor(F['por:'+id]),0)>100)return toast('Los porcentajes suman más de 100 %.')}
  const cuotas=F.repite!=='no'&&money(F.cuotas)>1?money(F.cuotas):null;const cuota=cuotas?Math.max(1,Math.min(cuotas,money(F.cuota)||1)):null;const credito=cuotas&&money(F.credito)>0?money(F.credito):null;const seguro=credito&&money(F.seguro)>0?money(F.seguro):null;
  const tEM=numDe(F.tasaEM),tEA=numDe(F.tasaEA),usaEA=!(tEM>0)&&tEA>0;F.tasa=usaEA?String(tEA):tEM>0?String(tEM):'';F.tasaU=usaEA?'EA':'EM'; /* para el saldo: la E.M. si está; si no, la E.A. */const tasaMora=credito&&numDe(F.tasaMora)>0?numDe(F.tasaMora):null;
  const tasa=credito&&parseFloat(String(F.tasa||'').replace(',','.'))>0?parseFloat(String(F.tasa).replace(',','.')):null;const saldoBanco=credito&&money(F.saldo)>0?money(F.saldo):null;
  if(seguro&&seguro>=valor)return toast('El seguro debe ser menor que el valor de la cuota.');if(saldoBanco&&saldoBanco>credito)return toast('El saldo no puede ser mayor que el valor del crédito.');{const eo=errorOtraFecha();if(eo)return toast(eo,5000)}
  const base={nombre,categoria:F.categoria,valor,corte:F.corte||'',limite:F.limite,periodo:F.periodo,quincena:F.periodo==='quincenal'?F.quincena:null,compartida:!!F.compartida,duenio:F.compartida?null:(ed&&ed.duenio)||yo().id,entre,division,repite:F.repite,recurrente:F.repite!=='no',cuotas,cuota,credito,seguro,tasa,tasaU:tasa?(F.tasaU==='EA'?'EA':'EM'):null,tasaEM:credito&&tEM>0?tEM:null,tasaEA:credito&&tEA>0?tEA:null,tasaMora,link,recordar:F.recordar,nota:(F.nota||'').trim(),icono:F.icono||''};
  /* descuento por unos meses: "valor" es el normal; esta cuota lleva el valor con descuento si aplica */
  {const dd=descDeF();if(F.descOn&&!dd)return toast(!F.limite?'Pon la fecha de "Pagar hasta".':F.descModo==='fecha'&&F.descHasta&&F.descHasta<F.limite?'La fecha de término del descuento es antes de "Pagar hasta".':'Completa el descuento (cuánto y '+(F.descModo==='fecha'?'hasta qué fecha':'por cuántos meses')+') o quítalo.');
   if(dd&&dd.tipo==='pct'&&dd.v>100)return toast('El porcentaje del descuento no puede pasar de 100.');if(dd&&dd.tipo==='monto'&&dd.v>valor)return toast('El descuento es mayor que el valor de la cuenta.');
   if(dd){base.desc={tipo:dd.tipo,v:dd.v,desde:dd.desde,hasta:dd.hasta};if(dd.hastaFecha)base.desc.hastaFecha=dd.hastaFecha;base.valorNormal=valor;base.valor=aplicarDesc(valor,base.desc)}else{base.desc=null;base.valorNormal=null}}
  if(ed){const antes=JSON.parse(JSON.stringify(ed));const vmE=vencMax();const nE=F.vencTocado&&((F.limite<hoyISO()&&!calc(ed).completo)||anterioresPosibles())?Math.min(+F.vencN||0,vmE.max):0;const prevE=nE?vencPreview(ed,nE):null;
    const sobran=((F.limite<hoyISO()&&!calc(ed).completo)||anterioresPosibles())&&F.repite!=='no'?sobranVencidas(ed,Math.min(+F.vencN||0,vmE.max)):[];
    /* que lo guardado coincida con lo elegido en TODA la cuenta, no solo en esta cuota:
       - si ya no se repite, o esta pasa a ser la última cuota, o cambia cada mes ↔ cada quincena: las cuotas siguientes sin pagos sobran
       - lo demás que cambiaste (nombre, compartida, con quién, división, recordatorios…) pasa a las otras cuotas sin pagos */
    /* no dejar dos cuotas de la misma cuenta en el mismo periodo (ej.: mover la de nov al 3 dic cuando ya existe la de dic) */
    {const choca=hermanas(ed).filter(o=>claveCuota(o,F.repite)===claveCuota({limite:F.limite},F.repite));
      if(choca.length&&F.limite!==ed.limite){if(tienePagos(ed))return toast('Ya hay una cuota de '+etqCuota(choca[0])+' en esta cuenta. Elige otra fecha.');
        if(await confirmar('Ya hay una cuota de '+etqCuota(choca[0]),'Si le pones esa fecha a esta cuota, quedarían dos iguales. ¿Quieres quitar esta cuota ('+etqCuota(ed)+') en vez de cambiarle la fecha?','Quitar esta cuota',{peligro:true}))quitarCuotaYa(ed);
        return}}
    const sinPagos=o=>!vivos('pagos').some(p=>p.cuentaId===o.id);const repA=repiteDe(antes);
    const eraUltima=!!antes.cuotas&&(+antes.cuota||1)>=antes.cuotas;
    /* solo si TÚ lo cambias ahora: pasar "¿Se repite?" a No, o que esta cuota quede como la última. Cualquier otro cambio, o guardar sin tocar nada, no quita ni frena cuotas */
    const termina=(F.repite==='no'&&repA!=='no')||(!!cuotas&&cuota>=cuotas&&!eraUltima),cambioRep=repA!=='no'&&F.repite!=='no'&&repA!==F.repite;
    const sigs=ed.serie&&(termina||cambioRep)?vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id&&o.limite>F.limite&&sinPagos(o)).sort((a,b)=>a.limite.localeCompare(b.limite)):[];
    if(sobran.length||sigs.length){const ls=[];const nom=xs=>esc(listaNombres(xs.map(o=>fDia(o.limite))));
      if(sobran.length)ls.push('Elegiste que la debes desde el '+fDia(inicioVenc(Math.min(+F.vencN||0,vmE.max)))+': '+(sobran.length===1?'la cuota de ':'las cuotas de ')+nom(sobran)+' se quita'+(sobran.length===1?'':'n')+'.');
      if(sigs.length)ls.push((F.repite==='no'?'Ya no se repite':termina?'Esta pasa a ser la última cuota':'Ahora se repite '+(F.repite==='quincena'?'cada quincena':'cada mes'))+': '+(sigs.length===1?'la cuota siguiente, de ':'las cuotas siguientes, de ')+nom(sigs)+', se quita'+(sigs.length===1?'':'n')+(cambioRep?' y la app crea la que sigue con lo nuevo':'')+'.');
      const tot=sobran.length+sigs.length;
      if(!(await confirmar(tot===1?'¿Quitar la cuota de '+fDia((sobran[0]||sigs[0]).limite)+'?':'¿Quitar '+tot+' cuotas?',ls.join('<br>')+'<br>Solo se quitan cuotas sin ningún pago; las que tienen pagos no se tocan.','Quitar y guardar')))return}
    /* valor nuevo en una cuota que ya estaba pagada: no la reabre sin preguntar (el valor nuevo va a las cuotas siguientes) */
    let valorSoloSig=false;{const xa=calc(ed);if(xa.completo&&xa.total>0&&r2(base.valor-xa.total)>=1){
      const r=await elegirValorPagada(ed,xa.total,base.valor);if(!r)return;valorSoloSig=r==='sig'}}
    Object.assign(ed,base);if(valorSoloSig)ed.valor=antes.valor;if(base.repite!=='no')ed.fin=false;if(base.repite==='quincena')delete ed.diaQ;if(saldoBanco)fijarSaldo(ed,saldoBanco);
    /* "¿desde cuándo la debes?" al editar (también las que entraron por Importar): crea las cuotas de antes que falten */
    let nuevas=0;if(nE){if(!ed.serie)ed.serie=uid();const rep=F.repite,key=l=>rep==='quincena'?l:ym(l);const atrasE=planAtras(nE).atras;
      const anQ=rep==='quincena'?diaAncla({limite:F.limite}):null,q1h=(DB.hogar.cfg||{q1h:15}).q1h||15;const otras=vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id);
      atrasE.forEach((a,i)=>{if(otras.some(o=>key(o.limite)===key(a.limite)))return;let id=ed.serie+'-'+key(a.limite);if(porId('cuentas',id))id+='-'+uid().slice(0,4);
        const o=Object.assign({},ed,{id,limite:a.limite,corte:a.corte||'',creadoPor:yo().id,creada:Date.now()});['borrado','mod','saldo','saldoK','saldoFecha','importada','archivada','limpiada'].forEach(k=>delete o[k]);if(ed.desc)ponerValorCuota(o,ed);
        if(cuotas)o.cuota=Math.max(1,(cuota||1)-(atrasE.length-i));if(anQ)o.diaQ=anQ;if(o.periodo==='quincenal'&&rep==='quincena')o.quincena=pISO(a.limite).getDate()<=q1h?1:2;guardar('cuentas',o,{silencio:true});nuevas++});
      if(anQ&&nuevas)ed.diaQ=anQ}
    sobran.forEach(o=>{o.borrado=true;o.limpiada=true;o.quitadaVencida=true;guardar('cuentas',o,{silencio:true})});
    sigs.forEach(o=>{o.borrado=true;if(cambioRep)o.recurrente=false;guardar('cuentas',o,{silencio:true})});
    /* si cambiaste la fecha de esta cuota (ej.: del 18 al 21), las cuotas siguientes que aún no tienen pagos toman el día nuevo */
    let movidas=[];if(ed.serie&&F.repite!=='no'&&F.limite!==antes.limite&&!termina&&!cambioRep){const quitS=new Set(sobran.map(o=>o.id));
      const sig=vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id&&!quitS.has(o.id)&&o.limite>antes.limite).sort((a,b)=>a.limite.localeCompare(b.limite));
      let prev=Object.assign({},ed,{limite:F.limite,corte:F.corte||'',repite:F.repite});const anQ=F.repite==='quincena'?diaAncla({limite:F.limite}):null;if(anQ)prev.diaQ=anQ;
      for(const o of sig){if(sinPagos(o)===false||calc(o).completo)break;const nf=siguienteFecha(prev);
        if(nf.limite!==o.limite){const de=o.limite;o.limite=nf.limite;o.corte=nf.corte||'';if(anQ)o.diaQ=anQ;if(o.periodo==='quincenal')o.quincena=F.repite==='quincena'?(pISO(o.limite).getDate()<=((DB.hogar.cfg||{}).q1h||15)?1:2):ed.quincena;guardar('cuentas',o,{silencio:true});movidas.push([de,o])}
        prev=Object.assign({},prev,{limite:o.limite,corte:o.corte})}}
    let pasadas=0;if(ed.serie){const quit=new Set(sobran.concat(sigs).map(o=>o.id));const otras=vivos('cuentas').filter(o=>o.serie===ed.serie&&o.id!==ed.id&&!quit.has(o.id));
      if(termina)otras.forEach(o=>{if(!o.fin){o.fin=true;guardar('cuentas',o,{silencio:true})}});
      else if(repA==='no'&&F.repite!=='no')otras.forEach(o=>{if(o.fin){o.fin=false;guardar('cuentas',o,{silencio:true})}});
      const CAMPOS_SERIE=['nombre','categoria','compartida','duenio','entre','division','periodo','recordar','link','icono','cuotas','credito','seguro','tasa','tasaU','tasaEM','tasaEA','tasaMora'];
      const camb=CAMPOS_SERIE.filter(k=>JSON.stringify(antes[k]??null)!==JSON.stringify(ed[k]??null));const cambV=antes.valor!==base.valor;
      otras.filter(o=>sinPagos(o)&&!calc(o).completo).forEach(o=>{let t=false;camb.forEach(k=>{if(k==='division'&&ed.division&&ed.division.tipo==='una')return; /* "La paga una persona" vale solo para esta cuota */o[k]=ed[k]==null?ed[k]:JSON.parse(JSON.stringify(ed[k]));t=true});
        if(camb.includes('periodo'))o.quincena=o.periodo==='quincenal'?(pISO(o.limite).getDate()<=((DB.hogar.cfg||{}).q1h||15)?1:2):null;
        const cambD=JSON.stringify(antes.desc||null)!==JSON.stringify(ed.desc||null)||(antes.valorNormal??null)!==(ed.valorNormal??null);
        if((cambV||cambD)&&o.limite>ed.limite){if(ed.desc||antes.desc)ponerValorCuota(o,ed);else o.valor=base.valor;t=true}if(t){guardar('cuentas',o,{silencio:true});pasadas++}})}
    guardar('cuentas',ed);avisarEdicion(antes,ed);if(sigs.length||pasadas)asegurarRecurrentes();
    if(sobran.length&&ed.compartida&&personas().length>1)guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:ed.id,para:entreDe(ed),t1:`${T(yo().id)} quitó ${sobran.length===1?'la cuota':sobran.length+' cuotas'} de ${ed.nombre} de ${listaNombres(sobran.map(o=>fDia(o.limite)))}`,t2:`Ahora la deuda va desde el ${fDia(inicioVenc(nE))}`,tag:'Cuenta editada',fecha:Date.now()});
    if(nuevas){asegurarRecurrentes();if(ed.compartida&&personas().length>1)guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:ed.id,para:entreDe(ed),t1:`${T(yo().id)} marcó ${ed.nombre} como vencida desde el ${fDia(prevE.desde)}`,t2:`Se deben ${prevE.N} cuotas: ${fmt(prevE.total)} en total`,tag:'Cuenta editada',fecha:Date.now()})}
    if(ed.link&&ed.link!==antes.link)await ofrecerLink(ed);
    const qt=sobran.length+sigs.length;toast('Cambios guardados'+(nuevas?' · '+(nuevas===1?'se agregó 1 cuota vencida':'se agregaron '+nuevas+' cuotas vencidas'):'')+(qt?' · se '+(qt===1?'quitó 1 cuota':'quitaron '+qt+' cuotas'):'')+(movidas.length?' · '+(movidas.length===1?'la siguiente cuota pasa al '+fDia(movidas[0][1].limite):movidas.length+' cuotas siguientes cambian de fecha'):'')+(pasadas?' · también en '+(pasadas===1?'1 cuota más':pasadas+' cuotas más'):''),movidas.length?6000:undefined);history.length>1?history.back():ir('#detalle/'+ed.id);return}
  const serie=uid();const idDe=l=>serie+'-'+(F.repite==='quincena'?l:ym(l));
  /* "vencida desde hace…": primero las cuotas de antes (cada una aparte, sin pagar) */
  const vm=vencMax();const nV=F.limite<hoyISO()||anterioresPosibles()?Math.min(+F.vencN||0,vm.max):0;const atras=nV?planAtras(nV).atras:[];
  const anQ=F.repite==='quincena'?diaAncla({limite:F.limite}):null,q1h=(DB.hogar.cfg||{q1h:15}).q1h||15;
  atras.forEach((a,i)=>{const o=Object.assign({id:idDe(a.limite),serie,creadoPor:yo().id,creada:Date.now()},base,{limite:a.limite,corte:a.corte||''});if(base.desc)ponerValorCuota(o,base);
    if(cuotas)o.cuota=cuota-(atras.length-i);if(anQ)o.diaQ=anQ;if(o.periodo==='quincenal'&&F.repite==='quincena')o.quincena=pISO(a.limite).getDate()<=q1h?1:2;guardar('cuentas',o,{silencio:true})});
  const nVenc=atras.length?planAtras(nV,{cuota:cuota||1,cuotas}).vencidas.length:0;
  const c=Object.assign({id:idDe(F.limite),serie,creadoPor:yo().id,creada:Date.now()},base);if(anQ&&atras.length)c.diaQ=anQ;if(saldoBanco)fijarSaldo(c,saldoBanco);guardar('cuentas',c);
  if(F.reciboIA){try{await guardarRecibo(F.reciboIA,c.id,null,null,'factura')}catch(e){toast('No se pudo guardar la factura en la cuenta.')}delete F.reciboIA}
  if(c.compartida)guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:c.id,para:entreDe(c),t1:`${T(yo().id)} creó la cuenta ${c.nombre} por ${fmt(valor)}`,t2:`Pagar hasta ${fDia(c.limite)} · ${esUna(c)?(()=>{const ots=entreDe(c).filter(id=>id!==c.division.quien);return'La paga solo '+T(c.division.quien)+(ots.length?'; '+listaNombres(ots.map(T))+(ots.length===1?' solo la ve.':' solo la ven.'):'.')})():entreDe(c).map(id=>T(id)+': '+fmt(parte(c,id))).join(' · ')}${nVenc?` · Vencida desde el ${fDia(atras[0].limite)}: ${nVenc} cuotas, ${fmt(nVenc*valor)} en total`:''}`,tag:'Cuenta nueva',fecha:Date.now()});
  if(c.link)await ofrecerLink(c);
  asegurarRecurrentes();
  /* Jei, 23 dic: si la primera cuota cae en otro mes (ej. Batería carro, 23 ene), Inicio abre ese mes y una ventana lo avisa */
  const mN=ym(c.limite||c.corte||hoyISO()),hoyM=ymHoy();
  if(mN>hoyM){MES_NUEVA={mes:mN,nombre:c.nombre,limite:c.limite};if(nVenc)toast('Cuenta guardada · '+nVenc+' cuotas vencidas')}
  else toast(nVenc?'Cuenta guardada · '+nVenc+' cuotas vencidas':'Cuenta guardada');ir('#inicio')};
/* link de pago: al ponerlo en una cuenta, ofrece ponerlo en las otras cuentas de la misma empresa.
   La empresa se reconoce por una palabra en común del nombre (sin mayúsculas ni tildes), sin contar palabras generales */
const PAL_GENERALES=new Set('de del la las el los y e en a al con por para mi mis tu su sus internet gas agua luz energia electrica telefono celular movil plan hogar casa pago pagos factura facturas recibo cuenta cuentas servicio servicios credito cuota mensual quincenal tarjeta seguro arriendo administracion mercado tv television fibra hogares'.split(' '));
function palabrasEmpresa(n){return[...new Set(norm(n).replace(/[^a-z0-9ñ ]/g,' ').split(' ').filter(w=>w.length>=3&&!PAL_GENERALES.has(w)&&!/^\d+$/.test(w)))]}
const hostDe=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
/* aviso de pago repetido: sale si la cuota ya está pagada por completo, sin importar fecha ni valor (Jei, 22 dic: "Hazlo así").
   Mientras la cuota no esté completa no pregunta (p. ej. la otra mitad de un pago a medias). Las devoluciones van por otro camino.
   El aviso al crear una cuenta parecida se quitó (Jei, 22 dic: "no lo veo necesario") */
function pagoRepetido(c){const x=calc(c);if(!x.completo)return null;return x.pagos.filter(p=>p.tipo!=='devolucion').sort((a,b)=>((b.fecha||'')+(b.creada||0)).localeCompare((a.fecha||'')+(a.creada||0)))[0]||{}}
function mismaEmpresa(c){const ps=palabrasEmpresa(c.nombre);if(!ps.length)return[];const por={};
  visibles().filter(o=>(o.serie||o.id)!==(c.serie||c.id)).forEach(o=>{if(!palabrasEmpresa(o.nombre).some(w=>ps.includes(w)))return;const k=o.serie||o.id;if(!por[k]||o.limite>por[k].limite)por[k]=o});
  return Object.values(por).filter(o=>o.link!==c.link).sort((a,b)=>a.nombre.localeCompare(b.nombre))}
/* al crear una cuenta sin link: toma el de otra cuenta de la misma empresa que ya tenga uno (la más reciente) */
function linkDeEmpresa(nombre){const ps=palabrasEmpresa(nombre||'');if(!ps.length)return null;
  const o=visibles().filter(x=>x.link&&/^https?:\/\//.test(x.link)&&palabrasEmpresa(x.nombre).some(w=>ps.includes(w))).sort((a,b)=>(b.mod||0)-(a.mod||0))[0];return o?{link:o.link,de:o.nombre}:null}
function sugerirLink(){if(rutaActual().arg||F.linkTocado)return;if(F.link&&!F.linkAuto)return;const l=linkDeEmpresa(F.nombre);
  F.link=l?l.link:'';F.linkAuto=l?l.de:null;const el=$('#nLink');if(el&&el.value!==F.link)el.value=F.link;const h=$('#nLinkAuto');if(h){h.hidden=!l;if(l)h.innerHTML=txtLinkAuto()}}
const txtLinkAuto=()=>`🔗 Tomé el link de <b>${esc(F.linkAuto||'')}</b>, que es de la misma empresa. Puedes cambiarlo o borrarlo.`;
LIVE.linkMano=()=>{F.linkTocado=true;F.linkAuto=null;const h=$('#nLinkAuto');if(h)h.hidden=true};
function ofrecerLink(c){const os=mismaEmpresa(c);if(!os.length)return Promise.resolve(0);
  return new Promise(ok=>{const s=hoja(`<h3>¿Poner este link en las otras cuentas de la misma empresa?</h3><p class="hint" style="font-size:.9rem">${esc(hostDe(c.link))} · elige en cuáles:</p>
    ${os.map((o,i)=>`<label class="check"><input type="checkbox" data-lk="${i}" ${o.link?'':'checked'}><span style="flex:1"><b>${esc(o.nombre)}</b>${o.link?`<br><span class="small">Ya tiene otro link (${esc(hostDe(o.link))}): si la marcas, se cambia.</span>`:''}</span></label>`).join('')}
    <button class="btn p" id="hSi">Poner el link</button><button class="btn o" id="hNo">No, gracias</button>`);
    s.querySelector('#hNo').onclick=()=>{cerrarHoja();ok(0)};
    s.querySelector('#hSi').onclick=()=>{let n=0;s.querySelectorAll('[data-lk]').forEach(cb=>{if(!cb.checked)return;const o=os[+cb.dataset.lk];
        vivos('cuentas').filter(x=>(x.serie||x.id)===(o.serie||o.id)).forEach(x=>{x.link=c.link;guardar('cuentas',x,{silencio:true})});n++});
      programarSync();cerrarHoja();if(n)toast('Link puesto en '+(n===1?'1 cuenta más':n+' cuentas más'));ok(n)}})}
function elegirValorPagada(c,pagado,nuevo){return new Promise(ok=>{const s=hoja(`<h3>Esta cuota ya está pagada</h3><p class="hint" style="font-size:.9rem">La cuota de ${esc(fDia(c.limite))} ya se pagó con ${fmt(pagado)}. Si le pones ${fmt(nuevo)}, quedaría faltando ${fmt(r2(nuevo-pagado))} y volvería a salir como pendiente o vencida.</p>
  <button class="btn p" id="vSig">Solo las cuotas siguientes</button><button class="btn o" id="vEsta">También esta (queda faltando ${fmt(r2(nuevo-pagado))})</button><button class="btn o" id="hNo">Cancelar</button>`);
  s.querySelector('#vSig').onclick=()=>{cerrarHoja();ok('sig')};s.querySelector('#vEsta').onclick=()=>{cerrarHoja();ok('esta')};s.querySelector('#hNo').onclick=()=>{cerrarHoja();ok(null)}})}
function fijarSaldo(c,v){c.saldo=v;c.saldoFecha=Date.now();c.saldoK=null;const ya=c.serie&&vivos('cuentas').some(o=>o.id===c.id);
  const ser=c.serie?vivos('cuentas').filter(o=>o.serie===c.serie&&o.id!==c.id).concat(c):[c];const prim=ser.reduce((m,o)=>(+o.cuota||1)<(+m.cuota||1)?o:m,ser[0]);
  const pag=Math.max(0,(+prim.cuota||1)-1)+ser.filter(o=>(ya||o.id!==c.id)&&calc(o).completo).length;
  const par=ser.filter(o=>!calc(o).completo).reduce((t,o)=>t+(o.valor?Math.min(1,calc(o).total/o.valor):0),0);c.saldoK=Math.min(c.cuotas||0,pag+par)}
/* editar una cuenta compartida: un solo aviso con todo lo que cambió (antes → ahora) */
function cambiosCuenta(a,b){const fe=v=>v?fDia(v):'sin fecha',per=c=>c.periodo==='quincenal'?'Quincenal ('+(c.quincena===2?'2.ª':'1.ª')+' quincena)':'Mensual',
  rep=c=>({mes:'cada mes',quincena:'cada quincena'})[repiteDe(c)]||'no se repite',div=c=>c.compartida?(parteTexto(c)||'50/50'):'solo de una persona',cuo=c=>c.cuotas?c.cuotas+' cuotas':'sin cuotas',tx=v=>v?String(v):'(vacío)';
  const C=[['nombre','el nombre',c=>c.nombre],['valor','el valor',c=>fmt(c.valor)],['limite','"Pagar hasta"',c=>fe(c.limite)],['corte','la fecha de corte',c=>fe(c.corte)],['periodo','la frecuencia',per],['repite','si se repite',rep],['credito','el valor del crédito',c=>c.credito?fmt(c.credito):'(vacío)'],['saldo','el saldo según el banco',c=>c.saldo?fmt(c.saldo):'(vacío)'],['seguro','el seguro por cuota',c=>c.seguro?fmt(c.seguro):'(vacío)'],['tasa','la tasa',c=>c.tasa?String(c.tasa).replace('.',',')+' % '+(c.tasaU==='EA'?'E.A.':'E.M.'):'(vacío)'],['cuotas','las cuotas',cuo],
    ['compartida','si es compartida',c=>c.compartida?'Compartida':'Solo de una persona'],['division','la parte de cada uno',div],['entre','con quién se comparte',c=>c.compartida?listaNombres(entreDe(c).map(nombreDe)):'nadie'],['categoria','la categoría',c=>tx(c.categoria)],['link','la página de pago',c=>tx(c.link)],['nota','la nota',c=>tx(c.nota)]];
  const out=[];for(const [k,l,f] of C){const x=f(a),y=f(b);if(x!==y&&!((k==='division'||k==='entre')&&out.some(o=>o.k==='compartida')))out.push({k,l,x,y})}return out}
function avisarEdicion(antes,c){if(!(antes.compartida||c.compartida)||personas().length<2)return;const ch=cambiosCuenta(antes,c);if(!ch.length)return;const nom=c.nombre;
  const t1=ch.length===1?`${T(yo().id)} cambió ${ch[0].l} de ${nom}: ${ch[0].x} → ${ch[0].y}`:`${T(yo().id)} editó la cuenta ${nom} (${ch.length} cambios)`;
  const corto=l=>{const t=l.replace(/^(el|la|las|si) /,'');return t.charAt(0).toUpperCase()+t.slice(1)};
  const t2=ch.length===1?'Toca para ver la cuenta.':ch.map(o=>corto(o.l)+': '+o.x+' → '+o.y).join(' · ');
  guardar('avisos',{id:uid(),tipo:'edicion',pid:yo().id,cuentaId:c.id,para:[...new Set(entreDe(antes).concat(entreDe(c)))],t1,t2,cambios:ch.map(o=>[o.l,o.x,o.y]),tag:'Cuenta editada',fecha:Date.now()})}
ACT.iaQuitarFac=()=>{delete F.reciboIA;render()};
ACT.iaRecibo=async()=>{
  if(!enNube())return toast('La IA necesita que la app esté conectada a la nube.');
  const f=await elegirComprobante();if(!f)return;if(f.size>15e6)return toast('El archivo es muy grande (máx. 15 MB).');
  const b=$('#iaBtn');if(b){b.disabled=true;b.innerHTML='<span class="spin"></span> Leyendo el recibo…'}
  try{const pf=await paraIA(f);const mime=await tipoReal(pf);
    if(!/^(application\/pdf|image\/(jpeg|png|webp|heic|heif))$/.test(mime)){toast('La IA solo lee fotos (JPG, PNG, WebP, HEIC) o PDF, y este archivo no es ninguno de esos'+(mime?' ('+mime+')':'')+'. Llena la cuenta a mano.',7000);render();return}
    const j=await api('ia',{tarea:'recibo',mime,b64:await blobToB64(pf)},{timeout:90000});const d=j.datos||{};
    if(d.nombre)F.nombre=String(d.nombre).slice(0,60);if(d.valor)F.valor=String(money(d.valor));
    const fc=fechaDe(d.fechaCorte),fl=fechaDe(d.pagarHasta);if(fc)F.corte=fc;if(fl)F.limite=fl;
    if(d.categoria&&CATS.includes(d.categoria))F.categoria=d.categoria;if(d.paginaPago&&/^https?:\/\//.test(d.paginaPago)){F.link=d.paginaPago;F.linkAuto=null;F.linkTocado=true}else sugerirLink();
    F.reciboIA=f;render();toast('Listo: revisa los datos antes de guardar.')}
  catch(e){toast(iaError(e),7000);render()}};
/* por qué no respondió la IA, en palabras claras (antes todo era "no está disponible") */
function iaError(e){const m=e&&e.message;
  if(m==='ia-sin-llave')return'La IA aún no tiene llave en el Cerebro. Llena la cuenta a mano; en Menú › Inteligencia artificial › Probar la IA ves qué falta.';
  if(m==='ia-cupo')return'Ya se usaron los 60 pedidos de IA de hoy. Mañana vuelve; por ahora llénala a mano.';
  if(m==='ia-pdf')return'Para leer un PDF la IA necesita la llave de Gemini. Prueba con una foto del recibo.';
  if(m==='ia-falla'){const d=e.detalle||'';if(/no pudo leer el archivo/.test(d))return'La IA no pudo leer este archivo ('+d.replace(/^Gemini:\s*/,'')+'). Prueba con una foto del recibo o llénala a mano.';
    if(/cupo agotado/.test(d))return'Gemini se quedó sin cupo por ahora. Intenta en unos minutos o llénala a mano.';
    if(/en pausa/.test(d))return'Gemini tuvo un error hace un momento y está en pausa. Intenta en un minuto.';
    return'La IA no respondió'+(d?' ('+d+')':'')+'. Intenta en un minuto o llénala a mano.'}
  if(m==='ia-agotada'||m==='tarea'||m==='accion')return'La IA no respondió. Puede que el Cerebro esté desactualizado o sin llave: revisa Menú › Inteligencia artificial › Probar la IA.';
  return errorTexto(e)}
/* el tipo real del archivo por sus primeros bytes (hay celulares que entregan el PDF sin tipo) */
async function tipoReal(f){try{const pz=f.slice(0,12);const h=new Uint8Array(await(pz.arrayBuffer?pz.arrayBuffer():new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsArrayBuffer(pz)})));const s=String.fromCharCode.apply(null,h);
  if(s.indexOf('%PDF')===0)return'application/pdf';if(h[0]===0xFF&&h[1]===0xD8)return'image/jpeg';if(s.indexOf('\x89PNG')===0)return'image/png';
  if(s.indexOf('RIFF')===0&&s.slice(8,12)==='WEBP')return'image/webp';if(s.slice(4,8)==='ftyp'&&/hei[cfsx]|mif1|msf1/.test(s.slice(8,12)))return'image/heic'}catch(e){}return f.type||''}
/* la foto va más liviana a la IA (máx. 2000 px): sube más rápido y no se pasa del límite. Los PDF van tal cual. */
async function paraIA(f){if(!/^image\//.test(f.type||'')||(f.size<1.5e6))return f;
  try{const bmp=await createImageBitmap(f);const k=Math.min(1,2000/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);
    cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);const b=await new Promise(ok=>cv.toBlob(ok,'image/jpeg',.85));return b&&b.size<f.size?b:f}catch(e){return f}}
ACT.probarIA=async a=>{if(!enNube())return toast('La IA necesita que la app esté conectada a la nube.');a.disabled=true;a.innerHTML='<span class="spin"></span> Probando…';
  try{const j=await api('ia',{tarea:'prueba'},{timeout:90000});const ls=j.prueba||[];const ok=ls.some(l=>/✓/.test(l));
    hoja(`<h3>${ok?'La IA responde ✓':'La IA no responde'}</h3>${ls.map(l=>`<div class="line"><span>${esc(l.split(':')[0])}</span><b>${esc(l.split(':').slice(1).join(':').trim())}</b></div>`).join('')}<p class="hint">${ok?'Lista para leer tus recibos.':'Gemini no respondió. Revisa la llave GEMINI_LLAVE en el Cerebro (Propiedades del script).'}</p><button class="btn p" data-act="cerrarHoja">Entendido</button>`)}
  catch(e){hoja(`<h3>La IA no está lista</h3><p class="hint" style="font-size:.9rem">${esc(iaError(e))}</p>${e.message==='tarea'||e.message==='accion'?'<p class="hint">Tu Cerebro es de una versión anterior a la 2.7.0: hay que pegar el código nuevo y publicar una versión nueva.</p>':''}<button class="btn p" data-act="cerrarHoja">Entendido</button>`)}
  finally{if(document.body.contains(a)){a.disabled=false;a.textContent='Probar la IA'}}};

/* =================== AVISOS =================== */
VISTAS.avisos=()=>{
  const me=yo().id;const lista=avisosVisibles().sort((a,b)=>b.fecha-a.fecha).slice(0,80);
  const hoy=hoyISO();const prox=visibles().filter(c=>{if(!c.compartida&&c.duenio!==me)return false;const x=calc(c);return!x.completo&&c.limite&&dias(hoy,c.limite)<=ACERCA_DIAS}).sort((a,b)=>a.limite.localeCompare(b.limite));
  const perm=('Notification' in window)?Notification.permission:'na';
  const hace=t=>{const m=Math.round((Date.now()-t)/6e4);if(m<1)return'ahora';if(m<60)return'hace '+m+' min';const h=Math.round(m/60);if(h<24)return'hace '+h+' h';const d=Math.round(h/24);return d===1?'ayer':'hace '+d+' días'};
  const tagCls={'Aporte parcial':'k-pendiente','Pago completo a medias':'k-acerca','Pago completo':'k-pagado','Cuenta nueva':'k-pendiente','Cuenta editada':'k-acerca','Pago anulado':'k-vencida','Devolución':'k-pagado','Salió del hogar':'k-vencida'};
  const grupoDe=t=>{const d=new Date(t),iso=isoOf(d);const n=dias(iso,hoy);return n===0?'Hoy':n===1?'Ayer':d.getDate()+' de '+MESES[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' de '+d.getFullYear():'')};
  let gAnt='';const html=lista.map(a=>{const g=grupoDe(a.fecha);const cab=g!==gAnt?`<p class="sec">${g}</p>`:'';gAnt=g;return cab+`<div class="recw"><button class="recdel" data-act="borrarAviso" data-id="${a.id}" tabindex="-1">Eliminar</button><button class="bill" data-act="verAviso" data-id="${a.id}" data-swipe="${a.id}" data-swdel="borrarAviso" style="align-items:flex-start">${avatar(a.pid)}<span class="mid"><span style="font-weight:${LEIDOS[a.id]||a.pid===me?500:700};white-space:normal">${textoAviso(a.t1)}</span><span class="small" style="white-space:normal">${textoAviso(a.t2,true)}</span><span class="small">${hace(a.fecha)}${a.recibo?' · con recibo':''}</span></span><span class="chip ${tagCls[a.tag]||'k-pagado'}" style="white-space:normal;text-align:center;max-width:96px">${esc(a.tag)}</span></button></div>`}).join('')||'<div class="empty">Aún no hay avisos.</div>';
  return`<div class="bar"><h1 style="padding-left:8px;flex:1">Avisos</h1>${lista.length?'<button class="lnk d" data-act="borrarAvisos" style="margin-right:26px">Borrar todos</button>':''}</div><main>
   ${perm==='default'?`<div class="card"><b>Activa las notificaciones</b><p class="hint">Para enterarte cuando alguien más pague y de tus fechas límite.</p><button class="btn p sm" data-act="permiso">Activar</button></div>`:''}
   ${prox.length?`<p class="sec">Próximos a vencer</p>${prox.map(c=>{const x=calc(c);return`<button class="bill" data-go="#detalle/${c.id}"><span class="ini ico">${iconoDe(c)}</span><span class="mid"><span class="nm">${esc(c.nombre)}</span><span class="small">${x.k==='vencida'?(()=>{const v=vencInfo(c);return v?'Lleva '+v.lleva+' vencida · desde el '+fDia(v.desde)+(v.n>1?' · '+v.n+' cuotas':''):'Venció el '+fDia(c.limite)})():dias(hoy,c.limite)===0?'Vence hoy':'Faltan '+dias(hoy,c.limite)+' días · '+fDia(c.limite)}</span></span>${chip(x.k)}</button>`}).join('')}`:''}
   ${lista.length?'<p class="hint" style="margin:0">Toca un aviso para ver el detalle y su comprobante · desliza ← para eliminarlo.</p>':''}${html}</main>${tabs('avisos')}`};
POST.avisos=()=>{deslizables();abrirAvisoDeRuta();let n=0;vivos('avisos').forEach(a=>{if(!LEIDOS[a.id]){LEIDOS[a.id]=1;n++}});if(n){store.set('cc-leidos',LEIDOS);const b=document.querySelector('nav .badge');if(b)b.remove()}};
/* #avisos/ID (al tocar una notificación): abre la vista previa de ese aviso; si aún no llegó, sincroniza primero */
function abrirAvisoDeRuta(){const {arg}=rutaActual();if(!arg)return;history.replaceState(null,'',location.pathname+'#avisos');
  const abrir=()=>{if(porId('avisos',arg))ACT.verAviso({dataset:{id:arg}})};if(porId('avisos',arg))setTimeout(abrir,60);else if(enNube())sincronizar({forzar:true}).then(abrir)}
function reciboDeAviso(a){const rs=vivos('recibos');if(a.pagoId)return rs.find(r=>r.pagoId===a.pagoId);if(!a.recibo)return null;const d=isoOf(new Date(a.fecha));return rs.find(r=>r.cuentaId===a.cuentaId&&r.pid===a.pid&&r.fecha===d)}
ACT.verAviso=a=>{if(swipeHecho)return;const av=porId('avisos',a.dataset.id);if(!av)return;const c=porId('cuentas',av.cuentaId);const r=reciboDeAviso(av);const p=av.pagoId?porId('pagos',av.pagoId):null;const f=new Date(av.fecha);
  hoja(`<div class="line"><span class="chip k-pagado">${esc(av.tag)}</span><span class="small">${f.getDate()} de ${MESES[f.getMonth()]} · ${pad(f.getHours())}:${pad(f.getMinutes())}</span></div>
   <h3 style="margin:6px 0 2px">${textoAviso(av.t1)}</h3>${av.cambios&&av.cambios.length?`<div class="card" style="box-shadow:none;border:1px solid var(--line,rgba(0,0,0,.1));gap:6px"><b style="font-size:.85rem">Qué cambió</b>${av.cambios.map(([l,x,y])=>`<div class="cambio"><span class="small">${esc(l.replace(/^(el|la|las|si) /,'').replace(/^./,m=>m.toUpperCase()))}</span><span><s>${esc(x)}</s> → <b>${esc(y)}</b></span></div>`).join('')}</div>`:`<p class="hint" style="margin:0">${textoAviso(av.t2,true)}</p>`}
   <div class="card" style="box-shadow:none;border:1px solid var(--line,rgba(0,0,0,.1))">${c?`<div class="line"><span>Cuenta</span><b>${esc(c.nombre)}</b></div><div class="line"><span>Pagar hasta</span><b>${fDia(c.limite)}</b></div><div class="line"><span>Valor de la cuenta</span><b>${fmt(c.valor)}</b></div>`:'<span class="small">La cuenta ya no existe.</span>'}${p?`<div class="line"><span>Valor de este pago</span><b>${fmt(p.valor)}</b></div><div class="line"><span>Fecha del pago</span><b>${fDia(p.fecha)}</b></div>`:''}<div class="line"><span>Quién</span><b>${esc(nombreDe(av.pid))}</b></div></div>
   ${r?`<button class="rec" data-go="#recibo/${r.id}" onclick="cerrarHoja()"><span class="tyw"><span class="ty" data-thumb="${r.id}">${/pdf/.test(r.mime)?'PDF':'FOTO'}</span><i class="fmt">${fmtArch(r)}</i></span><span style="flex:1"><b>Comprobante de pago</b><br><span class="small">${fmtArch(r)} · Toca para verlo en grande o descargarlo</span></span></button>`:`<p class="hint">${av.tipo==='pago'?'Este pago no tiene comprobante.':''}</p>`}
   ${c?`<button class="btn o" data-go="#detalle/${c.id}" onclick="cerrarHoja()">Ir a la cuenta</button>`:''}<button class="btn d sm" data-act="borrarAviso" data-id="${av.id}" onclick="cerrarHoja()">Eliminar este aviso</button>`);miniaturas()};
ACT.borrarAviso=a=>{swipeAbierto=false;const av=porId('avisos',a.dataset.id);if(!av)return;const me=yo().id;av.ocultos=(av.ocultos||[]).concat(me);guardar('avisos',av);render();
  toast('Aviso eliminado',6000,{texto:'Deshacer',fn:()=>{av.ocultos=(av.ocultos||[]).filter(x=>x!==me);guardar('avisos',av);render()}})};
ACT.borrarAvisos=async()=>{const me=yo().id;const ls=avisosVisibles();if(!ls.length)return;
  if(!(await confirmar('¿Borrar todos los avisos?',`Se quitan ${ls.length} aviso(s) de tu lista (los demás conservan los suyos).<br><br>"Próximos a vencer" no se borra: sale solo mientras haya cuentas pendientes, y los avisos nuevos seguirán llegando.`,'Borrar todos',{peligro:true})))return;
  ls.forEach(a=>{a.ocultos=(a.ocultos||[]).concat(me);guardar('avisos',a,{silencio:true})});programarSync();render();
  toast('Avisos borrados',8000,{texto:'Deshacer',fn:()=>{ls.forEach(a=>{a.ocultos=(a.ocultos||[]).filter(x=>x!==me);guardar('avisos',a,{silencio:true})});programarSync();render();toast('Avisos recuperados')}})};
ACT.permiso=async()=>{if(!('Notification' in window))return toast('Este navegador no permite notificaciones.');const p=await Notification.requestPermission();toast(p==='granted'?'Notificaciones activadas':'No se activaron las notificaciones');render()};

/* =================== CALENDARIO =================== */
VISTAS.calendario=()=>{
  const mes=F.mes||ymHoy();const [y,m]=mes.split('-').map(Number);const hoy=hoyISO();const sel=F.dia||(ym(hoy)===mes?hoy:mes+'-01');
  const cs=visibles();const first=new Date(y,m-1,1),nd=new Date(y,m,0).getDate();const off=(first.getDay()+6)%7;
  let cells='';for(let i=0;i<off;i++)cells+='<span></span>';
  for(let d=1;d<=nd;d++){const iso=mes+'-'+pad(d);const de=cs.filter(c=>c.limite===iso);const corte=cs.some(c=>c.corte===iso);
    const cortes=cs.filter(c=>c.corte===iso);cells+=`<button class="${iso===sel?'sel':''} ${iso===hoy?'hoy':''} ${corte?'ring':''}" data-act="cDia" data-d="${iso}" aria-label="${d} de ${MESES[m-1]}${de.length?', '+de.length+' cuenta(s)':''}${corte?', corte de '+cortes.map(c=>esc(c.nombre)).join(' y '):''}">${d}${corte?`<span class="ct">${iconoDe(cortes[0])}${cortes.length>1?'+':''}</span>`:''}<span class="ds">${de.slice(0,3).map(c=>`<i class="c-${calc(c).k}"></i>`).join('')}</span></button>`}
  const delDia=cs.filter(c=>c.limite===sel||c.corte===sel);
  return`<div class="bar"><button class="ib" data-act="cMes" data-d="-1" aria-label="Mes anterior">${I.back}</button><h1 style="text-align:center">${cap(ymNombre(mes))}</h1><button class="ib" data-act="cMes" data-d="1" aria-label="Mes siguiente" style="transform:scaleX(-1)">${I.back}</button></div>
  <main><div class="cal">${['L','M','M','J','V','S','D'].map(d=>`<span class="h">${d}</span>`).join('')}${cells}</div>
  <div class="legend"><span><i class="c-pagado"></i>Pagado</span><span><i class="c-acerca"></i>Al día, vence pronto</span><span><i class="c-pendiente"></i>Al día</span><span><i class="c-vencida"></i>Vencida</span><span><i style="border:2px dashed var(--sub);border-radius:3px"></i>Corte</span></div>
  ${(()=>{const cm=cs.filter(c=>c.corte&&ym(c.corte)===mes).sort((a,b)=>a.corte.localeCompare(b.corte));return cm.length?`<div class="card cortes"><b>Cortes de ${MESES[m-1]}</b>${cm.map(c=>`<button class="line" data-act="cDia" data-d="${c.corte}"><span><span class="ct2">${iconoDe(c)}</span> ${esc(c.nombre)}</span><span class="small">corte ${fDia(c.corte)} · paga hasta ${fDia(c.limite)}</span></button>`).join('')}</div>`:''})()}
  <p class="sec">${pISO(sel).getDate()} de ${MESES[pISO(sel).getMonth()]}</p>
  ${delDia.map(c=>{const x=calc(c);return`<button class="bill" data-go="#detalle/${c.id}"><span class="ini ico">${iconoDe(c)}</span><span class="mid"><span class="nm">${esc(c.nombre)}</span><span class="small">${c.limite===sel?(sel===hoy?'Pagar hasta hoy':'Pagar hasta este día'):'✂ Fecha de corte'} · ${c.compartida?'Compartida':'Solo '+(c.duenio===yo().id?'mía':'de '+esc(nombreDe(c.duenio)))}</span>${modoPago(c)?`<span class="modo">${modoPago(c)}</span>`:''}</span><span class="right"><b style="font-size:.9rem">${fmt(c.valor)}</b>${chip(x.k)}</span></button>`}).join('')||'<div class="empty">No hay cuentas este día.</div>'}
  </main>${tabs('calendario')}`};
ACT.cMes=a=>{F.mes=ymAdd(F.mes||ymHoy(),+a.dataset.d);F.dia=F.mes+'-01';render()};
ACT.cDia=a=>{F.dia=a.dataset.d;render()};

/* =================== RESUMEN =================== */
function datosMes(mes){const cs=visibles().filter(c=>ym(c.limite)===mes);const ps=personas();
  let total=0,pagado=0;const ap={};ps.forEach(p=>ap[p.id]=0);const cat={};
  cs.forEach(c=>{const x=calc(c);total+=c.valor;const pg=x.completo?c.valor:Math.min(c.valor,x.total);pagado+=pg;
    if(c.compartida)x.pagos.filter(p=>p.tipo!=='devolucion').forEach(p=>ap[p.pid]=(ap[p.pid]||0)+p.valor);
    const k=c.categoria||'Otros';cat[k]=cat[k]||{t:0,p:0,cs:[]};cat[k].t+=c.valor;cat[k].p+=pg;cat[k].cs.push({c,pg})});
  return{cs,total,pagado,ap,cat}}
/* aportes de un mes: los pagos HECHOS ese mes a cuentas compartidas (aunque sean de una cuota de otro mes), sin devoluciones */
function aportesMes(mes){const ap={};personas().forEach(q=>ap[q.id]=0);vivos('pagos').forEach(x=>{if(x.tipo==='devolucion'||!x.fecha||ym(x.fecha)!==mes)return;const c=porId('cuentas',x.cuentaId);if(!c||c.borrado||!c.compartida||!pagoVisible(x))return;ap[x.pid]=r2((ap[x.pid]||0)+(+x.valor||0))});return ap}
/* pagos de cada persona a cuotas COMPARTIDAS de un mes (por la fecha de la cuota), sin devoluciones */
function pagosCompMes(mes){const ap={};personas().forEach(q=>ap[q.id]=0);vivos('pagos').forEach(x=>{if(x.tipo==='devolucion')return;const c=porId('cuentas',x.cuentaId);if(!c||c.borrado||!c.compartida||!c.limite||ym(c.limite)!==mes)return;ap[x.pid]=r2((ap[x.pid]||0)+(+x.valor||0))});return ap}
VISTAS.resumen=()=>{const mes=F.mes||ymHoy();const d=datosMes(mes);d.ap=pagosCompMes(mes);const ps=personas();const sumAp=Object.values(d.ap).reduce((a,b)=>a+b,0);
  return`<div class="bar"><button class="ib" data-act="rMes" data-d="-1" aria-label="Mes anterior">${I.back}</button><h1 style="text-align:center">Resumen de ${MESES[+mes.slice(5)-1]}</h1><button class="ib" data-act="rMes" data-d="1" aria-label="Mes siguiente" style="transform:scaleX(-1)">${I.back}</button></div>
  <main>${(()=>{const h=totalesHogar(mes);return h.cs.length?`<div class="card"><span class="small">Pagado ${mes===ymHoy()?'hasta hoy':'en '+ymNombre(mes)}:</span><b style="font-size:1.6rem">${fmt(h.tot.p)}</b><span class="small">de ${fmt(h.tot.t)}</span><div class="prog"><i style="width:${h.tot.t?h.tot.p/h.tot.t*100:0}%"></i></div></div>`:''})()}${tarjetaHogar(mes)}
  <p class="sec">Pagos a cuentas compartidas</p><p class="hint" style="margin:0">Lo que cada uno pagó de su bolsillo a las cuotas compartidas de ${MESES[+mes.slice(5)-1]}.</p><div class="pgrid">${ps.map(p=>`<div class="card pcard">${avatar(p.id)}<b class="pnom">${esc(p.nombre)}</b><b class="pval">${fmt(d.ap[p.id])}</b></div>`).join('')}</div>
  ${(()=>{const cr=creditosDelMes(mes);return cr.length?`<p class="sec">Créditos</p>${cr.map(o=>`<div class="card cred"><div class="line"><span style="display:flex;gap:10px;align-items:center"><span class="ini ico">${iconoDe(o.c)}</span><span><b>${esc(o.c.nombre)}</b><br><span class="small">Cuota ${o.c.cuota} de ${o.c.cuotas}</span></span></span><span style="text-align:right"><b>${fmt(o.c.valor)}</b><br><span class="small">de ${fmt(o.total)}</span></span></div>
    <div class="prog"><i style="width:${Math.min(100,o.pagado/o.total*100)}%"></i></div><span class="small"><b>${o.pagadas} cuota${o.pagadas===1?'':'s'} pagada${o.pagadas===1?'':'s'} · ${o.faltan} por pagar</b></span><div class="line"><span>${o.fuente==='banco'?'Debes (según tu banco)':'Debes aprox.'}</span><b>${o.fuente==='banco'?'':'≈ '}${fmt(o.saldo)}</b></div>
    <span class="small">Llevas pagado del crédito ${o.fuente==='banco'?'':'≈ '}${fmt(o.pagado)} de ${fmt(o.total)} (${Math.round(o.pagado/o.total*100)} %)${o.antes?` · incluye ${o.antes} cuota${o.antes===1?'':'s'} pagada${o.antes===1?'':'s'} antes de usar la app`:''}</span>
    ${o.fuente==='banco'?'':`<span class="small" style="opacity:.8">${o.fuente==='desdeBanco'?'Calculado desde el último saldo que anotaste de tu banco.':'Cálculo aproximado con cuota fija, como los bancos'+(o.r?' (tasa ≈ '+pctTxt(o.r)+' mensual)':'')+'. Para el valor exacto, anota el saldo que te dice tu banco al editar la cuenta.'}</span>`}${o.enCuotas>o.total?`<span class="small" style="opacity:.8">En cuotas pagas en total ${fmt(o.enCuotas)} (${o.c.cuotas} × ${fmt(o.c.valor)}).</span>`:''}</div>`).join('')}`:''})()}
  ${Object.keys(d.cat).length?`<p class="sec">Por categoría</p><div class="card">${Object.entries(d.cat).sort((a,b)=>b[1].t-a[1].t).map(([k,v])=>`<details class="catd"><summary><span style="flex:1"><b>${esc(k)}</b> <span class="small">· ${v.cs.length} cuenta${v.cs.length===1?'':'s'}</span><br><span class="small">A pagar este mes: <b>${fmt(v.t)}</b> · Pagado: <b>${fmt(v.p)}</b></span></span><span class="chev">›</span></summary>
    ${v.cs.map(({c,pg})=>`<button class="line catc" data-go="#detalle/${c.id}"><span>${iconoDe(c)} ${esc(c.nombre)}</span><span class="catv"><span class="small">${fmt(c.valor)}</span>${estadoPago(c,pg)}</span></button>`).join('')}</details>`).join('')}<p class="hint">Toca una categoría para ver qué cuentas suman.</p></div>`:''}
  <p class="sec">Exportar el mes</p><button class="btn p" data-act="expMes">${I.save} Descargar Excel</button><p class="hint">Incluye cada pago, quién aportó, fecha de corte y de pago. Los recibos se descargan aparte desde cada cuenta o en Ajustes.</p>
  </main>${tabs('resumen')}`};
/* ===== créditos con cuotas =====
   Los bancos cobran cuota fija (sistema francés): al principio casi todo es interés y al final casi todo es capital,
   así que lo que se debe baja más lento que "total ÷ cuotas". Aquí se calcula igual, como una aproximación:
   tasa = la que se da (E.M. o E.A.) o la que sale de monto, cuota (sin seguro) y número de cuotas.
   Si se anota el saldo que dice el banco, ese manda, y desde ahí se sigue con la misma tasa. */
function tasaImplicita(P,A,n){if(!(P>0&&A>0&&n>0)||A*n<=P)return 0;let lo=1e-9,hi=1;for(let i=0;i<100;i++){const r=(lo+hi)/2,v=P*r/(1-Math.pow(1+r,-n));if(v<A)lo=r;else hi=r}return(lo+hi)/2}
function saldoTras(S,r,A,m){if(m===0)return S;if(!r)return S-A*m;const f=Math.pow(1+r,m);return S*f-A*(f-1)/r}
function datosCredito(c){const serie=c.serie?vivos('cuentas').filter(o=>o.serie===c.serie):[c];
  const total=Math.max(0,...serie.map(o=>+o.credito||0));if(!total)return null;
  /* las cuotas anteriores a la primera que está en la app se pagaron por fuera: cuentan como pagadas */
  const primera=serie.reduce((m,o)=>(+o.cuota||1)<(+m.cuota||1)?o:m,serie[0]);const antes=Math.max(0,(+primera.cuota||1)-1);
  const pagadas=Math.min(c.cuotas,antes+serie.filter(o=>calc(o).completo).length);
  const parcial=serie.filter(o=>!calc(o).completo).reduce((t,o)=>t+(o.valor?Math.min(1,calc(o).total/o.valor):0),0);
  const avance=Math.min(c.cuotas,pagadas+parcial);
  const ult=serie.reduce((m,o)=>(+o.saldoFecha||0)>(+m.saldoFecha||0)?o:m,serie[0]);const dato=k=>{const o=serie.find(x=>x[k]!=null&&x[k]!=='');return o?o[k]:null};
  const seguro=+(dato('seguro')||0),A=Math.max(1,c.valor-seguro),t=+(dato('tasa')||0),tu=dato('tasaU')||'EM';
  const r=t>0?(tu==='EA'?Math.pow(1+t/100,1/12)-1:t/100):tasaImplicita(total,A,c.cuotas);
  let saldo,fuente;
  /* un pago hecho el mismo día o antes de anotar el saldo del banco ya está dentro de ese saldo: no se descuenta otra vez (Jei, 22 dic) */
  let K=ult.saldoK!=null?+ult.saldoK:null;if(K!=null&&ult.saldoFecha){const dia=isoOf(new Date(+ult.saldoFecha));
    const yaEn=serie.filter(o=>{const x=calc(o);if(!x.completo)return false;const fs=x.pagos.map(y=>y.fecha).filter(Boolean);return fs.length&&fs.every(f=>f<=dia)}).length;K=Math.min(c.cuotas,Math.max(K,antes+yaEn))}
  if(ult.saldo>0&&K!=null){const m=avance-K;saldo=saldoTras(+ult.saldo,r,A,m);fuente=Math.abs(m)<1e-9?'banco':'desdeBanco'}
  else{saldo=avance>=c.cuotas?0:saldoTras(total,r,A,avance);fuente='calculo'}
  /* el saldo que viene del banco se muestra exacto, con centavos (Jei, 23 dic); los aproximados (≈) en pesos enteros */
  saldo=Math.max(0,Math.min(total,saldo));saldo=fuente==='banco'?r2(saldo):Math.round(saldo);
  return{c,total,saldo,pagado:r2(total-saldo),antes,pagadas,avance,faltan:Math.max(0,c.cuotas-pagadas),enCuotas:c.cuotas*c.valor,r,fuente,seguro}}
function creditosDelMes(mes){return visibles().filter(c=>ym(c.limite)===mes&&c.cuotas>1).map(datosCredito).filter(Boolean)}
const pctTxt=r=>(Math.round(r*10000)/100).toLocaleString('es-CO',{minimumFractionDigits:2,maximumFractionDigits:2})+' %';
ACT.rMes=a=>{F.mes=ymAdd(F.mes||ymHoy(),+a.dataset.d);render()};
ACT.expMes=()=>exportarExcel(F.mes||ymHoy());

/* =================== LO QUE PAGÓ CADA UNO =================== */
/* totales del mes por quincena con TODAS las cuentas del hogar (compartidas y "Solo mía" de cada uno), por la fecha de la cuota.
   Las "Solo mía" de otra persona solo entran como número: nunca su nombre ni detalle */
/* Por categoría: en vez de "pagado $ 0", una etiqueta clara de cómo va la cuota */
function estadoPago(c,pg){const k=calc(c).k;if(pg>=(+c.valor||0)-0.5||k==='pagado')return'<span class="chip k-pagado">✓ Pagada</span>';
  if(pg>0)return`<span class="chip k-acerca">Abonado ${fmt(pg)}</span>`;
  return k==='vencida'?'<span class="chip k-vencida">⚠ Vencida, sin pagar</span>':k==='acerca'?'<span class="chip k-acerca">⏳ Vence pronto, sin pagar</span>':'<span class="chip k-pendiente">Sin pagar aún</span>'}
const QNOM={q1:'1.ª quincena',q2:'2.ª quincena',mes:'Mensuales'};
/* en los totales, las cuentas mensuales cuentan en la 1.ª quincena (Jei, 22 dic) */
function qTot(c){const k=quincenaDe(c);return k==='mes'?'q1':k}
function pagadoCuota(c){const x=calc(c);return x.completo?c.valor:Math.min(c.valor,x.total)}
function totalesHogar(mes){const cs=vivos('cuentas').filter(c=>c.limite&&ym(c.limite)===mes),q={q1:{t:0,p:0},q2:{t:0,p:0},mes:{t:0,p:0}},ajenas={};
  cs.forEach(c=>{const k=qTot(c);q[k].t=r2(q[k].t+(+c.valor||0));q[k].p=r2(q[k].p+pagadoCuota(c));
    if(!c.compartida&&c.duenio!==yo().id)ajenas[c.duenio]=r2((ajenas[c.duenio]||0)+(+c.valor||0))});
  q.mesEnQ1=cs.some(c=>quincenaDe(c)==='mes');const tot={t:r2(q.q1.t+q.q2.t+q.mes.t),p:r2(q.q1.p+q.q2.p+q.mes.p)};return{cs,q,tot,ajenas}}
/* lo de una persona: su parte de las compartidas (mitad) + sus "Solo mía"; lo que pagó a cuotas del mes; lo que le falta */
function totalesPersona(mes,pid){const cs=vivos('cuentas').filter(c=>c.limite&&ym(c.limite)===mes),q={q1:{t:0,p:0,f:0},q2:{t:0,p:0,f:0},mes:{t:0,p:0,f:0}};
  cs.forEach(c=>{const k=qTot(c),x=calc(c);let t=0,f=0;
    if(c.compartida){if(!esDeCuenta(c,pid))return;t=parte(c,pid);f=x.falta[pid]||0}else if(c.duenio===pid&&pid===yo().id){t=+c.valor||0;f=x.resta}else return; /* las "Solo mía" de otra persona no se desglosan */
    const pg=x.pagos.filter(y=>y.pid===pid&&y.tipo!=='devolucion').reduce((a,y)=>a+(+y.valor||0),0);
    q[k].t=r2(q[k].t+t);q[k].f=r2(q[k].f+f);q[k].p=r2(q[k].p+pg)});
  return{q,tot:{t:r2(q.q1.t+q.q2.t+q.mes.t),p:r2(q.q1.p+q.q2.p+q.mes.p),f:r2(q.q1.f+q.q2.f+q.mes.f)}}}
function filasQ(q,cols,totTxt,tot){const qcfg=DB.hogar.cfg||{q1d:1,q1h:15,q2d:16};const fs=['q1','q2','mes'].filter(k=>q[k].t||q[k].p||k!=='mes');
  return`<table class="qtab"><thead><tr><th></th>${cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${fs.map(k=>`<tr><th>${QNOM[k]}${k==='q1'?` <span class="small">(${qcfg.q1d}–${qcfg.q1h}${q.mesEnQ1?', con las mensuales':''})</span>`:k==='q2'?` <span class="small">(${qcfg.q2d}–fin)</span>`:''}</th>${cols.map(c=>`<td>${fmt(c[1](q[k]))}</td>`).join('')}</tr>`).join('')}<tr class="tot"><th>${totTxt}</th>${cols.map(c=>`<td>${fmt(c[1](tot))}</td>`).join('')}</tr></tbody></table>`}
function tarjetaHogar(mes){const h=totalesHogar(mes);if(!h.cs.length)return'';const nm=MESES[+mes.slice(5)-1];
  const aj=Object.entries(h.ajenas).filter(([id,v])=>v>0);
  return`<div class="card thogar"><span class="small">Todas las cuentas de ${nm}</span>${filasQ(h.q,[['Total',o=>o.t],['Pagado',o=>o.p],['Falta',o=>r2(o.t-o.p)]],'Total del mes',h.tot)}
   <span class="small">Suma las compartidas y las "Solo mía" de cada uno, según la fecha de cada cuota.${aj.length?' '+aj.map(([id,v])=>`Las personales de ${esc(nombreDe(id))} entran como un solo número: ${fmt(v)}.`).join(' '):''}</span></div>`}
VISTAS.persona=pid=>{
  /* en las compartidas no hay "le toca a" por persona: cualquiera puede pagar todo (Pago completo) o pagar y anotar
     lo que le deben (Pago completo a medias). Aquí: los totales del hogar, lo que cada uno pagó de su bolsillo y las deudas anotadas */
  const ps=personas();const p=ps.find(x=>x.id===pid)||ps[0];const mes=ymHoy();const nomMes=MESES[+mes.slice(5)-1];
  const esYo=p.id===yo().id,pf=perfilDe(p.id);const pagos=vivos('pagos').filter(x=>x.pid===p.id&&(x.creada||x.mod||0)>pf.hist&&pagoVisible(x)).sort((a,b)=>(b.fecha+b.mod).localeCompare(a.fecha+a.mod)).slice(0,60);
  const tipoTxt=(x,c)=>({aporte:x.valor>=parte(c,x.pid)?'Aporte (su parte completa)':'Aporte parcial',medias:'Pago completo a medias',completo:'Pago completo',individual:c.compartida?'Pago completo':'Pago · solo '+(x.pid===yo().id?'tuya':'suya'),devolucion:'Devolución a '+nombreDe(x.para)})[x.tipo];
  /* pagos de esta persona a cuotas de este mes, por la quincena de la cuota (compartidas y, si eres tú, tus "Solo mía") */
  const pq={q1:{t:0},q2:{t:0},mes:{t:0}};let ant=0,personales=0;
  vivos('pagos').forEach(x=>{if(x.pid!==p.id||x.tipo==='devolucion')return;const c=porId('cuentas',x.cuentaId);if(!c||c.borrado||!c.limite)return;
    if(!c.compartida&&!(esYo&&c.duenio===p.id))return;
    if(ym(c.limite)===mes){const k=qTot(c);pq[k].t=r2(pq[k].t+(+x.valor||0))}else if(c.compartida&&x.fecha&&ym(x.fecha)===mes&&ym(c.limite)<mes)ant=r2(ant+(+x.valor||0))});
  const pqT={t:r2(pq.q1.t+pq.q2.t+pq.mes.t)};
  if(!esYo)personales=totalesHogar(mes).ajenas[p.id]||0;
  /* deudas reales: solo las que anotó un "Pago completo a medias" y aún no se devuelven */
  const deudas=visibles().flatMap(c=>calc(c).deudas.filter(x=>x.pendiente>0&&(x.de===p.id||x.para===p.id)).map(x=>({c,x})));
  return`${bar('Lo que pagó cada uno')}<main><div class="segc">${ps.map(q=>`<button class="${q.id===p.id?'on':''}" data-go="#persona/${q.id}">${esc(q.nombre)}</button>`).join('')}</div>
  ${tarjetaHogar(mes)}
  <div class="card totper"><div style="display:flex;gap:10px;align-items:center">${avatar(p.id)}<span><b>${esYo?'Lo que pagaste':'Lo que pagó '+esc(p.nombre)}</b> · ${nomMes}<br><span class="small">De ${esYo?'tu':'su'} bolsillo, a cuotas de ${nomMes}${esYo?' (compartidas y tus "Solo mía")':' (compartidas)'}</span></span></div>${filasQ(pq,[[esYo?'Pagaste':'Pagó',o=>o.t]],'Total del mes',pqT)}
   ${ant?`<span class="small">Además, en ${nomMes} ${esYo?'pagaste':'pagó'} ${fmt(ant)} de cuotas de meses anteriores (no entran en esta tabla).</span>`:''}${personales?`<span class="small">Sus cuentas personales de ${nomMes} suman ${fmt(personales)} (no se ven en detalle).</span>`:''}</div>
  ${esYo?`<div class="card perfil"><button class="avbtn" data-act="fotoPerfil" aria-label="Cambiar mi foto">${avatar(p.id,'grande')}<span class="cam">${I.cam}</span></button><span style="flex:1"><b>${esc(p.nombre)} (tú)</b><br><span class="small">Toca tu círculo para ${pf.foto?'cambiar tu foto':'poner tu foto'}</span>${pf.foto?'<br><button class="lnk" data-act="quitarFoto">Quitar foto</button>':''}</span></div>`:''}
  ${deudas.map(o=>`<div class="msg w"><span>${esc(nombreDe(o.x.de))} le debe a ${esc(nombreDe(o.x.para))} <b>${fmt(o.x.pendiente)}</b> de ${esc(o.c.nombre)} (pago completo a medias).</span></div>`).join('')}
  <div class="sech"><p class="sec">Historial de ${esc(p.nombre)}</p>${esYo&&pagos.length?'<button class="lnk d" data-act="borrarHist">Borrar mi historial</button>':''}</div>
  ${pf.hist?`<p class="hint">Historial borrado el ${new Date(pf.hist).toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'})}. Solo se ven los pagos de ahí en adelante.</p>`:''}
  ${pagos.map(x=>{const c=porId('cuentas',x.cuentaId);if(!c)return'';return`<button class="bill" data-go="#detalle/${c.id}"><span class="ini ico">${iconoDe(c)}</span><span class="mid"><span class="nm">${esc(c.nombre)}</span><span class="small">${c.limite?'Cuota del '+fDia(c.limite)+' · ':''}${esc(ESTADO[calc(c).k]==='Pagado'?'Pagada':ESTADO[calc(c).k])}</span><span class="small">Pagó el ${fDia(x.fecha)} · ${esc(tipoTxt(x,c))}</span></span><b style="font-size:.9rem">${fmt(x.valor)}</b></button>`}).join('')||'<div class="empty">Aún no hay pagos.</div>'}
  </main>`};
async function fotoCuadrada(file,lado=192){const bmp=await createImageBitmap(file);const m=Math.min(bmp.width,bmp.height);const cv=document.createElement('canvas');cv.width=cv.height=lado;
  const x=cv.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(bmp,(bmp.width-m)/2,(bmp.height-m)/2,m,m,0,0,lado,lado);return cv.toDataURL('image/jpeg',.82)}
ACT.fotoPerfil=async()=>{const f=await pedirArchivo('image/*');if(!f)return;if(!/^image\//.test(f.type))return toast('Elige una foto.');
  try{const foto=await fotoCuadrada(f);const ant=guardarPerfil({foto});render();toast('Foto lista: los demás la verán al sincronizar',6000,{texto:'Deshacer',fn:()=>{guardarPerfil({foto:ant.foto});render()}})}catch(e){toast('No se pudo leer esa foto.')}};
ACT.quitarFoto=()=>{const ant=guardarPerfil({foto:''});render();toast('Foto quitada: vuelve tu inicial',6000,{texto:'Deshacer',fn:()=>{guardarPerfil({foto:ant.foto});render()}})};
ACT.borrarHist=async()=>{const n=vivos('pagos').filter(x=>x.pid===yo().id&&(x.creada||x.mod||0)>perfilDe(yo().id).hist&&pagoVisible(x)).length;
  if(!(await confirmar('¿Borrar tu historial?',`Se limpia la lista de tus ${n} pago(s) en esta pantalla, en los dos celulares.<br><br><b>Las cuentas y los totales no cambian:</b> lo que pagaste sigue contando en cada cuenta y en el Resumen, y los comprobantes se quedan en su cuenta.`,'Borrar historial',{peligro:true})))return;
  const ant=guardarPerfil({hist:Date.now()});render();toast('Historial borrado',8000,{texto:'Deshacer',fn:()=>{guardarPerfil({hist:ant.hist});render();toast('Historial recuperado')}})};

/* =================== VER COMPROBANTE =================== */
VISTAS.recibo=id=>{const r=porId('recibos',id);if(!r||!pagoVisible(r))return bar('Comprobante')+'<main><div class="empty">No se encontró el comprobante.</div></main>';
  const c=porId('cuentas',r.cuentaId)||{nombre:''};const p=r.pagoId&&porId('pagos',r.pagoId);
  return`${bar(r.tipo==='factura'?'Factura de '+c.nombre:'Comprobante de '+nombreDe(r.pid),'#detalle/'+r.cuentaId)}<main>
   <span class="small">${esc(c.nombre)} · ${fDia(r.fecha)}${p?' · '+(p.tipo==='aporte'?'aporte':'pago')+' '+fmt(p.valor):''}</span>
   <span class="chip k-pagado" style="align-self:flex-start">Calidad original</span>
   <div class="viewer" id="vw"><div class="empty" style="margin:auto;color:#ccc"><span class="spin"></span></div></div>
   <div class="row2" id="zoomBar" hidden><button class="btn o sm" data-act="zoom" data-d="1">＋ Acercar</button><button class="btn o sm" data-act="zoom" data-d="-1">− Alejar</button></div><button class="btn vp" id="vpBtn" data-act="vistaPrevia" hidden>🔍 Vista previa (ver completo)</button>
   <p class="hint">Pellizca para hacer zoom. "Vista previa" lo abre en una ventana encima, completo y a lo ancho de la pantalla. Se muestra el archivo original, sin comprimir${/^image\//.test(r.mime)?', con una marca que dice a qué cuenta y pago pertenece':''}.</p>
   <div class="row2"><button class="btn p" data-act="recBajar" data-id="${r.id}">${I.save} Descargar</button><button class="btn o" data-act="recCompartir" data-id="${r.id}">Compartir</button></div>${/^image\//.test(r.mime)?`<button class="btn o sm" style="align-self:center" data-act="recBajar" data-orig="1" data-id="${r.id}">Descargar original (sin marca)</button>`:''}</main>`};
let zoom=1;
POST.recibo=async id=>{const r=porId('recibos',id);if(!r)return;zoom=1;
  if(!(r.vistoPor||[]).includes(yo().id)){r.vistoPor=(r.vistoPor||[]).concat(yo().id);guardar('recibos',r)}
  try{const b=await archivoDe(r);const vw=$('#vw');if(!vw)return;if(!b){const mio=r.pid===yo().id;vw.innerHTML=`<div class="empty" style="margin:auto;color:#ccc;padding:0 16px">${esc(porQueSinArchivo(r))}${mio&&!r.driveId&&!r.sinArchivo&&r.errSubida!=='grande'?'<br><button class="btn o sm" style="margin-top:12px" data-act="subirRecYa">Subir ahora</button>':''}</div>`;return}
    const u=URL.createObjectURL(b);
    if(/pdf/.test(r.mime)){vw.classList.add('pdf');vw.innerHTML='<div class="empty" style="margin:auto;color:#ccc"><span class="spin"></span> Cargando PDF…</div>';
      try{const doc=await abrirPdf(b);const W=vw.clientWidth;const ancho=Math.min(2600,Math.round(W*Math.max(2,devicePixelRatio||1)*1.5));const cont=document.createElement('div');cont.id='vPdf';cont.style.width=W+'px';
        const n=Math.min(doc.numPages,15);for(let i=1;i<=n;i++){const cv=await pintarPagina(doc,i,ancho);cv.setAttribute('aria-label','Página '+i+' de '+doc.numPages);cont.appendChild(cv);if(i===1){vw.innerHTML='';vw.appendChild(cont)}}
        if(doc.numPages>n)cont.insertAdjacentHTML('beforeend',`<p class="small" style="color:#ccc;text-align:center">Se muestran ${n} de ${doc.numPages} páginas. Descárgalo para verlo completo.</p>`);$('#zoomBar').hidden=false;$('#vpBtn').hidden=false}
      catch(e){vw.innerHTML=`<iframe src="${u}" title="Comprobante PDF"></iframe>`}
      vw.insertAdjacentHTML('afterend','<button class="btn o sm" data-act="recAbrir" data-id="'+r.id+'">Abrir PDF en pantalla completa</button>')}
    else{let uu=u;VP_ORIG={id:r.id,blob:b,limpia:null};try{uu=URL.createObjectURL(await conMarca(b,r))}catch(e){}
      /* la de Vista previa (sin la franja de abajo) se prepara de una vez, para que nunca se vea la franja ahí */
      vpLimpia(r).catch(()=>{});vw.innerHTML=`<img id="vImg" src="${uu}" alt="Comprobante de ${esc(nombreDe(r.pid))}">`;$('#zoomBar').hidden=false;$('#vpBtn').hidden=false;const img=$('#vImg');img.onload=()=>{img.style.width=vw.clientWidth+'px'}}}
  catch(e){const vw=$('#vw');if(vw)vw.innerHTML=`<div class="empty" style="margin:auto;color:#ccc;padding:0 16px">${esc(porQueSinArchivo(r,e))}</div>`}};
/* por qué no se ve un comprobante, en palabras claras: no se ha subido desde el otro celular, no quedó guardado allá, pesa mucho o falló la descarga */
function porQueSinArchivo(r,e){const mio=r.pid===yo().id,de=mio?'':nombreDe(r.pid);
  if(r.sinArchivo)return mio?'El archivo de este comprobante no quedó guardado en este celular, así que no se pudo subir. Vuelve a adjuntarlo en este pago (Historial › Adjuntar comprobante).':`El archivo no quedó guardado en el celular de ${de}, así que no se pudo subir. ${de} tiene que volver a adjuntarlo en este pago.`;
  if(r.errSubida==='grande')return'El archivo pesa más de 20 MB y la nube no lo recibe. '+(mio?'Adjunta una foto o un PDF más liviano.':de+' tiene que adjuntar uno más liviano.');
  if(!r.driveId)return mio?'Este comprobante aún no se ha subido desde este celular. Se sube solo cuando hay internet.'+(CFG.errRecibo?' Último intento: '+CFG.errRecibo.m+'.':''):`Este comprobante aún no se ha subido desde el celular de ${de}. Se verá aquí cuando ${de} abra Cuentas Claras con internet.`;
  if(!enNube())return'Este celular no está conectado a la nube, por eso no puede bajar el archivo.';
  if(e&&e.message==='no-existe')return'La nube no encuentra este archivo. '+(mio?'Vuelve a adjuntarlo en este pago.':de+' tiene que volver a adjuntarlo en este pago.');
  return'No se pudo bajar el archivo de la nube ahora. Revisa tu internet e intenta otra vez.'}
ACT.subirRecYa=async a=>{a.disabled=true;a.textContent='Subiendo…';if(navigator.onLine)await subirRecibosPendientes();const r=porId('recibos',rutaActual().arg);
  if(r&&r.driveId){toast('Comprobante subido a la nube');render()}else{a.disabled=false;a.textContent='Subir ahora';toast(r?porQueSinArchivo(r):'No se pudo subir',6000)}};
/* marca de agua: dice a qué cuenta y pago pertenece la foto (el archivo guardado queda original) */
function textoMarca(r){const c=porId('cuentas',r.cuentaId)||{nombre:'cuenta'};const p=r.pagoId&&porId('pagos',r.pagoId);const d=pISO(p&&p.fecha||r.fecha);
  return{t1:(r.tipo==='factura'?'Factura · ':'Comprobante · ')+c.nombre,t2:[p?(p.tipo==='aporte'?'Aporte de ':'Pago de ')+fmt(p.valor):'',d.getDate()+' de '+MESES[d.getMonth()]+' de '+d.getFullYear(),nombreDe(r.pid)].filter(Boolean).join(' · '),mini:'Cuentas Claras · '+c.nombre}}
async function conMarca(blob,r,op){op=op||{};if(!/^image\//.test(blob.type||r.mime||''))return blob;
  const bmp=await createImageBitmap(blob);const W=bmp.width,H=bmp.height;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.drawImage(bmp,0,0);
  const m=textoMarca(r);const u=Math.max(12,Math.round(Math.min(W,H)/26));
  x.save();x.translate(W/2,H/2);x.rotate(-Math.PI/7);x.font=`700 ${u*1.3}px Inter,system-ui,sans-serif`;x.fillStyle='rgba(23,96,74,.16)';x.textAlign='center';
  const paso=u*7;for(let yy=-H;yy<H;yy+=paso)for(let xx=-W;xx<W;xx+=x.measureText(m.mini).width+u*4)x.fillText(m.mini,xx,yy);x.restore();
  if(op.franja===false){const tipo0=/png/.test(blob.type)?'image/png':'image/jpeg';return await new Promise(ok=>cv.toBlob(b=>ok(b||blob),tipo0,.95))}
  const bh=u*3.6;x.fillStyle='rgba(23,96,74,.86)';x.fillRect(0,H-bh,W,bh);x.fillStyle='#E7B53C';x.fillRect(0,H-bh,W,Math.max(2,u/5));
  x.fillStyle='#fff';x.textAlign='left';x.font=`700 ${u*1.15}px Inter,system-ui,sans-serif`;x.fillText(m.t1,u,H-bh+u*1.55,W-u*2);x.font=`500 ${u*.95}px Inter,system-ui,sans-serif`;x.fillStyle='#e6f2ec';x.fillText(m.t2,u,H-bh+u*2.95,W-u*2);
  const tipo=/png/.test(blob.type)?'image/png':'image/jpeg';return await new Promise(ok=>cv.toBlob(b=>ok(b||blob),tipo,.95))}
/* copia para Vista previa: solo la marca de fondo, sin la franja de abajo (se guarda para no rehacerla) */
let VP_ORIG=null;
async function vpLimpia(r){if(VP_ORIG&&VP_ORIG.id===r.id&&VP_ORIG.limpia)return VP_ORIG.limpia;
  const b=VP_ORIG&&VP_ORIG.id===r.id&&VP_ORIG.blob||await archivoDe(r);if(!b)throw new Error('sin-archivo');
  let x;try{x=await conMarca(b,r,{franja:false})}catch(e){x=b}const u=URL.createObjectURL(x);VP_ORIG={id:r.id,blob:b,limpia:u};return u}
function nombreConMarca(r){return r.nombre.replace(/(\.[a-z0-9]{2,4})?$/i,m=>' (Cuentas Claras)'+(/png/.test(r.mime)?'.png':'.jpg'))}
/* vista previa: ventana encima del visor con el comprobante completo (cabe en la pantalla); tocarlo lo pasa a tamaño real y vuelve */
ACT.vistaPrevia=()=>{const img=$('#vImg'),pdf=$('#vPdf');if(!img&&!pdf)return;cerrarVP();
  const ov=document.createElement('div');ov.id='vprev';ov.className='vprev';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Vista previa del comprobante');
  ov.innerHTML='<div class="vpbar"><span class="small" id="vpTip">Toca el comprobante para verlo en tamaño real · pellizca para zoom</span><button class="btn p sm cerrar" data-act="cerrarVP">✕ Cerrar</button></div><div class="vpin" id="vpIn"></div>';
  const inn=ov.querySelector('#vpIn');
  if(img){const im=document.createElement('img');im.src=img.src;im.alt=img.alt;im.id='vpImg';inn.appendChild(im);
    /* como al descargar: sin la franja de abajo, solo la marca de fondo que se repite. Nunca se muestra la del visor (con franja):
       si la limpia aún no está lista, se espera con "Preparando…" */
    const r=porId('recibos',rutaActual().arg);const lista=r&&VP_ORIG&&VP_ORIG.id===r.id&&VP_ORIG.limpia;
    if(lista)im.src=lista;else{im.removeAttribute('src');im.style.visibility='hidden';const msg=document.createElement('p');msg.className='hint vpcarga';msg.textContent='Preparando la vista previa…';inn.appendChild(msg);
      (r?vpLimpia(r):Promise.reject()).then(u=>{if(document.contains(im)){im.src=u;im.style.visibility='';msg.remove()}}).catch(()=>{if(document.contains(im)){msg.textContent='No se pudo preparar la vista previa. Cierra y vuelve a intentarlo.'}})}
    im.onclick=()=>{const real=inn.classList.toggle('real');$('#vpTip').textContent=real?'Tamaño real: desliza para recorrerlo · toca para verlo completo':'Toca el comprobante para verlo en tamaño real · pellizca para zoom'}}
  else{inn.classList.add('pdf');pdf.querySelectorAll('canvas').forEach(c=>{const n=document.createElement('canvas');n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0);inn.appendChild(n)})}
  document.body.appendChild(ov);document.body.classList.add('sinScroll');ov.querySelector('[data-act="cerrarVP"]').focus()};
function cerrarVP(){const o=$('#vprev');if(o){o.remove();document.body.classList.remove('sinScroll')}}
ACT.cerrarVP=()=>cerrarVP();
addEventListener('hashchange',cerrarVP);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#vprev'))cerrarVP()});
ACT.zoom=a=>{const img=$('#vImg')||$('#vPdf');if(!img)return;zoom=Math.max(1,Math.min(5,zoom+(+a.dataset.d)*.5));img.style.width=($('#vw').clientWidth*zoom)+'px'};
ACT.recBajar=async a=>{const r=porId('recibos',a.dataset.id);let er=null;const b=await archivoDe(r).catch(e=>{er=e;return null});if(!b)return toast(porQueSinArchivo(r,er),7000);
  if(/^image\//.test(r.mime)&&!a.dataset.orig){descargar(await conMarca(b,r).catch(()=>b),nombreConMarca(r));toast('Comprobante descargado con su marca')}else{descargar(b,r.nombre);toast('Comprobante descargado')}};
/* visor de PDF a pantalla completa dentro de la app (window.open no hace nada en el APK) */
ACT.recAbrir=async a=>{const r=porId('recibos',a.dataset.id);let er=null;const b=await archivoDe(r).catch(e=>{er=e;return null});if(!b)return toast(porQueSinArchivo(r,er),7000);
  cerrarPdfFull();const ov=document.createElement('div');ov.id='pdfFull';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Comprobante en pantalla completa');
  ov.innerHTML=`<div class="pfBar"><button class="cerrar" data-act="pdfCerrar" aria-label="Cerrar">✕</button><span id="pfPag">Cargando…</span><button data-act="pdfZoom" data-d="-1" aria-label="Alejar">−</button><button data-act="pdfZoom" data-d="1" aria-label="Acercar">＋</button></div><div class="pfArea" id="pfArea"><div id="pfHojas"><div class="empty" style="margin:auto;color:#ccc"><span class="spin"></span></div></div></div>`;
  document.body.appendChild(ov);pfZoom=1;
  try{const doc=await abrirPdf(b);if(!$('#pdfFull'))return doc.destroy();const area=$('#pfArea'),hojas=$('#pfHojas');const W=area.clientWidth-16;const ancho=Math.min(3000,Math.round(W*Math.max(2,devicePixelRatio||1)*2));
    const n=Math.min(doc.numPages,30);hojas.innerHTML='';hojas.style.width=W+'px';pfBase=W;$('#pfPag').textContent=doc.numPages===1?'1 página':doc.numPages+' páginas';
    for(let i=1;i<=n;i++){if(!$('#pdfFull'))break;const cv=await pintarPagina(doc,i,ancho);cv.setAttribute('aria-label','Página '+i);hojas.appendChild(cv)}
    if(doc.numPages>n)hojas.insertAdjacentHTML('beforeend',`<p class="small" style="color:#ccc;text-align:center">Se muestran ${n} de ${doc.numPages} páginas. Descárgalo para verlo completo.</p>`);doc.destroy();pinchPdf(area)}
  catch(e){const h=$('#pfHojas');if(h)h.innerHTML='<div class="empty" style="margin:auto;color:#ccc">No se pudo abrir el PDF. Usa Descargar o Compartir.</div>'}};
let pfZoom=1,pfBase=0;
function cerrarPdfFull(){const o=$('#pdfFull');if(o)o.remove()}
ACT.pdfCerrar=()=>cerrarPdfFull();
function pdfEscala(z,cx,cy){const area=$('#pfArea'),h=$('#pfHojas');if(!area||!h)return;z=Math.max(1,Math.min(5,z));const k=z/pfZoom;
  const px=area.scrollLeft+(cx??area.clientWidth/2),py=area.scrollTop+(cy??area.clientHeight/2);pfZoom=z;h.style.width=(pfBase*z)+'px';
  area.scrollLeft=px*k-(cx??area.clientWidth/2);area.scrollTop=py*k-(cy??area.clientHeight/2)}
ACT.pdfZoom=a=>pdfEscala(pfZoom+(+a.dataset.d)*.5);
function pinchPdf(area){let d0=0,z0=1;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  area.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=dist(e.touches);z0=pfZoom}},{passive:true});
  area.addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){e.preventDefault();const r=area.getBoundingClientRect();const cx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,cy=(e.touches[0].clientY+e.touches[1].clientY)/2-r.top;pdfEscala(z0*dist(e.touches)/d0,cx,cy)}},{passive:false});
  area.addEventListener('touchend',e=>{if(e.touches.length<2)d0=0},{passive:true});
  area.addEventListener('dblclick',e=>{const r=area.getBoundingClientRect();pdfEscala(pfZoom>1?1:2.5,e.clientX-r.left,e.clientY-r.top)})}
addEventListener('hashchange',cerrarPdfFull);
ACT.recCompartir=async a=>{const r=porId('recibos',a.dataset.id);let er=null;const b=await archivoDe(r).catch(e=>{er=e;return null});if(!b)return toast(porQueSinArchivo(r,er),7000);
  const img=/^image\//.test(r.mime);const bb=img?await conMarca(b,r).catch(()=>b):b;const f=new File([bb],img?nombreConMarca(r):r.nombre,{type:bb.type||r.mime});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Comprobante'})}catch(e){}}else{descargar(bb,f.name);toast('Este navegador no permite compartir archivos: se descargó.')}};

/* =================== ARCHIVO DE CUENTAS PAGADAS =================== */
/* desde 2.9.0 arreglo 7: c.archPor = quién la eliminó; c.archQuitada = {persona: fecha} de quienes la quitaron de SU Archivo.
   Quitar del Archivo es de cada persona: los demás la siguen viendo, con una nota de quién la quitó. */
const quitadaPorMi=c=>!!(c.archQuitada&&c.archQuitada[yo().id]);
const quitadaPorOtros=c=>Object.keys(c.archQuitada||{}).filter(id=>id!==yo().id);
const fArch=t=>fDiaA(isoOf(new Date(t)));
const archQuien=c=>!c.archPor?'Se eliminó el '+fArch(c.archivada):c.archPor===yo().id?'La eliminaste el '+fArch(c.archivada):esc(nombreDe(c.archPor))+' la eliminó el '+fArch(c.archivada);
const archQuitaron=c=>quitadaPorOtros(c).map(id=>esc(nombreDe(id))+' la quitó de su Archivo el '+fArch(c.archQuitada[id]));
function archivadas(){return(DB.cuentas||[]).filter(c=>c.borrado&&c.archivada&&puedoVer(c)&&!quitadaPorMi(c)).sort((a,b)=>String(b.limite).localeCompare(String(a.limite)))}
const pagosArch=c=>(DB.pagos||[]).filter(p=>p.cuentaId===c.id&&(!p.borrado||p.archivada)&&p.tipo!=='devolucion');
const recibosArch=c=>(DB.recibos||[]).filter(r=>r.cuentaId===c.id&&(!r.borrado||r.archivada));
VISTAS.archivo=()=>{const on=archivoOn();const ls=on?archivadas():[];let g='';
  const html=ls.map(c=>{const ps=pagosArch(c),rs=recibosArch(c);const m=ym(c.limite||isoOf(new Date(c.archivada)));const cab=m!==g?`<p class="sec">${cap(ymNombre(m))}</p>`:'';g=m;
    return cab+`<button class="bill" data-go="#archivada/${c.id}"><span class="ini ico">${iconoDe(c)}</span><span class="mid"><span class="nm">${esc(c.nombre)}</span><span class="small">Pagado ${fmt(ps.reduce((t,p)=>t+p.valor,0))} de ${fmt(c.valor)} · ${rs.length} comprobante${rs.length===1?'':'s'}</span><span class="small">${archQuien(c)}</span>${archQuitaron(c).map(t=>`<span class="small">${t}</span>`).join('')}</span>›</button>`}).join('');
  return`${bar('Archivo','#menu')}<main><div class="card"><div class="line"><span><b>Guardar lo que elimine</b><br><span class="small">Las cuentas con pagos que elimines quedan aquí, con sus pagos y comprobantes, por si hay un reclamo.</span></span>${sw(on,'archivoTog','Guardar en el archivo')}</div>${on?'':'<p class="hint">Apagado: las cuentas que elimines no se guardan. Lo que ya estaba archivado sigue guardado y vuelve a verse si lo activas.</p>'}</div>
  ${on?(html||'<div class="empty">Aún no hay cuentas archivadas.<br>Cuando elimines una cuenta que tenía pagos, quedará aquí.</div>'):''}</main>`};
VISTAS.archivada=id=>{const c=porId('cuentas',id);if(!c||!c.archivada||!puedoVer(c)||quitadaPorMi(c))return bar('Archivo','#archivo')+'<main><div class="empty">No está en el archivo.</div></main>';
  const ps=pagosArch(c).sort((a,b)=>b.fecha.localeCompare(a.fecha)),rs=recibosArch(c).sort((a,b)=>b.fecha.localeCompare(a.fecha));
  return`${bar(c.nombre,'#archivo')}<main><div class="msg"><b>🗄️ Cuenta archivada</b><span>${archQuien(c)}. Ya no cuenta en Inicio ni en el Resumen; aquí queda como respaldo.${archQuitaron(c).map(t=>'<br>'+t+'; para ti sigue aquí.').join('')}</span></div>
   <div class="card"><span class="small">${esc(c.categoria||'')} · ${c.compartida?'Compartida':'Solo mía'}${c.cuotas?' · '+cuotaTexto(c):''}</span><h2 style="margin:0;font-size:1.3rem">${iconoDe(c)} ${esc(c.nombre)}</h2><span class="small">${c.corte?'Corte: '+fDiaA(c.corte)+' · ':''}Pagar hasta: ${fDiaA(c.limite)}</span><b style="font-size:1.3rem">${fmt(c.valor)}</b>${c.nota?`<div class="notabox"><div class="notahd"><span>📝 Nota</span><button class="btn o sm notacp" data-act="copiarNota" data-id="${c.id}">📋 Copiar</button></div><p class="nota">${esc(c.nota)}</p></div>`:''}</div>
   <p class="sec">Pagos</p><div class="card hist">${ps.map(p=>`<div><span class="small" style="flex:none;width:72px">${fDiaA(p.fecha)}</span><span style="flex:1">${descPago(p,c)}</span></div>`).join('')||'<p class="hint">Sin pagos.</p>'}</div>
   <div class="line"><p class="sec" style="margin:0">Comprobantes</p>${rs.length?`<button class="btn o sm" style="min-height:34px" data-act="bajarArch" data-id="${c.id}">⬇ Descargar (${rs.length})</button>`:''}</div>
   <div class="recs">${rs.map(r=>`<button class="rec" data-go="#recibo/${r.id}"><span class="tyw"><span class="ty" data-thumb="${r.id}">${/pdf/.test(r.mime)?'PDF':'FOTO'}</span><i class="fmt">${fmtArch(r)}</i></span><span style="flex:1"><b>Comprobante de ${esc(nombreDe(r.pid))}</b><br><span class="small">${fmtArch(r)} · ${fDiaA(r.fecha)}</span></span></button>`).join('')||'<p class="hint">Sin comprobantes.</p>'}</div>
   <button class="btn o" data-act="restaurarArch" data-id="${c.id}">Restaurar la cuenta</button><p class="hint">Vuelve a Inicio con sus pagos y comprobantes.</p>
   <button class="btn d sm" data-act="quitarArch" data-id="${c.id}" style="align-self:center">Quitar de mi Archivo</button></main>`};
POST.archivada=()=>miniaturas();
ACT.archivoTog=()=>{CFG.archivo=!archivoOn();saveCfg();render();toast(archivoOn()?'Archivo activado':'Archivo apagado: lo que elimines ya no se guarda')};
ACT.restaurarArch=async a=>{const c=porId('cuentas',a.dataset.id);if(!c)return;if(!(await confirmar('¿Restaurar '+c.nombre+'?','Vuelve a Inicio con sus pagos y comprobantes.','Restaurar')))return;
  [['cuentas',[c]],['pagos',(DB.pagos||[]).filter(p=>p.cuentaId===c.id&&p.archivada===c.archivada)],['recibos',(DB.recibos||[]).filter(r=>r.cuentaId===c.id&&r.archivada===c.archivada)]].forEach(([col,rs])=>rs.forEach(r=>{r.borrado=false;delete r.archivada;delete r.archPor;delete r.archQuitada;guardar(col,r,{silencio:true})}));
  programarSync();toast(c.nombre+' restaurada');irSin('#detalle/'+c.id)};
ACT.quitarArch=async a=>{const c=porId('cuentas',a.dataset.id);if(!c)return;const me=yo().id;
  const siguen=c.compartida?entreDe(c).filter(id=>id!==me&&!(c.archQuitada||{})[id]):[];
  if(!(await confirmar('¿Quitar de tu Archivo?','<b>'+esc(c.nombre)+'</b> deja de verse en tu Archivo.'+(siguen.length?' '+esc(listaNombres(siguen.map(nombreDe)))+(siguen.length===1?' la sigue':' la siguen')+' viendo en el suyo, con una nota de que la quitaste.':'')+' Los comprobantes siguen en la carpeta de Drive del Cerebro.','Quitar',{peligro:true})))return;
  c.archQuitada=Object.assign({},c.archQuitada,{[me]:Date.now()});guardar('cuentas',c);irSin('#archivo');
  toast('Quitada de tu Archivo',6000,{texto:'Deshacer',fn:()=>{const q=Object.assign({},c.archQuitada);delete q[me];if(Object.keys(q).length)c.archQuitada=q;else delete c.archQuitada;guardar('cuentas',c);render()}})};
ACT.bajarArch=a=>ACT.bajarRecibos({dataset:{c:a.dataset.id,arch:'1'}});

/* =================== MENÚ Y ACERCA DE =================== */
VISTAS.menu=()=>{const it=(h,ic,t,s)=>`<a href="${h}"><span class="mi">${ic}</span><span style="flex:1"><b>${t}</b><br><span class="small">${s}</span></span><span style="color:var(--sub)">›</span></a>`;
  return`${bar('Menú')}<main><div class="card" style="flex-direction:row;align-items:center">${avatar(yo().id)}<span><b>${esc(yo().nombre)}</b><br><span class="small">${personas().length>1?'Comparte con '+esc(otrosNombres()):'Aún sin invitar'}</span></span></div>
  <div class="menu">
   ${it('#ajustes/nube',I.cloud,'Nube','Guardado y sincronización')}
   ${it('#ajustes/personas',I.ppl,'Personas','Quién usa la app, invitar y tu cuenta')}
   ${it('#ajustes/apariencia',I.sun,'Apariencia','Tema claro u oscuro, tamaño de letra')}
   ${it('#ajustes/avisos',I.bell,'Notificaciones','Avisos de pagos y recordatorios')}
   ${it('#ajustes/seguridad',I.lock,'Seguridad','Correo, PIN y huella')}
   ${it('#ajustes/excel',I.xls,'Excel','Importar cuentas y pagos, exportar')}
   ${it('#ajustes/respaldo',I.save,'Respaldo','Copia de seguridad y recibos')}
   ${it('#ajustes/quincenas',I.cal,'Quincenas','Días de la 1.ª y la 2.ª quincena')}
   ${it('#archivo','<span style="font-size:1.1rem">🗄️</span>','Archivo','Cuentas pagadas que eliminaste, por si hay un reclamo')}
   <a href="#" data-act="guiaVer"><span class="mi">🧭</span><span style="flex:1"><b>Guía de uso</b><br><span class="small">Un recorrido rápido por la app</span></span><span style="color:var(--sub)">›</span></a>
  </div>
  <div class="card"><div class="line"><span style="display:flex;gap:10px;align-items:center"><span class="mi" style="width:38px;height:38px;border-radius:10px;background:var(--soft);display:flex;align-items:center;justify-content:center;color:var(--brand)">${I.ia}</span><b>Inteligencia artificial</b></span>${sw(CFG.ia,'iaTog','Inteligencia artificial')}</div>
   <p class="hint">Lee la foto del recibo y archivos de Excel para llenar las cuentas por ti. Siempre revisas antes de guardar.</p><p class="hint">Si en algún momento no está disponible, la app te dice por qué y llenas la cuenta a mano.</p>${CFG.ia?'<button class="btn o sm" data-act="probarIA">Probar la IA</button>':''}</div>
  <div class="card"><div style="display:flex;gap:10px;align-items:center"><span class="mi" style="width:38px;height:38px;border-radius:10px;background:var(--soft);display:flex;align-items:center;justify-content:center;color:var(--brand)">${I.info}</span><b>Acerca de</b></div>
   <div style="display:flex;gap:12px;align-items:center"><div class="logo" style="width:48px;height:48px;font-size:1.4rem;border-radius:14px" aria-hidden="true">$</div><span><b>Cuentas Claras</b> · Cuentas compartidas<br><span class="small" data-act="tocarVersion" style="cursor:default">Versión ${VERSION}${ARREGLO?' · revisión '+(ARREGLO_TXT||ARREGLO):''} · ${FECHA_VERSION}</span></span></div>
   <span class="small">Desarrollado por <b>Jeisson Andrés V. S.</b></span>
   <button class="btn o sm" data-act="buscarAct" style="align-self:flex-start">🔄 Buscar actualización</button>
   ${NOVEDADES.slice(0,2).map(([v,ls],i)=>`<details class="feat" ${i?'':'open'}><summary>Lo que trae la versión ${v}${i?' (anterior)':''}</summary><ul>${ls.map(l=>`<li>${l}</li>`).join('')}</ul></details>`).join('')}
</div>
  </main>`};
ACT.iaTog=()=>{CFG.ia=!CFG.ia;saveCfg();render()};
/* Buscar actualización (Menú › Acerca de): revisa ya, sin esperar */
ACT.buscarAct=async b=>{if(b.disabled)return;const txt=b.textContent;b.disabled=true;b.textContent='Buscando…';
  const yo='versión '+VERSION+(ARREGLO?' revisión '+(ARREGLO_TXT||ARREGLO):'');let r;
  try{if(typeof NATIVO!=='undefined'&&NATIVO&&window.buscarActualizacionYa)r=await window.buscarActualizacionYa();
    else if(!navigator.onLine)r={estado:'sinred'};else{webVisto=0;webNueva=false;await revisarVersionWeb();r=webNueva?{estado:'web'}:{estado:'aldia'}}}catch(e){r={estado:'error'}}
  b.disabled=false;b.textContent=txt;
  const m={aldia:'Estás al día ('+yo+')',sinred:'Sin internet: no se puede buscar ahora',error:'No se pudo revisar ahora. Inténtalo en un rato',
    nueva:'Versión '+(r.version||'nueva')+' lista: toca Actualizar ya, arriba',web:'Hay versión nueva: toca Actualizar ya, arriba',
    publicando:'La versión '+(r.version||'nueva')+' ya está publicada y GitHub la está terminando de servir. Sigo buscando y te aviso aquí mismo'}[r.estado];
  if(m)toast(m,r.estado==='publicando'?9000:4500)};
/* "Acerca de" muestra las novedades de las 2 últimas versiones (la más nueva primero) */
const NOVEDADES=[
 ['2.10.0',['✏ En <b>Corregir pago</b> ahora puedes cambiar el <b>monto pagado</b> si quedó mal (por ejemplo, si la IA lo leyó mal).','📎 En <b>Guardar recibo</b> ya no sale el botón para buscar un comprobante: si no llega ninguno, solo lo dice.','📎 <b>Guardar recibo</b> (Compartir): si la cuenta ya tiene un pago reciente, te deja <b>agregar el comprobante a ese pago</b> en vez de crear uno nuevo. Ya no sale el recuadro "Agregar otro".','🔍 La <b>lupa</b> ahora es el botón <b>Buscar</b> de la barra de abajo, entre Calendario y Resumen.','🔍 <b>Lupa</b> en Inicio: busca una cuenta por nombre o categoría en todos los meses.','➕ El botón amarillo <b>+</b> de Inicio queda <b>semitransparente</b> para no tapar la información; al tocarlo vuelve a su color.','📅 Si guardas una cuenta cuya primera cuota cae <b>en otro mes</b>, Inicio abre ese mes y una ventana te avisa: <b>Cuenta guardada en enero 2027</b>.','📅 En las cuentas <b>Solo mía</b> también puedes <b>mover una cuota de mes</b>: enlace verde debajo de las cuotas por mes.','📅 En Corregir pago, el botón para mover dice <b>Mover un mes atrás o adelante (esta y las siguientes)</b>.','✏ El enlace para corregir un pago ahora dice <b>Corregir pago</b>, con "Quién pagó, cómo o el mes" debajo, y se lee bien en modo oscuro.','🏷️ Al <b>mover una cuota de mes</b>, si la cuenta tiene un descuento por meses, sus fechas se corren con ella.','🔴 En el detalle de una cuota, <b>Corregir</b> queda solo arriba, y <b>Anular pago</b> y <b>Eliminar esta cuenta</b> van juntos al final.','🔖 Las versiones ahora dicen <b>revisión</b> en vez de arreglo (ej.: 2.10.0 revisión 68), en Acerca de, en el aviso de versión nueva y en la guía.','🪙 En <b>Resumen</b>, el saldo de un crédito que viene de tu banco sale con <b>centavos</b> (y lo que llevas pagado también).','🗂️ Cada <b>comprobante</b> dice su formato (PDF, JPG, PNG…), en la miniatura, en su línea y en el Historial.','📋 Puedes <b>pegar valores</b> en las casillas de plata y de tasa: "$ 141.299,11", "141299.11" o "23.88%" se leen completos.','🔢 En las <b>tasas de interés</b> la coma se pone sola mientras escribes (199 → 1,99), siempre con dos decimales, y cada cuadro va por su lado: escribir en uno no cambia los otros.','📅 <b>Mover una cuota de mes</b>: en el detalle, desde Corregir (o "¿Te equivocaste de mes?"), corre esa cuota y las siguientes un mes atrás o adelante, con sus pagos. Muestra cómo queda antes de guardar y tiene Deshacer.','↩️ Las ventanas como <b>Corregir este pago</b> se cierran con Cancelar, tocando fuera, con el botón atrás o al cambiar de pantalla.','👯 Si registras un pago en una <b>cuota que ya está pagada</b>, la app te pregunta antes de guardarlo, para que no quede contado dos veces.','🗂️ En <b>Resumen</b>, cada persona y cada crédito tienen su <b>propia tarjeta</b>, y el saldo de un crédito ya no descuenta dos veces un pago hecho antes de anotar el saldo del banco.','⬇️ En Inicio, <b>desliza hacia abajo</b> para traer lo último de la nube.','📈 Créditos: cuadros para tasa <b>% E.M.</b>, <b>% E.A.</b> (se calculan entre sí) y <b>mora % E.A.</b>','🪟 Las listas para elegir abren una <b>ventana con el diseño de la app</b>.','🟥 Arriba en Inicio, los cuadros ahora son <b>Vencidas</b>, <b>Vencen pronto</b> y <b>Pagadas</b> (ya no "Pendientes").','📝 Si sales a mitad de una cuenta o un pago, la app <b>no se actualiza</b> hasta que termines, y si se cierra igual, al volver ofrece <b>Continuar donde quedaste</b>.','🏷️ <b>Descuentos por unos meses</b>: al crear o editar una cuenta, pon cuánto menos ($ o %) y por cuántos meses; luego vuelve sola al valor normal.','🔗 Al crear una cuenta sin link de pago, toma sola el de otra cuenta de la <b>misma empresa</b> (se ve en el formulario y se puede cambiar).','✏️ <b>Corregir un pago</b>: si te equivocaste en ¿Quién pagó? o ¿Cómo pagaste?, se arregla desde el detalle de la cuenta o su historial, con aviso a los demás.','🏷️ En <b>Resumen › Por categoría</b>, cada cuenta dice si está <b>pagada</b>, <b>vence pronto</b> o <b>vencida</b>, en vez de "pagado $ 0".','📝 La <b>nota</b> de una cuenta sale en un recuadro con <b>Copiar</b>.','📊 El <b>Excel</b> del mes trae una hoja <b>Resumen</b> con tarjetas por quincena, estado y categoría, barras de avance y el estado en color, y se ve igual en Excel y en Google Sheets.','🗑️ Deslizar para eliminar <b>pide confirmar</b>, cada cuenta tiene un borde rojo que lo recuerda y el <b>Deshacer</b> dura 15 segundos.','🔍 <b>Vista previa</b> del comprobante sin la franja de abajo, y botones de comprobante más sutiles.','🧭 <b>Guía de uso</b> al día con todo lo nuevo.','👥 <b>Lo que pagó cada uno</b>: todas las cuentas del mes por quincena, con total, pagado y lo que falta.','🔄 <b>Buscar actualización</b> en Menú › Acerca de: revisa ya si hay versión nueva, sin esperar.',
  '📥 <b>Importar pagos desde Excel</b> (Menú › Excel): trae lo que ya pagaste desde tu propio Excel: una columna por mes o quincena, un pago por fila (como un extracto) o una hoja por mes. Eliges los meses, cada fila se empareja con su cuenta (la IA ayuda con las que no se llaman igual), marcas los abonos, eliges si cada pago es compartido o solo de quien pagó, y revisas antes de guardar.',
  '📊 <b>Importar cuentas</b> entiende hojas con títulos arriba, encabezado en varias filas, columna <b>Quincena</b> (1ra/2da), <b>Día de pago</b>, fila <b>Total</b> y varias hojas (eliges cuál).']],
 ['2.9.0',['🗄️ <b>Archivo</b>: en las cuentas compartidas dice <b>quién la eliminó</b>. <b>Quitar de mi Archivo</b> la quita solo del tuyo; los demás la siguen viendo, con una nota de quién la quitó.',
  '👆 En <b>Personas</b> las opciones de cada uno se abren al <b>tocar su nombre</b>, y la invitación con el QR también va plegada.',
  '📲 <b>Invitación</b> con enlace que se puede tocar y la imagen del QR adjunta.',
  '🚪 <b>Cerrar sesión</b>, <b>Salir de este hogar</b> y <b>Eliminar mi cuenta</b> en Menú › Personas, al tocar tu nombre.',
  '⬆️ Al <b>cerrar sesión</b>, la app primero sube lo que tengas pendiente; si no puede, te avisa antes de perderlo.',
  '🧭 <b>Guía de uso</b> nueva, con más detalle plegado en "Ver más" y el signo $ que camina y salta paso a paso.',
  '👋 <b>Salir de este hogar</b>: te vas con tus cuentas "Solo mía" a un hogar nuevo; los demás conservan las compartidas con su historial.',
  '🗑️ <b>Eliminar mi cuenta</b>, con tu contraseña. Si se van a borrar cuentas de tu Archivo, antes te avisa cuántas son y te deja descargarlas.',
  '🔑 Si ya tienes cuenta y estás sola o solo, puedes <b>unirte a otro hogar</b> con su código.',
  '🙈 La dirección de la nube ya no se muestra en Nube.']],
 ['2.8.0',['👨‍👩‍👧 <b>Hogares sin límite</b>: ya pueden unirse todas las personas que quieran con el código de invitación.',
  '🤝 Al crear o editar una cuenta compartida eliges <b>con quién se comparte</b>. Solo ellos la ven, ponen su parte y reciben sus avisos.',
  '➗ Mitad y mitad pasa a <b>Partes iguales</b> entre los que la comparten, y en Porcentaje pones el % de cada uno.',
  '💸 <b>Pago completo a medias</b> con varias personas: cada una queda debiendo su parte a quien pagó.',
  '📜 Las cuentas que ya existían siguen igual: entre las dos personas que había.']],
 ['2.7.0',['🔒 Las cuentas <b>"Solo mía"</b> y sus pagos ya no se ven en el perfil, los avisos ni los recibos de la otra persona.',
  '✨ <b>Sin parpadeo</b>: la sincronización solo cambia lo que cambió.',
  '🔔 Recordatorio <b>1 día antes</b>. Si se vence: al día siguiente, a los 3 y 7 días y luego una vez por semana.',
  '🔄 Las <b>actualizaciones</b> se instalan solas cuando sales de la app: al volver ya está la versión nueva.',
  '📎 <b>Guardar recibo</b> más claro, y <b>Subir comprobante</b> desde la app para cuando otra app no tenga "Compartir".',
  '👆 Los cuadros <b>Pendientes, Por vencer y Pagadas</b> filtran la lista al tocarlos.',
  '🗄️ <b>Archivo de cuentas pagadas</b>: lo que borres queda guardado por si hay un reclamo (se puede apagar).',
  '🧭 <b>Guía de uso</b> paso a paso, en Menú.','🔓 Desbloqueo con transición suave.',
  '🤖 La IA dice <b>por qué</b> no responde y se puede probar desde el Menú.','🧹 Los avisos viejos se limpian solos.']],
 ['2.6.0',['↩️ <b>Anular un pago</b> hecho por error, desde el Historial de la cuenta (con Deshacer).',
  '📎 <b>Varios comprobantes</b> a la vez, desde Compartir o la galería.',
  '📄 <b>Comprobantes PDF</b>: se ven en la app y se abren en pantalla completa con zoom.']]];

/* =================== AJUSTES =================== */
/* cada opción del menú abre solo su sección, en el orden del menú; #ajustes sin sección las muestra todas */
const SECC_AJ=[['nube','Nube'],['personas','Personas'],['apariencia','Apariencia'],['avisos','Notificaciones'],['seguridad','Seguridad'],['excel','Excel'],['respaldo','Respaldo'],['quincenas','Quincenas']];
VISTAS.ajustes=sec=>{const html=ajustesTodo();const i=html.indexOf('<main>')+6,j=html.lastIndexOf('</main>');const cuerpo=html.slice(i,j);
  const bloques={};cuerpo.split(/(?=<p class="sec" id="s-)/).forEach(b=>{const m=/^<p class="sec" id="s-([a-z]+)"/.exec(b);if(m)bloques[m[1]]=b});
  const una=SECC_AJ.find(x=>x[0]===sec);
  if(una)return`${bar(una[1],'#menu')}<main class="solo">${bloques[sec].replace(/^<p class="sec"[^>]*>.*?<\/p>/,'')}</main>`;
  return`${bar('Ajustes','#menu')}<main>${SECC_AJ.map(x=>bloques[x[0]]||'').join('')}</main>`};
/* tu sesión, al tocar tu renglón en Personas: correo, Cerrar sesión, Salir de este hogar y Eliminar mi cuenta */
function tuCuenta(){const otros=personas().filter(p=>p.id!==yo().id);
  return`<div class="tucuenta" style="display:flex;flex-direction:column;gap:6px">${SES.correo?`<span class="small">Entras con ${esc(SES.correo)}</span>`:''}
   <button class="btn o sm" data-act="salir">Cerrar sesión</button><p class="hint expl" style="margin:0">Sales en este celular. Tus datos se quedan y vuelves a entrar con tu correo.</p>
   ${enNube()&&otros.length?`<button class="btn d sm" data-act="salirHogar">Salir de este hogar</button><p class="hint expl" style="margin:0">Dejas de compartir cuentas con ${esc(otrosNombres())}, que ${otros.length>1?'conservan':'conserva'} todo el historial.</p>`:''}
   ${enNube()?'<button class="lnk" data-act="eliminarCuenta" style="color:var(--bt);align-self:flex-start">Eliminar mi cuenta</button>':''}</div>`}
/* Personas: cada renglón se pliega; tocar el nombre abre o cierra sus opciones. Todos empiezan cerrados (Invitar abierto si estás solo) */
function persAbierta(id,porDefecto=false){const v=F.pab&&F.pab[id];return v===undefined?porDefecto:v}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.pab){F.pab=F.pab||{};F.pab[d.dataset.pab]=d.open}},true);
function personaFila(p){const tu=p.id===yo().id;
  const sub=tu?'Tu color: '+({J:'verde',B:'mostaza',C:'morado',D:'coral',E:'azul',F:'rosado'})[colorDe(p.id)]:enNube()?(p.correo||p.unido?'Conectada ✓ · comparte contigo':'Aún no se ha unido'):'Solo en este celular';
  const cab=`${avatar(p.id)}<span style="flex:1"><b>${esc(p.nombre)}${tu?' (tú)':''}</b><br><span class="small">${sub}</span></span>`;
  const bts=(tu?`<button class="btn o sm" data-act="fotoPerfil">${perfilDe(p.id).foto?'Cambiar foto':'Poner foto'}</button>`:'')+(tu||SES.local?`<button class="btn o sm" data-act="renombrar" data-p="${p.id}">Cambiar nombre</button>`:'');
  const ops=(bts?`<div class="pers-bts">${bts}</div>`:'')+(tu?tuCuenta():'');
  if(!ops)return`<div class="line pers-sola">${cab}</div>`;
  return`<details class="pers" data-pab="${p.id}" ${persAbierta(p.id)?'open':''}><summary class="line">${cab}<span class="chev" aria-hidden="true">›</span></summary><div class="pers-op">${ops}</div></details>`}
function ajustesTodo(){const ps=personas(),qc=DB.hogar.cfg||{q1d:1,q1h:15,q2d:16};const cola=Object.keys(COLA).length;
  const perm=('Notification' in window)?Notification.permission:'na';
  return`${bar('Ajustes','#menu')}<main>
  <p class="sec" id="s-personas">Quién usa la app</p><div class="card"><p class="hint expl">Las personas que comparten estas cuentas (pueden ser las que quieran). Tu foto y tu nombre los ven todos en su celular. Toca a alguien para ver sus opciones.</p>
   ${ps.map(personaFila).join('')}
   <details class="pers" data-pab="inv" ${persAbierta('inv',ps.length<2)?'open':''}><summary class="line"><span class="av ico-inv" aria-hidden="true">+</span><span style="flex:1"><b>Invitar a alguien más</b><br><span class="small">Con un QR, el código o un enlace</span></span><span class="chev" aria-hidden="true">›</span></summary><div class="pers-op">
   ${enNube()&&DB.hogar.codigo?`<p class="hint">Quien vas a invitar puede escanear este QR con la cámara (desde la app, en "Me invitaron", o con la cámara del celular), o escribir el código.</p>
   <div class="qr"><div class="img" aria-label="Código QR de invitación">${qrSvg(linkInvitacion())}</div><span class="small">o escribe el código</span><b style="font-size:1.4rem;letter-spacing:4px">${esc(DB.hogar.codigo)}</b></div>
   <button class="btn o sm" data-act="compartirCodigo">Compartir invitación</button>`:`<p class="hint">Para invitar a alguien, la app debe estar conectada a la nube (ver "Nube").</p>`}</div></details></div>
  <p class="sec" id="s-quincenas">Quincenas</p><div class="card"><p class="hint expl">Qué días van en la 1.ª y en la 2.ª quincena. Inicio usa estos días en la vista "Por quincena".</p><div class="row2"><div><label class="l" for="q1d">1.ª quincena del</label><input class="in" id="q1d" type="number" min="1" max="28" value="${qc.q1d}"></div><div><label class="l" for="q1h">al</label><input class="in" id="q1h" type="number" min="1" max="28" value="${qc.q1h}"></div></div>
   <div class="row2"><div><label class="l" for="q2d">2.ª quincena del</label><input class="in" id="q2d" type="number" min="2" max="31" value="${qc.q2d}"></div><div style="align-self:end;padding-bottom:12px" class="small">a fin de mes</div></div>
   <button class="btn o sm" data-act="guardarQ">Guardar quincenas</button><p class="hint">Cada cuenta se marca como quincenal o mensual al crearla.</p></div>
  <p class="sec" id="s-apariencia">Apariencia</p><div class="card"><span class="l" style="margin:0">Tema</span><p class="hint expl">Automático usa el modo claro u oscuro de tu celular; Claro u Oscuro lo dejan fijo.</p><div class="pills">${[['auto','Automático'],['claro','Claro'],['oscuro','Oscuro']].map(([k,l])=>`<button class="pill ${CFG.tema===k?'on':''}" data-act="tema" data-v="${k}">${l}</button>`).join('')}</div>
   <span class="l" style="margin:0">Tamaño de letra</span><p class="hint expl">Cambia el tamaño de todo el texto de la app.</p><div class="pills">${[[14,'Pequeña'],[16,'Normal'],[18,'Grande']].map(([k,l])=>`<button class="pill ${CFG.letra===k?'on':''}" data-act="letra" data-v="${k}">${l}</button>`).join('')}</div></div>
  <p class="sec" id="s-seguridad">Seguridad</p><div class="card">
   <div class="line"><span><b>PIN de 4 dígitos</b><br><span class="small">Lo pide cada vez que abres la app.</span></span>${sw(!!CFG.pin,'segPin','PIN')}</div>
   ${CFG.pin?'<button class="btn o sm" data-act="cambiarPin">Cambiar PIN</button>':''}
   <div class="line"><span><b>Huella</b><br><span class="small" id="hfTxt"></span></span>${sw(!!CFG.huella,'segHuella','Huella')}</div>
   <p class="hint">Tu correo (${esc(SES.correo)}) siempre sirve para entrar. El PIN queda cifrado solo en este celular.</p>
   <button class="btn d" data-act="salir">Cerrar sesión</button><p class="hint expl">Sales de tu cuenta en este celular. Para volver entras con tu correo.</p></div>
  <p class="sec" id="s-avisos">Avisos</p><div class="card">
   ${perm!=='granted'?`<button class="btn p sm" data-act="permiso">Activar notificaciones</button>`:''}
   <div class="line"><span>Cuando alguien más paga o crea una cuenta<br><span class="small">Te avisa quién pagó, qué y cuánto.</span></span>${sw(CFG.notifOtro,'nOtro','Avisos de pagos de los demás')}</div>
   <div class="line"><span>Cuando alguien más edita una cuenta<br><span class="small">Te dice qué cambió: valor, fechas, frecuencia…</span></span>${sw(CFG.notifEdit!==false,'nEdit','Avisos de cuentas editadas')}</div>
   <div class="line"><span>Recordatorios de fechas límite<br><span class="small">Te recuerda las cuentas que están por vencer.</span></span>${sw(CFG.notifRec,'nRecs','Recordatorios')}</div>
   <div class="line"><label for="hora">Hora de los recordatorios</label><select class="in" id="hora" style="width:auto">${[6,7,8,9,10,12,14,18,20].map(h=>`<option value="${h}" ${CFG.hora===h?'selected':''}>${h>12?h-12:h}:00 ${h<12?'a. m.':'p. m.'}</option>`).join('')}</select></div>
   <div class="line"><span>Limpiar avisos viejos<br><span class="small">Los avisos más antiguos se quitan solos de tu lista.</span></span><select class="in" id="avDias" style="width:auto">${[[30,'a los 30 días'],[60,'a los 60 días'],[90,'a los 90 días'],[0,'nunca']].map(([k,l])=>`<option value="${k}" ${(CFG.avisosDias===undefined?60:+CFG.avisosDias)===k?'selected':''}>${l}</option>`).join('')}</select></div>
   <button class="btn o sm" data-act="probarNotif">Probar notificación</button><p class="hint expl">Manda un aviso de prueba para ver cómo te llegan.</p>
   ${window.estadoAvisosApk?`<div class="card" style="box-shadow:none;border:1px solid var(--line)" id="cerrada"><b>Con la app cerrada</b><div id="cerradaEst"><span class="spin"></span></div>
    <button class="btn o sm" data-act="pushPrueba">Probar aviso con la app cerrada</button><p class="hint expl">Te manda un aviso de prueba por internet. Toca y sal de la app: debe llegar en unos segundos.</p></div>`:'<p class="hint">Con la app web, los recordatorios salen al abrirla (desde la hora elegida). En la app de Android llegan aunque esté cerrada.</p>'}</div>
  <p class="sec" id="s-nube">Nube y sin conexión</p><div class="card">
   ${enNube()?`<b>${cola?'⏳ '+cola+' cambio(s) por subir':'✓ Todo guardado en la nube'}</b><span class="small">Última sincronización: ${CFG.ultimoSync?new Date(CFG.ultimoSync).toLocaleString('es-CO',{day:'2-digit',month:'short',hour:'numeric',minute:'2-digit'}):'aún no'}</span>${CFG.errRecibo&&vivos('recibos').some(r=>!r.driveId&&r.pid===SES.pid)?`<span class="small" style="color:var(--danger,#c0392b)">No se pudo subir un comprobante (${new Date(CFG.errRecibo.t).toLocaleString('es-CO',{day:'2-digit',month:'short',hour:'numeric',minute:'2-digit'})}): ${esc(CFG.errRecibo.m)}</span>`:''}<button class="lnk" style="align-self:flex-start;min-height:32px" data-act="verCerebro">Ver estado del Cerebro</button>
   <p class="hint">Sin internet puedes seguir usando la app: los cambios se guardan en el celular y se suben solos cuando vuelve la conexión.</p><button class="btn o sm" data-act="syncYa">Sincronizar ahora</button><p class="hint expl">Sube tus cambios y trae los de la otra persona ya, sin esperar.</p>`
   :`<b>Solo en este celular</b><p class="hint">Tus cuentas se guardan en este celular. Para compartir con la otra persona y tener copia en la nube, conecta la nube.</p>`}
   ${verAvanzada()?`<details class="feat"><summary>Conexión avanzada</summary><p class="hint">Dirección de la nube (la entrega quien instala la app).</p><input class="in" id="nubeUrl" type="url" value="${esc(CFG.nubeUrl||'')}" placeholder="${esc(NUBE_URL0||'https://script.google.com/macros/s/…/exec')}"><button class="btn o sm" data-act="guardarNube" style="margin-top:8px">Guardar y probar</button>${SES.local&&nubeUrl()?'<p class="hint" style="margin-top:8px">Para pasar tus cuentas de este celular a la nube: cierra sesión, crea tu cuenta en la nube e importa la copia de seguridad.</p>':''}</details>`:''}</div>
  <p class="sec" id="s-excel">Excel</p><div class="card">
   <button class="btn o" data-go="#importar">${I.xls} Importar cuentas desde Excel</button>
   <p class="hint expl">Agrega varias cuentas de una vez desde un archivo de Excel (ahí mismo puedes bajar el formato).</p>
   <button class="btn o" data-go="#importarPagos">${I.xls} Importar pagos desde Excel</button>
   <p class="hint expl">Trae lo que ya pagaste, mes por mes (o por quincena), desde tu propio Excel. Revisas antes de guardar.</p>
   <button class="btn o" data-act="expTodo">${I.save} Exportar a Excel</button><p class="hint expl">Descarga en un Excel tus cuentas y todos los pagos, para revisarlos o guardarlos.</p></div>
  <p class="sec" id="s-respaldo">Respaldo</p><div class="card">
   <button class="btn o" data-act="bajarRecibos">${I.save} Descargar todos los recibos</button><p class="hint expl">Baja en un .zip las fotos y PDF de todos los comprobantes, con la fecha y la cuenta en el nombre.</p>
   <button class="btn o" data-act="respaldo">${I.save} Descargar copia de seguridad</button><p class="hint expl">Un archivo con todas tus cuentas, pagos y avisos (y si quieres, los recibos) para guardarlo aparte.</p>
   <button class="btn o" data-act="restaurar">Restaurar una copia de seguridad</button><p class="hint expl">Recupera tus datos desde una copia que descargaste antes.</p>
   ${enNube()?'':`<div class="line"><label for="bkf" class="small">Recordarme hacer copia</label><select class="in" id="bkf" style="width:auto">${[[1,'cada día'],[3,'cada 3 días'],[7,'cada semana']].map(([k,l])=>`<option value="${k}" ${CFG.bkfreq===k?'selected':''}>${l}</option>`).join('')}</select></div>`}
   <p class="hint">${store.get('cc-lastbk')?'Última copia descargada: '+new Date(store.get('cc-lastbk')).toLocaleDateString('es-CO'):'Aún no has descargado una copia.'}</p>
</div>
  </main>`}
POST.ajustes=async()=>{
  const h=$('#hfTxt');if(h)h.textContent=(await huellaPosible())?'Usa la huella o el rostro de tu celular':'Este celular o navegador no lo permite';
  const hs=$('#hora');if(hs)hs.onchange=()=>{CFG.hora=+hs.value;saveCfg();toast('Hora guardada')};
  pintarCerrada();
  const ad=$('#avDias');if(ad)ad.onchange=()=>{CFG.avisosDias=+ad.value;saveCfg();const n=depurarAvisos({forzar:true});toast(+ad.value?(n?n+' aviso(s) viejo(s) quitados':'Listo: los avisos viejos se quitarán solos'):'Los avisos ya no se quitan solos')};
  const bk=$('#bkf');if(bk)bk.onchange=()=>{CFG.bkfreq=+bk.value;saveCfg();store.del('cc-bksnooze');toast('Listo')}};
/* diagnóstico de "avisos con la app cerrada" (solo APK): qué funciona y qué falta, en palabras claras */
async function pintarCerrada(){const el=$('#cerradaEst');if(!el||!window.estadoAvisosApk)return;const e=await window.estadoAvisosApk();
  const fila=(ok,t,s,boton='')=>`<div class="line" style="align-items:flex-start;padding:6px 0"><span style="flex:1"><b>${ok?'✓':'✗'} ${t}</b><br><span class="small">${s}</span></span>${boton}</div>`;
  const reg=e.registro?new Date(e.registro).toLocaleString('es-CO',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'';
  el.innerHTML=fila(e.permiso==='granted','Permiso de notificaciones',e.permiso==='granted'?'Android deja mostrar avisos de Cuentas Claras.':'Sin permiso no llega nada.',e.permiso==='granted'?'':'<button class="btn p sm" data-act="permiso" style="width:auto">Activar</button>')
   +fila(e.push&&e.cerebro===true,'Avisos de los demás',!e.push?'Este APK se compiló sin Firebase: hace falta un APK nuevo.':e.cerebro===true?'Te llega lo que pagan o crean los demás, aunque la app esté cerrada'+(reg?' · registrado el '+reg:'')+'.':CEREBRO.v&&vMenor(CEREBRO.v,'2.7.1')?'El Cerebro tiene la versión '+esc(CEREBRO.v)+': falta pegar el Codigo.gs nuevo y publicarlo como Nueva versión. Mientras, llegan solo al abrir la app.':e.cerebro===false?'El Cerebro'+(CEREBRO.v?' ('+esc(CEREBRO.v)+')':'')+' no encuentra la llave FCM_CUENTA. Revisa el nombre exacto, que pegaste el archivo completo y que publicaste Nueva versión. Mientras, llegan solo al abrir la app.':'Este celular aún no se registra en el Cerebro.',e.push&&e.cerebro!==true?'<button class="btn o sm" data-act="pushRegistrar" style="width:auto">Revisar</button>':'')
   +fila(e.exacta!==false,'Recordatorios a la hora',e.exacta===false?'Android los puede retrasar. Toca Permitir y activa "Alarmas y recordatorios".':'Suenan a la hora elegida, con la app cerrada.',e.exacta===false?'<button class="btn o sm" data-act="alarmasExactas" style="width:auto">Permitir</button>':'')
   +fila(!CFG.notifRec||e.programados>0,'Recordatorios programados',!CFG.notifRec?'Los apagaste arriba.':e.programados?e.programados+' en el celular'+(e.prox?' · el próximo: '+esc(e.prox.t)+', '+new Date(e.prox.at).toLocaleString('es-CO',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):''):'Ninguno todavía: no hay cuentas pendientes con recordatorio.')
   +'<p class="hint" style="margin:6px 0 0">Si tu celular es Xiaomi, Samsung, Huawei u Oppo, en Ajustes del celular › Aplicaciones › Cuentas Claras › Batería elige <b>Sin restricciones</b>; si no, Android puede callar los avisos.</p>';
  if(e.push&&e.cerebro!==true&&!CEREBRO.revisando&&Date.now()-CEREBRO.t>60e3)revisarCerebro()}
/* pregunta al Cerebro su versión y vuelve a registrar el celular, para que el ✓/✗ sea de ahora y no de hace horas */
const CEREBRO={v:'',t:0,revisando:false};
/* Menú › Nube › Ver estado del Cerebro: qué versión tiene y qué dijo su última revisión automática (sirve para saber si se está actualizando) */
ACT.verCerebro=async a=>{if(!enNube())return toast('Este celular no está conectado a la nube.');a.disabled=true;
  try{const j=await api('estado',{},{timeout:20000});const au=String(j.auto||'');const m=/^(\S+)\s*·\s*([\s\S]*)$/.exec(au);
    hoja(`<h3>Estado del Cerebro</h3><div class="line"><span>Versión</span><b>${esc(j.version||'?')}</b></div>
      <p class="hint" style="font-size:.9rem"><b>Última revisión automática:</b> ${au?esc((m?new Date(m[1]).toLocaleString('es-CO',{day:'2-digit',month:'short',hour:'numeric',minute:'2-digit'})+' · ':'')+(m?m[2]:au)):'la auto-actualización no está activada en este Cerebro.'}</p>
      <button class="btn o" data-act="cerrarHoja">Cerrar</button>`)}
  catch(e){toast('No se pudo preguntar al Cerebro: '+errorTexto(e),6000)}finally{a.disabled=false}};
const vMenor=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let k=0;k<3;k++){if((x[k]||0)!==(y[k]||0))return (x[k]||0)<(y[k]||0)}return false};
async function revisarCerebro(){if(CEREBRO.revisando)return;CEREBRO.revisando=true;CEREBRO.t=Date.now();
  try{const j=await api('estado',{},{timeout:20000});CEREBRO.v=j.version||''}catch(e){}
  if(window.registrarPushYa)window.registrarPushYa();
  setTimeout(()=>{CEREBRO.revisando=false;pintarCerrada()},5000)}
ACT.pushRegistrar=async a=>{a.disabled=true;a.innerHTML='<span class="spin"></span>';CEREBRO.t=0;revisarCerebro()};
ACT.alarmasExactas=async()=>{if(window.permitirAlarmasExactas)await window.permitirAlarmasExactas();pintarCerrada()};
ACT.pushPrueba=async a=>{if(!enNube())return toast('Necesita la nube.');a.disabled=true;a.innerHTML='<span class="spin"></span> Enviando…';
  try{const j=await api('pushPrueba',{},{timeout:60000});
    if(!j.fcm)hoja(`<h3>Falta conectar Firebase</h3><p class="hint" style="font-size:.9rem">El Cerebro no tiene la llave <b>FCM_CUENTA</b>, así que no puede mandar avisos con la app cerrada. Los avisos llegan al abrir la app.</p><button class="btn p" data-act="cerrarHoja">Entendido</button>`);
    else if(!j.celulares)hoja(`<h3>Este celular no está registrado</h3><p class="hint" style="font-size:.9rem">Firebase está listo, pero el Cerebro no tiene este celular. Activa las notificaciones, cierra y abre la app, y prueba otra vez.</p><button class="btn p" data-act="cerrarHoja">Entendido</button>`);
    else toast(j.enviados?'Aviso enviado: sal de la app, debe llegar en segundos':'Firebase no aceptó el aviso (código '+(j.codigos||[]).join(', ')+')',8000)}
  catch(e){if(e.message==='accion')return toast('El Cerebro es de una versión anterior: pega el código 2.7.1 y publica una versión nueva.',8000);
    const d=String(e.detalle||'');if(!d)return toast(errorTexto(e),8000);const m=motivoFCM(d);
    hoja(`<h3>Firebase no respondió bien</h3><p class="hint" style="font-size:.9rem">${m}</p><p class="small" style="word-break:break-word;opacity:.75">Lo que dijo el Cerebro: ${esc(d.slice(0,300))}</p><button class="btn p" data-act="cerrarHoja">Entendido</button>`)}
  finally{if(document.body.contains(a)){a.disabled=false;a.textContent='Probar aviso con la app cerrada'}}};
/* traduce el error del Cerebro al probar Firebase a qué revisar */
function motivoFCM(d){
  if(/JSON|Unexpected|SyntaxError|is not valid|position \d/i.test(d))return 'La llave <b>FCM_CUENTA</b> no quedó completa. En el Cerebro, el valor debe ser todo el archivo .json: empieza con <b>{</b> y termina con <b>}</b>. Pégalo otra vez, toca Guardar propiedades del script y publica Nueva versión.';
  if(/invalid_grant|Invalid JWT|account not found|disabled|deleted/i.test(d))return 'Google rechazó la llave de Firebase (puede ser vieja o borrada). Genera una clave privada nueva en Firebase › Configuración del proyecto › Cuentas de servicio, pégala en <b>FCM_CUENTA</b> y publica Nueva versión.';
  if(/private|key|RSA|computeRsa|Invalid argument/i.test(d))return 'La parte "private_key" de la llave está dañada. Pega otra vez el archivo .json completo, sin cambiarle nada, en <b>FCM_CUENTA</b> y publica Nueva versión.';
  if(/permis|authoriz|autoriz|external_request|UrlFetch/i.test(d))return 'El Cerebro aún no tiene permiso para conectarse a internet. En el editor del Cerebro elige la función <b>probarPush</b>, toca Ejecutar y acepta los permisos; luego publica Nueva versión.';
  return 'Firebase dio un error que no reconozco. Mándame una captura de esta pantalla.'}
ACT.renombrar=a=>{const p=personas().find(x=>x.id===a.dataset.p);const s=hoja(`<h3>Nombre</h3><input class="in" id="rnN" value="${esc(p.nombre)}" maxlength="30"><button class="btn p" id="rnOk">Guardar</button><button class="btn o" data-act="cerrarHoja">Cancelar</button>`);
  s.querySelector('#rnOk').onclick=()=>{const n=s.querySelector('#rnN').value.trim();if(!n)return;p.nombre=n;if(p.id===yo().id){SES.nombre=n;store.set('cc-ses',SES)}guardar('hogar',DB.hogar);cerrarHoja();render()}};
/* el enlace va solo en su línea y con https://, así WhatsApp y los demás lo dejan tocar; la imagen del QR va adjunta */
ACT.compartirCodigo=async a=>{const link=linkInvitacion(),cod=DB.hogar.codigo;
  const t=`Únete a Cuentas Claras para llevar las cuentas de la casa conmigo.\n\nToca este enlace:\n${link}\n\nO en la app toca "Me invitaron: tengo un código" y escribe ${cod}, o escanea el QR de la imagen.`;
  if(a){a.disabled=true}
  try{const b=await qrPng(link,cod);const f=b?new File([b],'invitacion-cuentas-claras.png',{type:'image/png'}):null;
    if(f&&navigator.share&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:t,title:'Invitación a Cuentas Claras'});return}catch(e){if(e&&e.name==='AbortError')return}}
    if(navigator.share){try{await navigator.share({text:t})}catch(e){}}else{try{await navigator.clipboard.writeText(t);toast('Invitación copiada')}catch(e){toast(cod)}}}
  finally{if(a&&document.body.contains(a))a.disabled=false}};
ACT.guardarQ=()=>{const q1d=+$('#q1d').value,q1h=+$('#q1h').value,q2d=+$('#q2d').value;if(!(q1d>=1&&q1h>q1d&&q2d>q1h&&q2d<=31))return toast('Revisa los días: la 2.ª quincena debe empezar después de la 1.ª.');DB.hogar.cfg={q1d,q1h,q2d};guardar('hogar',DB.hogar);toast('Quincenas guardadas')};
ACT.tema=a=>{CFG.tema=a.dataset.v;saveCfg();render()};
ACT.letra=a=>{CFG.letra=+a.dataset.v;saveCfg();render()};
ACT.segPin=async()=>{if(CFG.pin){if(!(await confirmar('¿Quitar el PIN?','La app ya no lo pedirá al abrir.','Quitar PIN')))return;CFG.pin=null}else{const p=await pedirPinNuevo();if(!p)return;CFG.sal=uid();CFG.pin=await hashClave(p,CFG.sal)}saveCfg();render()};
ACT.cambiarPin=async()=>{const p=await pedirPinNuevo();if(!p)return;CFG.sal=uid();CFG.pin=await hashClave(p,CFG.sal);saveCfg();toast('PIN cambiado')};
ACT.segHuella=async()=>{if(CFG.huella){CFG.huella=null;saveCfg();render();return}if(!(await huellaPosible()))return toast('Este celular o navegador no permite la huella.');try{CFG.huella=await crearHuella();saveCfg();toast('Huella activada')}catch(e){toast('No se pudo registrar la huella.')}render()};
ACT.nOtro=()=>{CFG.notifOtro=!CFG.notifOtro;saveCfg();render()};
ACT.nEdit=()=>{CFG.notifEdit=CFG.notifEdit===false;saveCfg();render()};
ACT.nRecs=()=>{CFG.notifRec=!CFG.notifRec;saveCfg();render()};
ACT.probarNotif=async()=>{if(!('Notification' in window))return toast('Este navegador no permite notificaciones.');if(Notification.permission!=='granted'){await Notification.requestPermission()}
  if(Notification.permission==='granted'){notificar('Cuentas Claras','Así te llegarán los avisos.',{go:'#avisos'});toast('Notificación enviada')}else toast('Las notificaciones están bloqueadas en este navegador.')};
ACT.syncYa=async a=>{a.disabled=true;a.innerHTML='<span class="spin"></span>';const ok=await sincronizar({forzar:true});toast(ok?'Sincronizado':'No se pudo sincronizar. Revisa tu internet.');render()};
/* "Conexión avanzada" (la dirección del Cerebro) solo se ve si la app no trae nube, o si se toca 7 veces
   la versión en Menú › Acerca de (como el modo desarrollador de Android). Se vuelve a esconder al cerrar la app. */
let AVANZADA=false,toquesV=[];
const verAvanzada=()=>!nubeUrl()||AVANZADA;
ACT.tocarVersion=()=>{const t=Date.now();toquesV=toquesV.filter(x=>t-x<3000).concat(t);if(AVANZADA)return;
  if(toquesV.length>=7){AVANZADA=true;toquesV=[];toast('Conexión avanzada visible en Menú › Nube (hasta que cierres la app)',5000)}else if(toquesV.length>=4)toast('Faltan '+(7-toquesV.length)+' toques',1200)};
ACT.guardarNube=async()=>{const u=$('#nubeUrl').value.trim();if(u&&!/^https:\/\/script\.google(usercontent)?\.com\//.test(u))return toast('La dirección debe ser de script.google.com');CFG.nubeUrl=u;saveCfg();
  if(!u)return toast('Dirección borrada');try{await api('estado');toast('Conexión con la nube ✓')}catch(e){toast(errorTexto(e))}render()};
/* Cerrar sesión: si hay cambios o comprobantes sin subir, primero los sube ("Subiendo cambios…") y cierra solo si lo logra.
   Sin internet o si falla: avisa que se perderían y deja reintentar o cerrar igual, a propósito. */
const porSubir=()=>enNube()?Object.keys(COLA).length+vivos('recibos').filter(r=>!r.driveId&&r.pid===SES.pid&&!r.sinArchivo&&r.errSubida!=='grande').length:0;
async function subirTodo(){for(let i=0;i<150&&syncando;i++)await new Promise(r=>setTimeout(r,200));await sincronizar({forzar:true});return porSubir()===0}
ACT.salir=async()=>{
  if(!(await confirmar('¿Cerrar sesión?',SES.local?'Tus datos quedan guardados en este celular. Para volver, entra con tu correo y contraseña.':'Tus datos quedan en la nube. Para volver, entra con tu correo y contraseña.','Cerrar sesión')))return;
  if(!porSubir())return cerrarSesion();
  for(;;){hoja(`<h3>Subiendo cambios…</h3><p class="hint" style="font-size:.9rem"><span class="spin"></span> Antes de cerrar sesión subo a la nube lo que hiciste en este celular.</p>`);
    const ok=await subirTodo().catch(()=>false);if(ok){cerrarHoja();return cerrarSesion()}
    const n=porSubir();
    const r=await new Promise(res=>{const s=hoja(`<h3>${n===1?'No se pudo subir 1 cambio':'No se pudieron subir '+n+' cambios'}</h3><p class="hint" style="font-size:.9rem">${navigator.onLine?'La nube no respondió.':'Este celular está sin internet.'} Si cierras sesión ahora, ${n===1?'ese cambio se pierde':'esos cambios se pierden'} y no se pueden recuperar.</p>
      <button class="btn p" id="slReint">Reintentar</button><button class="btn d" id="slIgual">Cerrar sesión igual y perderlos</button><button class="btn o" id="slNo">Cancelar</button>`);
      s.querySelector('#slReint').onclick=()=>res('otra');s.querySelector('#slIgual').onclick=()=>res('igual');s.querySelector('#slNo').onclick=()=>res('no')});
    if(r==='otra')continue;cerrarHoja();if(r==='igual')cerrarSesion();return}};
/* deudas sin saldar de una persona (en las cuentas que comparte): lo que debe y lo que le deben */
function deudasPendientes(pid){const debe=[],leDeben=[];
  vivos('cuentas').filter(c=>c.compartida&&esDeCuenta(c,pid)).forEach(c=>calc(c).deudas.filter(d=>d.pendiente>0).forEach(d=>{if(d.de===pid)debe.push(Object.assign({c},d));else if(d.para===pid)leDeben.push(Object.assign({c},d))}));
  return{debe,leDeben}}
/* Salir del hogar (Cerebro 2.9.0): quien sale queda en un hogar nuevo, solo, y se lleva sus cuentas "Solo mía".
   Los demás conservan las compartidas con todo el historial; quien salió sigue apareciendo con su nombre en lo viejo. */
ACT.salirHogar=async a=>{if(!enNube())return;const me=yo().id;const {debe,leDeben}=deudasPendientes(me);
  const li=(l,f)=>l.map(d=>`<li>${f(d)}</li>`).join('');
  const deudasTxt=debe.length||leDeben.length?`<br><b>Ojo, hay deudas sin saldar:</b><ul style="margin:4px 0 0 18px">${li(debe,d=>`Le debes ${fmt(d.pendiente)} a ${esc(nombreDe(d.para))} (${esc(d.c.nombre)})`)}${li(leDeben,d=>`${esc(nombreDe(d.de))} te debe ${fmt(d.pendiente)} (${esc(d.c.nombre)})`)}</ul>Después de salir ya no se pueden registrar desde tu celular: mejor arréglenlas antes.`:'';
  const txt=`Dejas de compartir cuentas con <b>${esc(otrosNombres())}</b>.<ul style="margin:6px 0 8px 18px"><li>Las cuentas compartidas se quedan en este hogar con todos sus pagos y recibos; desde ahora se reparten sin ti.</li><li>Tus cuentas <b>"Solo mía"</b> se van contigo, con sus pagos y recibos.</li><li>Quedas en un hogar nuevo, solo tú. Puedes invitar a alguien o unirte a otro con un código.</li><li>Para volver aquí te tienen que invitar de nuevo.</li></ul>${deudasTxt}`;
  if(!(await confirmar('¿Salir de este hogar?',txt,'Salir del hogar',{peligro:true})))return;
  if(a){a.disabled=true;a.innerHTML='<span class="spin"></span>'}
  try{await sincronizar({forzar:true});
    if(Object.keys(COLA).length||vivos('recibos').some(r=>!r.driveId&&r.pid===SES.pid&&!r.sinArchivo&&r.errSubida!=='grande'))return toast('Primero hay que subir tus cambios y comprobantes a la nube. Revisa tu internet e intenta otra vez.',7000);
    const j=await api('salirHogar',{},{timeout:120000});
    SES.token=j.token;if(j.nombre)SES.nombre=j.nombre;store.set('cc-ses',SES);
    DB=nuevoDB(j.hogar.personas);DB.hogar=j.hogar;COLA={};store.set('cc-cola',COLA);CFG.ultimoSync=0;CFG.ultimoSyncPrevio=0;saveCfg();saveDB();
    await idb.clear().catch(()=>{});await sincronizar({forzar:true});
    ir('#inicio');toast(j.llevadas?'Saliste del hogar. Te llevaste '+j.llevadas+' cuenta(s) "Solo mía".':'Saliste del hogar. Ahora estás en uno nuevo, solo tú.',7000)}
  catch(e){toast(errorTexto(e),7000)}
  finally{if(a&&document.body.contains(a)){a.disabled=false;a.textContent='Salir de este hogar'}}};
/* Eliminar la cuenta (Cerebro 2.9.0): pide la contraseña. Si hay más personas, sale del hogar y se borran sus "Solo mía";
   si estaba sola, se borra todo el hogar. No se puede deshacer. */
/* lo del Archivo que se pierde al eliminar la cuenta: sus "Solo mía" archivadas (y las compartidas donde ya no queda nadie
   más); si es la última persona del hogar, todo el Archivo. Al salir del hogar no se pierde nada: se muda con la persona. */
function archivoQueSePierde(){const me=yo().id,solo=personas().length<2;
  return archivadas().filter(c=>solo||(!c.compartida?c.duenio===me:entreDe(c).every(id=>id===me)))}
/* descarga esas cuentas en un Excel (cuentas y pagos) y sus comprobantes, como en Archivo › Descargar */
async function descargarArchivo(cs){const TIPO={aporte:'Aporte parcial',medias:'Pago completo a medias',completo:'Pago completo',individual:'Pago (solo de una persona)',devolucion:'Devolución'};
  const hojaC=[COLS_XLS.concat(['Archivada el','Eliminada por'])].concat(cs.map(c=>filaCuenta(c).concat([{date:isoOf(new Date(c.archivada))},c.archPor?nombreDe(c.archPor):''])));
  const pagos=cs.flatMap(c=>(DB.pagos||[]).filter(p=>p.cuentaId===c.id&&(!p.borrado||p.archivada)).map(p=>[p,c])).sort((a,b)=>String(a[0].fecha).localeCompare(b[0].fecha));
  const hojaP=[['Fecha de pago','Cuenta','Quién pagó','Tipo','Valor','Pagar hasta','Comprobantes']].concat(pagos.map(([p,c])=>[{date:p.fecha},c.nombre,nombreDe(p.pid),TIPO[p.tipo]||p.tipo,{money:true,v:p.valor},c.limite?{date:c.limite}:'',recibosArch(c).filter(r=>r.pagoId===p.id).length]));
  descargar(Excel.writeXlsx([{name:'Archivo',rows:hojaC,widths:[22,12,14,14,14,10,12,30,12,10,10,24,14,16]},{name:'Pagos',rows:hojaP,widths:[14,22,14,24,14,14,12]}]),`Archivo Cuentas Claras ${hoyISO()}.xlsx`);
  const rs=cs.flatMap(c=>recibosArch(c));if(!rs.length)return{n:0,de:0};const files=[];const usados={};
  for(const r of rs){const b=await archivoDe(r).catch(()=>null);if(!b)continue;const c=porId('cuentas',r.cuentaId)||{nombre:'cuenta'};let n=`${r.fecha} ${c.nombre} - ${nombreDe(r.pid)}`.replace(/[\\/:*?"<>|]/g,'-');const ext=(String(r.nombre).match(/\.[a-z0-9]{2,4}$/i)||[''])[0]||(/pdf/.test(r.mime)?'.pdf':'.jpg');let k=n,i=2;while(usados[k+ext])k=n+' ('+(i++)+')';usados[k+ext]=1;files.push({name:k+ext,data:new Uint8Array(await b.arrayBuffer())})}
  if(files.length){if(window.guardarVarios)await guardarVarios(files);else descargar(Excel.zip(files),`Comprobantes del Archivo ${hoyISO()}.zip`)}
  return{n:files.length,de:rs.length}}
/* antes de eliminar: si algo del Archivo se va a borrar, se avisa con cuántas son y se ofrece bajarlas */
ACT.eliminarCuenta=async()=>{if(!enNube())return;const cs=archivoQueSePierde();if(!cs.length)return pedirClaveEliminar();
  const np=cs.reduce((t,c)=>t+pagosArch(c).length,0),nr=cs.reduce((t,c)=>t+recibosArch(c).length,0);
  const s=hoja(`<h3>Tienes ${cs.length===1?'1 cuenta':cs.length+' cuentas'} en el Archivo</h3><p class="hint" style="font-size:.9rem">Al eliminar tu cuenta se ${cs.length===1?'borra':'borran'} con ${np===1?'su pago':'sus '+np+' pagos'} y ${nr===1?'su comprobante':nr+' comprobantes'}. El Archivo es tu prueba si hay un reclamo, así que descárgalo primero.</p>
   <p class="hint" style="margin:0">${cs.slice(0,5).map(c=>esc(c.nombre)+' · '+fDia(c.limite||isoOf(new Date(c.archivada)))).join('<br>')}${cs.length>5?'<br>y '+(cs.length-5)+' más':''}</p>
   <button class="btn p" id="arBajar">⬇ Descargar el Archivo</button><p class="hint expl" id="arMsg">Un Excel con las cuentas y sus pagos, y los comprobantes sueltos.</p>
   <button class="btn o" id="arSeguir">Seguir sin descargar</button><button class="btn o" data-act="cerrarHoja">Cancelar</button>`);
  s.querySelector('#arBajar').onclick=async()=>{const b=s.querySelector('#arBajar');b.disabled=true;b.innerHTML='<span class="spin"></span> Descargando…';
    try{const r=await descargarArchivo(cs);const m=s.querySelector('#arMsg');if(m)m.textContent=r.de&&r.n<r.de?`Listo el Excel y ${r.n} de ${r.de} comprobantes: los demás no se pudieron bajar (revisa tu internet y vuelve a intentar).`:'Listo: revisa tus Descargas antes de seguir.';
      b.innerHTML='✓ Descargado';const sg=s.querySelector('#arSeguir');if(sg)sg.textContent='Seguir con la eliminación'}
    catch(e){toast('No se pudo descargar: '+(e.message||e));b.disabled=false;b.textContent='⬇ Descargar el Archivo'}};
  s.querySelector('#arSeguir').onclick=()=>pedirClaveEliminar()};
function pedirClaveEliminar(){const solo=personas().length<2,varios=personas().length>2;
  const s=hoja(`<h3>¿Eliminar tu cuenta?</h3><p class="hint" style="font-size:.9rem">Se borra la cuenta <b>${esc(SES.correo||'')}</b> y no se puede deshacer.</p>
   <ul class="hint" style="font-size:.9rem;margin:0 0 6px 18px">${solo?'<li>Eres la única persona del hogar: se borran todas sus cuentas, pagos, avisos y recibos.</li>':`<li>Sales del hogar. ${esc(otrosNombres())} conserva${varios?'n':''} las cuentas compartidas con todo su historial.</li><li>Se borran tus cuentas "Solo mía", con sus pagos y recibos.</li>`}<li>Si quieres guardar algo antes, usa Menú › Excel o Respaldo.</li></ul>
   <label class="l" for="elClave">Escribe tu contraseña para confirmar</label><input class="in" id="elClave" type="password" autocomplete="current-password">
   <button class="btn d" id="elSi">Eliminar mi cuenta</button><button class="btn o" data-act="cerrarHoja">Cancelar</button>`);
  s.querySelector('#elSi').onclick=async()=>{const clave=s.querySelector('#elClave').value;if(clave.length<8)return toast('Escribe tu contraseña.');
    const b=s.querySelector('#elSi');b.disabled=true;b.innerHTML='<span class="spin"></span>';
    try{if(Object.keys(COLA).length)await sincronizar({forzar:true});await api('eliminarCuenta',{clave},{timeout:120000});
      cerrarHoja();COLA={};store.set('cc-cola',COLA);store.del('cc-perfil');cerrarSesion(true);toast('Tu cuenta se eliminó.',6000)}
    catch(e){toast(errorTexto(e),7000);if(document.body.contains(b)){b.disabled=false;b.textContent='Eliminar mi cuenta'}}}};
function cerrarSesion(forzado){if(!SES)return;const local=SES.local;SES=null;store.del('cc-ses');store.del('cc-ses-ultima');sessionStorage.removeItem('cc-ok');CFG.accesoListo=false;CFG.pin=null;CFG.huella=null;CFG.ultimoSync=0;saveCfg();
  if(!local){DB=null;store.del('cc-db');COLA={};store.set('cc-cola',COLA);idb.clear().catch(()=>{})}else{DB=null}ir('#bienvenida')}

/* =================== EXCEL: exportar, formato e importar =================== */
const COLS_XLS=['Nombre','Categoría','Valor','Fecha de corte','Pagar hasta','Compartida (sí/no)','Parte de cada uno','Página de pago','Mensual o quincenal','Quincena (1 o 2)','Se repite (no, cada mes o cada quincena)','Nota'];
function parteTexto(c){if(!c.compartida)return'';const d=c.division||{tipo:'mitad'};if(d.tipo==='porc')return d.por?entreDe(c).map(id=>d.por[id]||0).join('/'):d.a+'/'+(100-d.a);if(d.tipo==='mitad'&&entreDe(c).length>2)return'partes iguales';if(d.tipo==='fijo')return String(d.a);if(d.tipo==='una')return'solo '+nombreDe(d.quien);return'50/50'}
function filaCuenta(c){return[c.nombre,c.categoria||'',{money:true,v:c.valor},c.corte?{date:c.corte}:'',c.limite?{date:c.limite}:'',c.compartida?'sí':'no',parteTexto(c),c.link||'',c.periodo==='quincenal'?'Quincenal':'Mensual',c.periodo==='quincenal'?(c.quincena||1):'',{mes:'cada mes',quincena:'cada quincena'}[repiteDe(c)]||'no',c.nota||'']}
/* Excel del mes con estilo fijo (rellenos, letras y bordes), para que se vea igual en Excel y en Google Sheets:
   hoja Resumen con tarjetas por quincena, estado y categoría; Cuentas y Pagos con encabezado oscuro, filas alternas y estado en color */
const XL_EST={pagado:{t:'🟢 Pagado',fill:'FFD9EAD3',color:'FF1E6B30'},pendiente:{t:'🔵 Al día',fill:'FFDDE7F5',color:'FF27466E'},acerca:{t:'🟡 Al día, vence pronto',fill:'FFFCE8B2',color:'FF7A5200'},vencida:{t:'🔴 Vencida',fill:'FFF4C7C3',color:'FF9B1C1C'}};
function xlBarra(p,vencida){p=Math.max(0,Math.min(1,p||0));const n=Math.round(p*10);
  return{v:'█'.repeat(n)+'░'.repeat(10-n)+'  '+Math.round(p*100)+' %',st:{b:1,color:p>=.999?'FF2E7D32':p>0?'FFD39E00':vencida?'FFC62828':'FF9AA7BD'}}}
function xlZebra(fila,par){const f=par?'FFF5F7FA':null;return fila.map(c=>{if(c===''||c===null||c===undefined)return f?{v:'',st:{fill:f}}:'';
  if(typeof c!=='object')return f?{v:c,st:{fill:f}}:c;const st=Object.assign({},f?{fill:f}:{},c.st||{});return Object.assign({},c,{st})})}
function exportarExcel(mes){const ps=personas();
  const cs=visibles().filter(c=>!mes||ym(c.limite)===mes).sort((a,b)=>String(a.limite).localeCompare(b.limite));
  const xs=new Map(cs.map(c=>[c.id,calc(c)]));const pag=c=>pagadoCuota(c);
  /* ---- Cuentas ---- */
  const hojaC=[COLS_XLS.concat(['Estado','Pagado','Avance',...ps.map(p=>'Aportó '+p.nombre)])].concat(cs.map((c,i)=>{const x=xs.get(c.id),e=XL_EST[x.k];
    return xlZebra(filaCuenta(c).concat([{v:e.t,st:{b:1,fill:e.fill,color:e.color}},{money:true,v:pag(c)},xlBarra((+c.valor||0)?pag(c)/c.valor:1,x.k==='vencida'),...ps.map(p=>({money:true,v:x.ap[p.id]||0}))]),i%2)}));
  const nC=cs.length+1,L=Excel.colName,iE=COLS_XLS.length,iA=iE+3;
  if(cs.length){const tP=r2(cs.reduce((t,c)=>t+pag(c),0)),tV=r2(cs.reduce((t,c)=>t+(+c.valor||0),0));
    hojaC.push([{total:true,v:'Total'},{total:true,v:''},{f:`SUBTOTAL(9,C2:C${nC})`,money:true,total:true},...Array(iE-3).fill({total:true,v:''}),{total:true,v:cs.length+' cuotas'},{f:`SUBTOTAL(9,${L(iE+1)}2:${L(iE+1)}${nC})`,money:true,total:true},Object.assign(xlBarra(tV?tP/tV:1),{total:true}),...ps.map((p,i)=>({f:`SUBTOTAL(9,${L(iA+i)}2:${L(iA+i)}${nC})`,money:true,total:true}))])}
  /* ---- Pagos ---- */
  const pagos=vivos('pagos').filter(p=>cs.some(c=>c.id===p.cuentaId)).sort((a,b)=>a.fecha.localeCompare(b.fecha));
  const TIPO={aporte:'Aporte parcial',medias:'Pago completo a medias',completo:'Pago completo',individual:'Pago completo',devolucion:'Devolución'};
  const hojaP=[['Fecha de pago','Cuenta','Quién pagó','Tipo','Valor','Fecha de corte','Pagar hasta','Debe (de este pago)','Recibos']].concat(pagos.map((p,i)=>{const c=porId('cuentas',p.cuentaId);
    const debe=p.deuda&&p.deuda.valor?nombreDe(p.deuda.de)+' le debe '+fmt(p.deuda.valor)+' a '+nombreDe(p.deuda.para):'';
    return xlZebra([{date:p.fecha},{v:c.nombre,st:{b:1}},nombreDe(p.pid),TIPO[p.tipo]||p.tipo,{money:true,v:p.valor},c.corte?{date:c.corte}:'',c.limite?{date:c.limite}:'',debe?{v:debe,st:{color:'FF9B1C1C',b:1}}:'',{v:vivos('recibos').filter(r=>r.pagoId===p.id).length,st:{h:'center'}}],i%2)}));
  const nP=pagos.length+1;if(pagos.length)hojaP.push([{total:true,v:'Total'},{total:true,v:pagos.length+' pagos'},{total:true,v:''},{total:true,v:''},{f:`SUBTOTAL(9,E2:E${nP})`,money:true,total:true},{total:true,v:''},{total:true,v:''},{total:true,v:''},{total:true,v:''}]);
  /* ---- Resumen (tarjetas) ---- */
  const R=[],M=[],H={};const T='FF1B2A4A',V='FF17604A',G='FF5B6780';
  const cab=(t,fill)=>t.map(x=>({v:x,st:{b:1,color:'FFFFFFFF',fill,h:'center',wrap:1}}));
  const fila=(nom,arr,i,st)=>{const t=r2(arr.reduce((a,c)=>a+(+c.valor||0),0)),p=r2(arr.reduce((a,c)=>a+pag(c),0));
    return xlZebra([Object.assign({v:nom},st?{st}:{}),{v:arr.length,st:{h:'center'}},{money:true,v:t},{money:true,v:p},{money:true,v:r2(t-p),st:{b:1,color:t-p>0.5?'FF9B1C1C':'FF1E6B30'}},xlBarra(t?p/t:1,arr.some(c=>xs.get(c.id).k==='vencida'))],i%2)};
  const tot=(arr)=>{const t=r2(arr.reduce((a,c)=>a+(+c.valor||0),0)),p=r2(arr.reduce((a,c)=>a+pag(c),0));return[{total:true,v:'Total'},{total:true,v:arr.length,st:{h:'center'}},{money:true,total:true,v:t},{money:true,total:true,v:p},{money:true,total:true,v:r2(t-p)},Object.assign(xlBarra(t?p/t:1),{total:true})]};
  const titulo=(t)=>{R.push([{v:t,st:{b:1,sz:12,color:V,nob:1}}]);M.push(`A${R.length}:F${R.length}`);H[R.length-1]=24};
  R.push([{v:'Cuentas Claras · '+(mes?cap(ymNombre(mes)):'Todo'),st:{b:1,sz:18,color:T,nob:1}}]);M.push('A1:F1');H[0]=34;
  R.push([{v:'Exportado el '+fDiaA(hoyISO())+' · las cuentas que ves en la app',st:{i:1,color:G,nob:1}}]);M.push('A2:F2');R.push([]);
  const qc=DB.hogar.cfg||{q1d:1,q1h:15,q2d:16};const hayMes=cs.some(c=>quincenaDe(c)==='mes');
  titulo('Por quincena');R.push(cab(['Quincena','Cuotas','Total','Pagado','Falta','Avance'],T));H[R.length-1]=26;
  [['q1',`1.ª quincena (${qc.q1d}–${qc.q1h}${hayMes?', con las mensuales':''})`],['q2',`2.ª quincena (${qc.q2d}–fin)`]].forEach(([k,n],i)=>R.push(fila(n,cs.filter(c=>qTot(c)===k),i,{b:1})));R.push(tot(cs));R.push([]);
  titulo('Por estado');R.push(cab(['Estado','Cuotas','Total','Pagado','Falta','Avance'],V));H[R.length-1]=26;
  ['vencida','acerca','pendiente','pagado'].forEach((k,i)=>{const arr=cs.filter(c=>xs.get(c.id).k===k);const e=XL_EST[k];const f=fila(e.t,arr,0);f[0]={v:e.t,st:{b:1,fill:e.fill,color:e.color}};R.push(f)});R.push([]);
  titulo('Por categoría');R.push(cab(['Categoría','Cuotas','Total','Pagado','Falta','Avance'],V));H[R.length-1]=26;
  [...new Set(cs.map(c=>c.categoria||'Otros'))].sort().forEach((k,i)=>R.push(fila(k,cs.filter(c=>(c.categoria||'Otros')===k),i,{b:1})));R.push(tot(cs));
  const b=Excel.writeXlsx([{name:'Resumen',rows:R,header:false,merges:M,heights:H,freeze:false,sinCuadricula:true,widths:[36,9,16,16,16,25]},
    {name:'Cuentas',rows:hojaC,autoFilter:nC,widths:[24,12,15,14,14,11,16,30,12,10,12,28,22,15,25,...ps.map(()=>17)]},
    {name:'Pagos',rows:hojaP,autoFilter:nP,widths:[14,24,16,24,15,14,14,34,9]}]);
  descargar(b,`Cuentas Claras ${mes?ymNombre(mes):'todo'} ${hoyISO()}.xlsx`);toast('Excel descargado')}
ACT.expTodo=()=>exportarExcel(null);
function descargarFormato(){const b=Excel.writeXlsx([{name:'Cuentas',rows:[COLS_XLS],widths:[22,12,14,14,14,10,12,30,12,10,10,24]},
  {name:'Instrucciones',header:false,widths:[24,80],rows:[['Columna','Cómo llenarla'],['Nombre','Nombre de la cuenta (obligatorio).'],['Categoría','Hogar, Servicios, Créditos, Celular u Otros.'],['Valor','Valor total (obligatorio). Ej.: 180000 o $ 180.000.'],['Fecha de corte','Fecha en que cierra el periodo (dd/mm/aaaa).'],['Pagar hasta','Fecha límite de pago (dd/mm/aaaa). Obligatoria.'],['Compartida (sí/no)','sí = entre los dos; no = solo tuya.'],['Parte de cada uno','50/50 (mitad y mitad), o "solo Nombre" si la paga una sola persona (la otra solo la ve). Cualquier otra cosa queda mitad y mitad.'],['Página de pago','Enlace para el botón "Ir a pagar" (opcional).'],['Mensual o quincenal','Mensual o Quincenal.'],['Quincena (1 o 2)','Solo si es quincenal.'],['Se repite (no, cada mes o cada quincena)','cada mes o cada quincena = al pagarla se crea sola la siguiente; no = se paga una sola vez.'],['Nota','Opcional.']]}]);
  descargar(b,'Formato Cuentas Claras.xlsx')}
const SINON={nombre:['nombre','cuenta','servicio','concepto','descripcion','detalle'],categoria:['categoria','tipo','clase'],valor:['valor','monto','total','precio','valor a pagar','importe'],corte:['fecha de corte','corte'],limite:['pagar hasta','fecha limite','limite','vence','vencimiento','fecha de vencimiento','fecha de pago','fecha','dia pago','dia de pago','dia limite','fecha pago','dia'],compartida:['compartida','compartido','compartida (si/no)'],parte:['parte de cada uno','division','parte','reparto'],link:['pagina de pago','link','enlace','url','pagina'],periodo:['mensual o quincenal','periodo','frecuencia'],quincena:['quincena','quincena (1 o 2)'],repite:['se repite','recurrente','se repite (si/no)','se repite (no, cada mes o cada quincena)','repetir','frecuencia de pago'],nota:['nota','notas','observaciones','comentario']};
const CAMPOS={nombre:'Nombre',categoria:'Categoría',valor:'Valor',corte:'Fecha de corte',limite:'Pagar hasta',compartida:'Compartida',parte:'Parte de cada uno',link:'Página de pago',periodo:'Mensual o quincenal',quincena:'Quincena',repite:'Se repite',nota:'Nota'};
function mapearLocal(enc){const m={};const H=enc.map(norm);
  for(const [k,syn] of Object.entries(SINON)){let i=H.findIndex(h=>syn.includes(h));if(i<0)i=H.findIndex(h=>syn.some(s=>s.length>4&&h.startsWith(s)));if(i>=0&&!Object.values(m).includes(i))m[k]=i}return m}
function filaACuenta(row,m,{repDef}={}){const g=k=>m[k]!==undefined&&m[k]>=0?row[m[k]]:'';const si=v=>/^(s|si|sí|x|1|true|verdadero|y|yes)$/i.test(norm(v));
  const nombre=String(g('nombre')).trim(),valor=money(g('valor'));let limite=fechaDe(g('limite')),corte=fechaDe(g('corte'));
  const compartida=m.compartida!==undefined?si(g('compartida')):true;let division=null;
  if(compartida){const p=String(g('parte')).trim();let mm;const pu=/^solo\s+(.+)$/i.exec(p);const pq=pu&&personas().find(x=>norm(x.nombre)===norm(pu[1]));if(pq)division={tipo:'una',quien:pq.id};else if(!p||/^50\s*[\/-]\s*50$/.test(p)||/mitad|iguales/i.test(p))division={tipo:'mitad'};else division={tipo:'mitad'}} /* ya no hay porcentaje ni valor fijo: lo demás queda mitad y mitad */
  const qv=qDe(g('quincena'));const per=m.periodo!==undefined&&m.periodo>=0?(/quin/i.test(norm(g('periodo')))?'quincenal':'mensual'):(qv?'quincenal':'mensual');const qn=qv===2?2:1;
  let cat=String(g('categoria')).trim();const cm=CATS.find(c=>norm(c)===norm(cat));cat=cm||(cat?'Otros':'Otros');
  let link=String(g('link')).trim();if(link&&!/^https?:\/\//i.test(link))link='https://'+link;
  const errores=[];if(!nombre)errores.push('sin nombre');if(!(valor>0))errores.push('sin valor');if(!limite)errores.push('sin fecha "Pagar hasta"');if(corte&&limite&&corte>limite)corte='';
  return{nombre,valor,limite,corte,compartida,division,periodo:per,quincena:per==='quincenal'?qn:null,categoria:cat,link,...(()=>{const v=m.repite!==undefined?String(g('repite')):'';const r=/quin/i.test(norm(v))?'quincena':(si(v)||/mes|mensual/i.test(norm(v)))?'mes':(m.repite===undefined&&repDef)?repDef:'no';return{repite:r,recurrente:r!=='no'}})(),nota:String(g('nota')).trim(),errores}}
/* ---------- hojas con diseño libre (desde 2.10.0) ----------
   Entiende hojas como "CUENTAS MENSUALES 2026": títulos en las filas de arriba, encabezado en varias filas
   (mes arriba y 1ra/2da quincena abajo), una columna por mes (o por quincena) con lo pagado, columna Quincena
   (1ra/2da), Día de pago, Estado y fila Total al final. Vacíos, 0 y "---" = sin pago. */
const MES_RE=/^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre|ene|feb|mar|abr|may|jun|jul|ago|sept|sep|set|oct|nov|dic)(?![a-z])/;
const MES_IDX={ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,set:8,oct:9,nov:10,dic:11};
/* "Noviembre", "nov-26", "Noviembre 2026", "Noviembre 1ra quincena" o una fecha → {m:0..11, y} */
function mesDe(v){if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v.trim())){const [y,m]=v.trim().split('-').map(Number);return{m:m-1,y}}
  if(typeof v==='string'){let x;const t=v.trim(); /* "11/2026", "11-2026", "2026-11", "2026/11" */
    if((x=/^(\d{1,2})[\/\-.](\d{4})$/.exec(t))&&+x[1]>=1&&+x[1]<=12)return{m:+x[1]-1,y:+x[2]};
    if((x=/^(\d{4})[\/\-.](\d{1,2})$/.exec(t))&&+x[2]>=1&&+x[2]<=12)return{m:+x[2]-1,y:+x[1]}}
  if(typeof v!=='string')return null;const n=norm(v);const mm=MES_RE.exec(n);if(!mm)return null;
  const resto=n.slice(mm[0].length).replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);
  if(resto.some(w=>!/^(\d+|ra|da|a|er|era|nda|quincena|quinc|q|primera|segunda|de|del)$/.test(w)))return null;
  const ya=resto.find(w=>/^(19|20)\d{2}$/.test(w))||resto.find(w=>/^\d{2}$/.test(w)&&+w>=20&&+w<=60);
  return{m:MES_IDX[mm[1].slice(0,3)],y:ya?(ya.length===2?2000+ +ya:+ya):0}}
/* 1ra / 2da quincena (también "1", "primera", "Q2"…) → 1, 2 o 0 */
function qDe(v){const n=norm(v).replace(/[.°ªº]/g,' ').replace(/\s+/g,' ').trim();if(!n)return 0;
  if(/(^|\s)(1|1ra|1a|1er|1era|primera|primer)(\s|$)/.test(n)||/^q\s*1$/.test(n))return 1;
  if(/(^|\s)(2|2da|2a|2do|2nda|segunda|segundo)(\s|$)/.test(n)||/^q\s*2$/.test(n))return 2;return 0}
/* lo que va debajo de un mes cuando tiene dos columnas: el valor pagado y la fecha del pago */
const SUB_FECHA=['fecha','fecha de pago','fecha pago','fecha del pago','pagado el','dia','dia de pago','dia pago','dia pagado'];
const SUB_VALOR=['valor','valor pagado','pagado','pago','monto','monto pagado','abono','pague'];
const vacia=v=>v===''||v===null||v===undefined||(typeof v==='string'&&!v.trim());
function analizarHoja(rows){
  const R=(rows||[]).map(r=>Array.from(r||[],c=>c===null||c===undefined?'':c));
  const es=(v,syn)=>{const h=norm(v);return!!h&&syn.some(s=>h===s||(s.length>4&&h.startsWith(s)))};
  /* 1) la fila de encabezado: la primera (de las 20 primeras) que tenga el nombre (Concepto, Cuenta…) y el Valor */
  let hi=-1,cN=-1,cV=-1;
  for(let r=0;r<Math.min(R.length,20)&&hi<0;r++){const n=R[r].findIndex(v=>es(v,SINON.nombre));if(n<0)continue;const w=R[r].findIndex((v,c)=>c!==n&&es(v,SINON.valor));
    /* sin columna Valor sirve igual si hay meses en esta fila o en las 2 de abajo (p. ej. NOVIEMBRE con Valor y Fecha debajo) */
    const conMes=[r,r+1,r+2].some(k=>(R[k]||[]).some(v=>mesDe(v)));if(w>=0||conMes){hi=r;cN=n;cV=w}}
  if(hi<0)for(let r=0;r<Math.min(R.length,20)&&hi<0;r++){const ms=R[r].map((v,c)=>mesDe(v)?c:-1).filter(c=>c>=0);if(ms.length<2)continue;
    let best=-1,bn=0;for(let c=0;c<ms[0];c++){const n=R.slice(r+1).filter(x=>typeof x[c]==='string'&&x[c].trim()&&!/^\d/.test(x[c].trim())).length;if(n>bn){bn=n;best=c}}
    if(best>=0){hi=r;cN=best;cV=R[r].findIndex((v,c)=>c!==best&&es(v,SINON.valor))}}
  if(hi<0)return null;
  /* 2) la banda del encabezado: 2 filas de títulos arriba y, abajo, las filas sin nombre (meses, quincenas) */
  let fin=hi;while(fin+1<R.length&&fin-hi<3&&vacia(R[fin+1][cN])&&R[fin+1].some(v=>!vacia(v)))fin++;
  const banda=[];for(let r=Math.max(0,hi-2);r<=fin;r++)banda.push(r);
  const ancho=Math.max(0,...R.slice(Math.max(0,hi-2)).map(r=>r.length));
  const enBanda=(syn,no)=>{for(const r of banda){const i=R[r].findIndex((v,c)=>!no.includes(c)&&es(v,syn));if(i>=0)return i}return -1};
  const cD=enBanda(['dia pago','dia de pago','dia','dia limite','fecha de pago','fecha pago','pagar hasta','fecha limite','vence','vencimiento','fecha de vencimiento'],[cN,cV]);
  const cE=enBanda(['estado','estado de pago','estado del pago'],[cN,cV,cD]);
  const fijas=[cN,cV,cD,cE];
  /* 3) columnas de mes: con el nombre del mes en la banda, o pegadas a la derecha de un mes con "1ra/2da quincena" */
  const meses=[];let prev=null,yAct=0;
  for(let c=0;c<ancho;c++){if(fijas.includes(c)){prev=null;continue}
    let m=null,q=0,otro=false,kind='valor';const sub=banda.some(r=>SUB_VALOR.includes(norm(R[r][c])));
    for(const r of banda){const v=R[r][c];if(vacia(v))continue;const md=mesDe(v);
      if(md){m=md;q=q||qDe(v);continue}
      if(typeof v==='number'&&v>=1990&&v<=2100){yAct=v;continue}
      if(typeof v==='string'&&/^(19|20)\d{2}$/.test(v.trim())){yAct=+v;continue}
      const qq=qDe(v);if(qq&&(/quin/.test(norm(v))||norm(v).length<=6)){q=qq;continue}
      if(SUB_FECHA.includes(norm(v))){kind='fecha';continue}
      if(SUB_VALOR.includes(norm(v))){kind='valor';continue}
      otro=true}
    if(m){prev={m:m.m,y:m.y||yAct};meses.push({c,m:prev.m,y:prev.y,q,kind});continue}
    if(prev&&!otro&&(q||kind!=='valor'||sub)){meses.push({c,m:prev.m,y:prev.y,q,kind});continue}
    prev=null}
  /* 4) filas de datos: con nombre, sin la fila Total */
  const filas=[];for(let r=fin+1;r<R.length;r++){const nom=String(R[r][cN]??'').trim();if(!nom)continue;if(/^(sub\s*)?total(es)?(\s|:|$)/.test(norm(nom)))continue;filas.push(r)}
  /* 5) columna Quincena (1ra/2da): por su título o porque sus valores lo son */
  const mc=new Set(meses.map(x=>x.c));const libre=c=>!mc.has(c)&&!fijas.includes(c);
  let cQ=-1;for(const r of banda){const i=R[r].findIndex((v,c)=>libre(c)&&/^quincena( \(1 o 2\))?$/.test(norm(v)));if(i>=0){cQ=i;break}}
  if(cQ<0)for(let c=0;c<ancho&&cQ<0;c++){if(!libre(c))continue;const vs=filas.map(r=>R[r][c]).filter(v=>!vacia(v));
    if(vs.length>=2&&vs.filter(v=>qDe(v)&&String(v).trim().length<=12).length>=vs.length*0.6)cQ=c}
  /* títulos de cada columna, juntando la banda (para elegir columnas a mano) */
  const enc=[];for(let c=0;c<ancho;c++){const mm=meses.find(x=>x.c===c);
    if(mm){enc[c]=cap(MESES[mm.m])+(mm.y?' '+mm.y:'')+(mm.q?' · '+(mm.q===1?'1.ª':'2.ª')+' quincena':'')+(mm.kind==='fecha'?' · fecha':'');continue}
    const t=String(R[hi][c]??'').trim();if(t){enc[c]=t;continue}
    let s='';for(const r of banda){const v=String(R[r][c]??'').trim();if(v){s=v;break}}enc[c]=s||(c===cQ?'Quincena':'')}
  return{R,hi,fin,cN,cV,cD,cQ,cE,meses,filas,enc}}
/* el día de pago de una fila: 11, "11", o una fecha (toma el día) */
function diaDe(v){if(typeof v==='number')return v>=1&&v<=31?Math.round(v):0;const s=String(v??'').trim();let m;
  if((m=/^\d{4}-\d{2}-(\d{2})$/.exec(s)))return+m[1];if((m=/^(\d{1,2})$/.exec(s)))return+m[1]<=31?+m[1]:0;
  if((m=/^(\d{1,2})[\/\-.]\d{1,2}([\/\-.]\d{2,4})?$/.exec(s)))return+m[1]<=31?+m[1]:0;return 0}
/* lo pagado en una celda de mes: vacío, 0, "---" o texto = nada */
function pagadoDe(v){if(vacia(v)||typeof v==='boolean')return 0;if(typeof v==='number')return v>0?r2(v):0;const s=String(v).trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(s)||!/\d/.test(s))return 0;const n=money(s);return n>0?n:0}
/* la hoja que se abre primero: la del año más reciente (si el nombre lo dice); si no, la primera que se entienda */
function hojaInicial(libro){let best=-1,by=-1;libro.forEach((h,i)=>{const y=+((/(19|20)\d{2}/.exec(h.name)||[])[0]||0);if(y>by&&analizarHoja(h.rows)){by=y;best=i}});
  if(best>=0&&by>0)return best;const i=libro.findIndex(h=>analizarHoja(h.rows));return i>=0?i:0}

/* compartida o solo mía (y con quién) al importar cuentas: lo que digas arriba para todas, o fila por fila */
function ajustarComp(f,i){const ps=personas().map(p=>p.id);let c=f.compartida;
  if(F.compRow&&F.compRow[i]!==undefined)c=F.compRow[i];else if(F.compDef)c=F.compDef==='comp';
  f.compartida=c;if(!c){f.division=null;f.entre=undefined;return f}
  /* con quién: lo de esta cuenta, si lo cambiaste; si no, lo de arriba; si no, todos */
  if(!f.division)f.division={tipo:'mitad'};const sel=F.entreRow&&F.entreRow[i]?F.entreRow[i]:F.compEntre;const en=sel&&ps.length>2?ps.filter(x=>sel.includes(x)):ps;f.entre=en;
  if(f.division.tipo==='una'&&!en.includes(f.division.quien))f.division={tipo:'mitad'};return f}
VISTAS.importar=()=>{
  const st=F.filas?'':'';const enc=F.enc||[];const m=F.map||{};
  const op={repDef:F.conMeses?'mes':null};const filas=(F.filas||[]).map((r,i)=>ajustarComp(filaACuenta(r,m,op),i));const ps=personas();
  const existe=f=>vivos('cuentas').some(c=>norm(c.nombre)===norm(f.nombre)&&ym(c.limite)===ym(f.limite));
  if(!F.sel&&F.filas)F.sel=filas.map(f=>!f.errores.length&&!existe(f));
  const ok=filas.filter((f,i)=>F.sel&&F.sel[i]&&!f.errores.length).length;
  return`${bar('Importar desde Excel','#nueva')}<main>
  <div class="card"><b>1. Descarga el formato</b><p class="hint">Columnas: ${COLS_XLS.join(', ')}.</p><button class="btn o sm" data-act="formato">${I.save} Descargar formato Excel</button></div>
  <div class="card"><b>2. Sube tu archivo lleno</b><button class="btn p sm" data-act="subirXls">${F.archivo?'📄 '+esc(F.archivo)+' · cambiar':'Elegir archivo (.xlsx o .csv)'}</button>
   ${F.libro&&F.libro.length>1?`<label class="l" for="impHoja">Hoja</label><select class="in" id="impHoja">${F.libro.map((h,i)=>`<option value="${i}" ${i===F.hoja?'selected':''}>${esc(h.name)}</option>`).join('')}</select>`:''}
   ${F.conMeses?`<p class="hint">Esta hoja también trae lo que pagaste cada mes. Las cuentas se crean para este mes y se repiten cada mes (en la quincena de la columna Quincena). Después trae los pagos con <a href="#importarPagos" style="color:var(--brand);font-weight:600">Importar pagos desde Excel</a>.</p>`:''}
   ${CFG.ia?`<div style="display:flex;gap:10px;align-items:flex-start"><span class="chip k-acerca">IA</span><p class="hint" style="flex:1">Si tu Excel tiene otro formato u otros nombres de columnas, la IA las acomoda sola. Tú revisas antes de agregar.</p></div>`:''}
   ${F.iaTrab?'<p class="hint"><span class="spin"></span> La IA está acomodando las columnas…</p>':''}
   ${enc.length?`<details class="feat" ${F.mapAbierto?'open':''}><summary>Columnas reconocidas (puedes corregirlas)</summary>${Object.entries(CAMPOS).map(([k,l])=>`<div class="line" style="margin-top:6px"><span class="small" style="flex:1">${l}</span><select class="in" style="width:55%;min-height:40px" data-act="noop" data-mapa="${k}"><option value="-1">— no está —</option>${enc.map((h,i)=>`<option value="${i}" ${m[k]===i?'selected':''}>${esc(h||'Columna '+(i+1))}</option>`).join('')}</select></div>`).join('')}</details>`:''}</div>
  ${F.filas?`<div class="card"><b>3. Revisa antes de agregar</b>
   ${ps.length>1?`<span class="l" style="margin:6px 0 0">Las cuentas son</span><div class="pills">${[['comp','Compartidas'],['solo','Solo mías']].map(([k,l])=>{const on=(F.compDef||'')===k;return`<button class="pill ${on?'on':''}" data-act="impComp" data-k="${k}" aria-pressed="${on}">${l}</button>`}).join('')}</div>
    <p class="hint">${F.compDef?'Aplica a todas; abajo puedes cambiar cada una.':'Cada una queda como dice tu Excel (si no lo dice, compartida). Toca una opción para ponerlas todas igual, o cámbialas una por una abajo.'}${ps.length>2?' Con quién se comparte también lo eliges arriba para todas o en cada cuenta.':''}</p>
    ${ps.length>2&&filas.some((f,i)=>F.sel&&F.sel[i]&&f.compartida)?`<span class="l" style="margin:6px 0 0">¿Con quién se comparten?</span><div class="pills">${ps.map(p=>{const on=(F.compEntre||ps.map(x=>x.id)).includes(p.id);return`<button class="pill ${on?'on':''}" data-act="impEntre" data-p="${p.id}" aria-pressed="${on}" ${p.id===yo().id?'disabled':''}>${esc(p.nombre)}${p.id===yo().id?' (tú)':''}</button>`}).join('')}</div>`:''}`:''}
   ${filas.map((f,i)=>`<label class="check"><input type="checkbox" data-sel="${i}" ${F.sel[i]&&!f.errores.length?'checked':''} ${f.errores.length?'disabled':''}><span style="flex:1"><b>${esc(f.nombre||'(sin nombre)')}</b> · ${fmt(f.valor)}<br><span class="small">${f.errores.length?'<span style="color:var(--bt)">No se puede agregar: '+f.errores.join(', ')+'</span>':(existe(f)?'<b style="color:var(--wt)">Ya existe en la app</b> · ':'')+(f.compartida?'Compartida':'Solo mía')+' · '+(f.corte?'corte '+fDia(f.corte)+' · ':'')+'pagar hasta '+fDia(f.limite)+(f.periodo==='quincenal'?' · '+(f.quincena===2?'2.ª':'1.ª')+' quincena':'')}</span></span></label>${ps.length>1&&!f.errores.length&&F.sel[i]?`<div style="margin:-2px 0 6px 34px"><select class="in" data-comp="${i}" style="min-height:38px;width:auto" aria-label="Compartida o solo mía: ${esc(f.nombre)}"><option value="1" ${f.compartida?'selected':''}>Compartida${f.compartida&&ps.length>2&&f.entre&&f.entre.length<ps.length?' con '+esc(listaNombres(f.entre.filter(x=>x!==yo().id).map(nombreDe))):''}</option><option value="0" ${f.compartida?'':'selected'}>Solo mía</option></select>
     ${f.compartida&&ps.length>2?`<div class="pills" style="margin-top:6px;flex-wrap:wrap" aria-label="Con quién se comparte ${esc(f.nombre)}">${ps.map(p=>{const on=(f.entre||[]).includes(p.id);return`<button class="pill ${on?'on':''}" data-act="impEntreFila" data-i="${i}" data-p="${p.id}" aria-pressed="${on}" ${p.id===yo().id?'disabled':''}>${esc(p.nombre)}${p.id===yo().id?' (tú)':''}</button>`}).join('')}</div>`:''}</div>`:''}`).join('')||'<p class="hint">El archivo no tiene filas.</p>'}
   <button class="btn p" data-act="importarOk" ${ok?'':'disabled'}>Agregar ${ok} cuenta${ok===1?'':'s'}</button></div>`:''}
  </main>`};
POST.importar=()=>{document.querySelectorAll('[data-comp]').forEach(x=>x.onchange=()=>{F.compRow=F.compRow||{};F.compRow[+x.dataset.comp]=x.value==='1';render()});
  const h=$('#impHoja');if(h)h.onchange=()=>{F.hoja=+h.value;prepararHojaCuentas();render();iaColumnas()};
  document.querySelectorAll('[data-mapa]').forEach(s=>s.onchange=()=>{F.map[s.dataset.mapa]=+s.value;F.sel=null;F.mapAbierto=true;render()});
  document.querySelectorAll('[data-sel]').forEach(c=>c.onchange=()=>{F.sel[+c.dataset.sel]=c.checked;render()})};
ACT.impComp=a=>{F.compDef=a.dataset.k;F.compRow={};render()};
ACT.impEntre=a=>{const ids=personas().map(p=>p.id);let e=F.compEntre||ids.slice();e=e.includes(a.dataset.p)?e.filter(x=>x!==a.dataset.p):e.concat(a.dataset.p);if(!e.includes(yo().id))e.push(yo().id);F.compEntre=ids.filter(x=>e.includes(x));F.entreRow={};render()};
/* con quién, solo en esta cuenta (parte de lo que tenga ahora) */
ACT.impEntreFila=a=>{const ids=personas().map(p=>p.id),i=+a.dataset.i;F.entreRow=F.entreRow||{};const f=ajustarComp(filaACuenta(F.filas[i],F.map,{repDef:F.conMeses?'mes':null}),i);
  let e=(f.entre||ids).slice();e=e.includes(a.dataset.p)?e.filter(x=>x!==a.dataset.p):e.concat(a.dataset.p);if(!e.includes(yo().id))e.push(yo().id);F.entreRow[i]=ids.filter(x=>e.includes(x));render()};
ACT.noop=()=>{};
ACT.formato=()=>descargarFormato();
/* lee la hoja elegida: si tiene diseño libre (títulos arriba, meses, Total…) usa el analizador; si no, como antes */
function prepararHojaCuentas(){const rows=(F.libro[F.hoja]||{rows:[]}).rows;const a=analizarHoja(rows);
  if(a){F.enc=a.enc.map(x=>x||'');F.filas=a.filas.map(r=>a.R[r]);F.map=mapearLocal(F.enc);
    /* las columnas de mes no son datos de la cuenta */
    const mc=new Set(a.meses.map(x=>x.c));for(const k of Object.keys(F.map))if(mc.has(F.map[k]))delete F.map[k];
    F.map.nombre=a.cN;if(a.cV>=0)F.map.valor=a.cV;if(a.cD>=0&&F.map.limite===undefined)F.map.limite=a.cD;if(a.cQ>=0&&F.map.quincena===undefined)F.map.quincena=a.cQ;F.conMeses=a.meses.length>0}
  else{const rr=rows.filter(r=>r.some(c=>String(c).trim()!==''));let hi=rr.findIndex(r=>r.filter(c=>typeof c==='string'&&c.trim()).length>=2);if(hi<0)hi=0;
    F.enc=(rr[hi]||[]).map(c=>String(c).trim());F.filas=rr.slice(hi+1);F.map=mapearLocal(F.enc);F.conMeses=false}
  F.sel=null}
async function iaColumnas(){const faltan=['nombre','valor','limite'].filter(k=>F.map[k]===undefined);if(!faltan.length)return;
  if(CFG.ia&&enNube()){F.iaTrab=true;render();
    try{const j=await api('ia',{tarea:'columnas',encabezados:F.enc,muestra:F.filas.slice(0,5).map(r=>r.map(c=>String(c).slice(0,60)))},{timeout:60000});
      const mm=j.datos||{};for(const k of Object.keys(CAMPOS)){const v=mm[k];if(typeof v==='number'&&v>=0&&v<F.enc.length)F.map[k]=v}toast('La IA acomodó las columnas: revísalas.')}
    catch(e){toast(iaError(e).replace(/llénala a mano|Llena la cuenta a mano/,'elige las columnas a mano'),7000);F.mapAbierto=true}
    F.iaTrab=false;F.sel=null;render()}
  else{F.mapAbierto=true;render();toast('Elige qué columna es '+faltan.map(k=>CAMPOS[k]).join(', ')+'.')}}
ACT.subirXls=async()=>{const f=await pedirArchivo('.xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv');if(!f)return;
  let libro;try{libro=await Excel.readBookFile(f)}catch(e){return toast(e.message==='xls'?'Ese archivo es de Excel antiguo (.xls). Guárdalo como .xlsx e intenta otra vez.':'No se pudo leer el archivo.')}
  if(!libro.some(h=>h.rows.some(r=>r.some(c=>String(c).trim()!==''))))return toast('El archivo está vacío.');
  F.archivo=f.name;F.libro=libro;F.hoja=hojaInicial(libro);prepararHojaCuentas();render();iaColumnas()};
ACT.importarOk=()=>{let n=0;F.filas.forEach((r,i)=>{if(!F.sel[i])return;const f=ajustarComp(filaACuenta(r,F.map,{repDef:F.conMeses?'mes':null}),i);if(f.errores.length)return;delete f.errores;
  if(!f.link){const l=linkDeEmpresa(f.nombre);if(l)f.link=l.link}
  const serie=uid();guardar('cuentas',Object.assign({id:serie+'-'+(f.repite==='quincena'?f.limite:ym(f.limite)),serie,creadoPor:yo().id,creada:Date.now(),duenio:f.compartida?null:yo().id,entre:f.compartida?personas().map(p=>p.id):undefined,recordar:{d3:true,d1:true,dia:true,vence:true}},f),{silencio:true});n++});
  if(n&&enNube())guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:'',t1:`${T(yo().id)} importó ${n} cuenta${n===1?'':'s'} desde Excel`,t2:'Revísalas en Inicio.',tag:'Cuenta nueva',fecha:Date.now()});
  programarSync();asegurarRecurrentes();toast(n+' cuenta'+(n===1?'':'s')+' agregada'+(n===1?'':'s'));ir('#inicio')};

/* =================== IMPORTAR PAGOS DESDE EXCEL (2.10.0) ===================
   Para hojas con una columna por mes (o por quincena) con lo que se pagó. Cada pago va a la cuenta
   de ese mes; si la app no tiene esa cuota (p. ej. noviembre, porque la cuenta se creó en diciembre),
   se crea en el pasado, ya pagada. Se guardan como "Pago completo": nadie le debe a nadie por ellos. */
const PAL_VACIAS=new Set(['de','del','la','el','los','las','y','e','pago','cuenta','recibo']);
const toks=s=>norm(s).replace(/[^a-z0-9 ]/g,' ').split(' ').filter(w=>w&&!PAL_VACIAS.has(w));
function parecido(a,b){const A=toks(a),B=toks(b);const na=A.join(' '),nb=B.join(' ');if(!na||!nb)return 0;if(na===nb)return 1;if(na.replace(/ /g,'')===nb.replace(/ /g,''))return 0.95; /* "One Drive" y "OneDrive" */
  const sa=new Set(A),sb=new Set(B);const inter=[...sa].filter(x=>sb.has(x)).length;const j=inter/new Set([...sa,...sb]).size;
  if((' '+na+' ').includes(' '+nb+' ')||(' '+nb+' ').includes(' '+na+' '))return Math.max(j,0.8);return j}
/* cuentas de la app, una por serie (la cuota más reciente sirve de modelo) */
function seriesApp(){const m={};visibles().forEach(c=>{const k=c.serie||c.id;if(!m[k]||c.limite>m[k].limite)m[k]=c});
  return Object.entries(m).map(([k,c])=>({k,c,nombre:c.nombre})).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'))}
/* empareja los nombres del Excel con las cuentas: primero iguales, luego parecidos sin repetir cuenta */
function emparejarLocal(nombres,series){const out={},usada={};
  nombres.forEach(n=>{const s=series.find(x=>parecido(n,x.nombre)===1);if(s){out[norm(n)]=s.k;usada[s.k]=1}});
  nombres.forEach(n=>{if(out[norm(n)])return;let best=null,bs=0,emp=false;
    series.forEach(x=>{if(usada[x.k])return;const p=parecido(n,x.nombre);if(p>bs+1e-9){best=x;bs=p;emp=false}else if(p>0&&Math.abs(p-bs)<1e-9)emp=true});
    if(best&&bs>=0.5&&!emp){out[norm(n)]=best.k;usada[best.k]=1}});
  return out}
function fechaImport(y,m,dia,q){const last=new Date(y,m+1,0).getDate();let d=dia||(q===2?16:1);
  if(q===1&&d>15)d=15;if(q===2&&d<16)d=Math.min(d+15,last);d=Math.min(Math.max(1,d),last);return y+'-'+pad(m+1)+'-'+pad(d)}
const perNombre=p=>cap(MESES[p.m])+' '+p.y+(p.q?' · '+(p.q===1?'1.ª':'2.ª')+' quincena':'');
/* fecha completa de una celda (no un día suelto): 2026-11-11, 11/11/2026, "11 nov 2026" o un número de fecha de Excel */
function fechaCompleta(v){if(vacia(v)||typeof v==='boolean')return'';if(typeof v==='number')return v>30000&&v<70000?fechaDe(v):'';const s=String(v).trim();
  if(/^\d{4}-\d{2}-\d{2}/.test(s))return s.slice(0,10);if(/^\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}$/.test(s))return fechaDe(s);
  if(/[a-z]/i.test(s)&&/(19|20)\d{2}/.test(s))return fechaDe(s);return''}
const esSyn=(v,syn)=>{const h=norm(v);return!!h&&syn.some(x=>h===x||(x.length>4&&h.startsWith(x)))};
const SI_PAGADO=v=>/^(pagad[oa]s?|si|x|ok|listo|✓|✔|cancelad[oa])$/.test(norm(v));
/* lee los pagos de una hoja. Entiende 3 diseños:
   meses: una columna por mes o quincena con lo pagado (con o sin columna de fecha debajo de cada mes);
   hoja: la hoja se llama como un mes ("Noviembre") y tiene columna Pagado o Estado;
   lista: un pago por fila (Fecha | Cuenta | Valor), como un extracto o el Excel que exporta la app.
   Si no entiende la hoja, deja elegir las columnas a mano (o con la IA). */
/* voltea la tabla: las filas pasan a ser columnas (para hojas con los meses en filas y las cuentas en columnas) */
function transponer(rows){const R=(rows||[]).map(r=>Array.from(r||[],c=>c===null||c===undefined?'':c));const w=Math.max(0,...R.map(r=>r.length));
  const out=[];for(let c=0;c<w;c++)out.push(R.map(r=>r[c]===undefined?'':r[c]));return out}
/* ¿los meses van en filas? (2 o más meses en una de las primeras columnas y ninguno en las filas de arriba) */
function mesesEnFilas(rows){const a=analizarHoja(rows);if(a&&a.meses.length)return false;const R=rows||[];
  for(let c=0;c<4;c++)if(R.filter(r=>r&&!/^\d{4}-\d{2}-\d{2}$/.test(String(r[c]).trim())&&mesDe(r[c])).length>=2) /* fechas completas no cuentan: eso es una lista de pagos */return!!(analizarHoja(transponer(rows))||{meses:[]}).meses.length;return false}
function leerPagosHoja(h0){const anio=+F.anio||new Date().getFullYear();const h=F.voltear?{name:h0.name,rows:transponer(h0.rows)}:h0;
  let a=F.mapL?null:analizarHoja(h.rows);
  const R=a?a.R:(h.rows||[]).map(r=>Array.from(r||[],c=>c===null||c===undefined?'':c));const out={modo:'?',R,pers:[],ent:[],anioFijo:true};
  /* meses elegidos a mano: {columna: "2026-11|0"} o "no" (esa columna no es un mes) */
  const mm=F.mesMano&&Object.keys(F.mesMano).length?F.mesMano:null;
  if(mm){if(!a){let hi=F.mapL&&F.mapL.hi>=0?F.mapL.hi:R.findIndex((r,i)=>i<20&&r.filter(c=>typeof c==='string'&&c.trim()).length>=2);if(hi<0)hi=0;
      const cN=F.mapL&&F.mapL.cN>=0?F.mapL.cN:(R[hi]||[]).findIndex(v=>esSyn(v,SINON.nombre));
      if(cN>=0){const filas=[];for(let r=hi+1;r<R.length;r++){const n=String(R[r][cN]??'').trim();if(n&&!/^(sub\s*)?total(es)?(\s|:|$)/.test(norm(n)))filas.push(r)}
        a={R,hi,fin:hi,cN,cV:-1,cD:-1,cQ:-1,cE:-1,meses:[],filas,enc:(R[hi]||[]).map(v=>String(v??'').trim())}}}
    if(a){const ms=a.meses.filter(x=>!(String(x.c) in mm));for(const [c,v] of Object.entries(mm)){if(v==='no')continue;const [ymv,q]=v.split('|');ms.push({c:+c,m:+ymv.slice(5,7)-1,y:+ymv.slice(0,4),q:+q||0,kind:'valor'})}
      ms.sort((x,y)=>x.c-y.c);a=Object.assign({},a,{meses:ms})}}
  if(a){out.encM=(R[a.hi]||[]).map((v,i)=>{const t=String(v??'').trim();if(t)return t;for(let r=Math.max(0,a.hi-2);r<=a.fin;r++){const u=String((R[r]||[])[i]??'').trim();if(u)return u}return''});out.cNm=a.cN;
    out.mesAct={};a.meses.filter(x=>x.kind!=='fecha').forEach(x=>{out.mesAct[x.c]=(x.y||anio)+'-'+pad(x.m+1)+'|'+(x.q||0)})}
  const per=p=>{let x=out.pers.find(z=>z.key===p.key);if(!x){x=Object.assign({n:0},p);out.pers.push(x)}return x};
  const nom=r=>String(R[r][out.cN]??'').trim();
  /* A) una columna por mes */
  const mv=a?a.meses.filter(x=>x.kind!=='fecha'):[];
  if(mv.length){out.modo='meses';out.cN=a.cN;out.anioFijo=mv.every(x=>x.y);
    for(const x of mv){const p=per({key:String(x.c),m:x.m,y:x.y||anio,q:x.q});const fc=a.meses.find(z=>z.kind==='fecha'&&z.m===x.m&&z.y===x.y&&z.q===x.q);
      for(const r of a.filas){const valor=pagadoDe(R[r][x.c]);if(!valor)continue;p.n++;const fv=fc?R[r][fc.c]:'';
        out.ent.push({r,pk:p.key,nombre:nom(r),valor,total:a.cV>=0?pagadoDe(R[r][a.cV]):0,fecha:fechaCompleta(fv),dia:diaDe(fv)||(a.cD>=0?diaDe(R[r][a.cD]):0),qf:a.cQ>=0?qDe(R[r][a.cQ]):0,qm:x.q})}}
    return out}
  /* B) una hoja por mes */
  const mh=mesDe(String(h.name||'').trim());
  if(a&&mh){const enB=syn=>{for(let r=Math.max(0,a.hi-2);r<=a.fin;r++){const i=R[r].findIndex((v,c)=>c!==a.cN&&esSyn(v,syn));if(i>=0)return i}return -1};
    const cP=enB(['pagado','valor pagado','lo pagado','pago','abono','monto pagado','pague','cancelado']),cF=enB(['fecha de pago','fecha pago','fecha del pago','pagado el','fecha']);
    if(cP>=0||a.cE>=0){out.modo='hoja';out.cN=a.cN;out.anioFijo=!!mh.y;const p=per({key:'H',m:mh.m,y:mh.y||anio,q:0});
      for(const r of a.filas){const pv=cP>=0?R[r][cP]:'';let valor=pagadoDe(pv);
        if(!valor&&((cP>=0&&SI_PAGADO(pv))||(a.cE>=0&&SI_PAGADO(R[r][a.cE]))))valor=a.cV>=0?pagadoDe(R[r][a.cV]):0;
        if(!valor)continue;p.n++;const fv=cF>=0?R[r][cF]:'';
        out.ent.push({r,pk:'H',nombre:nom(r),valor,total:a.cV>=0&&cP>=0?pagadoDe(R[r][a.cV]):0,fecha:fechaCompleta(fv),dia:diaDe(fv)||(a.cD>=0?diaDe(R[r][a.cD]):0),qf:a.cQ>=0?qDe(R[r][a.cQ]):0,qm:0})}
      return out}}
  /* C) un pago por fila */
  let hi,cN,cV,cF,cW=-1,cT=-1;
  if(F.mapL)({hi,cN,cV,cF,cW}=F.mapL);
  else{if(a){hi=a.hi;cN=a.cN;cV=a.cV}else{hi=R.findIndex((r,i)=>i<20&&r.filter(c=>typeof c==='string'&&c.trim()).length>=2);if(hi<0)hi=0;
      cN=(R[hi]||[]).findIndex(v=>esSyn(v,SINON.nombre));cV=(R[hi]||[]).findIndex((v,c)=>c!==cN&&esSyn(v,SINON.valor))}
    const H=R[hi]||[];const datos=R.slice(hi+1).filter(r=>r.some(c=>!vacia(c)));const ancho=Math.max(0,...datos.map(r=>r.length),H.length);
    /* la fecha: la columna con más fechas completas; entre varias, la que dice "pago" o "fecha" (nunca "pagar hasta" o "corte") */
    cF=-1;let bs=-1e9;for(let c=0;c<ancho;c++){if(c===cN||c===cV)continue;const n=datos.filter(r=>fechaCompleta(r[c])).length;if(!n||n<datos.length*0.6)continue;
      const t=norm(H[c]);const sc=n+(/pago|pagad/.test(t)&&!/hasta/.test(t)?1000:/^fecha/.test(t)?500:0)-(/hasta|limite|vence|corte/.test(t)?2000:0);if(sc>bs){bs=sc;cF=c}}
    cW=H.findIndex(v=>/^(quien|quien pago|quien pago\?|pagado por|persona|pagador)$/.test(norm(v).replace(/[¿?]/g,'').trim()));cT=H.findIndex(v=>norm(v)==='tipo')}
  out.cols={hi,cN,cV,cF,cW};out.enc=(R[hi]||[]).map((v,i)=>String(v??'').trim()||'Columna '+(i+1));
  if(!(cN>=0&&cV>=0&&cF>=0))return out;
  out.modo='lista';out.cN=cN;
  const filas=[];for(let r=hi+1;r<R.length;r++){const n=String(R[r][cN]??'').trim();if(!n||/^(sub\s*)?total(es)?(\s|:|$)/.test(norm(n)))continue;if(cT>=0&&/devol/.test(norm(R[r][cT])))continue;filas.push(r)}
  const num=v=>typeof v==='number'?r2(v):(/\d/.test(String(v))&&!/^\d{4}-\d{2}-\d{2}/.test(String(v).trim())?money(v):0);
  const nums=filas.map(r=>num(R[r][cV])).filter(Boolean);const neg=nums.length&&nums.filter(n=>n<0).length>=nums.length*0.6; /* extracto: los pagos salen en negativo */
  for(const r of filas){let v=num(R[r][cV]);v=neg?(v<0?-v:0):(v>0?v:0);if(!v)continue;const f=fechaCompleta(R[r][cF]);if(!f)continue;
    const p=per({key:'L'+f.slice(0,7),m:+f.slice(5,7)-1,y:+f.slice(0,4),q:0});p.n++;
    let pid='';if(cW>=0){const w=norm(R[r][cW]);const pp=personas().find(x=>norm(x.nombre)===w);if(pp)pid=pp.id}
    out.ent.push({r,pk:p.key,nombre:String(R[r][cN]).trim(),valor:v,fecha:f,dia:+f.slice(8),qf:0,qm:+f.slice(8)<=15?1:2,pid})}
  out.pers.sort((x,y)=>(x.y-y.y)||(x.m-y.m));return out}
/* todo lo que se va a importar con lo elegido en pantalla */
function planPagos(){const h=F.libro&&F.libro[F.hoja];if(!h)return null;const L=leerPagosHoja(h);if(L.modo==='?')return{L};
  const hoy=hoyISO();const series=seriesApp();const sel=L.pers.filter(p=>F.per&&F.per[p.key]);
  const items=[];const grupos={};
  for(const x of L.ent){if(!F.per[x.pk])continue;const p=L.pers.find(z=>z.key===x.pk);const nk=norm(x.nombre);
    const e={key:x.r+'|'+x.pk,r:x.r,p,nombre:x.nombre,nk,valor:x.valor,ym:p.y+'-'+pad(p.m+1),qf:x.qf,qm:x.qm,pid:x.pid||'',notas:[]};
    e.parcial=!!(F.parc&&F.parc[e.key]);e.modo=(F.modoP&&F.modoP[e.key])||F.modoDef||'solo';
    const emp=F.emp[nk];e.emp=emp||'no';
    const t=emp&&emp!=='no'&&emp!=='nueva'?series.find(s=>s.k===emp):null;
    e.fecha=x.fecha||fechaImport(p.y,p.m,x.dia||(t?pISO(t.c.limite).getDate():0),p.q);
    if(e.ym>ymHoy()){e.bloq='Es de un mes que aún no llega'}else if(e.fecha>hoy)e.fecha=hoy;
    if(emp==='no'||!emp){e.bloq=e.bloq||'Elige a qué cuenta va'}
    else if(t){const rep=repiteDe(t.c);e.t=t;
      e.inst=vivos('cuentas').filter(c=>(c.serie||c.id)===t.k&&ym(c.limite)===e.ym&&(rep!=='quincena'||!e.qm||(pISO(c.limite).getDate()<=15?1:2)===e.qm)).sort((a,b)=>a.limite.localeCompare(b.limite))[0]||null;
      e.dest=e.inst?e.inst.id:'crear:'+t.k+'|'+e.ym+(rep==='quincena'?'|'+(e.qm||(pISO(e.fecha).getDate()<=15?1:2)):'');
      if(e.inst){const ya=calc(e.inst).pagos.filter(z=>z.tipo!=='devolucion');if(ya.length){e.dup=true;e.notas.push('Ya tiene '+(ya.length===1?'un pago':ya.length+' pagos')+' en la app: '+ya.map(z=>fmt(z.valor)+' el '+fDia(z.fecha)).join(', '))}}}
    else e.dest='nueva:'+nk+'|'+e.ym;
    if(e.dest)(grupos[e.dest]=grupos[e.dest]||[]).push(e);items.push(e)}
  /* dos filas distintas del Excel que caen en la misma cuenta y mes: se avisa */
  Object.values(grupos).forEach(g=>{const ns=[...new Set(g.map(e=>e.nombre))];if(ns.length>1)g.forEach(e=>e.notas.push('Va a la misma cuenta y mes que '+listaNombres(ns.filter(n=>n!==e.nombre).map(n=>'«'+n+'»'))))});
  items.forEach(e=>{e.on=e.bloq?false:F.chk[e.key]!==undefined?F.chk[e.key]:!e.dup;
    /* ¿se puede repartir? solo si la cuenta es compartida (y no la paga siempre una sola persona) */
    const c=e.inst||(e.t&&e.t.c);e.repartible=personas().length>1&&(c?!!c.compartida&&!esUna(c)&&entreDe(c).length>1:e.emp==='nueva'&&F.nuevaComp!==false&&(F.nuevaEntre||personas().map(p=>p.id)).length>1);
    if(e.repartible&&e.modo==='medias'&&!e.parcial)e.notas.push(e.inst||e.t?'Compartido: los demás le deben su parte':'Compartido: se reparte entre '+listaNombres((F.nuevaEntre||personas().map(p=>p.id)).map(nombreDe)))});
  /* pago parcial (abono): la cuota queda con saldo. Su valor total: el de la cuota si ya existe; si se crea, el que digas,
     o el Valor de la fila del Excel, o el de la cuenta en la app */
  items.forEach(e=>{if(!e.parcial)return;const x=L.ent.find(z=>z.r===e.r&&z.pk===e.p.key);
    e.total=e.inst?+e.inst.valor||0:(+((F.tot||{})[e.key])||(x&&x.total>e.valor?x.total:0)||(e.t?+e.t.c.valor||0:0));
    const ya=e.inst?calc(e.inst).total:0;const saldo=r2(Math.max(0,e.total-ya-e.valor));
    e.notas.push(saldo>0?'Queda debiendo '+fmt(saldo)+' de '+fmt(e.total):'Con este abono la cuota de '+fmt(e.total)+' queda completa')});
  return{L,pers:L.pers,sel,items,series,anioFijo:L.anioFijo}}
function emparejarHoja(){const h=F.libro[F.hoja];const L=leerPagosHoja(h);F.per={};F.chk={};F.emp={};F.empIA={};F.empMano={};F.parc={};F.tot={};
  if(L.modo==='?')return L;
  /* de entrada: el último mes (o quincena) que tiene pagos */
  const conPagos=L.pers.filter(p=>p.n);const ult=conPagos[conPagos.length-1];if(ult)F.per[ult.key]=true;
  const nombres=[...new Set(L.ent.map(x=>x.nombre))];
  Object.assign(F.emp,emparejarLocal(nombres,seriesApp()));nombres.forEach(n=>{if(!F.emp[norm(n)])F.emp[norm(n)]='no'});
  return L}
function cargarHojaPagos(){const h=F.libro[F.hoja];F.mapL=null;F.mesMano={};F.voltear=F.voltearAuto=mesesEnFilas(h.rows);F.anio=+((/(19|20)\d{2}/.exec(h.name)||[])[0]||new Date().getFullYear());return emparejarHoja()}
async function iaEmparejar(){const L=leerPagosHoja(F.libro[F.hoja]);if(L.modo==='?')return;const series=seriesApp();if(!series.length)return;
  const faltan=[...new Set(L.ent.map(x=>x.nombre))].filter(n=>F.emp[norm(n)]==='no'&&!F.empMano[norm(n)]).slice(0,60);
  if(!faltan.length||!CFG.ia||!enNube())return;
  F.iaTrab=true;render();
  try{const j=await api('ia',{tarea:'emparejar',filas:faltan.map(n=>n.slice(0,60)),cuentas:series.slice(0,120).map(s=>s.nombre.slice(0,60))},{timeout:60000});
    const d=j.datos||{};let n=0;const usada=new Set(Object.values(F.emp));
    faltan.forEach((nom,i)=>{const v=d[i]??d[String(i)];if(typeof v!=='number'||v<0||v>=series.length)return;const k=series[v].k;if(F.empMano[norm(nom)]||usada.has(k))return;F.emp[norm(nom)]=k;F.empIA[norm(nom)]=1;usada.add(k);n++});
    toast(n?'La IA emparejó '+n+' cuenta'+(n===1?'':'s')+': revísalas.':'La IA no encontró más parejas. Elige a mano las que faltan.',6000)}
  catch(e){toast(e&&e.message==='tarea'?'La IA podrá emparejar cuando el Cerebro se ponga al día (lo hace solo). Por ahora elige a mano las que faltan.':iaError(e).replace(/[Ll]lena la cuenta a mano|llénala a mano/,'elige a mano las que faltan'),8000)}
  F.iaTrab=false;render()}
async function iaColumnasPagos(){const L=leerPagosHoja(F.libro[F.hoja]);const c=L.cols||{hi:0};const enc=L.enc||[];
  F.iaTrab=true;render();
  try{const j=await api('ia',{tarea:'columnasPagos',encabezados:enc,muestra:L.R.slice(c.hi+1,c.hi+6).map(r=>r.map(x=>String(x).slice(0,40)))},{timeout:60000});const d=j.datos||{};
    const ok=k=>typeof d[k]==='number'&&d[k]>=0&&d[k]<enc.length?d[k]:-1;
    F.mapL={hi:c.hi,cN:ok('cuenta'),cV:ok('valor'),cF:ok('fecha'),cW:ok('quien')};emparejarHoja();toast('La IA eligió las columnas: revísalas.')}
  catch(e){toast(e&&e.message==='tarea'?'La IA podrá leer esta hoja cuando el Cerebro se ponga al día (lo hace solo). Por ahora elige las columnas a mano.':iaError(e).replace(/[Ll]lena la cuenta a mano|llénala a mano/,'elige las columnas a mano'),8000)}
  F.iaTrab=false;render()}
/* el mes (y quincena) de cada columna, a mano: para títulos que la app no reconoce */
function columnasMes(L){const enc=L.encM||L.enc||[];const cn=L.cNm!==undefined?L.cNm:(L.cols||{}).cN;const act=Object.assign({},L.mesAct||{},F.mesMano||{});const y=+F.anio||new Date().getFullYear();
  const ops=[];for(let m=0;m<12;m++)for(const q of [0,1,2])ops.push([y+'-'+pad(m+1)+'|'+q,cap(MESES[m])+' '+y+(q?' · '+(q===1?'1.ª':'2.ª')+' quincena':'')]);
  return enc.map((h,c)=>[h,c]).filter(([h,c])=>c!==cn&&(h||act[c]!==undefined)).slice(0,40).map(([h,c])=>{const v=act[c]!==undefined?act[c]:'no';
    return`<div class="line" style="margin-top:6px"><span class="small" style="flex:1">${esc(h||'Columna '+(c+1))}</span><select class="in" style="width:60%;min-height:40px" data-mesm="${c}"><option value="no">— no es un mes —</option>${ops.map(([k,l])=>`<option value="${k}" ${v===k?'selected':''}>${l}</option>`).join('')}${v!=='no'&&!ops.some(o=>o[0]===v)?`<option value="${v}" selected>${esc(v.replace('|0','').replace('|1',' · 1.ª quincena').replace('|2',' · 2.ª quincena'))}</option>`:''}</select></div>`}).join('')}
function columnasPagos(L){const c=L.cols||{};const enc=L.enc||[];
  return[['cN','Cuenta o concepto'],['cV','Valor pagado'],['cF','Fecha del pago'],['cW','Quién pagó (opcional)']].map(([k,l])=>`<div class="line" style="margin-top:6px"><span class="small" style="flex:1">${l}</span><select class="in" style="width:55%;min-height:40px" data-mapl="${k}"><option value="-1">— no está —</option>${enc.map((h,i)=>`<option value="${i}" ${c[k]===i?'selected':''}>${esc(h)}</option>`).join('')}</select></div>`).join('')}
VISTAS.importarPagos=()=>{const pl=F.libro?planPagos():null;const ps=personas();
  const enApp=pl&&pl.items?[...new Set(pl.items.map(e=>e.nk))]:[];const marcados=pl&&pl.items?pl.items.filter(e=>e.on):[];const total=marcados.reduce((t,e)=>t+e.valor,0);
  const opcion=(nk,act)=>`<select class="in" style="min-height:40px" data-emp="${esc(nk)}"><option value="no" ${act==='no'?'selected':''}>— No importar —</option>${pl.series.map(s=>`<option value="${esc(s.k)}" ${act===s.k?'selected':''}>${esc(s.nombre)}</option>`).join('')}<option value="nueva" ${act==='nueva'?'selected':''}>＋ Crear cuenta nueva</option></select>`;
  return`${bar('Importar pagos desde Excel','#ajustes/excel')}<main>
  <div class="card"><b>1. Sube tu Excel</b><p class="hint">El que tiene una columna por mes (o por quincena) con lo que pagaste. Lo vacío, los 0 y los "---" se saltan, igual que la fila Total.</p>
   <button class="btn p sm" data-act="ipSubir">${F.archivo?'📄 '+esc(F.archivo)+' · cambiar':'Elegir archivo (.xlsx o .csv)'}</button>
   ${F.libro&&F.libro.length>1?`<label class="l" for="ipHoja">Hoja</label><select class="in" id="ipHoja">${F.libro.map((h,i)=>`<option value="${i}" ${i===F.hoja?'selected':''}>${esc(h.name)}</option>`).join('')}</select>`:''}
   ${F.libro?`${F.voltearAuto&&F.voltear?'<p class="hint">Volteé la tabla porque los meses venían en filas.</p>':''}<button class="btn o sm" data-act="ipVoltear" style="margin-top:8px">${F.voltear?'↺ Dejar la tabla como estaba':'⤾ Voltear la tabla (si los meses van en filas)'}</button>`:''}</div>
  ${pl&&pl.L.modo==='?'?`<div class="card"><b>2. ¿Dónde está cada dato?</b><p class="hint">No reconocí solo el diseño de esta hoja. Dime en qué columna está cada cosa${CFG.ia&&enNube()?' o deja que la IA las busque':''}: con eso tomo un pago por fila.</p>
   ${CFG.ia&&enNube()&&!F.iaTrab?`<button class="btn o sm" data-act="ipIACol">${I.ia} Que la IA busque las columnas</button>`:''}${F.iaTrab?'<p class="hint"><span class="spin"></span> La IA está leyendo la hoja…</p>':''}
   <p class="hint" style="margin-top:8px"><b>Si es un pago por fila:</b></p>${columnasPagos(pl.L)}
   <p class="hint" style="margin-top:12px"><b>Si es una columna por mes:</b> elige arriba la columna de la cuenta y aquí el mes de cada columna.</p>
   <div class="line" style="margin-top:6px"><label for="ipAnio" class="small" style="flex:1">Año</label><input class="in" id="ipAnio" type="number" inputmode="numeric" min="2000" max="2100" value="${esc(F.anio)}" style="width:110px"></div>${columnasMes(pl.L)}</div>`:''}
  ${pl&&pl.pers?`<div class="card"><b>2. ¿Qué meses traes?</b>
   ${pl.L.modo==='lista'?`<p class="hint">Un pago por fila: la fecha sale de «${esc(pl.L.enc[pl.L.cols.cF]||'')}».</p><details class="feat"><summary>Columnas reconocidas (puedes corregirlas)</summary>${columnasPagos(pl.L)}</details>`:pl.L.modo==='hoja'?`<p class="hint">Hoja de un solo mes: tomo lo que dice pagado.</p>`:`<details class="feat" ${F.mesAbierto?'open':''}><summary>Mes de cada columna (corrígelo si hace falta)</summary>${columnasMes(pl.L)}</details>`}
   ${pl.anioFijo?'':`<div class="line" style="margin-top:6px"><label for="ipAnio" class="small" style="flex:1">Año de estos meses</label><input class="in" id="ipAnio" type="number" inputmode="numeric" min="2000" max="2100" value="${esc(F.anio)}" style="width:110px"></div>`}
   <div class="pills" style="flex-wrap:wrap">${pl.pers.map(p=>`<button class="pill ${F.per[p.key]?'on':''}" data-act="ipPer" data-k="${p.key}" ${p.n?'':'disabled'} aria-pressed="${!!F.per[p.key]}">${esc(perNombre(p))} · ${p.n}</button>`).join('')}</div>
   <p class="hint">El número es cuántos pagos tiene. Los meses sin pagos no se pueden elegir.</p>
   ${ps.length>1?`<span class="l" style="margin:8px 0 0">¿Quién hizo estos pagos?${pl.L.cols&&pl.L.cols.cW>=0?' <span class="small">(si la fila dice quién, se usa eso)</span>':''}</span><div class="pills">${ps.map(p=>`<button class="pill ${(F.quien||yo().id)===p.id?'on':''}" data-act="ipQuien" data-p="${p.id}">${esc(p.nombre)}${p.id===yo().id?' (tú)':''}</button>`).join('')}</div>`:''}
   ${ps.length>1?`<span class="l" style="margin:8px 0 0">¿Cómo quedan estos pagos?</span><div class="pills">${[['solo','Solo de quien pagó'],['medias','Compartidos']].map(([k,l])=>`<button class="pill ${(F.modoDef||'solo')===k?'on':''}" data-act="ipModo" data-m="${k}" aria-pressed="${(F.modoDef||'solo')===k}">${l}</button>`).join('')}</div>
   <p class="hint">${(F.modoDef||'solo')==='medias'?'<b>Compartidos</b>: quien pagó puso todo y los demás de la cuenta le deben su parte, como "Pago completo a medias".':'<b>Solo de quien pagó</b>: lo asumió todo y nadie le debe nada, como "Pago completo".'} En la revisión puedes cambiarlo pago por pago. Las cuentas "Solo mía" siempre quedan solo de su dueño.</p>`:'<p class="hint">Quedan como <b>pago completo</b>.</p>'}
   <p class="hint">Si alguno fue solo un abono, márcalo en la revisión y la cuota queda con su saldo.</p></div>`:''}
  ${pl&&pl.items&&pl.sel.length?`<div class="card"><b>3. Revisa y empareja con tus cuentas</b>
   ${F.iaTrab?'<p class="hint"><span class="spin"></span> La IA está emparejando las cuentas…</p>':''}
   ${!pl.series.length?'<p class="hint">Aún no tienes cuentas en la app. Lo mejor es agregarlas primero con <a href="#importar" style="color:var(--brand);font-weight:600">Importar cuentas desde Excel</a> (con este mismo archivo) y volver aquí.</p>':''}
   ${enApp.map(nk=>{const es=pl.items.filter(e=>e.nk===nk);const e0=es[0];
     return`<div style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px"><div class="line" style="gap:8px;align-items:center"><b style="flex:1">${esc(e0.nombre)}</b>${F.empIA[nk]?'<span class="chip k-acerca">IA</span>':''}</div>
      <div class="line" style="margin-top:4px;gap:8px;align-items:center"><span class="small">va a</span><span style="flex:1">${opcion(nk,e0.emp)}</span></div>
      ${e0.emp==='nueva'?`<p class="hint">Se crea "${esc(e0.nombre)}" solo como historial (no se repite). Si la sigues pagando, agrégala con Importar cuentas.</p>`:''}
      ${es.map(e=>`<label class="check"><input type="checkbox" data-ip="${e.key}" ${e.on?'checked':''} ${e.bloq?'disabled':''}><span style="flex:1"><b>${fmt(e.valor)}</b> · ${esc(perNombre(e.p))}<br><span class="small">${e.bloq?'<span style="color:var(--bt)">'+esc(e.bloq)+'</span>':'Pagado el '+fDiaA(e.fecha)+(e.t&&!e.inst?' · se crea la cuota de '+MESES[+e.ym.slice(5)-1]:'')}${e.notas.map(n=>'<br><b style="color:var(--wt)">'+esc(n)+'</b>').join('')}</span></span></label>
       ${e.on?`<div style="margin:-2px 0 6px 34px">${e.repartible&&!e.parcial?`<div class="line" style="gap:6px;align-items:center"><span class="small" style="flex:1">Este pago</span><select class="in" data-modo="${e.key}" style="width:62%;min-height:38px"><option value="solo" ${e.modo!=='medias'?'selected':''}>Solo de quien pagó</option><option value="medias" ${e.modo==='medias'?'selected':''}>Compartido (le deben su parte)</option></select></div>`:''}<label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-parc="${e.key}" ${e.parcial?'checked':''}> Fue un abono (no pagó todo)</label>
        ${e.parcial&&!e.inst?`<div class="line" style="gap:6px;align-items:center"><label class="small" for="tot-${esc(e.key)}" style="flex:1">Valor total de la cuota</label><input class="in" id="tot-${esc(e.key)}" inputmode="numeric" data-tot="${e.key}" value="${e.total?esc(fmtIn(e.total)):''}" style="width:45%;min-height:38px"></div>`:''}</div>`:''}`).join('')}</div>`}).join('')||'<p class="hint">Los meses elegidos no tienen pagos.</p>'}
   ${pl.series.length&&pl.items.some(e=>e.emp==='no')?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${CFG.ia&&enNube()&&!F.iaTrab?`<button class="btn o sm" data-act="ipIA">${I.ia} Emparejar con IA</button>`:''}<button class="btn o sm" data-act="ipNuevas">Crear las que faltan</button></div>`:''}
   ${pl.items.some(e=>e.emp==='nueva')&&ps.length>1?`<div class="line" style="margin-top:10px"><label for="ipComp" class="small" style="flex:1">Las cuentas nuevas son</label><select class="in" id="ipComp" style="width:auto"><option value="1" ${F.nuevaComp!==false?'selected':''}>Compartidas</option><option value="0" ${F.nuevaComp===false?'selected':''}>Solo mías</option></select></div>
   ${F.nuevaComp!==false&&ps.length>2?`<span class="l" style="margin:6px 0 0">¿Con quién se comparten?</span><div class="pills">${ps.map(p=>{const on=(F.nuevaEntre||ps.map(x=>x.id)).includes(p.id);return`<button class="pill ${on?'on':''}" data-act="ipEntre" data-p="${p.id}" aria-pressed="${on}" ${p.id===yo().id?'disabled':''}>${esc(p.nombre)}${p.id===yo().id?' (tú)':''}</button>`}).join('')}</div>`:''}`:''}
   <button class="btn p" data-act="ipGuardar" style="margin-top:12px" ${marcados.length?'':'disabled'}>Guardar ${marcados.length} pago${marcados.length===1?'':'s'}${marcados.length?' · '+fmt(total):''}</button></div>`:''}
  </main>`};
POST.importarPagos=()=>{const h=$('#ipHoja');if(h)h.onchange=()=>{F.hoja=+h.value;cargarHojaPagos();render()};
  const y=$('#ipAnio');if(y)y.onchange=()=>{const v=+y.value;if(v>=2000&&v<=2100){F.anio=v;const per=F.per;emparejarHoja();F.per=per;render()}};
  const c=$('#ipComp');if(c)c.onchange=()=>{F.nuevaComp=c.value==='1';render()};
  document.querySelectorAll('[data-modo]').forEach(x=>x.onchange=()=>{F.modoP=F.modoP||{};F.modoP[x.dataset.modo]=x.value;render()});
  document.querySelectorAll('[data-mesm]').forEach(x=>x.onchange=()=>{F.mesMano=F.mesMano||{};F.mesMano[x.dataset.mesm]=x.value;F.mesAbierto=true;emparejarHoja();render()});
  document.querySelectorAll('[data-parc]').forEach(x=>x.onchange=()=>{F.parc[x.dataset.parc]=x.checked;render()});
  document.querySelectorAll('[data-tot]').forEach(x=>x.onchange=()=>{F.tot[x.dataset.tot]=money(x.value);render()});
  document.querySelectorAll('[data-mapl]').forEach(x=>x.onchange=()=>{const L=leerPagosHoja(F.libro[F.hoja]);F.mapL=Object.assign({hi:0,cN:-1,cV:-1,cF:-1,cW:-1},L.cols||{},F.mapL||{});F.mapL[x.dataset.mapl]=+x.value;emparejarHoja();render()});
  document.querySelectorAll('[data-emp]').forEach(s=>s.onchange=()=>{F.emp[s.dataset.emp]=s.value;F.empMano[s.dataset.emp]=1;delete F.empIA[s.dataset.emp];render()});
  document.querySelectorAll('[data-ip]').forEach(x=>x.onchange=()=>{F.chk[x.dataset.ip]=x.checked;render()})};
ACT.ipSubir=async()=>{const f=await pedirArchivo('.xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv');if(!f)return;
  let libro;try{libro=await Excel.readBookFile(f)}catch(e){return toast(e.message==='xls'?'Ese archivo es de Excel antiguo (.xls). Guárdalo como .xlsx e intenta otra vez.':'No se pudo leer el archivo.')}
  if(!libro.some(h=>h.rows.some(r=>r.some(c=>!vacia(c)))))return toast('El archivo está vacío.');
  F.archivo=f.name;F.libro=libro;F.hoja=hojaInicial(libro);F.quien=yo().id;cargarHojaPagos();render();
  const pl=planPagos();if(pl&&pl.items&&Object.values(F.emp).includes('no'))iaEmparejar()};
ACT.ipPer=a=>{F.per[a.dataset.k]=!F.per[a.dataset.k];render()};
ACT.ipQuien=a=>{F.quien=a.dataset.p;render()};
ACT.ipIA=()=>iaEmparejar();
ACT.ipModo=a=>{F.modoDef=a.dataset.m;F.modoP={};render()};
ACT.ipEntre=a=>{const ids=personas().map(p=>p.id);let e=F.nuevaEntre||ids.slice();e=e.includes(a.dataset.p)?e.filter(x=>x!==a.dataset.p):e.concat(a.dataset.p);if(!e.includes(yo().id))e.push(yo().id);F.nuevaEntre=ids.filter(x=>e.includes(x));render()};
ACT.ipVoltear=()=>{F.voltear=!F.voltear;F.voltearAuto=false;F.mesMano={};F.mapL=null;emparejarHoja();render()};
ACT.ipIACol=()=>iaColumnasPagos();
ACT.ipNuevas=()=>{const pl=planPagos();pl.items.forEach(e=>{if(e.emp==='no'){F.emp[e.nk]='nueva';F.empMano[e.nk]=1}});render()};
ACT.ipGuardar=async a=>{const pl=planPagos();if(!pl||!pl.items)return;const es=pl.items.filter(e=>e.on);if(!es.length)return;
  if(!(await confirmar('¿Guardar '+es.length+' pago'+(es.length===1?'':'s')+'?',`Suman ${fmt(es.reduce((t,e)=>t+e.valor,0))}. Quedan como pagos completos en el historial de cada cuenta.`,'Guardar')))return;
  a.disabled=true;const quien=F.quien||yo().id;const ps=personas().map(p=>p.id);
  /* 1) las cuotas que faltan (o las cuentas nuevas), con el valor que se pagó ese mes */
  const destinos={};const series={};
  for(const e of es){if(destinos[e.dest])continue;const g=es.filter(x=>x.dest===e.dest);const suma=Math.max(g.reduce((t,x)=>t+x.valor,0),...g.filter(x=>x.parcial).map(x=>+x.total||0));const fecha=g.map(x=>x.fecha).sort()[0];
    if(e.inst){destinos[e.dest]=e.inst;continue}
    let c;
    if(e.t){const t=e.t.c,rep=repiteDe(t);const serie=t.serie||t.id;let id=serie+'-'+(rep==='quincena'?fecha:e.ym);if(porId('cuentas',id))id+='-'+uid().slice(0,4);
      c=Object.assign({},t,{id,serie,limite:fecha,corte:'',valor:suma,creadoPor:yo().id,creada:Date.now(),importada:true});delete c.borrado;delete c.cuota;delete c.cuotas;delete c.mod;
      if(rep==='quincena'){c.quincena=pISO(fecha).getDate()<=15?1:2;c.diaQ=t.diaQ||diaAncla(t)}}
    else{const serie=series[e.nk]||(series[e.nk]=uid());const comp=ps.length<2||F.nuevaComp!==false;
      c={id:serie+'-'+e.ym,serie,nombre:e.nombre,valor:suma,limite:fecha,corte:'',compartida:comp,division:comp?{tipo:'mitad'}:null,entre:comp?(F.nuevaEntre&&ps.length>2?ps.filter(x=>F.nuevaEntre.includes(x)):ps.slice()):undefined,duenio:comp?null:yo().id,
        periodo:e.qf?'quincenal':'mensual',quincena:e.qf||null,categoria:'Otros',link:'',repite:'no',recurrente:false,nota:'Traída de Excel',creadoPor:yo().id,creada:Date.now(),importada:true,recordar:{d3:false,d1:false,dia:false,vence:false}};
      if(porId('cuentas',c.id))c.id+='-'+uid().slice(0,4)}
    guardar('cuentas',c,{silencio:true});destinos[e.dest]=c}
  /* 2) los pagos */
  let n=0,nm=0;const meses=new Set();
  for(const e of es){const c=destinos[e.dest];if(!c)continue;const una=esUna(c),comp=c.compartida&&!una,en=entreDe(c);
    const qq=e.pid||quien;const pid=!c.compartida?c.duenio:una?c.division.quien:en.includes(qq)?qq:en.includes(yo().id)?yo().id:en[0]||yo().id;
    /* compartido = "Pago completo a medias": lo que puso de más quien pagó queda como deuda de cada uno de los demás, hasta su parte */
    const medias=comp&&!e.parcial&&e.modo==='medias'&&en.length>1;let deudas=[];
    if(medias){const x=calc(c);const rem=id=>r2(Math.max(0,parte(c,id)-(x.ap[id]||0)));let resto=r2(Math.max(0,e.valor-rem(pid)));
      en.filter(id=>id!==pid).forEach(id=>{const d=r2(Math.min(rem(id),resto));resto=r2(resto-d);if(d>0)deudas.push({de:id,para:pid,valor:d})});nm++}
    guardar('pagos',{id:uid(),cuentaId:c.id,pid,tipo:e.parcial?(comp?'aporte':'individual'):medias?'medias':(comp?'completo':'individual'),valor:e.valor,fecha:e.fecha,deuda:deudas[0]||null,deudas:deudas.length?deudas:undefined,creadoPor:yo().id,creada:Date.now(),importado:true},{silencio:true});n++;meses.add(perNombre(e.p).replace(/ · .*/,'').toLowerCase())}
  if(n&&enNube())guardar('avisos',{id:uid(),tipo:'cuenta',pid:yo().id,cuentaId:'',t1:`${T(yo().id)} importó ${n} pago${n===1?'':'s'} desde Excel`,t2:'De '+listaNombres([...meses])+'. '+(nm?(nm===n?'Todos son compartidos':nm+' son compartidos')+': cada uno debe su parte. ':'')+'Quedan en el historial de cada cuenta.',tag:'Pagos importados',fecha:Date.now()},{silencio:true});
  programarSync();asegurarRecurrentes();toast(n+' pago'+(n===1?'':'s')+' guardado'+(n===1?'':'s'));ir('#inicio')};

/* =================== RESPALDO =================== */
ACT.respaldo=async()=>{const conRec=await confirmar('Copia de seguridad','¿Incluir también los archivos de los recibos? (el archivo queda más pesado)','Sí, con recibos');
  toast('Preparando la copia…');/* la copia lleva solo lo que tú ves: nada de las cuentas "Solo mía" de la otra persona */
  const fil=col=>(DB[col]||[]).filter(r=>col==='cuentas'?puedoVer(r):col==='avisos'?avisoDeCuentaVisible(r):pagoVisible(r));
  const data={app:'cuentas-claras',version:VERSION,fecha:new Date().toISOString(),hogar:DB.hogar,cuentas:fil('cuentas'),pagos:fil('pagos'),recibos:fil('recibos'),avisos:fil('avisos'),archivos:{}};
  if(conRec)for(const r of vivos('recibos').filter(pagoVisible)){const b=await idb.get(r.id).catch(()=>null);if(b)data.archivos[r.id]=await blobToB64(b)}
  descargar(new Blob([JSON.stringify(data)],{type:'application/json'}),`Copia Cuentas Claras ${hoyISO()}.json`);store.set('cc-lastbk',Date.now());store.del('cc-bksnooze');toast('Copia descargada');refrescar()};
ACT.restaurar=async()=>{const f=await pedirArchivo('.json,application/json');if(!f)return;let d;try{d=JSON.parse(await f.text())}catch(e){return toast('El archivo no es una copia válida.')}
  if(!d||d.app!=='cuentas-claras')return toast('El archivo no es una copia de Cuentas Claras.');
  if(!(await confirmar('¿Restaurar la copia?',`Copia del ${new Date(d.fecha).toLocaleDateString('es-CO')} con ${d.cuentas.filter(c=>!c.borrado).length} cuentas. Se juntan con las de ahora (si una cuenta está en las dos, queda la más reciente).`,'Restaurar')))return;
  const mapP={};(d.hogar.personas||[]).forEach((p,i)=>{const q=personas()[i];if(q)mapP[p.id]=q.id});const mp=id=>mapP[id]||id;
  const fix=r=>{const o=JSON.parse(JSON.stringify(r));['pid','creadoPor','duenio','para','archPor'].forEach(k=>{if(o[k])o[k]=mp(o[k])});if(o.archQuitada){const n={};Object.keys(o.archQuitada).forEach(k=>n[mp(k)]=o.archQuitada[k]);o.archQuitada=n}if(o.deuda){o.deuda.de=mp(o.deuda.de);o.deuda.para=mp(o.deuda.para)}(o.deudas||[]).forEach(d=>{d.de=mp(d.de);d.para=mp(d.para)});['vistoPor','entre','para','ocultos'].forEach(k=>{if(Array.isArray(o[k]))o[k]=o[k].map(mp)});
    if(o.division){if(o.division.quien)o.division.quien=mp(o.division.quien);if(o.division.por){const n={};Object.keys(o.division.por).forEach(k=>n[mp(k)]=o.division.por[k]);o.division.por=n}}return o};
  let n=0;for(const col of COLS){for(const r of d[col]||[]){const o=fix(r);const cur=porId(col,o.id);if(!cur||o.mod>cur.mod){guardar(col,o,{silencio:true});const m=porId(col,o.id);m.mod=o.mod;n++}}}
  saveDB();for(const [id,b64] of Object.entries(d.archivos||{})){const r=porId('recibos',id);if(r)await idb.set(id,b64ToBlob(b64,r.mime))}
  programarSync();toast('Copia restaurada ('+n+' registros)');ir('#inicio')};
ACT.bajarRecibos=async a=>{const cc=a&&a.dataset&&a.dataset.c?porId('cuentas',a.dataset.c):null;const rs=(a&&a.dataset&&a.dataset.arch&&cc?recibosArch(cc):vivos('recibos')).filter(r=>(!cc||r.cuentaId===cc.id)&&pagoVisible(r));if(!rs.length)return toast('Aún no hay recibos.');toast('Preparando los recibos…',6000);const files=[];const usados={};
  for(const r of rs){const b=await archivoDe(r).catch(()=>null);if(!b)continue;const c=porId('cuentas',r.cuentaId)||{nombre:'cuenta'};let n=`${r.fecha} ${c.nombre} - ${nombreDe(r.pid)}`.replace(/[\\/:*?"<>|]/g,'-');const ext=(r.nombre.match(/\.[a-z0-9]{2,4}$/i)||[''])[0]||(/pdf/.test(r.mime)?'.pdf':'.jpg');let k=n,i=2;while(usados[k+ext])k=n+' ('+(i++)+')';usados[k+ext]=1;files.push({name:k+ext,data:new Uint8Array(await b.arrayBuffer())})}
  if(!files.length)return toast('Los recibos aún no están en este celular.');
  if(window.guardarVarios){if(!(await guardarVarios(files)))toast('No se pudieron guardar los recibos.');return} /* APK: cada comprobante suelto, sin zip */
  descargar(Excel.zip(files),`Recibos ${cc?cc.nombre.replace(/[\\/:*?"<>|]/g,'-')+' ':'Cuentas Claras '}${hoyISO()}.zip`);toast(files.length+' recibos descargados')};

/* =================== ARRANQUE =================== */
/* apertura: arranca cuando la app ya se ve, se salta tocando, ~2,7 s (como Kernel soft) */
function apertura(){const sp=$('#splash');if(!sp)return;let fuera=false,t=0,arrancada=false;const quitar=()=>{if(fuera)return;fuera=true;clearTimeout(t);sp.classList.add('out');setTimeout(()=>sp.remove(),480)};
  sp.addEventListener('pointerdown',quitar);
  const arrancar=()=>{if(arrancada||fuera)return;arrancada=true;sp.classList.add('go');t=setTimeout(quitar,matchMedia('(prefers-reduced-motion: reduce)').matches?600:2700)};
  const lista=()=>setTimeout(()=>{if(document.visibilityState==='visible')arrancar();else document.addEventListener('visibilitychange',function f(){if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',f);arrancar()}})},120);
  if(document.readyState==='complete')lista();else addEventListener('load',lista,{once:true});setTimeout(arrancar,6000)}
async function iniciar(){
  apertura();
  aplicarTema();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(CFG.tema==='auto')aplicarTema()});
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});
    navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.ccGo)ir(e.data.ccGo)})}
  const q=new URLSearchParams(location.search);
  if(q.get('compartido')&&SES&&DB){history.replaceState(null,'',location.pathname+'#elegir')}
  if(q.get('go')){history.replaceState(null,'',location.pathname+q.get('go'))}
  if(q.get('invitar')){const cod=codigoDeQR(location.href);history.replaceState(null,'',location.pathname+(SES?'#inicio':'#invitado'));if(!SES){codigoPendiente=cod}else toast('Ya tienes la sesión iniciada.')}
  if(DB){asegurarRecurrentes();depurarAvisos()}
  /* si la app se recargó mientras estabas afuera (p. ej. al instalarse una actualización), el PIN se pide igual que siempre */
  {const oc=+sessionStorage.getItem('cc-oculto')||0;if(oc&&Date.now()-oc>3*60e3)sessionStorage.removeItem('cc-ok');if(!document.hidden)sessionStorage.removeItem('cc-oculto')}
  render();bloquear();
  if(SES&&DB){sincronizar();revisarRecordatorios();setInterval(()=>{sincronizar();revisarRecordatorios()},60e3)}
  setTimeout(revisarVersionWeb,15000);setInterval(revisarVersionWeb,30*60e3);
  addEventListener('online',()=>{pintarSync();sincronizar()});addEventListener('offline',pintarSync);setInterval(pintarSync,2000);}
iniciar();
