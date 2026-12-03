#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL d'activitat de jocs (supabase/bn_jocs_activitat.sql) amb PGlite.
// Ús: node motor/prova-jocs-activitat-sql.js
const fs = require("fs"), path = require("path");
let PGlite, pgcrypto;
try { ({ PGlite } = require("@electric-sql/pglite")); ({ pgcrypto } = require("@electric-sql/pglite/contrib/pgcrypto")); }
catch (e) { console.error("✗ Falta PGlite (@electric-sql/pglite)."); process.exit(1); }

const ARREL = path.resolve(__dirname, "..");
const fitxer = f => fs.readFileSync(path.join(ARREL, f), "utf8");
let fallades = 0;
const ok = (cond, msg) => { if (cond) console.log("  ✓", msg); else { fallades++; console.log("  ✗", msg); } };

(async () => {
  const db = await PGlite.create({ extensions: { pgcrypto } });
  const q = async (sql, p) => (await db.query(sql, p || [])).rows;
  const val = async (sql, p) => { const r = (await q(sql, p))[0]; return r ? Object.values(r)[0] : undefined; };
  const falla = async (sql, p) => { try { await db.query(sql, p || []); return null; } catch (e) { return e.message || String(e); } };

  await db.exec(`
    do $$ begin
      if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
      if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
    end $$;
    create schema if not exists bn_priv;
    create table if not exists bn_priv.perfils (
      k text primary key, nom text not null, aspecte jsonb not null default '{}'::jsonb
    );
    create table if not exists bn_priv.amagats (k text primary key, ts timestamptz default now());
    create table if not exists public.bn_log (
      id bigserial primary key, ts timestamptz not null default now(),
      nom text not null, assig text not null, event text not null, detall jsonb not null default '{}'::jsonb
    );
    insert into bn_priv.perfils(k, nom) values ('laia', 'Laia'), ('marc', 'Marc');
    insert into public.bn_log(nom, assig, event, detall) values
      ('Laia', 'socials', 'temps', '{"s":1800}'::jsonb),
      ('Marc', 'enters',  'temps', '{"s":300}'::jsonb);
    create or replace function bn_priv.pin_ok(p_nom text, p_pin text) returns boolean language plpgsql as $$
    begin return p_pin = '1234A'; end $$;
    create or replace function bn_priv.admin_ok(p_email text, p_pass text) returns void language plpgsql as $$
    begin if p_email <> 'admin@bonanota.net' or p_pass <> 'secret' then raise exception 'no autoritzat'; end if; end $$;
  `);

  console.log("1) Idempotència (bn_jocs_ranking.sql + bn_jocs_activitat.sql x2)");
  await db.exec(fitxer("supabase/bn_jocs_ranking.sql"));
  await db.exec(fitxer("supabase/bn_jocs_activitat.sql"));
  await db.exec(fitxer("supabase/bn_jocs_activitat.sql"));
  ok(true, "executat dues vegades sense errors");

  console.log("2) Registre de partides + anti-duplicats 8s + rècord personal");
  const rOld = await val("select public.bn_joc_registra('Laia','1234A','arkanoid',2400,6,1) r");
  ok(rOld.ok === true && rOld.punts === 2400 && rOld.registrada === true, "bn_joc_registra amb valors per defecte funciona i registra partida");

  // Anti-duplicats (< 8 s): el segon enviament immediat de Laia no duplica fila a jocs_partides
  const rDup = await val("select public.bn_joc_registra('Laia','1234A','arkanoid',2600,7,1,120,2,true,'invitacio','vides') r");
  ok(rDup.ok === true && rDup.punts === 2600 && rDup.registrada === false, "anti-duplicats 8s actualitza rècord sense duplicar partida");

  // Partida completa de Marc (20 min > 5 min d'estudi → dispara alerta desequilibri)
  const rMarc = await val("select public.bn_joc_registra('Marc','1234A','arkanoid',5100,14,3,1200,4,true,'invitacio','victoria') r");
  ok(rMarc.ok === true && rMarc.registrada === true, "desa partida completa amb durada, origen i motiu_fi");

  // Simulem una segona partida de Marc fa 2 hores (per sumar > 30 min al mateix dia → alerta exces_dia)
  await db.exec(`
    insert into bn_priv.jocs_partides(ts, k, joc, punts, mon_max, bosses, estrelles, durada_s, bonus_estudiant, origen, motiu_fi)
    values (now() - interval '2 hours', 'marc', 'arkanoid', 3200, 3, 2, 9, 900, false, 'directe', 'vides');
  `);

  console.log("3) Seguretat de bn_admin_jocs i permisos anon");
  const eBad = await falla("select public.bn_admin_jocs('a@b.c','mal','7d',null,null)");
  ok(eBad !== null, "rebutja credencials d'admin incorrectes");
  const eAnon = await falla("begin; set local role anon; select * from bn_priv.jocs_partides; rollback;");
  ok(eAnon !== null, "anon NO pot fer SELECT sobre bn_priv.jocs_partides");

  console.log("4) Agregats, creuament amb bn_log i alertes BON-US");
  const d = await val("select public.bn_admin_jocs('admin@bonanota.net','secret','7d','arkanoid',null) r");
  ok(d && d.resum && d.resum.partides === 3 && d.resum.nens === 2, "resum compta 3 partides i 2 alumnes");
  ok(d.resum.record_punts === 5100 && d.resum.record_nom === "Marc", "detecta el rècord del període (Marc · 5100)");
  ok(d.resum.victories === 1 && d.resum.pct_invitacio === 33, "calcula victòries i % per invitació");
  ok(Array.isArray(d.per_dia) && d.per_dia.length >= 1, "retorna sèrie temporal per_dia");
  ok(Array.isArray(d.partides) && d.partides.length === 3, "retorna llista detallada de partides");

  const marc = d.per_nen.find(x => x.k === "marc");
  const laia = d.per_nen.find(x => x.k === "laia");
  ok(marc && marc.minuts === 35 && marc.min_estudi === 5 && marc.ratio_joc_pct === 88, "creua minuts d'estudi de bn_log per a Marc");
  ok(laia && laia.min_estudi === 30, "creua minuts d'estudi de bn_log per a Laia");
  ok(d.alertes.some(a => a.tipus === "exces_dia" && a.k === "marc"), "detecta alerta exces_dia (> 30 min/dia)");
  ok(d.alertes.some(a => a.tipus === "desequilibri" && a.k === "marc"), "detecta alerta desequilibri (joc > estudi)");

  console.log("5) RPC bn_joc_saldo (equilibri Estudi vs. Joc, topall 15 min i motiu_fi='temps')");
  // Laia: 1800 s estudi (30 min) / 2 = 900 s (15 min = topall) i 0 s jugats -> 900 s disponibles
  const sLaia = await val("select public.bn_joc_saldo('Laia','1234A','arkanoid',false) r");
  ok(sLaia && sLaia.ok === true && sLaia.permes === true && sLaia.motiu === "ok" &&
     sLaia.estudi_s === 1800 && sLaia.topall_s === 900 && sLaia.disponible_s === 900,
    "bn_joc_saldo calcula 900 s (15 min) disponibles per a Laia amb 30 min d'estudi");

  // Laia en vigília (meitat del topall -> 450 s = 7 min 30 s)
  const sLaiaVig = await val("select public.bn_joc_saldo('Laia','1234A','arkanoid',true) r");
  ok(sLaiaVig && sLaiaVig.topall_s === 450 && sLaiaVig.disponible_s === 450 && sLaiaVig.permes === true,
    "bn_joc_saldo aplica meitat de topall (450 s) en vigília d'examen");

  // Marc: 300 s estudi (< 600 s mínim) i 2100 s jugats -> topall_dia / permes=false
  const sMarc = await val("select public.bn_joc_saldo('Marc','1234A','arkanoid',false) r");
  ok(sMarc && sMarc.ok === true && sMarc.permes === false && sMarc.motiu === "topall_dia" && sMarc.disponible_s === 0,
    "bn_joc_saldo bloqueja Marc quan ja supera el topall diari");

  // Alumne nou amb poc estudi (4 min = 240 s < 10 min) -> falta_estudi
  await db.exec("insert into bn_priv.perfils(k, nom) values ('pol', 'Pol'); insert into public.bn_log(nom, assig, event, detall) values ('Pol', 'socials', 'temps', '{\"s\":240}'::jsonb);");
  const sPol = await val("select public.bn_joc_saldo('Pol','1234A','arkanoid',false) r");
  ok(sPol && sPol.ok === true && sPol.permes === false && sPol.motiu === "falta_estudi" && sPol.disponible_s === 0,
    "bn_joc_saldo retorna falta_estudi si no arriba als 10 min mínims");

  // PIN erroni
  const sBadPin = await val("select public.bn_joc_saldo('Laia','9999Z','arkanoid',false) r");
  ok(sBadPin && sBadPin.ok === false && sBadPin.codi === "pin", "bn_joc_saldo rebutja PIN incorrecte");

  // motiu_fi = 'temps' acceptat a bn_joc_registra
  const rTemps = await val("select public.bn_joc_registra('Pol','1234A','arkanoid',1200,3,1,300,2,true,'invitacio','temps') r");
  ok(rTemps && rTemps.ok === true && rTemps.registrada === true, "bn_joc_registra accepta motiu_fi='temps'");

  console.log(fallades ? `\n✗ ${fallades} comprovacions han fallat` : "\n✓ Totes les comprovacions SQL d'activitat de jocs superades");
  process.exit(fallades ? 1 : 0);
})();
