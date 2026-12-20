/**
 * Cuentas Claras · Cerebro en la nube (Google Apps Script)
 * Versión 2.8.1 (todo en Mi unidad › Apps › Cuentas Claras – App; arreglarCarpetas junta lo que quedó en otra carpeta)
 *
 * Guarda las cuentas en Google Sheets, los recibos en Google Drive
 * y llama a la IA (las llaves viven SOLO aquí, nunca en la app).
 *
 * Primera vez: ejecuta la función `configurar` una sola vez desde el editor.
 * Si aparece otra carpeta "Cuentas Claras – App": ejecuta `arreglarCarpetas` (la primera de la lista).
 * Llaves: Configuración del proyecto → Propiedades del script (ver la guía).
 */

const VERSION = '2.8.1';
const PROP = PropertiesService.getScriptProperties();
const COLECCIONES = ['cuentas', 'pagos', 'recibos', 'avisos'];
const IA_POR_DIA = 60; // usos de IA por hogar al día (protege los cupos gratis)

/* ====================== CARPETA EN DRIVE ======================
 * Todo vive en Mi unidad › Apps › Cuentas Claras – App, con Recibos y Respaldos adentro.
 * arreglarCarpetas (va primero para que sea la que el editor tiene elegida): vuelve a apuntar el Cerebro
 * a esa carpeta, pasa ahí lo que haya quedado en otra carpeta "Cuentas Claras – App" y devuelve la hoja.
 * No borra nada: la carpeta sobrante queda vacía para que la mandes a la papelera tú. */
const NOMBRE_CARPETA = 'Cuentas Claras – App';
function arreglarCarpetas() {
  const raiz = carpetaApp();
  const sub = n => { const it = raiz.getFoldersByName(n); return it.hasNext() ? it.next() : raiz.createFolder(n); };
  const destinos = { RECIBOS_ID: sub('Recibos'), RESPALDOS_ID: sub('Respaldos') };
  Object.keys(destinos).forEach(k => {
    const id = PROP.getProperty(k), d = destinos[k];
    if (id && id !== d.getId()) { try { juntar(DriveApp.getFolderById(id), d); } catch (e) { Logger.log(k + ': ' + e); } }
    PROP.setProperty(k, d.getId());
  });
  PROP.setProperty('CARPETA_ID', raiz.getId());
  if (PROP.getProperty('HOJA_ID')) {
    const hoja = DriveApp.getFileById(PROP.getProperty('HOJA_ID'));
    if (!estaEn(hoja, raiz)) hoja.moveTo(raiz);
  }
  Logger.log('Listo: el Cerebro usa Mi unidad › Apps › ' + NOMBRE_CARPETA + ' (' + raiz.getUrl() + '). Si había otra carpeta con ese nombre, quedó vacía: ya la puedes mandar a la papelera.');
}
/* la carpeta Mi unidad › Apps › Cuentas Claras – App (la crea solo si no existe) */
function carpetaApp() {
  const raizDrive = DriveApp.getRootFolder(); const apps = raizDrive.getFoldersByName('Apps'); let primera = null;
  while (apps.hasNext()) { const a = apps.next(); primera = primera || a; const it = a.getFoldersByName(NOMBRE_CARPETA); if (it.hasNext()) return it.next(); }
  return (primera || raizDrive.createFolder('Apps')).createFolder(NOMBRE_CARPETA);
}
/* pasa lo de una carpeta a otra; si ya hay algo con el mismo nombre, no lo toca (lo dice en el registro) */
function juntar(origen, destino) {
  const fs = origen.getFiles();
  while (fs.hasNext()) { const f = fs.next(); if (destino.getFilesByName(f.getName()).hasNext()) Logger.log('Ya estaba, no se movió: ' + f.getName()); else f.moveTo(destino); }
  const ds = origen.getFolders();
  while (ds.hasNext()) { const d = ds.next(); const it = destino.getFoldersByName(d.getName()); if (it.hasNext()) juntar(d, it.next()); else d.moveTo(destino); }
}
function estaEn(archivo, carpeta) { const ps = archivo.getParents(); while (ps.hasNext()) if (ps.next().getId() === carpeta.getId()) return true; return false; }

