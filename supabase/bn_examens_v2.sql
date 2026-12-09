-- ============================================================
-- BONA NOTA · Exàmens Reals A/B, Configuració i Solucionaris
-- Idempotent i 100% additiu (no toca cap taula existent).
-- SEGURETAT: bn_priv.examens_solucionaris és 100% backend-only
-- i només accessible mitjançant bn_priv.admin_ok(email, pass).
-- Depèn de: bn_log.sql, bn_pin_nou.sql i bn_admin_tauler.sql
-- ============================================================

-- 1. Taula d'intents d'exàmens reals (pantalla i paper A4)
create table if not exists bn_priv.examens_intents (
  id             bigint generated always as identity primary key,
  ts             timestamptz not null default now(),
  k              text not null,
  nom            text not null,
  assig          text not null check (assig ~ '^[a-z0-9_-]{1,40}$'),
  examen_id      text not null check (examen_id ~ '^[a-z0-9_-]{1,80}$'),
  versio         text not null check (versio in ('A','B')),
  mode           text not null default 'real' check (mode in ('real','paper')),
  prediccio      numeric(4,2) check (prediccio between 0 and 10),
  nota           numeric(4,2) check (nota between 0 and 10),
  nota_max       numeric(4,2) not null default 10 check (nota_max > 0 and nota_max <= 100),
  durada_s       int not null default 0 check (durada_s >= 0),
  mode_correccio text not null default 'pendent' check (mode_correccio in ('pendent','pares','ia')),
  checklist_ok   boolean not null default true,
  errors_ae      jsonb not null default '{"A":0,"B":0,"C":0,"D":0,"E":0}'::jsonb,
  respostes      jsonb not null default '{}'::jsonb,
  detall         jsonb not null default '[]'::jsonb
);
create index if not exists examens_intents_k_assig_ts on bn_priv.examens_intents(k, assig, ts desc);
create index if not exists examens_intents_assig_ts on bn_priv.examens_intents(assig, ts desc);
revoke all on bn_priv.examens_intents from public, anon, authenticated;

-- 2. Configuració en temps real per món (obrir/tancar versions A/B, IA, estrelles)
create table if not exists bn_priv.examens_config (
  assig             text primary key check (assig ~ '^[a-z0-9_-]{1,40}$'),
  versio_a_oberta   boolean not null default true,
  versio_b_oberta   boolean not null default true,
  ia_activa         boolean not null default false,
  estrelles_actives boolean not null default true,
  ts                timestamptz not null default now()
);
revoke all on bn_priv.examens_config from public, anon, authenticated;

-- 3. Solucionaris (100% privats — MAI accessibles sense bn_priv.admin_ok)
create table if not exists bn_priv.examens_solucionaris (
  examen_id   text primary key check (examen_id ~ '^[a-z0-9_-]{1,80}$'),
  assig       text not null check (assig ~ '^[a-z0-9_-]{1,40}$'),
  versio      text not null check (versio in ('A','B')),
  solucionari jsonb not null default '{}'::jsonb,
  ts          timestamptz not null default now()
);
revoke all on bn_priv.examens_solucionaris from public, anon, authenticated;

-- Helper privat: normalitza mapa d'errors A-E
create or replace function bn_priv.norm_errors_ae(p jsonb) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare
  o jsonb := case when jsonb_typeof(p) = 'object' then p else '{}'::jsonb end;
begin
  return jsonb_build_object(
    'A', greatest(0, coalesce((o->>'A')::int, 0)),
    'B', greatest(0, coalesce((o->>'B')::int, 0)),
    'C', greatest(0, coalesce((o->>'C')::int, 0)),
    'D', greatest(0, coalesce((o->>'D')::int, 0)),
    'E', greatest(0, coalesce((o->>'E')::int, 0))
  );
exception when others then
  return '{"A":0,"B":0,"C":0,"D":0,"E":0}'::jsonb;
end $$;
revoke all on function bn_priv.norm_errors_ae(jsonb) from public, anon, authenticated;

