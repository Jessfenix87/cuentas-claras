/* Cuentas Claras · núcleo: datos, cálculos, nube, seguridad y avisos */
'use strict';
const VERSION='2.10.0',ARREGLO=70,FECHA_VERSION='20/12/2026';
/* número de arreglo que se muestra (Jei pidió que siga diciendo 43); ARREGLO sube solo para que los celulares detecten el cambio */
const ARREGLO_TXT=69;
/* Dirección del "Cerebro" (Google Apps Script publicado). Vacía = la app funciona solo en este celular. */
const NUBE_URL0='https://script.google.com/macros/s/AKfycbwbcvqBhRqT1eyidv51g7LRQC7hLoWbKpZSor_nfTfClSb4ojmEVfUPWUwMLie01sJ3lw/exec';
const ACERCA_DIAS=5; /* "Al día, vence pronto" (antes "Se acerca") = faltan 5 días o menos para la fecha límite */

/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* plata: $ 54.876 o, con centavos, $ 54.876,33 (punto de miles, coma de decimales). Se guarda en pesos con hasta 2 decimales */
const r2=x=>Math.round((+x||0)*100)/100;
const fmt=v=>{const n=Math.round(Math.abs(+v||0)*100),e=Math.floor(n/100),c=n%100;return((+v||0)<0&&n?'-':'')+'$ '+String(e).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(c?','+String(c).padStart(2,'0'):'')};
const uid=()=>(crypto.randomUUID?crypto.randomUUID():'x'+Date.now().toString(36)+Math.random().toString(36).slice(2)).replace(/-/g,'').slice(0,16);
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const MES3=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const pad=n=>String(n).padStart(2,'0');
const isoOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const hoyISO=()=>isoOf(new Date());
const pISO=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const dias=(a,b)=>Math.round((pISO(b)-pISO(a))/864e5); /* b - a */
const fDia=s=>{if(!s)return'';const d=pISO(s);return d.getDate()+' '+MES3[d.getMonth()]};
const fDiaA=s=>{if(!s)return'';const d=pISO(s);return d.getDate()+' '+MES3[d.getMonth()]+' '+d.getFullYear()};
const ym=s=>String(s).slice(0,7);
const ymHoy=()=>hoyISO().slice(0,7);
const ymAdd=(y,n)=>{const [a,b]=y.split('-').map(Number);const d=new Date(a,b-1+n,1);return d.getFullYear()+'-'+pad(d.getMonth()+1)};
const ymNombre=y=>{const [a,b]=y.split('-').map(Number);return MESES[b-1]+' '+a};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function addMonthsISO(s,n){if(!s)return s;const d=pISO(s),day=d.getDate();const t=new Date(d.getFullYear(),d.getMonth()+n,1);const last=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();t.setDate(Math.min(day,last));return isoOf(t)}
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
function money(v){if(typeof v==='number')return r2(v);let s=String(v??'').replace(/[^\d.,-]/g,'');if(!s)return 0;
  const last=Math.max(s.lastIndexOf('.'),s.lastIndexOf(','));
  if(last>=0){const tail=s.length-last-1; /* 3 cifras después del último separador = miles; si no, decimales */
    s=tail===3?s.replace(/[.,]/g,''):s.slice(0,last).replace(/[.,]/g,'')+'.'+s.slice(last+1)}
  return r2(parseFloat(s)||0)}
function fechaDe(v){if(v===null||v===undefined||v==='')return'';
  if(typeof v==='number'){if(v>20000&&v<80000){return isoOf(new Date(Math.round((v-25569)*864e5)+new Date().getTimezoneOffset()*6e4))}if(v>=1&&v<=31){const h=new Date();return isoOf(new Date(h.getFullYear(),h.getMonth(),Math.min(v,new Date(h.getFullYear(),h.getMonth()+1,0).getDate())))}return''}
  const s=String(v).trim();let m;
  if((m=/^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s)))return m[1]+'-'+pad(m[2])+'-'+pad(m[3]);
  if((m=/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/.exec(s))){const y=m[3].length===2?'20'+m[3]:m[3];return y+'-'+pad(m[2])+'-'+pad(m[1])}
  if((m=/^(\d{1,2})$/.exec(s)))return fechaDe(+m[1]);
  const mm=norm(s).match(/(\d{1,2})\s*(?:de\s*)?([a-z]{3})[a-z]*\.?\s*(?:de\s*)?(\d{4})?/);
  if(mm){const i=MES3.indexOf(mm[2]);if(i>=0){const y=mm[3]||new Date().getFullYear();return y+'-'+pad(i+1)+'-'+pad(mm[1])}}
  return''}
const store={get(k,d=null){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){localStorage.removeItem(k)}};

/* ---------- archivos (recibos) en IndexedDB, en calidad original ---------- */
const idb={db:null,open(){return this.db?Promise.resolve(this.db):new Promise((ok,ko)=>{const r=indexedDB.open('cuentas-claras',1);r.onupgradeneeded=()=>r.result.createObjectStore('archivos');r.onsuccess=()=>{this.db=r.result;ok(r.result)};r.onerror=()=>ko(r.error)})},
  async tx(mode,fn){const db=await this.open();return new Promise((ok,ko)=>{const t=db.transaction('archivos',mode);const st=t.objectStore('archivos');const r=fn(st);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>ko(t.error)})},
  get(k){return this.tx('readonly',s=>s.get(k))},set(k,v){return this.tx('readwrite',s=>s.put(v,k))},del(k){return this.tx('readwrite',s=>s.delete(k))},keys(){return this.tx('readonly',s=>s.getAllKeys())},clear(){return this.tx('readwrite',s=>s.clear())}};
const blobToB64=b=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=ko;r.readAsDataURL(b)});
const b64ToBlob=(b,t)=>{const s=atob(b);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:t})};

