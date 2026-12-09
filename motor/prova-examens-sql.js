#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL d'exàmens reals (supabase/bn_examens_v2.sql) dins d'un Postgres de prova (PGlite).
// Verifica idempotència, seguretat (solucionari 100% admin-only, l'alumne no pot posar-se nota), configuració en calent i KPIs.
const fs = require("fs"), path = require("path");
let PGlite, pgcrypto;
try { ({ PGlite } = require("@electric-sql/pglite")); ({ pgcrypto } = require("@electric-sql/pglite/contrib/pgcrypto")) }
catch (e) { console.error("✗ Falta PGlite. Instal·la'l amb: npm install --no-save @electric-sql/pglite@0.5"); process.exit(1) }

const ARREL = path.resolve(__dirname, "..");
const fitxer = f => fs.readFileSync(path.join(ARREL, f), "utf8");
const SQL_EX = fitxer("supabase/bn_examens_v2.sql");
let fallades = 0, passades = 0;
const ok = (cond, msg) => { if (cond) { passades++; console.log("  ✓", msg) } else { fallades++; console.log("  ✗", msg) } };

const ADM = ["admin@prova.cat", "contrasenya-de-prova"], DOLENTA = [ADM[0], "dolenta"];

(async () => {
  const db = await PGlite.create({ extensions: { pgcrypto } });
  await db.exec("create role anon; create role authenticated; create schema extensions; create extension pgcrypto with schema extensions;");
  await db.exec(fitxer("supabase/bn_log.sql"));
  await db.exec(`create table bn_priv.perfils(k text primary key, nom text not null, pin text not null, pin_v smallint not null default 1,
                   pin_ts timestamptz, id bigint generated always as identity unique, aspecte jsonb, aspecte_ts timestamptz);
                 create table bn_priv.intents(k text primary key, n int not null default 0, ts timestamptz not null default now());
                 create table bn_priv.progres(k text not null, assig text not null, estat jsonb, mod bigint, ts timestamptz, primary key (k, assig));
                 revoke all on bn_priv.perfils, bn_priv.intents, bn_priv.progres from public, anon, authenticated;`);
  for (const f of ["supabase/bn_ranking_net.sql", "supabase/bn_ranking_sense_codi.sql", "supabase/bn_pin_nou.sql", "supabase/bn_admin_tauler.sql"]) {
    await db.exec(fitxer(f));
  }
  await db.query("insert into bn_priv.admin(email, hash) values ($1, extensions.crypt($2, extensions.gen_salt('bf')))", ADM);
  await db.query("insert into bn_priv.perfils(k, nom, pin, pin_v) values ('ona', 'Ona', extensions.crypt('1234A', extensions.gen_salt('bf')), 2)");

  const val = async (sql, p) => { const r = (await db.query(sql, p || [])).rows[0]; return r ? Object.values(r)[0] : undefined };
  const falla = async (sql, p) => { try { await db.query(sql, p || []); return null } catch (e) { return e.message || String(e) } };
  const executa = async sql => { try { await db.exec(sql); return null } catch (e) { return e.message || String(e) } };

  console.log("1) idempotència de supabase/bn_examens_v2.sql");
  ok((await executa(SQL_EX)) === null, "primera execució sense errors");
  ok((await executa(SQL_EX)) === null, "segona execució idempotent sense errors");

  console.log("2) seguretat del solucionari (100% admin-only)");
  const eSol = await falla("select public.bn_admin_examen_solucionari($1, $2, 'llista')", DOLENTA);
  ok(eSol && /acces denegat/i.test(eSol), "solucionari rebutjat amb contrasenya dolenta");
  const dSol = await val("select public.bn_admin_examen_solucionari($1, $2, 'desa', 'nou-u1-a', 'noumon', 'A', $3::jsonb)", [
    ...ADM, JSON.stringify({ preguntes: [{ num: 1, model: "Resposta secreta", criteris: [{ txt: "OK", p: 1 }] }] })
  ]);
  ok(dSol && dSol.ok === true, "admin pot desar un solucionari a bn_priv.examens_solucionaris");
  const rSol = await val("select public.bn_admin_examen_solucionari($1, $2, 'llegeix', 'nou-u1-a')", ADM);
  ok(rSol && rSol.ok === true && rSol.solucionari.preguntes[0].model === "Resposta secreta", "admin pot llegir el solucionari");

  console.log("3) entrega d'examen per l'alumne (PIN + sense auto-nota) i bloqueig de versió");
  const badPin = await val("select public.bn_examen_desa('Ona', '9999Z', 'noumon', $1::jsonb)", [JSON.stringify({ examen_id: "nou-u1-a", versio: "A", prediccio: 8 })]);
  ok(badPin && badPin.ok === false && badPin.codi === "pin", "PIN incorrecte rebutjat");

  const desa1 = await val("select public.bn_examen_desa('Ona', '1234A', 'noumon', $1::jsonb)", [
    JSON.stringify({ examen_id: "nou-u1-a", versio: "A", prediccio: 7.5, nota: 10, durada_s: 1200, respostes: { p1: "Hola" } })
  ]);
  ok(desa1 && desa1.ok === true && desa1.id > 0, "alumne desa l'entrega amb PIN");

  const hist1 = await val("select public.bn_examen_historial('Ona', '1234A', 'noumon')");
  ok(hist1.ok === true && hist1.intents.length === 1 && hist1.intents[0].nota === null && hist1.intents[0].mode_correccio === "pendent",
    "l'alumne NO pot posar-se nota (nota=null, mode_correccio='pendent')");
  ok(!JSON.stringify(hist1).includes("Resposta secreta"), "bn_examen_historial mai filtra el solucionari");

  console.log("4) configuració en calent (tancar Versió B) i correcció per l'admin");
  const cfg = await val("select public.bn_admin_examen_config($1, $2, 'noumon', $3::jsonb)", [...ADM, JSON.stringify({ versio_b_oberta: false, ia_activa: true })]);
  ok(cfg.versio_a_oberta === true && cfg.versio_b_oberta === false && cfg.ia_activa === true, "admin tanca Versió B i activa IA");
  const estPub = await val("select public.bn_examens_estat('noumon')");
  ok(estPub.versio_b_oberta === false && !("ia_activa" in estPub), "bn_examens_estat públic reflecteix Versió B tancada");
  const bloqB = await val("select public.bn_examen_desa('Ona', '1234A', 'noumon', $1::jsonb)", [JSON.stringify({ examen_id: "nou-u1-b", versio: "B", prediccio: 8 })]);
  ok(bloqB.ok === false && bloqB.codi === "tancat", "entrega de Versió B rebutjada mentre està tancada");

  const corr = await val("select public.bn_admin_examen_edita($1, $2, $3, 'corregeix', $4::jsonb)", [
    ...ADM, desa1.id, JSON.stringify({ nota: 8.25, errors_ae: { A: 0, B: 1, C: 0, D: 1, E: 0 }, detall: [{ num: 1, punts: 1, max: 1 }] })
  ]);
  ok(corr.ok === true && Number(corr.nota) === 8.25, "admin corregeix l'examen i assigna nota + A–E");

  console.log("5) entrada ràpida Paper A4, KPIs d'admin i esborrat");
  const pap = await val("select public.bn_admin_examen_desa_paper($1, $2, $3::jsonb)", [
    ...ADM, JSON.stringify({ nom: "Ona", assig: "noumon", examen_id: "nou-u1-b", versio: "B", prediccio: 7, nota: 9, errors_ae: { D: 1 } })
  ]);
  ok(pap.ok === true && pap.id > 0, "admin registra examen fet en paper A4");

  const pan = await val("select public.bn_admin_examens($1, $2, 30, 'noumon', null)", ADM);
  ok(pan.kpis.total === 2 && pan.kpis.corregits === 2 && pan.kpis.paper === 1 && pan.errors_ae.D === 2 && pan.errors_ae.B === 1,
    "bn_admin_examens calcula KPIs i sumatori d'errors A–E correctament");

  const del = await val("select public.bn_admin_examen_edita($1, $2, $3, 'esborra')", [...ADM, pap.id]);
  ok(del.ok === true && del.esborrats === 1, "admin pot esborrar un intent erroni/de prova");

  console.log(fallades ? `\n✗ ${fallades} fallades (${passades} bé)` : `\n✓ prova-examens-sql: totes les ${passades} comprovacions passen a PGlite`);
  process.exit(fallades ? 1 : 0);
})();
