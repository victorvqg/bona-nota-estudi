/* ==========================================================================
   Bona Nota · Motor d'Execució d'Exàmens Reals (FASE-02 · assets/bonanota-examens.js)
   Carregat només en mons nous amb motor/examens/<mon>.json (100% opt-in).
   SEGURETAT: Aquest mòdul NO conté ni rep mai cap solucionari (model, criteris
   ni errorTipic). El solucionari viu exclusivament al backend (/admin/).
   ========================================================================== */
(function(){
"use strict";

const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtP=p=>{const n=Number(p);return Number.isFinite(n)?String(n).replace(".",","):""};
const fmtTime=s=>{const m=Math.max(0,Math.floor(s/60)),r=Math.max(0,s%60);return `${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}`};

const L_CA={
 tornar:"← Torna als exàmens",
 briefingTit:"Abans de començar l'examen",
 reglesTit:"Normes de la prova",
 predTit:"Quina nota creus que trauràs?",
 predSub:"Tria obligatòriament la teva predicció sobre 10 abans de començar. Al final la compararem amb la nota real.",
 predTria:"Tria una nota de 0 a 10",
 comenca:"Comença l'examen ▶",
 imprimeix:"🖨️ Imprimeix en A4",
 veureText:"📄 Veure text",
 tancaText:"Tanca el text ✕",
 amagaCrono:"Amaga crono",
 mostraCrono:"Mostra crono",
 entregar:"Revisar i entregar ▶",
 respostes:"respostes",
 desaAuto:"Desat automàticament",
 tempsAcabat:"S'ha acabat el temps! Revisa el checklist i entrega l'examen.",
 gateTit:"✎ Abans d'entregar",
 gateSub:"Marca totes les caselles per confirmar que has revisat l'examen.",
 gateBuides:n=>`Atenció: tens ${n} pregunta${n===1?"":"es"} sense completar.`,
 gateSalta:"Ves-hi",
 gateSegueix:"← Seguir revisant",
 gateConfirma:"Entregar examen ✓",
 entregatTit:"Examen entregat!",
 entregatSub:"Les teves respostes s'han guardat correctament. Descarrega o imprimeix el PDF amb les teves respostes per poder-lo corregir externament.",
 prediccioLbl:"La teva predicció",
 tempsLbl:"Temps utilitzat",
 contestadesLbl:"Preguntes contestades",
 estatLbl:"Estat",
 pendentCorr:"Entregat · llest per corregir",
 corregintTit:"✨ Corregint el teu examen…",
 corregintSub:"Les teves respostes ja estan guardades. Estem calculant la nota sobre 10 i el mapa d'errors A–E (5–10 segons).",
 corregintEst:"Corregint automàticament…",
 limitDia:"Has arribat al límit diari de correccions automàtiques. Les teves respostes estan guardades i les revisarà el pare/mare o professor.",
 tornaLobby:"← Tornar als exàmens",
 imprRespostes:"📄 Descarrega / Imprimeix PDF de l'examen",
 a4Nom:"Nom:",
 a4Data:"Data:",
 a4Nota:"Nota:",
 a4Pred:"Quina nota creus que trauràs?",
 si:"Sí",
 no:"No",
 perQue:"Per què?",
 reescriu:"Escriu la frase correcta:",
 errorDetectat:"Quin és l'error?",
 terminacions:"Terminacions",
 term1:"1 terminació",
 term2:"2 terminacions",
 formaConc:"Forma concordada",
 reglaMotiu:"Regla / motiu",
 traduccio:"Traducció",
 escriuResp:"Escriu la teva resposta aquí…",
 fraseSi:"Frase on SÍ són sinònims:",
 fraseNo:"Frase on NO són sinònims:"
};

const L_ES={
 tornar:"← Volver a los exámenes",
 briefingTit:"Antes de empezar el examen",
 reglesTit:"Normas de la prueba",
 predTit:"¿Qué nota crees que sacarás?",
 predSub:"Elige obligatoriamente tu predicción sobre 10 antes de empezar. Al final la compararemos con la nota real.",
 predTria:"Elige una nota de 0 a 10",
 comenca:"Empezar el examen ▶",
 imprimeix:"🖨️ Imprimir en A4",
 veureText:"📄 Ver texto",
 tancaText:"Cerrar texto ✕",
 amagaCrono:"Ocultar crono",
 mostraCrono:"Mostrar crono",
 entregar:"Revisar y entregar ▶",
 respostes:"respondidas",
 desaAuto:"Guardado automático",
 tempsAcabat:"¡Se acabó el tiempo! Revisa el checklist y entrega el examen.",
 gateTit:"✎ Antes de entregar",
 gateSub:"Marca todas las casillas para confirmar que has revisado el examen.",
 gateBuides:n=>`Atención: tienes ${n} pregunta${n===1?"":"s"} sin completar.`,
 gateSalta:"Ir",
 gateSegueix:"← Seguir revisando",
 gateConfirma:"Entregar examen ✓",
 entregatTit:"¡Examen entregado!",
 entregatSub:"Tus respuestas se han guardado correctamente. Descarga o imprime el PDF con tus respuestas para poder corregirlo externamente.",
 prediccioLbl:"Tu predicción",
 tempsLbl:"Tiempo utilizado",
 contestadesLbl:"Preguntas contestadas",
 estatLbl:"Estado",
 pendentCorr:"Entregado · listo para corregir",
 corregintTit:"✨ Corrigiendo tu examen…",
 corregintSub:"Tus respuestas ya están guardadas. Estamos calculando la nota sobre 10 y el mapa de errores A–E (5–10 segundos).",
 corregintEst:"Corrigiendo automáticamente…",
 limitDia:"Has llegado al límite diario de correcciones automáticas. Tus respuestas están guardadas y las revisará el padre/madre o profesor.",
 tornaLobby:"← Volver a los exámenes",
 imprRespostes:"📄 Descargar / Imprimir PDF del examen",
 a4Nom:"Nombre:",
 a4Data:"Fecha:",
 a4Nota:"Nota:",
 a4Pred:"¿Qué nota crees que sacarás?",
 si:"Sí",
 no:"No",
 perQue:"¿Por qué?",
 reescriu:"Escribe la frase correcta:",
 errorDetectat:"¿Cuál es el error?",
 terminacions:"Terminaciones",
 term1:"1 terminación",
 term2:"2 terminaciones",
 formaConc:"Forma concordada",
 reglaMotiu:"Regla / motivo",
 traduccio:"Traducción",
 escriuResp:"Escribe tu respuesta aquí…",
 fraseSi:"Frase donde SÍ son sinónimos:",
 fraseNo:"Frase donde NO son sinónimos:"
};

let ST=null; // estat actiu de la sessió d'examen
let ULTIM_REG=null; // últim intent entregat a la sessió per exportar PDF al moment

function L(){return (typeof EXAMENS!=="undefined"&&EXAMENS&&EXAMENS.llengua==="es")?L_ES:L_CA}
function clauSessio(verId){const mon=(typeof ASSIG!=="undefined"&&ASSIG&&ASSIG.id)||"mon";return `bn_exv2_draft_${mon}_${verId}`}
function aturaCrono(){if(ST&&ST.timer){clearInterval(ST.timer);ST.timer=null}}
function desaDraft(){if(!ST)return;try{sessionStorage.setItem(clauSessio(ST.ver.id),JSON.stringify({pred:ST.pred,res:ST.res,elapsed:ST.elapsed,startedAt:ST.startedAt}))}catch(e){}}
function carregaDraft(verId){try{return JSON.parse(sessionStorage.getItem(clauSessio(verId))||"null")}catch(e){return null}}
function netejaDraft(verId){try{sessionStorage.removeItem(clauSessio(verId))}catch(e){}}

function getVal(k){return (ST&&ST.res&&ST.res[k]!=null)?String(ST.res[k]):""}
function setVal(k,v){if(!ST)return;ST.res[k]=v;desaDraft();actualitzaProgres()}

function preguntaContestada(p){
 const pre=`p${p.num}_`;
 const keys=Object.keys(ST.res).filter(k=>k===`p${p.num}`||k.startsWith(pre));
 return keys.some(k=>String(ST.res[k]||"").trim().length>0);
}
function comptaContestades(){
 if(!ST)return {fetes:0,total:0,buides:[]};
 const ps=ST.ver.preguntes||[],buides=[];
 let fetes=0;
 ps.forEach(p=>{if(preguntaContestada(p))fetes++;else buides.push(p.num)});
 return {fetes,total:ps.length,buides};
}
function actualitzaProgres(){
 const el=document.getElementById("exv2Prog");
 if(!el||!ST)return;
 const c=comptaContestades(),t=L();
 el.textContent=`${c.fetes}/${c.total} ${t.respostes}`;
}

function trobaVersio(verId){
 if(typeof EXAMENS==="undefined"||!EXAMENS||!Array.isArray(EXAMENS.versions))return null;
 return EXAMENS.versions.find(v=>v.id===verId)||EXAMENS.versions[0]||null;
}

// ====================== 1. BRIEFING + PREDICCIÓ ======================
function renderBriefing(ver){
 aturaCrono();
 const t=L(),draft=carregaDraft(ver.id);
 ST={ver,pred:draft&&draft.pred!=null?Number(draft.pred):null,res:(draft&&draft.res)||{},elapsed:(draft&&draft.elapsed)||0,startedAt:Date.now(),cronoOcult:false,timer:null};
 const app=document.getElementById("app");
 const notes=[];for(let n=0;n<=10;n+=0.5)notes.push(n);
 app.innerHTML=`<div class="exv2-wrap">
  <div class="exv2-top-back"><button class="btn sec" type="button" onclick="BonaNotaExamens.surt()">${esc(t.tornar)}</button></div>
  <div class="exv2-brief">
   <div class="exv2-brief-col">
    <span class="ex-ver">${esc(ver.versio?`Versió ${ver.versio}`:"Examen")}</span>
    <h2>${esc(ver.titol||"Examen")}</h2>
    <p class="exv2-meta">${ver.duradaMin||50} min · ${fmtP(ver.puntuacioTotal||10)} p. · ${(ver.preguntes||[]).length} preguntes</p>
    <div class="exv2-rules"><b>${esc(t.reglesTit)}</b><p>${esc(ver.avís||"Sense apunts. Quan una pregunta demana dues coses, contesta les dues.")}</p></div>
   </div>
   <div class="exv2-pred-box">
    <h3>${esc(t.predTit)}</h3>
    <p>${esc(t.predSub)}</p>
    <div class="exv2-pred-val" id="exv2PredVal">${ST.pred!=null?`${fmtP(ST.pred)} / 10`:esc(t.predTria)}</div>
    <div class="exv2-pred-grid" role="radiogroup" aria-label="${esc(t.predTit)}">
     ${notes.map(n=>`<button type="button" class="exv2-pbtn" data-pred="${n}" aria-pressed="${ST.pred===n}" onclick="BonaNotaExamens.triaPred(${n})">${fmtP(n)}</button>`).join("")}
    </div>
   </div>
  </div>
  <div class="exv2-brief-acc">
   <button class="btn" id="exv2BtStart" type="button" ${ST.pred==null?"disabled":""} onclick="BonaNotaExamens.comenca()">${esc(t.comenca)}</button>
   <button class="btn sec" type="button" onclick="BonaNotaExamens.imprimeix('${esc(ver.id)}',false)">${esc(t.imprimeix)}</button>
  </div>
 </div>`;
}

function triaPred(n){
 if(!ST)return;
 ST.pred=Number(n);desaDraft();
 const v=document.getElementById("exv2PredVal");if(v)v.textContent=`${fmtP(ST.pred)} / 10`;
 document.querySelectorAll(".exv2-pbtn").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.pred)===ST.pred)));
 const bt=document.getElementById("exv2BtStart");if(bt)bt.disabled=false;
}

