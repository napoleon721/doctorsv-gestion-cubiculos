import{r as a,j as e}from"./vendor-react-BqH9RPIO.js";import{J as O,K as R,r as T,j as M,L as f,M as I}from"./index-Ba7ZF_C1.js";import{c as b,ae as C,ab as k,R as E,f as j,N as L,C as v,V as U}from"./vendor-icons-OFO9QygW.js";function G({onClose:l,onSyncComplete:N,onConnected:S}){const[s,d]=a.useState(O()),[i,c]=a.useState(!1),[o,r]=a.useState(null),[p,m]=a.useState(!1),[x,h]=a.useState(!1);async function y(){if(!s.trim()){r({success:!1,message:"Por favor ingresa una URL válida de Google Apps Script."});return}c(!0),r(null),f(s);const t=await I();c(!1);const n=t&&t.success&&Array.isArray(t.data)?t.data:Array.isArray(t)?t:[];if(n.length>0){r({success:!0,message:`¡Conexión exitosa! Se leyeron ${n.length} puestos en tiempo real desde tu Google Sheet.`});const g=N||S;g&&g(n)}else r({success:!1,message:"No se pudo comunicar con Google Sheets. Verifica que hayas implementado la aplicación web con acceso a 'Cualquier persona' (Anyone)."})}function w(t){t.preventDefault(),f(s),h(!0),setTimeout(()=>{h(!1),l()},1200)}function A(){navigator.clipboard.writeText(`// DoctorSV — Google Apps Script con Soporte de Periféricos (1 y 0)
// Pega este código en Extensiones -> Apps Script de tu Google Sheet y publica como Aplicación Web

function getColumnMapping(sheet) {
  var lastCol = Math.max(16, sheet.getLastColumn());
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var map = {
    idCol: 1, estadoCol: 2, marcaCol: 3, modeloCol: 4, activoCol: 5,
    mouseCol: 6, headsetCol: 7, monitorCol: 8, activoMonitorCol: 9,
    marcaMonitorCol: 10, hubCol: 11, obsCol: 12, ultimoMovCol: 13,
    doctorCol: -1, horarioCol: -1
  };
  for (var i = 0; i < headers.length; i++) {
    var h = String(headers[i] || "").trim().toUpperCase();
    if (h === "ESPACIO" || h === "ID" || h === "PUESTO") map.idCol = i + 1;
    else if (h === "ESTADO") map.estadoCol = i + 1;
    else if (h.indexOf("MARCA") !== -1 && h.indexOf("MONITOR") === -1) map.marcaCol = i + 1;
    else if (h === "MODELO") map.modeloCol = i + 1;
    else if (h === "ACTIVO" || h === "ACTIVO PC") map.activoCol = i + 1;
    else if (h === "MOUSE" || h === "MAUSE") map.mouseCol = i + 1;
    else if (h === "HEADSET" || h === "AURICULAR") map.headsetCol = i + 1;
    else if (h === "MONITOR") map.monitorCol = i + 1;
    else if (h === "HUB" || h.indexOf("HUB") !== -1) map.hubCol = i + 1;
    else if (h === "DOCTOR" || h === "MEDICO") map.doctorCol = i + 1;
    else if (h === "HORARIO" || h === "TURNO") map.horarioCol = i + 1;
    else if (h.indexOf("OBSERV") !== -1) map.obsCol = i + 1;
    else if (h.indexOf("ULTIMO") !== -1 || h.indexOf("FECHA") !== -1) map.ultimoMovCol = i + 1;
  }
  return map;
}

function executeUpdate(p) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("INVENTARIO ACTUALIZADO") || ss.getSheetByName("Inventario") || ss.getSheets()[0];
  var map = getColumnMapping(sheet);
  var data = sheet.getDataRange().getValues();
  var targetId = Number(p.spaceId || p.id);
  var r = -1;
  for (var i = 1; i < data.length; i++) {
    if (Number(data[i][map.idCol - 1]) === targetId) { r = i + 1; break; }
  }
  if (r <= 0) return { success: false, message: "Puesto #" + targetId + " no encontrado" };

  if (p.estado !== undefined && map.estadoCol > 0) sheet.getRange(r, map.estadoCol).setValue(p.estado);
  if (p.doctor !== undefined && map.doctorCol > 0) sheet.getRange(r, map.doctorCol).setValue(p.doctor);
  if (p.horario !== undefined && map.horarioCol > 0) sheet.getRange(r, map.horarioCol).setValue(p.horario);
  if (p.marca !== undefined && map.marcaCol > 0) sheet.getRange(r, map.marcaCol).setValue(p.marca);

  // Periféricos en formato 1 (tiene) y 0 (no tiene)
  if (p.mouse !== undefined && map.mouseCol > 0) sheet.getRange(r, map.mouseCol).setValue((p.mouse == 1 || p.mouse === true || p.mouse === "1") ? 1 : 0);
  if (p.headset !== undefined && map.headsetCol > 0) sheet.getRange(r, map.headsetCol).setValue((p.headset == 1 || p.headset === true || p.headset === "1") ? 1 : 0);
  if (p.hub !== undefined && map.hubCol > 0) sheet.getRange(r, map.hubCol).setValue((p.hub == 1 || p.hub === true || p.hub === "1") ? 1 : 0);
  if (p.monitor !== undefined && map.monitorCol > 0) sheet.getRange(r, map.monitorCol).setValue((p.monitor == 1 || p.monitor === true || p.monitor === "1") ? 1 : 0);

  if (p.observaciones !== undefined && map.obsCol > 0) sheet.getRange(r, map.obsCol).setValue(p.observaciones);
  if (map.ultimoMovCol > 0) sheet.getRange(r, map.ultimoMovCol).setValue(new Date());

  return { success: true, updatedSpaceId: targetId };
}

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || "getSpaces";
  if (action === "updateSpace") {
    return ContentService.createTextOutput(JSON.stringify(executeUpdate(e.parameter))).setMimeType(ContentService.MimeType.JSON);
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("INVENTARIO ACTUALIZADO") || ss.getSheetByName("Inventario") || ss.getSheets()[0];
  var map = getColumnMapping(sheet);
  var data = sheet.getDataRange().getValues();
  var spaces = [];
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    if (!row[map.idCol - 1]) continue;
    spaces.push({
      id: Number(row[map.idCol - 1]),
      estado: row[map.estadoCol - 1] || "DISPONIBLE",
      marca: row[map.marcaCol - 1] || "DELL",
      mouse: row[map.mouseCol - 1] == 1,
      headset: row[map.headsetCol - 1] == 1,
      hub: row[map.hubCol - 1] == 1,
      doctor: (map.doctorCol > 0 ? row[map.doctorCol - 1] : null) || null,
      horario: (map.horarioCol > 0 ? row[map.horarioCol - 1] : null) || null
    });
  }
  return ContentService.createTextOutput(JSON.stringify({ success: true, count: spaces.length, spaces: spaces })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var body = {};
  if (e && e.postData && e.postData.contents) {
    try { body = JSON.parse(e.postData.contents); } catch(err) { body = {}; }
  }
  var res = executeUpdate(body);
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}`),m(!0),setTimeout(()=>m(!1),2500)}const u=R();return e.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5 backdrop-blur-md overflow-y-auto",children:e.jsxs("div",{style:{animation:"popIn .25s cubic-bezier(0.16, 1, 0.3, 1) both"},className:"w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200/90 my-auto flex flex-col max-h-[92vh]",children:[e.jsxs("div",{className:"relative bg-gradient-to-br from-[#0F9D58] via-[#107C41] to-[#0D6535] px-6 pt-6 pb-5 text-white overflow-hidden shrink-0",children:[e.jsxs("div",{className:"relative flex items-center justify-between gap-3 mb-2",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md text-white shadow-inner",children:e.jsx(b,{size:22})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-heading text-lg font-bold text-white leading-tight",children:"Vincular Google Sheets"}),e.jsx("p",{className:"text-[11.5px] text-emerald-100 font-medium leading-none mt-0.5",children:"Base de Datos en Vivo · Hojas de Cálculo en la Nube"})]})]}),e.jsx("button",{type:"button",onClick:l,className:"flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-all text-sm font-bold",children:"✕"})]}),e.jsxs("div",{className:"mt-3 flex items-center gap-2 text-[11.5px] font-semibold",children:[e.jsx("span",{className:`h-2 w-2 rounded-full ${u?"bg-emerald-300 animate-pulse":"bg-amber-300"}`}),e.jsx("span",{children:u?"Google Sheets Conectado y Listo":"Modo Local Activo (Pendiente pegar enlace de Webhook)"})]})]}),e.jsxs("form",{onSubmit:w,className:"p-5 sm:p-6 space-y-4 overflow-y-auto",children:[e.jsxs("div",{className:"rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(b,{size:16,className:"text-emerald-600"}),e.jsx("h4",{className:"text-[13px] font-black text-slate-900",children:"Hojas de Nómina Oficiales en Google Sheets"})]}),e.jsx("span",{className:"text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200",children:"Lectura en Vivo Activa"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-white border border-slate-200 gap-2 shadow-2xs",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-[12px] font-black text-slate-800 flex items-center gap-1.5",children:[e.jsx("span",{children:"📗 Planilla Mensual · Grupo 1 y 2 (Octubre 2026)"}),e.jsx("span",{className:"text-[9.5px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200",children:"57 Médicos"})]}),e.jsxs("p",{className:"text-[11px] text-slate-500",children:["Pestañas: ",e.jsx("b",{children:"Marcos Calderon"})," (Puesto #139) y ",e.jsx("b",{children:"Julio Guevara"})," (Puesto #138)"]})]}),e.jsxs("a",{href:T,target:"_blank",rel:"noreferrer",className:"px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 text-[11.5px] font-bold flex items-center gap-1 transition self-start sm:self-auto shrink-0",children:[e.jsx(C,{size:12}),e.jsx("span",{children:"Abrir Hoja"})]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-white border border-slate-200 gap-2 shadow-2xs",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-[12px] font-black text-slate-800 flex items-center gap-1.5",children:[e.jsx("span",{children:"📘 Servicios Profesionales (SP)"}),e.jsx("span",{className:"text-[9.5px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-200",children:"Quincena Rotativa"})]}),e.jsx("p",{className:"text-[11px] text-slate-500",children:"Pestañas: Manuel Campos, Diana Calderon y Diego Marroquin"})]}),e.jsxs("a",{href:M,target:"_blank",rel:"noreferrer",className:"px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 text-[11.5px] font-bold flex items-center gap-1 transition self-start sm:self-auto shrink-0",children:[e.jsx(C,{size:12}),e.jsx("span",{children:"Abrir Hoja"})]})]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-700",children:"URL del Webhook de Google Apps Script"}),e.jsxs("div",{className:"flex items-center rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:bg-white transition-all",children:[e.jsx(k,{size:16,className:"text-emerald-600 mr-2 shrink-0"}),e.jsx("input",{type:"url",value:s,onChange:t=>d(t.target.value),placeholder:"https://script.google.com/macros/s/.../exec",className:"w-full bg-transparent text-[12.5px] font-medium text-slate-900 outline-none placeholder:text-slate-400 font-mono-data"}),s&&e.jsx("button",{type:"button",onClick:()=>d(""),className:"text-slate-400 hover:text-slate-600 text-xs font-bold ml-2",children:"✕"})]}),e.jsxs("p",{className:"mt-1 text-[10.5px] text-slate-400",children:["También puedes definirla en el archivo ",e.jsx("code",{className:"font-mono bg-slate-100 px-1 py-0.5 rounded",children:".env"})," con ",e.jsx("code",{className:"font-mono bg-slate-100 px-1 py-0.5 rounded",children:"VITE_GOOGLE_SHEETS_API_URL"}),"."]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("button",{type:"button",onClick:y,disabled:i||!s.trim(),className:"flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 px-3.5 py-2 text-[12px] font-bold transition-all disabled:opacity-50",children:[e.jsx(E,{size:13,className:i?"animate-spin text-emerald-700":"text-emerald-700"}),e.jsx("span",{children:i?"Probando conexión...":"Probar Conexión con Sheets"})]}),e.jsxs("button",{type:"button",onClick:A,className:"flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-[12px] font-semibold transition-all",title:"Copiar código Apps Script para pegar en Google Sheets",children:[p?e.jsx(j,{size:13,className:"text-emerald-600"}):e.jsx(L,{size:13,className:"text-slate-400"}),e.jsx("span",{children:p?"¡Código Copiado!":"Copiar Apps Script"})]})]}),o&&e.jsxs("div",{className:`p-3 rounded-2xl border text-[12px] font-medium flex items-start gap-2 ${o.success?"bg-emerald-50 border-emerald-200 text-emerald-900":"bg-rose-50 border-rose-200 text-rose-800"}`,children:[o.success?e.jsx(v,{size:16,className:"text-emerald-600 shrink-0 mt-0.5"}):e.jsx(U,{size:16,className:"text-rose-600 shrink-0 mt-0.5"}),e.jsx("span",{children:o.message})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2",children:[e.jsx("p",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-600",children:"¿Cómo obtener la URL de tu Google Sheet en 3 pasos?"}),e.jsxs("ol",{className:"text-[11.5px] text-slate-600 space-y-1.5 list-decimal pl-4",children:[e.jsxs("li",{children:["Abre tu hoja en Google Sheets → ",e.jsx("strong",{children:"Extensiones"})," → ",e.jsx("strong",{children:"Apps Script"}),"."]}),e.jsxs("li",{children:["Pega el código que está en ",e.jsx("code",{className:"font-mono bg-white px-1 py-0.5 rounded border",children:"google-apps-script/Code.gs"}),"."]}),e.jsxs("li",{children:["Haz clic en ",e.jsx("strong",{children:"Implementar"})," → ",e.jsx("strong",{children:"Nueva implementación"})," → Tipo: ",e.jsx("strong",{children:"Aplicación web"})," (Acceso: ",e.jsx("em",{children:"Cualquier persona"}),") y copia la URL."]})]})]}),e.jsxs("div",{className:"pt-2 flex items-center justify-end gap-2",children:[e.jsx("button",{type:"button",onClick:l,className:"rounded-xl px-4 py-2.5 text-[12.5px] font-bold text-slate-600 hover:bg-slate-100 transition-all",children:"Cancelar"}),e.jsxs("button",{type:"submit",className:"flex items-center gap-2 rounded-xl px-5 py-2.5 text-[12.5px] font-bold text-white shadow-md transition-all hover:brightness-110 active:scale-95",style:{background:"linear-gradient(135deg, #0F9D58 0%, #107C41 100%)"},children:[x?e.jsx(j,{size:15}):e.jsx(v,{size:15}),e.jsx("span",{children:x?"¡Guardado!":"Guardar Configuración"})]})]})]})]})})}export{G as default};
