# Pla Mestre Spec (SDD) · Filtre de trimestres als Mons i interruptor ON/OFF dels Laboratoris Visuals

**Estat:** Aprovat i implementat (`g64`, `v2.97.0`)  
**Data:** 2026-12-04  
**Versió base:** `2.96.1`  
**Àmbit:** `supabase/bn_control.sql`, `admin/index.html`, `assets/bonanota-visuals.js`, `motor/plantilla-estudi-interactiu.html`, proves (`motor/prova-control-sql.js`, `motor/prova-admin-alta.js`), documentació (`CHANGELOG.md`, `README.md`, `docs/ESTAT.md`)

---

## 1. Necessitat detectada

A partir de l'ús diari de `/admin/` (amb 12 mons repartits entre 1r i 2n trimestre i 4 laboratoris visuals actius):

1. **Filtre per trimestres als Mons:**
   - A **`Mons → Llista`** i a **`Control ràpid → Mons a la web`**, tots els mons surten junts en una sola llista/graella. Quan el curs avança cap al 2n i 3r trimestre, cal poder filtrar ràpidament per **`Tots`**, **`1r T`**, **`2n T`** i **`3r T`** (aprofitant `TRIM_MON`, ja generat des de `motor/mons.json`).
2. **Control ON / OFF dels Laboratoris Visuals:**
   - A **`Mons → Llista → 🧪 Control de laboratoris visuals`** (i a la pestanya `🧪 Lab visual` de la fitxa del món) es pot consultar l'adopció i els alumnes, però **falta un interruptor `ON / OFF`** per activar o desactivar cada laboratori visual independentment de si el món està obert o tancat.

---

## 2. Disseny funcional

### 2.1 Filtre de trimestres a `/admin/`

| Vista | Comportament |
|---|---|
| **`Mons → Llista`** (`vistaMonsLlista`) | Barra de pastilles de filtre **`Tots (12)` · `1r T (9)` · `2n T (3)` · `3r T (0)`** a dalt de la targeta de la llista de mons. En triar un trimestre:<br>• Filtra les files de la taula principal `tMons` (conservant ordenació i cerca).<br>• Filtra també la targeta **«🧪 Control de laboratoris visuals»** perquè mostri només els laboratoris dels mons d'aquell trimestre (si un trimestre no en té cap, la targeta s'amaga o mostra missatge neutre).<br>• A la columna `Món` de `tMons`, afegeix una etiqueta discreta `1r T` / `2n T` / `3r T` perquè es vegi a cop d'ull.<br>• L'estat del filtre (`MONS_TRIM`, per defecte `0` = Tots) es conserva mentre l'admin navega o commuta interruptors. |
| **`Control ràpid → Mons a la web`** (`pintaControl`) | Mateixa barra de pastilles **`Tots` · `1r T` · `2n T` · `3r T`** a la capçalera de la caixa **«📖 Mons a la web»**:<br>• Filtra les targetes visibles per trimestre.<br>• Mostra el comptador coherent amb la vista activa (p. ex. `3 de 3 oberts` al `2n T`).<br>• Els botons massius s'adapten al filtre actiu: a `Tots` diuen **`Activa'ls tots` / `Tanca'ls tots`**; en un trimestre concret (p. ex. `1r T`), diuen **`Activa 1r T` / `Tanca 1r T`** i només obren o tanquen els mons d'aquell trimestre (sense tocar els altres trimestres!). |

### 2.2 Interruptor ON / OFF dels Laboratoris Visuals (`labs_tancats`)

#### A) Backend i Supabase (`supabase/bn_control.sql`)
Segueix exactament el mateix patró provat i segur que `mons_tancats`:
- Nova clau a `bn_priv.config`: `('labs', '{"tancats":[]}')` (idempotent, `on conflict do nothing`).
- Nova funció privada `bn_priv.labs_tancats() returns jsonb` (revocat a `public, anon, authenticated`), que valida cada id amb `^[a-z0-9_-]{1,40}$` i retorna un array ordenat sense duplicats.
- **`public.bn_estat_web()`** i **`public.bn_admin_control(...)`** inclouen el camp **`labs_tancats`** (array de strings, per defecte `[]`).
- **`public.bn_admin_control(p_email, p_pass, p_cfg)`** accepta:
  - `labs_tancats`: array complet d'IDs de mons amb el laboratori desactivat, o
  - `lab` + `lab_actiu` (`true`/`false`): activació/desactivació individual.
- **Compatibilitat:** si `labs_tancats` encara no existeix a una resposta antiga, el client assumeix `[]` (tots els labs actius per defecte, zero trencaments).

#### B) Panell d'administració (`admin/index.html`)
- **Taula `🧪 Control de laboratoris visuals` (`Mons → Llista`):**
  - Nova columna **`Estat`** (just al costat de `Laboratori`, abans de `Completats`) amb interruptor `role="switch"` (`data-lab-sw="<id>"`): **`ON`** (verd) / **`OFF`** (gris).
  - Clicar l'interruptor fa `e.stopPropagation()` (per no obrir la fitxa del món) i crida `toggleLabCtrl(id)` → `ctrlCanvia({ labs_tancats: [...] })`.
  - Si un laboratori està en `OFF`, la fila s'atenua lleugerament i la pastilla de la taula principal `tMons` passa a mostrar `🧪 Lab OFF` (estil neutre) en lloc de verd.