// ====================== 2. RENDER DELS 11 ARQUETIPS ======================
function renderPregunta(p){
 const t=L(),k=`p${p.num}`,tip=p.tipus||"oberta";
 let cos="";

 if(tip==="relaciona_i_dedueix"){
  const cols=p.caselles||[],ops=p.opcions||[];
  cos+=`<div class="exv2-match">
   ${ops.length?`<div class="exv2-ops">${ops.map(o=>`<span class="exv2-op-chip">${esc(o)}</span>`).join("")}</div>`:""}
   <div class="exv2-match-rows">${cols.map((c,i)=>{
    const fk=`${k}_m${i}`;
    return `<label class="exv2-match-row"><input class="exv2-mini-in" type="text" maxlength="4" value="${esc(getVal(fk))}" oninput="BonaNotaExamens.set('${fk}',this.value)" aria-label="${esc(c.txt||c)}"><span>${esc(c.txt||c)}</span></label>`;
   }).join("")}</div>
   ${p.deduccio?`<div class="exv2-sub"><label>${esc(p.deduccio)}<textarea class="exv2-ta" rows="2" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}_ded',this.value)">${esc(getVal(`${k}_ded`))}</textarea></label></div>`:""}
  </div>`;
 }
 else if(tip==="afirmacio_trampa"){
  const sn=getVal(`${k}_sn`);
  cos+=`${p.afirmacio?`<blockquote class="exv2-quote">${esc(p.afirmacio)}</blockquote>`:""}
  <div class="exv2-sn" role="group" aria-label="${esc(t.si)} / ${esc(t.no)}">
   <button type="button" class="exv2-sn-btn" aria-pressed="${sn==="si"}" onclick="BonaNotaExamens.setToggle('${k}_sn','si',this)">${esc(t.si)}</button>
   <button type="button" class="exv2-sn-btn" aria-pressed="${sn==="no"}" onclick="BonaNotaExamens.setToggle('${k}_sn','no',this)">${esc(t.no)}</button>
  </div>
  <div class="exv2-sub"><label>${esc(p.preguntaPerQue||t.perQue)}<textarea class="exv2-ta" rows="${p.liniesA4||3}" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}_pq',this.value)">${esc(getVal(`${k}_pq`))}</textarea></label></div>`;
 }
 else if(tip==="escena_vinyeta"){
  const subs=p.subparts||[];
  cos+=`${p.escena?`<div class="exv2-vinyeta">${esc(p.escena)}</div>`:""}`;
  if(subs.length){
   cos+=subs.map((s,i)=>{const fk=`${k}_s${i}`;return `<div class="exv2-sub"><label><b>${esc(s.etq||String.fromCharCode(97+i)+")")}</b> ${esc(s.enunciat||s)}<textarea class="exv2-ta" rows="${s.linies||2}" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${fk}',this.value)">${esc(getVal(fk))}</textarea></label></div>`}).join("");
  }else{
   cos+=`<textarea class="exv2-ta" rows="${p.liniesA4||5}" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}',this.value)">${esc(getVal(k))}</textarea>`;
  }
 }
 else if(tip==="concorda_classifica"){
  const items=p.items||[];
  cos+=`<div class="exv2-conc">${items.map((it,i)=>{
   const fkF=`${k}_f${i}`,fkT=`${k}_t${i}`,tv=getVal(fkT);
   return `<div class="exv2-conc-row">
    <span class="exv2-conc-lbl">${esc(it.frase||it)}</span>
    <input class="exv2-in" type="text" placeholder="${esc(t.formaConc)}" value="${esc(getVal(fkF))}" oninput="BonaNotaExamens.set('${fkF}',this.value)">
    <div class="exv2-sn" role="group" aria-label="${esc(t.terminacions)}">
     <button type="button" class="exv2-sn-btn" aria-pressed="${tv==="1"}" onclick="BonaNotaExamens.setToggle('${fkT}','1',this)">${esc(t.term1)}</button>
     <button type="button" class="exv2-sn-btn" aria-pressed="${tv==="2"}" onclick="BonaNotaExamens.setToggle('${fkT}','2',this)">${esc(t.term2)}</button>
    </div>
   </div>`;
  }).join("")}</div>`;
 }
 else if(tip==="error_reescriptura"){
  const frases=p.frases||[];
  cos+=`<div class="exv2-err-list">${frases.map((f,i)=>{
   const lletra=String.fromCharCode(97+i)+")";
   return `<div class="exv2-err-card">
    <div class="exv2-err-frase"><b>${lletra}</b> ${esc(f.frase||f)}</div>
    <label>${esc(t.errorDetectat)} <input class="exv2-in" type="text" value="${esc(getVal(`${k}_e${i}`))}" oninput="BonaNotaExamens.set('${k}_e${i}',this.value)"></label>
    <label>${esc(t.perQue)} <input class="exv2-in" type="text" value="${esc(getVal(`${k}_p${i}`))}" oninput="BonaNotaExamens.set('${k}_p${i}',this.value)"></label>
    <label>${esc(t.reescriu)} <input class="exv2-in" type="text" value="${esc(getVal(`${k}_r${i}`))}" oninput="BonaNotaExamens.set('${k}_r${i}',this.value)"></label>
   </div>`;
  }).join("")}</div>`;
 }
 else if(tip==="analisi_frase"){
  const camps=p.camps||[];
  cos+=`${p.frase?`<div class="exv2-quote">${esc(p.frase)}</div>`:""}`;
  if(camps.length){
   cos+=`<div class="exv2-camps">${camps.map((c,i)=>`<label class="exv2-sub"><span>${esc(c)}</span><input class="exv2-in" type="text" value="${esc(getVal(`${k}_c${i}`))}" oninput="BonaNotaExamens.set('${k}_c${i}',this.value)"></label>`).join("")}</div>`;
  }
  if(p.justificacio){
   cos+=`<div class="exv2-sub"><label>${esc(p.justificacio)}<textarea class="exv2-ta" rows="2" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}_j',this.value)">${esc(getVal(`${k}_j`))}</textarea></label></div>`;
  }
 }
 else if(tip==="sinonims_context"){
  cos+=`<div class="exv2-sub"><label>${esc(p.labelSi||t.fraseSi)}<input class="exv2-in" type="text" value="${esc(getVal(`${k}_si`))}" oninput="BonaNotaExamens.set('${k}_si',this.value)"></label></div>
  <div class="exv2-sub"><label>${esc(p.labelNo||t.fraseNo)}<input class="exv2-in" type="text" value="${esc(getVal(`${k}_no`))}" oninput="BonaNotaExamens.set('${k}_no',this.value)"></label></div>
  <div class="exv2-sub"><label>${esc(p.preguntaPerQue||t.perQue)}<textarea class="exv2-ta" rows="2" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}_pq',this.value)">${esc(getVal(`${k}_pq`))}</textarea></label></div>`;
 }
 else if(tip==="ortografia_regla"){
  const paraules=p.paraules||[];
  cos+=`<div class="exv2-orto">${paraules.map((w,i)=>{
   const reqRegla=typeof w==="object"?!!w.regla:i<4;
   const txt=typeof w==="object"?w.mot:w;
   return `<div class="exv2-orto-row">
    <span class="exv2-orto-w">${esc(txt)}</span>
    <input class="exv2-mini-in" type="text" maxlength="4" placeholder="_" value="${esc(getVal(`${k}_l${i}`))}" oninput="BonaNotaExamens.set('${k}_l${i}',this.value)" aria-label="${esc(txt)}">
    ${reqRegla?`<input class="exv2-in" type="text" placeholder="${esc(t.reglaMotiu)}" value="${esc(getVal(`${k}_r${i}`))}" oninput="BonaNotaExamens.set('${k}_r${i}',this.value)">`:`<span class="exv2-orto-no"></span>`}
   </div>`;
  }).join("")}</div>`;
 }
 else if(tip==="trampa_bilingue"){
  const paraules=p.paraules||[];
  cos+=`<div class="exv2-trampes">${paraules.map((w,i)=>`<label class="exv2-trampa-row"><b>${esc(w.cat||w)}</b> → <input class="exv2-in" type="text" placeholder="${esc(t.traduccio)}" value="${esc(getVal(`${k}_t${i}`))}" oninput="BonaNotaExamens.set('${k}_t${i}',this.value)"></label>`).join("")}</div>
  <div class="exv2-sub"><label>${esc(p.preguntaPerQue||t.perQue)}<textarea class="exv2-ta" rows="2" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}_pq',this.value)">${esc(getVal(`${k}_pq`))}</textarea></label></div>`;
 }
 else{
  // lectura_narrador, lectura_estructura, multipart o oberta genèrica
  const subs=p.subparts||[];
  if(subs.length){
   cos+=subs.map((s,i)=>{const fk=`${k}_s${i}`;return `<div class="exv2-sub"><label><b>${esc(s.etq||String.fromCharCode(97+i)+")")}</b> ${esc(s.enunciat||s)}<textarea class="exv2-ta" rows="${s.linies||2}" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${fk}',this.value)">${esc(getVal(fk))}</textarea></label></div>`}).join("");
  }else{
   cos+=`<textarea class="exv2-ta" rows="${p.liniesA4||4}" placeholder="${esc(t.escriuResp)}" oninput="BonaNotaExamens.set('${k}',this.value)">${esc(getVal(k))}</textarea>`;
  }
 }

 return `<article class="exv2-q" id="exv2-q-${p.num}">
  <header class="exv2-q-cap">
   <span class="exv2-q-num">${p.num}.</span>
   <div class="exv2-q-en">${esc(p.enunciat||"")}</div>
   <span class="exv2-q-pts">(${fmtP(p.punts)} p.)</span>
  </header>
  <div class="exv2-q-cos">${cos}</div>
 </article>`;
}

