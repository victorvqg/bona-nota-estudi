#!/usr/bin/env node
// Bona Nota · prova del motor d'exàmens reals (FASE-03): càlcul de notes, desviació, diagnòstic A–E, reforç i seguretat (0 solucionari al client).
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const ex = require("../assets/bonanota-examens.js");

// 1) Càlcul exacte de nota sobre 10,00
const detall = [
  { num: 1, mapaId: "2C", punts: 1, max: 1, error_cat: null },
  { num: 2, mapaId: "2B", punts: 0.75, max: 1, error_cat: "B" },
  { num: 3, mapaId: "2A", punts: 0.75, max: 0.75, error_cat: null },
  { num: 4, mapaId: "2A", punts: 0.5, max: 0.75, error_cat: "D" },
  { num: 5, mapaId: "1A", punts: 1.0, max: 1.5, error_cat: "D" },
  { num: 6, mapaId: "3A", punts: 1, max: 1, error_cat: null },
  { num: 7, mapaId: "3B", punts: 0.5, max: 1, error_cat: "B" },
  { num: 8, mapaId: "3C", punts: 0.75, max: 0.75, error_cat: null },
  { num: 9, mapaId: "4A", punts: 1, max: 1, error_cat: null },
  { num: 10, mapaId: "4B", punts: 0.5, max: 0.75, error_cat: "E" },
  { num: 11, mapaId: "4B", punts: 0.5, max: 0.5, error_cat: null }
];
const n = ex.calculaNota(detall);
assert.strictEqual(n.max, 10, "la suma màxima ha de ser exactament 10");
assert.strictEqual(n.nota, 8.25, "la nota sumada ha de ser 8.25");

// 2) Desviació predicció
assert.deepStrictEqual(ex.calculaDesviacio(8.25, 7.5), { diff: 0.75, text: "+0,75" });
assert.deepStrictEqual(ex.calculaDesviacio(6.5, 8), { diff: -1.5, text: "-1,5" });
assert.deepStrictEqual(ex.calculaDesviacio(8, 8), { diff: 0, text: "0" });

// 3) Diagnòstic A–E i error dominant
const ae = ex.resumeixErrorsAE(detall);
assert.deepStrictEqual(ae.counts, { A: 0, B: 2, C: 0, D: 2, E: 1 });
assert.strictEqual(ae.total, 5);
assert.strictEqual(ae.dominant, "B", "en empat B/D, B surt primer");

// 4) Reforç personalitzat filtrat només als punts fallats
const mockEx = {
  llengua: "es",
  mapaExamen: [
    { id: "1A", punt: "El cómic", pregA: [5] },
    { id: "2C", punt: "Narrador", pregA: [1] },
    { id: "4B", punt: "Reglas b/v", pregA: [10, 11] }
  ],
  parellesConfusio: [
    { a: "Globo", b: "Cartucho", clau: "Globo vs cartucho", mapaId: "1A" },
    { a: "Narrador", b: "Autor", clau: "Narrador vs autor", mapaId: "2C" }
  ],
  comEsContesta: [
    { q: "¿En qué te fijas?", fluixa: "Interno.", maxima: "Interno porque..." }
  ],
  versions: [{ id: "u4-a", versio: "A" }, { id: "u4-b", versio: "B" }]
};
const ref = ex.construeixReforc({ examen_id: "u4-a", versio: "A", detall }, mockEx);
assert.deepStrictEqual(ref.mapaFallats.map(x => x.id), ["1A", "4B"], "només ha d'incloure els punts fallats");
assert.deepStrictEqual(ref.parelles.map(x => x.a), ["Globo"], "només parelles dels punts fallats");
assert.strictEqual(ref.comContesta.length, 1, "amb errors B ha d'incloure Cómo se contesta");
assert.strictEqual(ref.altraVersio.id, "u4-b", "ha de proposar l'altra versió B");

