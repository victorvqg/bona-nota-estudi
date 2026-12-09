# Pla Mestre SDD · Exportació d'Exàmens en PDF A4 per a Correcció Externa

- **Document:** `docs/SDD-EXAMEN-PDF-EXTERN.md`
- **Versió:** 1.0 (Proposta per a aprovació)
- **Data:** 2026-12-09
- **Objectiu:** Simplificar el flux d'Exàmens Reals de **Bona Nota**: deixar de corregir dins `/admin/` (i sense correcció IA automàtica) per oferir un **PDF A4 impecable amb l'examen complet i les respostes de l'alumne**, llest per imprimir o desar en PDF i corregir externament (en paper, iPad/GoodNotes, PDF o amb un professor/pare/mare).

---

## 1. Diagnòstic i Canvi de Model

### Estat actual
Actualment el sistema d'Exàmens Reals (`v3.5.4`) fa massa coses dins l'app:
- A l'entregar, l'alumne dispara una correcció automàtica via IA (`bn-corregeix-examen`) i té un botó d'impressió bàsic que només bolca valors plans de `respostes` sense respectar l'estructura dels 11 arquetips ni incloure caselles de correcció.
- A `/admin/?v=examens`, hi ha 4 pestanyes complexes (*Intents i correcció* amb rúbrica clicable i botó IA, *Mapa d'errors A–E*, *Entrada Paper A4* i *Control + Solucionaris privats*).

### Nou model objectiu (100% orientat a correcció externa)
1. **L'alumne fa l'examen a Bona Nota** (mode pantalla amb cronòmetre 50 min, predicció `/10` i checklist *Abans d'entregar*, o bé imprimeix l'examen en blanc per fer-lo en paper).
2. **En entregar, les respostes es desen a Supabase** (`bn_priv.examens_intents`), i l'alumne rep immediatament un botó destacat: **«📄 Descarrega / Imprimeix el meu examen (PDF)»** (i també pot tornar a baixar el PDF de qualsevol examen anterior des de l'historial de la pestanya `Examen`).
3. **A `/admin/?v=examens` NO es corregeix res:** el panell passa a ser un **registre net d'entregues** on, amb **1 sol clic** a qualsevol intent, s'obre el **PDF A4 complet de l'examen amb les respostes de l'alumne** llest per imprimir o desar com a PDF i corregir fora de Bona Nota.
4. **Zero cost d'IA i zero manteniment de solucionaris dins l'app:** `ia_activa` queda desactivat i l'usuari corregeix amb el seu propi criteri o solucionari extern.

---

## 2. Especificació del PDF A4 d'Examen + Respostes

El PDF es genera al navegador mitjançant una finestra d'impressió neta (`@page { size: A4; margin: 14mm; }`) amb **zero llibreries externes** (pes < 6 KB, 100% vectoritzat i nítid en imprimir o fer *Desa com a PDF*).

### 2.1 Nom de fitxer automàtic
En obrir la finestra d'impressió, `document.title` es fixa automàticament a:
```text
Examen_<Alumne>_<examen_id>_<YYYY-MM-DD>
```
Així, quan l'usuari fa *Imprimeix → Desa com a PDF* (Mac, iPad, Chrome, Safari), el nom suggerit del fitxer ja és clar i ordenable.

### 2.2 Estructura visual del document A4
1. **Capçalera formal (Pàgina 1):**
   - Títol de l'examen (`Examen — Unidad 4 · Versión A`) i assignatura/unitat.
   - Graella de metadades: **Alumne**, **Data**, **Temps utilitzat** (`mm:ss`), **Predicció** (`7,5 / 10`), i dues caselles buides per omplir externament: **`Nota: _____ / 10`** i **`Diferència: _____`**.
