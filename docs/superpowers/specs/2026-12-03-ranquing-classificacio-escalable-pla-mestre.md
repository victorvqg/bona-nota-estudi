# Pla Mestre SDD · Classificació del Rànquing Escalable (de 11 a 30+ mons)

**Data:** 2026-12-03  
**Estat:** Aprovada (Proposta Guanyadora: Híbrid A + B — 6 Assignatures per defecte + Selector de Trimestre + Acordió) — tasca `g56`  
**Problema detectat:** A [`index.html`](../../../index.html) (`pintaHs()`), la taula `CLASSIFICACIÓ` pinta **1 columna fixa per cada món** (`42 px + 6 px`). Amb 11 mons ja s'ajusta al límit i retalla etiquetes com `LLENGUA CAT...`; quan el curs arribi a 18–30 mons, les files no hi cabran ni en escriptori i la lectura es degradarà.

---

## 1. Diagnòstic actual

- **Causa arrel:** el nombre de columnes creix linealment amb el nombre de mons (`--nw = 11 → 20 → 30`).
- **Dades que ja tenim disponibles (0 canvis d'SQL):**
  - `HSD` (`bn_ranking_mons`) ja retorna el detall complet `r.mons = { id_mon: estrelles }`.
  - `motor/mons.json` ja classifica cada món per **assignatura** (6 matèries fixes a 1r d'ESO: *Castellano*, *Socials*, *Mates*, *Bio-Geo*, *Anglès*, *Català*) i per **trimestre** (`trimestre: 1 | 2 | 3`).

---

## 2. Comparativa de les 4 Alternatives

| Opció | Com funciona | Escalabilitat (30 mons) | Comparació vertical | Altura de fila | Complexitat |
|---|---|---|---|---|---|
| **A · 6 Assignatures + Acordió** *(⭐ Recomanada)* | 6 columnes fixes (una per assignatura) + clic a la fila/assignatura per desplegar els mons | **Infinita** (sempre 6 cols) | **Excel·lent** (per matèria) | Compacta (igual que ara) | Mitjana |
| **B · Filtre per Trimestre** | Pestanyes `[2n T] [1r T] [Tots]` que mostren només els mons d'aquell trimestre | Bona fins ~10 mons/trim. | **Excel·lent** (per món) | Compacta | Baixa |
| **C · Últims 4–5 mons + `+N anteriors`** | Mostra només els 4–5 mons més nous + 1 columna resum amb la resta | Bona | Parcial | Compacta | Baixa |
| **D · Targetes en 2 línies (xips)** | Sense columnes de mons; sota el nom una tira de xips `💬 10 · 📕 73…` amb *wrap* | Mitjana (amb 25 mons fila molt alta) | **Baixa** (no alineat) | Alta | Molt baixa |

### Anàlisi ràpida de cada opció

- **Opció A (6 Assignatures + Acordió):** les assignatures de 1r d'ESO són un conjunt tancat (**6 columnes fixes**). Mai es talla cap etiqueta (`CATALÀ`, `ANGLÈS`, `MATES`, `SOCIALS`, `BIO-GEO`, `CASTELLANO`), l'alumne compara d'un cop d'ull en quina matèria destaca cadascú, i en tocar una fila (o cel·la) s'obre el desglòs exacte dels mons.
- **Opció B (Filtre per Trimestre):** molt natural per als alumnes (ara mateix estan centrats en el **2n Trimestre**), però si un trimestre supera 10–12 mons torna el problema d'amplada.
- **Opció C (Últims 4–5 mons + `+N`):** pot generar confusió perquè la suma dels números visibles no coincideix amb el `★ Total` (p. ex. un alumne amb `841 ⭐` a Comarques sembla tenir-ne moltes menys).
- **Opció D (Xips en 2 línies):** funciona bé al mòbil (de fet ja existeix `.mw`), però a l'ordinador es perd la graella alineada que fa tan llegible una classificació arcade.

---

## 3. Proposta Guanyadora: Híbrid **A + B** (6 Assignatures + Selector de Trimestre + Acordió)

Combina el millor d'A i B en una sola vista neta, sense scroll horitzontal mai i 100 % fidel a l'estètica arcade de Bona Nota:

### 3.1 Barra de vista a la capçalera de `CLASSIFICACIÓ`
Al costat de `📋 CLASSIFICACIÓ` s'afegeix un selector discret de 3–4 pastilles (generat automàticament a partir dels trimestres existents a `mons.json`):

```text
📋 CLASSIFICACIÓ      [ 📚 Per assignatura ]  [ 2n T (2) ]  [ 1r T (9) ]       45 jugadors
```

1. **Vista per defecte — `📚 Per assignatura` (sempre 6 columnes fixes):**
   ```text
   #   Nom                     CASTELLANO  SOCIALS  MATES  BIO-GEO  ANGLÈS  CATALÀ   ★ Total  🔥 7 dies
   🥇  Guillem (Corsari)          197        987     719     461     173     156      2693      +620   ▾
   🥈  BIEL (Estellar)             73        589     150     364     606     418      2200      +139   ▾
   4   Mireia [TU]                 83        367     264     150     124     150      1138      +175   ▾
       └─ 2n T: 💬 Hist. 10  ·  1r T: 📕 T2-T3 73 · 🔥 Preh. 91 · 🗺️ Com. 100 · ⛅ Clima 176 · …
   ```
   - Cada columna porta la barra de color i la icona representativa de l'assignatura, sense retallar mai cap nom.
   - El `★ Total` sempre és exactament la suma de les 6 columnes visibles (transparència total!).
   - En clicar una fila (o el botó `▾`, o una cel·la d'assignatura), s'obre un **acordió inline** just a sota amb les estrelles de cada món d'aquell alumne agrupades per trimestre (i si es clica una assignatura concreta, ressalta els mons d'aquella matèria).

2. **Vistes per trimestre — `2n T`, `1r T` (i `3r T` quan n'hi hagi):**
   - Mostra les columnes individuals dels mons d'aquell trimestre (com avui, amb la icona de cada món) + una columna `★ 2n T` (subtotal del trimestre) + `★ Total` + `🔥 7 dies`.
   - Com que cada trimestre té pocs mons (normalment 4–9), sempre hi caben sense scroll ni truncaments!

### 3.2 Comportament al mòbil (`360–430 px`)
- Al mòbil, la fila principal mostra `# · Avatar + Nom · ★ Total · 🔥 7 dies · ▾`.
- En tocar la fila, s'obre el mateix acordió amb el resum per assignatures (6 pastilles en graella `3×2`) i el detall de mons amb `> 0 ⭐`, substituint la tira `.mw` que amb 20+ mons es faria interminable!

---

## 4. Filtre obligatori de Bon Ús (`docs/BON-US.md` §6)

- **Zero pressió nova:** no afegeix cap mètrica competitiva nova ni penalitza ningú; només ordena i aclareix les dades existents.
- **Mode suau i accessibilitat:** l'acordió usa `aria-expanded` i `aria-controls`, navegable per teclat (`Enter`/`Espai`), i sense animacions brusques en `prefers-reduced-motion` / mode suau.
- **Zero canvis de privadesa ni SQL:** es calcula 100 % al client amb `HSD` (`bn_ranking_mons`) i `MONS_GR` / `trimestre` ja presents a `index.html`.

---

## 5. Full de Ruta SDD (1 sol PR net)

| Pas | Què es fa | Fitxers |
|---|---|---|
| **1. Dades de trimestre a portada** | Assegurar que `motor/tot.py` exposa el `trimestre` de cada món a `MONS_IC` / `BN_MON` (ja existeix a `motor/mons.json`). | `motor/tot.py`, `index.html` |
| **2. Nova vista `Per assignatura` + Selector Trimestre + Acordió** | Refactoritzar la taula de `pintaHs()` a `index.html` (CSS + HTML + delegació d'events per a l'acordió), mantenint totes les 6 pestanyes (`Estrelles`, `Dies`, `Nivell`, `Setmana`, `Remuntada`, `Xat`) intactes. | `index.html` |
| **3. Verificació i proves** | Provar amb `motor/prova-xat.js` + verificació Playwright a `1280 px` i mòbil (`360/390/430 px`) simulant **24 mons** per confirmar 0 scroll horitzontal i 0 truncaments. | `motor/prova-xat.js` |
| **4. Publicació** | `python3 motor/tot.py`, `CHANGELOG.md`, `docs/ESTAT.md`, `nucli ship seal` i PR amb auto-merge. | `CHANGELOG.md`, `docs/ESTAT.md` |

---

## 6. Decisions per confirmar abans d'implementar

1. **Opció triada:** tirem endavant la **Proposta Guanyadora (Híbrid A + B: 6 columnes d'assignatura per defecte + pastilles de Trimestre `2n T` / `1r T` + acordió en clicar una fila)**, o prefereixes alguna altra de les 4 alternatives?
2. **Vista inicial en obrir el rànquing:** prefereixes que obri per defecte a **`📚 Per assignatura` (6 columnes, tot el curs)** o al **`2n Trimestre` (mons individuals del trimestre actual)**?
3. **Al mòbil:** vols que el detall de mons quedi **plegat dins l'acordió** (més net i curt quan hi hagi 20+ mons) en lloc de mostrar totes les pastilles `.mw` obertes a cada fila?