// ====================== 3. EXECUCIÓ EN MODE FOCUS ======================
function comenca(){
 if(!ST||ST.pred==null)return;
 const ver=ST.ver,t=L(),teText=!!(ver.textBase&&ver.textBase.cos);
 const totalSec=(ver.duradaMin||50)*60;
 const app=document.getElementById("app");
 const textHtml=teText?`<div class="exv2-text-card"><span class="exv2-text-badge">${esc(ver.textBase.etiqueta||"Text base")}</span><h3>${esc(ver.textBase.titol||"")}</h3><div class="exv2-text-cos">${esc(ver.textBase.cos).replace(/\n/g,"<br>")}</div></div>`:"";

 app.innerHTML=`<div class="exv2-run">
  <div class="exv2-bar">
   <div class="exv2-bar-l">
    <strong class="exv2-bar-tit">${esc(ver.titol||"Examen")}</strong>
    <span class="exv2-prog" id="exv2Prog"></span>
   </div>
   <div class="exv2-bar-r">
    ${teText?`<button class="btn sec exv2-btn-txt" type="button" onclick="BonaNotaExamens.obreText()">${esc(t.veureText)}</button>`:""}
    <button class="exv2-crono" id="exv2Crono" type="button" onclick="BonaNotaExamens.toggleCrono()" aria-label="${esc(t.amagaCrono)}">⏱ ${fmtTime(Math.max(0,totalSec-ST.elapsed))}</button>
    <button class="btn verd" type="button" onclick="BonaNotaExamens.obreGate()">${esc(t.entregar)}</button>
   </div>
  </div>
  <div class="exv2-body${teText?" exv2-split":""}">
   ${teText?`<aside class="exv2-aside" aria-label="Text de lectura">${textHtml}</aside>`:""}
   <div class="exv2-qs">
    ${(ver.preguntes||[]).map(renderPregunta).join("")}
    ${ver.peu?`<p class="exv2-peu">💡 ${esc(ver.peu)}</p>`:""}
    <div class="exv2-fi-acc">
     <button class="btn verd" type="button" onclick="BonaNotaExamens.obreGate()">${esc(t.entregar)}</button>
    </div>
   </div>
  </div>
 </div>`;

 const prevDr=document.getElementById("exv2Drawer");if(prevDr)prevDr.remove();
 if(teText){
  const wrap=document.createElement("div");
  wrap.innerHTML=`<div class="exv2-drawer-wrap" id="exv2Drawer" hidden onclick="if(event.target===this)BonaNotaExamens.tancaText()"><div class="exv2-drawer" role="dialog" aria-modal="true" aria-label="${esc(ver.textBase.titol||"Text")}"><div class="exv2-drawer-cap"><b>${esc(ver.textBase.titol||"Text")}</b><button class="btn sec" type="button" onclick="BonaNotaExamens.tancaText()">${esc(t.tancaText)}</button></div><div class="exv2-drawer-cos">${textHtml}</div></div></div>`;
  document.body.appendChild(wrap.firstElementChild);
 }
 tancaGate();

 actualitzaProgres();
 aturaCrono();
 ST.timer=setInterval(()=>{
  if(!ST)return;
  ST.elapsed++;
  if(ST.elapsed%15===0)desaDraft();
  const rest=Math.max(0,totalSec-ST.elapsed);
  const el=document.getElementById("exv2Crono");
  if(el){
   el.classList.toggle("warn",rest<=600&&rest>0);
   el.classList.toggle("end",rest===0);
   el.textContent=ST.cronoOcult?"⏱ ••••":`⏱ ${fmtTime(rest)}`;
  }
  if(rest===0){aturaCrono();const c=document.getElementById("exv2Crono");if(c)c.title=t.tempsAcabat}
 },1000);
}

