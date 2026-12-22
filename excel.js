/* Cuentas Claras · Excel sin librerías externas (leer y crear .xlsx, leer .csv) y ZIP para descargar recibos */
(function(){
'use strict';
const enc=new TextEncoder(),dec=new TextDecoder();
/* ---------- CRC32 ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u8){let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=CRC[(c^u8[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
/* ---------- ZIP (escribir, sin compresión) ---------- */
function zip(files){ /* files: [{name, data:Uint8Array}] → Blob */
  const parts=[],central=[];let off=0;
  const dt=new Date(),dosT=(dt.getHours()<<11)|(dt.getMinutes()<<5)|(dt.getSeconds()>>1),dosD=((dt.getFullYear()-1980)<<9)|((dt.getMonth()+1)<<5)|dt.getDate();
  for(const f of files){
    const nm=enc.encode(f.name),d=f.data,c=crc32(d);
    const h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,dosT,true);h.setUint16(12,dosD,true);
    h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),nm,d);
    const cd=new DataView(new ArrayBuffer(46));
    cd.setUint32(0,0x02014b50,true);cd.setUint16(4,20,true);cd.setUint16(6,20,true);cd.setUint16(8,0x0800,true);cd.setUint16(10,0,true);cd.setUint16(12,dosT,true);cd.setUint16(14,dosD,true);
    cd.setUint32(16,c,true);cd.setUint32(20,d.length,true);cd.setUint32(24,d.length,true);cd.setUint16(28,nm.length,true);cd.setUint32(42,off,true);
    central.push(new Uint8Array(cd.buffer),nm);
    off+=30+nm.length+d.length;
  }
  const cdSize=central.reduce((t,a)=>t+a.length,0);
  const e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdSize,true);e.setUint32(16,off,true);
  return new Blob([...parts,...central,new Uint8Array(e.buffer)],{type:'application/zip'});
}
/* ---------- ZIP (leer) ---------- */
async function inflate(u8){const ds=new DecompressionStream('deflate-raw');const s=new Blob([u8]).stream().pipeThrough(ds);return new Uint8Array(await new Response(s).arrayBuffer())}
async function unzip(buf){
  const u8=new Uint8Array(buf),dv=new DataView(buf);let e=-1;
  for(let i=u8.length-22;i>=Math.max(0,u8.length-65558);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
  if(e<0)throw new Error('zip');
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const out={};
  for(let k=0;k<n;k++){
    const meth=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    const name=dec.decode(u8.subarray(p+46,p+46+nl));
    const lnl=dv.getUint16(lo+26,true),lxl=dv.getUint16(lo+28,true),st=lo+30+lnl+lxl;
    const raw=u8.subarray(st,st+cs);
    out[name]={get:async()=>meth===0?raw:meth===8?await inflate(raw):(()=>{throw new Error('zipm')})()};
    p+=46+nl+xl+cl;
  }
  return out;
}
/* ---------- XLSX (leer) ---------- */
const xmlEsc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const unEsc=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(m,d)=>String.fromCharCode(+d)).replace(/&amp;/g,'&');
function colIdx(ref){const m=/^([A-Z]+)/.exec(ref);let n=0;for(const ch of m[1])n=n*26+ch.charCodeAt(0)-64;return n-1}
async function readBook(buf){
  const z=await unzip(buf);const txt=async n=>z[n]?dec.decode(await z[n].get()):'';
  const ss=[];const sx=await txt('xl/sharedStrings.xml');
  for(const m of sx.matchAll(/<si>([\s\S]*?)<\/si>/g)){let s='';for(const t of m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g))s+=t[1];ss.push(unEsc(s))}
  /* fechas: estilos con formato de fecha */
  const st=await txt('xl/styles.xml');const dateFmt=new Set([14,15,16,17,22,27,30,36,45,46,47,50,57]);
  for(const m of st.matchAll(/<numFmt [^>]*numFmtId="(\d+)"[^>]*formatCode="([^"]*)"/g)){if(/[dmy]/i.test(m[2].replace(/\[[^\]]*\]|"[^"]*"/g,'')))dateFmt.add(+m[1])}
  const xfs=[];const cx=/<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/.exec(st);if(cx)for(const m of cx[1].matchAll(/<xf [^>]*?numFmtId="(\d+)"/g))xfs.push(dateFmt.has(+m[1]));
  /* hojas en orden (las ocultas no) */
  const wb=await txt('xl/workbook.xml'),rel=await txt('xl/_rels/workbook.xml.rels');
  const hojas=[];
  for(const m of wb.matchAll(/<sheet ([^>]*?)\/?>/g)){const at=m[1];if(/state="(hidden|veryHidden)"/.test(at))continue;
    const name=unEsc((/name="([^"]*)"/.exec(at)||[])[1]||'Hoja '+(hojas.length+1));const rid=(/r:id="([^"]+)"/.exec(at)||[])[1];let path='';
    if(rid){const r=new RegExp('<Relationship [^>]*Id="'+rid+'"[^>]*Target="([^"]+)"').exec(rel)||new RegExp('<Relationship [^>]*Target="([^"]+)"[^>]*Id="'+rid+'"').exec(rel);if(r)path='xl/'+r[1].replace(/^\/?xl\//,'').replace(/^\//,'')}
    hojas.push({name,path})}
  if(!hojas.length)hojas.push({name:'Hoja 1',path:'xl/worksheets/sheet1.xml'});
  const leer=async path=>{const sh=await txt(path);const rows=[];
  for(const rm of sh.matchAll(/<row([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)){
    /* respeta el número de fila (r="5"): las filas vacías también cuentan, como en Excel */
    const rn=+((/\br="(\d+)"/.exec(rm[1])||[])[1]||0);if(rn)while(rows.length<rn-1)rows.push([]);
    const row=[];
    for(const cm of (rm[2]||'').matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){
      const at=cm[1],body=cm[2]||'';const ref=/r="([A-Z]+\d+)"/.exec(at);const t=(/t="(\w+)"/.exec(at)||[])[1];const s=+((/s="(\d+)"/.exec(at)||[])[1]||0);
      const v=(/<v>([\s\S]*?)<\/v>/.exec(body)||[])[1];let val='';
      if(t==='s')val=ss[+v]??'';else if(t==='inlineStr'){val='';for(const x of body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g))val+=unEsc(x[1])}
      else if(t==='b')val=v==='1';else if(t==='str'||t==='e')val=v?unEsc(v):'';
      else if(v!==undefined){const num=+v;val=xfs[s]?serialToISO(num):num}
      row[ref?colIdx(ref[1]):row.length]=val;
    }
    rows.push(Array.from(row,x=>x===undefined?'':x));
  }
  return rows};
  const out=[];for(const h of hojas)out.push({name:h.name,rows:await leer(h.path)});
  return out;
}
/* primera hoja (como antes) */
async function readXlsx(buf){return(await readBook(buf))[0].rows}
function serialToISO(n){const ms=Math.round((n-25569)*864e5);const d=new Date(ms);return d.toISOString().slice(0,10)}
function readCsv(text){
  const first=text.split(/\r?\n/)[0]||'';const sep=(first.match(/;/g)||[]).length>(first.match(/,/g)||[]).length?';':',';
  const rows=[];let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}
    else if(ch==='"')q=true;else if(ch===sep){row.push(cur);cur=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cur);rows.push(row);row=[];cur=''}else cur+=ch}
  if(cur!==''||row.length){row.push(cur);rows.push(row)}
  return rows.filter(r=>r.some(c=>String(c).trim()!==''));
}
async function readFile(file){
  const name=(file.name||'').toLowerCase();
  if(name.endsWith('.csv')||file.type==='text/csv')return readCsv(await file.text());
  if(name.endsWith('.xls')&&!name.endsWith('.xlsx'))throw new Error('xls');
  return readXlsx(await file.arrayBuffer());
}
/* todas las hojas: [{name, rows}] (un .csv es una sola hoja) */
async function readBookFile(file){
  const name=(file.name||'').toLowerCase();
  if(name.endsWith('.csv')||file.type==='text/csv')return[{name:(file.name||'CSV').replace(/\.csv$/i,''),rows:readCsv(await file.text())}];
  if(name.endsWith('.xls')&&!name.endsWith('.xlsx'))throw new Error('xls');
  return readBook(await file.arrayBuffer());
}
/* ---------- XLSX (crear) ---------- */
function colName(i){let s='';i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
function isoToSerial(iso){const [y,m,d]=iso.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)+25569}
/* sheets: [{name, rows:[[...]], widths?:[]}] · celdas: string | number | {v:number,money:true} | {date:'YYYY-MM-DD'} */
function writeXlsx(sheets){
  const files=[];const add=(n,s)=>files.push({name:n,data:enc.encode(s)});
  add('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')+'</Types>');
  add('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
  add('xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map((s,i)=>`<sheet name="${xmlEsc(s.name.slice(0,31))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')+'</sheets></workbook>');
  add('xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')+`<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`);
  /* estilos: 0 normal · 1 encabezado (negrita, blanco sobre verde) · 2 dinero · 3 fecha · 4 total (negrita, fondo claro) · 5 dinero total · 6 ícono (centrado)
     dxf (formato condicional): 0 verde (pagado) · 1 gris azulado (al día) · 2 amarillo (vence pronto) · 3 rojo (vencida) */
  const B='<border><left style="thin"><color rgb="FFD3D9E2"/></left><right style="thin"><color rgb="FFD3D9E2"/></right><top style="thin"><color rgb="FFD3D9E2"/></top><bottom style="thin"><color rgb="FFD3D9E2"/></bottom><diagonal/></border>';
  const dxf=(f,c)=>`<dxf><font><b/><color rgb="${c}"/></font><fill><patternFill patternType="solid"><bgColor rgb="${f}"/></patternFill></fill></dxf>`;
  add('xl/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="&quot;$&quot; #,##0"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF17604A"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF1F5"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>'+B+'</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="164" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf></cellXfs><dxfs count="4">'+dxf('FFDDF3E6','FF14622F')+dxf('FFE6EAF1','FF33415C')+dxf('FFFDE7C2','FF7A4A00')+dxf('FFFBDADA','FF9B1C1C')+'</dxfs></styleSheet>');
  /* formato condicional por hoja: {type:'dataBar',ref,color} · {type:'iconSet',ref,set,valores?} (solo el ícono) · {type:'igual',ref,texto,dxf} */
  const cfXml=list=>{let pr=1;return(list||[]).map(f=>{const first=f.ref.split(':')[0];
    if(f.type==='dataBar')return`<conditionalFormatting sqref="${f.ref}"><cfRule type="dataBar" priority="${pr++}"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="${f.color||'FF63BE7B'}"/></dataBar></cfRule></conditionalFormatting>`;
    if(f.type==='iconSet'){const v=f.valores||[1,2];return`<conditionalFormatting sqref="${f.ref}"><cfRule type="iconSet" priority="${pr++}"><iconSet iconSet="${f.set||'3Symbols'}" showValue="0"><cfvo type="num" val="0"/><cfvo type="num" val="${v[0]}"/><cfvo type="num" val="${v[1]}"/></iconSet></cfRule></conditionalFormatting>`}
    if(f.type==='igual')return`<conditionalFormatting sqref="${f.ref}"><cfRule type="cellIs" dxfId="${f.dxf}" priority="${pr++}" operator="equal"><formula>"${xmlEsc(f.texto)}"</formula></cfRule></conditionalFormatting>`;
    return''}).join('')};
  sheets.forEach((s,si)=>{
    const cols=(s.widths||[]).map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('');
    const rows=s.rows.map((r,ri)=>`<row r="${ri+1}"${ri===0&&s.header!==false?' ht="30" customHeight="1"':''}>`+r.map((c,ci)=>{
      const ref=colName(ci)+(ri+1);if(c===null||c===undefined||c==='')return'';
      if(ri===0&&s.header!==false)return`<c r="${ref}" t="inlineStr" s="1"><is><t>${xmlEsc(c)}</t></is></c>`;
      if(typeof c==='number')return`<c r="${ref}"><v>${c}</v></c>`;
      if(c&&c.f!==undefined)return`<c r="${ref}" s="${c.money?5:4}"><f>${xmlEsc(c.f)}</f></c>`;
      if(c&&c.total)return`<c r="${ref}" t="inlineStr" s="4"><is><t>${xmlEsc(c.v)}</t></is></c>`;
      if(c&&c.icon!==undefined)return`<c r="${ref}" s="6"><v>${+c.icon||0}</v></c>`;
      if(c&&c.money)return`<c r="${ref}" s="2"><v>${+c.v||0}</v></c>`;
      if(c&&c.date)return`<c r="${ref}" s="3"><v>${isoToSerial(c.date)}</v></c>`;
      return`<c r="${ref}" t="inlineStr" s="0"><is><t xml:space="preserve">${xmlEsc(c)}</t></is></c>`}).join('')+'</row>').join('');
    const af=s.autoFilter&&s.rows.length>1?`<autoFilter ref="A1:${colName(Math.max(...s.rows.map(r=>r.length))-1)}${s.autoFilter===true?s.rows.length:s.autoFilter}"/>`:'';
    add(`xl/worksheets/sheet${si+1}.xml`,'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'+(cols?`<cols>${cols}</cols>`:'')+`<sheetData>${rows}</sheetData>${af}${cfXml(s.cf)}</worksheet>`);
  });
  return new Blob([zip(files)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
window.Excel={readFile,readBookFile,readBook,readXlsx,readCsv,writeXlsx,zip,unzip,crc32,colName};
})();