/* ====================== CONFIGURACIÓN INICIAL ====================== */
function configurar() {
  let ssId = PROP.getProperty('HOJA_ID');
  if (!ssId) {
    const ss = SpreadsheetApp.create('Cuentas Claras – Base de datos');
    ss.getSheets()[0].setName('Usuarios').appendRow(['correo', 'nombre', 'sal', 'hash', 'hogar', 'pid', 'tokenHash', 'creado', 'recHash', 'recVence']);
    ss.insertSheet('Hogares').appendRow(['id', 'codigo', 'json', 'srv']);
    ss.insertSheet('Datos').appendRow(['col', 'id', 'hogar', 'mod', 'srv', 'json']);
    ssId = ss.getId();
    PROP.setProperty('HOJA_ID', ssId);
  }
  /* carpeta: siempre Mi unidad › Apps › Cuentas Claras – App. Antes, si faltaba la propiedad CARPETA_ID,
     creaba otra carpeta en la raíz y movía la hoja allá (así apareció la carpeta repetida el 20 dic 2026). */
  if (!PROP.getProperty('CARPETA_ID') || !PROP.getProperty('RECIBOS_ID') || !PROP.getProperty('RESPALDOS_ID')) arreglarCarpetas();
  limpiarAzure();
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'respaldoNocturno').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('respaldoNocturno').timeBased().everyDays(1).atHour(3).inTimezone('America/Bogota').create();
  Logger.log('Listo. Hoja: https://docs.google.com/spreadsheets/d/' + ssId);
}

/* Borra una sola vez las propiedades viejas de Azure (AZURE_ACTIVO, AZURE_ENDPOINT, AZURE_LLAVE, AZURE_DESPLIEGUE…).
 * Corre sola con el primer pedido de la app después de publicar esta versión, o al ejecutar `configurar`. */
function limpiarAzure() {
  if (PROP.getProperty('LIMPIEZA_AZURE') === 'si') return;
  PROP.getKeys().filter(k => k.indexOf('AZURE_') === 0).forEach(k => PROP.deleteProperty(k));
  PROP.setProperty('LIMPIEZA_AZURE', 'si');
}

/* ====================== ENTRADA WEB ====================== */
function doGet() { return salida({ ok: true, app: 'cuentas-claras', version: VERSION }); }

function doPost(e) {
  try {
    limpiarAzure();
    const q = JSON.parse(e.postData.contents);
    const fn = ACCIONES[q.accion];
    if (!fn) throw fallo('accion');
    return salida(Object.assign({ ok: true }, fn(q) || {}));
  } catch (err) {
    return salida({ ok: false, error: err.codigo || 'error', detalle: err.codigo ? err.detalle : String(err.message || err), codigo: err.codigo === 'sesion' ? 'sesion' : undefined });
  }
}
function salida(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function fallo(codigo) { const e = new Error(codigo); e.codigo = codigo; return e; }

const ACCIONES = {
  estado: () => ({ version: VERSION }),
  registrar, entrar, unirse, recuperar, restablecer,
  sync, subirRecibo, bajarRecibo, ia, registrarPush, pushPrueba
};

/* ====================== HOJAS ====================== */
function hoja(n) { return SpreadsheetApp.openById(PROP.getProperty('HOJA_ID')).getSheetByName(n); }
function filas(n) { const sh = hoja(n); const v = sh.getDataRange().getValues(); return { sh, v }; }
function buscarUsuario(correo) {
  const { sh, v } = filas('Usuarios');
  for (let i = 1; i < v.length; i++) if (v[i][0] === correo) return { fila: i + 1, sh, u: { correo: v[i][0], nombre: v[i][1], sal: v[i][2], hash: v[i][3], hogar: v[i][4], pid: v[i][5], tokenHash: v[i][6], recHash: v[i][8], recVence: v[i][9] } };
  return null;
}
function leerHogar(id) {
  const { sh, v } = filas('Hogares');
  for (let i = 1; i < v.length; i++) if (v[i][0] === id) return { fila: i + 1, sh, h: JSON.parse(v[i][2]) };
  return null;
}
function guardarHogar(h, fila) {
  const sh = hoja('Hogares'); const srv = Date.now(); h.srv = srv;
  const row = [h.id, h.codigo, JSON.stringify(h), srv];
  if (fila) sh.getRange(fila, 1, 1, 4).setValues([row]); else sh.appendRow(row);
}

/* ====================== CUENTAS DE USUARIO ====================== */
function hashClave(clave, sal) {
  let h = Utilities.computeHmacSha256Signature(clave, sal);
  for (let i = 0; i < 2000; i++) h = Utilities.computeHmacSha256Signature(h, Utilities.newBlob(sal).getBytes());
  return Utilities.base64Encode(h);
}
const sha = s => Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s));
function nuevoToken(fila, sh) { const t = Utilities.getUuid() + Utilities.getUuid(); sh.getRange(fila, 7).setValue(sha(t)); return t; }
function validarCorreo(c) { c = String(c || '').trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c)) throw fallo('correo'); return c; }
function validarClave(c) { if (String(c || '').length < 8) throw fallo('clave'); return String(c); }
function intentos(correo, sumar) {
  const cache = CacheService.getScriptCache(); const k = 'f:' + correo; const n = +(cache.get(k) || 0);
  if (sumar) cache.put(k, String(n + 1), 600);
  if (n >= 6) throw fallo('bloqueo');
}
function codigoHogar() {
  const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const usados = filas('Hogares').v.map(r => r[1]);
  for (;;) { let c = ''; for (let i = 0; i < 6; i++) c += L[Math.floor(Math.random() * L.length)]; if (usados.indexOf(c) < 0) return c; }
}
function respuestaSesion(u, token) { const h = leerHogar(u.hogar).h; return { token, pid: u.pid, nombre: u.nombre, hogar: h }; }

