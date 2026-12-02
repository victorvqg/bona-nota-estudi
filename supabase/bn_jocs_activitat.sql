-- Bona Nota · Activitat i analítica dels mini-jocs arcade (/jocs/arkanoid/, etc.) per a /admin/
-- Idempotent: es pot executar tantes vegades com calgui sense perdre dades.
-- Completament separat de bn_log i de les estrelles d'estudi (docs/BON-US.md §6).
-- Depèn de: supabase/bn_jocs_ranking.sql i supabase/bn_admin_tauler.sql (bn_priv.admin_ok).

create schema if not exists bn_priv;

-- 1. Historial de partides (1 fila per partida acabada o sortida > 15 s)
create table if not exists bn_priv.jocs_partides (
  id              bigserial primary key,
  ts              timestamptz not null default now(),
  k               text not null,
  joc             text not null,
  punts           integer not null default 0,
  mon_max         smallint not null default 1,
  bosses          smallint not null default 0,
  estrelles       integer not null default 0,
  durada_s        integer not null default 0,
  bonus_estudiant boolean not null default false,
  origen          text not null default 'directe'
                  check (origen in ('invitacio', 'directe')),
  motiu_fi        text not null default 'vides'
                  check (motiu_fi in ('victoria', 'vides', 'sortida', 'paralitzat', 'temps'))
);

alter table bn_priv.jocs_partides drop constraint if exists jocs_partides_motiu_fi_check;
alter table bn_priv.jocs_partides add constraint jocs_partides_motiu_fi_check
  check (motiu_fi in ('victoria', 'vides', 'sortida', 'paralitzat', 'temps'));

create index if not exists jocs_partides_ts_idx     on bn_priv.jocs_partides (ts desc);
create index if not exists jocs_partides_joc_ts_idx on bn_priv.jocs_partides (joc, ts desc);
create index if not exists jocs_partides_k_ts_idx   on bn_priv.jocs_partides (k, joc, ts desc);

alter table bn_priv.jocs_partides enable row level security;
revoke all on table bn_priv.jocs_partides from public, anon, authenticated;

