/* ==========================================================================
   Bona Nota · Motor Compartit d'Exportació d'Exàmens en PDF A4 (PDF-01)
   Reutilitzat tant per l'alumne (assets/bonanota-examens.js) com pel tauler
   d'administració (/admin/?v=examens) per imprimir o desar en PDF un examen
   complet amb les respostes de l'alumne i caselles de correcció externa.
   SEGURETAT: 0 dependències externes · 0 solucionari / respostes model.
   ========================================================================== */
(function(){
"use strict";

const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtP=p=>{const n=Number(p);return Number.isFinite(n)?String(n).replace(".",","):""};
const fmtTime=s=>{const n=Math.max(0,Number(s)||0),m=Math.floor(n/60),r=n%60;return `${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}`};
const netSlug=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"");

const T_CA={
 alumne:"Alumne",data:"Data",temps:"Temps",prediccio:"Predicció",nota:"Nota",dif:"Diferència",
 senseResp:"(Sense resposta)",si:"Sí",no:"No",perQue:"Per què?",
 fraseOrig:"Frase",errDet:"Error detectat",reescr:"Frase reescrita",
 fraseSi:"Frase on SÍ són sinònims",fraseNo:"Frase on NO són sinònims",
 paraula:"Paraula",lletra:"Lletra",regla:"Regla / motiu",
 cat:"Català",trad:"Traducció",forma:"Forma concordada",term:"Terminacions",
 term1:"1 terminació",term2:"2 terminacions",
 casella:"Definició",resp:"Resposta",
 errLbl:"Error:",obsLbl:"Observacions:",
 fullTit:"Full de correcció",colPreg:"Pregunta",colPoss:"Punts possibles",colObt:"Punts obtinguts",
 colTotal:"Total",
 legenda:"Tipus d'error: A no ho sabia · B incomplet · C no ha entès la pregunta · D confusió de conceptes · E forma o ortografia.",
 btPrint:"🖨️ Imprimeix / Desa com a PDF",
 btTanca:"Tanca",
 avisBarra:"Consell: a la finestra d'impressió tria «Desa com a PDF» per guardar l'arxiu o imprimeix-lo directament en A4.",
 capFallback:"Respostes registrades"
};

const T_ES={
 alumne:"Alumno/a",data:"Fecha",temps:"Tiempo",prediccio:"Predicción",nota:"Nota",dif:"Diferencia",
 senseResp:"(Sin respuesta)",si:"Sí",no:"No",perQue:"¿Por qué?",
 fraseOrig:"Frase",errDet:"Error detectado",reescr:"Frase reescrita",
 fraseSi:"Frase donde SÍ son sinónimos",fraseNo:"Frase donde NO son sinónimos",
 paraula:"Palabra",lletra:"Letra",regla:"Regla / motivo",
 cat:"Catalán",trad:"Traducción",forma:"Forma concordada",term:"Terminaciones",
 term1:"1 terminación",term2:"2 terminaciones",
 casella:"Definición",resp:"Respuesta",
 errLbl:"Error:",obsLbl:"Observaciones:",
 fullTit:"Hoja de corrección",colPreg:"Pregunta",colPoss:"Puntos posibles",colObt:"Puntos obtenidos",
 colTotal:"Total",
 legenda:"Tipo de error: A no lo sabía · B incompleto · C no ha entendido la pregunta · D confusión de conceptos · E forma u ortografía.",
 btPrint:"🖨️ Imprimir / Guardar como PDF",
 btTanca:"Cerrar",
 avisBarra:"Consejo: en el diálogo de impresión elige «Guardar como PDF» para descargar el archivo o imprímelo directamente en A4.",
 capFallback:"Respuestas registradas"
};

function txtResp(val,t){
 const s=String(val==null?"":val).trim();
 return s?`<span class="ans-v">${esc(s).replace(/\n/g,"<br>")}</span>`:`<span class="ans-b">${esc(t.senseResp)}</span>`;
}
function linies(n){let h="";for(let i=0;i<(n||3);i++)h+='<div class="linia"></div>';return h}

function renderPreguntaCos(p,res,ambResp,t){
 const k=`p${p.num}`,tip=p.tipus||"oberta",r=res||{};
 const g=fk=>r[fk];

 if(!ambResp){
  let h="";
  if(p.afirmacio)h+=`<div class="cita">«${esc(p.afirmacio)}»</div>`;
  if(p.escena)h+=`<div class="cita vinyeta">${esc(p.escena)}</div>`;
  if(p.frase)h+=`<div class="cita">${esc(p.frase)}</div>`;
  if(tip==="relaciona_i_dedueix"){
   const ops=p.opcions||[],cols=p.caselles||[];
   if(ops.length)h+=`<div class="chips">${ops.map(o=>`<span>${esc(o)}</span>`).join("")}</div>`;
   h+=`<table class="tb"><thead><tr><th style="width:60px">${esc(t.resp)}</th><th>${esc(t.casella)}</th></tr></thead><tbody>${cols.map(c=>`<tr><td></td><td>${esc(c.txt||c)}</td></tr>`).join("")}</tbody></table>`;
   if(p.deduccio)h+=`<div class="sub-t">${esc(p.deduccio)}</div>${linies(2)}`;
   return h;
  }
  if(tip==="concorda_classifica"){
   return `<table class="tb"><thead><tr><th>${esc(t.fraseOrig)}</th><th>${esc(t.forma)}</th><th style="width:130px">${esc(t.term)}</th></tr></thead><tbody>${(p.items||[]).map(it=>`<tr><td>${esc(it.frase||it)}</td><td></td><td>☐ 1 &nbsp; ☐ 2</td></tr>`).join("")}</tbody></table>`;
  }
  if(tip==="ortografia_regla"){
   return `<table class="tb"><thead><tr><th style="width:130px">${esc(t.paraula)}</th><th style="width:60px">${esc(t.lletra)}</th><th>${esc(t.regla)}</th></tr></thead><tbody>${(p.paraules||[]).map((w,i)=>{const mot=typeof w==="object"?w.mot:w;const req=typeof w==="object"?!!w.regla:i<4;return `<tr><td><b>${esc(mot)}</b></td><td></td><td>${req?"":"—"}</td></tr>`}).join("")}</tbody></table>`;
  }
  if(tip==="trampa_bilingue"){
   return `<table class="tb"><thead><tr><th style="width:150px">${esc(t.cat)}</th><th>${esc(t.trad)}</th></tr></thead><tbody>${(p.paraules||[]).map(w=>`<tr><td><b>${esc(w.cat||w)}</b></td><td></td></tr>`).join("")}</tbody></table><div class="sub-t">${esc(p.preguntaPerQue||t.perQue)}</div>${linies(2)}`;
  }
  if(Array.isArray(p.subparts)&&p.subparts.length){
   return h+p.subparts.map((s,i)=>`<div class="sub-t"><b>${esc(s.etq||String.fromCharCode(97+i)+")")}</b> ${esc(s.enunciat||s)}</div>${linies(s.linies||2)}`).join("");
  }
  return h+linies(p.liniesA4||3);
 }

 // Mode AMB RESPOSTES DE L'ALUMNE (fidel als 11 arquetips)
 if(tip==="relaciona_i_dedueix"){
  const cols=p.caselles||[],ops=p.opcions||[];
  return `${ops.length?`<div class="chips">${ops.map(o=>`<span>${esc(o)}</span>`).join("")}</div>`:""}
   <table class="tb"><thead><tr><th style="width:70px">${esc(t.resp)}</th><th>${esc(t.casella)}</th></tr></thead><tbody>${cols.map((c,i)=>`<tr><td class="c"><b>${txtResp(g(`${k}_m${i}`),t)}</b></td><td>${esc(c.txt||c)}</td></tr>`).join("")}</tbody></table>
   ${p.deduccio?`<div class="ans-box"><div class="ans-lbl">${esc(p.deduccio)}</div>${txtResp(g(`${k}_ded`),t)}</div>`:""}`;
 }
 if(tip==="afirmacio_trampa"){
  const sn=g(`${k}_sn`);
  const snTxt=sn==="si"?`✓ ${t.si}`:sn==="no"?`✗ ${t.no}`:t.senseResp;
  return `${p.afirmacio?`<div class="cita">«${esc(p.afirmacio)}»</div>`:""}
   <div class="ans-box"><div class="ans-lbl">${esc(p.preguntaPerQue||t.perQue)}</div><div><b>${esc(snTxt)}</b></div><div style="margin-top:4px">${txtResp(g(`${k}_pq`),t)}</div></div>`;
 }
 if(tip==="escena_vinyeta"){
  const subs=p.subparts||[];
  const escH=p.escena?`<div class="cita vinyeta">${esc(p.escena)}</div>`:"";
  if(subs.length){
   return escH+subs.map((s,i)=>`<div class="ans-box"><div class="ans-lbl"><b>${esc(s.etq||String.fromCharCode(97+i)+")")}</b> ${esc(s.enunciat||s)}</div>${txtResp(g(`${k}_s${i}`),t)}</div>`).join("");
  }
  return `${escH}<div class="ans-box">${txtResp(g(k),t)}</div>`;
 }
 if(tip==="concorda_classifica"){
  return `<table class="tb"><thead><tr><th>${esc(t.fraseOrig)}</th><th>${esc(t.forma)}</th><th style="width:125px">${esc(t.term)}</th></tr></thead><tbody>${(p.items||[]).map((it,i)=>{
   const tv=g(`${k}_t${i}`);
   const tTxt=tv==="1"?t.term1:tv==="2"?t.term2:"";
   return `<tr><td>${esc(it.frase||it)}</td><td>${txtResp(g(`${k}_f${i}`),t)}</td><td>${txtResp(tTxt,t)}</td></tr>`;
  }).join("")}</tbody></table>`;
 }
 if(tip==="error_reescriptura"){
  return (p.frases||[]).map((f,i)=>{
   const ll=String.fromCharCode(97+i)+")";
   return `<div class="ans-box"><div class="ans-lbl"><b>${ll}</b> ${esc(f.frase||f)}</div>
    <div class="kv"><b>${esc(t.errDet)}:</b> ${txtResp(g(`${k}_e${i}`),t)}</div>
    <div class="kv"><b>${esc(t.perQue)}:</b> ${txtResp(g(`${k}_p${i}`),t)}</div>
    <div class="kv"><b>${esc(t.reescr)}:</b> ${txtResp(g(`${k}_r${i}`),t)}</div>
   </div>`;
  }).join("");
 }
 if(tip==="analisi_frase"){
  const camps=p.camps||[];
  return `${p.frase?`<div class="cita">${esc(p.frase)}</div>`:""}
   ${camps.length?`<table class="tb"><thead><tr><th style="width:42%">Concepte</th><th>${esc(t.resp)}</th></tr></thead><tbody>${camps.map((c,i)=>`<tr><td><b>${esc(c)}</b></td><td>${txtResp(g(`${k}_c${i}`),t)}</td></tr>`).join("")}</tbody></table>`:""}
   ${p.justificacio?`<div class="ans-box"><div class="ans-lbl">${esc(p.justificacio)}</div>${txtResp(g(`${k}_j`),t)}</div>`:""}`;
 }
 if(tip==="sinonims_context"){
  return `<div class="ans-box">
   <div class="kv"><b>${esc(p.labelSi||t.fraseSi)}:</b> ${txtResp(g(`${k}_si`),t)}</div>
   <div class="kv"><b>${esc(p.labelNo||t.fraseNo)}:</b> ${txtResp(g(`${k}_no`),t)}</div>
   <div class="kv"><b>${esc(p.preguntaPerQue||t.perQue)}:</b> ${txtResp(g(`${k}_pq`),t)}</div>
  </div>`;
 }
 if(tip==="ortografia_regla"){
  return `<table class="tb"><thead><tr><th style="width:130px">${esc(t.paraula)}</th><th style="width:65px">${esc(t.lletra)}</th><th>${esc(t.regla)}</th></tr></thead><tbody>${(p.paraules||[]).map((w,i)=>{
   const mot=typeof w==="object"?w.mot:w,req=typeof w==="object"?!!w.regla:i<4;
   return `<tr><td><b>${esc(mot)}</b></td><td class="c"><b>${txtResp(g(`${k}_l${i}`),t)}</b></td><td>${req?txtResp(g(`${k}_r${i}`),t):"—"}</td></tr>`;
  }).join("")}</tbody></table>`;
 }
 if(tip==="trampa_bilingue"){
  return `<table class="tb"><thead><tr><th style="width:140px">${esc(t.cat)}</th><th>${esc(t.trad)}</th></tr></thead><tbody>${(p.paraules||[]).map((w,i)=>`<tr><td><b>${esc(w.cat||w)}</b></td><td>${txtResp(g(`${k}_t${i}`),t)}</td></tr>`).join("")}</tbody></table>
   <div class="ans-box"><div class="ans-lbl">${esc(p.preguntaPerQue||t.perQue)}</div>${txtResp(g(`${k}_pq`),t)}</div>`;
 }
 // lectura_narrador, lectura_estructura, multipart o oberta genèrica
 const subs=p.subparts||[];
 if(subs.length){
  return subs.map((s,i)=>`<div class="ans-box"><div class="ans-lbl"><b>${esc(s.etq||String.fromCharCode(97+i)+")")}</b> ${esc(s.enunciat||s)}</div>${txtResp(g(`${k}_s${i}`),t)}</div>`).join("");
 }
 return `<div class="ans-box">${txtResp(g(k),t)}</div>`;
}

function nomFitxer(ver,reg){
 const al=netSlug(reg&&reg.nom)||"Alumne";
 const id=netSlug((reg&&reg.examen_id)||(ver&&ver.id))||"examen";
 const d=String((reg&&(reg.d||reg.ts))||new Date().toISOString()).slice(0,10);
 return `Examen_${al}_${id}_${d}`;
}

function generaHtml(ver,registre,opcions){
 const o=opcions||{};
 const reg=registre||{};
 const llengua=o.llengua||(ver&&ver.llengua)||"ca";
 const t=llengua==="es"?T_ES:T_CA;
 const ambResp=o.ambRespostes!==false;
 const ambCorr=o.ambCasellesCorreccio!==false;
 const titolDoc=nomFitxer(ver,reg);
 const titolEx=(ver&&ver.titol)||(reg.examen_id||"Examen");
 const ps=Array.isArray(ver&&ver.preguntes)?ver.preguntes:[];
 const totP=Math.round((Number(ver&&ver.puntuacioTotal)||ps.reduce((a,p)=>a+(Number(p.punts)||0),0)||10)*100)/100;
 const nomAl=reg.nom&&reg.nom!=="Visitant"?reg.nom:"";
 const dataStr=String(reg.d||reg.ts||"").slice(0,10);
 const tempsStr=reg.durada_s!=null&&reg.durada_s>0?fmtTime(reg.durada_s):"";
 const predStr=reg.prediccio!=null?`${fmtP(reg.prediccio)} / 10`:"_____ / 10";

 const cosPreguntes=ps.length?ps.map(p=>`<section class="q">
  <div class="q-cap">
   <div class="q-en"><b>${p.num}.</b> ${esc(p.enunciat||"")}</div>
   <div class="q-pts">${ambCorr?`<span class="q-box">____ / ${fmtP(p.punts)} p.</span>`:`(${fmtP(p.punts)} p.)`}</div>
  </div>
  <div class="q-cos">${renderPreguntaCos(p,reg.respostes,ambResp,t)}</div>
  ${ambCorr?`<div class="q-corr"><span><b>${esc(t.errLbl)}</b> ☐ A &nbsp;☐ B &nbsp;☐ C &nbsp;☐ D &nbsp;☐ E</span><span class="q-obs">${esc(t.obsLbl)} ____________________________</span></div>`:""}
 </section>`).join(""):`<section class="q">
  <div class="q-cap"><div class="q-en"><b>${esc(t.capFallback)}</b></div></div>
  ${reg.respostes&&Object.keys(reg.respostes).length?Object.entries(reg.respostes).map(([rk,rv])=>`<div class="ans-box"><div class="ans-lbl">${esc(rk)}</div>${txtResp(rv,t)}</div>`).join(""):`<div class="ans-box">${txtResp("",t)}</div>`}
 </section>`;

 const fullCorreccio=ambCorr&&ps.length?`<section class="full">
  <h2>${esc(t.fullTit)} · ${esc(titolEx)}</h2>
  <p class="leg">${esc(t.legenda)}</p>
  <table class="tb tb-full">
   <thead><tr><th>${esc(t.colPreg)}</th><th>${esc(t.colPoss)}</th><th>${esc(t.colObt)}</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead>
   <tbody>
    ${ps.map(p=>`<tr><td class="c"><b>${p.num}</b></td><td class="c">${fmtP(p.punts)}</td><td></td><td class="c">☐</td><td class="c">☐</td><td class="c">☐</td><td class="c">☐</td><td class="c">☐</td></tr>`).join("")}
    <tr class="tot"><td class="c"><b>${esc(t.colTotal)}</b></td><td class="c"><b>${fmtP(totP)}</b></td><td></td><td colspan="5" style="text-align:left"><b>${esc(t.prediccio)}:</b> ${esc(predStr)} &nbsp;·&nbsp; <b>${esc(t.nota)}:</b> _____ / ${fmtP(totP)} &nbsp;·&nbsp; <b>${esc(t.dif)}:</b> _____</td></tr>
   </tbody>
  </table>
 </section>`:"";

 return `<!DOCTYPE html><html lang="${esc(llengua)}"><head><meta charset="UTF-8"><title>${esc(titolDoc)}</title><style>
  @page{size:A4;margin:13mm 14mm}
  *{box-sizing:border-box}
  body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0f172a;background:#f8fafc;margin:0;padding:18px 16px;font-size:12.5px;line-height:1.45}
  .full-wrap{max-width:794px;margin:0 auto;background:#fff;padding:24px 28px;border-radius:12px;box-shadow:0 6px 28px rgba(15,23,42,.08)}
  .bar{max-width:794px;margin:0 auto 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#eef2ff;border:1.5px solid #c7d2fe;border-radius:10px;padding:10px 14px}
  .bar p{margin:0;font-size:12.5px;color:#312e81;flex:1;min-width:220px}
  .bar-acc{display:flex;gap:8px}
  .bt{background:#4f46e5;color:#fff;border:0;border-radius:8px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer}
  .bt.sec{background:#fff;color:#1e293b;border:1.5px solid #cbd5e1}
  .cap{border-bottom:2px solid #0f172a;padding-bottom:10px;margin-bottom:12px}
  .cap h1{margin:0 0 4px;font-size:18px;color:#0f172a}
  .cap-sub{margin:0 0 10px;font-size:11.5px;color:#475569}
  .meta{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 12px;font-size:12px}
  .meta div{padding:4px 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px}
  .meta b{color:#334155}
  .text-base{background:#f8fafc;border:1.5px solid #cbd5e1;border-left:4px solid #334155;border-radius:8px;padding:10px 14px;margin-bottom:14px;break-inside:avoid}
  .text-base h2{margin:0 0 6px;font-size:14px}
  .text-base p{margin:0;font-size:12.5px;line-height:1.55}
  .q{border:1px solid #cbd5e1;border-radius:8px;padding:10px 12px;margin-bottom:10px;break-inside:avoid;page-break-inside:avoid}
  .q-cap{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:7px}
  .q-en{flex:1;font-size:13px;line-height:1.4}
  .q-pts{flex:none;font-weight:700;font-size:12px;white-space:nowrap}
  .q-box{display:inline-block;padding:2px 8px;border:1.5px solid #64748b;border-radius:6px;background:#f8fafc}
  .cita{background:#f8fafc;border-left:3px solid #64748b;padding:6px 10px;margin:0 0 7px;border-radius:4px;font-size:12.5px}
  .cita.vinyeta{border:1.5px dashed #64748b;border-left-width:3px}
  .chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:7px}
  .chips span{background:#f1f5f9;border:1px solid #cbd5e1;border-radius:999px;padding:2px 8px;font-size:11.5px;font-weight:600}
  .ans-box{background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:7px 10px;margin-top:5px}
  .ans-lbl{font-size:11.5px;color:#475569;margin-bottom:3px;font-weight:600}
  .ans-v{color:#0f172a;font-size:12.5px;white-space:pre-wrap;word-break:break-word}
  .ans-b{color:#94a3b8;font-style:italic;font-size:12px}
  .kv{margin:3px 0;font-size:12px}
  .sub-t{font-size:12px;font-weight:600;margin:6px 0 3px}
  .linia{height:22px;border-bottom:1px solid #cbd5e1}
  .tb{width:100%;border-collapse:collapse;font-size:12px;margin:5px 0}
  .tb th,.tb td{border:1px solid #cbd5e1;padding:5px 7px;text-align:left;vertical-align:top}
  .tb th{background:#f1f5f9;font-weight:700;font-size:11.5px}
  .tb td.c,.tb th.c{text-align:center}
  .q-corr{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding-top:6px;border-top:1px dashed #cbd5e1;font-size:11px;color:#475569}
  .q-obs{white-space:nowrap;overflow:hidden}
  .full{margin-top:16px;padding-top:12px;border-top:2px solid #0f172a;break-inside:avoid;page-break-inside:avoid}
  .full h2{margin:0 0 4px;font-size:15px}
  .leg{margin:0 0 8px;font-size:11px;color:#475569}
  .tb-full td,.tb-full th{padding:4px 6px}
  .tb-full tr.tot td{background:#f8fafc}
  @media print{
   body{background:#fff;padding:0;font-size:11.5px}
   .noprint{display:none!important}
   .full-wrap{max-width:none;padding:0;box-shadow:none;border-radius:0}
  }
 </style></head><body>
  <div class="bar noprint">
   <p>${esc(t.avisBarra)}</p>
   <div class="bar-acc">
    <button type="button" class="bt" onclick="window.print()">${esc(t.btPrint)}</button>
    <button type="button" class="bt sec" onclick="window.close()">${esc(t.btTanca)}</button>
   </div>
  </div>
  <main class="full-wrap">
   <header class="cap">
    <h1>${esc(titolEx)}</h1>
    ${ver&&ver.avís?`<p class="cap-sub">${esc(ver.avís)}</p>`:""}
    <div class="meta">
     <div><b>${esc(t.alumne)}:</b> ${esc(nomAl)||"________________"}</div>
     <div><b>${esc(t.data)}:</b> ${esc(dataStr)||"____________"}</div>
     <div><b>${esc(t.temps)}:</b> ${esc(tempsStr)||"________"}</div>
     <div><b>${esc(t.prediccio)}:</b> ${esc(predStr)}</div>
     <div><b>${esc(t.nota)}:</b> _____ / ${fmtP(totP)}</div>
     <div><b>${esc(t.dif)}:</b> ________</div>
    </div>
   </header>
   ${ver&&ver.textBase&&ver.textBase.cos?`<article class="text-base"><h2>${esc(ver.textBase.titol||"Text")}</h2><p>${esc(ver.textBase.cos).replace(/\n/g,"<br>")}</p></article>`:""}
   ${cosPreguntes}
   ${fullCorreccio}
  </main>
 </body></html>`;
}

function obre(ver,registre,opcions){
 if(typeof window==="undefined")return false;
 const html=generaHtml(ver,registre,opcions);
 const w=window.open("","_blank");
 if(!w)return false;
 w.document.open();
 w.document.write(html);
 w.document.close();
 if(opcions&&opcions.autoPrint){
  w.addEventListener("load",()=>{try{w.focus();w.print()}catch(e){}},{once:true});
 }
 return true;
}

const API={generaHtml,obre,nomFitxer};
if(typeof window!=="undefined")window.BonaNotaExamenPDF=API;
if(typeof module!=="undefined"&&module.exports)module.exports=API;
})();
