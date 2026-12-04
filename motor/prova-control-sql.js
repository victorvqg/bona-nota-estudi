#!/usr/bin/env node
// Bona Nota · prova automàtica del SQL de control (supabase/bn_control.sql) dins d'un Postgres de prova (PGlite).
// Ús (des de l'arrel del repo o des de motor/):   node motor/prova-control-sql.js
// Casos:
//   1) Idempotència (executar bn_control.sql dues vegades sense error).
//   2) Contrasenya d'admin incorrecta a bn_admin_control.
//   3) Lectura i actualització de xat_actiu, horari automàtic (tanca_min, obre_min) i mons_tancats via bn_admin_control.
//   4) Validació d'entrades a bn_admin_control (hores fora de 0..1439 o mons desconeguts).
//   5) bn_estat_web públic retorna xat_obert_ara, xat_en_horari_tancat, horari i mons_tancats.
//   6) Quan l'horari automàtic cobreix tot el dia (tanca_min = obre_min) o quan xat_actiu = false, bn_xat_envia retorna {"ok":false,"codi":"tancat"} i bn_xat_llegeix retorna actiu=false.
//   7) Permisos: anon pot cridar bn_estat_web i bn_admin_control (amb credencials), però no cap funció de bn_priv.

const fs = require("fs"), path = require("path");
let PGlite, pgcrypto;
try { ({ PGlite } = require("@electric-sql/pglite")); ({ pgcrypto } = require("@electric-sql/pglite/contrib/pgcrypto")) }
catch (e) { console.error("✗ Falta PGlite. Instal·la'l amb: npm install --no-save @electric-sql/pglite@0.5"); process.exit(1) }

