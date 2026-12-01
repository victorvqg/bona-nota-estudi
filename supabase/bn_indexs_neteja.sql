-- Bona Nota · Neteja i optimització d'índexs (Linter de rendiment Supabase)
-- Idempotent: elimina l'índex duplicat de public.bn_log i afegeix índexs per a les claus foranes de bn_priv.xat_msg.

drop index if exists public.bn_log_event_ts_idx;

create index if not exists xat_msg_frase_idx on bn_priv.xat_msg (frase);
create index if not exists xat_msg_peca_idx on bn_priv.xat_msg (peca);
create index if not exists xat_msg_reply_to_idx on bn_priv.xat_msg (reply_to);