2. **Text base de lectura** (si l'examen en té, ex. *La cometa roja*):
   - Caixa destacada amb vora lateral i tipografia còmoda (10,5 pt, interlineat 1,5).
3. **Bloc de preguntes (1 a N, amb `break-inside: avoid` per no tallar cap pregunta):**
   - Capçalera de pregunta: **`1. Enunciat complet…`** a l'esquerra + **`(1 p.)`** i una mini-casella **`___ / 1 p.`** a la dreta.
   - **Renderitzat fidel per a tots els 11 arquetips d'examen** (no una llista crua de claus `p6_f0`):
     - `lectura_narrador`, `lectura_estructura`, `oberta`: enunciat + caixa de resposta de l'alumne.
     - `relaciona_i_dedueix`: taula de caselles amb la lletra resposta de l'alumne a cada fila + resposta de la pregunta de deducció.
     - `afirmacio_trampa`: afirmació citada + selecció **`[✓ Sí / ✗ No]`** + justificació «Per què?».
     - `escena_vinyeta`: descripció de la vinyeta + cada subpart (`a)`, `b)`) amb la seva resposta a sota.
     - `concorda_classifica`: taula 3 columnes (*Frase* | *Forma escrita* | *1 o 2 terminacions*).
     - `error_reescriptura`: per a cada frase (`a)`, `b)`), mostra *Frase original*, *Error detectat*, *Per què* i *Frase reescrita*.
     - `analisi_frase`: oració citada + taula dels camps analitzats + justificació.
     - `sinonims_context`: *Frase SÍ* + *Frase NO* + *Per què*.
     - `ortografia_regla`: taula 3 columnes (*Paraula* | *Lletra escrita* | *Regla / motiu*).
     - `trampa_bilingue`: taula 2 columnes (*Català* → *Traducció escrita*) + *Per què és fàcil equivocar-se*.
   - Si l'alumne ha deixat una pregunta o camp buit, apareix clarament **`(Sense resposta)`** en gris suau.
   - Peu discret de cada pregunta (opcional, activat per defecte): línia fina `Error: ☐ A  ☐ B  ☐ C  ☐ D  ☐ E · Observacions: _______________________` per facilitar la correcció manual en paper/iPad.
4. **Taula resum «Full de correcció» al final del document:**
   - Taula compacta amb totes les preguntes (`1..N`), punts possibles, columna buida `Punts obtinguts`, caselles `☐ A ☐ B ☐ C ☐ D ☐ E` i fila `Total: _____ / 10`.
   - Llegenda d'errors A–E en 1 sola línia (*A: no ho sabia · B: incomplet · C: no ha entès la pregunta · D: confusió de conceptes · E: forma/ortografia*).

---

## 3. Arquitectura Tècnica i Fitxers Afectats

### 3.1 Mòdul compartit `assets/bonanota-examen-pdf.js`
Un sol fitxer reutilitzat tant per l'alumne (mons amb `EXAMENS`) com pel tauler `/admin/`:
- Funció pública principal:
  ```js
  BonaNotaExamenPDF.generaHtml(ver, registre, opcions)
  BonaNotaExamenPDF.obre(ver, registre, opcions)
  ```
  - `ver`: objecte de versió d'examen (`versions[i]` de `motor/examens/<mon>.json`).
  - `registre`: intent de l'alumne (`{ nom, d, durada_s, prediccio, respostes, versio, examen_id }`).
  - `opcions`: `{ llengua: "es"|"ca", ambRespostes: true|false, ambCasellesCorreccio: true|false, autoPrint: true|false }`.
- **Sense dependències externes**, **0 solucionari** i provable en Node.js (retorna HTML pur testable amb `motor/prova-examens.js`).

### 3.2 Disponibilitat dels enunciats a `/admin/`
Perquè `/admin/?v=examens` pugui construir el PDF complet (enunciats + respostes de Supabase), `motor/tot.py` generarà un índex lleuger **`admin/examens.json`** (només amb les dades públiques de `motor/examens/*.json`, sense `_plantilla.json` i amb 0 solucionaris — ja verificat per `prova-mons.js` §7).
- Quan l'admin clica **«🖨️ PDF / Imprimeix»** a qualsevol intent, `admin/index.html` llegeix `admin/examens.json` (una sola petició cachejada), emparella `examen_id` amb la seva versió i crida `BonaNotaExamenPDF.obre(ver, intent)`.
- Si per algun motiu un `examen_id` antic no existís a `admin/examens.json`, fa *fallback* elegant imprimint les metadades + totes les respostes guardades.

### 3.3 Simplificació de `/admin/?v=examens` (`admin/index.html`)
- **Es manté:**
  - Navegació amb els 10 botons (no canvia `prova-admin-ordre.js`).
  - KPIs simplificats (3–4 targetes útils): *Exàmens entregats*, *Versions A / B*, *Predicció mitjana*, *Temps mitjà*.
  - **Pestanya 1 · «Entregues»:** taula d'intents (Alumne, Món / Examen, Versió, Data, Temps, Predicció, Contestades) amb cerca, filtre per món, exportació CSV i **botó directe «📄 PDF» a cada fila** (més vista ràpida de respostes i «Esborra intent» al panell lateral).
  - **Pestanya 2 · «Control de versions»:** interruptors per obrir/tancar **Versió A** i **Versió B** per món.
- **S'elimina d'`/admin/?v=examens`:**
  - Botó *«✨ Corregeix amb IA»*, rúbrica clicable, formulari de nota manual, pestanya *«Mapa d'errors A–E»*, pestanya *«Entrada Paper A4»* i secció de *Solucionaris privats*.

### 3.4 Flux de l'alumne (`assets/bonanota-examens.js`)
- **En entregar (`entrega()`):**
  - Desa a local + Supabase (`bn_examen_desa`) com fins ara.
  - **NO crida `bn-corregeix-examen`** (entrega instantània, 0 segons d'espera).
  - Mostra una pantalla clara d'entrega confirmada amb **botó principal destacat: `📄 Descarrega / Imprimeix PDF de l'examen`** (i el text net *«Les teves respostes s'han guardat. Pots descarregar o imprimir el PDF del teu examen per corregir-lo.»*).
- **A la pantalla principal d'Exàmens (dins el món):**
  - Si l'alumne té intents entregats (sincronitzats de local/Supabase), mostra una petita llista **«Els meus exàmens entregats»** amb un botó **`📄 PDF`** a cada intent per poder baixar-lo o imprimir-lo en qualsevol moment.

### 3.5 Base de dades i Supabase (zero risc)
- **No cal cap migració destructiva:** `bn_priv.examens_intents` segueix guardant tots els intents, respostes, prediccions i temps exactament igual.
- `bn_examen_desa`, `bn_examen_historial`, `bn_admin_examens` i `bn_admin_examen_edita` (acció `esborra`) continuen funcionant sense tocar res.
- Es posa `ia_activa = false` a `bn_priv.examens_config` perquè l'Edge Function no generi cap consum d'API.

---

## 4. Roadmap SDD en 3 Fases Executables

*(Cada fase en branca pròpia + bump `3.6.x` a `CHANGELOG.md` + `motor/tot.py` + proves + verificació al navegador + `nucli ship seal` + PR amb auto-merge.)*

| Fase | Versió | Objectiu concret | Fitxers principals | Impacte | Risc |
|---|---|---|---|---|---|
| **`PDF-01`** | `3.6.0` | **Motor compartit de PDF A4** amb els 11 arquetips, caselles de correcció externa, Full de correcció final, nom de fitxer automàtic i generació d'`admin/examens.json` a `motor/tot.py`. | `assets/bonanota-examen-pdf.js`, `motor/tot.py`, `motor/build.py`, `motor/prova-examens.js` | **Alt** | Baix |
| **`PDF-02`** | `3.6.1` | **Flux alumne orientat a PDF:** desactivar auto-IA en entregar, pantalla final amb botó destacat *«📄 Descarrega / Imprimeix PDF»* i històric d'intents amb botó *«📄 PDF»* per tornar-lo a baixar. | `assets/bonanota-examens.js`, `motor/plantilla-estudi-interactiu.html`, `motor/prova-examens.js` | **Alt** | Baix |
| **`PDF-03`** | `3.6.2` | **Simplificació d'`/admin/?v=examens`:** eliminar correcció manual, rúbrica, IA i solucionaris; deixar taula neta d'entregues amb botó **«📄 PDF»** en 1 clic, vista ràpida, esborrat, CSV i control A/B. | `admin/index.html`, `motor/prova-admin-ordre.js`, `README.md`, `docs/MON-EXAMEN.md` | **Alt** | Baix |

### Definition of Done (DoD) global
1. **Qualitat del PDF A4:** verificat al navegador amb l'examen complet de **Castellà U4 Versió A** (11 preguntes amb respostes reals en tots els arquetips): cap pregunta tallada, totes les respostes llegibles, caselles de correcció netes i taula *Full de correcció* al final.
2. **Alumne + Admin idèntics:** tant el botó PDF de l'alumne com el botó PDF d'`/admin/?v=examens` generen exactament el mateix document A4.
3. **Zero solucionari i zero IA activa:** 0 filtració de respostes model, 0 crides a `bn-corregeix-examen` en entregar.
4. **Totes les proves en verd:** `motor/tot.py`, `prova-examens.js`, `prova-admin-ordre.js`, `prova-mons.js`, `prova-docs.js`, `prova-generadors.js`.

---

## 5. Decisions Clau per Confirmar (abans d'executar `PDF-01`)

1. **Caselles de correcció (punts i `A B C D E`) al PDF:**
   - **(A · recomanat)** Incloure a cada pregunta `___ / X p.` + `☐ A B C D E` i la taula resum *Full de correcció* al final, perquè qui corregeix fora només hagi de marcar i sumar.
   - **(B)** PDF encara més simple: només enunciats + respostes de l'alumne + `___ / X p.` (sense les lletres `A–E`).
2. **Com obtenir el PDF:**
   - **(A · recomanat)** Finestra d'impressió neta del navegador (`window.print()` amb nom de fitxer automàtic → permet tant **Imprimir en paper** com **Desa com a PDF** en 1 clic, 100% vectorial i sense llibreries pesades).
   - **(B)** Descàrrega directa d'un arxiu `.pdf` binari (requereix afegir una llibreria externa com `html2pdf.js` / `jsPDF`, més pes i pitjor paginació de salts de pàgina).
3. **Què fem amb la pestanya «Control de versions (A/B)» dins `/admin/?v=examens`?**
   - **(A · recomanat)** Mantenir només **2 pestanyes** a `/admin/?v=examens`: **Entregues (amb botó PDF)** i **Control de versions (obrir/tancar A i B)**.
   - **(B)** Només **1 vista directa** d'Entregues (sense pestanyes ni control A/B).
4. **Codi de la Edge Function `bn-corregeix-examen`:**
   - **(A · recomanat)** Deixar-la arxivada/inactiva (`ia_activa = false`, cost 0 €) sense esborrar taules històriques de Supabase.
   - **(B)** Eliminar també el fitxer de l'Edge Function del repositori.
