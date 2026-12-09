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

console.log("✓ prova-examens: càlcul /10, desviació, diagnòstic A–E, reforç filtrat i seguretat (0 solucionari al client) OK");