function toggleCrono(){
 if(!ST)return;
 ST.cronoOcult=!ST.cronoOcult;
 const el=document.getElementById("exv2Crono"),totalSec=(ST.ver.duradaMin||50)*60;
 if(el)el.textContent=ST.cronoOcult?"⏱ ••••":`⏱ ${fmtTime(Math.max(0,totalSec-ST.elapsed))}`;
}
function obreText(){const d=document.getElementById("exv2Drawer");if(d)d.hidden=false}
function tancaText(){const d=document.getElementById("exv2Drawer");if(d)d.hidden=true}

// ====================== 4. GATE CHECKLIST «ABANS D'ENTREGAR» ======================
function obreGate(){
 if(!ST)return;
 const t=L(),c=comptaContestades();
 const checks=(ST.ver.checklistPreEntrega&&ST.ver.checklistPreEntrega.length)?ST.ver.checklistPreEntrega:[
  "He contestat totes les parts de cada pregunta?",
  "Si demanen 4 coses, n'he posat 4?",
  "On diu «per què», hi ha un «perquè» a la meva resposta?"
 ];
 let host=document.getElementById("exv2GateHost");
 if(!host){host=document.createElement("div");host.id="exv2GateHost";document.body.appendChild(host)}
 host.innerHTML=`<div class="exv2-modal-wrap" id="exv2GateWrap" onclick="if(event.target===this)BonaNotaExamens.tancaGate()">
  <div class="exv2-modal" role="dialog" aria-modal="true" aria-labelledby="exv2GateT">
   <h3 id="exv2GateT">${esc(t.gateTit)}</h3>
   <p class="exv2-modal-sub">${esc(t.gateSub)}</p>
   ${c.buides.length?`<div class="exv2-warn-box"><b>⚠ ${esc(t.gateBuides(c.buides.length))}</b><div class="exv2-jump">${c.buides.map(n=>`<button type="button" class="btn sec" onclick="BonaNotaExamens.salta(${n})">P${n} · ${esc(t.gateSalta)}</button>`).join("")}</div></div>`:""}
   <div class="exv2-checks">
    ${checks.map((ch,i)=>`<label class="exv2-chk"><input type="checkbox" data-chk="${i}" onchange="BonaNotaExamens.comprovaGate()"><span>${esc(ch)}</span></label>`).join("")}
   </div>
   <div class="exv2-modal-acc">
    <button class="btn sec" type="button" onclick="BonaNotaExamens.tancaGate()">${esc(t.gateSegueix)}</button>
    <button class="btn verd" id="exv2BtEntrega" type="button" disabled onclick="BonaNotaExamens.entrega()">${esc(t.gateConfirma)}</button>
   </div>
  </div>
 </div>`;
}
function tancaGate(){const h=document.getElementById("exv2GateHost");if(h)h.remove()}
function salta(num){tancaGate();const q=document.getElementById(`exv2-q-${num}`);if(q)q.scrollIntoView({behavior:"smooth",block:"center"})}
function comprovaGate(){
 const all=[...document.querySelectorAll("#exv2GateHost input[type=checkbox]")];
 const ok=all.length>0&&all.every(x=>x.checked);
 const bt=document.getElementById("exv2BtEntrega");if(bt)bt.disabled=!ok;
}