function registrar(q) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const correo = validarCorreo(q.correo), clave = validarClave(q.clave), nombre = String(q.nombre || '').trim().slice(0, 30);
    if (!nombre) throw fallo('nombre');
    if (buscarUsuario(correo)) throw fallo('existe');
    const pid = Utilities.getUuid().replace(/-/g, '').slice(0, 16), sal = Utilities.getUuid();
    const h = { id: Utilities.getUuid(), codigo: codigoHogar(), personas: [{ id: pid, nombre, correo, unido: true }], cfg: { q1d: 1, q1h: 15, q2d: 16 }, mod: Date.now() };
    guardarHogar(h);
    const sh = hoja('Usuarios'); sh.appendRow([correo, nombre, sal, hashClave(clave, sal), h.id, pid, '', new Date(), '', '']);
    const token = nuevoToken(sh.getLastRow(), sh);
    return { token, pid, nombre, hogar: h };
  } finally { lock.releaseLock(); }
}
function entrar(q) {
  const correo = validarCorreo(q.correo); intentos(correo, false);
  const r = buscarUsuario(correo);
  if (!r || hashClave(String(q.clave || ''), r.u.sal) !== r.u.hash) { intentos(correo, true); throw fallo('credenciales'); }
  return respuestaSesion(r.u, nuevoToken(r.fila, r.sh));
}
function unirse(q) {
  const correo = validarCorreo(q.correo);
  const ya = buscarUsuario(correo);
  if (ya) return entrar(q); // ya tiene cuenta: entra normal
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const clave = validarClave(q.clave), nombre = String(q.nombre || '').trim().slice(0, 30) || correo.split('@')[0];
    const codigo = String(q.codigo || '').trim().toUpperCase();
    const { v } = filas('Hogares'); let fila = -1;
    for (let i = 1; i < v.length; i++) if (v[i][1] === codigo) fila = i + 1;
    if (fila < 0) throw fallo('codigo');
    const h = JSON.parse(v[fila - 1][2]);
    // sin límite de personas por hogar (antes eran máximo 2)
    const pid = Utilities.getUuid().replace(/-/g, '').slice(0, 16), sal = Utilities.getUuid();
    h.personas.push({ id: pid, nombre, correo, unido: true }); h.mod = Date.now();
    guardarHogar(h, fila);
    const sh = hoja('Usuarios'); sh.appendRow([correo, nombre, sal, hashClave(clave, sal), h.id, pid, '', new Date(), '', '']);
    const token = nuevoToken(sh.getLastRow(), sh);
    return { token, pid, nombre, hogar: h };
  } finally { lock.releaseLock(); }
}
function recuperar(q) {
  const correo = validarCorreo(q.correo); const r = buscarUsuario(correo);
  if (!r) return {}; // no revela si el correo existe
  const cache = CacheService.getScriptCache(); if (cache.get('rc:' + correo)) return {};
  cache.put('rc:' + correo, '1', 60);
  const cod = String(Math.floor(100000 + Math.random() * 900000));
  r.sh.getRange(r.fila, 9, 1, 2).setValues([[sha(cod + r.u.sal), Date.now() + 15 * 60e3]]);
  MailApp.sendEmail(correo, 'Tu código de Cuentas Claras', 'Hola ' + r.u.nombre + ',\n\nTu código para cambiar la contraseña es: ' + cod + '\n\nVence en 15 minutos. Si no lo pediste, ignora este correo.\n\nCuentas Claras');
  return {};
}
function restablecer(q) {
  const correo = validarCorreo(q.correo); intentos(correo, false); const r = buscarUsuario(correo);
  if (!r || !r.u.recHash || Date.now() > +r.u.recVence || sha(String(q.codigo || '') + r.u.sal) !== r.u.recHash) { intentos(correo, true); throw fallo('codigo-recuperar'); }
  const sal = Utilities.getUuid();
  r.sh.getRange(r.fila, 3, 1, 2).setValues([[sal, hashClave(validarClave(q.clave), sal)]]);
  r.sh.getRange(r.fila, 7).setValue(''); r.sh.getRange(r.fila, 9, 1, 2).setValues([['', '']]);
  return {};
}
function autenticar(q) {
  if (!q.token) throw fallo('sesion');
  const th = sha(String(q.token)); const { v } = filas('Usuarios');
  for (let i = 1; i < v.length; i++) if (v[i][6] && v[i][6] === th) return { correo: v[i][0], nombre: v[i][1], hogar: v[i][4], pid: v[i][5] };
  throw fallo('sesion');
}