/* ---------- estado guardado ---------- */
const COLS=['cuentas','pagos','recibos','avisos'];
let CFG=Object.assign({tema:'auto',letra:16,pin:null,sal:null,huella:null,ia:true,notifOtro:true,notifRec:true,hora:8,nubeUrl:'',ultimoSync:0,bkfreq:7,accesoListo:false},store.get('cc-cfg')||{});
let SES=store.get('cc-ses');       /* {correo,nombre,pid,token,local} */
let DB=store.get('cc-db');         /* {hogar:{...},cuentas:[],pagos:[],recibos:[],avisos:[]} */
let COLA=store.get('cc-cola')||{}; /* cambios por subir: {"col:id":1} */
let LEIDOS=store.get('cc-leidos')||{};
const saveCfg=()=>store.set('cc-cfg',CFG);
const saveDB=()=>{if(!store.set('cc-db',DB))toast('La memoria del celular está llena: descarga una copia de seguridad.')};
const nubeUrl=()=>CFG.nubeUrl||NUBE_URL0;
const enNube=()=>!!(nubeUrl()&&SES&&SES.token&&!SES.local);

function nuevoDB(personas){return{hogar:{id:uid(),codigo:'',personas,cfg:{q1d:1,q1h:15,q2d:16},mod:Date.now()},cuentas:[],pagos:[],recibos:[],avisos:[]}}
const vivos=col=>(DB&&DB[col]||[]).filter(r=>!r.borrado);
const porId=(col,id)=>(DB[col]||[]).find(r=>r.id===id);
function guardar(col,rec,{silencio}={}){rec.mod=Date.now();
  if(col==='hogar'){DB.hogar=rec}else{const a=DB[col];const i=a.findIndex(r=>r.id===rec.id);if(i>=0)a[i]=rec;else a.push(rec)}
  COLA[col+':'+(col==='hogar'?'h':rec.id)]=1;store.set('cc-cola',COLA);saveDB();if(!silencio)programarSync();
  if(col==='pagos')asegurarRecurrentes();return rec}

/* ---------- personas ---------- */
/* desde 2.9.0 quien sale del hogar se queda en la lista con "fuera" (para que su nombre siga en el historial),
   pero ya no cuenta: personas() son las que siguen; todasPersonas() incluye a las que salieron */
const todasPersonas=()=>DB.hogar.personas||[];
const personas=()=>todasPersonas().filter(p=>!p.fuera);
const yo=()=>personas().find(p=>p.id===SES.pid)||todasPersonas().find(p=>p.id===SES.pid)||personas()[0];
const otro=()=>personas().find(p=>p.id!==yo().id)||{id:'_b',nombre:'Persona B'};
/* nombres de los demás del hogar, sin suponer cuántos son: "Ana", "Ana y Luis", "Ana, Luis y Sara" */
const otrosNombres=()=>{const n=personas().filter(p=>p.id!==yo().id).map(p=>p.nombre);return !n.length?'los demás':n.length===1?n[0]:n.slice(0,-1).join(', ')+' y '+n[n.length-1]};
const pIdx=pid=>Math.max(0,todasPersonas().findIndex(p=>p.id===pid));
const nombreDe=pid=>(todasPersonas().find(p=>p.id===pid)||{nombre:'Persona B'}).nombre;
const iniDe=pid=>(nombreDe(pid).trim()[0]||'?').toUpperCase();
/* colores por persona (en el orden en que entraron al hogar): verde, mostaza, morado, coral, azul… */
const COLORES=['J','B','C','D','E','F'];
const colorDe=pid=>COLORES[pIdx(pid)%COLORES.length];
const dotCls=pid=>'dot'+colorDe(pid);
const listaNombres=ns=>!ns.length?'':ns.length===1?ns[0]:ns.slice(0,-1).join(', ')+' y '+ns[ns.length-1];

/* ---------- con quién se comparte una cuenta (desde 2.8.0: c.entre = lista de personas) ----------
   Las cuentas creadas antes no lo tienen: eran de un hogar de 2, así que son entre las 2 primeras
   personas del hogar (las que había cuando se crearon). Así nada viejo cambia si entra alguien más. */
function entreDe(c){if(!c||!c.compartida)return[];const ids=personas().map(p=>p.id);
  /* sin "entre": las 2 primeras de la lista completa (aunque una ya haya salido), y de ellas las que siguen */
  return(Array.isArray(c.entre)&&c.entre.length?c.entre:todasPersonas().slice(0,2).map(p=>p.id)).filter(id=>ids.includes(id))}
/* ¿esta cuenta es de esta persona? (la comparte o es "Solo suya") */
const esDeCuenta=(c,pid)=>!!c&&(c.compartida?entreDe(c).includes(pid):c.duenio===pid);
/* reparte un valor en partes iguales, en pesos enteros; el peso que sobra va a los primeros */
function iguales(v,ids){const out={};if(!ids.length)return out;const b=Math.floor(v/ids.length);let r=v-b*ids.length;ids.forEach(id=>{out[id]=b+(r>0?1:0);r--});return out}

/* ---------- cálculos de una cuenta ---------- */
/* lo que le toca a cada persona de una cuenta: {pid: valor}. Suma siempre el valor de la cuenta. */
/* se reparte en centavos (enteros) para que las partes sumen exacto el valor, con o sin centavos */
function partes(c){const out=partesCent(c);Object.keys(out).forEach(k=>out[k]=out[k]/100);return out}
function partesCent(c){const v=Math.round((+c.valor||0)*100);const out={};
  if(!c.compartida){out[c.duenio]=v;return out}
  const d=c.division||{tipo:'mitad'};const e=entreDe(c);
  if(d.tipo==='una'&&e.includes(d.quien)){out[d.quien]=v;return out}
  if(d.tipo==='porc'&&d.por){/* porcentaje de cada uno; el último se queda con lo que falte para cuadrar.
      Si alguien salió del hogar, los % de los que siguen se agrandan en la misma proporción */
    const W=e.reduce((t,id)=>t+(+d.por[id]||0),0);if(W>0){
    let s=0;e.forEach((id,i)=>{const x=i===e.length-1?v-s:Math.round(v*(+d.por[id]||0)/W);out[id]=Math.max(0,x);s+=x});return out}}
  if(d.tipo==='una'||(d.tipo==='porc'&&d.por))return iguales(v,e); /* la pagaba alguien que ya salió */
  if((d.tipo==='porc'||d.tipo==='fijo')&&e.length>1){/* como antes: el primero pone su % o su valor fijo y el resto se reparte igual */
    const p1=d.tipo==='porc'?Math.round(v*(+d.a||0)/100):Math.min(v,Math.round((+d.a||0)*100));out[e[0]]=p1;Object.assign(out,iguales(v-p1,e.slice(1)));return out}
  return iguales(v,e)}
