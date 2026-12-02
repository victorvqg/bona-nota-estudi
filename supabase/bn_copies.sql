-- Bona Nota · CÒPIES DE SEGURETAT de les dades de Bona Nota, gestionables des de l'admin (n2429).
-- Executar UNA vegada al SQL Editor del projecte «bonanota» (es pot tornar a executar: tot és «if not exists» / «create or replace»).
--
-- Què guarda cada còpia: el registre d'activitat (bn_log), els perfils (nom + PIN xifrat), el progrés al núvol, els noms amagats,
-- la configuració i els reinicis. NO guarda els administradors (així restaurar una còpia mai no et deixa fora del panell).
--
-- Quan se'n fan:
--  · automàtica: cada nit a les 3:00 (hora d'aquí) amb pg_cron;
--  · abans d'esborrar o canviar: just abans que l'admin esborri un nen, li esborri el progrés, li tregui el PIN o li canviï el nom
--    (triggers de sentència a bn_log, perfils i progres; una sola còpia per operació);
--  · manual: amb el botó «Fes una còpia ara» de l'admin;
--  · abans de restaurar: restaurar una còpia sempre en fa una abans de l'estat actual (així es pot desfer).
-- Quant temps es guarden (configurable des de /admin/ → Configuració → Còpies, clau 'copies_retencio'):
--  · automàtiques: 7 dies diàries + 1 setmanal fins a 30 dies (GFS);
--  · puntuals (abans d'esborrar/canviar/restaurar): 14 dies (màx. 10);
--  · manuals: 30 dies (i opció «protegida» 📌, màx. 3);
--  · topall dur d'espai: 50 MB reals en disc (sempre conservant mínim 3 còpies recents).
--
-- Funcions per a l'admin (comproven correu + contrasenya com la resta: bn_priv.admin_ok):
--   bn_admin_copies(correu, contrasenya)                → llista (sense les dades)
--   bn_admin_copies_estat(correu, contrasenya)          → espai real a disc, JSON total, desglossament i política
--   bn_admin_copies_config_desa(correu, contrasenya, c) → desa la política de retenció a bn_priv.config
--   bn_admin_copia_protegeix(correu, contrasenya, id, p)→ marca/desmarca una còpia com a protegida (màx. 3)
--   bn_admin_copies_purga(correu, contrasenya, sim)     → simula (true) o executa (false) la purga de còpies antigues
--   bn_admin_copia_fes(correu, contrasenya)             → fa una còpia manual i en torna l'id
--   bn_admin_copia_baixa(correu, contrasenya, id)       → la còpia sencera (JSON) per descarregar-la
--   bn_admin_copia_restaura(correu, contrasenya, id)    → torna les dades a com eren en aquella còpia
--   bn_admin_copia_esborra(correu, contrasenya, id)     → esborra una còpia

create table if not exists bn_priv.copies(
  id bigint generated always as identity primary key,
  ts timestamptz not null default now(),
  motiu text not null,
  files jsonb not null,
  mida int not null,
  dades jsonb not null,
  protegida boolean not null default false
);
alter table bn_priv.copies add column if not exists protegida boolean not null default false;
alter table bn_priv.copies enable row level security;
create index if not exists copies_ts on bn_priv.copies (ts desc);

-- política de retenció vigent (llegida de bn_priv.config['copies_retencio'] amb valors per defecte i rangs segurs)
create or replace function bn_priv.copies_retencio()
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  raw jsonb := '{}'::jsonb;
  d_dia int; d_set int; d_pun int; m_pun int; d_man int; m_mb int;
begin
  select c.valor into raw from bn_priv.config c where c.clau = 'copies_retencio';
  raw := coalesce(raw, '{}'::jsonb);
  d_dia := greatest(3, least(30, coalesce(nullif(raw->>'dies_diaries', '')::int, 7)));
  d_set := greatest(greatest(d_dia, 14), least(90, coalesce(nullif(raw->>'dies_setmanals', '')::int, 30)));
  d_pun := greatest(7, least(90, coalesce(nullif(raw->>'dies_puntuals', '')::int, 14)));
  m_pun := greatest(3, least(50, coalesce(nullif(raw->>'max_puntuals', '')::int, 10)));
  d_man := greatest(7, least(180, coalesce(nullif(raw->>'dies_manuals', '')::int, 30)));
  m_mb  := greatest(15, least(200, coalesce(nullif(raw->>'max_disc_mb', '')::int, 50)));
  return jsonb_build_object(
    'dies_diaries', d_dia,
    'dies_setmanals', d_set,
    'dies_puntuals', d_pun,
    'max_puntuals', m_pun,
    'dies_manuals', d_man,
    'max_disc_mb', m_mb,
    'min_copies', 3
  );
end $$;
revoke all on function bn_priv.copies_retencio() from public, anon, authenticated;

-- purga intel·ligent GFS + dies + màx. puntuals + topall MB, protegint sempre les marcades i les 3 més recents
create or replace function bn_priv.purga_copies(p_simulacio boolean default false)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  cfg jsonb := bn_priv.copies_retencio();
  d_dia int := (cfg->>'dies_diaries')::int;
  d_set int := (cfg->>'dies_setmanals')::int;
  d_pun int := (cfg->>'dies_puntuals')::int;
  m_pun int := (cfg->>'max_puntuals')::int;
  d_man int := (cfg->>'dies_manuals')::int;
  m_mb  int := (cfg->>'max_disc_mb')::int;
  min_c int := greatest(3, (cfg->>'min_copies')::int);
  total_abans int := 0;
  total_json bigint := 0;
  disc_abans bigint := pg_total_relation_size('bn_priv.copies');
  limit_bytes bigint := m_mb::bigint * 1048576;
  ratio numeric := 0.35;
  del_ids bigint[] := '{}';
  bytes_del bigint := 0;
  disc_proj bigint := disc_abans;
  rec record;
begin
  select count(*)::int, coalesce(sum(mida::bigint), 0)
    into total_abans, total_json
    from bn_priv.copies;

  if total_abans <= min_c then
    return jsonb_build_object(
      'simulacio', p_simulacio, 'esborrades', 0, 'bytes_json', 0,
      'conservades', total_abans, 'disc_abans_bytes', disc_abans, 'ids', '[]'::jsonb
    );
  end if;

  if total_json > 0 then
    ratio := greatest(0.20, least(1.00, disc_abans::numeric / total_json::numeric));
  end if;

  with ranked as (
    select
      c.id, c.ts, c.motiu, c.mida, c.protegida,
      row_number() over (order by c.ts desc, c.id desc) as rn_global,
      row_number() over (
        partition by (c.motiu = 'automàtica'), to_char(c.ts at time zone 'Europe/Madrid', 'IYYY-IW')
        order by c.ts desc, c.id desc
      ) as rn_setmana_auto,
      row_number() over (
        partition by (c.motiu not in ('automàtica', 'manual'))
        order by c.ts desc, c.id desc
      ) as rn_puntual
    from bn_priv.copies c
  ),
  cand as (
    select r.id, r.mida
    from ranked r
    where not r.protegida
      and r.rn_global > min_c
      and (
        (r.motiu = 'automàtica' and (
          r.ts < now() - make_interval(days => d_set)
          or (r.ts < now() - make_interval(days => d_dia) and r.rn_setmana_auto > 1)
        ))
        or (r.motiu = 'manual' and r.ts < now() - make_interval(days => d_man))
        or (r.motiu not in ('automàtica', 'manual') and (
          r.ts < now() - make_interval(days => d_pun)
          or r.rn_puntual > m_pun
        ))
      )
  )
  select coalesce(array_agg(id order by id), '{}'), coalesce(sum(mida::bigint), 0)
    into del_ids, bytes_del
    from cand;

  disc_proj := greatest(0, disc_abans - round(bytes_del * ratio)::bigint);

  -- topall dur d'espai (safety cap): si encara supera max_disc_mb, afegeix les més antigues no protegides
  if disc_proj > limit_bytes then
    for rec in
      with top_keep as (
        select id from bn_priv.copies order by ts desc, id desc limit min_c
      )
      select c.id, c.mida
      from bn_priv.copies c
      where not c.protegida
        and c.id not in (select id from top_keep)
        and not (c.id = any(del_ids))
      order by c.ts asc, c.id asc
    loop
      exit when disc_proj <= limit_bytes;
      del_ids := array_append(del_ids, rec.id);
      bytes_del := bytes_del + rec.mida::bigint;
      disc_proj := greatest(0, disc_proj - round(rec.mida::numeric * ratio)::bigint);
    end loop;
  end if;

  if not p_simulacio and coalesce(array_length(del_ids, 1), 0) > 0 then
    delete from bn_priv.copies c where c.id = any(del_ids);
  end if;

  return jsonb_build_object(
    'simulacio', p_simulacio,
    'esborrades', coalesce(array_length(del_ids, 1), 0),
    'bytes_json', bytes_del,
    'conservades', total_abans - coalesce(array_length(del_ids, 1), 0),
    'disc_abans_bytes', disc_abans,
    'ids', coalesce(to_jsonb(del_ids), '[]'::jsonb)
  );
end $$;
revoke all on function bn_priv.purga_copies(boolean) from public, anon, authenticated;

-- fa una còpia de totes les dades de Bona Nota (menys els administradors) i aplica la retenció
create or replace function bn_priv.fes_copia(p_motiu text)
returns bigint
language plpgsql security definer set search_path = '' as $$
declare d jsonb; f jsonb; nid bigint;
begin
  d := jsonb_build_object(
    'versio', 2,
    'bn_log',   (select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]') from public.bn_log x),
    'perfils',  (select coalesce(jsonb_agg(to_jsonb(x) order by x.k), '[]') from bn_priv.perfils x),
    'progres',  (select coalesce(jsonb_agg(to_jsonb(x) order by x.k, x.assig), '[]') from bn_priv.progres x),
    'amagats',  (select coalesce(jsonb_agg(to_jsonb(x) order by x.k), '[]') from bn_priv.amagats x),
    'config',   (select coalesce(jsonb_agg(to_jsonb(x) order by x.clau), '[]') from bn_priv.config x),
    'reinicis', (select coalesce(jsonb_agg(to_jsonb(x) order by x.k, x.assig), '[]') from bn_priv.reinicis x));
  if to_regclass('bn_priv.xat_msg') is not null then
    d := d || jsonb_build_object(
      'xat_frases',  (select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]') from bn_priv.xat_frases x),
      'xat_peces',   (select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]') from bn_priv.xat_peces x),
      'xat_msg',     (select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]') from bn_priv.xat_msg x),
      'xat_vots',    (select coalesce(jsonb_agg(to_jsonb(x) order by x.msg, x.k), '[]') from bn_priv.xat_vots x),
      'xat_silenci', (select coalesce(jsonb_agg(to_jsonb(x) order by x.k), '[]') from bn_priv.xat_silenci x));
  end if;
  f := jsonb_build_object('bn_log', jsonb_array_length(d->'bn_log'), 'perfils', jsonb_array_length(d->'perfils'),
                          'progres', jsonb_array_length(d->'progres'), 'amagats', jsonb_array_length(d->'amagats'),
                          'config', jsonb_array_length(d->'config'), 'reinicis', jsonb_array_length(d->'reinicis'));
  if d ? 'xat_msg' then
    f := f || jsonb_build_object('xat_msg', jsonb_array_length(d->'xat_msg'), 'xat_vots', jsonb_array_length(d->'xat_vots'),
                                 'xat_silenci', jsonb_array_length(d->'xat_silenci'));
  end if;
  insert into bn_priv.copies(motiu, files, mida, dades)
  values (left(coalesce(p_motiu, 'manual'), 80), f, octet_length(d::text), d)
  returning id into nid;
  perform bn_priv.purga_copies(false);
  return nid;
end $$;
revoke all on function bn_priv.fes_copia(text) from public, anon, authenticated;

-- trigger: una còpia just abans que l'admin esborri o canviï dades (una sola per operació/transacció)
create or replace function bn_priv.copia_abans()
returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(current_setting('bn.copia_tx', true), '') = txid_current()::text then return null; end if;
  perform set_config('bn.copia_tx', txid_current()::text, true);
  perform bn_priv.fes_copia(case when tg_op = 'UPDATE' then 'abans de canviar' else 'abans d''esborrar' end);
  return null;
end $$;
revoke all on function bn_priv.copia_abans() from public, anon, authenticated;
drop trigger if exists bn_copia_abans on public.bn_log;
create trigger bn_copia_abans before delete or update on public.bn_log for each statement execute function bn_priv.copia_abans();
drop trigger if exists bn_copia_abans on bn_priv.perfils;
create trigger bn_copia_abans before delete on bn_priv.perfils for each statement execute function bn_priv.copia_abans();
drop trigger if exists bn_copia_abans on bn_priv.progres;
create trigger bn_copia_abans before delete on bn_priv.progres for each statement execute function bn_priv.copia_abans();

-- llista de còpies (sense les dades)
create or replace function public.bn_admin_copies(p_email text, p_pass text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  return (select coalesce(jsonb_agg(jsonb_build_object(
    'id', c.id, 'ts', c.ts, 'motiu', c.motiu, 'files', c.files, 'mida', c.mida, 'protegida', c.protegida
  ) order by c.ts desc), '[]')
          from bn_priv.copies c);
end $$;

-- estat d'espai real (disc Postgres + JSON) i política de retenció vigent
create or replace function public.bn_admin_copies_estat(p_email text, p_pass text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  n_tot int := 0;
  n_prot int := 0;
  json_b bigint := 0;
  disc_c bigint := pg_total_relation_size('bn_priv.copies');
  disc_bd bigint := pg_database_size(current_database());
  per_m jsonb := '[]'::jsonb;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  select count(*)::int, count(*) filter (where protegida)::int, coalesce(sum(mida::bigint), 0)
    into n_tot, n_prot, json_b
    from bn_priv.copies;
  select coalesce(jsonb_agg(jsonb_build_object('motiu', motiu, 'n', n, 'bytes_json', bytes_json) order by n desc, motiu), '[]'::jsonb)
    into per_m
    from (select motiu, count(*)::int as n, coalesce(sum(mida::bigint), 0) as bytes_json from bn_priv.copies group by motiu) s;
  return jsonb_build_object(
    'total_copies', n_tot,
    'protegides', n_prot,
    'mida_json_bytes', json_b,
    'disc_copies_bytes', disc_c,
    'disc_bd_bytes', disc_bd,
    'quota_mb', 500,
    'per_motiu', per_m,
    'retencio', bn_priv.copies_retencio()
  );
end $$;

-- desa la política de retenció a bn_priv.config['copies_retencio']
create or replace function public.bn_admin_copies_config_desa(p_email text, p_pass text, p_cfg jsonb)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  cur jsonb := bn_priv.copies_retencio();
  raw jsonb := coalesce(p_cfg, '{}'::jsonb);
  d_dia int; d_set int; d_pun int; m_pun int; d_man int; m_mb int;
  nou jsonb;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  d_dia := greatest(3, least(30, coalesce(nullif(raw->>'dies_diaries', '')::int, (cur->>'dies_diaries')::int)));
  d_set := greatest(greatest(d_dia, 14), least(90, coalesce(nullif(raw->>'dies_setmanals', '')::int, (cur->>'dies_setmanals')::int)));
  d_pun := greatest(7, least(90, coalesce(nullif(raw->>'dies_puntuals', '')::int, (cur->>'dies_puntuals')::int)));
  m_pun := greatest(3, least(50, coalesce(nullif(raw->>'max_puntuals', '')::int, (cur->>'max_puntuals')::int)));
  d_man := greatest(7, least(180, coalesce(nullif(raw->>'dies_manuals', '')::int, (cur->>'dies_manuals')::int)));
  m_mb  := greatest(15, least(200, coalesce(nullif(raw->>'max_disc_mb', '')::int, (cur->>'max_disc_mb')::int)));
  nou := jsonb_build_object(
    'dies_diaries', d_dia,
    'dies_setmanals', d_set,
    'dies_puntuals', d_pun,
    'max_puntuals', m_pun,
    'dies_manuals', d_man,
    'max_disc_mb', m_mb,
    'min_copies', 3
  );
  insert into bn_priv.config(clau, valor) values ('copies_retencio', nou)
  on conflict (clau) do update set valor = excluded.valor;
  return bn_priv.copies_retencio();
end $$;

-- marca o desmarca una còpia com a protegida (màx. 3 simultànies)
create or replace function public.bn_admin_copia_protegeix(p_email text, p_pass text, p_id bigint, p_protegida boolean)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare n_altres int; ok_id bigint;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  if coalesce(p_protegida, false) then
    select count(*)::int into n_altres from bn_priv.copies where protegida and id <> p_id;
    if n_altres >= 3 then
      raise exception 'Màxim 3 còpies protegides alhora' using errcode = 'P0001';
    end if;
  end if;
  update bn_priv.copies set protegida = coalesce(p_protegida, false) where id = p_id returning id into ok_id;
  if ok_id is null then raise exception 'no existeix' using errcode = 'P0002'; end if;
  return jsonb_build_object('id', ok_id, 'protegida', coalesce(p_protegida, false));
end $$;

-- simula (true) o executa (false) la purga de còpies antigues segons la política vigent
create or replace function public.bn_admin_copies_purga(p_email text, p_pass text, p_simulacio boolean default true)
returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  return bn_priv.purga_copies(coalesce(p_simulacio, true));
end $$;

create or replace function public.bn_admin_copia_fes(p_email text, p_pass text)
returns bigint
language plpgsql security definer set search_path = '' as $$
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  return bn_priv.fes_copia('manual');
end $$;

create or replace function public.bn_admin_copia_baixa(p_email text, p_pass text, p_id bigint)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r bn_priv.copies;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  select * into r from bn_priv.copies c where c.id = p_id;
  if not found then raise exception 'no existeix' using errcode = 'P0002'; end if;
  return jsonb_build_object('app', 'Bona Nota', 'copia', r.id, 'ts', r.ts, 'motiu', r.motiu, 'files', r.files, 'dades', r.dades);
end $$;

create or replace function public.bn_admin_copia_esborra(p_email text, p_pass text, p_id bigint)
returns int
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  delete from bn_priv.copies c where c.id = p_id;
  get diagnostics n = row_count;
  return n;
end $$;

-- restaurar: primer una còpia de l'estat actual («abans de restaurar»), després es buiden les taules i es tornen a omplir
-- amb la còpia. Els triggers del registre (bn_log_net, bn_log_reinici) no s'apliquen: les dades es tornen tal com eren.
create or replace function public.bn_admin_copia_restaura(p_email text, p_pass text, p_id bigint)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare d jsonb; abans bigint;
begin
  perform bn_priv.admin_ok(p_email, p_pass);
  select c.dades into d from bn_priv.copies c where c.id = p_id;
  if d is null then raise exception 'no existeix' using errcode = 'P0002'; end if;
  abans := bn_priv.fes_copia('abans de restaurar la #' || p_id);
  perform set_config('bn.copia_tx', txid_current()::text, true); -- que els triggers de còpia no en facin una altra
  alter table public.bn_log disable trigger user;
  delete from public.bn_log;
  insert into public.bn_log overriding system value select * from jsonb_populate_recordset(null::public.bn_log, d->'bn_log');
  alter table public.bn_log enable trigger user;
  delete from bn_priv.perfils;
  insert into bn_priv.perfils overriding system value select * from jsonb_populate_recordset(null::bn_priv.perfils, d->'perfils');
  delete from bn_priv.progres;
  insert into bn_priv.progres select * from jsonb_populate_recordset(null::bn_priv.progres, d->'progres');
  delete from bn_priv.amagats;
  insert into bn_priv.amagats select * from jsonb_populate_recordset(null::bn_priv.amagats, d->'amagats');
  delete from bn_priv.config;
  insert into bn_priv.config select * from jsonb_populate_recordset(null::bn_priv.config, d->'config');
  delete from bn_priv.reinicis;
  insert into bn_priv.reinicis select * from jsonb_populate_recordset(null::bn_priv.reinicis, d->'reinicis');
  if to_regclass('bn_priv.xat_msg') is not null and jsonb_typeof(d->'xat_msg') = 'array' then
    delete from bn_priv.xat_vots;
    delete from bn_priv.xat_msg;
    delete from bn_priv.xat_silenci;
    if jsonb_typeof(d->'xat_frases') = 'array' and jsonb_array_length(d->'xat_frases') > 0 then
      delete from bn_priv.xat_peces;
      delete from bn_priv.xat_frases;
      insert into bn_priv.xat_frases select * from jsonb_populate_recordset(null::bn_priv.xat_frases, d->'xat_frases');
      insert into bn_priv.xat_peces select * from jsonb_populate_recordset(null::bn_priv.xat_peces, d->'xat_peces');
    end if;
    insert into bn_priv.xat_msg overriding system value select * from jsonb_populate_recordset(null::bn_priv.xat_msg, d->'xat_msg');
    if jsonb_typeof(d->'xat_vots') = 'array' then
      insert into bn_priv.xat_vots select * from jsonb_populate_recordset(null::bn_priv.xat_vots, d->'xat_vots');
    end if;
    if jsonb_typeof(d->'xat_silenci') = 'array' then
      insert into bn_priv.xat_silenci select * from jsonb_populate_recordset(null::bn_priv.xat_silenci, d->'xat_silenci');
    end if;
    perform setval(pg_get_serial_sequence('bn_priv.xat_msg', 'id'), coalesce((select max(m.id) from bn_priv.xat_msg m), 0) + 1, false);
  end if;
  perform setval(pg_get_serial_sequence('public.bn_log', 'id'), greatest(coalesce((select max(l.id) from public.bn_log l), 0), (select last_value from public.bn_log_id_seq)) + 1, false);
  perform setval(pg_get_serial_sequence('bn_priv.perfils', 'id'), coalesce((select max(p.id) from bn_priv.perfils p), 0) + 1, false);
  return jsonb_build_object('restaurada', p_id, 'copia_abans', abans,
    'bn_log', jsonb_array_length(d->'bn_log'), 'perfils', jsonb_array_length(d->'perfils'), 'progres', jsonb_array_length(d->'progres'));
end $$;

revoke all on function public.bn_admin_copies(text, text) from public;
revoke all on function public.bn_admin_copies_estat(text, text) from public;
revoke all on function public.bn_admin_copies_config_desa(text, text, jsonb) from public;
revoke all on function public.bn_admin_copia_protegeix(text, text, bigint, boolean) from public;
revoke all on function public.bn_admin_copies_purga(text, text, boolean) from public;
revoke all on function public.bn_admin_copia_fes(text, text) from public;
revoke all on function public.bn_admin_copia_baixa(text, text, bigint) from public;
revoke all on function public.bn_admin_copia_esborra(text, text, bigint) from public;
revoke all on function public.bn_admin_copia_restaura(text, text, bigint) from public;
grant execute on function public.bn_admin_copies(text, text) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copies_estat(text, text) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copies_config_desa(text, text, jsonb) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copia_protegeix(text, text, bigint, boolean) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copies_purga(text, text, boolean) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copia_fes(text, text) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copia_baixa(text, text, bigint) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copia_esborra(text, text, bigint) to anon, authenticated, service_role;
grant execute on function public.bn_admin_copia_restaura(text, text, bigint) to anon, authenticated, service_role;

-- còpia automàtica cada nit: 2:00 UTC = 3:00 a l'hivern (4:00 a l'estiu)
create extension if not exists pg_cron with schema pg_catalog;
select cron.schedule('bn-copia-diaria', '0 2 * * *', $$select bn_priv.fes_copia('automàtica')$$);

-- la primera còpia només si la taula és buida (idempotent)
do $$ begin
  if not exists (select 1 from bn_priv.copies) then
    perform bn_priv.fes_copia('manual');
  end if;
end $$;
