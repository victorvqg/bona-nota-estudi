# Pla Mestre SDD · Nomenclatura clara d'Unitat del Llibre vs. Apartats del Món (`U4 · Contar historias` i regla global)

**Data:** 2026-12-03  
**Estat:** Aprovada (només Fase 1 · format `U4 · Contar historias` i `U4 · <Sección> · pág. <N>`) — tasca `g57`  
**Problema detectat:** A `castellano/historias/`, la capçalera de cada fitxa diu **`Tema 6 de 10 · Gramática · p. 118`**, cosa que porta a confusió amb la **Unitat 4 del llibre** (*Lengua castellana 1.º ESO*, Barcanova). A més, el títol del món (`Contar historias`) no indica que correspon a la **Unidad 4** (a diferència d'altres mons com `Tema 3: El clima`, `Temas 2 y 3` o `Tema 2: Divisibilitat`).

---

## 1. Objectiu i convenció clara

Separar sense ambigüitat dos conceptes que fins ara compartien la paraula *Tema*:
1. **La Unitat / Tema del llibre de text** → visible al **títol del món** i a la **referència de pàgina** de cada fitxa (`U4 · Gramática · pág. 118`).
2. **El número d'apartat / fitxa dins del món** → passa de `Tema 6 de 10` a **`Apartat 6 de 10`** (en català) / **`Apartado 6 de 10`** (en castellà via `ui-es.js`), de manera que mai no es confongui amb la unitat del llibre!

### Exemple visual abans vs. després (`castellano/historias`)

| Element | Abans | Després (proposta) |
|---|---|---|
| **Targeta a portada (`mons.json`)** | `Contar historias` | **`Unidad 4 · Contar historias`** *(o `U4 · Contar historias`)* |
| **Capçalera del món (`historias.js`)** | `Lengua Castellana · Contar historias` | **`Lengua Castellana · Unidad 4 · Contar historias`** |
| **Etiqueta d'apartat + font (`T[5]`)** | `Tema 6 de 10 · Gramática · p. 118` | **`Apartado 6 de 10 · U4 · Gramática · pág. 118`** |
| **Peu del món (`ASSIG.peu`)** | `… · Contar historias: el cómic…` | `… · Unidad 4 · Contar historias: el cómic…` |
| **Admin / Rànquing (`curt` / `xmon`)** | `Castellano (historias)` | **`Castellano (U4 · historias)`** *(o mantenir curt `Castellano (U4)`)* |

---

## 2. Abast del canvi (3 Fases en 1 sol PR net)

### Fase 1 · Món 11 (`castellano/historias`)
1. **[`motor/mons.json`](../../../motor/mons.json):**
   - `titol`: `"Unidad 4 · Contar historias"` (o `"U4 · Contar historias"`, a confirmar).
   - `xmon`: `"Castellano · U4 Contar historias"`.
   - `curt`: `"Castellano (U4)"` (més clar i compacte a `/admin/` i al rànquing).
2. **[`motor/dades/historias.js`](../../../motor/dades/historias.js):**
   - `ASSIG.tema`: `"Unidad 4 · Contar historias"`.
   - `ASSIG.peu`: afegir `Unidad 4 ·` i `pág. 100–124`.
   - Actualitzar els 10 camps `font` de `T[0..9]` amb el format unificat **`U4 · <Secció> · pág. <N>`**:
     - `T[0]` → `"U4 · Comunicación · pág. 108"`
     - `T[1]` → `"U4 · Comunicación · pág. 109"`
     - `T[2]` → `"U4 · Educación literaria · pág. 112"`
     - `T[3]` → `"U4 · Educación literaria · pág. 112"`
     - `T[4]` → `"U4 · Educación literaria · pág. 113"`
     - `T[5]` → `"U4 · Gramática · pág. 118"`
     - `T[6]` → `"U4 · Gramática · pág. 119"`
     - `T[7]` → `"U4 · Gramática · pág. 119"`
     - `T[8]` → `"U4 · Léxico · pág. 122"`
     - `T[9]` → `"U4 · Ortografía · pág. 124"`

### Fase 2 · Etiqueta clara `Apartat N de M` / `Apartado N de M` al motor (opcional recomanada)
- A [`motor/plantilla-estudi-interactiu.html`](../../../motor/plantilla-estudi-interactiu.html): canviar la línia de capçalera de fitxa `Tema ${i+1} de ${T.length}` → **`Apartat ${i+1} de ${T.length}`** (mantenint el menú superior `Temes` intacte perquè no trenqui cap prova ni hàbit dels alumnes).
- A [`motor/eines/ui-es.js`](../../../motor/eines/ui-es.js) i [`motor/prova-ui-es.js`](../../../motor/prova-ui-es.js): traduir `/^Apartat (\d+) de (\d+) · /g` → `"Apartado $1 de $2 · "`.
- **Benefici per a tots els 11 mons:** s'acaba definitivament la confusió entre el número de fitxa dins del món i la unitat/tema del llibre!

### Fase 3 · Convenció documentada per a mons futurs (`docs/NOU-MON.md`)
- Afegir una regla curta a [`docs/NOU-MON.md`](../../NOU-MON.md):
  - Sempre incloure la unitat del llibre al títol del món (`U4 · …` / `Tema 3: …`).
  - Format de `font` a cada fitxa: `U<N> · <Secció> · pàg. <X>` (en català) o `U<N> · <Sección> · pág. <X>` (en castellà).

---

## 3. Impacte i Verificació
- **Zero canvis d'SQL ni pèrdua de progrés:** no es canvia cap `id` de món (`historias`), cap `id` de tema (`comic`, `adjetivo`, etc.) ni cap pregunta; totes les estrelles, repassos i historial dels alumnes queden 100 % intactes.
- **Verificació:** `python3 motor/tot.py`, `node motor/prova-mons.js`, `node motor/prova-ui-es.js`, `node motor/prova-docs.js`, `node motor/prova-generadors.js`, revisió visual de `castellano/historias/`, `nucli ship seal` i PR amb auto-merge.

---

## 4. 2 decisions ràpides abans d'implementar
1. **Format del títol del món:** prefereixes **`U4 · Contar historias`** (curt i net) o **`Unidad 4 · Contar historias`** (sencer)?
2. **Fase 2 (`Tema 6 de 10` → `Apartat 6 de 10` / `Apartado 6 de 10`):** l'incloem també al mateix PR per eliminar la confusió a tots els mons, o fem només la Fase 1 (títol i `font` de `historias`)?
