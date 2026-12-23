/* Cuentas Claras · capa del APK (Capacitor). En el navegador no hace nada.
   Se carga después de core.js y antes de app.js. Es como un adaptador de enchufe:
   la app web sigue igual y aquí se conecta a la huella, avisos, archivos y "Compartir" de Android. */
const NATIVO=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
if(NATIVO){(()=>{
const P=Capacitor.Plugins,SITIO='https://jessfenix87.github.io/cuentas-claras/',VERDE='#17604A',CANAL='cc-avisos';
document.documentElement.classList.add('nativo');
/* barra de estado: texto claro sobre la franja verde (si el APK trae el plugin StatusBar; si no, solo queda la franja) */
try{const SB=P.StatusBar;if(SB){SB.setStyle({style:'DARK'}).catch(()=>{});SB.setBackgroundColor&&SB.setBackgroundColor({color:VERDE}).catch(()=>{})}}catch(e){}
const conPush=/\bCCPush\b/.test(navigator.userAgent)&&!!P.PushNotifications;
const b64de=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
const num=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)%2000000000||1};
const pad2=n=>String(n).padStart(2,'0');
const limpio=n=>String(n||'archivo').replace(/[\\/:*?"<>|]+/g,'_');
const aviso=t=>{try{toast(t)}catch(e){}};
/* addListener de Capacitor (sin @capacitor/core) devuelve {remove}, no una promesa: nunca encadenar .catch */
const oir=(pl,ev,fn)=>{try{if(pl&&pl.addListener)pl.addListener(ev,fn)}catch(e){}};

/* sin service worker: la app ya viene guardada dentro del APK */
const swNo={register:()=>Promise.reject(new Error('APK')),addEventListener(){},removeEventListener(){},getRegistrations:()=>Promise.resolve([]),get ready(){return Promise.reject(new Error('APK'))},controller:null};
try{Object.defineProperty(navigator,'serviceWorker',{configurable:true,value:swNo})}catch(e){}

/* ---------- notificaciones del teléfono ---------- */
const canal=P.LocalNotifications.createChannel({id:CANAL,name:'Avisos de Cuentas Claras',description:'Pagos de la otra persona y fechas de pago',importance:4,visibility:1,vibration:true,lights:true,lightColor:'#E7B53C'}).catch(()=>{});
function Notificacion(titulo,o){o=o||{};enviarAviso(titulo,o.body||'',o.tag,o.data&&o.data.go)}
Notificacion.permission='default';
Notificacion.requestPermission=async()=>{try{const r=await P.LocalNotifications.requestPermissions();Notificacion.permission=r.display==='granted'?'granted':r.display==='denied'?'denied':'default'}catch(e){}return Notificacion.permission};
window.Notification=Notificacion;
/* el permiso se conoce un instante después de abrir: apenas se sabe, se programan los recordatorios.
   Antes la primera revisión llegaba antes del permiso y la siguiente a los 60 s: si cerrabas la app antes, no quedaba nada programado. */
P.LocalNotifications.checkPermissions().then(r=>{Notificacion.permission=r.display==='granted'?'granted':r.display==='denied'?'denied':'default';
  if(Notificacion.permission==='granted')setTimeout(()=>{try{revisarRecordatorios()}catch(e){}},300)}).catch(()=>{});
/* alarmas exactas (Android 12+): si están permitidas, los recordatorios suenan a la hora; si no, se programan
   "aproximadas" en vez de abrir cada vez la pantalla de Ajustes de Android (lo que hacía el plugin) */
let exacta=null;
const revisarExacta=async()=>{try{if(P.LocalNotifications.checkExactNotificationSetting){const r=await P.LocalNotifications.checkExactNotificationSetting();exacta=r&&r.exact_alarm==='granted'}}catch(e){}return exacta};
revisarExacta();
const conExacta=(n,programada)=>{if(exacta!==null)n.isExactNotification=!!programada&&exacta;return n};
async function enviarAviso(titulo,cuerpo,tag,go,cuando){await canal;
  const n={id:tag?num(tag):(Date.now()%1000000)+1,title:titulo,body:String(cuerpo).split('\n')[0],largeBody:cuerpo,extra:go?{go}:null,channelId:CANAL,smallIcon:'ic_stat_cc',iconColor:VERDE};
  if(cuando)n.schedule={at:new Date(cuando),allowWhileIdle:true};conExacta(n,!!cuando);
  return P.LocalNotifications.schedule({notifications:[n]})}
window.notificar=async(titulo,cuerpo,data={})=>{if(Notificacion.permission!=='granted')return;
  if(conPush&&store.get('cc-push-on')&&data.aviso)return; /* el aviso del otro ya llegó por push */
  try{await enviarAviso(titulo,cuerpo,data.tag,data.go)}catch(e){}};
oir(P.LocalNotifications,'localNotificationActionPerformed',a=>{const go=a&&a.notification&&a.notification.extra&&a.notification.extra.go;if(go)setTimeout(()=>{try{ir(go)}catch(e){location.hash=go}},document.getElementById('lock')&&!document.getElementById('lock').hidden?1500:300)});

/* avisos push (Firebase): solo si el APK se compiló con google-services.json (lo marca el agente "CCPush") */
if(conPush){
  oir(P.PushNotifications,'registration',async t=>{try{const j=await api('registrarPush',{push:t.value,activo:CFG.notifOtro!==false,ediciones:CFG.notifEdit!==false});store.set('cc-push-on',!!(j&&j.push));store.set('cc-push-cel',j&&j.celulares);store.set('cc-push-reg',Date.now())}catch(e){}});
  oir(P.PushNotifications,'pushNotificationReceived',n=>{const d=n.data||{};enviarAviso(n.title||'Cuentas Claras',n.body||'',null,d.go);try{sincronizar()}catch(e){}});
  oir(P.PushNotifications,'pushNotificationActionPerformed',a=>{const go=a&&a.notification&&a.notification.data&&a.notification.data.go;if(go)setTimeout(()=>{try{ir(go)}catch(e){location.hash=go}},1500)});
}
const registrarPush=(forzar)=>{if(!conPush||!enNube()||Notificacion.permission!=='granted')return;
  const otroOn=CFG.notifOtro!==false,edOn=CFG.notifEdit!==false;if(store.get('cc-push-otro')!==otroOn||store.get('cc-push-ed')!==edOn){store.set('cc-push-otro',otroOn);store.set('cc-push-ed',edOn);forzar=true}
  if(!forzar&&Date.now()-(+store.get('cc-push-reg')||0)<12*3600e3)return;P.PushNotifications.register().catch(()=>{})};
/* estado de los avisos con la app cerrada, para Ajustes › Notificaciones */
window.estadoAvisosApk=async()=>({apk:true,push:conPush,permiso:Notificacion.permission,exacta:await revisarExacta(),cerebro:store.get('cc-push-on'),registro:+store.get('cc-push-reg')||0,celulares:store.get('cc-push-cel'),programados:(store.get('cc-rec-ids')||[]).length,prox:store.get('cc-rec-prox')});
window.permitirAlarmasExactas=async()=>{try{await P.LocalNotifications.changeExactNotificationSetting();await revisarExacta();firmaRec='';revisarRecordatorios()}catch(e){}return exacta};
window.registrarPushYa=()=>registrarPush(true);
const pedirPermiso=Notificacion.requestPermission;
Notificacion.requestPermission=async()=>{const p=await pedirPermiso();if(p==='granted')setTimeout(()=>registrarPush(true),500);return p};
setTimeout(()=>registrarPush(),4000);setInterval(()=>registrarPush(),60e3);
oir(P.App,'resume',()=>registrarPush());
/* al salir de la app se dejan programados los recordatorios con lo último (por si algo cambió mientras la usabas) */
oir(P.App,'pause',()=>{try{revisarRecordatorios()}catch(e){}});

/* recordatorios de fechas: se dejan programados en Android, así suenan con la app cerrada */
let firmaRec='';
window.revisarRecordatorios=async()=>{try{
  if(!DB||Notificacion.permission!=='granted')return;await revisarExacta();
  const ahora=Date.now(),hoy=hoyISO(),env=store.get('cc-rec-env')||{},lista=[];
  if(CFG.notifRec)vivos('cuentas').forEach(c=>{if(!c.limite)return;if(!esDeCuenta(c,yo().id))return;const x=calc(c);if(x.completo)return;
    const r=recordarDe(c),f=x.falta[yo().id],cuerpo=(f?'Te faltan '+fmt(f):'Valor '+fmt(c.valor))+' · pagar hasta '+fDia(c.limite);
    const en=d=>{const t=new Date(c.limite+'T00:00:00');t.setDate(t.getDate()+d);t.setHours(CFG.hora,0,0,0);return t};
    const poner=(d,clave,titulo)=>{const t=en(d),dia=t.toISOString().slice(0,10),k=c.id+':'+clave+(clave==='vence'?':'+dia:'');
      let at=+t;if(at<=ahora){if(dias(hoy,c.limite)!==-d||new Date().getHours()>=21||env[k])return;at=ahora+5000}
      lista.push({id:num(k),k,titulo,cuerpo,at,go:'#detalle/'+c.id})};
    if(r.d3)poner(-3,'d3',textoRecordatorio(c,'d3'));
    if(r.d1)poner(-1,'d1',textoRecordatorio(c,'d1'));
    if(r.dia)poner(0,'dia',textoRecordatorio(c,'dia'));
    /* vencida: a los 1, 3 y 7 días y luego cada semana, sin llenar el celular de avisos */
    if(r.vence)VENCIDA_DIAS.forEach(d=>poner(d,'vence',textoRecordatorio(c,'vence',d)))});
  const firma=JSON.stringify([exacta,lista.map(n=>[n.id,n.at,n.cuerpo])]);if(firma===firmaRec)return;firmaRec=firma;
  const antes=store.get('cc-rec-ids')||[];if(antes.length)await P.LocalNotifications.cancel({notifications:antes.map(id=>({id}))}).catch(()=>{});
  if(lista.length){await canal;await P.LocalNotifications.schedule({notifications:lista.map(n=>conExacta({id:n.id,title:n.titulo,body:n.cuerpo,schedule:{at:new Date(n.at),allowWhileIdle:true},extra:{go:n.go},channelId:CANAL,smallIcon:'ic_stat_cc',iconColor:VERDE},true))})}
  lista.forEach(n=>{env[n.k]=env[n.k]||Date.now()});podarRecEnv(env);store.set('cc-rec-env',env);store.set('cc-rec-ids',lista.map(n=>n.id));
  const prox=lista.filter(n=>n.at>ahora).sort((a,b)=>a.at-b.at)[0];store.set('cc-rec-prox',prox?{at:prox.at,t:prox.titulo}:null);
}catch(e){}};

/* ---------- huella del teléfono (en vez de la del navegador) ---------- */
const huellaOk=async()=>{try{return!!(await P.NativeBiometric.isAvailable({useFallback:false})).isAvailable}catch(e){return false}};
const pedir=()=>P.NativeBiometric.verifyIdentity({title:'Cuentas Claras',subtitle:'Desbloquear la app',negativeButtonText:'Usar PIN',maxAttempts:5});
window.PublicKeyCredential={isUserVerifyingPlatformAuthenticatorAvailable:huellaOk};
try{Object.defineProperty(navigator,'credentials',{configurable:true,value:{create:async()=>{await pedir();return{rawId:new Uint8Array([99,99]).buffer}},get:async()=>{await pedir();return{}}}})}catch(e){}

/* ---------- compartir y guardar archivos ---------- */
const aCache=async(blob,nombre)=>{const p='compartir/'+limpio(nombre);await P.Filesystem.writeFile({path:p,data:await b64de(blob),directory:'CACHE',recursive:true});return(await P.Filesystem.getUri({path:p,directory:'CACHE'})).uri};
navigator.canShare=()=>true;
navigator.share=async d=>{d=d||{};const files=[];for(const f of d.files||[])files.push(await aCache(f,f.name));
  try{await P.Share.share({title:d.title,text:d.text,url:d.url,files:files.length?files:undefined,dialogTitle:'Compartir'})}
  catch(e){if(/cancel/i.test(String(e&&e.message)))throw new DOMException('Cancelado','AbortError');throw e}};
/* descargar(): Documentos › Cuentas Claras; si no se puede, el menú de compartir */
/* descargar(): Descargas › Cuentas Claras (la carpeta que todos los celulares muestran); si no, Documentos; si no, compartir.
   Se revisa que el archivo quedó escrito antes de decir "Guardado". */
const DESTINOS=[['EXTERNAL_STORAGE','Download/Cuentas Claras/','Descargas › Cuentas Claras'],['DOCUMENTS','Cuentas Claras/','Documentos › Cuentas Claras']];
const conHora=n=>{const i=n.lastIndexOf('.'),h=new Date(),t=' '+pad2(h.getHours())+'-'+pad2(h.getMinutes())+'-'+pad2(h.getSeconds());return i>0?n.slice(0,i)+t+n.slice(i):n+t};
/* escribe un archivo y comprueba que quedó; devuelve {uri,donde,n} o null */
async function escribir(data,nombre,desde=0){
  for(let d=desde;d<DESTINOS.length;d++){const [directory,base,donde]=DESTINOS[d];
    for(const n of [nombre,conHora(nombre)]){try{
      const r=await P.Filesystem.writeFile({path:base+n,data,directory,recursive:true});
      const st=await P.Filesystem.stat({path:base+n,directory});if(!(+st.size>0))throw new Error('vacío');
      return{uri:r.uri||st.uri,donde,n,d}}catch(e){}}}
  return null}
const compartirUris=uris=>P.Share.share({files:uris,dialogTitle:'Abrir o compartir'}).catch(()=>{});
async function guardarArchivo(blob,nombre){nombre=limpio(nombre);
  const r=await escribir(await b64de(blob),nombre);
  if(r){try{toast('Guardado en '+r.donde+': '+r.n,8000,{texto:'Compartir',fn:()=>compartirUris([r.uri])})}catch(e){aviso('Guardado en '+r.donde)}return}
  try{await navigator.share({files:[new File([blob],nombre,{type:blob.type||'application/octet-stream'})]})}catch(e){}}
/* varios archivos sueltos (p. ej. "Descargar todos" los recibos, cada uno en su formato original) */
window.guardarVarios=async files=>{const uris=[];let donde='',d=0;
  for(const f of files){const blob=f instanceof Blob?f:new Blob([f.data],{type:f.type||''});const r=await escribir(await b64de(blob),limpio(f.name),d);if(r){uris.push(r.uri);donde=r.donde;d=r.d}}
  if(uris.length){const t=uris.length===1?'1 comprobante guardado':uris.length+' comprobantes guardados';
    try{toast(t+' en '+donde,8000,{texto:'Compartir',fn:()=>compartirUris(uris)})}catch(e){aviso(t+' en '+donde)}}
  return uris.length};
const clicOriginal=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){const h=this.href||'';
  if(this.hasAttribute('download')&&/^(blob|data):/.test(h)){fetch(h).then(r=>r.blob()).then(b=>guardarArchivo(b,this.getAttribute('download')||'archivo')).catch(()=>aviso('No se pudo guardar el archivo'));return}
  return clicOriginal.call(this)};
/* enlaces: los de pago los abre Android; los archivos (vista previa) se abren con la app que elijas */
window.open=u=>{u=String(u||'');
  if(/^(blob|data):/.test(u))fetch(u).then(r=>r.blob()).then(b=>navigator.share({files:[new File([b],'comprobante.'+((b.type.split('/')[1]||'bin').replace('jpeg','jpg')),{type:b.type})]})).catch(()=>{});
  else if(u)location.href=u;
  return{closed:false,close(){}}};

/* ---------- recibir comprobantes desde "Compartir" de otra app ---------- */
oir(P.CapacitorShareTarget,'shareReceived',async ev=>{try{
  const fs=((ev&&ev.files)||[]).filter(f=>/^image\/|^application\/pdf$/i.test(f.mimeType||'')||/\.(jpe?g|png|webp|heic|gif|pdf)$/i.test(f.name||''));if(!fs.length)return aviso('Solo se pueden recibir fotos o PDF');
  if(fs.length<((ev&&ev.files)||[]).length)aviso('Se dejaron por fuera los archivos que no son fotos ni PDF');
  const c=await caches.open('cc-compartido');for(const k of await c.keys())await c.delete(k);
  let i=0;for(const f of fs){const r=await fetch(Capacitor.convertFileSrc(f.uri));const b=await r.blob();
    await c.put('./compartido/'+(i++),new Response(b,{headers:{'Content-Type':f.mimeType||b.type||'application/octet-stream','X-Nombre':encodeURIComponent(f.name||'comprobante')}}))}
  const abrir=()=>{if(typeof SES!=='undefined'&&SES&&DB){F={};ir('#elegir')}else aviso('Inicia sesión para guardar el comprobante')};
  if(typeof ir==='function')abrir();else addEventListener('load',abrir,{once:true});
}catch(e){aviso('No se pudo recibir el archivo')}});

/* ---------- botón Atrás de Android ---------- */
oir(P.App,'backButton',()=>{const lk=document.getElementById('lock');
  if(lk&&!lk.hidden)return P.App.minimizeApp();
  /* atrás cierra primero lo que esté abierto encima (Jei, 22 dic: "Corregir este pago" se quedaba abierta al volver) */
  if(document.querySelector('.selpop')&&typeof cerrarSelPop==='function'){cerrarSelPop();return}
  if(document.getElementById('vprev')&&typeof cerrarVP==='function'){cerrarVP();return}
  if(document.getElementById('hoja')&&typeof cerrarHoja==='function'){cerrarHoja();return}
  const h=document.querySelector('.hoja,.sheet,[role=dialog]');if(h){const x=h.querySelector('[data-k=no],[data-act=cerrar],.cerrar');if(x){x.click();return}}
  if(location.hash&&!/^#(inicio)?$/.test(location.hash)&&history.length>1)history.back();else P.App.minimizeApp()});

/* ---------- actualizaciones (igual que Kernel soft) ----------
   Como un periódico que llega solo: la app baja en segundo plano la versión nueva publicada en GitHub Pages
   y la usa la próxima vez que se abre. Solo hace falta un APK nuevo si cambian permisos o plugins. */
const puntaje=(v,a)=>{const p=String(v).split('.').map(n=>+n||0);return((p[0]*100+(p[1]||0))*100+(p[2]||0))*100+(+a||0)};
const ACTUAL=puntaje(VERSION,ARREGLO);
const BINARIOS=/\.(png|jpe?g|webp|ico)$/i;
/* devuelve qué pasó, para el botón Buscar actualización: 'nueva', 'lista' (ya bajada), 'aldia', 'sinred' o 'error' */
async function buscarActualizacion(){try{
  if(!navigator.onLine)return'sinred';store.set('cc-upd-visto',Date.now());
  const rc=await fetch(SITIO+'core.js?t='+Date.now(),{cache:'no-store'});if(!rc.ok)return'error';const core=await rc.text();
  const mv=core.match(/const VERSION\s*=\s*'([\d.]+)'/),ma=core.match(/const VERSION\s*=\s*'[\d.]+'\s*,\s*ARREGLO\s*=\s*(\d+)/);if(!mv)return'error';
  const sc=puntaje(mv[1],ma?ma[1]:0);if(sc<=ACTUAL)return(+store.get('cc-upd-s')||0)>ACTUAL?'lista':'aldia';if((+store.get('cc-upd-s')||0)>=sc)return'lista';
  const ri=await fetch(SITIO+'index.html?t='+Date.now(),{cache:'no-store'});if(!ri.ok)return'error';const html=await ri.text();
  const lista=new Set(['index.html','core.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','badge-96.png','lib/jsQR.js']);
  for(const m of html.matchAll(/<(?:script[^>]*\ssrc|link[^>]*\shref)="([^"]+)"/g)){const u=m[1];if(!/^(https?:)?\/\//.test(u)&&!u.startsWith('data:'))lista.add(u.replace(/^\.\//,'').split('?')[0])}
  if(!lista.has('nativo.js'))return'error'; /* una versión sin la capa del APK no sirve aquí */
  const dir='web/'+sc,archivos=[];
  for(const n of lista){const r=n==='index.html'?{ok:true,text:async()=>html}:n==='core.js'?{ok:true,text:async()=>core}:await fetch(SITIO+n+'?t='+Date.now(),{cache:'no-store'});
    if(!r.ok){if(n==='lib/jsQR.js'||BINARIOS.test(n))continue;return'error'}
    archivos.push(BINARIOS.test(n)?{path:dir+'/'+n,data:await b64de(await r.blob())}:{path:dir+'/'+n,data:await r.text(),encoding:'utf8'})}
  for(const a of archivos)await P.Filesystem.writeFile(Object.assign({directory:'DATA',recursive:true},a));
  const uri=(await P.Filesystem.getUri({path:dir,directory:'DATA'})).uri;
  store.set('cc-upd-p',uri.replace(/^file:\/\//,''));store.set('cc-upd-s',sc);store.set('cc-upd-v',mv[1]+(ma&&+ma[1]?' revisión '+((core.match(/ARREGLO_TXT\s*=\s*(\d+)/)||[])[1]||ma[1]):''));
  /* ya no hay que cerrar y volver a abrir: se instala sola si no la estás usando, o te deja el botón Actualizar ya */
  avisarLista();return'nueva';
}catch(e){return'error'}}
/* Menú › Acerca de › Buscar actualización: revisa ya mismo, sin esperar los 5 minutos.
   GitHub Pages tarda unos minutos en servir una versión recién publicada; si GitHub ya la tiene pero Pages todavía no,
   lo dice y sigue buscando cada 30 s (hasta 15 min, con la app en pantalla) hasta que la pueda bajar. */
let siguiendo=null;
window.buscarActualizacionYa=async()=>{const r=await buscarActualizacion();
  if(r==='nueva'||r==='lista'){avisarLista(true);return{estado:'nueva',version:store.get('cc-upd-v')}}
  if(r!=='aldia')return{estado:r};
  const pub=await versionEnGitHub();
  if(pub&&pub.s>ACTUAL){if(!siguiendo){const hasta=Date.now()+15*60e3;
      siguiendo=setInterval(async()=>{if(document.hidden)return;const x=await buscarActualizacion();if(x==='nueva'||x==='lista'||Date.now()>hasta){clearInterval(siguiendo);siguiendo=null}},30e3)}
    return{estado:'publicando',version:pub.v}}
  return{estado:'aldia'}};
async function versionEnGitHub(){try{
  const r=await fetch('https://api.github.com/repos/Jessfenix87/cuentas-claras/contents/core.js?ref=main&t='+Date.now(),{headers:{Accept:'application/vnd.github.raw+json'},cache:'no-store'});if(!r.ok)return null;
  const t=(await r.text()).slice(0,600),mv=t.match(/const VERSION\s*=\s*'([\d.]+)'\s*,\s*ARREGLO\s*=\s*(\d+)/);if(!mv)return null;
  return{s:puntaje(mv[1],mv[2]),v:mv[1]+(+mv[2]?' revisión '+((t.match(/ARREGLO_TXT\s*=\s*(\d+)/)||[])[1]||mv[2]):'')}}catch(e){return null}}
/* último toque en la pantalla: nunca se recarga mientras la estás usando */
let ultimoToque=Date.now();
document.addEventListener('pointerdown',()=>{ultimoToque=Date.now()},{passive:true,capture:true});
const quieta=()=>Date.now()-ultimoToque>20e3;
/* versión nueva ya bajada: en segundo plano se instala ya; en Inicio sin tocar nada 20 s, también (con aviso);
   si estás haciendo algo, queda arriba un aviso fijo "Versión X lista · Actualizar ya" que no se esconde solo */
let porInstalar=false;
function avisarLista(pedido){if(aplicando||porInstalar||!((+store.get('cc-upd-s')||0)>ACTUAL))return;
  if(document.hidden){aplicarActualizacion(true);return}
  if(!pedido&&pantallaTranquila()&&quieta()){porInstalar=true;try{toast('Actualizando a la versión '+store.get('cc-upd-v')+'…',4000)}catch(e){}setTimeout(()=>{porInstalar=false;aplicarActualizacion()},1500);return}
  if(window.barraVersion){window.barraVersion(store.get('cc-upd-v'),()=>aplicarActualizacion(false,true));return}
  let b=document.getElementById('ccUpd');
  if(!b){b=document.createElement('div');b.id='ccUpd';b.setAttribute('role','status');
    b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(8px + env(safe-area-inset-top));z-index:60;display:flex;align-items:center;gap:10px;background:'+VERDE+';color:#fff;padding:6px 6px 6px 14px;border-radius:999px;font-size:.85rem;box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:92vw;white-space:nowrap';
    b.innerHTML='<span></span><button type="button" style="background:#E7B53C;color:#14213D;border:0;border-radius:999px;padding:6px 12px;font-weight:600;font-size:.85rem">Actualizar ya</button>';
    b.querySelector('button').onclick=()=>{if(!aplicarActualizacion(false,true))aviso('Guarda o cierra lo que tienes abierto y toca otra vez')};
    document.body.appendChild(b)}
  b.querySelector('span').textContent='Versión '+store.get('cc-upd-v')+' lista'}
/* cambia a la versión descargada: la app se recarga sola. Si pasa en segundo plano, al volver la encuentras actualizada
   (y el PIN o la huella se piden igual que siempre, según cuánto tiempo estuviste afuera). */
let aplicando=false;
/* sin formularios a medio llenar, hojas abiertas ni la guía: se puede recargar sin que pierdas nada */
const pantallaTranquila=()=>!document.querySelector('.sheet,#pdfFull,.guia,#lock:not([hidden]),#splash,.selpop,.toast.deshacer')&&/^(#(inicio|calendario|resumen|avisos|menu)?)?$/.test(location.hash.split('/')[0]);
/* devuelve false si no se pudo porque tienes algo abierto (el botón Actualizar ya te lo dice) */
function aplicarActualizacion(fuera,forzar){const sc=+store.get('cc-upd-s')||0,p=store.get('cc-upd-p');if(aplicando||!(sc>ACTUAL&&p))return true;
  if(window.ccEligiendo&&Date.now()-window.ccEligiendo<10*60e3&&!forzar)return true; /* estás en la cámara o la galería: no recargar, se perdería el archivo */const oculto=fuera||document.hidden||forzar;
  /* un formulario a medio llenar o algo abierto no se pierde, ni siquiera si sales un momento de la app: espera a que salgas de ahí */
  if(!forzar&&(document.querySelector('.sheet,#pdfFull,.guia,.selpop,.toast.deshacer')||/^#(nueva|pagar|elegir|subir|importar|ajustes\/excel)/.test(location.hash))){if(typeof guardarBorrador==='function')try{guardarBorrador()}catch(e){}return false}
  if(typeof guardarBorrador==='function')try{guardarBorrador()}catch(e){}
  aplicando=true;if(oculto)try{sessionStorage.setItem('cc-oculto',String(Date.now()))}catch(e){}
  window.pedirHuella=()=>new Promise(()=>{});
  P.WebView.setServerBasePath({path:p}).then(()=>P.WebView.persistServerBasePath()).catch(()=>{aplicando=false});return true}
/* al abrir: si hay una versión descargada más nueva que esta, se usa (la app se recarga una vez, sin pedir la huella dos veces) */
{const sc=+store.get('cc-upd-s')||0,p=store.get('cc-upd-p');
 if(sc>ACTUAL&&p){window.pedirHuella=()=>new Promise(()=>{});document.documentElement.style.visibility='hidden';
   P.WebView.setServerBasePath({path:p}).then(()=>P.WebView.persistServerBasePath()).catch(()=>{document.documentElement.style.visibility=''})}
 else{setTimeout(buscarActualizacion,8000);
   /* borra versiones descargadas que ya no se usan */
   setTimeout(()=>{P.Filesystem.readdir({path:'web',directory:'DATA'}).then(r=>{for(const f of r.files||[]){const n=+(f.name||f);if(n&&n!==ACTUAL&&n!==(+store.get('cc-upd-s')||0))P.Filesystem.rmdir({path:'web/'+n,directory:'DATA',recursive:true}).catch(()=>{})}}).catch(()=>{})},20000);
   /* con la app en pantalla revisa cada 5 minutos (unos pocos KB; con la app en segundo plano no gasta nada) e instala al salir.
      Si ya hay una bajada esperando, cada minuto mira si ya puede instalarse (Inicio y sin tocar la pantalla 20 s) */
   const CADA=5*60e3-30e3; /* 5 min (con medio minuto de margen para el reloj de cada minuto) */
   oir(P.App,'resume',()=>{if(Date.now()-(+store.get('cc-upd-visto')||0)>CADA)buscarActualizacion();else avisarLista()});
   oir(P.App,'pause',()=>{try{sessionStorage.setItem('cc-oculto',String(Date.now()))}catch(e){}aplicarActualizacion(true)});
   setInterval(()=>{if(document.hidden)return;if(Date.now()-(+store.get('cc-upd-visto')||0)>CADA)buscarActualizacion();else avisarLista()},60e3)}}
})()}