-- 4. RPC pública (sense solucionari): estat de configuració dels exàmens
create or replace function public.bn_examens_estat(p_assig text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  r bn_priv.examens_config;
  res jsonb;
begin
  if p_assig is not null then
    if p_assig !~ '^[a-z0-9_-]{1,40}$' then raise exception 'assig no valid'; end if;
    select * into r from bn_priv.examens_config c where c.assig = p_assig;
    if not found then
      return jsonb_build_object('assig', p_assig, 'versio_a_oberta', true, 'versio_b_oberta', true, 'estrelles_actives', true);
    end if;
    return jsonb_build_object('assig', r.assig, 'versio_a_oberta', r.versio_a_oberta, 'versio_b_oberta', r.versio_b_oberta, 'estrelles_actives', r.estrelles_actives);
  end if;
  select coalesce(jsonb_object_agg(c.assig, jsonb_build_object(
    'versio_a_oberta', c.versio_a_oberta,
    'versio_b_oberta', c.versio_b_oberta,
    'estrelles_actives', c.estrelles_actives
  )), '{}'::jsonb) into res from bn_priv.examens_config c;
  return res;
end $$;
grant execute on function public.bn_examens_estat(text) to anon, authenticated;

-- 5. RPC alumne (amb PIN): desa l'entrega d'un examen (sempre pendent de correcció; l'alumne NO pot posar-se nota)
create or replace function public.bn_examen_desa(
  p_nom text,
  p_pin text,
  p_assig text,
  p_payload jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  kk text := lower(trim(coalesce(p_nom, '')));
  v_nom text;
  v_ex_id text;
  v_ver text;
  v_pred numeric(4,2);
  v_max numeric(4,2);
  v_dur int;
  v_chk boolean;
  v_resp jsonb;
  v_cfg bn_priv.examens_config;
  v_id bigint;
begin
  if not bn_priv.pin_ok(p_nom, p_pin) then
    return jsonb_build_object('ok', false, 'codi', 'pin');
  end if;
  if p_assig is null or p_assig !~ '^[a-z0-9_-]{1,40}$' then raise exception 'assig no valid'; end if;
  if jsonb_typeof(p_payload) is distinct from 'object' then raise exception 'payload no valid'; end if;

  v_ex_id := coalesce(p_payload->>'examen_id', '');
  v_ver := upper(coalesce(p_payload->>'versio', 'A'));
  if v_ex_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'examen_id no valid'; end if;
  if v_ver not in ('A','B') then raise exception 'versio no valida'; end if;

  select * into v_cfg from bn_priv.examens_config c where c.assig = p_assig;
  if found then
    if (v_ver = 'A' and not v_cfg.versio_a_oberta) or (v_ver = 'B' and not v_cfg.versio_b_oberta) then
      return jsonb_build_object('ok', false, 'codi', 'tancat');
    end if;
  end if;

  v_pred := case when p_payload ? 'prediccio' and p_payload->>'prediccio' is not null then (p_payload->>'prediccio')::numeric(4,2) else null end;
  if v_pred is not null and (v_pred < 0 or v_pred > 10) then raise exception 'prediccio fora de rang'; end if;
  v_max := coalesce((p_payload->>'nota_max')::numeric(4,2), 10);
  v_dur := greatest(0, coalesce((p_payload->>'durada_s')::int, 0));
  v_chk := coalesce((p_payload->>'checklist_ok')::boolean, true);
  v_resp := case when jsonb_typeof(p_payload->'respostes') = 'object' then p_payload->'respostes' else '{}'::jsonb end;

  select p.nom into v_nom from bn_priv.perfils p where p.k = kk;
  insert into bn_priv.examens_intents(k, nom, assig, examen_id, versio, mode, prediccio, nota, nota_max, durada_s, mode_correccio, checklist_ok, respostes)
  values (kk, coalesce(v_nom, trim(p_nom)), p_assig, v_ex_id, v_ver, 'real', v_pred, null, v_max, v_dur, 'pendent', v_chk, v_resp)
  returning id into v_id;

  return jsonb_build_object('ok', true, 'id', v_id);
end $$;
grant execute on function public.bn_examen_desa(text, text, text, jsonb) to anon, authenticated;

-- 6. RPC alumne (amb PIN): historial propi d'intents i notes ja corregides (zero solucionari)
create or replace function public.bn_examen_historial(
  p_nom text,
  p_pin text,
  p_assig text default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  kk text := lower(trim(coalesce(p_nom, '')));
  ll jsonb;
begin
  if not bn_priv.pin_ok(p_nom, p_pin) then
    return jsonb_build_object('ok', false, 'codi', 'pin');
  end if;
  if p_assig is not null and p_assig !~ '^[a-z0-9_-]{1,40}$' then raise exception 'assig no valid'; end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'id', i.id,
    'ts', i.ts,
    'd', to_char(i.ts at time zone 'Europe/Madrid', 'YYYY-MM-DD'),
    'assig', i.assig,
    'examen_id', i.examen_id,
    'versio', i.versio,
    'mode', i.mode,
    'prediccio', i.prediccio,
    'nota', i.nota,
    'nota_max', i.nota_max,
    'durada_s', i.durada_s,
    'mode_correccio', i.mode_correccio,
    'errors_ae', i.errors_ae,
    'detall', i.detall
  ) order by i.ts desc), '[]'::jsonb)
  into ll
  from bn_priv.examens_intents i
  where i.k = kk and (p_assig is null or i.assig = p_assig);

  return jsonb_build_object('ok', true, 'intents', ll);
end $$;
grant execute on function public.bn_examen_historial(text, text, text) to anon, authenticated;

-- 7. RPC admin: llista d'intents, KPIs, mapa d'errors A-E i configuració
create or replace function public.bn_admin_examens(
  p_email text,
  p_pass text,
  p_dies int default 30,
  p_assig text default null,
  p_nom text default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_des timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_dies, 30), 3650)));
  v_k text := case when p_nom is not null and trim(p_nom) <> '' then lower(trim(p_nom)) else null end;
  v_intents jsonb;
  v_cfg jsonb;
  v_kpis jsonb;
  v_ae jsonb;