/* ====================== SINCRONIZAR ====================== */
function sync(q) {
  const u = autenticar(q);
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const ahora = Date.now();
    const sh = hoja('Datos'); const v = sh.getDataRange().getValues(); const idx = {};
    for (let i = 1; i < v.length; i++) if (v[i][2] === u.hogar) idx[v[i][0] + ':' + v[i][1]] = i;
    const nuevas = [];
    const cambios = q.cambios || {};
    COLECCIONES.forEach(col => (cambios[col] || []).forEach(rec => {
      if (!rec || typeof rec.id !== 'string' || rec.id.length > 64) return;
      const json = JSON.stringify(rec); if (json.length > 45000) return;
      const k = col + ':' + rec.id; const i = idx[k];
      if (i !== undefined) {
        if (+rec.mod >= +v[i][3]) { v[i][3] = +rec.mod; v[i][4] = ahora; v[i][5] = json; sh.getRange(i + 1, 4, 1, 3).setValues([[+rec.mod, ahora, json]]); }
      } else { nuevas.push([col, rec.id, u.hogar, +rec.mod || ahora, ahora, json]); idx[k] = -1; }
    }));
    if (nuevas.length) sh.getRange(sh.getLastRow() + 1, 1, nuevas.length, 6).setValues(nuevas);
    if (cambios.hogar && cambios.hogar[0]) {
      const hh = leerHogar(u.hogar); const llega = cambios.hogar[0];
      (llega.personas || []).forEach(p => {
        const m = hh.h.personas.filter(x => x.id === p.id)[0]; if (!m) return;
        if (p.nombre) m.nombre = String(p.nombre).slice(0, 30);
        // perfil (foto e historial): solo cada persona cambia el suyo, y gana el más reciente
        if (p.id === u.pid && +p.pmod > (+m.pmod || 0)) {
          const f = String(p.foto || '');
          m.foto = (f.length < 60000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(f)) ? f : '';
          m.hist = +p.hist || 0; m.pmod = +p.pmod;
        }
      });
      if (llega.cfg) hh.h.cfg = { q1d: +llega.cfg.q1d || 1, q1h: +llega.cfg.q1h || 15, q2d: +llega.cfg.q2d || 16 };
      hh.h.mod = ahora; guardarHogar(hh.h, hh.fila);
    }
    const desde = +q.desde || 0; const sale = {};
    const v2 = sh.getDataRange().getValues();
    for (let i = 1; i < v2.length; i++) {
      if (v2[i][2] !== u.hogar || +v2[i][4] <= desde) continue;
      (sale[v2[i][0]] = sale[v2[i][0]] || []).push(JSON.parse(v2[i][5]));
    }
    const h = leerHogar(u.hogar).h;
    if (+h.srv > desde) sale.hogar = [h];
    /* avisos nuevos para la otra persona: se mandan por push al terminar */
    (cambios.avisos || []).forEach(a => { if (a && idx['avisos:' + a.id] === -1 && !a.privado) pushPendientes.push({ a, h }); });
    return { ahora, cambios: sale };
  } finally { lock.releaseLock(); enviarPushPendientes(u); }
}
const pushPendientes = [];
function enviarPushPendientes(u) {
  while (pushPendientes.length) { const x = pushPendientes.shift(); try { pushAviso(u, x.a, x.h); } catch (e) { console.log('push: ' + e); } }
}