function parte(c,pid){return partes(c)[pid]||0}
/* deudas de un pago "completo a medias" (antes era una sola: p.deuda) */
const deudasDe=p=>Array.isArray(p.deudas)?p.deudas:p.deuda?[p.deuda]:[];
function calc(c){
  const ps=vivos('pagos').filter(p=>p.cuentaId===c.id);
  const pagos=ps.filter(p=>p.tipo!=='devolucion');
  const ap={};personas().forEach(p=>ap[p.id]=0);pagos.forEach(p=>ap[p.pid]=r2((ap[p.pid]||0)+(+p.valor||0)));
  const total=r2(pagos.reduce((t,p)=>t+(+p.valor||0),0));
  /* pagada si se pagó completo, o si lo pagado no se queda corto ni en un peso (centavos de diferencia no la vuelven vencida) */
  const completo=pagos.some(p=>p.tipo==='medias'||p.tipo==='completo')||total>=r2(c.valor)-0.005||(total>0&&r2(c.valor-total)<1);
  const falta={};personas().forEach(p=>falta[p.id]=completo?0:r2(Math.max(0,parte(c,p.id)-(ap[p.id]||0))));
  /* deudas de pagos "completo a medias", menos lo que ya se devolvió */
  const deudas=[];
  pagos.filter(p=>p.tipo==='medias').forEach(p=>deudasDe(p).filter(d=>d&&d.valor>0).forEach(d=>{
    const dev=ps.filter(x=>x.tipo==='devolucion'&&x.pid===d.de&&x.para===d.para).reduce((t,x)=>t+x.valor,0);
    deudas.push({de:d.de,para:d.para,valor:d.valor,pendiente:r2(Math.max(0,d.valor-dev))})}));
  const hoy=hoyISO();let k;
  if(completo)k='pagado';else if(c.limite&&c.limite<hoy)k='vencida';else if(c.limite&&dias(hoy,c.limite)<=ACERCA_DIAS)k='acerca';else k='pendiente';
  const ult=pagos.map(p=>p.fecha).sort().pop();
  return{pagos:ps,ap,total,completo,falta,deudas,k,ult,resta:completo?0:r2(Math.max(0,c.valor-total))}}
/* cuánto lleva vencida una cuenta: desde la cuota más vieja sin pagar de esa misma cuenta (si se repite, cuenta todas sus cuotas) */
function llevaTexto(desde){const a=pISO(desde),b=pISO(hoyISO());let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;
  if(m>=12){const y=Math.floor(m/12),r=m%12;return(y===1?'1 año':y+' años')+(r?' y '+(r===1?'1 mes':r+' meses'):'')}
  if(m>=1)return m===1?'1 mes':m+' meses';const d=dias(desde,hoyISO());return d===1?'1 día':d+' días'}
function vencInfo(c){const hoy=hoyISO();if(!c||!c.limite||c.limite>=hoy)return null;
  const cs=(c.serie?vivos('cuentas').filter(o=>o.serie===c.serie):[c]).filter(o=>o.limite&&o.limite<hoy).map(o=>[o,calc(o)]).filter(([o,y])=>!y.completo).sort((a,b)=>a[0].limite.localeCompare(b[0].limite));
  if(!cs.length)return null;const mia=r2(yo()?cs.reduce((t,[o,y])=>t+(y.falta[yo().id]||0),0):0);
  return{desde:cs[0][0].limite,lleva:llevaTexto(cs[0][0].limite),n:cs.length,total:r2(cs.reduce((t,[o,y])=>t+y.resta,0)),mia}}
const ESTADO={pagado:'Pagado',pendiente:'Al día',acerca:'Al día, vence pronto',vencida:'Vencida'};
/* "Compartida" si es entre todo el hogar; "Compartida con Ana" si es solo con algunos */
function compTexto(c){const e=entreDe(c);if(e.length>=personas().length)return'Compartida';const ot=e.filter(id=>id!==yo().id).map(nombreDe);return'Compartida con '+(ot.length?listaNombres(ot):'nadie más')}
function subLinea(c,x,ag){const quien=(c.compartida?compTexto(c):(c.duenio===yo().id?'Solo mía':'Solo de '+nombreDe(c.duenio)))+(c.cuotas?' · '+cuotaTexto(c):'');
  if(x.k==='pagado')return quien+(x.ult?' · pagado el '+fDia(x.ult):' · pagado');
  if(x.k==='vencida'){const v=vencInfo(c);return quien+(v?' · lleva '+v.lleva+' vencida'+(v.n>1?' · '+v.n+' cuotas'+(ag?(ag.iguales?' de '+fmt(c.valor):' · esta de '+fmt(c.valor)):', '+fmt(v.total)):''):' · venció el '+fDia(c.limite))}
  const f=Object.values(x.falta).reduce((a,b)=>a+b,0);
  if(c.compartida&&x.total>0&&x.falta[yo().id]>0)return quien+' · te faltan '+fmt(x.falta[yo().id]);
  return quien+(c.limite?' · pagar hasta '+fDia(c.limite):'')+(f&&x.total>0&&!c.compartida?' · faltan '+fmt(f):'')}
function iniciales(n){const w=norm(n).replace(/[^a-z0-9 ]/g,'').split(' ').filter(Boolean);if(!w.length)return'?';if(w.length===1)return w[0].slice(0,3).toUpperCase();return w.slice(0,3).map(x=>x[0]).join('').toUpperCase()}
/* cómo se paga: cada mes / cada quincena / una vez, y en qué quincena */
function modoPago(c){const r=repiteDe(c);const q=c.periodo==='quincenal'?(c.quincena===2?'2.ª quincena':'1.ª quincena'):'';
  if(r==='quincena')return'Cada quincena';if(r==='mes')return'Cada mes'+(q?' · se paga en la '+q:'');return q?'Una vez · '+q:''}
