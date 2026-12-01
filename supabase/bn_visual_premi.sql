-- Bona Nota · Premis únics dels Laboratoris Visuals (+10 ⭐ per laboratori i alumne)
-- Idempotent: es pot executar tantes vegades com calgui sense perdre dades.
-- Requereix bn_priv.pin_ok (supabase/bn_pin_nou.sql).

create schema if not exists bn_priv;

create table if not exists bn_priv.premis_visuals (
  k          text not null,
  reward_key text not null,
  assig      text not null default '',
  stars      integer not null,
  ts         timestamptz not null default now(),
  primary key (k, reward_key)
);

alter table bn_priv.premis_visuals enable row level security;
revoke all on table bn_priv.premis_visuals from public, anon, authenticated;

create or replace function public.bn_visual_premi(
  p_nom        text,
  p_pin        text,
  p_assig      text,
  p_reward_key text,
  p_stars      integer default 10
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_k     text := lower(trim(p_nom));
  v_stars constant int := 10;
  v_ins   int;
begin
  if not bn_priv.pin_ok(p_nom, p_pin) then
    return jsonb_build_object('ok', false, 'codi', 'pin');
  end if;

  if p_reward_key is null or p_reward_key !~ '^visual_[a-z0-9_-]{1,32}$' then
    return jsonb_build_object('ok', false, 'codi', 'clau');
  end if;

  insert into bn_priv.premis_visuals(k, reward_key, assig, stars)
  values (v_k, p_reward_key, coalesce(trim(p_assig), ''), v_stars)
  on conflict (k, reward_key) do nothing;

  get diagnostics v_ins = row_count;

  return jsonb_build_object(
    'ok', true,
    'awarded', (v_ins = 1),
    'already_claimed', (v_ins = 0),
    'stars', case when v_ins = 1 then v_stars else 0 end
  );
end $$;

revoke all on function public.bn_visual_premi(text, text, text, text, integer) from public;
grant execute on function public.bn_visual_premi(text, text, text, text, integer) to anon, authenticated;