/* ====================== AVISOS PUSH (Firebase Cloud Messaging) ======================
 * Como un timbre: cuando una persona registra un pago, el Cerebro "toca el timbre"
 * del otro celular aunque la app esté cerrada.
 * Necesita la propiedad del script FCM_CUENTA = el JSON completo de la cuenta de servicio de Firebase.
 * Sin ella todo sigue igual (los avisos llegan al abrir la app). */
const COL_PUSH = 11; // columna K de Usuarios: celulares registrados para push
function registrarPush(q) {
  const u = autenticar(q); const r = buscarUsuario(u.correo); if (!r) throw fallo('sesion');
  const token = String(q.push || '').slice(0, 400); if (!token) throw fallo('push');
  if (r.sh.getRange(1, COL_PUSH).getValue() !== 'push') r.sh.getRange(1, COL_PUSH).setValue('push');
  let lista = []; try { lista = JSON.parse(r.sh.getRange(r.fila, COL_PUSH).getValue() || '[]'); } catch (e) { }
  lista = lista.filter(x => x.t !== token);
  lista.unshift({ t: token, on: q.activo !== false, ed: q.ediciones !== false, f: Date.now() });
  r.sh.getRange(r.fila, COL_PUSH).setValue(JSON.stringify(lista.slice(0, 3)));
  return { push: !!PROP.getProperty('FCM_CUENTA'), celulares: Math.min(3, lista.length) };
}
/* "Probar aviso con la app cerrada" (Ajustes › Notificaciones): manda un push a TUS celulares registrados.
 * Dice si falta FCM_CUENTA, si este celular no se ha registrado o qué respondió Firebase. */