/* ---------- íconos: genéricos (sin logos de marcas), elegidos por palabras del nombre o por la categoría ---------- */
const ICONOS=[
 ['🎮',['xbox','game pass','playstation','ps plus','psn','nintendo','steam','videojuego','juego','gamer','epic games']],
 ['📺',['netflix','disney','hbo','max','prime video','star+','paramount','crunchyroll','directv','tv','television','cable','youtube premium','vix']],
 ['🎵',['spotify','deezer','apple music','musica','tidal','youtube music']],
 ['☁️',['icloud','google one','dropbox','onedrive','nube','almacenamiento']],
 ['🤖',['chatgpt','openai','claude','copilot','gemini']],
 ['📶',['internet','wifi','fibra','banda ancha','etb','hogar claro','tigo une','une ','movistar hogar']],
 ['📱',['celular','movil','plan de datos','prepago','postpago','claro','tigo','movistar','wom','virgin']],
 ['⚡',['energia','luz','electricidad','enel','codensa','epm energia','celsia','electricaribe','air-e','afinia']],
 ['💧',['agua','acueducto','alcantarillado','aseo']],
 ['🔥',['gas','vanti','gases']],
 ['🏠',['arriendo','alquiler','renta','administracion','hipoteca','vivienda','apartamento','casa']],
 ['💳',['credito','tarjeta','addi','sistecredito','prestamo','banco','bancolombia','davivienda','nequi','cuota','deuda','visa','mastercard','leasing','financiacion']],
 ['🚗',['carro','moto','soat','gasolina','tecnomecanica','parqueadero','peaje','vehiculo','seguro del carro']],
 ['🚌',['transporte','transmilenio','metro','bus','uber','didi','taxi']],
 ['🏥',['eps','salud','medicina prepagada','medico','farmacia','droguer','seguro de vida','odontolog']],
 ['🎓',['universidad','colegio','matricula','pension','curso','estudio','jardin','icetex','platzi']],
 ['🛒',['mercado','supermercado','exito','d1','ara','olimpica','jumbo','rappi']],
 ['🏋️',['gimnasio','gym','smartfit','bodytech']],
 ['🐾',['mascota','perro','gato','veterinari']],
 ['🛡️',['seguro','poliza']]];
const ICONO_CAT={Hogar:'🏠',Servicios:'💡',Créditos:'💳',Celular:'📱',Otros:'🧾'};
const ICONOS_ELEGIR=['🎮','📺','🎵','☁️','📶','📱','⚡','💧','🔥','💡','🏠','💳','🚗','🚌','🏥','🎓','🛒','🏋️','🐾','🛡️','🧾','💰','🎁','✈️'];
function iconoAuto(c){const n=' '+norm(c.nombre)+' ';for(const [e,ks] of ICONOS)if(ks.some(k=>n.includes(k.length<=3?' '+k+' ':k)))return e;return ICONO_CAT[c.categoria]||'🧾'}
function iconoDe(c){return c.icono||iconoAuto(c)}
function quincenaDe(c){if(c.periodo!=='quincenal')return'mes';return c.quincena===2?'q2':'q1'}

/* ---------- cuentas que se repiten (cada mes o cada quincena) ----------
   La siguiente cuota se crea apenas se paga la actual (o si su fecha ya pasó sin pagar),
   hasta llegar a la última cuota o hasta que alguien toque "Terminar". */
function repiteDe(c){return c.repite||(c.recurrente?'mes':'no')}
function cuotaTexto(c){return c.cuotas?'cuota '+(c.cuota||1)+' de '+c.cuotas:''}
function esUltimaCuota(c){return!!c.cuotas&&(c.cuota||1)>=c.cuotas}
function diaAncla(c){if(c.diaQ)return c.diaQ;const d=pISO(c.limite).getDate();return d<=15?d:Math.max(1,Math.min(15,d-15))}
function siguienteFecha(c){const r=repiteDe(c);if(r==='mes')return{limite:addMonthsISO(c.limite,1),corte:addMonthsISO(c.corte,1)};
  const d=pISO(c.limite),an=diaAncla(c);let t;
  if(d.getDate()<=15){const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();t=new Date(d.getFullYear(),d.getMonth(),Math.min(an+15,last))}
  else t=new Date(d.getFullYear(),d.getMonth()+1,an);
  const limite=isoOf(t);let corte=c.corte;if(corte){const x=pISO(corte);x.setDate(x.getDate()+dias(c.limite,limite));corte=isoOf(x)}
  return{limite,corte}}
/* al revés de siguienteFecha: la cuota de antes (para "vencida desde hace…") */
function anteriorFecha(c){const r=repiteDe(c);if(r==='mes')return{limite:addMonthsISO(c.limite,-1),corte:addMonthsISO(c.corte,-1)};
  const d=pISO(c.limite),an=diaAncla(c);let t;
  if(d.getDate()<=15){const last=new Date(d.getFullYear(),d.getMonth(),0).getDate();t=new Date(d.getFullYear(),d.getMonth()-1,Math.min(an+15,last))}
  else t=new Date(d.getFullYear(),d.getMonth(),an);
  const limite=isoOf(t);let corte=c.corte;if(corte){const x=pISO(corte);x.setDate(x.getDate()+dias(c.limite,limite));corte=isoOf(x)}
  return{limite,corte}}
/* cuenta nueva que ya está vencida: si en verdad se debe desde n cuotas antes, las fechas de esas cuotas
   (de la más vieja a la que escribiste) y cuántas quedan vencidas en total (contando las que la app crea sola hasta hoy) */
function planVencida(o,n){const rep=o.repite||'no';if(rep==='no'||!o.limite)return{atras:[],vencidas:o.limite&&o.limite<hoyISO()?[o.limite]:[]};
  const an=diaAncla({limite:o.limite});const base={limite:o.limite,corte:o.corte||'',repite:rep,diaQ:rep==='quincena'?an:undefined};
  const atras=[];let u=base;for(let i=0;i<n;i++){const a=anteriorFecha(u);u=Object.assign({},base,a);atras.unshift(a)}
  const hoy=hoyISO(),hoyM=ymHoy();const todas=atras.map(a=>a.limite).concat(o.limite);
  /* hacia adelante, igual que asegurarRecurrentes: cada mes hasta el mes actual; cada quincena hasta que la fecha no haya pasado */
  let c=base,cu=(+o.cuota||1),g=0;while(g++<48&&!(o.cuotas&&cu>=o.cuotas)&&(rep==='mes'?ym(c.limite)<hoyM:c.limite<hoy)){c=Object.assign({},base,siguienteFecha(c));cu++;todas.push(c.limite)}
  return{atras,vencidas:todas.filter(l=>l<hoy)}}