begin
  perform bn_priv.admin_ok(p_email, p_pass);

  select coalesce(jsonb_agg(jsonb_build_object(
    'id', i.id,
    'ts', i.ts,
    'k', i.k,
    'nom', i.nom,
    'assig', i.assig,
    'examen_id', i.examen_id,
    'versio', i.versio,
    'mode', i.mode,
    'prediccio', i.prediccio,
    'nota', i.nota,
    'nota_max', i.nota_max,
    'durada_s', i.durada_s,
    'mode_correccio', i.mode_correccio,
    'checklist_ok', i.checklist_ok,
    'errors_ae', i.errors_ae,
    'respostes', i.respostes,
    'detall', i.detall
  ) order by i.ts desc), '[]'::jsonb)
  into v_intents
  from bn_priv.examens_intents i
  where i.ts >= v_des
    and (p_assig is null or p_assig = '' or i.assig = p_assig)
    and (v_k is null or i.k = v_k);

  select jsonb_build_object(
    'total', count(*),
    'corregits', count(*) filter (where i.nota is not null),
    'pendents', count(*) filter (where i.nota is null),
    'ver_a', count(*) filter (where i.versio = 'A'),
    'ver_b', count(*) filter (where i.versio = 'B'),
    'paper', count(*) filter (where i.mode = 'paper'),
    'nota_mitjana', round(avg(i.nota), 2),
    'aprovats_pc', case when count(*) filter (where i.nota is not null) > 0
      then round(100.0 * count(*) filter (where i.nota >= 5) / count(*) filter (where i.nota is not null), 1)
      else null end,
    'desviacio_mitjana', round(avg(i.nota - i.prediccio) filter (where i.nota is not null and i.prediccio is not null), 2)
  ),
  jsonb_build_object(
    'A', coalesce(sum((i.errors_ae->>'A')::int), 0),
    'B', coalesce(sum((i.errors_ae->>'B')::int), 0),
    'C', coalesce(sum((i.errors_ae->>'C')::int), 0),
    'D', coalesce(sum((i.errors_ae->>'D')::int), 0),
    'E', coalesce(sum((i.errors_ae->>'E')::int), 0)
  )
  into v_kpis, v_ae
  from bn_priv.examens_intents i
  where i.ts >= v_des
    and (p_assig is null or p_assig = '' or i.assig = p_assig)
    and (v_k is null or i.k = v_k);

  select coalesce(jsonb_agg(jsonb_build_object(
    'assig', c.assig,
    'versio_a_oberta', c.versio_a_oberta,
    'versio_b_oberta', c.versio_b_oberta,
    'ia_activa', c.ia_activa,
    'estrelles_actives', c.estrelles_actives
  ) order by c.assig), '[]'::jsonb)
  into v_cfg
  from bn_priv.examens_config c;

  return jsonb_build_object('intents', v_intents, 'kpis', v_kpis, 'errors_ae', v_ae, 'config', v_cfg);
end $$;
grant execute on function public.bn_admin_examens(text, text, int, text, text) to anon, authenticated;