function pushPrueba(q) {
  const u = autenticar(q); const r = buscarUsuario(u.correo); if (!r) throw fallo('sesion');
  let lista = []; try { lista = JSON.parse(r.sh.getRange(r.fila, COL_PUSH).getValue() || '[]'); } catch (e) { }
  if (!PROP.getProperty('FCM_CUENTA')) return { fcm: false, celulares: lista.length };
  const codigos = []; const quedan = lista.filter(x => { const c = enviarFCM(x.t, 'Cuentas Claras', 'Prueba: así te llegan los avisos con la app cerrada ✓', '#avisos'); codigos.push(c); return c !== 'borrar'; });
  if (quedan.length !== lista.length) r.sh.getRange(r.fila, COL_PUSH).setValue(JSON.stringify(quedan));
  return { fcm: true, celulares: lista.length, enviados: codigos.filter(c => c === 200).length, codigos: codigos.map(String) };
}
function pushAviso(u, a, h) {
  if (!PROP.getProperty('FCM_CUENTA')) return;
  const nombre = pid => { const p = (h.personas || []).filter(x => x.id === pid)[0]; return p ? p.nombre : 'alguien del hogar'; };
  // si el aviso dice a quiénes les toca (cuentas compartidas solo con algunos), solo a ellos les llega
  const para = Array.isArray(a.para) && a.para.length ? a.para : null;
  const plano = t => String(t || '').replace(/«([^»]+)»/g, (m, pid) => nombre(pid));
  const titulo = plano(a.t1).slice(0, 120), cuerpo = plano(a.t2).slice(0, 400);
  const { sh, v } = filas('Usuarios');
  for (let i = 1; i < v.length; i++) {
    if (v[i][4] !== u.hogar || v[i][5] === u.pid) continue;
    if (para && para.indexOf(v[i][5]) < 0) continue;
    let lista = []; try { lista = JSON.parse(v[i][COL_PUSH - 1] || '[]'); } catch (e) { }
    const antes = lista.length;
    // cuenta editada: abre la cuenta y respeta el interruptor "Cuando … edita una cuenta" (ed)
    const go = a.tipo === 'edicion' && a.cuentaId ? '#detalle/' + a.cuentaId : '#avisos/' + a.id;
    const quiere = x => a.tipo === 'edicion' ? (x.ed === undefined ? x.on : x.ed) : x.on;
    lista = lista.filter(x => !quiere(x) || enviarFCM(x.t, titulo, cuerpo, go) !== 'borrar');
    if (lista.length !== antes) sh.getRange(i + 1, COL_PUSH).setValue(JSON.stringify(lista));
  }
}
function enviarFCM(token, titulo, cuerpo, go) {
  const cta = JSON.parse(PROP.getProperty('FCM_CUENTA'));
  const r = UrlFetchApp.fetch('https://fcm.googleapis.com/v1/projects/' + cta.project_id + '/messages:send', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + accesoFCM(cta) },
    payload: JSON.stringify({ message: { token, notification: { title: titulo, body: cuerpo }, data: { go },
      android: { priority: 'high', notification: { channel_id: 'cc-avisos', icon: 'ic_stat_cc', color: '#17604A' } } } })
  });
  const c = r.getResponseCode();
  if (c === 404 || (c === 400 && /UNREGISTERED|INVALID_ARGUMENT/.test(r.getContentText()))) return 'borrar'; // ese celular ya no tiene la app
  if (c !== 200) console.log('FCM ' + c + ': ' + r.getContentText().slice(0, 300));
  return c;
}
function accesoFCM(cta) {
  const cache = CacheService.getScriptCache(); const guardado = cache.get('fcm-acceso'); if (guardado) return guardado;
  const ahora = Math.floor(Date.now() / 1000);
  const b64 = o => Utilities.base64EncodeWebSafe(typeof o === 'string' ? o : JSON.stringify(o)).replace(/=+$/, '');
  const firmar = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: cta.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: cta.token_uri || 'https://oauth2.googleapis.com/token', iat: ahora, exp: ahora + 3600 });
  const jwt = firmar + '.' + Utilities.base64EncodeWebSafe(Utilities.computeRsaSha256Signature(firmar, cta.private_key)).replace(/=+$/, '');
  const r = UrlFetchApp.fetch(cta.token_uri || 'https://oauth2.googleapis.com/token', { method: 'post', payload: { grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt } });
  const t = JSON.parse(r.getContentText()).access_token; cache.put('fcm-acceso', t, 3000); return t;
}
/* Prueba desde el editor: manda un aviso de prueba a todos tus celulares registrados. */
function probarPush() {
  const { v } = filas('Usuarios');
  for (let i = 1; i < v.length; i++) { let l = []; try { l = JSON.parse(v[i][COL_PUSH - 1] || '[]'); } catch (e) { }
    l.forEach(x => Logger.log(v[i][1] + ': ' + enviarFCM(x.t, 'Cuentas Claras', 'Así te llegarán los avisos del otro celular.', '#avisos'))); }
}