// 5) Seguretat estricta: ZERO solucionari exposat al client
const src = fs.readFileSync(path.join(__dirname, "..", "assets", "bonanota-examens.js"), "utf8");
assert(!/Resposta model|Respuesta modelo|solucionari["']/i.test(src), "bonanota-examens.js no pot contenir cap UI de solucionari");

// 6) Correcció automàtica immediata (CORR-04): èxit i caiguda suau sense perdre respostes
(async () => {
  const regOk = { id: 42, examen_id: "historias-u4-a", versio: "A", prediccio: 7.5, nota: null, nota_max: 10, respostes: { p1: "Interno" } };
  const rOk = await ex.sollicitaCorreccioIA(regOk, "1234", {
    url: "https://example.supabase.co/functions/v1/bn-corregeix-examen",
    key: "sb_publishable_test",
    nom: "Ona",
    fetchFn: async () => ({
      json: async () => ({ ok: true, intent_id: 42, nota: 8.25, nota_max: 10, errors_ae: { A: 0, B: 1, C: 0, D: 0, E: 0 }, detall: [{ num: 1, mapaId: "2C", punts: 0.7, max: 1, error_cat: "B", nota_profe: "Falta copiar 2 paraules." }] })
    })
  });
  assert.strictEqual(rOk.ok, true, "ha de retornar ok:true quan l'Edge Function respon bé");
  assert.strictEqual(regOk.nota, 8.25, "ha d'actualitzar la nota al registre");
  assert.strictEqual(regOk.mode_correccio, "ia", "ha de marcar mode_correccio='ia'");
  assert.strictEqual(regOk.detall.length, 1, "ha de desar el detall sense solucionari");

  const regDes = { id: 43, examen_id: "historias-u4-a", versio: "A", prediccio: 7, nota: null, nota_max: 10, respostes: { p1: "Interno" } };
  const rDes = await ex.sollicitaCorreccioIA(regDes, "1234", {
    url: "https://example.supabase.co/functions/v1/bn-corregeix-examen",
    key: "sb_publishable_test",
    nom: "Ona",
    fetchFn: async () => ({ json: async () => ({ ok: false, codi: "desactivat" }) })
  });
  assert.strictEqual(rDes.ok, false, "quan ia_activa=false ha de caure suaument");
  assert.strictEqual(rDes.codi, "desactivat");
  assert.strictEqual(regDes.nota, null, "no ha d'inventar nota si ia_activa=false");
  assert.strictEqual(regDes.respostes.p1, "Interno", "mai pot perdre les respostes de l'alumne");

  const rNet = await ex.sollicitaCorreccioIA(regDes, "1234", {
    url: "https://example.supabase.co/functions/v1/bn-corregeix-examen",
    key: "sb_publishable_test",
    nom: "Ona",
    fetchFn: async () => { throw new Error("offline"); }
  });
  assert.strictEqual(rNet.ok, false);
  assert.strictEqual(rNet.codi, "xarxa");

  // 7) Motor compartit PDF A4 (PDF-01): 11 arquetips, nom de fitxer, caselles A–E, Full de correcció i 0 solucionari
  const pdf = require("../assets/bonanota-examen-pdf.js");
  const hist = JSON.parse(fs.readFileSync(path.join(__dirname, "examens", "historias.json"), "utf8"));
  const verA = Object.assign({ llengua: hist.llengua }, hist.versions[0]);
  const regPdf = {
    nom: "Ona",
    examen_id: verA.id,
    versio: "A",
    d: "2026-12-09",
    durada_s: 1845,
    prediccio: 8,
    respostes: {
      p1: "Narrador interno, en 1a persona: subimos, mis.",
      p3_m0: "a", p3_ded: "Falta la acción.",
      p4_sn: "no", p4_pq: "Autor y narrador no son lo mismo.",
      p5_s0: "Cartucho narrativo.",
      p6_f0: "unas serpientes largas", p6_t0: "2",
      p7_e0: "muy nacional", p7_p0: "Relacional no admite grado.", p7_r0: "una carretera nacional",
      p8_c0: "blanca", p8_j: "Cualidad propia de la nieve.",
      p9_si: "Me tropecé con Juan.", p9_no: "Me tropecé con una piedra.", p9_pq: "Depende del contexto.",
      p10_l0: "b", p10_r0: "Terminación -aba.",
      p11_t0: "abogado", p11_pq: "En catalán van con b y en castellano con v o al revés."
    }
  };
  assert.strictEqual(pdf.nomFitxer(verA, regPdf), "Examen_Ona_historias-u4-a_2026-12-09");
  const htmlPdf = pdf.generaHtml(verA, regPdf, { llengua: "es", ambRespostes: true, ambCasellesCorreccio: true });
  assert(htmlPdf.includes("<title>Examen_Ona_historias-u4-a_2026-12-09</title>"), "títol del PDF ha de ser el nom de fitxer");
  assert(htmlPdf.includes("La cometa roja"), "ha d'incloure el text base");
  assert(htmlPdf.includes("Narrador interno, en 1a persona"), "ha d'incloure P1");
  assert(htmlPdf.includes("✗ No"), "ha d'incloure selecció No a P4");
  assert(htmlPdf.includes("2 terminaciones"), "ha d'incloure terminacions a P6");
  assert(htmlPdf.includes("Terminación -aba."), "ha d'incloure regla a P10");
  assert(htmlPdf.includes("abogado"), "ha d'incloure traducció a P11");
  assert(htmlPdf.includes("(Sin respuesta)"), "ha de marcar camps buits amb (Sin respuesta)");
  assert(htmlPdf.includes("Hoja de corrección"), "ha d'incloure taula final Hoja de corrección");
  assert(htmlPdf.includes("☐ A"), "ha d'incloure caselles A–E");
  assert(!/Resposta model|Respuesta modelo|solucionari/i.test(htmlPdf), "el PDF MAI pot incloure cap solucionari");

  console.log("✓ prova-examens: càlcul /10, desviació, diagnòstic A–E, reforç, correcció IA, motor PDF A4 (11 arquetips) i seguretat OK");
})().catch(e => { console.error(e); process.exit(1); });
