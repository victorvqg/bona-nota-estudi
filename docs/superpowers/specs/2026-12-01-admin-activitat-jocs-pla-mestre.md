# Pla Mestre SDD · Activitat de Jocs i Arkanoid a `/admin/`

> **Estat:** Proposta llesta per aprovar · **Àmbit:** `supabase/bn_jocs_activitat.sql`, `jocs/arkanoid/index.html`, `admin/index.html`, `motor/prova-jocs-activitat-sql.js`, `motor/prova-admin-jocs.js`
> **Principi rector (`docs/BON-US.md §6`):** L'activitat dels mini-jocs arcade es mesura en taules pròpies i **no toca mai** `bn_log`, ni les estrelles d'estudi, ni la nota mitjana ni els KPIs acadèmics.

---

## 1. Objectiu i valor per a l'administrador

Ara mateix `/admin/` permet obrir/paralitzar Arkanoid i configurar el popup d'invitació, però no mostra **qui hi juga, quant temps hi dedica, si hi arriba per la invitació d'estudi o directament, ni si l'equilibri entre estudi i joc és saludable**.

Aquest pla afegeix un mòdul d'**Activitat de Jocs** preparat per a **Arkanoid** i extensible a qualsevol futur mini-joc sota `/jocs/<id>/`, integrat dins l'arquitectura existent de `/admin/` sense recarregar el menú principal.

---

## 2. Arquitectura i flux de dades

```mermaid
flowchart LR
    A["/jocs/arkanoid/index.html\n(partida acabada o sortida >15s)"] -->|"RPC bn_joc_desa\n(PIN verificat)"| B["Supabase\nbn_priv.jocs_scores (rècord)\nbn_priv.jocs_partides (historial)"]
    B -->|"RPC bn_admin_jocs\n(admin_ok)"| C["/admin/ → Activitat → 🎮 Jocs\nKPIs · Gràfic · Equilibri · Taules"]
    D["bn_log (només lectura)"] -.->|"Creuament de minuts\nd'estudi del període"| C
    E["Control ràpid\n(Targeta Arkanoid)"] -->|"Enllaç directe\n?v=sessions&tab=jocs"| C
```

---

## 3. Disseny de Base de Dades (`supabase/bn_jocs_activitat.sql`)

DDL **100 % idempotent**, amb `RLS` activat i `revoke all` a `public, anon, authenticated`.

