#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL i seguretat de la correcció automàtica d'exàmens (CORR-02 · PGlite).
const fs = require("fs"), path = require("path");
let PGlite, pgcrypto;
try { ({ PGlite } = require("@electric-sql/pglite")); ({ pgcrypto } = require("@electric-sql/pglite/contrib/pgcrypto")) }
catch (e) { console.error("✗ Falta PGlite. Instal·la'l amb: npm install --no-save @electric-sql/pglite@0.5"); process.exit(1) }

const ARREL = path.resolve(__dirname, "..");
const fitxer = f => fs.readFileSync(path.join(ARREL, f), "utf8");
const SQL_IA = fitxer("supabase/bn_examens_ia.sql");
let fallades = 0, passades = 0;
const ok = (cond, msg) => { if (cond) { passades++; console.log("  ✓", msg) } else { fallades++; console.log("  ✗", msg) } };

const ADM = ["admin@prova.cat", "contrasenya-de-prova"];

(async () => {
  const db = await PGlite.create({ extensions: { pgcrypto } });
  await db.exec("create role anon; create role authenticated; create role service_role; create schema extensions; create extension pgcrypto with schema extensions;");
  await db.exec(fitxer("supabase/bn_log.sql"));
  await db.exec(`create table bn_priv.perfils(k text primary key, nom text not null, pin text not null, pin_v smallint not null default 1,
                   pin_ts timestamptz, id bigint generated always as identity unique, aspecte jsonb, aspecte_ts timestamptz);
                 create table bn_priv.intents(k text primary key, n int not null default 0, ts timestamptz not null default now());
                 create table bn_priv.progres(k text not null, assig text not null, estat jsonb, mod bigint, ts timestamptz, primary key (k, assig));
                 revoke all on bn_priv.perfils, bn_priv.intents, bn_priv.progres from public, anon, authenticated;`);
  for (const f of ["supabase/bn_ranking_net.sql", "supabase/bn_ranking_sense_codi.sql", "supabase/bn_pin_nou.sql", "supabase/bn_admin_tauler.sql", "supabase/bn_examens_v2.sql"]) {
    await db.exec(fitxer(f));
  }
  await db.query("insert into bn_priv.admin(email, hash) values ($1, extensions.crypt($2, extensions.gen_salt('bf')))", ADM);
  await db.query("insert into bn_priv.perfils(k, nom, pin, pin_v) values ('ona', 'Ona', extensions.crypt('1234A', extensions.gen_salt('bf')), 2)");

  const val = async (sql, p) => { const r = (await db.query(sql, p || [])).rows[0]; return r ? Object.values(r)[0] : undefined };
  const executa = async sql => { try { await db.exec(sql); return null } catch (e) { return e.message || String(e) } };

  console.log("1) idempotència de supabase/bn_examens_ia.sql");
  ok((await executa(SQL_IA)) === null, "primera execució sense errors");
  ok((await executa(SQL_IA)) === null, "segona execució idempotent sense errors");

  // Preparem intent + solucionari privat
  const dInt = await val("select public.bn_examen_desa('Ona', '1234A', 'historias', $1::jsonb)", [
    JSON.stringify({ examen_id: "historias-u4-a", versio: "A", prediccio: 8, respostes: { p1: "Narrador interno" } })
  ]);
  await val("select public.bn_admin_examen_solucionari($1, $2, 'desa', 'historias-u4-a', 'historias', 'A', $3::jsonb)", [
    ...ADM, JSON.stringify({ preguntes: [{ num: 1, mapaId: "2C", punts: 1, model: "Secret model" }] })
  ]);

  console.log("2) bloqueig per defecte (ia_activa=false) i activació en calent");
  const rOff = await val("select public.bn_examen_ia_carrega($1, 'alumne', 'Ona', '1234A')", [dInt.id]);
  ok(rOff.ok === false && rOff.codi === "desactivat", "alumne bloquejat mentre ia_activa = false");

  const rAdm = await val("select public.bn_examen_ia_carrega($1, 'admin', null, null, $2, $3)", [dInt.id, ...ADM]);
  ok(rAdm.ok === true && rAdm.solucionari.preguntes[0].model === "Secret model", "admin pot carregar intent + solucionari encara que ia_activa = false");

  await val("select public.bn_admin_examen_config($1, $2, 'historias', '{\"ia_activa\":true}'::jsonb)", ADM);
  const rOn1 = await val("select public.bn_examen_ia_carrega($1, 'alumne', 'Ona', '1234A', null, null, 2, 10)", [dInt.id]);
  ok(rOn1.ok === true && rOn1.queden === 1, "amb ia_activa=true, alumne pot carregar (queden=1 de 2)");
  const rOn2 = await val("select public.bn_examen_ia_carrega($1, 'alumne', 'Ona', '1234A', null, null, 2, 10)", [dInt.id]);
  ok(rOn2.ok === true && rOn2.queden === 0, "segona crida deixa queden=0");
  const rLim = await val("select public.bn_examen_ia_carrega($1, 'alumne', 'Ona', '1234A', null, null, 2, 10)", [dInt.id]);
  ok(rLim.ok === false && rLim.codi === "limit", "tercera crida rebutjada pel límit diari");

  await db.query("select public.bn_examen_ia_torna('Ona')");
  const rRefund = await val("select public.bn_examen_ia_carrega($1, 'alumne', 'Ona', '1234A', null, null, 2, 10)", [dInt.id]);
  ok(rRefund.ok === true, "bn_examen_ia_torna retorna el crèdit si Claude falla");

  console.log("3) desat de la nota automàtica i permisos service_role");
  const desa = await val("select public.bn_examen_ia_desa($1, 8.75, $2::jsonb, $3::jsonb)", [
    dInt.id, JSON.stringify({ B: 1, D: 1 }), JSON.stringify([{ num: 1, mapaId: "2C", punts: 0.7, max: 1, error_cat: "B", nota_profe: "Falta copiar 2 paraules." }])
  ]);
  ok(desa.ok === true && Number(desa.nota) === 8.75, "bn_examen_ia_desa guarda nota i A–E");
  const hist = await val("select public.bn_examen_historial('Ona', '1234A', 'historias')");
  ok(hist.intents[0].mode_correccio === "ia" && Number(hist.intents[0].nota) === 8.75, "l'alumne veu l'examen corregit per IA sense solucionari");
  ok(!JSON.stringify(hist).includes("Secret model"), "mai es filtra el solucionari a bn_examen_historial");

  const permAnon = await val("select has_function_privilege('anon', 'public.bn_examen_ia_carrega(bigint,text,text,text,text,text,int,int)', 'execute')");
  ok(permAnon === false, "anon NO té permís d'execució sobre bn_examen_ia_carrega");

  const fnSrc = fitxer("supabase/functions/bn-corregeix-examen/index.ts");
  ok(!/return\s+resp\([^)]*\bsolucionari\b/.test(fnSrc), "la Edge Function mai retorna el solucionari a la resposta HTTP");

  console.log(fallades ? `\n✗ ${fallades} fallades (${passades} bé)` : `\n✓ prova-correccio-examens: totes les ${passades} comprovacions passen`);
  process.exit(fallades ? 1 : 0);
})();
