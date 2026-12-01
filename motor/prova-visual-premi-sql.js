#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL de premis visuals (supabase/bn_visual_premi.sql) amb PGlite.
// Ús: node motor/prova-visual-premi-sql.js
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
  const premi = (nom, pin, assig, clau, stars = 10) =>
    val("select public.bn_visual_premi($1,$2,$3,$4,$5) r", [nom, pin, assig, clau, stars]);

  // Base mínima: rols anon/authenticated + taules/funcions de PIN (bn_pin_nou.sql)
  await db.exec(`
    do $$ begin
      if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
      if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
    end $$;
    create schema if not exists bn_priv;
    create table if not exists bn_priv.perfils (
      k text primary key, nom text not null, pin_hash text not null,
      pin_v smallint not null default 2, creat timestamptz not null default now(),
      pin_ts timestamptz not null default now()
    );
    create table if not exists bn_priv.intents (
      k text primary key, n int not null default 0, fins timestamptz
    );
    create or replace function bn_priv.pin_ok(p_nom text, p_pin text) returns boolean language plpgsql as $$
    declare v_k text := lower(trim(coalesce(p_nom,'')));
    begin
      if v_k = 'pau' and p_pin = '1234A' then return true; end if;
      insert into bn_priv.intents(k, n) values (v_k, 1)
      on conflict (k) do update set n = bn_priv.intents.n + 1;
      return false;
    end $$;
  `);

  console.log("1) Idempotència de bn_visual_premi.sql");
  await db.exec(fitxer("supabase/bn_visual_premi.sql"));
  await db.exec(fitxer("supabase/bn_visual_premi.sql"));
  ok(true, "executat dues vegades sense errors");

  console.log("2) Validació de PIN (sense rollback d'intents) i clau");
  const rPin = await premi("Pau", "9999Z", "prehistoria", "visual_prehistoria");
  ok(rPin.ok === false && rPin.codi === "pin", "rebutja PIN dolent amb codi='pin'");
  ok((await val("select n from bn_priv.intents where k='pau'")) === 1, "conserva l'apunt d'intent fallit sense rollback");

  const rClau = await premi("Pau", "1234A", "prehistoria", "dolenta");
  ok(rClau.ok === false && rClau.codi === "clau", "rebutja reward_key fora del patró ^visual_");

  console.log("3) Premi únic (+10 ⭐) i protecció contra duplicats/manipulació");
  const r1 = await premi("Pau", "1234A", "prehistoria", "visual_prehistoria", 999);
  ok(r1.ok === true && r1.awarded === true && r1.already_claimed === false && r1.stars === 10, "1r cobrament atorga sempre exactament 10 ⭐ (ignora p_stars=999)");

  const r2 = await premi("Pau", "1234A", "prehistoria", "visual_prehistoria", 10);
  ok(r2.ok === true && r2.awarded === false && r2.already_claimed === true && r2.stars === 0, "2n cobrament torna already_claimed=true i stars=0");

  const rAltre = await premi("Pau", "1234A", "enters", "visual_enters", 10);
  ok(rAltre.ok === true && rAltre.awarded === true && rAltre.stars === 10, "un altre laboratori visual del mateix alumne sí que atorga +10 ⭐");

  console.log("4) Permisos anon");
  const eAnon = await falla("begin; set local role anon; select * from bn_priv.premis_visuals; rollback;");
  ok(eAnon !== null, "anon NO pot fer SELECT sobre bn_priv.premis_visuals");

  console.log(fallades ? `\n✗ ${fallades} comprovacions han fallat` : "\n✓ Totes les comprovacions SQL de premis visuals superades");
  process.exit(fallades ? 1 : 0);
})();
