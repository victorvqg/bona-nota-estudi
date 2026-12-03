#!/usr/bin/env node
// Bona Nota · prova E2E del popup inicial d'anunci del joc amagat Arkanoid (#modalAnunciArk)
// a la portada (index.html) i als mons (motor/plantilla-estudi-interactiu.html) (n3026).
// Ús: node motor/prova-anunci-arkanoid.js
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ARREL = path.resolve(__dirname, "..");
const TIPUS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml" };
let fallades = 0, passades = 0;
const ok = (cond, msg) => { if (cond) { passades++; console.log("  ✓", msg) } else { fallades++; console.log("  ✗", msg) } };

function servidor() {
 return new Promise(res => {
  const s = http.createServer((req, r) => {
   let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
   const f = path.join(ARREL, p);
   if (!f.startsWith(ARREL) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end("no") }
   r.writeHead(200, { "Content-Type": TIPUS[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" }); fs.createReadStream(f).pipe(r)
  });
  s.listen(0, "127.0.0.1", () => res(s));
 });
}

(async () => {
 const srv = await servidor(), BASE = `http://127.0.0.1:${srv.address().port}`;
 const nav = await chromium.launch();

 async function obre(url, { estatWeb, seed = {}, horaProva = "17:00", viewport = { width: 1280, height: 900 } } = {}) {
  const ctx = await nav.newContext({ viewport });
  const p = await ctx.newPage(); p.setDefaultTimeout(8000);
  if (horaProva) await p.clock.install({ time: new Date(`2026-12-03T${horaProva}:00+01:00`) });
  const errors = [];
  p.on("pageerror", e => errors.push(String(e)));
  await p.addInitScript(({ seed, horaProva }) => {
   if (horaProva) window.__bnHoraProva = horaProva;
   for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
  }, { seed, horaProva });
  await p.route("**/rest/v1/rpc/**", r => {
   const f = r.request().url().split("/rpc/")[1].split("?")[0];
   if (f === "bn_estat_web") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(estatWeb || {}) });
   if (f === "bn_progres_llegeix") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ estat: null, pin_temp: false }) });
   if (f === "bn_vigilia") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ vigilia: false }) });
   return r.fulfill({ status: 200, contentType: "application/json", body: "[]" });
  });
  await p.goto(BASE + url, { waitUntil: "domcontentloaded" });
  return { ctx, p, errors };
 }

 const SEED_PAU = { bn_jugador: "Pau", bn_pins: JSON.stringify({ pau: "1234A" }), bn_vol: "0" };
 const EW_ON = { horari: { actiu: false }, mons_tancats: [], arkanoid_inv: { obert: true, actiu: true, anunci: true, min_min: 12, min_pts: 30 } };

 try {
  console.log("1) Portada: no surt sense sessió ni en mode tast ni de nit ni amb anunci=false");
  {
   const a = await obre("/", { estatWeb: EW_ON, seed: {} });
   await a.p.waitForTimeout(600);
   ok(await a.p.locator("#modalAnunciArk").count() === 0, "sense jugador no surt #modalAnunciArk");
   await a.ctx.close();

   const b = await obre("/?tast=1", { estatWeb: EW_ON, seed: {} });
   await b.p.waitForTimeout(600);
   ok(await b.p.locator("#modalAnunciArk").count() === 0, "en mode tast no surt #modalAnunciArk");
   await b.ctx.close();

   const c = await obre("/", { estatWeb: EW_ON, seed: SEED_PAU, horaProva: "22:30" });
   await c.p.waitForTimeout(600);
   ok(await c.p.locator("#modalAnunciArk").count() === 0, "a la franja de nit no surt #modalAnunciArk");
   await c.ctx.close();

   const d = await obre("/", { estatWeb: { ...EW_ON, arkanoid_inv: { obert: true, actiu: true, anunci: false, min_min: 12, min_pts: 30 } }, seed: SEED_PAU });
   await d.p.waitForTimeout(600);
   ok(await d.p.locator("#modalAnunciArk").count() === 0, "amb arkanoid_inv.anunci=false no surt #modalAnunciArk");
   await d.ctx.close();
  }

  console.log("2) Portada: surt 1 cop amb valors dinàmics, línia a #intro i persistència");
  {
   const e = await obre("/", { estatWeb: EW_ON, seed: SEED_PAU });
   await e.p.waitForSelector("#modalAnunciArk", { state: "visible", timeout: 4000 });
   const txt = await e.p.locator("#modalAnunciArk").innerText();
   ok(/Arkanoid Bona Nota/.test(txt) && /12 minuts/.test(txt) && /\+30 ⭐/.test(txt), "mostra Arkanoid i els llindars dinàmics (12 min · +30 ⭐)");
   ok(await e.p.locator("#modalAnunciArk").getAttribute("role") === "dialog", "té role='dialog'");
   await e.p.click("#btArkAnunciOk");
   ok(await e.p.locator("#modalAnunciArk").count() === 0, "es tanca en clicar «Entesos, anem a estudiar!»");
   const flag = await e.p.evaluate(() => localStorage.getItem("bn_ark_anunci_v1_pau"));
   ok(flag === "1", "desa bn_ark_anunci_v1_pau='1' a localStorage");
   // Comprova línia discreta a #intro
   await e.p.click("#btInfo");
   const introTxt = await e.p.locator("#introArkItem").innerText();
   ok(/12/.test(introTxt) && /\+30 ⭐/.test(introTxt), "#intro inclou el recordatori discret amb 12 min i +30 ⭐");
   // Recarrega la portada i entra a un món: no ha de tornar a sortir
   await e.p.reload({ waitUntil: "domcontentloaded" });
   await e.p.waitForTimeout(600);
   ok(await e.p.locator("#modalAnunciArk").count() === 0, "no torna a sortir a la portada un cop vist");
   await e.p.goto(BASE + "/sociales/t3-clima/", { waitUntil: "domcontentloaded" });
   await e.p.waitForTimeout(700);
   ok(await e.p.locator("#modalAnunciArk").count() === 0, "tampoc surt al món si ja s'havia vist a la portada");
   ok(e.errors.length === 0, "zero errors de JS a portada i món");
   await e.ctx.close();
  }

  console.log("3) Fallback al món directe + «Recorda-m'ho demà»");
  {
   const m = await obre("/sociales/t3-clima/", { estatWeb: EW_ON, seed: SEED_PAU });
   await m.p.waitForSelector("#modalAnunciArk", { state: "visible", timeout: 4000 });
   const txt = await m.p.locator("#modalAnunciArk").innerText();
   ok(/12 minuts/.test(txt) && /\+30 ⭐/.test(txt), "al món directe mostra el fallback amb 12 min i +30 ⭐");
   await m.p.click("#btArkAnunciMesTard");
   ok(await m.p.locator("#modalAnunciArk").count() === 0, "«Recorda-m'ho demà» tanca el modal");
   const est = await m.p.evaluate(() => ({ v1: localStorage.getItem("bn_ark_anunci_v1_pau"), dia: localStorage.getItem("bn_ark_anunci_dia_pau") }));
   ok(!est.v1 && /^\d{4}-\d{2}-\d{2}$/.test(est.dia || ""), "«Recorda-m'ho demà» desa només la data d'avui i no el marca definitiu");
   await m.p.reload({ waitUntil: "domcontentloaded" });
   await m.p.waitForTimeout(700);
   ok(await m.p.locator("#modalAnunciArk").count() === 0, "no torna a sortir el mateix dia després d'ajornar-lo");
   await m.ctx.close();
  }

  console.log("4) ?demoAnunciArk=1 i responsiu mòbil (360 / 390 / 430 px)");
  for (const w of [360, 390, 430]) {
   const mv = await obre("/?demoAnunciArk=1", { estatWeb: EW_ON, seed: {}, viewport: { width: w, height: 780 } });
   await mv.p.waitForSelector("#modalAnunciArk", { state: "visible", timeout: 4000 });
   const ov = await mv.p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
   ok(!ov, `sense desbordament horitzontal a ${w} px`);
   await mv.p.keyboard.press("Escape");
   ok(await mv.p.locator("#modalAnunciArk").count() === 0, `Escape tanca #modalAnunciArk a ${w} px`);
   await mv.ctx.close();
  }
 } finally {
  await nav.close();
  srv.close();
 }

 if (fallades) { console.error(`✗ ${fallades} errors de ${passades + fallades}`); process.exit(1); }
 console.log(`✓ prova-anunci-arkanoid: ${passades} comprovacions passades`);
})();