### 3.1 Nova taula `bn_priv.jocs_partides`
| Columna | Tipus | Descripció |
|---|---|---|
| `id` | `bigserial primary key` | Identificador seqüencial de la partida |
| `ts` | `timestamptz not null default now()` | Data i hora exacta de finalització |
| `k` | `text not null` | Clau normalitzada de l'alumne (`lower(trim(nom))`) |
| `joc` | `text not null` | Identificador del mini-joc (p. ex. `'arkanoid'`) |
| `punts` | `integer not null default 0` | Puntuació obtinguda (`0..100000`) |
| `mon_max` | `smallint not null default 1` | Món màxim assolit (`1..5`) |
| `bosses` | `smallint not null default 0` | Rivals/bosses derrotats (`0..5`) |
| `estrelles` | `integer not null default 0` | Estrelles arcade de la partida (`0..200`) |
| `durada_s` | `integer not null default 0` | Temps real jugat en segons (`0..3600`, sense comptar pauses) |
| `bonus_estudiant` | `boolean not null default false` | Si tenia el 🎓 Bonus d'Estudiant actiu |
| `origen` | `text not null default 'directe'` | `'invitacio'` (des d'un món) o `'directe'` (URL / accés directe) |
| `motiu_fi` | `text not null default 'vides'` | `'victoria'`, `'vides'`, `'sortida'` o `'paralitzat'` |

**Índexs:**
- `jocs_partides_joc_ts_idx` sobre `(joc, ts desc)`
- `jocs_partides_k_ts_idx` sobre `(k, joc, ts desc)`

### 3.2 Ampliació retrocompatible de `public.bn_joc_desa(...)`
S'afegeixen 5 paràmetres opcionals amb valor per defecte perquè qualsevol client antic continuï funcionant:
- `p_durada_s integer default 0`
- `p_mon_max integer default 1`
- `p_bonus_estudiant boolean default false`
- `p_origen text default 'directe'`
- `p_motiu_fi text default 'vides'`

Comportament:
1. Valida `bn_priv.pin_ok(p_nom, p_pin)` (sense `raise`, mateixa regla de seguretat).
2. Manté l'`upsert` de rècord personal a `bn_priv.jocs_scores`.
3. Insereix 1 registre a `bn_priv.jocs_partides` amb protecció anti-duplicats (ignora insercions repetides del mateix `(k, joc)` amb menys de 8 segons de diferència).

### 3.3 Nova RPC d'admin `public.bn_admin_jocs`
```sql
public.bn_admin_jocs(
  p_email   text,
  p_pass    text,
  p_periode text default '7d', -- 'avui' | '7d' | '30d' | 'curs'
  p_joc     text default null, -- null = tots, o 'arkanoid'
  p_nom     text default null  -- filtre opcional per alumne
) returns jsonb
```
Retorna un únic JSONB amb 5 blocs:
1. **`resum` i `abans`** (per a `deltaKpi`): `partides`, `nens`, `minuts`, `durada_mitja_s`, `record_punts`, `bosses_totals`, `pct_invitacio`, `pct_bonus`.
2. **`per_dia`**: `[ { dia, partides, minuts, nens } ]` (hora `Europe/Madrid`).
3. **`per_nen`**: `[ { k, nom, partides, minuts, record_punts, max_mon, max_bosses, ultima_ts, min_estudi, ratio_joc_pct } ]` (creuant els minuts d'estudi de `bn_log` del mateix període en mode només lectura).
4. **`partides`**: últimes 200 partides detallades ordenades per `ts desc`.
5. **`alertes`**: senyals suaus de `docs/BON-US.md`:
   - `exces_dia`: > 30 min jugats en un sol dia.
   - `desequilibri`: temps de joc > temps d'estudi del període (amb mínim ≥ 15 min de joc).
   - `nocturn`: partida registrada dins la franja nocturna configurada.

### 3.4 RPC de neteja `public.bn_admin_joc_neteja` (opcional, Fase 2)
Permet esborrar el rècord o les partides de prova d'un alumne concret des de la seva fitxa o des de la vista de jocs (amb diàleg de confirmació doble).

---

## 4. Telemetria a `/jocs/arkanoid/index.html`

- **Cronòmetre net:** compta només els segons mentre l'estat és `playing` i la pestanya és visible (`document.visibilityState === 'visible'`).
- **Origen automàtic:** si l'URL té `?retorn=…`, envia `origen = 'invitacio'`; si no, `origen = 'directe'`.
- **Enviament:**
  - En acabar partida (`victory` → `motiu_fi = 'victoria'`, `gameOver` → `motiu_fi = 'vides'`).
  - Si l'admin paralitza el joc a mitja partida (`motiu_fi = 'paralitzat'`, si `durada_s >= 15`).
  - Si l'usuari clica «Torna al món» o «Inici» en plena partida (`motiu_fi = 'sortida'`, si `durada_s >= 15`).
- **Zero fricció:** crida `fetch` asíncrona silenciosa; si no hi ha PIN (mode convidat) no envia res.

---

## 5. Disseny UI dins `/admin/` (`admin/index.html`)

### 5.1 Ubicació a la navegació
- **Pestanya nova dins d'`Activitat`:** `?v=sessions&tab=jocs` (al costat de les pestanyes existents de `Sessions / Activitat`, mantenint intactes els 5 eixos del menú lateral).
- **Drecera des de `Control ràpid`:** botó **`Veure activitat →`** a la targeta **🎮 Arkanoid Bona Nota**.
- **Resum a la Fitxa del nen (`?v=nens&id=<nen>&tab=ses`):** 1 línia compacta si l'alumne ha jugat al període (`🎮 Arkanoid: X partides · Y min · rècord Z pts`).

### 5.2 Estructura de la vista `Activitat → 🎮 Jocs`
1. **Capçalera i filtres locals:**
   - Selector de joc (`Arkanoid` / `Tots els jocs`).
   - Estat en viu del joc (`Joc obert` / `🔒 Paralitzat`) amb botó directe per anar a `Control ràpid`.
   - Respecta el selector global de període (`Avui` / `7 dies` / `30 dies` / `Curs`).
2. **Fila de 4 KPIs (`filaKpis`, sense subtítols):**
   - **Partides** (amb `deltaKpi`)
   - **Alumnes jugadors** (amb `deltaKpi`)
   - **Temps jugat** (`min`, amb `deltaKpi`)
   - **Rècord del període** (punts + nom del líder)
3. **Targeta doble (escriptori `c-7` + `c-5`, mòbil apilat):**
   - **Evolució diària (`Chart.js`):** barres de partides + línia de minuts jugats per dia.
   - **Equilibri Estudi vs. Joc (`BON-US.md`):** percentatge de partides arribades per **Invitació** vs **Directe**, % amb **🎓 Bonus d'Estudiant**, i semàfor d'avisos suaus (excés diari, desequilibri joc/estudi o joc nocturn).
4. **Taula «Activitat per alumne» (`taula()`, 6 columnes, exportable a CSV):**
   - `Alumne` (avatar + clic obre Fitxa del nen) · `Partides` · `Temps joc` · `Estudi vs. Joc` (barra comparativa) · `Rècord` · `Última partida`.
5. **Taula «Últimes partides» (`taula()`, 6 columnes, paginada 25/50/100, exportable a CSV):**
   - `Quan` · `Alumne` · `Punts` · `Durada` · `Origen` (`🎁 Invitació` / `🎮 Directe`) · `Final` (`🏆 Victòria` / `💀 Vides` / `🚪 Sortida` / `🔒 Paralitzat`).
6. **Mode Demo (`/admin/?demo`):** generador determinista a `demoRpc` amb partides de mostra per poder provar i revisar la UI sense tocar Supabase.

---

## 6. Pla d'execució per fases i verificació

| Fase | Entregable | Verificació obligatòria |
|---|---|---|
| **Fase 1 · SQL** | `supabase/bn_jocs_activitat.sql` + aplicació a Supabase `bonanota` | Nova prova PGlite `motor/prova-jocs-activitat-sql.js` (inserció, anti-duplicats, `bn_admin_jocs` amb `avui`/`7d`/`30d`/`curs`, creuament `bn_log`, seguretat `admin_ok`) afegida a `motor/prova-tot.js` i CI |
| **Fase 2 · Telemetria** | Actualització de `jocs/arkanoid/index.html` (`durada_s`, `mon_max`, `bonus_estudiant`, `origen`, `motiu_fi`) | Prova Playwright simulant partida + verificació de payload `bn_joc_desa` |
| **Fase 3 · UI Admin** | Pestanya `Activitat → 🎮 Jocs` + drecera a `Control ràpid` + línia a Fitxa del nen + mode demo | Prova Playwright `motor/prova-admin-jocs.js` (desktop + mòbil 390 px, tema clar i fosc, 0 errors consola, exportació CSV) |
| **Fase 4 · Docs i Release** | Actualització de `CHANGELOG.md`, `docs/ESTAT.md`, `docs/ARQUITECTURA.md` i còpia del pla a `docs/superpowers/specs/` | `python3 motor/tot.py`, `node motor/prova-tot.js base`, `nucli ship seal` i PR amb auto-merge |

> [!TIP]
> Si aproves aquest pla, podem començar directament per la **Fase 1 + Fase 2 + Fase 3** en un sol PR ben provat en local abans de pujar-ho a producció.