// ====================== 5. ENTREGA + CORRECCIÓ AUTOMÀTICA (SENSE SOLUCIONARI AL CLIENT) ======================
async function sollicitaCorreccioIA(registre,pin,opts){
 const o=opts||{};
 const fetchFn=o.fetchFn||(typeof fetch==="function"?fetch:null);
 const url=o.url||(typeof BN_LOG!=="undefined"&&BN_LOG&&BN_LOG.url?BN_LOG.url.replace("/rest/v1/bn_log","/functions/v1/bn-corregeix-examen"):"");
 const key=o.key||(typeof BN_LOG!=="undefined"&&BN_LOG&&BN_LOG.key?BN_LOG.key:"");
 const nom=o.nom||(typeof S!=="undefined"&&S&&S.nom?S.nom:"");
 if(!fetchFn||!url||!key||!registre||!registre.id||!nom||!pin)return {ok:false,codi:"no_configurat"};
 try{
  const r=await fetchFn(url,{method:"POST",headers:{apikey:key,"Content-Type":"application/json"},body:JSON.stringify({mode:"alumne",intent_id:registre.id,nom,pin})});
  const j=await r.json().catch(()=>null);
  if(!j||!j.ok)return {ok:false,codi:(j&&j.codi)||"intern"};
  registre.nota=j.nota;
  if(j.nota_max!=null)registre.nota_max=j.nota_max;
  registre.errors_ae=j.errors_ae||{A:0,B:0,C:0,D:0,E:0};
  registre.detall=Array.isArray(j.detall)?j.detall:[];
  registre.mode_correccio="ia";
  if(typeof guarda==="function")guarda();
  else if(typeof desa==="function")desa();
  return {ok:true,registre};
 }catch(e){
  return {ok:false,codi:"xarxa"};
 }
}

function entrega(){
 if(!ST)return;
 aturaCrono();tancaGate();
 const t=L(),c=comptaContestades(),ver=ST.ver;
 const registre={
  examen_id:ver.id,
  versio:ver.versio||"A",
  mode:"real",
  prediccio:ST.pred,
  nota:null, // pendent de correcció oficial al backend /admin/ o IA server-side
  nota_max:ver.puntuacioTotal||10,
  durada_s:ST.elapsed,
  checklist_ok:true,
  contestades:c.fetes,
  total:c.total,
  respostes:Object.assign({},ST.res),
  nom:(typeof S!=="undefined"&&S&&S.nom&&S.nom!=="Visitant")?S.nom:"",
  d:new Date().toISOString().slice(0,10)
 };
 ULTIM_REG=registre;
 if(typeof S!=="undefined"&&S){
  S.examensV2=Array.isArray(S.examensV2)?S.examensV2:[];
  S.examensV2.push(registre);
  if(typeof desa==="function")desa();
 }
 netejaDraft(ver.id);
 const app=document.getElementById("app");
 app.innerHTML=`<div class="exv2-done">
  <div class="exv2-done-ic" id="exv2DoneIc">✅</div>
  <h2 id="exv2DoneTit">${esc(t.entregatTit)}</h2>
  <p id="exv2DoneSub">${esc(t.entregatSub)}</p>
  <div class="exv2-done-kpis">
   <div><small>${esc(t.prediccioLbl)}</small><b>${fmtP(registre.prediccio)} / 10</b></div>
   <div><small>${esc(t.tempsLbl)}</small><b>${fmtTime(registre.durada_s)}</b></div>
   <div><small>${esc(t.contestadesLbl)}</small><b>${c.fetes} / ${c.total}</b></div>
   <div><small>${esc(t.estatLbl)}</small><b id="exv2DoneEst">${esc(t.pendentCorr)}</b></div>
  </div>
  <div class="exv2-brief-acc">
   <button class="btn" type="button" id="exv2BtPdf" onclick="BonaNotaExamens.imprimeix('${esc(ver.id)}',true)">${esc(t.imprRespostes)}</button>
   <button class="btn sec" type="button" onclick="BonaNotaExamens.surt()">${esc(t.tornaLobby)}</button>
  </div>
 </div>`;

 if(typeof rpc==="function"&&typeof pinDe==="function"&&typeof ASSIG!=="undefined"&&S&&S.nom&&!(typeof MODE_TAST!=="undefined"&&MODE_TAST)&&!(typeof MODE_DEMO!=="undefined"&&MODE_DEMO)){
  const pin=pinDe(S.nom);
  if(pin)rpc("bn_examen_desa",{p_nom:S.nom,p_pin:pin,p_assig:ASSIG.id,p_payload:registre}).then(r=>{
   if(r&&r.ok&&r.id){registre.id=r.id;if(typeof guarda==="function")guarda()}
  }).catch(()=>{});
 }
}