function siguienteDe(c){if(!c.serie)return null;return vivos('cuentas').filter(o=>o.serie===c.serie&&o.limite>c.limite).sort((a,b)=>a.limite.localeCompare(b.limite))[0]||null}
/* limpieza: si una cuota de una cuenta que se repite fue eliminada, las cuotas de esa misma cuenta
   con fecha posterior y sin ningún pago son sobrantes (versiones anteriores solo borraban una) */
function limpiarHuerfanas(){
  /* solo cuenta como sobrante la cuota que YA existía cuando se borró la otra (creada antes del borrado);
     las cuotas que la app crea después (al pagar) son legítimas */
  if(!DB)return 0;const bor={};(DB.cuentas||[]).forEach(c=>{if(c.borrado&&!c.limpiada&&c.serie)(bor[c.serie]=bor[c.serie]||[]).push(c)});
  let n=0;vivos('cuentas').forEach(c=>{if(!c.serie||!bor[c.serie]||c.fin===false)return;
    if(!bor[c.serie].some(b=>c.limite>b.limite&&(c.creada||0)<=(b.mod||0)))return;
    if(vivos('pagos').some(p=>p.cuentaId===c.id))return;c.borrado=true;c.limpiada=true;guardar('cuentas',c,{silencio:true});n++});
  return n}
/* cuota "adelantada": la siguiente se creó cuando la anterior estaba pagada, y después ese pago se anuló o se movió.
   Si la anterior ya no está pagada y su mes (o su fecha, si es cada quincena) aún no pasa, la siguiente sobra:
   se quita (sin pagos) y vuelve sola, con los datos al día, cuando se pague la anterior.
   Solo si la anterior tiene algún pago anulado (la señal de que estuvo pagada y dejó de estarlo) */
function quitarAdelantadas(){if(!DB)return 0;const hoy=hoyISO(),hoyM=ymHoy(),ser={};let n=0;
  vivos('cuentas').forEach(c=>{if(c.serie&&c.limite)(ser[c.serie]=ser[c.serie]||[]).push(c)});
  Object.values(ser).forEach(cs=>{cs.sort((a,b)=>a.limite.localeCompare(b.limite));let prev=null;
    for(const c of cs){const r=prev&&repiteDe(prev);
      const adel=prev&&r!=='no'&&!prev.fin&&!calc(prev).completo&&(r==='mes'?ym(prev.limite)>=hoyM:prev.limite>=hoy)&&!vivos('pagos').some(p=>p.cuentaId===c.id)&&(DB.pagos||[]).some(p=>p.cuentaId===prev.id&&p.borrado);
      if(adel){c.borrado=true;c.limpiada=true;c.adelantada=true;guardar('cuentas',c,{silencio:true});n++;continue}prev=c}});
  return n}
/* una sola vez (arreglos 35 y 36): las cuotas compartidas que tenían "La paga una persona" (heredado de la cuota anterior)
   pasan a mitad y mitad; las pagadas se quedan como están. Solo toca cuotas guardadas antes del corte, así no deshace
   una elección que alguien haga después a propósito, aunque otro celular corra esto más tarde */
let CORTE_UNA=Date.parse('2026-12-21T20:15:00Z');
/* arreglo 36: también las cuotas YA PAGADAS pasan a mitad y mitad. El pago no se toca: sigue siendo de quien lo hizo
   y cuenta como que lo asumió todo (solo "Pago completo a medias" crea deudas), así que no aparece ninguna deuda nueva */
function unaAMitad(){if(!DB)return 0;let n=0;
  vivos('cuentas').forEach(c=>{if(!c.compartida||!c.division||c.division.tipo!=='una'||(c.mod||0)>=CORTE_UNA)return;
    c.division={tipo:'mitad'};guardar('cuentas',c,{silencio:true});n++});
  return n}
/* arreglo 43: corrección pedida por Jei (22 dic): el pago de Emcali internet del 21 dic quedó en $ 55.285 y el comprobante dice $ 55.408.
   Solo cambia el monto de ese pago (la cuota sigue igual) y solo si aún tiene el valor viejo */
function corregirPagosA43(){if(!DB)return 0;const p=porId('pagos','a22d7d90be404570');
  if(!p||p.borrado||p.cuentaId!=='964149dcd77e4c43-2026-12'||+p.valor!==55285)return 0;p.valor=55408;guardar('pagos',p,{silencio:true});return 1}
/* Jei, 22 dic: "si, borrarla de paso" → quitar la cuenta vieja "Banco de Bogota" (sin tilde), repetida con "Banco de Bogotá, crédito libre destino".
   Sus facturas y el pago repetido de $ 141.299 del 22 dic quedan en Menú › Archivo. La cuenta nueva no se toca */
function quitarBdbViejaA56(){if(!DB)return 0;const S='9ed5de6ec2284fd3';const cs=DB.cuentas.filter(c=>c.serie===S&&!c.borrado);
  if(!cs.length||cs.some(c=>norm(c.nombre)!=='banco de bogota'))return 0;const ar=Date.now(),quien='0673058be4534201';
  cs.forEach(c=>{const ps=DB.pagos.filter(p=>p.cuentaId===c.id&&!p.borrado);c.borrado=true;c.fin=true;if(ps.length){c.archivada=ar;c.archPor=quien;delete c.archQuitada}guardar('cuentas',c,{silencio:true});
    ps.forEach(p=>{p.borrado=true;p.archivada=ar;guardar('pagos',p,{silencio:true})});
    (DB.recibos||[]).filter(r=>r.cuentaId===c.id&&!r.borrado).forEach(r=>{r.borrado=true;if(ps.length)r.archivada=ar;guardar('recibos',r,{silencio:true})})});return cs.length}