/* ====================== RECIBOS EN DRIVE (calidad original) ====================== */
function carpetaHogar(hogar) {
  const raiz = DriveApp.getFolderById(PROP.getProperty('RECIBOS_ID'));
  const it = raiz.getFoldersByName(hogar); return it.hasNext() ? it.next() : raiz.createFolder(hogar);
}
function subirRecibo(q) {
  const u = autenticar(q);
  if (!/^[a-z0-9]{6,32}$/i.test(q.id || '')) throw fallo('id');
  const bytes = Utilities.base64Decode(q.b64); if (bytes.length > 20e6) throw fallo('grande');
  const c = carpetaHogar(u.hogar); const ya = c.getFilesByName(q.id);
  if (ya.hasNext()) return { driveId: ya.next().getId() };
  const f = c.createFile(Utilities.newBlob(bytes, q.mime || 'application/octet-stream', q.id));
  f.setDescription(String(q.nombre || '').slice(0, 200));
  return { driveId: f.getId() };
}
function bajarRecibo(q) {
  const u = autenticar(q);
  const it = carpetaHogar(u.hogar).getFilesByName(String(q.id || ''));
  if (!it.hasNext()) throw fallo('no-existe');
  const f = it.next(); return { b64: Utilities.base64Encode(f.getBlob().getBytes()), mime: f.getMimeType() };
}

/* ====================== RESPALDO CADA NOCHE (3 a. m.) ====================== */
function respaldoNocturno() {
  const carpeta = DriveApp.getFolderById(PROP.getProperty('RESPALDOS_ID'));
  const nombre = 'Respaldo Cuentas Claras ' + Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd');
  DriveApp.getFileById(PROP.getProperty('HOJA_ID')).makeCopy(nombre, carpeta);
  const todos = []; const it = carpeta.getFiles(); while (it.hasNext()) todos.push(it.next());
  todos.sort((a, b) => b.getDateCreated() - a.getDateCreated()).slice(30).forEach(f => f.setTrashed(true)); // guarda los últimos 30
}

/* ====================== INTELIGENCIA ARTIFICIAL (solo Gemini) ======================
 * Usa la llave GEMINI_LLAVE. Prueba en orden los modelos de la propiedad GEMINI_MODELOS
 * (si no existe: gemini-3.5-flash-lite y luego gemini-3.6-flash); si uno ya no existe, pasa al siguiente.
 * Para sumar otra IA más adelante: una función llamarX como llamarGemini y un paso más en rotarIA.
 * La app nunca muestra qué proveedor respondió.
 */
const PROMPTS = {
  recibo: 'Lee este recibo o factura colombiana y responde SOLO un objeto JSON con estas llaves: ' +
    '"nombre" (servicio o empresa en pocas palabras, ej. "Energía", "Internet Claro"), "empresa", ' +
    '"valor" (número entero en pesos, el total a pagar, sin puntos ni signos), ' +
    '"fechaCorte" (AAAA-MM-DD o null), "pagarHasta" (fecha límite de pago AAAA-MM-DD o null), ' +
    '"referencia" (número de referencia o contrato, o null), ' +
    '"categoria" (una de: Hogar, Servicios, Créditos, Celular, Otros), "paginaPago" (URL de pago si aparece, o null). ' +
    'Si un dato no aparece, usa null. No inventes datos.',
  columnas: function (q) {
    return 'Tengo una tabla de cuentas por pagar. Encabezados (con su índice desde 0): ' +
      JSON.stringify((q.encabezados || []).map((h, i) => i + ': ' + h)) + '. Primeras filas: ' + JSON.stringify(q.muestra || []) +
      '. Responde SOLO un objeto JSON que diga en qué índice de columna está cada dato, o -1 si no está: ' +
      '{"nombre":, "categoria":, "valor":, "corte":, "limite":, "compartida":, "parte":, "link":, "periodo":, "quincena":, "repite":, "nota":}. ' +
      '"limite" es la fecha límite de pago; "corte" la fecha de corte; "parte" cómo se divide entre dos personas; "periodo" si es mensual o quincenal. No inventes.';
  }
};

const LLAVES_IA = ['GEMINI_LLAVE'];
function ia(q) {
  const u = autenticar(q);
  /* sin ninguna llave la IA no puede funcionar: se dice claro (antes salía "no disponible" sin más) */
  if (!LLAVES_IA.some(k => PROP.getProperty(k))) throw fallo('ia-sin-llave');
  if (q.tarea === 'prueba') return { prueba: diagnosticoIA() };
  const hoyK = 'ia:' + u.hogar + ':' + Utilities.formatDate(new Date(), 'America/Bogota', 'yyyyMMdd');
  const usados = +(PROP.getProperty(hoyK) || 0); if (usados >= IA_POR_DIA) throw fallo('ia-cupo');
  PROP.setProperty(hoyK, String(usados + 1));
  const prompt = q.tarea === 'recibo' ? PROMPTS.recibo : q.tarea === 'columnas' ? PROMPTS.columnas(q) : null;
  if (!prompt) throw fallo('tarea');
  const archivo = q.tarea === 'recibo' ? { mime: String(q.mime || 'image/jpeg'), b64: q.b64 } : null;
  if (archivo && !archivo.b64) throw fallo('archivo');
  const r = rotarIA(prompt, archivo);
  if (!r.datos) { const e = fallo('ia-falla'); e.detalle = r.motivos.join(' · ').slice(0, 200); throw e; }
  return { datos: r.datos };
}

