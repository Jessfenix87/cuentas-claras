/* Cuentas Claras · app sin internet · versión 1.0.1 arreglo 2 */
const C='cc-2.10.0-a67';
const BASE=['./','index.html','core.js','app.js','excel.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','badge-96.png','lib/qrcode.js','nativo.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='cc-compartido').map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 /* recibo compartido desde otra app (menú Compartir de Android) */
 if(e.request.method==='POST'&&u.origin===location.origin&&u.pathname.endsWith('/compartir')){e.respondWith((async()=>{
   const fd=await e.request.formData();const fs=fd.getAll('recibo').filter(f=>f&&f.size);
   const c=await caches.open('cc-compartido');for(const k of await c.keys())await c.delete(k);
   let i=0;for(const f of fs){await c.put('./compartido/'+(i++),new Response(f,{headers:{'Content-Type':f.type||'application/octet-stream','X-Nombre':encodeURIComponent(f.name||'comprobante')}}))}
   return Response.redirect('./?compartido=1#elegir',303)})());return}
 if(e.request.method!=='GET'||/script\.google(usercontent)?\.com/.test(u.host))return;
 if(u.origin===location.origin){ /* la app: primero internet (para recibir actualizaciones); si no hay, la copia guardada */
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return}
 if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){ /* letra Inter: la copia guardada primero */
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();const g=(e.notification.data||{}).go;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){if(g)c.postMessage({ccGo:g});return c.focus()}}return self.clients.openWindow(g?'./?go='+encodeURIComponent(g):'./')}))});