/* descuento por cierta cantidad de meses: la cuenta guarda su valor normal y el descuento (monto o %, desde y hasta qué mes).
   Cada cuota guarda el valor que le toca; cuando se acaba el descuento, las cuotas siguientes vuelven al valor normal */
function aplicarDesc(vn,d){vn=+vn||0;if(!d)return vn;const v=d.tipo==='pct'?r2(vn*(1-Math.min(100,Math.max(0,+d.v||0))/100)):r2(vn-(+d.v||0));return Math.max(0,v)}
/* de cuánto es el descuento: en pesos y en % (el otro, el equivalente) */
function ahorroDesc(vn,d){return r2((+vn||0)-aplicarDesc(vn,d))}
function pctDesc(x){return(Math.round(x*10)/10).toString().replace('.',',')+' %'}
function descTexto(vn,d){const a=ahorroDesc(vn,d);return d.tipo==='pct'?`${pctDesc(+d.v)} = ${fmt(a)} menos`:`${fmt(a)} menos (${vn?pctDesc(a/vn*100):'0 %'})`}
function descVigente(c,limite){const d=c&&c.desc;return d&&d.hasta&&limite&&ym(limite)<=d.hasta&&ym(limite)>=(d.desde||'0000-00')&&(!d.hastaFecha||limite<=d.hastaFecha)?d:null}
function valorNormalDe(c){return c&&c.valorNormal!=null?+c.valorNormal:+(c&&c.valor)||0}
function valorParaCuota(c,limite){return descVigente(c,limite)?aplicarDesc(valorNormalDe(c),c.desc):valorNormalDe(c)}
/* pone en la cuota o el valor con descuento (y lo marca) o el valor normal (y quita la marca) */
function ponerValorCuota(o,c){o.valor=valorParaCuota(c,o.limite);if(descVigente(c,o.limite)){o.desc=JSON.parse(JSON.stringify(c.desc));o.valorNormal=valorNormalDe(c)}else{delete o.desc;delete o.valorNormal}}
function mesesDesc(limite,hasta){const a=ym(limite),[y1,m1]=a.split('-').map(Number),[y2,m2]=hasta.split('-').map(Number);return Math.max(1,(y2-y1)*12+(m2-m1)+1)}
function asegurarRecurrentes(){
  if(!DB)return;const lh=limpiarHuerfanas()+quitarAdelantadas()+unaAMitad()+corregirPagosA43()+quitarBdbViejaA56();if(lh)programarSync();const hoy=hoyISO(),hoyM=ymHoy();const series={};
  vivos('cuentas').forEach(c=>{if(!c.serie)return;const s=series[c.serie];if(!s||c.limite>s.limite)series[c.serie]=c});
  /* una serie con alguna cuota eliminada después de la última viva no vuelve a crear cuotas */
  const borradas={};(DB.cuentas||[]).forEach(c=>{if(c.borrado&&c.recurrente===false&&c.serie&&(!borradas[c.serie]||c.limite>borradas[c.serie]))borradas[c.serie]=c.limite});
  let n=0;
  Object.values(series).forEach(u=>{if(borradas[u.serie]&&borradas[u.serie]>=u.limite&&u.fin!==false)return;let ult=u;let guard=0;
    const toca=c=>{const r=repiteDe(c);if(r==='no'||c.fin||!c.limite||esUltimaCuota(c))return false;
      if(calc(c).completo)return true;return r==='mes'?ym(c.limite)<hoyM:c.limite<hoy};
    while(toca(ult)&&guard++<48){
      const r=repiteDe(ult),sg=siguienteFecha(ult);let id=ult.serie+'-'+(r==='mes'?ym(sg.limite):sg.limite);
      {const y0=porId('cuentas',id);if(y0&&!y0.borrado&&!(y0.limite>ult.limite))id+='-'+uid().slice(0,4)} /* tras mover cuotas de mes, ese id puede ser de otra cuota: no la reusa */
      const ya=porId('cuentas',id);if(ya){if(ya.borrado&&!ult.fin&&(ya.limpiada||(ya.recurrente!==false&&repiteDe(ya)!=='no'))&&!(DB.pagos||[]).some(p=>p.cuentaId===ya.id)){/* la quitó la limpieza (1.2.0 arreglo 1 la quitaba de más) o era una cuota adelantada: vuelve, con los datos de la anterior */ya.borrado=false;ya.limpiada=false;ya.fin=false;
        if(ya.adelantada){['nombre','categoria','valor','compartida','duenio','entre','division','recordar','link','icono','nota','periodo','credito','seguro','tasa','tasaU','tasaEM','tasaEA','tasaMora','cuotas'].forEach(k=>{if(ult[k]===undefined)delete ya[k];else ya[k]=JSON.parse(JSON.stringify(ult[k]))});if(ult.cuotas)ya.cuota=(ult.cuota||1)+1;if(ya.compartida&&ya.division&&ya.division.tipo==='una')ya.division={tipo:'mitad'};delete ya.adelantada;if(ult.desc)ponerValorCuota(ya,ult)}guardar('cuentas',ya,{silencio:true});n++}else if(ya.borrado)break;ult=ya;continue}
      const nc=Object.assign({},ult,{id,limite:sg.limite,corte:sg.corte||'',creadoPor:ult.creadoPor,creada:Date.now()});delete nc.borrado;
      if(ult.desc)ponerValorCuota(nc,ult); /* con descuento: esta cuota lo lleva si aún está en sus meses; si no, vuelve al valor normal */
      if(ult.cuotas)nc.cuota=(ult.cuota||1)+1;
      if(nc.compartida&&nc.division&&nc.division.tipo==='una')nc.division={tipo:'mitad'}; /* "La paga una persona" fue solo para esa cuota: la siguiente arranca mitad y mitad */
      if(r==='quincena'){nc.diaQ=diaAncla(ult);nc.periodo='quincenal';nc.quincena=pISO(sg.limite).getDate()<=15?1:2}
      guardar('cuentas',nc,{silencio:true});ult=nc;n++}});
  if(n)programarSync();return n}