-- 8. RPC admin: entrada ràpida d'examen fet en paper A4
create or replace function public.bn_admin_examen_desa_paper(
  p_email text,
  p_pass text,
  p_payload jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_nom text;
  v_k text;
  v_assig text;
  v_ex_id text;
  v_ver text;
  v_pred numeric(4,2);
  v_nota numeric(4,2);
  v_max numeric(4,2);
  v_ae jsonb;
  v_det jsonb;
  v_id bigint;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  if jsonb_typeof(p_payload) is distinct from 'object' then raise exception 'payload no valid'; end if;
  v_nom := trim(coalesce(p_payload->>'nom', ''));
  if v_nom = '' then raise exception 'nom requerit'; end if;
  v_k := lower(v_nom);
  v_assig := coalesce(p_payload->>'assig', '');
  v_ex_id := coalesce(p_payload->>'examen_id', '');
  v_ver := upper(coalesce(p_payload->>'versio', 'A'));
  if v_assig !~ '^[a-z0-9_-]{1,40}$' then raise exception 'assig no valid'; end if;
  if v_ex_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'examen_id no valid'; end if;
  if v_ver not in ('A','B') then raise exception 'versio no valida'; end if;
  v_pred := case when p_payload ? 'prediccio' and p_payload->>'prediccio' is not null then (p_payload->>'prediccio')::numeric(4,2) else null end;
  v_nota := (p_payload->>'nota')::numeric(4,2);
  if v_nota is null or v_nota < 0 or v_nota > 10 then raise exception 'nota no valida'; end if;
  v_max := coalesce((p_payload->>'nota_max')::numeric(4,2), 10);
  v_ae := bn_priv.norm_errors_ae(p_payload->'errors_ae');
  v_det := case when jsonb_typeof(p_payload->'detall') = 'array' then p_payload->'detall' else '[]'::jsonb end;

  insert into bn_priv.examens_intents(k, nom, assig, examen_id, versio, mode, prediccio, nota, nota_max, durada_s, mode_correccio, checklist_ok, errors_ae, detall)
  values (v_k, v_nom, v_assig, v_ex_id, v_ver, 'paper', v_pred, v_nota, v_max, 0, 'pares', true, v_ae, v_det)
  returning id into v_id;

  return jsonb_build_object('ok', true, 'id', v_id);
end $$;
grant execute on function public.bn_admin_examen_desa_paper(text, text, jsonb) to anon, authenticated;

-- 9. RPC admin: corregir/editar nota i diagnòstic A-E o esborrar un intent de prova
create or replace function public.bn_admin_examen_edita(
  p_email text,
  p_pass text,
  p_id bigint,
  p_accio text,
  p_payload jsonb default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_nota numeric(4,2);
  v_ae jsonb;
  v_det jsonb;
  v_mode text;
  n int;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  if p_accio = 'esborra' then
    delete from bn_priv.examens_intents where id = p_id;
    get diagnostics n = row_count;
    return jsonb_build_object('ok', n > 0, 'esborrats', n);
  elsif p_accio = 'corregeix' then
    if jsonb_typeof(p_payload) is distinct from 'object' then raise exception 'payload no valid'; end if;
    v_nota := (p_payload->>'nota')::numeric(4,2);
    if v_nota is null or v_nota < 0 or v_nota > 10 then raise exception 'nota no valida'; end if;
    v_ae := bn_priv.norm_errors_ae(p_payload->'errors_ae');
    v_det := case when jsonb_typeof(p_payload->'detall') = 'array' then p_payload->'detall' else '[]'::jsonb end;
    v_mode := case when p_payload->>'mode_correccio' in ('pares','ia') then p_payload->>'mode_correccio' else 'pares' end;
    update bn_priv.examens_intents
       set nota = v_nota, errors_ae = v_ae, detall = v_det, mode_correccio = v_mode
     where id = p_id;
    get diagnostics n = row_count;
    return jsonb_build_object('ok', n > 0, 'id', p_id, 'nota', v_nota);
  else
    raise exception 'accio no valida';
  end if;
end $$;
grant execute on function public.bn_admin_examen_edita(text, text, bigint, text, jsonb) to anon, authenticated;

-- 10. RPC admin: configuració en calent per món (obrir/tancar versions A/B, IA, estrelles)
create or replace function public.bn_admin_examen_config(
  p_email text,
  p_pass text,
  p_assig text,
  p_patch jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  r bn_priv.examens_config;
  va boolean;
  vb boolean;
  ia boolean;
  st boolean;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  if p_assig is null or p_assig !~ '^[a-z0-9_-]{1,40}$' then raise exception 'assig no valid'; end if;
  if jsonb_typeof(p_patch) is distinct from 'object' then raise exception 'patch no valid'; end if;

  select * into r from bn_priv.examens_config c where c.assig = p_assig;
  va := case when p_patch ? 'versio_a_oberta' then (p_patch->>'versio_a_oberta')::boolean else coalesce(r.versio_a_oberta, true) end;
  vb := case when p_patch ? 'versio_b_oberta' then (p_patch->>'versio_b_oberta')::boolean else coalesce(r.versio_b_oberta, true) end;
  ia := case when p_patch ? 'ia_activa' then (p_patch->>'ia_activa')::boolean else coalesce(r.ia_activa, false) end;
  st := case when p_patch ? 'estrelles_actives' then (p_patch->>'estrelles_actives')::boolean else coalesce(r.estrelles_actives, true) end;

  insert into bn_priv.examens_config(assig, versio_a_oberta, versio_b_oberta, ia_activa, estrelles_actives, ts)
  values (p_assig, va, vb, ia, st, now())
  on conflict (assig) do update
    set versio_a_oberta = excluded.versio_a_oberta,
        versio_b_oberta = excluded.versio_b_oberta,
        ia_activa = excluded.ia_activa,
        estrelles_actives = excluded.estrelles_actives,
        ts = now()
  returning * into r;

  return jsonb_build_object(
    'assig', r.assig,
    'versio_a_oberta', r.versio_a_oberta,
    'versio_b_oberta', r.versio_b_oberta,
    'ia_activa', r.ia_activa,
    'estrelles_actives', r.estrelles_actives
  );
end $$;
grant execute on function public.bn_admin_examen_config(text, text, text, jsonb) to anon, authenticated;

-- 11. RPC admin (100% PRIVADA): gestió de solucionaris (llegeix / llista / desa / esborra)
create or replace function public.bn_admin_examen_solucionari(
  p_email text,
  p_pass text,
  p_accio text,
  p_examen_id text default null,
  p_assig text default null,
  p_versio text default null,
  p_solucionari jsonb default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  r bn_priv.examens_solucionaris;
  ll jsonb;
  n int;
begin
  perform bn_priv.admin_ok(p_email, p_pass);

  if p_accio = 'llista' then
    select coalesce(jsonb_agg(jsonb_build_object(
      'examen_id', s.examen_id, 'assig', s.assig, 'versio', s.versio, 'ts', s.ts
    ) order by s.assig, s.versio), '[]'::jsonb)
    into ll
    from bn_priv.examens_solucionaris s
    where p_assig is null or p_assig = '' or s.assig = p_assig;
    return jsonb_build_object('ok', true, 'solucionaris', ll);

  elsif p_accio = 'llegeix' then
    if p_examen_id is null or p_examen_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'examen_id no valid'; end if;
    select * into r from bn_priv.examens_solucionaris s where s.examen_id = p_examen_id;
    if not found then return jsonb_build_object('ok', false, 'codi', 'no_trobat'); end if;
    return jsonb_build_object('ok', true, 'examen_id', r.examen_id, 'assig', r.assig, 'versio', r.versio, 'solucionari', r.solucionari, 'ts', r.ts);

  elsif p_accio = 'desa' then
    if p_examen_id is null or p_examen_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'examen_id no valid'; end if;
    if p_assig is null or p_assig !~ '^[a-z0-9_-]{1,40}$' then raise exception 'assig no valid'; end if;
    if upper(coalesce(p_versio, '')) not in ('A','B') then raise exception 'versio no valida'; end if;
    if jsonb_typeof(p_solucionari) is distinct from 'object' then raise exception 'solucionari no valid'; end if;
    insert into bn_priv.examens_solucionaris(examen_id, assig, versio, solucionari, ts)
    values (p_examen_id, p_assig, upper(p_versio), p_solucionari, now())
    on conflict (examen_id) do update
      set assig = excluded.assig, versio = excluded.versio, solucionari = excluded.solucionari, ts = now();
    return jsonb_build_object('ok', true, 'examen_id', p_examen_id);

  elsif p_accio = 'esborra' then
    delete from bn_priv.examens_solucionaris where examen_id = p_examen_id;
    get diagnostics n = row_count;
    return jsonb_build_object('ok', n > 0, 'esborrats', n);

  else
    raise exception 'accio no valida';
  end if;
end $$;
grant execute on function public.bn_admin_examen_solucionari(text, text, text, text, text, text, jsonb) to anon, authenticated;
