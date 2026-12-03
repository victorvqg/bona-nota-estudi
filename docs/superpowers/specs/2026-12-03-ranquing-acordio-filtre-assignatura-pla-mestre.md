# Pla Mestre SDD · Filtre per Assignatura a l'Acordió de Classificació

**Data:** 2026-12-03  
**Estat:** Especificació SDD pendent d'aprovació *(sense canvis de codi encara)*  
**Context:** A la nova taula de `CLASSIFICACIÓ` (`v2.94.1`, [`index.html`](../../../index.html)), en clicar les estrelles d'una assignatura (p. ex. `719` de **MATES** o `987` de **SOCIALS**) l'acordió mostra actualment tots els 11 mons i només ressalta en groc els de la matèria clicada.  
**Objectiu:** Fer que clicar les estrelles d'una assignatura **filtri** l'acordió i mostri **només els mons d'aquella assignatura**, mantenint l'accés a tots els mons quan es clica la fila, el nom o el botó `▾`.

---

## 1. Comportament UX exacte

| On clica l'usuari | Què passa a l'acordió (`.ht-det`) | Estat visual de la fila |
|---|---|---|
| **Cel·la d'assignatura** (p. ex. `719` a **MATES**) | Obre l'acordió mostrant **NOMÉS els mons de Mates** d'aquell alumne (agrupats per trimestre si n'hi ha en més d'un). | La cel·la `719` queda marcada com a activa (`.w-mat.act`, fons + vora del color de Mates) i `▾` gira amunt. |
| **Una altra assignatura** de la mateixa fila (p. ex. `987` a **SOCIALS**) | L'acordió continua obert i **canvia a l'instant** per mostrar **NOMÉS els mons de Socials** (`La Prehistòria 13`, `Comarques 673`, `Clima 301`). | El ressaltat `.w-mat.act` passa de Mates a Socials. |
| **La mateixa cel·la d'assignatura** un altre cop | **Plega** l'acordió. | Desapareix `.w-mat.act` i `.obert`. |
| **Nom / Avatar / `★ Total` / botó `▾`** | Obre (o plega) l'acordió en mode **«Tots els mons»** (mostra tots els mons de l'alumne amb `> 0 ⭐`, agrupats per trimestre). | Cap cel·la d'assignatura ressaltada individualment; fila `.obert`. |
| **Botó «Mostra totes» dins la capçalera de l'acordió filtrat** | Passa de l'assignatura filtrada a **«Tots els mons»** sense tancar l'acordió. | Desapareix `.w-mat.act`; fila continua `.obert`. |
| **Al mòbil (`≤ 640 px`)** | En tocar la fila s'obre l'acordió amb les **6 pastilles d'assignatura clicables** (`.ht-det-m`) a dalt: tocar **MATES** filtra els xips de sota només a Mates; tornar-hi a tocar torna a tots. | La pastilla `.ht-det-m.act` queda marcada amb el color de la matèria. |

### Maqueta visual (clic a `719` de MATES a la fila del Guillem)

```text
#   Nom              CASTELLANO  SOCIALS   [MATES]   BIO-GEO  ANGLÈS  CATALÀ   ★ Total  🔥 7 dies  ▲
🥇  Guillem             197        987     [ 719 ]     461     173     156      2693      +620     ▲
    ┌───────────────────────────────────────────────────────────────────────────────────────────────┐
    │  🧮 MATEMÀTIQUES · 719 ⭐                                          [ Mostra totes ]           │
    │  1R TRIMESTRE                                                                                 │
    │  [ 🌡️ Tema 3: Els nombres enters  166 ]   [ 🧮 Tema 2: Divisibilitat  553 ]                   │
    └───────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Detalls tècnics (`index.html`, 0 canvis d'SQL)

1. **Estat `HS_OBERT`:** es manté `{ k: rkKey, mat: string | null }`:
   - `mat !== null` → filtre estricte `x[3] === hlMat` dins `detHtml(r, hlMat)`.
   - `mat === null` → mode complet (tots els mons amb `m[id] > 0`).
2. **Capçalera contextual dins `.ht-det` quan `hlMat` està actiu:**
   - Barra compacta `.ht-det-cap` amb el color de la matèria (`--mc`, `--mt`), icona + nom de l'assignatura + suma total d'estrelles de la matèria + botó `<button type="button" class="ht-det-tots" data-rk-tots="1">Mostra totes</button>`.
   - Si en aquella assignatura hi ha mons amb `0 ⭐` (p. ex. un món acabat de néixer del 2n T), es mostren amb `·` apagat perquè l'alumne vegi tots els mons existents de la matèria i en quins encara pot sumar estrelles!
3. **Cel·la activa `.w-mat.act`:**
   - Estil net amb `--mc` i `--mt` de l'assignatura (`background: color-mix(in srgb, var(--mc) 26%, transparent); border: 1px solid var(--mc); color: #fff`).
   - Atributs d'accessibilitat `role="button" tabindex="0" aria-pressed="true|false"` per poder-hi navegar també amb teclat.
4. **Pastilles clicables al mòbil (`.ht-det-m[data-rk-mat]`):**
   - Mateix handler delegat a `.a-taula`: tocar una pastilla d'assignatura dins l'acordió mòbil filtra els xips a aquella matèria (i tornar-la a tocar treu el filtre).

---

## 3. Verificació i Publicació

- **Proves Playwright:**
  1. Clicar `MATES` (`719`) a la fila 1 → l'acordió mostra **només** els 2 mons de Mates, cap món de Socials ni Castellano, i la cel·la `MATES` té `.act`.
  2. Clicar `SOCIALS` (`987`) a la mateixa fila → l'acordió canvia a **només** els 3 mons de Socials.
  3. Clicar «Mostra totes» → mostra tots els mons de l'alumne.
  4. Tornar a clicar la fila / `▾` → es plega netament.
  5. Mòbil (`390 px`): tocar fila → tocar pastilla `MATES` dins l'acordió → filtra només mons de Mates, 0 overflow horitzontal.
- `python3 motor/tot.py`, `node motor/prova-xat.js`, `node motor/prova-docs.js`, `nucli ship seal` i PR amb auto-merge.

---

## Confirmació

Vols que implementi ja aquesta millora a [`index.html`](../../../index.html) i obri el PR amb auto-merge?