// ====================== 6. EXPORTACIÓ PDF / IMPRESSIÓ A4 NETA ======================
function liniesHtml(n){let h="";for(let i=0;i<(n||3);i++)h+='<div class="exv2-a4-linia"></div>';return h}
function imprimeix(verId,ambRespostes,idxIntent){
 const ver=trobaVersio(verId);if(!ver)return;
 let reg=null;
 if(typeof idxIntent==="number"&&typeof S!=="undefined"&&S&&Array.isArray(S.examensV2)&&S.examensV2[idxIntent]){
  reg=S.examensV2[idxIntent];
 }else if(ambRespostes){
  if(ULTIM_REG&&ULTIM_REG.examen_id===ver.id)reg=ULTIM_REG;
  else if(ST&&ST.ver&&ST.ver.id===ver.id)reg={examen_id:ver.id,versio:ver.versio||"A",prediccio:ST.pred,durada_s:ST.elapsed,respostes:ST.res,d:new Date().toISOString().slice(0,10)};
  else if(typeof S!=="undefined"&&S&&Array.isArray(S.examensV2))reg=[...S.examensV2].reverse().find(x=>x.examen_id===ver.id)||null;
 }
 const nom=(reg&&reg.nom)||(typeof S!=="undefined"&&S&&S.nom&&S.nom!=="Visitant"?S.nom:"");
 const regOut=Object.assign({examen_id:ver.id,versio:ver.versio||"A",nom,d:new Date().toISOString().slice(0,10)},reg||{});
 if(typeof window!=="undefined"&&window.BonaNotaExamenPDF&&typeof window.BonaNotaExamenPDF.obre==="function"){
  const llengua=(typeof EXAMENS!=="undefined"&&EXAMENS&&EXAMENS.llengua)||"ca";
  if(window.BonaNotaExamenPDF.obre(ver,regOut,{llengua,ambRespostes:!!ambRespostes,ambCasellesCorreccio:!!ambRespostes}))return;
 }
 const t=L(),res=(ambRespostes&&regOut.respostes)?regOut.respostes:{};
 let host=document.getElementById("exv2PrintSheet");
 if(!host){host=document.createElement("div");host.id="exv2PrintSheet";host.className="exv2-print-sheet";document.body.appendChild(host)}
 const checks=(ver.checklistPreEntrega&&ver.checklistPreEntrega.length)?ver.checklistPreEntrega:[
  "He contestat totes les parts de cada pregunta?",
  "Si demanen 4 coses, n'he posat 4?",
  "On diu «per què», hi ha un «perquè» a la meva resposta?"
 ];
 host.innerHTML=`
  <div class="exv2-a4-cap">
   <div><h1>${esc(ver.titol||"Examen")}</h1><p>${esc(ver.avís||"")}</p></div>
   <div class="exv2-a4-meta">
    <div>${esc(t.a4Nom)} <span>${esc(nom)}</span></div>
    <div>${esc(t.a4Data)} <span></span></div>
    <div>${esc(t.a4Nota)} <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ ${fmtP(ver.puntuacioTotal||10)}</span></div>
   </div>
  </div>
  <div class="exv2-a4-pred"><b>${esc(t.a4Pred)}</b> <span>${ambRespostes&&ST&&ST.pred!=null?fmtP(ST.pred)+" / 10":"_____ / 10"}</span></div>
  ${ver.textBase&&ver.textBase.cos?`<div class="exv2-a4-text"><b>${esc(ver.textBase.titol||"Text")}</b><p>${esc(ver.textBase.cos).replace(/\n/g,"<br>")}</p></div>`:""}
  <div class="exv2-a4-qs">${(ver.preguntes||[]).map(p=>{
   const pre=`p${p.num}`,vals=ambRespostes?Object.entries(res).filter(([k,v])=>(k===pre||k.startsWith(pre+"_"))&&String(v||"").trim()).map(([,v])=>v):[];
   return `<div class="exv2-a4-q">
    <div class="exv2-a4-qcap"><b>${p.num}. ${esc(p.enunciat||"")}</b><span>(${fmtP(p.punts)} p.)</span></div>
    ${p.afirmacio?`<div class="exv2-a4-box">«${esc(p.afirmacio)}»</div>`:""}
    ${p.escena?`<div class="exv2-a4-box">${esc(p.escena)}</div>`:""}
    ${p.frase?`<div class="exv2-a4-box">${esc(p.frase)}</div>`:""}
    ${vals.length?`<div class="exv2-a4-resp">${vals.map(v=>`<div>${esc(v)}</div>`).join("")}</div>`:liniesHtml(p.liniesA4||3)}
   </div>`;
  }).join("")}</div>
  <div class="exv2-a4-chk"><b>${esc(t.gateTit)}</b><ul>${checks.map(c=>`<li>☐ ${esc(c)}</li>`).join("")}</ul></div>
  ${ver.peu?`<div class="exv2-a4-peu">${esc(ver.peu)}</div>`:""}
 `;
 window.print();
}

// ====================== 7. INFORME FINAL, DIAGNÒSTIC A–E I FULL DE REFORÇ ======================
// Rebut ja corregit pel backend/admin (nota, detall i codis A–E). Zero solucionari al client.
const AE_CA={
 A:{nom:"No ho sabia",consell:"Repassa les fitxes i els punts del Mapa de l'examen que has fallat abans de provar la Versió B."},
 B:{nom:"No he contestat tot (incomplet)",consell:"Revisa «Com es contesta per treure nota màxima» i fes servir sempre el checklist abans d'entregar."},
 C:{nom:"No he entès la pregunta",consell:"Llegeix cada enunciat dues vegades: la primera per saber què demanen i la segona per detectar si hi ha dues parts."},
 D:{nom:"He confós dos conceptes",consell:"Treballa la taula «Parelles que es confonen» dels punts fallats fins a saber-los distingir sense dubtar."},
 E:{nom:"Forma o ortografia",consell:"Repassa les regles d'ortografia i dedica els 5 últims minuts a revisar accents, b/v i redacció."}
};
const AE_ES={
 A:{nom:"No lo sabía",consell:"Repasa las fichas y los puntos del Mapa del examen que has fallado antes de probar la Versión B."},
 B:{nom:"No he contestado todo (incompleto)",consell:"Revisa «Cómo se contesta para sacar nota máxima» y usa siempre el checklist antes de entregar."},
 C:{nom:"No he entendido la pregunta",consell:"Lee cada enunciado dos veces: la primera para saber qué piden y la segunda para ver si piden dos cosas."},
 D:{nom:"He confundido dos conceptos",consell:"Trabaja la tabla «Parejas que se confunden» de los puntos fallados hasta distinguirlos sin dudar."},
 E:{nom:"Forma u ortografía",consell:"Repasa las reglas de ortografía y dedica los 5 últimos minutos a revisar tildes, b/v y redacción."}
};