/* ---------- textos de avisos (con «pid» que se cambia por el nombre al mostrar) ---------- */
const T=pid=>'«'+pid+'»';
function textoAviso(s,enT2){return esc(s).replace(/«([^»]+)»/g,(m,pid)=>esc(nombreDe(pid))+(enT2&&pid===yo().id?' (tú)':''))}
function faltasTexto(c,faltaTras){const fs=personas().filter(p=>faltaTras[p.id]>0).map(p=>fmt(faltaTras[p.id])+' por parte de '+T(p.id));
  if(!fs.length)return'Cada uno ya puso su parte: recibo pagado completo ✓';return'Falta '+listaNombres(fs)+'.'}

/* ---------- nube (Google Apps Script) ---------- */
async function api(accion,datos={},{timeout=45000}={}){
  const url=nubeUrl();if(!url)throw new Error('sin-nube');
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),timeout);
  try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({accion,token:SES&&SES.token,version:VERSION},datos)),signal:ctl.signal});
    const j=await r.json();if(!j.ok){const e=new Error(j.error||'error');e.code=j.codigo;e.detalle=j.detalle;throw e}return j}
  finally{clearTimeout(t)}}
let syncTimer=null,syncando=false;
function programarSync(){if(!enNube())return;clearTimeout(syncTimer);syncTimer=setTimeout(()=>sincronizar(),1500)}
async function sincronizar({forzar}={}){
  if(!enNube()||syncando)return false;if(!navigator.onLine&&!forzar)return false;syncando=true;
  try{
    const enviar={};const llaves=Object.keys(COLA);
    for(const k of llaves){const [col,id]=k.split(':');if(col==='hogar'){enviar.hogar=[DB.hogar];continue}const r=porId(col,id);if(r)(enviar[col]=enviar[col]||[]).push(r)}
    const modEnviado={};llaves.forEach(k=>{const [col,id]=k.split(':');const r=col==='hogar'?DB.hogar:porId(col,id);modEnviado[k]=r&&r.mod});
    const res=await api('sync',{desde:CFG.ultimoSync||0,cambios:enviar});
    llaves.forEach(k=>{const [col,id]=k.split(':');const r=col==='hogar'?DB.hogar:porId(col,id);if(!r||r.mod===modEnviado[k])delete COLA[k]});
    const nuevosAvisos=[];
    for(const col of Object.keys(res.cambios||{})){
      for(const rec of res.cambios[col]){
        if(col==='hogar'){if(!COLA['hogar:h']||rec.mod>=DB.hogar.mod)DB.hogar=rec;continue}
        if(!DB[col])continue;const a=DB[col];const i=a.findIndex(r=>r.id===rec.id);
        if(i<0){a.push(rec);if(col==='avisos'&&rec.pid!==SES.pid&&!rec.privado&&!rec.borrado&&Date.now()-(+rec.fecha||0)<2*864e5)nuevosAvisos.push(rec)}
        else if(!COLA[col+':'+rec.id]||rec.mod>=a[i].mod)a[i]=rec}}
    CFG.ultimoSync=res.ahora;saveCfg();store.set('cc-cola',COLA);saveDB();
    if(nuevosAvisos.length&&CFG.ultimoSyncPrevio)nuevosAvisos.filter(a=>(typeof avisoDeCuentaVisible!=='function'||avisoDeCuentaVisible(a))&&(a.tipo==='edicion'?CFG.notifEdit!==false:CFG.notifOtro)).slice(-3).forEach(a=>notificar(textoPlano(a.t1),textoPlano(a.t2),{go:a.tipo==='edicion'&&a.cuentaId?'#detalle/'+a.cuentaId:'#avisos/'+a.id,aviso:a.id}));
    CFG.ultimoSyncPrevio=1;saveCfg();
    depurarAvisos();
    await subirRecibosPendientes();
    asegurarRecurrentes();
    if(typeof refrescar==='function')refrescar();
    return true}
  catch(e){if(e.code==='sesion'){toast('Tu sesión venció: vuelve a iniciar sesión.');cerrarSesion(true)}return false}
  finally{syncando=false}}
const textoPlano=s=>String(s||'').replace(/«([^»]+)»/g,(m,pid)=>nombreDe(pid));
/* sube a la nube los comprobantes propios que aún no están. Si el archivo no quedó guardado en este celular, o la nube lo rechaza,
   queda anotado en el comprobante (así el otro celular dice por qué no lo ve) y el último error se ve en Menú › Nube */
/* identifica este celular (para saber si un comprobante se adjuntó aquí) */
const DISP=(()=>{try{let d=localStorage.getItem('cc-disp');if(!d){d=uid();localStorage.setItem('cc-disp',d)}return d}catch(e){return''}})();
async function subirRecibosPendientes(){let subidos=0;
  for(const r of vivos('recibos').filter(r=>!r.driveId&&r.pid===SES.pid&&r.errSubida!=='grande')){
    const b=await idb.get(r.id).catch(()=>null);if(!b){if(!r.sinArchivo&&DISP&&r.disp===DISP){r.sinArchivo=true;guardar('recibos',r,{silencio:true})}continue}
    try{const j=await api('subirRecibo',{id:r.id,nombre:r.nombre,mime:r.mime,b64:await blobToB64(b)},{timeout:120000});r.driveId=j.driveId;delete r.sinArchivo;delete r.errSubida;guardar('recibos',r,{silencio:true});subidos++;if(CFG.errRecibo){CFG.errRecibo=null;saveCfg()}}
    catch(e){CFG.errRecibo={t:Date.now(),m:String(e.detalle||e.message||e).slice(0,160)};saveCfg();if(e.message==='grande'){r.errSubida='grande';guardar('recibos',r,{silencio:true});continue}break}}
  if(subidos)programarSync();
  if(Object.keys(COLA).length){const res=await api('sync',{desde:CFG.ultimoSync,cambios:colaEnviar()}).catch(()=>null);if(res){COLA={};store.set('cc-cola',COLA);CFG.ultimoSync=res.ahora;saveCfg()}}}