function rotarIA(prompt, archivo) {
  const cache = CacheService.getScriptCache();
  if (cache.get('ia-pausa:Gemini')) return { datos: null, motivos: ['Gemini: en pausa por un error reciente'] };
  try {
    const j = extraerJSON(llamarGemini(prompt, archivo));
    return j ? { datos: j, motivos: [] } : { datos: null, motivos: ['Gemini: respuesta sin datos'] };
  } catch (e) {
    const s = String(e.message || e);
    const cupo = /429|quota|rate|exhaust|limit/i.test(s);
    cache.put('ia-pausa:Gemini', '1', cupo ? 600 : 60); // cupo agotado: 10 min; otro error: 1 min
    console.warn('IA Gemini: ' + s.slice(0, 300));
    return { datos: null, motivos: ['Gemini: ' + motivoIA(s)] };
  }
}
const motivoIA = s => /429|quota|rate|exhaust|limit/i.test(s) ? 'cupo agotado' : /^40[13]/.test(s) ? 'llave no válida' : /^404/.test(s) ? 'ningún modelo de GEMINI_MODELOS existe' : 'error ' + s.slice(0, 3);
/* qué responde, para el botón "Probar la IA" de la app (no gasta el cupo del día): dice el modelo y cuánto tardó */
function diagnosticoIA() {
  if (!PROP.getProperty('GEMINI_LLAVE')) return ['Gemini: sin llave'];
  const t0 = Date.now();
  try { const t = llamarGemini('Responde solo este JSON: {"ok": true}', null); const seg = Math.round((Date.now() - t0) / 1000);
    return ['Gemini: ' + (extraerJSON(t) ? 'responde ✓' : 'responde, pero raro') + ' (' + MODELO_USADO + ', ' + seg + ' s)']; }
  catch (e) { return ['Gemini: ' + motivoIA(String(e.message || e))]; }
}
function extraerJSON(t) {
  t = String(t || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/```json|```/g, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0 || b < a) return null;
  try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; }
}
function pedir(url, headers, cuerpo) {
  const r = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', headers, payload: JSON.stringify(cuerpo), muteHttpExceptions: true });
  const code = r.getResponseCode(), txt = r.getContentText();
  if (code >= 300) throw new Error(code + ' ' + txt.slice(0, 300));
  return JSON.parse(txt);
}

let MODELO_USADO = '';
function llamarGemini(prompt, archivo) {
  const key = PROP.getProperty('GEMINI_LLAVE'); if (!key) return null;
  const modelos = (PROP.getProperty('GEMINI_MODELOS') || 'gemini-3.5-flash-lite,gemini-3.6-flash').split(',');
  const parts = [{ text: prompt }]; if (archivo) parts.unshift({ inline_data: { mime_type: archivo.mime, data: archivo.b64 } });
  let ultimo;
  for (let i = 0; i < modelos.length; i++) {
    try {
      const j = pedir('https://generativelanguage.googleapis.com/v1beta/models/' + modelos[i].trim() + ':generateContent', { 'x-goog-api-key': key },
        { contents: [{ parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0 } });
      MODELO_USADO = modelos[i].trim();
      return ((j.candidates || [])[0] || {}).content.parts.map(p => p.text || '').join('');
    } catch (e) { ultimo = e; if (!/^404|^400/.test(String(e.message))) throw e; } // modelo no disponible: prueba el siguiente
  }
  throw ultimo;
}
/* Prueba rápida desde el editor: dice qué IA responde (sin gastar el cupo diario de la app) */
function probarIA() {
  diagnosticoIA().forEach(l => Logger.log(l));
}
