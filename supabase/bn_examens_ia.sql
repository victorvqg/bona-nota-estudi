-- ============================================================
-- BONA NOTA · Correcció Automàtica d'Exàmens (Edge Function bn-corregeix-examen)
-- Idempotent i 100% additiu. Només cridable per service_role.
-- Depèn de: bn_examens_v2.sql, bn_pin_nou.sql i bn_admin_tauler.sql
-- ============================================================

create table if not exists bn_priv.examens_ia_us (
  nom text not null check (char_length(nom) between 1 and 40),
  dia date not null,
  n   int not null default 0 check (n >= 0),
  primary key (nom, dia)
);
revoke all on bn_priv.examens_ia_us from public, anon, authenticated;

-- 1. Carrega intent + solucionari privat (100% server-side) i aplica autenticació + límit diari
create or replace function public.bn_examen_ia_carrega(
  p_intent_id bigint,
  p_mode text default 'alumne',
  p_nom text default null,
  p_pin text default null,
  p_email text default null,
  p_pass text default null,
  p_max_nom int default 4,
  p_max_total int default 60
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  kk    text := lower(trim(coalesce(p_nom, '')));
  avui  date := (now() at time zone 'Europe/Madrid')::date;
  mx    int  := greatest(coalesce(p_max_nom, 4), 1);
  mt    int  := greatest(coalesce(p_max_total, 60), 1);
  meu   int;
  tot   int;
  v_int bn_priv.examens_intents;
  v_sol bn_priv.examens_solucionaris;
  v_cfg bn_priv.examens_config;
begin
  select * into v_int from bn_priv.examens_intents i where i.id = p_intent_id;
  if not found then
    return jsonb_build_object('ok', false, 'codi', 'no_trobat');
  end if;

  if p_mode = 'admin' then
    begin
      perform bn_priv.admin_ok(p_email, p_pass);
    exception when others then
      return jsonb_build_object('ok', false, 'codi', 'admin');
    end;
  else
    if kk = '' or kk <> v_int.k then
      return jsonb_build_object('ok', false, 'codi', 'pin');
    end if;
    begin
      if not coalesce(bn_priv.pin_ok(p_nom, p_pin), false) then
        return jsonb_build_object('ok', false, 'codi', 'pin');
      end if;
    exception when sqlstate '28000' then
      return jsonb_build_object('ok', false, 'codi', 'bloquejat');
    end;
    select * into v_cfg from bn_priv.examens_config c where c.assig = v_int.assig;
    if not found or not coalesce(v_cfg.ia_activa, false) then
      return jsonb_build_object('ok', false, 'codi', 'desactivat');
    end if;
  end if;

  select * into v_sol from bn_priv.examens_solucionaris s where s.examen_id = v_int.examen_id;
  if not found then
    return jsonb_build_object('ok', false, 'codi', 'sense_solucionari');
  end if;

  -- Comptador diari (només s'aplica a alumnes; l'admin no gasta quota d'alumne)
  if p_mode <> 'admin' then
    perform pg_advisory_xact_lock(hashtext('bn_examens_ia'));
    delete from bn_priv.examens_ia_us u where u.dia < avui - 120;
    select coalesce(sum(u.n), 0) into tot from bn_priv.examens_ia_us u where u.dia = avui;
    select u.n into meu from bn_priv.examens_ia_us u where u.nom = kk and u.dia = avui;
    if coalesce(meu, 0) >= mx then
      return jsonb_build_object('ok', false, 'codi', 'limit', 'max', mx);
    end if;
    if tot >= mt then
      return jsonb_build_object('ok', false, 'codi', 'limit_total', 'max', mt);
    end if;
    insert into bn_priv.examens_ia_us as u (nom, dia, n) values (kk, avui, 1)
      on conflict (nom, dia) do update set n = u.n + 1
      returning u.n into meu;
  else
    meu := 0;
  end if;

  return jsonb_build_object(
    'ok', true,
    'queden', case when p_mode = 'admin' then mx else greatest(mx - meu, 0) end,
    'intent', jsonb_build_object(
      'id', v_int.id,
      'k', v_int.k,
      'nom', v_int.nom,
      'assig', v_int.assig,
      'examen_id', v_int.examen_id,
      'versio', v_int.versio,
      'prediccio', v_int.prediccio,
      'nota_max', v_int.nota_max,
      'respostes', v_int.respostes
    ),
    'solucionari', v_sol.solucionari
  );
end $$;

-- 2. Desa la correcció automàtica a bn_priv.examens_intents
create or replace function public.bn_examen_ia_desa(
  p_intent_id bigint,
  p_nota numeric,
  p_errors_ae jsonb,
  p_detall jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_nota numeric(4,2) := greatest(0, least(10, round(coalesce(p_nota, 0)::numeric, 2)));
  v_ae   jsonb := bn_priv.norm_errors_ae(p_errors_ae);
  v_det  jsonb := case when jsonb_typeof(p_detall) = 'array' then p_detall else '[]'::jsonb end;
  n      int;
begin
  update bn_priv.examens_intents
     set nota = v_nota,
         errors_ae = v_ae,
         detall = v_det,
         mode_correccio = 'ia'
   where id = p_intent_id;
  get diagnostics n = row_count;
  return jsonb_build_object('ok', n > 0, 'id', p_intent_id, 'nota', v_nota, 'errors_ae', v_ae);
end $$;

-- 3. Torna enrere el comptador si Claude falla
create or replace function public.bn_examen_ia_torna(p_nom text)
returns void language sql security definer set search_path = '' as $$
  update bn_priv.examens_ia_us u set n = u.n - 1
   where u.nom = lower(trim(coalesce(p_nom, '')))
     and u.dia = (now() at time zone 'Europe/Madrid')::date
     and u.n > 0;
$$;

-- Permisos: EXCLUSIVAMENT service_role (Edge Function), MAI anon ni authenticated
revoke all on function public.bn_examen_ia_carrega(bigint, text, text, text, text, text, int, int) from public, anon, authenticated;
grant execute on function public.bn_examen_ia_carrega(bigint, text, text, text, text, text, int, int) to service_role;

revoke all on function public.bn_examen_ia_desa(bigint, numeric, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.bn_examen_ia_desa(bigint, numeric, jsonb, jsonb) to service_role;

revoke all on function public.bn_examen_ia_torna(text) from public, anon, authenticated;
grant execute on function public.bn_examen_ia_torna(text) to service_role;