-- 2. RPC completa de registre de partida + rècord personal (sense DROP, retrocompatible amb bn_joc_desa)
create or replace function public.bn_joc_registra(
  p_nom             text,
  p_pin             text,
  p_joc             text,
  p_punts           integer,
  p_estrelles       integer default 0,
  p_bosses          integer default 0,
  p_durada_s        integer default 0,
  p_mon_max         integer default 1,
  p_bonus_estudiant boolean default false,
  p_origen          text default 'directe',
  p_motiu_fi        text default 'vides'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_k      text := lower(trim(coalesce(p_nom, '')));
  v_joc    text := lower(trim(coalesce(p_joc, '')));
  v_pts    int  := greatest(0, least(coalesce(p_punts, 0), 100000));
  v_est    int  := greatest(0, least(coalesce(p_estrelles, 0), 200));
  v_bos    int  := greatest(0, least(coalesce(p_bosses, 0), 5));
  v_dur    int  := greatest(0, least(coalesce(p_durada_s, 0), 3600));
  v_mon    int  := greatest(1, least(coalesce(p_mon_max, 1), 10));
  v_bon    boolean := coalesce(p_bonus_estudiant, false);
  v_orig   text := case when lower(trim(coalesce(p_origen, ''))) = 'invitacio' then 'invitacio' else 'directe' end;
  v_motiu  text := case
    when lower(trim(coalesce(p_motiu_fi, ''))) in ('victoria', 'vides', 'sortida', 'paralitzat', 'temps')
    then lower(trim(p_motiu_fi))
    else 'vides'
  end;
  v_dup    boolean := false;
  v_row    bn_priv.jocs_scores%rowtype;
begin
  if not bn_priv.pin_ok(p_nom, p_pin) then
    return jsonb_build_object('ok', false, 'codi', 'pin');
  end if;

  if v_joc !~ '^[a-z0-9_-]{1,32}$' then
    return jsonb_build_object('ok', false, 'codi', 'joc');
  end if;

  -- Rècord personal (mai baixa el millor rècord)
  insert into bn_priv.jocs_scores (k, joc, punts, estrelles, bosses, actualitzat)
  values (v_k, v_joc, v_pts, v_est, v_bos, now())
  on conflict (k, joc) do update set
    punts       = greatest(bn_priv.jocs_scores.punts, excluded.punts),
    estrelles   = greatest(bn_priv.jocs_scores.estrelles, excluded.estrelles),
    bosses      = greatest(bn_priv.jocs_scores.bosses, excluded.bosses),
    actualitzat = case
      when excluded.punts > bn_priv.jocs_scores.punts
        or excluded.estrelles > bn_priv.jocs_scores.estrelles
        or excluded.bosses > bn_priv.jocs_scores.bosses
      then now()
      else bn_priv.jocs_scores.actualitzat
    end
  returning * into v_row;

  -- Historial de partides (protecció anti-duplicats: màx. 1 registre cada 8 s per alumne i joc)
  select exists (
    select 1
    from bn_priv.jocs_partides jp
    where jp.k = v_k
      and jp.joc = v_joc
      and jp.ts > now() - interval '8 seconds'
  ) into v_dup;

  if not v_dup then
    insert into bn_priv.jocs_partides (
      k, joc, punts, mon_max, bosses, estrelles, durada_s, bonus_estudiant, origen, motiu_fi
    ) values (
      v_k, v_joc, v_pts, v_mon::smallint, v_bos::smallint, v_est, v_dur, v_bon, v_orig, v_motiu
    );
  end if;

  return jsonb_build_object(
    'ok', true,
    'punts', v_row.punts,
    'estrelles', v_row.estrelles,
    'bosses', v_row.bosses,
    'registrada', not v_dup
  );
end $$;

revoke all on function public.bn_joc_registra(text, text, text, integer, integer, integer, integer, integer, boolean, text, text) from public;
grant execute on function public.bn_joc_registra(text, text, text, integer, integer, integer, integer, integer, boolean, text, text) to anon, authenticated;

-- 3. RPC d'administrador: activitat agregada, evolució diària, per alumne, últimes partides i alertes BON-US
create or replace function public.bn_admin_jocs(
  p_email   text,
  p_pass    text,
  p_periode text default '7d',
  p_joc     text default null,
  p_nom     text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_per      text := lower(trim(coalesce(p_periode, '7d')));
  v_joc      text := nullif(lower(trim(coalesce(p_joc, ''))), '');
  v_k        text := nullif(lower(trim(coalesce(p_nom, ''))), '');
  v_ara      timestamptz := now();
  v_des      timestamptz;
  v_abans    timestamptz;
  v_te_log   boolean := (to_regclass('public.bn_log') is not null);
  v_jocs     jsonb;
  v_resum    jsonb;
  v_prev     jsonb;
  v_per_dia  jsonb;
  v_per_nen  jsonb;
  v_partides jsonb;
  v_alertes  jsonb;
begin
  perform bn_priv.admin_ok(p_email, p_pass);

  if v_joc is not null and v_joc !~ '^[a-z0-9_-]{1,32}$' then
    v_joc := null;
  end if;

  if v_per = 'avui' then
    v_des   := date_trunc('day', v_ara at time zone 'Europe/Madrid') at time zone 'Europe/Madrid';
    v_abans := v_des - interval '1 day';
  elsif v_per = '30d' then
    v_des   := v_ara - interval '30 days';
    v_abans := v_ara - interval '60 days';
  elsif v_per = 'curs' then
    v_des   := v_ara - interval '365 days';
    v_abans := v_ara - interval '730 days';
  else
    v_per   := '7d';
    v_des   := v_ara - interval '7 days';
    v_abans := v_ara - interval '14 days';
  end if;

  -- Llista de jocs amb activitat (sempre inclou 'arkanoid')
  select coalesce(jsonb_agg(j order by j), '["arkanoid"]'::jsonb)
  into v_jocs
  from (
    select 'arkanoid'::text as j
    union
    select distinct joc from bn_priv.jocs_partides
    union
    select distinct joc from bn_priv.jocs_scores
  ) s;

  -- Resum del període actual
  with f as (
    select jp.*, coalesce(p.nom, initcap(jp.k)) as nom
    from bn_priv.jocs_partides jp
    left join bn_priv.perfils p on p.k = jp.k
    where jp.ts >= v_des
      and (v_joc is null or jp.joc = v_joc)
      and (v_k is null or jp.k = v_k)
  ),
  top_r as (
    select nom, punts from f order by punts desc, ts asc limit 1
  )
  select jsonb_build_object(
    'partides',      count(*)::int,
    'nens',          count(distinct k)::int,
    'minuts',        coalesce(round(sum(durada_s)::numeric / 60.0, 1), 0),
    'durada_mitja_s',coalesce(round(avg(durada_s))::int, 0),
    'record_punts',  coalesce(max(punts), 0)::int,
    'record_nom',    (select nom from top_r),
    'bosses_totals', coalesce(sum(bosses), 0)::int,
    'victories',     count(*) filter (where motiu_fi = 'victoria')::int,
    'pct_invitacio', case when count(*) > 0 then round(count(*) filter (where origen = 'invitacio') * 100.0 / count(*))::int else 0 end,
    'pct_bonus',     case when count(*) > 0 then round(count(*) filter (where bonus_estudiant) * 100.0 / count(*))::int else 0 end
  )
  into v_resum
  from f;

  -- Resum del període anterior (per a deltaKpi)
  select jsonb_build_object(
    'partides', count(*)::int,
    'nens',     count(distinct k)::int,
    'minuts',   coalesce(round(sum(durada_s)::numeric / 60.0, 1), 0),
    'record_punts', coalesce(max(punts), 0)::int
  )
  into v_prev
  from bn_priv.jocs_partides jp
  where jp.ts >= v_abans
    and jp.ts < v_des
    and (v_joc is null or jp.joc = v_joc)
    and (v_k is null or jp.k = v_k);

  -- Evolució diària (hora Europe/Madrid)
  select coalesce(jsonb_agg(row_to_json(d) order by d.dia), '[]'::jsonb)
  into v_per_dia
  from (
    select
      to_char(jp.ts at time zone 'Europe/Madrid', 'YYYY-MM-DD') as dia,
      count(*)::int as partides,
      coalesce(round(sum(jp.durada_s)::numeric / 60.0, 1), 0) as minuts,
      count(distinct jp.k)::int as nens
    from bn_priv.jocs_partides jp
    where jp.ts >= v_des
      and (v_joc is null or jp.joc = v_joc)
      and (v_k is null or jp.k = v_k)
    group by 1
  ) d;

  -- Resum per alumne (amb creuament només lectura dels minuts d'estudi a public.bn_log)
  if v_te_log then
    execute $q$
      with j_nen as (
        select
          jp.k,
          coalesce(max(p.nom), initcap(jp.k)) as nom,
          count(*)::int as partides,
          coalesce(round(sum(jp.durada_s)::numeric / 60.0, 1), 0) as minuts,
          coalesce(max(jp.punts), 0)::int as record_punts,
          coalesce(max(jp.mon_max), 1)::int as max_mon,
          coalesce(max(jp.bosses), 0)::int as max_bosses,
          count(*) filter (where jp.origen = 'invitacio')::int as per_invitacio,
          max(jp.ts) as ultima_ts
        from bn_priv.jocs_partides jp
        left join bn_priv.perfils p on p.k = jp.k
        where jp.ts >= $1
          and ($2 is null or jp.joc = $2)
          and ($3 is null or jp.k = $3)
        group by jp.k
      ),
      est as (
        select
          lower(trim(l.nom)) as k,
          coalesce(round(sum(coalesce((l.detall->>'s')::numeric, 0)) / 60.0, 1), 0) as min_estudi
        from public.bn_log l
        where l.ts >= $1
          and l.event = 'temps'
          and ($3 is null or lower(trim(l.nom)) = $3)
        group by 1
      )
      select coalesce(jsonb_agg(row_to_json(t) order by t.minuts desc, t.partides desc, t.nom asc), '[]'::jsonb)
      from (
        select
          j.k,
          j.nom,
          j.partides,
          j.minuts,
          j.record_punts,
          j.max_mon,
          j.max_bosses,
          j.per_invitacio,
          j.ultima_ts,
          coalesce(e.min_estudi, 0) as min_estudi,
          case
            when (j.minuts + coalesce(e.min_estudi, 0)) > 0
            then round(j.minuts * 100.0 / (j.minuts + coalesce(e.min_estudi, 0)))::int
            else 100
          end as ratio_joc_pct
        from j_nen j
        left join est e on e.k = j.k
      ) t
    $q$ into v_per_nen using v_des, v_joc, v_k;
  else
    select coalesce(jsonb_agg(row_to_json(t) order by t.minuts desc, t.partides desc, t.nom asc), '[]'::jsonb)
    into v_per_nen
    from (
      select
        jp.k,
        coalesce(max(p.nom), initcap(jp.k)) as nom,
        count(*)::int as partides,
        coalesce(round(sum(jp.durada_s)::numeric / 60.0, 1), 0) as minuts,
        coalesce(max(jp.punts), 0)::int as record_punts,
        coalesce(max(jp.mon_max), 1)::int as max_mon,
        coalesce(max(jp.bosses), 0)::int as max_bosses,
        count(*) filter (where jp.origen = 'invitacio')::int as per_invitacio,
        max(jp.ts) as ultima_ts,
        0::numeric as min_estudi,
        100::int as ratio_joc_pct
      from bn_priv.jocs_partides jp
      left join bn_priv.perfils p on p.k = jp.k
      where jp.ts >= v_des
        and (v_joc is null or jp.joc = v_joc)
        and (v_k is null or jp.k = v_k)
      group by jp.k
    ) t;
  end if;

  -- Últimes 200 partides
  select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
  into v_partides
  from (
    select
      jp.id,
      jp.ts,
      jp.k,
      coalesce(p.nom, initcap(jp.k)) as nom,
      jp.joc,
      jp.punts,
      jp.mon_max,
      jp.bosses,
      jp.estrelles,
      jp.durada_s,
      jp.bonus_estudiant,
      jp.origen,
      jp.motiu_fi
    from bn_priv.jocs_partides jp
    left join bn_priv.perfils p on p.k = jp.k
    where jp.ts >= v_des
      and (v_joc is null or jp.joc = v_joc)
      and (v_k is null or jp.k = v_k)
    order by jp.ts desc, jp.id desc
    limit 200
  ) t;

  -- Alertes suaus de bon ús (excés > 30 min/dia, desequilibri joc > estudi amb ≥ 15 min, o joc nocturn 21:30-07:00)
  with dies_nen as (
    select
      jp.k,
      coalesce(max(p.nom), initcap(jp.k)) as nom,
      to_char(jp.ts at time zone 'Europe/Madrid', 'YYYY-MM-DD') as dia,
      round(sum(jp.durada_s)::numeric / 60.0, 1) as min_dia
    from bn_priv.jocs_partides jp
    left join bn_priv.perfils p on p.k = jp.k
    where jp.ts >= v_des
      and (v_joc is null or jp.joc = v_joc)
      and (v_k is null or jp.k = v_k)
    group by jp.k, 3
    having sum(jp.durada_s) >= 1800
  ),
  nit as (
    select
      jp.k,
      coalesce(max(p.nom), initcap(jp.k)) as nom,
      count(*)::int as n_nit
    from bn_priv.jocs_partides jp
    left join bn_priv.perfils p on p.k = jp.k
    where jp.ts >= v_des
      and (v_joc is null or jp.joc = v_joc)
      and (v_k is null or jp.k = v_k)
      and (
        to_char(jp.ts at time zone 'Europe/Madrid', 'HH24:MI') >= '21:30'
        or to_char(jp.ts at time zone 'Europe/Madrid', 'HH24:MI') < '07:00'
      )
    group by jp.k
  ),
  deseq as (
    select
      x->>'k' as k,
      x->>'nom' as nom,
      (x->>'minuts')::numeric as min_joc,
      (x->>'min_estudi')::numeric as min_est
    from jsonb_array_elements(v_per_nen) as x
    where (x->>'minuts')::numeric >= 15
      and (x->>'minuts')::numeric > (x->>'min_estudi')::numeric
  ),
  totes as (
    select 'exces_dia'::text as tipus, 'warn'::text as nivell, k, nom,
      format('%s ha jugat %s min el %s (> 30 min/dia)', nom, min_dia, dia) as text
    from dies_nen
    union all
    select 'desequilibri'::text, 'warn'::text, k, nom,
      format('%s dedica més temps a jugar (%s min) que a estudiar (%s min)', nom, min_joc, min_est)
    from deseq
    union all
    select 'nocturn'::text, 'warn'::text, k, nom,
      format('%s ha jugat %s %s en horari nocturn (21:30–07:00)', nom, n_nit, case when n_nit = 1 then 'vegada' else 'vegades' end)
    from nit
  )
  select coalesce(jsonb_agg(row_to_json(totes)), '[]'::jsonb)
  into v_alertes
  from totes;

  return jsonb_build_object(
    'periode', v_per,
    'joc', v_joc,
    'jocs', v_jocs,
    'resum', v_resum,
    'abans', v_prev,
    'per_dia', v_per_dia,
    'per_nen', v_per_nen,
    'partides', v_partides,
    'alertes', v_alertes
  );
end $$;

revoke all on function public.bn_admin_jocs(text, text, text, text, text) from public;
grant execute on function public.bn_admin_jocs(text, text, text, text, text) to anon, authenticated;

-- 4. RPC de saldo diari de joc (equilibri Estudi vs. Joc, docs/BON-US.md §6)
-- Creua el temps real d'estudi avui (public.bn_log) amb el temps jugat avui (bn_priv.jocs_partides)
-- i aplica la configuració de bn_priv.config ('arkanoid_inv'): ràtio, topall diari, vigília i horari nocturn.
create or replace function public.bn_joc_saldo(
  p_nom     text,
  p_pin     text,
  p_joc     text default 'arkanoid',
  p_vigilia boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_k          text := lower(trim(coalesce(p_nom, '')));
  v_joc        text := lower(trim(coalesce(p_joc, 'arkanoid')));
  v_inici_dia  timestamptz := date_trunc('day', now() at time zone 'Europe/Madrid') at time zone 'Europe/Madrid';
  v_cfg        jsonb := '{"obert":true,"min_min":10,"min_pts":25,"ratio_estudi_joc":2,"max_joc_min":15,"vigilia_mode":"meitat"}'::jsonb;
  v_obert      boolean := true;
  v_min_min    int := 10;
  v_ratio      int := 2;
  v_max_min    int := 15;
  v_vig_mode   text := 'meitat';
  v_nit        boolean := false;
  v_hor        jsonb;
  v_estudi_s   int := 0;
  v_jugat_s    int := 0;
  v_topall_s   int := 900;
  v_guanyat_s  int := 0;
  v_disp_s     int := 0;
  v_motiu      text := 'ok';
begin
  if not bn_priv.pin_ok(p_nom, p_pin) then
    return jsonb_build_object('ok', false, 'codi', 'pin');
  end if;

  if v_joc !~ '^[a-z0-9_-]{1,32}$' then
    return jsonb_build_object('ok', false, 'codi', 'joc');
  end if;

  -- Configuració des de bn_control.sql si hi és desplegat
  if to_regprocedure('bn_priv.arkanoid_inv_cfg()') is not null then
    execute 'select bn_priv.arkanoid_inv_cfg()' into v_cfg;
  end if;
  v_obert    := coalesce((v_cfg->>'obert')::boolean, true);
  v_min_min  := greatest(1, least(coalesce((v_cfg->>'min_min')::int, 10), 60));
  v_ratio    := greatest(1, least(coalesce((v_cfg->>'ratio_estudi_joc')::int, 2), 4));
  v_max_min  := greatest(5, least(coalesce((v_cfg->>'max_joc_min')::int, 15), 30));
  v_vig_mode := lower(trim(coalesce(v_cfg->>'vigilia_mode', 'meitat')));
  if v_vig_mode not in ('meitat', 'tancat', 'igual') then v_vig_mode := 'meitat'; end if;

  -- Horari nocturn dels mons si bn_control.sql hi és desplegat
  if to_regprocedure('bn_priv.xat_horari_cfg()') is not null
     and to_regprocedure('bn_priv.mons_en_horari_tancat(jsonb,timestamp with time zone)') is not null then
    execute 'select bn_priv.xat_horari_cfg()' into v_hor;
    execute 'select bn_priv.mons_en_horari_tancat($1, now())' into v_nit using v_hor;
  end if;

  -- Temps jugat avui al mini-joc
  select coalesce(sum(jp.durada_s), 0)::int
  into v_jugat_s
  from bn_priv.jocs_partides jp
  where jp.k = v_k
    and jp.joc = v_joc
    and jp.ts >= v_inici_dia;

  -- Temps real d'estudi avui a public.bn_log (només lectura)
  if to_regclass('public.bn_log') is not null then
    execute $q$
      select coalesce(sum(greatest(0, least(coalesce((l.detall->>'s')::int, 0), 7200))), 0)::int
      from public.bn_log l
      where lower(trim(l.nom)) = $1
        and l.event = 'temps'
        and l.ts >= $2
    $q$ into v_estudi_s using v_k, v_inici_dia;
  end if;

  -- Topall efectiu del dia (amb ajust de vigília d'examen)
  v_topall_s := v_max_min * 60;
  if coalesce(p_vigilia, false) then
    if v_vig_mode = 'tancat' then
      v_topall_s := 0;
    elsif v_vig_mode = 'meitat' then
      v_topall_s := greatest(60, (v_max_min * 60) / 2);
    end if;
  end if;

  -- Temps guanyat proporcionalment a l'estudi (només si s'ha arribat al mínim d'estudi)
  if v_estudi_s >= v_min_min * 60 and v_topall_s > 0 then
    v_guanyat_s := least(v_topall_s, floor(v_estudi_s::numeric / v_ratio)::int);
  else
    v_guanyat_s := 0;
  end if;

  v_disp_s := greatest(0, v_guanyat_s - v_jugat_s);

  if not v_obert then
    v_motiu := 'paralitzat';
    v_disp_s := 0;
  elsif coalesce(v_nit, false) then
    v_motiu := 'tancat_nit';
    v_disp_s := 0;
  elsif coalesce(p_vigilia, false) and v_vig_mode = 'tancat' then
    v_motiu := 'vigilia_tancat';
    v_disp_s := 0;
  elsif v_jugat_s >= v_topall_s then
    v_motiu := 'topall_dia';
    v_disp_s := 0;
  elsif v_estudi_s < v_min_min * 60 then
    v_motiu := 'falta_estudi';
    v_disp_s := 0;
  elsif v_disp_s <= 0 then
    v_motiu := 'saldo_esgotat';
    v_disp_s := 0;
  else
    v_motiu := 'ok';
  end if;

  return jsonb_build_object(
    'ok',           true,
    'permes',       (v_disp_s > 0),
    'motiu',        v_motiu,
    'estudi_s',     v_estudi_s,
    'jugat_s',      v_jugat_s,
    'guanyat_s',    v_guanyat_s,
    'topall_s',     v_topall_s,
    'disponible_s', v_disp_s,
    'ratio',        v_ratio,
    'min_min',      v_min_min,
    'max_joc_min',  v_max_min,
    'vigilia_mode', v_vig_mode
  );
end $$;

revoke all on function public.bn_joc_saldo(text, text, text, boolean) from public;
grant execute on function public.bn_joc_saldo(text, text, text, boolean) to anon, authenticated;