function arrodonir2(n){return Math.round((Number(n)||0)*100)/100}
function calculaNota(detall){
 const arr=Array.isArray(detall)?detall:[];
 let nota=0,max=0;
 arr.forEach(d=>{nota+=Number(d&&d.punts)||0;max+=Number(d&&d.max)||0});
 return {nota:arrodonir2(nota),max:arrodonir2(max||10)};
}
function calculaDesviacio(nota,prediccio){
 if(nota==null||prediccio==null)return {diff:null,text:"—"};
 const diff=arrodonir2(Number(nota)-Number(prediccio));
 const s=diff>0?`+${fmtP(diff)}`:fmtP(diff);
 return {diff,text:s};
}
function resumeixErrorsAE(detall,errorsMap){
 const counts={A:0,B:0,C:0,D:0,E:0};
 if(errorsMap&&typeof errorsMap==="object"){
  ["A","B","C","D","E"].forEach(k=>{if(Number(errorsMap[k])>0)counts[k]+=Number(errorsMap[k])});
 }else if(Array.isArray(detall)){
  detall.forEach(d=>{const c=d&&String(d.error_cat||"").toUpperCase();if(counts[c]!=null)counts[c]++});
 }
 const total=Object.values(counts).reduce((a,b)=>a+b,0);
 let dominant=null,best=0;
 ["A","B","C","D","E"].forEach(k=>{if(counts[k]>best){best=counts[k];dominant=k}});
 return {counts,total,dominant};
}
function construeixReforc(registre,examensData){
 const ex=examensData||(typeof EXAMENS!=="undefined"?EXAMENS:null)||{};
 const det=Array.isArray(registre&&registre.detall)?registre.detall:[];
 const ae=resumeixErrorsAE(det,registre&&registre.errors_ae);
 const es=ex.llengua==="es";
 const aeInfo=es?AE_ES:AE_CA;
 const fallades=det.filter(d=>Number(d.punts)<Number(d.max)||d.error_cat);
 const mapaIds=new Set(fallades.map(d=>d.mapaId).filter(Boolean));
 const numsFallats=new Set(fallades.map(d=>Number(d.num)).filter(Boolean));
 const verLletra=(registre&&registre.versio)||"A";
 const campPreg=verLletra==="B"?"pregB":"pregA";
 const mapa=(ex.mapaExamen||[]).filter(m=>mapaIds.has(m.id)||(Array.isArray(m[campPreg])&&m[campPreg].some(n=>numsFallats.has(Number(n)))));
 const mapaIdsFin=new Set([...mapaIds,...mapa.map(m=>m.id)]);
 let parelles=(ex.parellesConfusio||[]).filter(p=>!mapaIdsFin.size||!p.mapaId||mapaIdsFin.has(p.mapaId));
 if(!parelles.length&&ae.counts.D>0)parelles=ex.parellesConfusio||[];
 const comContesta=ae.counts.B>0?(ex.comEsContesta||[]):[];
 const altraVersio=(ex.versions||[]).find(v=>v.id!==(registre&&registre.examen_id))||null;
 return {
  ae,
  dominant:ae.dominant,
  consell:ae.dominant?aeInfo[ae.dominant].consell:(es?"¡Muy buen trabajo! Consolida el nivel probando la otra versión.":"Molt bona feina! Consolida el nivell provant l'altra versió."),
  mapaFallats:mapa,
  parelles:ae.counts.D>0||mapaIdsFin.size?parelles:[],
  comContesta,
  altraVersio
 };
}

function trobaUltimIntentCorregit(verId){
 if(typeof S==="undefined"||!S||!Array.isArray(S.examensV2))return null;
 return [...S.examensV2].reverse().find(x=>(!verId||x.examen_id===verId)&&x.nota!=null)||null;
}

function mostraInforme(regOrVerId){
 const reg=(regOrVerId&&typeof regOrVerId==="object")?regOrVerId:trobaUltimIntentCorregit(regOrVerId);
 if(!reg){surt();return}
 aturaCrono();
 const es=(typeof EXAMENS!=="undefined"&&EXAMENS&&EXAMENS.llengua==="es");
 const aeInfo=es?AE_ES:AE_CA;
 const ver=trobaVersio(reg.examen_id)||{titol:`Examen · ${reg.versio||"A"}`,puntuacioTotal:10};
 const nota=reg.nota!=null?arrodonir2(reg.nota):calculaNota(reg.detall).nota;
 const max=arrodonir2(reg.nota_max||ver.puntuacioTotal||10);
 const desv=calculaDesviacio(nota,reg.prediccio);
 const ref=construeixReforc(reg,typeof EXAMENS!=="undefined"?EXAMENS:null);
 const det=Array.isArray(reg.detall)?reg.detall:[];
 const app=document.getElementById("app");

 app.innerHTML=`<div class="exv2-wrap exv2-inf">
  <div class="exv2-top-back"><button class="btn sec" type="button" onclick="BonaNotaExamens.surt()">${esc(L().tornar)}</button></div>
  <div class="exv2-inf-cap">
   <div><span class="ex-ver">${esc(es?`Versión ${reg.versio||"A"}`:`Versió ${reg.versio||"A"}`)}</span><h2>${esc(ver.titol||"Informe")}</h2></div>
   <div class="exv2-brief-acc">
    <button class="btn sec" type="button" onclick="BonaNotaExamens.imprimeixReforc('${esc(reg.examen_id)}')">🖨️ ${esc(es?"Imprimir Hoja de refuerzo (A4)":"Imprimeix Full de reforç (A4)")}</button>
    ${ref.altraVersio?`<button class="btn" type="button" onclick="BonaNotaExamens.obre('${esc(ref.altraVersio.id)}','real')">${esc(es?`Intentar Versión ${ref.altraVersio.versio}`:`Provar Versió ${ref.altraVersio.versio}`)} ▶</button>`:""}
   </div>
  </div>
  <div class="exv2-done-kpis">
   <div><small>${esc(es?"Nota real":"Nota real")}</small><b>${fmtP(nota)} / ${fmtP(max)}</b></div>
   <div><small>${esc(es?"Tu predicción":"La teva predicció")}</small><b>${reg.prediccio!=null?`${fmtP(reg.prediccio)} / 10`:"—"}</b></div>
   <div><small>${esc(es?"Diferencia (Real − Pred.)":"Diferència (Real − Pred.)")}</small><b>${esc(desv.text)}</b></div>
   <div><small>${esc(es?"Error dominante":"Error dominant")}</small><b>${ref.dominant?`${ref.dominant} · ${esc(aeInfo[ref.dominant].nom)}`:esc(es?"Sin errores":"Sense errors")}</b></div>
  </div>
  <div class="exv2-inf-box">
   <h3>${esc(es?"Mapa de errores A–E":"Mapa d'errors A–E")}</h3>
   <div class="exv2-ae-bars">${["A","B","C","D","E"].map(k=>{
    const n=ref.ae.counts[k],pc=ref.ae.total?Math.round(n*100/ref.ae.total):0;
    return `<div class="exv2-ae-row${ref.dominant===k?" dom":""}"><span class="exv2-ae-k">${k}</span><span class="exv2-ae-nom">${esc(aeInfo[k].nom)}</span><div class="exv2-ae-bar"><i style="width:${pc}%"></i></div><b>${n}</b></div>`;
   }).join("")}</div>
   <p class="exv2-consell">💡 <b>${esc(es?"Recomendación:":"Recomanació:")}</b> ${esc(ref.consell)}</p>
  </div>
  ${det.length?`<div class="exv2-inf-box">
   <h3>${esc(es?"Resumen pregunta por pregunta":"Resum pregunta per pregunta")}</h3>
   <div class="exv2-det-list">${det.map(d=>`<div class="exv2-det-row"><b>P${d.num}</b><span>${fmtP(d.punts)} / ${fmtP(d.max)} p.</span>${d.error_cat?`<span class="exv2-ae-pill">${esc(d.error_cat)} · ${esc(aeInfo[d.error_cat]?aeInfo[d.error_cat].nom:"")}</span>`:`<span class="exv2-ae-ok">✓</span>`}${d.nota_profe?`<small>${esc(d.nota_profe)}</small>`:""}</div>`).join("")}</div>
  </div>`:""}
  <div class="exv2-inf-box">
   <h3>🎯 ${esc(es?"Hoja de refuerzo (solo lo que has fallado)":"Full de reforç (només del que has fallat)")}</h3>
   ${ref.mapaFallats.length?`<div class="ex-mapa">${ref.mapaFallats.map(m=>`<div class="ex-mp-row"><div class="ex-mp-txt"><b>${esc(m.id)} · ${esc(m.punt)}</b>${m.prova?`<small>${esc(es?"Prueba sin mirar:":"Prova sense mirar:")} ${esc(m.prova)}</small>`:""}</div></div>`).join("")}</div>`:`<p class="exv2-meta">${esc(es?"No hay puntos pendientes de repaso en este intento.":"No hi ha punts pendents de repàs en aquest intent.")}</p>`}
   ${ref.parelles.length?`<h4 class="exv2-subh">🔀 ${esc(es?"Parejas que se confunden":"Parelles que es confonen")}</h4><div class="ex-par-grid">${ref.parelles.map(p=>`<div class="ex-par"><b>${esc(p.a)}</b> ≠ <b>${esc(p.b)}</b><br>${esc(p.clau)}</div>`).join("")}</div>`:""}
   ${ref.comContesta.length?`<h4 class="exv2-subh">🎯 ${esc(es?"Cómo se contesta para sacar nota máxima":"Com es contesta per treure nota màxima")}</h4><div class="ex-mapa">${ref.comContesta.map(c=>`<div class="ex-mp-row" style="display:block"><b>${esc(c.q)}</b><div class="ex-ct-row"><div class="ex-ct-bad">❌ ${esc(c.fluixa)}</div><div class="ex-ct-ok">✅ ${esc(c.maxima)}</div></div>${c.consell?`<small style="display:block;margin-top:6px;color:var(--gris)">💡 ${esc(c.consell)}</small>`:""}</div>`).join("")}</div>`:""}
  </div>
 </div>`;
}

