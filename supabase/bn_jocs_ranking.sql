-- Bona Nota · Rànquing independent dels mini-jocs arcade (p. ex. /jocs/arkanoid/)
-- Idempotent: es pot executar tantes vegades com calgui sense perdre dades.
-- Completament separat de bn_log i de les estrelles d'estudi (docs/BON-US.md §6).
-- Requereix bn_priv.pin_ok i bn_priv.perfils (supabase/bn_pin_nou.sql).

create schema if not exists bn_priv;

create table if not exists bn_priv.jocs_scores (
  k           text not null,
  joc         text not null,
  punts       integer not null default 0,
  estrelles   integer not null default 0,
  bosses      integer not null default 0,
  actualitzat timestamptz not null default now(),
  primary key (k, joc)
);

create index if not exists jocs_scores_joc_punts_idx on bn_priv.jocs_scores (joc, punts desc);

alter table bn_priv.jocs_scores enable row level security;
revoke all on table bn_priv.jocs_scores from public, anon, authenticated;

-- Desa el millor rècord personal d'un alumne autenticat amb PIN (sense raise després de pin_ok)
create or replace function public.bn_joc_desa(
  p_nom       text,
  p_pin       text,
  p_joc       text,
  p_punts     integer,
  p_estrelles integer default 0,
  p_bosses    integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_k   text := lower(trim(coalesce(p_nom, '')));
  v_joc text := lower(trim(coalesce(p_joc, '')));
  v_pts int  := greatest(0, least(coalesce(p_punts, 0), 100000));
  v_est int  := greatest(0, least(coalesce(p_estrelles, 0), 200));
  v_bos int  := greatest(0, least(coalesce(p_bosses, 0), 5));
  v_row bn_priv.jocs_scores%rowtype;
begin
  if not bn_priv.pin_ok(p_nom, p_pin) then
    return jsonb_build_object('ok', false, 'codi', 'pin');
  end if;

  if v_joc !~ '^[a-z0-9_-]{1,32}$' then
    return jsonb_build_object('ok', false, 'codi', 'joc');
  end if;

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

  return jsonb_build_object(
    'ok', true,
    'punts', v_row.punts,
    'estrelles', v_row.estrelles,
    'bosses', v_row.bosses
  );
end $$;

-- Rànquing públic Top 25 d'un joc (exclou comptes amagats i retorna l'aspecte arcade)
create or replace function public.bn_joc_ranking(p_joc text default 'arkanoid')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_joc text := lower(trim(coalesce(p_joc, 'arkanoid')));
  v_te_amagats boolean := (to_regclass('bn_priv.amagats') is not null);
  v_res jsonb;
begin
  if v_joc !~ '^[a-z0-9_-]{1,32}$' then
    return '[]'::jsonb;
  end if;

  if v_te_amagats then
    execute $q$
      select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
      from (
        select
          coalesce(p.nom, initcap(s.k)) as nom,
          s.punts,
          s.estrelles,
          s.bosses,
          coalesce(p.aspecte, '{}'::jsonb) as aspecte
        from bn_priv.jocs_scores s
        left join bn_priv.perfils p on p.k = s.k
        where s.joc = $1
          and not exists (select 1 from bn_priv.amagats a where a.k = s.k)
        order by s.punts desc, s.bosses desc, s.actualitzat asc
        limit 25
      ) t
    $q$ into v_res using v_joc;
  else
    select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
    into v_res
    from (
      select
        coalesce(p.nom, initcap(s.k)) as nom,
        s.punts,
        s.estrelles,
        s.bosses,
        coalesce(p.aspecte, '{}'::jsonb) as aspecte
      from bn_priv.jocs_scores s
      left join bn_priv.perfils p on p.k = s.k
      where s.joc = v_joc
      order by s.punts desc, s.bosses desc, s.actualitzat asc
      limit 25
    ) t;
  end if;

  return coalesce(v_res, '[]'::jsonb);
end $$;

revoke all on function public.bn_joc_desa(text, text, text, integer, integer, integer) from public;
grant execute on function public.bn_joc_desa(text, text, text, integer, integer, integer) to anon, authenticated;

revoke all on function public.bn_joc_ranking(text) from public;
grant execute on function public.bn_joc_ranking(text) to anon, authenticated;
