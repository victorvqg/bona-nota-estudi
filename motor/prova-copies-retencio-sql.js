#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL de còpies, espai i retenció GFS (supabase/bn_copies.sql) amb PGlite.
// Ús: node motor/prova-copies-retencio-sql.js
const fs = require("fs"), path = require("path");
let PGlite;
try { ({ PGlite } = require("@electric-sql/pglite")); }
catch (e) { console.error("✗ Falta PGlite (@electric-sql/pglite)."); process.exit(1); }

const ARREL = path.resolve(__dirname, "..");
const fitxer = f => fs.readFileSync(path.join(ARREL, f), "utf8");
let fallades = 0;
const ok = (cond, msg) => { if (cond) console.log("  ✓", msg); else { fallades++; console.log("  ✗", msg); } };

(async () => {
  const db = await PGlite.create();
  const q = async (sql, p) => (await db.query(sql, p || [])).rows;
  const val = async (sql, p) => { const r = (await q(sql, p))[0]; return r ? Object.values(r)[0] : undefined; };
  const falla = async (sql, p) => { try { await db.query(sql, p || []); return null; } catch (e) { return e.message || String(e); } };

  await db.exec(`
    do $$ begin
      if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
      if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
      if not exists (select 1 from pg_roles where rolname='service_role') then create role service_role nologin; end if;
    end $$;
    create schema if not exists bn_priv;
    create schema if not exists cron;
    create or replace function cron.schedule(text, text, text) returns bigint language sql as $$ select 1::bigint $$;
    create table if not exists public.bn_log (id bigint generated always as identity primary key, nom text, assig text, event text, detall jsonb, ts timestamptz default now());
    create table if not exists bn_priv.perfils (id bigint generated always as identity primary key, k text unique, nom text, pin text, creat timestamptz default now());
    create table if not exists bn_priv.progres (k text, assig text, estat jsonb, primary key (k, assig));
    create table if not exists bn_priv.amagats (k text primary key, ts timestamptz default now());
    create table if not exists bn_priv.config (clau text primary key, valor jsonb not null default '{}'::jsonb);
    create table if not exists bn_priv.reinicis (k text, assig text, ts timestamptz default now(), primary key (k, assig));
    create or replace function bn_priv.admin_ok(p_email text, p_pass text) returns void language plpgsql as $$
    begin
      if p_email <> 'admin@bonanota.net' or p_pass <> 'secret' then
        raise exception 'no autoritzat' using errcode = '28000';
      end if;
    end $$;
  `);

  // PGlite no inclou l'extensió pg_cron: substituïm només la línia CREATE EXTENSION per poder provar el fitxer tal qual
  const sql = fitxer("supabase/bn_copies.sql").replace(/create extension if not exists pg_cron[^;]*;/i, "-- pg_cron simulat a PGlite");

  console.log("1) Idempotència de bn_copies.sql");
  await db.exec(sql);
  await db.exec(sql);
  const nInit = await val("select count(*)::int from bn_priv.copies");
  ok(nInit === 1, `executat dues vegades sense errors i idempotent (${nInit} còpia inicial)`);

  console.log("2) Estat d'espai (bn_admin_copies_estat) i política per defecte");
  const est0 = await val("select public.bn_admin_copies_estat('admin@bonanota.net', 'secret')");
  ok(est0.total_copies === 1 && est0.quota_mb === 500, "retorna total_copies=1 i quota_mb=500");
  ok(est0.disc_copies_bytes > 0 && est0.disc_bd_bytes > 0, "calcula disc_copies_bytes i disc_bd_bytes reals");
  ok(est0.retencio.dies_diaries === 7 && est0.retencio.dies_setmanals === 30 && est0.retencio.max_disc_mb === 50 && est0.retencio.min_copies === 3,
    "carrega valors per defecte de retenció (7d diàries, 30d setmanals, 50 MB, mín. 3)");

  const errAuth = await falla("select public.bn_admin_copies_estat('bad@x.cat', 'wrong')");
  ok(errAuth !== null, "bloqueja credencials incorrectes a bn_admin_copies_estat");

  console.log("3) Desat de configuració de retenció amb validació de rangs");
  const cfgClamp = await val("select public.bn_admin_copies_config_desa('admin@bonanota.net', 'secret', $1::jsonb)", [
    JSON.stringify({ dies_diaries: 1, dies_setmanals: 999, dies_puntuals: 2, max_puntuals: 1, dies_manuals: 500, max_disc_mb: 5 })
  ]);
  ok(cfgClamp.dies_diaries === 3 && cfgClamp.dies_setmanals === 90 && cfgClamp.dies_puntuals === 7 && cfgClamp.max_puntuals === 3 && cfgClamp.dies_manuals === 180 && cfgClamp.max_disc_mb === 15,
    "aplica clamps segurs als extrems de cada paràmetre");

  // Tornem als valors per defecte per provar la retenció GFS
  await val("select public.bn_admin_copies_config_desa('admin@bonanota.net', 'secret', $1::jsonb)", [
    JSON.stringify({ dies_diaries: 7, dies_setmanals: 30, dies_puntuals: 14, max_puntuals: 10, dies_manuals: 30, max_disc_mb: 50 })
  ]);

  console.log("4) Retenció GFS (diàries + 1 setmanal + puntuals + manuals + protegides + dry-run)");
  await db.exec("delete from bn_priv.copies");
  // Inserim un escenari controlat:
  // - 5 automàtiques recents (dies 0, 1, 2, 4, 6) -> totes es conserven
  // - 3 automàtiques a la mateixa setmana antiga (dies 15, 16, 17, dins la finestra 7..30d) -> només 1 (la més recent de la setmana) es conserva
  // - 2 automàtiques de fa 40 i 45 dies -> s'esborren (excepte si una és protegida)
  // - 2 puntuals (fa 5 dies -> conserva; fa 20 dies -> esborra)
  // - 2 manuals (fa 10 dies -> conserva; fa 40 dies -> esborra)
  const ins = async (diesEnrere, motiu, mida = 100000) =>
    val("insert into bn_priv.copies(ts, motiu, files, mida, dades) values (now() - make_interval(days => $1), $2, '{}'::jsonb, $3, '{}'::jsonb) returning id", [diesEnrere, motiu, mida]);

  for (const d of [0, 1, 2, 4, 6]) await ins(d, "automàtica", 200000);
  // Triem 3 dies consecutius que caiguin dins la mateixa setmana ISO (dimecres/dimarts/dilluns de fa 2 setmanes)
  await db.exec(`
    with base as (select date_trunc('week', now() at time zone 'Europe/Madrid') - interval '14 days' as dl)
    insert into bn_priv.copies(ts, motiu, files, mida, dades)
    select (dl + make_interval(days => g)) at time zone 'Europe/Madrid', 'automàtica', '{}'::jsonb, 150000, '{}'::jsonb
    from base, generate_series(0, 2) g;
  `);
  const idOldAuto1 = await ins(40, "automàtica", 120000);
  const idOldAutoProt = await ins(45, "automàtica", 120000);
  await ins(5, "abans d'esborrar", 110000);
  const idOldPunt = await ins(20, "abans d'esborrar", 110000);
  await ins(10, "manual", 130000);
  const idOldMan = await ins(40, "manual", 130000);

  // Protegim la còpia automàtica de fa 45 dies
  const rProt = await val("select public.bn_admin_copia_protegeix('admin@bonanota.net', 'secret', $1, true)", [idOldAutoProt]);
  ok(rProt.protegida === true, "marca una còpia antiga com a protegida 📌");

  // Simulació dry-run: no ha d'esborrar res encara
  const sim = await val("select public.bn_admin_copies_purga('admin@bonanota.net', 'secret', true)");
  const countAbans = await val("select count(*)::int from bn_priv.copies");
  ok(sim.simulacio === true && sim.esborrades === 5, `dry-run detecta exactament 5 còpies a esborrar (obtingut: ${sim.esborrades})`);
  ok(countAbans === 14, "dry-run no esborra cap fila realment");

  // Purga real
  const pur = await val("select public.bn_admin_copies_purga('admin@bonanota.net', 'secret', false)");
  const countDespres = await val("select count(*)::int from bn_priv.copies");
  ok(pur.simulacio === false && pur.esborrades === 5 && countDespres === 9, `purga real esborra 5 còpies i en conserva 9 (conservades: ${countDespres})`);
  const encaraProt = await val("select exists(select 1 from bn_priv.copies where id = $1)", [idOldAutoProt]);
  const foraOldAuto = await val("select exists(select 1 from bn_priv.copies where id = $1)", [idOldAuto1]);
  const foraOldPunt = await val("select exists(select 1 from bn_priv.copies where id = $1)", [idOldPunt]);
  const foraOldMan = await val("select exists(select 1 from bn_priv.copies where id = $1)", [idOldMan]);
  ok(encaraProt === true, "la còpia protegida de fa 45 dies sobreviu a la purga");
  ok(!foraOldAuto && !foraOldPunt && !foraOldMan, "s'esborren automàtica >30d, puntual >14d i manual >30d");

  console.log("5) Límit de màxim 3 còpies protegides i mínim 3 còpies recents");
  const ids = (await q("select id from bn_priv.copies where not protegida order by id limit 3")).map(r => r.id);
  await val("select public.bn_admin_copia_protegeix('admin@bonanota.net', 'secret', $1, true)", [ids[0]]);
  await val("select public.bn_admin_copia_protegeix('admin@bonanota.net', 'secret', $1, true)", [ids[1]]);
  const err4 = await falla("select public.bn_admin_copia_protegeix('admin@bonanota.net', 'secret', $1, true)", [ids[2]]);
  ok(err4 !== null && err4.includes("3"), "rebutja marcar una 4a còpia protegida");

  // Mínim 3 còpies recents: encara que totes siguin de fa 60 dies i no protegides, sempre en queden 3
  await db.exec("delete from bn_priv.copies");
  for (const d of [50, 55, 60, 65]) await ins(d, "automàtica", 100000);
  const purMin = await val("select public.bn_admin_copies_purga('admin@bonanota.net', 'secret', false)");
  const countMin = await val("select count(*)::int from bn_priv.copies");
  ok(purMin.esborrades === 1 && countMin === 3, `sempre conserva com a mínim 3 còpies recents (restants: ${countMin})`);

  console.log(fallades ? `\n✗ ${fallades} comprovacions fallades` : "\n✓ Totes les comprovacions de bn_copies.sql han passat");
  process.exit(fallades ? 1 : 0);
})();