- **Fitxa del món → pestanya `🧪 Lab visual` (`pintaMonLab`):**
  - Mostra el mateix interruptor sincronitzat `ON / OFF` a la capçalera de la pestanya del laboratori.
- **Mode `?demo`:**
  - `DEMO_CTRL` inclou `labs_tancats: []` i suporta la commutació en memòria (sense tocar Supabase).

#### C) Efecte real als mons (`assets/bonanota-visuals.js` + `motor/plantilla-estudi-interactiu.html`)
- A `motor/plantilla-estudi-interactiu.html`:
  - Llegeix `localStorage.bn_labs_tancats` en arrencar (fora de mode tast) i actualitza `LAB_TANCAT = r.labs_tancats.includes(ASSIG.id)` quan arriba `bn_estat_web()`.
  - Aplica l'estat a `BonaNotaVisuals.setActiu(!LAB_TANCAT)` i, si canvia en calent mentre l'alumne és a l'inici o a una fitxa, amaga o mostra els punts d'entrada del lab sense perdre el progrés.
- A `assets/bonanota-visuals.js`:
  - Nou estat intern `enabled = true` i mètode públic `BonaNotaVisuals.setActiu(flag)` / `BonaNotaVisuals.esActiu()`.
  - Quan `enabled === false`:
    - `cartaInici()` retorna `''` (no mostra la targeta del laboratori a l'inici del món).
    - `inlineTemaHtml()` retorna `''` (no carrega iframes del lab dins les fitxes).
    - `insertaBotoJoc()` no insereix cap botó als jocs.
    - `obre()` no obre el modal; i si el modal ja era obert, `setActiu(false)` el tanca amb `tanca()` i amaga `#bnVisualBtn`, `.bn-vis-inline` i `.bn-vis-joc-bar` del DOM actiu.
    - El progrés i les estrelles ja guanyades al laboratori **es conserven intactes** (només s'amaga/desactiva l'accés mentre estigui en `OFF`).

---

## 3. Fases i fitxers

| Pas | Fitxers | Què |
|---|---|---|
| **1. SQL + prova PGlite** | `supabase/bn_control.sql`, `motor/prova-control-sql.js` | Afegir `labs_tancats` (`bn_priv.labs_tancats()`, lectura a `bn_estat_web` i `bn_admin_control`, escriptura per array i per `lab`/`lab_actiu`) + casos a `prova-control-sql.js`. |
| **2. Motor visual + plantilla** | `assets/bonanota-visuals.js`, `motor/plantilla-estudi-interactiu.html` | `BonaNotaVisuals.setActiu()` + sincronització amb `bn_estat_web().labs_tancats` i `localStorage.bn_labs_tancats` (respectant mode tast). |
| **3. Admin (`/admin/`)** | `admin/index.html` | Filtre de trimestres (`Tots`, `1r T`, `2n T`, `3r T`) a `Mons → Llista` i `Control ràpid → Mons a la web` (incloent botons massius per trimestre) + interruptor `ON / OFF` de labs a `Control de laboratoris visuals` i `Fitxa del món → Lab visual`. |
| **4. Proves i regeneració** | `motor/prova-admin-alta.js`, `CHANGELOG.md`, `docs/ESTAT.md`, `README.md` | Proves Playwright del filtre de trimestres i del toggle `ON/OFF` de labs, `python3 motor/tot.py`, `node motor/prova-control-sql.js`, `node motor/prova-tot.js base` i `nucli ship seal`. |
| **5. Desplegament SQL** | Supabase (`agippwtqvhpxdockuigl`) | Aplicar `supabase/bn_control.sql` a Supabase perquè `labs_tancats` quedi actiu a producció. |

---

## 4. Criteris d'acceptació

- [ ] A `/admin/ → Mons → Llista`, les pastilles **`Tots` · `1r T` · `2n T` · `3r T`** filtren tant la taula de mons com la targeta de laboratoris visuals.
- [ ] A `/admin/ → Control ràpid → Mons a la web`, les pastilles de trimestre filtren les targetes i els botons massius obren/tanquen només el trimestre filtrat (o tots si està a `Tots`).
- [ ] A **«🧪 Control de laboratoris visuals»** (i a `Fitxa del món → 🧪 Lab visual`), cada laboratori té un interruptor **`ON / OFF`** que persisteix `labs_tancats` via `bn_admin_control`.
- [ ] Quan un laboratori està en **`OFF`**, desapareix dels punts d'entrada del món (inici, fitxes inline, jocs) sense esborrar el progrés ni les estrelles de l'alumne; en tornar a **`ON`**, reapareix.
- [ ] `node motor/prova-control-sql.js`, `node motor/prova-admin-alta.js`, `node motor/prova-tot.js base` i `nucli ship seal` passen en verd, i `supabase/bn_control.sql` queda aplicat a Supabase.
