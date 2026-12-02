# Pla Mestre Spec (SDD) · Visibilitat d'espai i Retenció Intel·ligent de Còpies de Seguretat

**Estat:** Aprovat i implementat (`g48`, `v2.89.0`)  
**Data:** 2026-12-02  
**Àmbit:** `supabase/bn_copies.sql`, `admin/index.html`, `motor/prova-copies-retencio-sql.js`, documentació

---

## 1. Diagnosi real (`02/12/2026`)

- **Ubicació:** taula privada `bn_priv.copies` dins la base de dades PostgreSQL de Supabase (`agippwtqvhpxdockuigl`, Frankfurt), columna `dades jsonb` comprimida via TOAST.
- **Estat abans del canvi:** `42` còpies (`05/11/2026` → `02/12/2026`), `55,03 MB` JSON sense comprimir (`3,02 MB` la més recent), **`16,23 MB` reals a disc** (`46,9 %` dels `34,60 MB` totals de la BD).
- **Retenció anterior:** fixa (30 dies automàtiques, 90 dies la resta), sense topall de quantitat ni d'espai, sense visibilitat d'espai total a `/admin/` ni purga en 1 clic.

## 2. Política de retenció i requisits funcionals

Configuració desada a `bn_priv.config` (clau `'copies_retencio'`):

| Paràmetre | Defecte | Rang permès | Comportament |
|---|---|---|---|
| `dies_diaries` | `7` | `3..30` | Còpies `automàtica` conservades cada dia |
| `dies_setmanals` | `30` | `14..90` | Entre `dies_diaries` i `dies_setmanals`, es conserva 1 `automàtica` per setmana ISO (la més recent de cada setmana) |
| `dies_puntuals` | `14` | `7..90` | Còpies de trigger (`abans d'esborrar`, `abans de canviar`, `abans de restaurar…`) |
| `max_puntuals` | `10` | `3..50` | Màxim de còpies puntuals conservades |
| `dies_manuals` | `30` | `7..180` | Còpies `manual` |
| `max_disc_mb` | `50` | `15..200` | Topall dur d'espai real en disc de `bn_priv.copies` (purga les més antigues no protegides fins baixar del llindar) |
| `min_copies` | `3` | fix (`3`) | Xarxa de seguretat inviolable: sempre conserva com a mínim les 3 còpies més recents |

- **Protecció `📌` (`bn_priv.copies.protegida`):** màxim `3` còpies protegides simultànies; mai s'esborren automàticament.
- **Purga segura (*dry-run*):** `bn_priv.purga_copies(p_simulacio)` i `public.bn_admin_copies_purga(p_email, p_pass, p_simulacio)` retornen quantes còpies i quants bytes s'alliberarien abans d'esborrar res.
- **Visibilitat d'espai (`/admin/ → Configuració → Còpies`):** 4 KPIs (`Espai real a disc`, `Mida JSON total`, `Total còpies`, `Ús de la BD / 500 MB` amb barra semàfor), formulari plegable de política de retenció, botó `🧹 Neteja còpies antigues ara` amb confirmació de simulació i botó `📌 Protegeix / Treu protecció` al panell lateral.

## 3. Fases d'implementació

1. **Fase 1 · SQL idempotent (`supabase/bn_copies.sql`):** columna `protegida`, `bn_priv.copies_retencio()`, `bn_priv.purga_copies(p_simulacio)`, integració dins `bn_priv.fes_copia()`, i RPCs `bn_admin_copies_estat`, `bn_admin_copies_config_desa`, `bn_admin_copia_protegeix` i `bn_admin_copies_purga`.
2. **Fase 2 · Interfície `/admin/` (`admin/index.html`):** KPIs d'espai, barra de quota BD, targeta plegable de política de retenció, purga amb vista prèvia, protecció `📌` i suport complet en `?demo=1`.
3. **Fase 3 · Verificació i publicació:** prova PGlite `motor/prova-copies-retencio-sql.js` integrada a `prova-tot.js` i CI, prova Playwright de `/admin/?demo=1&v=config&tab=copies`, aplicació del SQL a Supabase (`agippwtqvhpxdockuigl`), `python3 motor/tot.py`, `CHANGELOG.md` (`v2.89.0`), `README.md`, `docs/ESTAT.md` i PR amb auto-merge.