function imprimeixReforc(verId){
 const reg=trobaUltimIntentCorregit(verId);if(!reg)return;
 const es=(typeof EXAMENS!=="undefined"&&EXAMENS&&EXAMENS.llengua==="es");
 const ref=construeixReforc(reg,typeof EXAMENS!=="undefined"?EXAMENS:null);
 const ver=trobaVersio(reg.examen_id)||{titol:"Reforç"};
 let host=document.getElementById("exv2PrintSheet");
 if(!host){host=document.createElement("div");host.id="exv2PrintSheet";host.className="exv2-print-sheet";document.body.appendChild(host)}
 host.innerHTML=`
  <div class="exv2-a4-cap"><div><h1>${esc(es?"Hoja de refuerzo personalizada":"Full de reforç personalitzat")} — ${esc(ver.titol||"")}</h1><p>${esc(ref.consell)}</p></div></div>
  ${ref.mapaFallats.length?`<h3>${esc(es?"Puntos a repasar":"Punts a repassar")}</h3>${ref.mapaFallats.map(m=>`<div class="exv2-a4-q"><b>${esc(m.id)} · ${esc(m.punt)}</b>${m.prova?`<p>${esc(m.prova)}</p>`:""}${liniesHtml(2)}</div>`).join("")}`:""}
  ${ref.parelles.length?`<h3>${esc(es?"Parejas que se confunden":"Parelles que es confonen")}</h3>${ref.parelles.map(p=>`<div class="exv2-a4-box"><b>${esc(p.a)} ≠ ${esc(p.b)}:</b> ${esc(p.clau)}</div>`).join("")}`:""}
  ${ref.comContesta.length?`<h3>${esc(es?"Cómo se contesta":"Com es contesta")}</h3>${ref.comContesta.map(c=>`<div class="exv2-a4-box"><b>${esc(c.q)}</b><br>❌ ${esc(c.fluixa)}<br>✅ ${esc(c.maxima)}</div>`).join("")}`:""}
 `;
 window.print();
}

function surt(){aturaCrono();tancaGate();const d=document.getElementById("exv2Drawer");if(d)d.remove();ST=null;if(typeof vista==="function")vista("examen")}

function setToggle(k,val,btn){
 setVal(k,getVal(k)===val?"":val);
 const cur=getVal(k),grp=btn&&btn.parentElement;
 if(grp)grp.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===btn&&cur===val)));
}

function obre(verId,mode){
 const ver=trobaVersio(verId);
 if(!ver){surt();return}
 if(mode==="print"){imprimeix(ver.id,false);return}
 if(mode==="informe"){mostraInforme(ver.id);return}
 renderBriefing(ver);
}

if(typeof document!=="undefined"){
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){tancaText();tancaGate()}});
}

let SYNC_TS=0;
function sincronitzaHistorial(cb){
 if(Date.now()-SYNC_TS<15000)return;
 if(typeof rpc!=="function"||typeof pinDe!=="function"||typeof ASSIG==="undefined"||typeof S==="undefined"||!S||!S.nom)return;
 if((typeof MODE_TAST!=="undefined"&&MODE_TAST)||(typeof MODE_DEMO!=="undefined"&&MODE_DEMO))return;
 const pin=pinDe(S.nom);if(!pin)return;
 SYNC_TS=Date.now();
 rpc("bn_examen_historial",{p_nom:S.nom,p_pin:pin,p_assig:ASSIG.id}).then(r=>{
  if(!r||!r.ok||!Array.isArray(r.intents))return;
  if(r.intents.length){
   S.examensV2=r.intents.slice().reverse();
   if(typeof guarda==="function")guarda();
   if(typeof cb==="function")cb(S.examensV2);
  }
 }).catch(()=>{});
}

const API={obre,triaPred,comenca,set:setVal,setToggle,toggleCrono,obreText,tancaText,obreGate,tancaGate,salta,comprovaGate,entrega,sollicitaCorreccioIA,imprimeix,mostraInforme,imprimeixReforc,sincronitzaHistorial,surt,calculaNota,calculaDesviacio,resumeixErrorsAE,construeixReforc};
if(typeof window!=="undefined")window.BonaNotaExamens=API;
if(typeof module!=="undefined"&&module.exports)module.exports=API;
})();