function colaEnviar(){const e={};Object.keys(COLA).forEach(k=>{const [col,id]=k.split(':');if(col==='hogar'){e.hogar=[DB.hogar];return}const r=porId(col,id);if(r)(e[col]=e[col]||[]).push(r)});return e}
/* si el comprobante no dice que ya subió, igual se pregunta a la nube: puede que ya esté allá y el aviso de "subido" aún no haya llegado */
async function archivoDe(r){let b=await idb.get(r.id).catch(()=>null);if(b)return b;
  if(enNube()){try{const j=await api('bajarRecibo',{id:r.id},{timeout:120000});b=b64ToBlob(j.b64,r.mime);await idb.set(r.id,b);return b}catch(e){if(!r.driveId&&e.message==='no-existe')return null;throw e}}
  return null}

/* ---------- seguridad: contraseña, PIN y huella ---------- */
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function hashClave(clave,sal){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(clave),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(sal),iterations:150000,hash:'SHA-256'},k,256);return b64u(bits)}
const huellaPosible=async()=>{try{return!!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}};
async function crearHuella(){const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Cuentas Claras'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:(SES&&SES.correo)||'cuentas-claras',displayName:(SES&&SES.nombre)||'Cuentas Claras'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
  return b64u(c.rawId)}
async function pedirHuella(){await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64u(CFG.huella)}],userVerification:'required',timeout:60000}});return true}

/* ---------- notificaciones ---------- */
async function notificar(titulo,cuerpo,data={}){
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  try{const r=await navigator.serviceWorker.ready;await r.showNotification(titulo,{body:cuerpo,icon:'icon-192.png',badge:'badge-96.png',tag:data.tag||undefined,data})}
  catch(e){try{new Notification(titulo,{body:cuerpo,icon:'icon-192.png'})}catch(_){}}}
/* recordatorios: 3 días antes, 1 día antes, el día y, si se vence, sin llenar de avisos:
   a los 1, 3 y 7 días de vencida y después una vez por semana, hasta 2 meses */
const VENCIDA_DIAS=[1,3,7,14,21,28,35,42,49,56];
const recordarDe=c=>Object.assign({d3:true,d1:true,dia:true,vence:true},c.recordar||{});
function textoRecordatorio(c,clave,d){
  if(clave==='d3')return'Faltan 3 días para pagar '+c.nombre;
  if(clave==='d1')return'Mañana vence '+c.nombre;
  if(clave==='dia')return'Hoy vence '+c.nombre;
  const v=vencInfo(c);if(v&&v.n>1)return c.nombre+' lleva '+v.lleva+' vencida · debes '+v.n+' cuotas';
  return c.nombre+(d===1?' venció ayer':' lleva '+(v?v.lleva:d+' días')+' vencida')}
function revisarRecordatorios(){
  if(!DB||!CFG.notifRec)return;const ahora=new Date();if(ahora.getHours()<CFG.hora||ahora.getHours()>=21)return;
  const hoy=hoyISO();const env=store.get('cc-rec-env')||{};let cambio=false;
  vivos('cuentas').forEach(c=>{if(!c.limite)return;if(!esDeCuenta(c,yo().id))return;const x=calc(c);if(x.completo)return;
    const r=recordarDe(c);const d=dias(hoy,c.limite);let key=null;
    if(r.d3&&d===3)key='d3';else if(r.d1&&d===1)key='d1';else if(r.dia&&d===0)key='dia';
    else if(r.vence&&d<0&&VENCIDA_DIAS.includes(-d))key='vence';
    if(!key)return;const k=c.id+':'+key+(key==='vence'?':'+hoy:'');if(env[k])return;
    env[k]=Date.now();cambio=true;const f=x.falta[yo().id];notificar(textoRecordatorio(c,key,-d),(f?'Te faltan '+fmt(f):'Valor '+fmt(c.valor))+' · pagar hasta '+fDia(c.limite),{go:'#detalle/'+c.id,tag:c.id})});
  if(podarRecEnv(env)||cambio)store.set('cc-rec-env',env)}
/* la lista de recordatorios ya enviados no crece sin fin: se quitan los de más de 70 días */
function podarRecEnv(env){let n=0;const lim=Date.now()-70*864e5;for(const k of Object.keys(env)){const v=env[k];const f=/:(\d{4}-\d{2}-\d{2})$/.exec(k);
  const c=DB&&porId('cuentas',k.split(':')[0]);if(!c||c.borrado||(typeof v==='number'&&v>1&&v<lim)||(f&&pISO(f[1])<lim)){delete env[k];n++}}return n}

/* ---------- limpieza de avisos viejos ----------
   Cada persona deja de ver los avisos de más de N días (Ajustes › Notificaciones, por defecto 60).
   Cuando todos a los que les llegó ya los ocultaron, quedan como borrados en la nube. Una vez al día. */
function depurarAvisos({forzar}={}){
  if(!DB||!SES)return 0;const dd=CFG.avisosDias===undefined?60:+CFG.avisosDias;if(!dd)return 0;
  if(!forzar&&Date.now()-(+store.get('cc-dep')||0)<12*3600e3)return 0;store.set('cc-dep',Date.now());
  const me=yo().id,lim=Date.now()-dd*864e5,ps=personas().map(p=>p.id);let n=0;
  vivos('avisos').forEach(a=>{if(!(+a.fecha<lim))return;const quien=Array.isArray(a.para)&&a.para.length?a.para.filter(p=>ps.includes(p)).concat(a.pid&&ps.includes(a.pid)&&!a.para.includes(a.pid)?[a.pid]:[]):ps;
    const oc=a.ocultos||[];if(oc.includes(me)&&!quien.every(p=>oc.includes(p)))return;
    if(!oc.includes(me))a.ocultos=oc.concat(me);if(quien.every(p=>a.ocultos.includes(p))||a.privado)a.borrado=true;guardar('avisos',a,{silencio:true});n++});
  /* leídos: solo los que aún existen */
  const vivosId=new Set(vivos('avisos').map(a=>a.id));let m=0;for(const k of Object.keys(LEIDOS))if(!vivosId.has(k)){delete LEIDOS[k];m++}if(m)store.set('cc-leidos',LEIDOS);
  if(n)programarSync();return n}