const ARREL = path.resolve(__dirname, "..");
const fitxer = f => fs.readFileSync(path.join(ARREL, f), "utf8");
const SQL_CTRL = fitxer("supabase/bn_control.sql");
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
  for (const f of [
    "supabase/bn_ranking_net.sql",
    "supabase/bn_ranking_sense_codi.sql",
    "supabase/bn_pin_nou.sql",
    "supabase/bn_admin_tauler.sql",
    "supabase/bn_xat.sql"
  ]) {
    await db.exec(fitxer(f));
  }
  await db.query("insert into bn_priv.admin(email, hash) values ($1, extensions.crypt($2, extensions.gen_salt('bf')))", ADM);

  const q = async (sql, p) => (await db.query(sql, p || [])).rows;
  const val = async (sql, p) => { const r = (await q(sql, p))[0]; return r ? Object.values(r)[0] : undefined };
  const falla = async (sql, p) => { try { await db.query(sql, p || []); return null } catch (e) { return e.message || String(e) } };
  const executa = async sql => { try { await db.exec(sql); return null } catch (e) { return e.message || String(e) } };
  const ctrl = (cfg = null, cred = ADM) => val("select public.bn_admin_control($1, $2, $3::jsonb)", [...cred, cfg ? JSON.stringify(cfg) : null]);

  console.log("1) idempotència de supabase/bn_control.sql");
  {
    const e1 = await executa(SQL_CTRL);
    ok(e1 === null, "primera execució de bn_control.sql sense errors" + (e1 ? ": " + e1 : ""));
    const e2 = await executa(SQL_CTRL);
    ok(e2 === null, "segona execució idempotent de bn_control.sql sense errors" + (e2 ? ": " + e2 : ""));
  }

  console.log("2) contrasenya d'admin incorrecta a bn_admin_control");
  {
    const err = await falla("select public.bn_admin_control($1, $2, null)", DOLENTA);
    ok(err && /acces denegat/i.test(err), "contrasenya dolenta rebutjada amb acces denegat");
  }

  console.log("3) valors per defecte i actualització de xat, horari i mons_tancats");
  {
    const d0 = await ctrl(null);
    ok(d0.xat_actiu === true && d0.xat_obert_ara === true && d0.horari.actiu === false && Array.isArray(d0.mons_tancats) && d0.mons_tancats.length === 0 && Array.isArray(d0.labs_tancats) && d0.labs_tancats.length === 0,
      "per defecte: xat obert, horari desactivat (21:30–07:00), cap món tancat i cap lab tancat");

    const d1 = await ctrl({ mons_tancats: ["socials", "divisibilitat", "socials"], labs_tancats: ["geosfera", "enters", "geosfera"] });
    ok(JSON.stringify(d1.mons_tancats) === JSON.stringify(["divisibilitat", "socials"]) && JSON.stringify(d1.labs_tancats) === JSON.stringify(["enters", "geosfera"]),
      "mons_tancats i labs_tancats desen sense duplicats i ordenats");

    const web1 = await val("select public.bn_estat_web()");
    ok(JSON.stringify(web1.mons_tancats) === JSON.stringify(["divisibilitat", "socials"]) && JSON.stringify(web1.labs_tancats) === JSON.stringify(["enters", "geosfera"]) && web1.xat_obert_ara === true,
      "bn_estat_web reflecteix de seguida els mons tancats, labs_tancats i l'estat del xat");
  }

  console.log("4) validació d'entrades a bn_admin_control");
  {
    const eHora = await falla("select public.bn_admin_control($1, $2, '{\"tanca_min\":1500}'::jsonb)", ADM);
    ok(eHora && /tanca_min/i.test(eHora), "tanca_min fora de 0..1439 és rebutjat");
    const eMon = await falla("select public.bn_admin_control($1, $2, '{\"mons_tancats\":[\"Món inventat!\"]}'::jsonb)", ADM);
    ok(eMon && /mon no valid/i.test(eMon), "un món que no és un id (majúscules, accents, espais) a mons_tancats és rebutjat");
    const dNou = await ctrl({ mons_tancats: ["mon-nou_9"] }).catch(e => ({ error: String(e) }));
    ok(JSON.stringify(dNou.mons_tancats) === JSON.stringify(["mon-nou_9"]), "un id de món nou ben format s'accepta sense tocar l'SQL (mons_tancats)");
    const eMonSol = await falla("select public.bn_admin_control($1, $2, '{\"mon\":\"<b>x</b>\",\"mon_actiu\":false}'::jsonb)", ADM);
    ok(eMonSol && /mon no valid/i.test(eMonSol), "un món mal format a mon/mon_actiu és rebutjat");
    const dSol = await ctrl({ mon: "mon-nou_9", mon_actiu: true }).catch(e => ({ error: String(e) }));
    ok(dSol && Array.isArray(dSol.mons_tancats) && !dSol.mons_tancats.includes("mon-nou_9"), "un id de món nou ben format s'accepta a mon/mon_actiu");
    const eLab = await falla("select public.bn_admin_control($1, $2, '{\"labs_tancats\":[\"Lab Dolent!\"]}'::jsonb)", ADM);
    ok(eLab && /lab no valid/i.test(eLab), "un lab mal format a labs_tancats és rebutjat");
    const dLabOff = await ctrl({ lab: "geosfera", lab_actiu: false });
    const dLabOn = await ctrl({ lab: "geosfera", lab_actiu: true });
    ok(dLabOff.labs_tancats.includes("geosfera") && !dLabOn.labs_tancats.includes("geosfera"), "lab/lab_actiu commuta un laboratori visual individual");
    await ctrl({ mons_tancats: [], labs_tancats: [] });
  }

  console.log("5) horari automàtic del xat i bloqueig d'enviament i vots quan està tancat per horari");
  {
    await val("select public.bn_perfil_crea('Laia', '4587A')");
    await db.exec("insert into public.bn_log(assig, nom, sessio, aparell, event, detall) values ('socials', 'Laia', 's1', 'ap1', 'test', '{\"punts\":50}');");
    // tanca_min = obre_min (p. ex. 1290 = 1290) amb horari_actiu=true vol dir tancat les 24h per horari
    const dh = await ctrl({ xat_actiu: true, horari_actiu: true, tanca_min: 1290, obre_min: 1290 });
    ok(dh.xat_actiu === true && dh.xat_en_horari_tancat === true && dh.xat_obert_ara === false && dh.horari.tanca_mons === false && dh.horari.mons_tanca_h === "22:00" && dh.horari.mons_obre_h === "08:00" && dh.mons_tancats_nit === false,
      "amb horari actiu i tanca_mons=false per defecte (22:00 → 08:00), xat_en_horari_tancat=true, xat_obert_ara=false i mons_tancats_nit=false");

    const dhMons = await ctrl({ horari_actiu: false, horari_tanca_mons: true, mons_tanca_min: 1320, mons_obre_min: 1320 });
    const webNit = await val("select public.bn_estat_web()");
    ok(dhMons.horari.actiu === false && dhMons.horari.tanca_mons === true && dhMons.mons_tancats_nit === true && webNit.horari.tanca_mons === true && webNit.mons_tancats_nit === true,
      "horari_tanca_mons=true funciona amb horari propi (mons_tanca_h/mons_obre_h) fins i tot si l'horari del xat està desactivat");
    const dhMonsH = await ctrl({ horari_actiu: true, mons_tanca_h: "22:15", mons_obre_h: "08:30", mons_cap_actiu: true, mons_cap_tanca_h: "23:15", mons_cap_obre_h: "09:45" });
    ok(dhMonsH.horari.mons_tanca_h === "22:15" && dhMonsH.horari.mons_obre_h === "08:30" && dhMonsH.horari.mons_tanca_min === 1335 && dhMonsH.horari.mons_obre_min === 510
      && dhMonsH.horari.mons_cap_actiu === true && dhMonsH.horari.mons_cap_tanca_h === "23:15" && dhMonsH.horari.mons_cap_obre_h === "09:45" && dhMonsH.horari.mons_cap_tanca_min === 1395 && dhMonsH.horari.mons_cap_obre_min === 585,
      "mons_tanca_h/mons_obre_h i l'horari de cap de setmana (mons_cap_*) es desen i retornen minuts");
    const capDiv = await val("select bn_priv.mons_en_horari_tancat(bn_priv.xat_horari_cfg(), '2026-11-13 22:30:00+01'::timestamptz)");
    const capDisNit = await val("select bn_priv.mons_en_horari_tancat(bn_priv.xat_horari_cfg(), '2026-11-14 22:30:00+01'::timestamptz)");
    const capDiuMati = await val("select bn_priv.mons_en_horari_tancat(bn_priv.xat_horari_cfg(), '2026-11-15 09:15:00+01'::timestamptz)");
    const capDiuDia = await val("select bn_priv.mons_en_horari_tancat(bn_priv.xat_horari_cfg(), '2026-11-15 10:00:00+01'::timestamptz)");
    ok(capDiv === true && capDisNit === false && capDiuMati === true && capDiuDia === false,
      "mons_en_horari_tancat aplica dl–dv divendres 22:30 (tancat) i ds/dg dissabte 22:30 (obert), diumenge 09:15 (tancat) i 10:00 (obert)");
    ok(await falla("select public.bn_admin_control($1, $2, '{\"horari_tanca_mons\":\"si\"}'::jsonb)", ADM) !== null &&
       await falla("select public.bn_admin_control($1, $2, '{\"mons_tanca_h\":\"25:00\"}'::jsonb)", ADM) !== null &&
       await falla("select public.bn_admin_control($1, $2, '{\"mons_cap_actiu\":\"si\"}'::jsonb)", ADM) !== null &&
       await falla("select public.bn_admin_control($1, $2, '{\"mons_cap_tanca_h\":\"25:00\"}'::jsonb)", ADM) !== null,
      "horari_tanca_mons/mons_cap_actiu no booleans i mons_*_h invàlids són rebutjats");

    const ll = await val("select public.bn_xat_llegeix()");
    ok(ll.actiu === false, "bn_xat_llegeix retorna actiu=false quan l'horari tanca el xat");

    const env = await val("select public.bn_xat_envia('Laia', '4587A', 1, 1, null)");
    ok(env && env.codi === "tancat", "bn_xat_envia retorna codi='tancat' quan l'horari automàtic té el xat tancat");

    // Desactivem l'horari automàtic → el xat i els mons tornen a estar oberts
    const dObert = await ctrl({ horari_actiu: false, horari_tanca_mons: false, mons_tancats: [] });
    ok(dObert.xat_obert_ara === true && dObert.mons_tancats_nit === false && dObert.mons_tancats.length === 0, "en desactivar l'horari i buidar mons_tancats, tot torna a estar obert");
  }

  console.log("6) permisos per a anon");
  {
    await db.exec("set role anon;");
    const w = await val("select public.bn_estat_web()");
    ok(w && w.xat_obert_ara === true, "anon pot cridar bn_estat_web()");
    const c = await ctrl(null);
    ok(c && c.xat_obert_ara === true, "anon pot cridar bn_admin_control amb credencials d'admin");
    const ePriv1 = await falla("select bn_priv.mons_tancats()");
    const ePriv2 = await falla("select bn_priv.xat_obert_ara()");
    const ePriv3 = await falla("select bn_priv.llindars_cfg()");
    const ePriv4 = await falla("select bn_priv.ranquing_cfg()");
    const ePriv5 = await falla("select bn_priv.labs_tancats()");
    ok(ePriv1 !== null && ePriv2 !== null && ePriv3 !== null && ePriv4 !== null && ePriv5 !== null, "anon no pot cridar bn_priv.mons_tancats(), bn_priv.labs_tancats(), bn_priv.xat_obert_ara(), bn_priv.llindars_cfg() ni bn_priv.ranquing_cfg()");
    await db.exec("reset role;");
  }

  console.log("7) llindars configurables d'Alertes i Benestar (bn_admin_control + bn_admin_alertes)");
  {
    const d0 = await ctrl(null);
    ok(d0.llindars && d0.llindars.alertes.inactiu.dies_avis === 3 && d0.llindars.alertes.encallat.grav === 3 && d0.llindars.benestar.marato_bloc.min === 60,
      "per defecte bn_admin_control retorna llindars inicials complets (alertes i benestar)");

    // Rebutja valors fora de rang o estructura invàlida
    const eGrav = await falla("select public.bn_admin_control($1, $2, '{\"llindars\":{\"alertes\":{\"encallat\":{\"grav\":9}}}}'::jsonb)", ADM);
    ok(eGrav !== null, "gravetat fora de 0..3 a llindars.alertes és rebutjada");
    const eNiv = await falla("select public.bn_admin_control($1, $2, '{\"llindars\":{\"benestar\":{\"pressa\":{\"nivell\":\"blau\"}}}}'::jsonb)", ADM);
    ok(eNiv !== null, "nivell desconegut a llindars.benestar és rebutjat");
    const eDies = await falla("select public.bn_admin_control($1, $2, '{\"llindars\":{\"alertes\":{\"inactiu\":{\"dies_avis\":10,\"dies_malament\":5}}}}'::jsonb)", ADM);
    ok(eDies !== null, "dies_malament < dies_avis és rebutjat");

    // Muntem dades a bn_log per comprovar bn_admin_alertes amb llindars per defecte vs personalitzats:
    // - Pau: va entrar fa 5 dies (amb per defecte >=3d -> gravetat 2; si apugem dies_avis a 6 -> no surt; si posem grav=3 -> gravetat 3)
    // - Ona: 2 tests suspesos del mateix tema (amb vegades=3 per defecte -> no surt; amb vegades=2 i grav=2 -> surt amb gravetat 2)
    await db.exec(`
      set session_replication_role = replica;
      insert into public.bn_log(ts, assig, nom, sessio, aparell, event, detall) values
        (now() - interval '5 days', 'socials', 'Pau', 'sp1', 'ap1', 'entra', '{}'),
        (now() - interval '1 day',  'catala',  'Ona', 'so1', 'ap2', 'test',  '{"tema":"c1","titol":"Tema 1","mode":"tema","pc":50}'),
        (now() - interval '12 hours','catala', 'Ona', 'so2', 'ap2', 'test',  '{"tema":"c1","titol":"Tema 1","mode":"tema","pc":60}');
      set session_replication_role = origin;
    `);
    const al0 = await val("select public.bn_admin_alertes($1, $2, '30d', null, null)", ADM);
    const pau0 = al0.find(a => a.tipus === "inactiu" && a.nom === "Pau");
    const ona0 = al0.find(a => a.tipus === "encallat" && a.nom === "Ona");
    ok(pau0 && pau0.gravetat === 2 && !ona0, "amb llindars per defecte: Pau surt com inactiu (grav 2) i Ona encara no està encallada (2 < 3)");

    // Personalitzem llindars: inactiu desactivat (grav 0) i encallat a partir de 2 vegades amb gravetat 1 (informatiu)
    const d1 = await ctrl({ llindars: { alertes: { inactiu: { grav: 0, dies_avis: 4, dies_malament: 8 }, encallat: { grav: 1, vegades: 2 } }, benestar: { pressa: { nivell: "vermell", seg: 4 } } } });
    ok(d1.llindars.alertes.inactiu.grav === 0 && d1.llindars.alertes.encallat.vegades === 2 && d1.llindars.benestar.pressa.nivell === "vermell",
      "bn_admin_control desa i fusiona els llindars personalitzats");

    const al1 = await val("select public.bn_admin_alertes($1, $2, '30d', null, null)", ADM);
    const pau1 = al1.find(a => a.tipus === "inactiu" && a.nom === "Pau");
    const ona1 = al1.find(a => a.tipus === "encallat" && a.nom === "Ona");
    ok(!pau1 && ona1 && ona1.gravetat === 1, "bn_admin_alertes aplica de seguida grav=0 (desactiva inactiu) i vegades=2 amb grav=1 a encallat");

    // Restaura valors per defecte
    const dReset = await ctrl({ reset_llindars: true });
    ok(dReset.llindars.alertes.inactiu.grav === 2 && dReset.llindars.alertes.encallat.vegades === 3 && dReset.llindars.benestar.pressa.nivell === "groc",
      "reset_llindars=true restaura tots els valors inicials");
  }

  console.log("8) configuració pública del rànquing (top XX primers, pestanyes, meta i premis · g22)");
  {
    const d0 = await ctrl(null);
    ok(d0.ranquing && d0.ranquing.actiu === true && d0.ranquing.top === 10 && d0.ranquing.mostrar_propia === true &&
       d0.ranquing.pestanya_inicial === "punts" && d0.ranquing.meta_estrelles === 30 && d0.ranquing.meta_pct === 75,
      "per defecte bn_admin_control retorna ranquing inicial complet (top=10, actiu=true, meta=30⭐/75%)");

    const w0 = await val("select public.bn_estat_web()");
    ok(w0.ranquing && w0.ranquing.top === 10 && w0.ranquing.pestanyes.remuntada === true,
      "bn_estat_web exposa ranquing per defecte a la portada");

    // Rebutja valors invàlids
    ok(await falla("select public.bn_admin_control($1, $2, '{\"ranquing\":{\"top\":2}}'::jsonb)", ADM) !== null,
      "top < 3 és rebutjat");
    ok(await falla("select public.bn_admin_control($1, $2, '{\"ranquing\":{\"top\":150}}'::jsonb)", ADM) !== null,
      "top > 100 és rebutjat");
    ok(await falla("select public.bn_admin_control($1, $2, '{\"ranquing\":{\"pestanyes\":{\"punts\":false,\"dies\":false,\"nivell\":false,\"setmana\":false,\"remuntada\":false}}}'::jsonb)", ADM) !== null,
      "desactivar totes les pestanyes és rebutjat");
    ok(await falla("select public.bn_admin_control($1, $2, '{\"ranquing\":{\"pestanyes\":{\"dies\":false},\"pestanya_inicial\":\"dies\"}}'::jsonb)", ADM) !== null,
      "pestanya_inicial inactiva explícita és rebutjada");

    // Actualització parcial i reflex immediat a bn_estat_web
    const d1 = await ctrl({ ranquing: { top: 5, mostrar_propia: false, pestanya_inicial: "remuntada", pestanyes: { nivell: false }, meta_estrelles: 20, meta_pct: 80, mostra_premis: false } });
    ok(d1.ranquing.top === 5 && d1.ranquing.mostrar_propia === false && d1.ranquing.pestanya_inicial === "remuntada" &&
       d1.ranquing.pestanyes.nivell === false && d1.ranquing.pestanyes.punts === true && d1.ranquing.meta_estrelles === 20 && d1.ranquing.mostra_premis === false,
      "bn_admin_control desa i fusiona parcialment la configuració del rànquing");

    const w1 = await val("select public.bn_estat_web()");
    ok(w1.ranquing.top === 5 && w1.ranquing.pestanya_inicial === "remuntada" && w1.ranquing.pestanyes.nivell === false,
      "bn_estat_web reflecteix de seguida top=5 i pestanya_inicial='remuntada'");

    // Si desactivem la pestanya que era inicial sense passar pestanya_inicial nova, salta sola a la primera activa
    const d2 = await ctrl({ ranquing: { pestanyes: { remuntada: false } } });
    ok(d2.ranquing.pestanya_inicial === "punts", "si es desactiva la pestanya inicial actual, passa sola a la primera activa");

    // Restaura valors inicials
    const dReset = await ctrl({ reset_ranquing: true });
    ok(dReset.ranquing.top === 10 && dReset.ranquing.pestanya_inicial === "punts" && dReset.ranquing.pestanyes.nivell === true && dReset.ranquing.mostra_premis === true,
      "reset_ranquing=true restaura tots els valors inicials");
  }

  console.log("9) dates d'examen properes a bn_estat_web (g23)");
  {
    const avui = await val("select to_char((now() at time zone 'Europe/Madrid')::date, 'YYYY-MM-DD')");
    const dema = await val("select to_char((now() at time zone 'Europe/Madrid')::date + 1, 'YYYY-MM-DD')");
    const ahir = await val("select to_char((now() at time zone 'Europe/Madrid')::date - 1, 'YYYY-MM-DD')");
    const lluny = await val("select to_char((now() at time zone 'Europe/Madrid')::date + 45, 'YYYY-MM-DD')");
    await db.query("insert into bn_priv.examens(assig, data) values ('socials', $1::date), ('angles', $2::date), ('catala', $3::date), ('biogeo', $4::date)", [avui, dema, ahir, lluny]);
    await db.exec("set role anon");
    const wEx = await val("select public.bn_estat_web()");
    ok(wEx.examens && wEx.examens.socials === avui && wEx.examens.angles === dema && !wEx.examens.catala && !wEx.examens.biogeo,
      "bn_estat_web.examens exposa exàmens d'avui fins a +30 dies i omet passats o >30 dies");
    ok(await falla("select bn_priv.examens_propers()") !== null, "anon no pot cridar bn_priv.examens_propers directament");
    await db.exec("reset role");
    await db.exec("delete from bn_priv.examens");
  }

  console.log("10) arkanoid_inv (obert, actiu, anunci, min_min, min_pts, ratio_estudi_joc, max_joc_min, vigilia_mode)");
  {
    const w0 = await val("select public.bn_estat_web()");
    ok(w0.arkanoid_inv && w0.arkanoid_inv.obert === true && w0.arkanoid_inv.actiu === true && w0.arkanoid_inv.anunci === true &&
       w0.arkanoid_inv.min_min === 10 && w0.arkanoid_inv.min_pts === 25 &&
       w0.arkanoid_inv.ratio_estudi_joc === 2 && w0.arkanoid_inv.max_joc_min === 15 && w0.arkanoid_inv.vigilia_mode === "meitat",
      "arkanoid_inv retorna valors inicials complets incloent ràtio 2:1, max 15 min i vigilia_mode='meitat'");

    const d1 = await ctrl({ arkanoid_inv: { obert: true, actiu: true, anunci: false, min_min: 12, min_pts: 30, ratio_estudi_joc: 3, max_joc_min: 10, vigilia_mode: "tancat" } });
    ok(d1.arkanoid_inv.anunci === false && d1.arkanoid_inv.min_min === 12 && d1.arkanoid_inv.min_pts === 30 &&
       d1.arkanoid_inv.ratio_estudi_joc === 3 && d1.arkanoid_inv.max_joc_min === 10 && d1.arkanoid_inv.vigilia_mode === "tancat",
      "bn_admin_control permet ajustar anunci, llindars, ràtio, topall diari i mode de vigília");

    const w1 = await val("select public.bn_estat_web()");
    ok(w1.arkanoid_inv.anunci === false && w1.arkanoid_inv.min_min === 12 && w1.arkanoid_inv.min_pts === 30 &&
       w1.arkanoid_inv.ratio_estudi_joc === 3 && w1.arkanoid_inv.max_joc_min === 10 && w1.arkanoid_inv.vigilia_mode === "tancat",
      "bn_estat_web reflecteix tots els nous camps d'equilibri de temps");

    ok(await falla("select public.bn_admin_control('prova1234', 'set', '{\"arkanoid_inv\":{\"anunci\":\"no\"}}'::jsonb)") !== null,
      "arkanoid_inv.anunci rebutja valors no booleans");
    ok(await falla("select public.bn_admin_control('prova1234', 'set', '{\"arkanoid_inv\":{\"vigilia_mode\":\"lliure\"}}'::jsonb)") !== null,
      "arkanoid_inv.vigilia_mode rebutja valors invàlids");

    await ctrl({ arkanoid_inv: { obert: true, actiu: true, anunci: true, min_min: 10, min_pts: 25, ratio_estudi_joc: 2, max_joc_min: 15, vigilia_mode: "meitat" } });
  }

  if (fallades) {
    console.error(`✗ ${fallades} errors de ${passades + fallades}`);
    process.exit(1);
  }
  console.log(`✓ prova-control-sql: ${passades} comprovacions passades`);
})();
