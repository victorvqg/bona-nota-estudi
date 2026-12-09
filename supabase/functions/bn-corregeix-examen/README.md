# 🤖 bn-corregeix-examen · Correcció Automàtica d'Exàmens Reals

Edge Function de Supabase que corregeix automàticament un examen real entregat (`bn_priv.examens_intents`) comparant-lo **100% al servidor** amb el seu solucionari privat (`bn_priv.examens_solucionaris`).

- **Seguretat:** el solucionari **no surt mai del servidor** ni s'envia al navegador de l'alumne.
- **Límits:** per defecte `4` correccions automàtiques per alumne i dia (`BN_EX_DIA`) i `60` totals al dia (`BN_EX_TOTAL`). Si Claude falla, el comptador es retorna automàticament.
- **Reutilitza el secret `ANTHROPIC_API_KEY`** que ja tens configurat per a `bn-corregeix`.

## Activació (una sola vegada)

1. **SQL Editor de Supabase:** enganxa i executa `supabase/bn_examens_ia.sql` (idempotent).
2. **Desplegament (SENSE verificació de JWT, igual que `bn-corregeix`):**
   ```bash
   supabase functions deploy bn-corregeix-examen --no-verify-jwt --project-ref agippwtqvhpxdockuigl
   ```
3. **Activar al món:** entra a `/admin/?v=examens&tab=control`, puja el solucionari privat `.json` i encén l'interruptor **IA** del món.
