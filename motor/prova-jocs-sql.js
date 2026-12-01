#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL de rànquing de mini-jocs (supabase/bn_jocs_ranking.sql) amb PGlite.
// Ús: node motor/prova-jocs-sql.js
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
  const desa = (nom, pin, joc, pts, est, bos) =>
    val("select public.bn_joc_desa($1,$2,$3,$4,$5,$6) r", [nom, pin, joc, pts, est, bos]);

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
    create table if not exists bn_priv.intents (k text primary key, n int not null default 0);
    insert into bn_priv.perfils(k, nom, aspecte) values
      ('laia', 'Laia', '{"av":"unicorn","sk":"fenix"}'::jsonb),
      ('marc', 'Marc', '{"av":"dragon","sk":"paladi"}'::jsonb),
      ('ocult', 'Ocult', '{"av":"fox"}'::jsonb);
    insert into bn_priv.amagats(k) values ('ocult');
    create or replace function bn_priv.pin_ok(p_nom text, p_pin text) returns boolean language plpgsql as $$
    declare v_k text := lower(trim(coalesce(p_nom,'')));
    begin
      if p_pin = '1234A' and v_k in ('laia','marc','ocult') then return true; end if;
      insert into bn_priv.intents(k, n) values (v_k, 1)
      on conflict (k) do update set n = bn_priv.intents.n + 1;
      return false;
    end $$;
  `);

  console.log("1) Idempotència de bn_jocs_ranking.sql");
  await db.exec(fitxer("supabase/bn_jocs_ranking.sql"));
  await db.exec(fitxer("supabase/bn_jocs_ranking.sql"));
  ok(true, "executat dues vegades sense errors");

  console.log("2) Validació de PIN (sense rollback d'intents) i nom del joc");
  const rPin = await desa("Laia", "9999Z", "arkanoid", 500, 2, 1);
  ok(rPin.ok === false && rPin.codi === "pin", "rebutja PIN dolent amb codi='pin'");
  ok((await val("select n from bn_priv.intents where k='laia'")) === 1, "conserva l'apunt d'intent fallit sense rollback");

  const rJoc = await desa("Laia", "1234A", "joc dolent!", 500, 2, 1);
  ok(rJoc.ok === false && rJoc.codi === "joc", "rebutja noms de joc fora de ^[a-z0-9_-]");

  console.log("3) Millor rècord personal (greatest) i topalls anti-trampa");
  const r1 = await desa("Laia", "1234A", "arkanoid", 4200, 12, 3);
  ok(r1.ok === true && r1.punts === 4200 && r1.estrelles === 12 && r1.bosses === 3, "desa la primera puntuació");

  const r2 = await desa("Laia", "1234A", "arkanoid", 1800, 15, 2);
  ok(r2.ok === true && r2.punts === 4200 && r2.estrelles === 15 && r2.bosses === 3, "mai baixa el rècord anterior (greatest per camp)");

  const rCap = await desa("Marc", "1234A", "arkanoid", 9999999, 999, 99);
  ok(rCap.ok === true && rCap.punts === 100000 && rCap.estrelles === 200 && rCap.bosses === 5, "aplica topalls màxims al servidor");

  await desa("Ocult", "1234A", "arkanoid", 99000, 50, 5);

  console.log("4) Rànquing públic (exclou amagats) i permisos anon");
  const rk = await val("select public.bn_joc_ranking('arkanoid') r");
  ok(Array.isArray(rk) && rk.length === 2, "retorna només els 2 jugadors visibles (exclou 'ocult')");
  ok(rk[0].nom === "Marc" && rk[1].nom === "Laia", "ordena de més a menys punts");
  ok(rk[1].aspecte && rk[1].aspecte.av === "unicorn" && rk[1].aspecte.sk === "fenix", "inclou l'aspecte arcade del perfil");

  const eAnon = await falla("begin; set local role anon; select * from bn_priv.jocs_scores; rollback;");
  ok(eAnon !== null, "anon NO pot fer SELECT sobre bn_priv.jocs_scores");

  console.log(fallades ? `\n✗ ${fallades} comprovacions han fallat` : "\n✓ Totes les comprovacions SQL de rànquing de jocs superades");
  process.exit(fallades ? 1 : 0);
})();
