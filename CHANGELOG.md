# Historial de versions

Les versions de Bona Nota, la més nova a dalt. **La primera entrada és la versió actual.**
Com es numeren i com es puja una versió: apartat «Versions» del [README](README.md).

Les versions fins a la 2.3.0 es van numerar després de publicar-les, a partir de l'historial de commits.

## 3.8.0 · 2026-12-12

### Afegit
- **Exàmens reals interactius (Versions A i B) a Llengua Catalana Unitat 3 (`motor/examens/catala3.json`, `catala/u3`, `g67`):**
  - Activats els dos exàmens complets en esquema `bn-examen-v2` (50 min, 10 punts exactes, 11 preguntes cadascun, mapa de l'examen dels 14 blocs, parelles de confusió, «Com es contesta», checklist pre-entrega i exportació en PDF A4): **Versió A** (*El calaix de l'avi*, `catala3-u3-a`) i **Versió B** (*La capsa de la iaia*, `catala3-u3-b`), amb 0 solucionari al client (§7 de `prova-mons.js`).
  - Afegida la detecció de `motor/examens/<id>.json` al revisor selectiu (`.github/workflows/revisa.yml`) perquè només passi el món afectat.

## 3.7.0 · 2026-12-12

### Afegit
- **Nou món 13 · Llengua Catalana (2n trimestre): Unitat 3 — El text dialogat, l'adjectiu i la coma (`catala/u3`, `g66`):**
  - Fet a partir del resum d'estudi (14 blocs en 4 parts), els exàmens A i B i el solucionari de Llengua Catalana de 1r d'ESO (Unitat 3), sense laboratori visual pel criteri temporal i net d'editorials i números de pàgina (§6 de `prova-mons.js`).
  - **14 temes en 4 blocs** (*La lectura i la veu dels personatges*, *El text i el diàleg*, *L'adjectiu*, *La coma*), **126 preguntes de test** (24 ⚡ difícils a `motor/dificultat.json`), **81 targetes**, **14 preguntes obertes** i **19 jocs** (8 de *Frases amb buits* incloent textos sencers per puntuar amb comes i diàlegs amb interjeccions, 2 de *Pinta les paraules* `jocMarca`, 4 de classificació, 3 de parelles, 1 d'ordenació de la conversa i *🔍 Troba l'error de l'examen* amb 6 trampes clàssiques).
  - **👾 Boss propi:** *El Lladre de Comes* amb sprite 16×16 (`pix`) i melodia WebAudio a mida (`DIÀLEG PERFECTE!`).
  - **Caràtula animada SVG** (`motor/ilu/catala3.svg`), paleta WCAG AA indi de Llengua Catalana (`#1e1b4b`, `#4338ca`, `#818cf8`), sprite `dialog` a `sprites.js`, registre al tauler `/admin/` i peces del xat `82`–`84` (*les interjeccions*, *els adjectius*, *les comes*) a `supabase/bn_xat.sql`.

## 3.6.3 · 2026-12-09

### Canviat
- **Renomenat «Nens» → «Usuaris» a tot el tauler `/admin/` i a la comparativa de `Com vaig`:** menú lateral i barra mòbil (*Usuaris*), títols, KPIs, filtres, taules i textos visibles (mantenint els enllaços `?v=nens` i les RPCs internes 100 % compatibles).

## 3.6.2 · 2026-12-09

### Eliminat
- **Pestanya «Exàmens» del panell `/admin/` (`docs/SDD-RETIRADA-ADMIN-EXAMENS.md`):** retirada de `admin/index.html` (el menú torna a **9 botons** nets; les visites antigues a `?v=examens` redirigeixen suaument a *Inici*) i eliminat l'índex auxiliar `admin/examens.json` de `motor/tot.py`. El flux d'exàmens reals i exportació en PDF A4 per a l'alumne (i les dades a Supabase) es mantenen 100 % intactes.

## 3.6.1 · 2026-12-09

### Canviat
- **Pantalla d'Exàmens més neta (`motor/plantilla-estudi-interactiu.html`, `motor/eines/ui-es.js`):**
  - Eliminat el botó redundant `PDF entregat` de les targetes de Versió A/B (queden només *Comença* i *En blanc (A4)*).
  - Afegida icona SVG vermella de **PDF** al desplegable *«Els meus exàmens entregats»* i als seus botons de descàrrega, i completades les traduccions al castellà (*En blanco (A4)*, *Último intento*, *Mis exámenes entregados*).

## 3.6.0 · 2026-12-09

### Afegit
- **Pla Mestre SDD d'Exportació en PDF A4 per a correcció externa (`docs/SDD-EXAMEN-PDF-EXTERN.md` · `PDF-01`–`PDF-03`):**
  - **Motor compartit de PDF A4 ([assets/bonanota-examen-pdf.js](assets/bonanota-examen-pdf.js)):** renderitza en A4 fidel els **11 arquetips de preguntes** amb enunciats, text base, respostes de l'alumne (o *(Sense resposta)*), capçalera formal (*Alumne, Data, Temps, Predicció, Nota*), caselles `___ / X p.` + `☐ A B C D E` i **Full de correcció** final, amb nom de fitxer automàtic (`Examen_<Alumne>_<examen_id>_<Data>`), 0 dependències externes i 0 solucionari.
  - **Índex públic [`admin/examens.json`](admin/examens.json):** generat automàticament per `motor/tot.py` des de `motor/examens/*.json` perquè `/admin/` generi exactament el mateix PDF A4.
  - **Historial d'entregues amb botó `📄 PDF`** a la pestanya `Examen` de l'alumne (`motor/plantilla-estudi-interactiu.html`).

### Canviat
- **Flux alumne (`assets/bonanota-examens.js`):** desactivada la correcció IA automàtica en entregar; la pantalla d'entrega posa com a acció principal **«📄 Descarrega / Imprimeix PDF de l'examen»** per poder corregir externament.
- **Panell `/admin/?v=examens` (`admin/index.html`):** simplificat a 2 pestanyes netes (**Entregues i PDF** amb botó directe `📄 PDF` en 1 clic a cada fila, lectura ràpida, esborrat i CSV + **Control de versions A/B**), eliminant la correcció manual, la rúbrica, el botó IA i els solucionaris dins `/admin/`.

## 3.5.4 · 2026-12-09

### Corregit
- **Popup «Abans d'entregar» i visor del text centrats al viewport:** els contenidors `#exv2GateHost` i `#exv2Drawer` ara es munten directament a `document.body` (fora d'`#app > *`, l'animació `transform` del qual desplaçava `position: fixed` cap a la part baixa de la pàgina), amb `z-index: 250` i centrat vertical/horitzontal real (`display: flex; align-items: center; justify-content: center`).

## 3.5.3 · 2026-12-09

### Afegit
- **Correcció automàtica immediata per a l'alumne en entregar l'examen (`CORR-04`):**
  - En entregar un examen digital (quan el món té `ia_activa = true` a `/admin/`), [`assets/bonanota-examens.js`](assets/bonanota-examens.js) mostra l'estat *«✨ Corregint el teu examen…»*, crida `bn-corregeix-examen` (`mode: "alumne"`) i obre directament l'informe final amb la nota `/10`, la diferència respecte a la predicció, el mapa d'errors **A–E**, comentaris breus pregunta a pregunta i el **Full de Reforç personalitzat**, **sense mostrar mai el solucionari**.
  - Si `ia_activa = false`, s'arriba al límit diari o falla la connexió, cau suaument a *«Entregat · Pendent de correcció»* sense perdre mai les respostes.
  - Ampliat [`motor/prova-examens.js`](motor/prova-examens.js) amb proves d'èxit, caiguda suau i seguretat de `sollicitaCorreccioIA`.

## 3.5.2 · 2026-12-09

### Afegit
- **Botó «✨ Corregeix amb IA» en 1 clic a `/admin/?v=examens` (`CORR-03`):**
  - El panell lateral de qualsevol intent digital incorpora el botó **«✨ Corregeix amb IA»** que crida l'Edge Function `bn-corregeix-examen` (`mode: "admin"`), emplena automàticament la rúbrica (puntuacions parcials, criteris, errors **A–E** i comentaris breus sense revelar el solucionari), desa el resultat a Supabase i permet retocar qualsevol criteri manualment després.
  - Insígnia **`✨ IA`** a la taula d'intents i al panell lateral per distingir els exàmens corregits automàticament, amb simulació completa en mode `?demo=1`.

## 3.5.1 · 2026-12-09

### Afegit
- **Motor servidor de correcció automàtica d'exàmens (`CORR-02`):**
  - Nova Edge Function [`supabase/functions/bn-corregeix-examen/index.ts`](supabase/functions/bn-corregeix-examen/index.ts) que llegeix l'intent i el solucionari privat directament al servidor (`service_role`), avalua amb Claude (`ANTHROPIC_API_KEY`) respectant els criteris `/10`, classifica errors **A–E**, redacta pistes breus sense revelar el solucionari i desa el resultat a `bn_priv.examens_intents`.
  - Nou SQL [`supabase/bn_examens_ia.sql`](supabase/bn_examens_ia.sql) (idempotent, exclusivament `service_role`) amb límits diaris anti-abús (`4/alumne/dia`, `60/dia` globals) i retorn automàtic de crèdit si Claude falla.
  - Nova prova automàtica [`motor/prova-correccio-examens.js`](motor/prova-correccio-examens.js) en PGlite (11 comprovacions de seguretat, límits i permisos).

## 3.5.0 · 2026-12-09

### Afegit
- **Pla Mestre SDD de Solucionaris Privats i Correcció Automàtica (`docs/SDD-CORRECCIO-EXAMENS.md` · v2):** especificació completa en 4 fases (`CORR-01`–`CORR-04`) per a pujada 1-clic de solucionaris privats, rúbrica clicable, impressió A4 del solucionari i correcció automàtica híbrida (determinista + Claude).
- **Importador 1-clic de Solucionaris privats (`.json`) a `/admin/?v=examens&tab=control` (`CORR-01`):** permet pujar un fitxer `bn-solucionari-v1` (Versió A i B juntes) directament a `bn_priv.examens_solucionaris` al moment de crear cada món, sense exposar mai les solucions al repo ni al client.
- **Rúbrica clicable subpart per subpart dins `/admin/?v=examens`:** en obrir qualsevol intent, carrega automàticament el solucionari privat, mostra *Resposta alumne* vs. *Resposta model* + *Error típic*, suma en temps real la nota `/10` en marcar criteris, compta errors **A–E** i desa el detall pregunta per pregunta.
- **Impressió A4 del Solucionari + Full de correcció** (només dins `/admin/`): genera un PDF/impressió neta amb les respostes model, errors típics i taula de puntuació `A B C D E`.

### Canviat
- **Salt de branca de versió a `3.5.x`** (`3.5.0`) i documentació actualitzada a `README.md` i `docs/MON-EXAMEN.md` amb el sistema complet d'Exàmens Reals A/B i Solucionaris privats.

## 2.105.0 · 2026-12-09

### Afegit
- **Nova secció «Exàmens» al panell `/admin/` (`admin/index.html` · `FASE-06`):** centre de control complet amb 4 KPIs (*Exàmens fets*, *Nota mitjana*, *Calibratge de predicció* i *Error dominant A–E*) i 4 pestanyes: **Intents i correcció** (amb panell lateral de correcció, ajust manual, esborrat i exportació CSV), **Mapa d'errors A–E**, **Entrada ràpida Paper A4** i **Control + Solucionaris privats** (interruptors en temps real per món i gestió exclusiva de solucionaris 100% backend-only), completament operativa en mode `?demo=1`.
- **Exàmens Reals A/B activats a Castellà Unitat 4 (`castellano/historias/` · `motor/examens/historias.json`):** Versió A (*La cometa roja*) i Versió B (*El libro sin título*), 11 preguntes (`10,00 p.` exactes), Mapa de 10 punts + Semàfor, *Parejas que se confunden* i *Cómo se contesta* (0 solucionari al client; la resta d'11 mons romanen intactes).

## 2.104.0 · 2026-12-09

### Afegit
- **Backend Supabase d'Exàmens Reals (`supabase/bn_examens_v2.sql` · `FASE-05`):** taules privades i 100% additives `bn_priv.examens_intents`, `bn_priv.examens_config` i **`bn_priv.examens_solucionaris`** (exclusivament admin-only via `bn_priv.admin_ok`), més les RPCs d'alumne (`bn_examens_estat`, `bn_examen_desa` sense auto-nota, `bn_examen_historial`) i d'admin (`bn_admin_examens`, `bn_admin_examen_desa_paper`, `bn_admin_examen_edita`, `bn_admin_examen_config`, `bn_admin_examen_solucionari`).
- **Prova automàtica Postgres (`motor/prova-examens-sql.js`):** 16 comprovacions en PGlite (idempotència, seguretat del solucionari, entrega amb PIN, bloqueig de versions en calent, entrada Paper A4 i KPIs).
- **Sincronització núvol i resum a `Com vaig`:** `assets/bonanota-examens.js` sincronitza entregues i intents corregits per `/admin/`, i `Com vaig` mostra el bloc d'Exàmens Reals només en mons nous amb intents.

## 2.103.0 · 2026-12-09

### Afegit
- **Kit de creació d'Exàmens Reals per a mons nous (`FASE-04`):** plantilla estàndard [`motor/examens/_plantilla.json`](motor/examens/_plantilla.json) amb els 11 arquetips (Versió A i B, suma exacta `10,00 p.`) i guia pas a pas [`docs/MON-EXAMEN.md`](docs/MON-EXAMEN.md).
- **Guardià automàtic de CI (`motor/prova-mons.js` §7):** valida automàticament tots els `motor/examens/*.json` (esquema `bn-examen-v2`, suma exacta de puntuació, zero editorials/pàgines i **zero claus de solucionari** al client).

### Canviat
- **Pestanya `Examen` neta i enfocada:** retirats el bàner del *Boss* (que es queda a la pestanya `Jocs`) i el bloc secundari d'obertes del Lobby d'`Examen` perquè l'alumne es concentri només en l'examen.

## 2.102.0 · 2026-12-09

### Afegit
- **Informe Final, Diagnòstic A–E i Full de Reforç automàtic (`assets/bonanota-examens.js` · `FASE-03`):** pantalla d'informe per a intents corregits pel backend/admin amb nota `/10`, desviació respecte a la predicció, mapa visual d'errors A–E, resum pregunta per pregunta, **Full de reforç personalitzat** (*Parelles que es confonen* per errors D, *Com es contesta* per errors B, punts del mapa fallats i botó d'impressió A4), mantenint **zero solucionari** a la banda de l'alumne.
- **Prova automàtica `motor/prova-examens.js`:** verifica càlcul sobre 10, desviació, diagnòstic A–E, filtratge del reforç i absència de solucionari al client.

## 2.101.0 · 2026-12-09

### Afegit
- **Motor d'Execució d'Exàmens Reals (`assets/bonanota-examens.js` · `FASE-02`):** carregat només en mons nous amb `motor/examens/<mon>.json` (0 KB extra als 12 mons existents), amb Briefing + predicció obligatòria `/10`, cronòmetre discret de 50 min, auto-desat a `sessionStorage`, vista partida amb *drawer* de text per a iPad vertical, suport als 11 arquetips reals de pregunta, Gate Checklist obligatori «✎ Abans d'entregar» amb detector de preguntes buides i impressió A4 neta (`@media print`). Seguretat estricta: zero solucionari al client de l'usuari.

## 2.100.0 · 2026-12-09

### Afegit
- **Pla Mestre SDD del sistema d'Exàmens Reals (`docs/SDD-MENU-EXAMEN.md` · v5):** especificació completa 100% *opt-in* per a mons nous (zero canvis als 12 mons existents) amb 11 arquetips de pregunta, impressió A4, rúbrica de solucionari amb diagnòstic A–E i nova secció de control `Exàmens` a `/admin/`.
- **Suport *opt-in* d'Exàmens Reals i Lobby d'Examen (`FASE-01`):** `motor/build.py` detecta automàticament `motor/examens/<mon>.json` (`const EXAMENS`); quan és present en un món nou, la barra substitueix `Obertes` per `Examen` (mantenint `Jocs` intacte) i mostra el Lobby amb targetes de Versió A/B, *Mapa de l'examen + Semàfor* interactiu, guies ràpides (*Parelles que es confonen* i *Com es contesta*), simulacre ràpid i entrenament de preguntes obertes, amb traducció completa al castellà (`motor/eines/ui-es.js`).

## 2.99.0 · 2026-12-09

### Afegit
- **Estàndard comú de Laboratoris Visuals (`Lab Shell` · `assets/bonanota-lab-tokens.css` · `FASE-05`):** unificats els 4 laboratoris (`clima`, `enters`, `geosfera` i `prehistoria`) sota la tipografia local `Nunito` + `ui-monospace`, radis i focus accessibles de Bona Nota, eliminant totes les peticions externes a Google Fonts.

### Canviat
- **Optimització de pes de `visuals/prehistoria.html` (`874 KB → 171 KB`, `-80%`):** extretes les 26 imatges WebP incrustades en base64 a fitxers independents a `visuals/prehistoria-img/` (tots `< 60 KB`), deixant els 4 laboratoris per sota del pressupost de `200 KB`.

### Corregit
- **Solapament al climograma en iPad (`visuals/clima.html`):** moguda la insígnia `ESQUEMA VISUAL` (`.svg-badge`) fora del `viewBox` a la barra superior flex de `.svg-stage` perquè mai tapi la unitat `mm` de l'eix dret a `768×1024`.

## 2.98.0 · 2026-12-09

### Afegit
- **Pla Mestre SDD visual (`docs/SDD-PLA-MESTRE-VISUAL.md`) i sistema de Design Tokens (`FASE-01`–`FASE-04`):**
  - Identitat cromàtica **WCAG AA** unificada per a les 6 assignatures (*Matemàtiques*, *Biologia i Geologia*, *Ciències socials*, *Llengua Catalana*, *Lengua Castellana* i *Anglès*) sincronitzada a portada, mons, rànquing (`sprites.js`) i `/admin/` (`motor/mons.json`).
  - Registre lleuger d'icones vectorials **Lucide** (`BN_UI_IC` / `bnUiIc` a `sprites.js`) aplicat a la portada, filtres, xips de targetes, peu, banner de laboratoris visuals i icona de boira d'Igualada.
  - Fonts `.woff2` (`Nunito` i `Press Start 2P`) auto-allotjades a `assets/fonts/` i pre-catxejades al `sw.js` sense peticions bloquejants a Google Fonts.

### Canviat
- **Optimització de Core Web Vitals (`PR #202`):** substituïdes les 18 animacions CSS no compositades (`.graella`, `#btHs`, SVGs `comarques`/`catala`/`divisibilitat` i targetes), afegit `content-visibility: auto` sota el plec i reduït el TBT mòbil de `1,660 ms` a `60 ms` (Performance mòbil `67 → 96`, escriptori `90 → 100`).
- **Jerarquia *above-the-fold*, targetes i onboarding `?tast=1` (`FASE-04`):** compactada la capçalera de la portada perquè la 1a fila de mons surti per sobre del plec a `1440×900`, reforçada la profunditat de `.as`/`.tile` i el contrast dels botons `JUGA ▶`, i consolidats els 3 blocs redundants de `?tast=1` en un únic `#tastBanner`.

### Corregit
- **Contrast i accessibilitat (`96 → 100` a Lighthouse):** corregits els contrastos de `.mat`, la pestanya activa `Tots 12` i la targeta *Boss Cooperatiu* al rànquing.
- **Ergonomia tàctil en iPad (`1024×768` i `768×1024`) i CLS `0`:** eliminat el CLS d'escriptori (`0.201 → 0.000`), amagats els emojis `.flota` a `≤ 1024px`, corregit el desbordament de `.xpeek` i el podi del rànquing, garantits targets tàctils `≥ 44×44px` (portada, rànquing, mons i `/admin/`), eliminat el flash d'esquelet a `/perfil/` sense sessió i suprimit el doble `🧪 🧪` al banner dels laboratoris visuals.

## 2.97.1 · 2026-12-04

### Afegit
- **Filtre de trimestres al Rànquing de `/admin/` (`admin/index.html`, `motor/prova-admin-alta.js` · `g65`):** afegit el selector **`Tots · 1r T · 2n T · 3r T`** (`#rkTrim`) a **`Rànquing → Classificació pública`**, que recalcula posicions, estrelles, nivell i exportació CSV pel trimestre triat a **Total** i filtra el desplegable de mons a **Per món**.

## 2.97.0 · 2026-12-04

### Afegit
- **Filtre de trimestres als Mons i interruptor ON/OFF dels Laboratoris Visuals (`supabase/bn_control.sql`, `admin/index.html`, `assets/bonanota-visuals.js`, `motor/plantilla-estudi-interactiu.html`, `motor/prova-control-sql.js`, `motor/prova-admin-alta.js` · `g64`):**
  - Afegida barra de filtre per trimestre (**`Tots` · `1r T` · `2n T` · `3r T`**) a **`/admin/ → Mons → Llista`** (filtra tant la taula de mons com la targeta de laboratoris visuals) i a **`Control ràpid → Mons a la web`** (amb botons massius adaptats al trimestre filtrat: `Activa 2n T` / `Tanca 2n T`).
  - Afegit **`labs_tancats`** a `supabase/bn_control.sql` (`bn_priv.labs_tancats()`, `bn_estat_web()` i `bn_admin_control()`) i nou interruptor **`ON / OFF`** per a cada laboratori visual a **«🧪 Control de laboratoris visuals»** i a **`Fitxa del món → 🧪 Lab visual`**.
  - Quan un laboratori es posa en **`OFF`**, `BonaNotaVisuals.setActiu(false)` n'amaga els punts d'entrada al món (inici, fitxes inline, jocs i segell d'àlbum) conservant intactes les estrelles i el progrés (pla `docs/superpowers/specs/2026-12-04-admin-mons-trimestres-labs-onoff-pla-mestre.md`).

## 2.96.1 · 2026-12-04

### Corregit
- **Recuperació de PIN a `/admin/` — còpia de correu normal, `mailto:` i feedback dins el modal (`admin/index.html`, `motor/prova-admin-pin.js` · `g63`):**
  - Separats clarament els dos formats al modal de confirmació de PIN: **Correu normal (text pla)** amb nou botó **«📋 Copia missatge normal»** (només `text/plain` net i sobri, mai HTML) + **«✉️ Obre al correu»** (`mailto:` conforme a RFC 6068 sense `%40` a l'adreça i amb `\r\n`), i **Correu arcade (targeta visual HTML)** amb **«🎨 Baixa esborrany (.eml)»** + **«✨ Copia correu arcade»**.
  - Corregit el fallback `execCommand("copy")` dins de `<dialog>` modal (ara s'insereix dins `dialog[open]`), afegit fallback HTML real via `Range` + avís honest si el navegador bloqueja HTML, i afegit feedback visual immediat dins el propi modal (`#mpEstatCopia` + estat `✓ Copiat!` als botons) sense quedar ocult per la *Top Layer*.
  - Afegida còpia en 1 clic del destinatari i l'assumpte (ideal per a Gmail web) i previsualització plegable `<textarea readonly>` del missatge normal per poder-lo seleccionar manualment sempre (pla `docs/superpowers/specs/2026-12-04-admin-pin-correu-copia-pla-mestre.md`).

## 2.96.0 · 2026-12-03

### Afegit
- **Nou món 12 · Anglès (2n trimestre): Module 2 — Grammar & Vocabulary (`angles/grammar`, `g55`):**
  - Fet a partir del resum d'estudi (12 seccions), l'esquema visual de 4 fulls, l'examen i el full de respostes d'Anglès de 1r d'ESO (2n trimestre), sense laboratori visual pel criteri temporal i net d'editorials i números de pàgina (§6 de `prova-mons.js`).
  - **12 temes en 4 blocs** (*Present Continuous*, *Simple o Continuous?*, *Vocabulary: descriure i classificar*, *Exam skills: reading i speaking*), **120 preguntes de test** (20 ⚡ difícils a `motor/dificultat.json`), **72 targetes**, **14 preguntes obertes** (inclosos els exercicis 9–13 de l'examen i el missatge de la Júlia del Sitges Film Festival) i **19 jocs** (10 jocs de *Frases amb buits* amb 120 frases i veu bilingüe `en-GB`, 2 de classificació, 3 de parelles, 3 d'ordenar passos i un *🔍 Troba l'error de gramàtica* amb 6 trampes clàssiques).
  - **👾 Boss propi:** *El Rellotge Boig* amb sprite 16×16 (`pix`) i melodia WebAudio a mida (`TIME MASTER!`).
  - **Caràtula animada SVG** (`motor/ilu/anglesgrammar.svg`), sprite `stopwatch` a `sprites.js`, registre al tauler `/admin/` i peces del xat `79`–`81` (*les spelling rules*, *el Present Simple*, *descriure una foto*) a `supabase/bn_xat.sql`.

## 2.95.2 · 2026-12-03

### Canviat
- **Mòduls d'Inici plegats per defecte a `/admin/` (`admin/index.html`, `motor/prova-admin-alta.js`, `motor/prova-admin-pagines.js` · `g62`):** les targetes **«Qui necessita ajuda avui»** (`#ajudaAvui`) i **«Alertes»** (`#alertes`) arrenquen sempre plegades per defecte mostrant el resum de pastilles a la capçalera, i es despleguen amb un clic al títol.

## 2.95.1 · 2026-12-03

### Afegit
- **Blindatge permanent contra referències d'editorials i pàgines de llibre (`motor/prova-mons.js`, `AGENTS.md`, `docs/CONVENCIONS.md`, `docs/MON-MATES.md`, `docs/MON-ANGLES.md` · `g61`):** afegit l'apartat 6 a `motor/prova-mons.js` que bloqueja automàticament al CI qualsevol menció a editorials, números de pàgina (`p.`, `pàg.`, `pág.`, `pàgina N`, `página N`), `font` amb «llibre/libro» o «del llibre / del libro» a `motor/dades/*.js`; actualitzades les guies de creació de mons nous i netejades les 3 darreres pistes/explicacions detectades a `angles.js`, `castellano.js` i `catala.js` (pla `docs/superpowers/specs/2026-12-03-blindatge-sense-editorials-ni-pagines-pla-mestre.md`).

## 2.95.0 · 2026-12-03

### Afegit
- **Rànquing per Trimestre (`1r T`, `2n T`, `3r T`) i `Total` + acordió filtrat per assignatura (`index.html` · `g60`):**
  - Substituït el selector de vista per 4 pestanyes de període (`🌟 Total`, `1r T`, `2n T`, `3r T`), mantenint sempre les **6 columnes fixes d'assignatura** perquè mai no desbordi encara que creixi el nombre de mons.
  - En triar un trimestre (`1r T`, `2n T`, `3r T`), la classificació es **recalcula i reordena** per les estrelles d'aquell trimestre (sense medalles 🥇🥈🥉 per a jugadors amb `0 ⭐`, i estat buit amable al `3r T` fins que s'hi publiqui el primer món).
  - Clicar la cel·la d'una assignatura (p. ex. *Mates* o *Socials*) obre l'acordió **filtrat només pels mons d'aquella matèria** dins del període actiu, amb botó «Veure totes les assignatures» i suport també a mòbil (plans `docs/superpowers/specs/2026-12-03-ranquing-trimestres-i-total-pla-mestre.md` i `2026-12-03-ranquing-acordio-filtre-assignatura-pla-mestre.md`).

## 2.94.3 · 2026-12-03

### Canviat
- **Neteja global de referències d'editorials i pàgines de llibre a tots els mons (`motor/dades/angles.js`, `castellano.js`, `catala.js`, `enters.js`, `prehistoria.js`, `socials.js`, `motor/dificultat.json` · `g59`):** simplificats tots els subtítols `font` de les fitxes a només el tema/unitat (sense números de pàgina ni seccions del llibre) i eliminades totes les mencions a editorials (`Barcanova`, `Vicens Vives`, `Marca 1`, `Carmen de Burgos`), pàgines i «del llibre» / «segons el llibre» dels peus i textos dels 11 mons.
- **Explicació de «Ràtio» a `/admin/` → Control ràpid (`admin/index.html` · `g59`):** afegida una línia d'ajuda dinàmica sota la targeta d'Arkanoid explicant amb un exemple concret què vol dir la ràtio seleccionada (`2:1`, `3:1`, `1:1`) i el topall diari.

## 2.94.2 · 2026-12-03

### Canviat
- **Fitxes del Món 11 sense referències d'editorial ni pàgines (`motor/dades/historias.js` · `g58`):** simplificat el camp `font` de les 10 fitxes a `"U4"` (mostrant **`Tema X de 10 · U4`** en lloc d'incloure la secció i el número de pàgina del llibre) i eliminades les mencions a l'editorial i a les pàgines del llibre del peu (`ASSIG.peu`) i dels textos de les fitxes.

## 2.94.1 · 2026-12-03

### Canviat
- **Títol i referències de pàgina del Món 11 (`motor/mons.json`, `motor/dades/historias.js` · `g57`):** actualitzat el títol a **`U4 · Contar historias`** (`curt: "Castellano (U4)"`, `xmon: "Castellano · U4 Contar historias"`) i les 10 referències `font` al format **`U4 · <Sección> · pág. <N>`** (p. ex. `U4 · Gramática · pág. 118`) per distingir clarament la Unitat 4 del llibre del número de fitxa del món (pla `docs/superpowers/specs/2026-12-03-nomenclatura-unitat-llibre-apartats-pla-mestre.md`).

### Corregit
- **Capçalera de Classificació (`sprites.js`, `index.html` · `g57`):** afegit `"Llengua Catalana"` → **`CATALÀ`** a `BN_MAT`, ampliada la columna d'assignatura a `70 px` i aplicat `overflow: hidden; text-overflow: ellipsis` a `.ht-cap .w-mat-h b` perquè cap etiqueta d'assignatura no se solapi mai amb `★ Total`.

## 2.94.0 · 2026-12-03

### Canviat
- **Classificació del rànquing escalable a 30+ mons — Híbrid A + B (`index.html` · SDD · `g56`):**
  - Nova vista per defecte **«📚 Per assignatura»** amb **6 columnes fixes** (*Castellano*, *Socials*, *Mates*, *Bio-Geo*, *Anglès*, *Català*), eliminant el creixement il·limitat de columnes i els truncaments (`LLENGUA CAT…`) a mesura que s'afegeixen mons nous.
  - Selector de trimestre a la capçalera (`2n T`, `1r T`…, generat dinàmicament des dels trimestres dels mons) per consultar les columnes individuals de cada món del trimestre amb subtotal del trimestre (`★ 2n T` / `★ 1r T`).
  - **Acordió inline accessible** (`aria-expanded`) en clicar qualsevol fila o cel·la d'assignatura (ressaltant els mons d'aquella matèria), amb resum 3×2 d'assignatures i detall de mons agrupats per trimestre també al mòbil (`≤ 640 px`, substituint la tira `.mw` sense límit).
  - Especificació SDD arxivada a `docs/superpowers/specs/2026-12-03-ranquing-classificacio-escalable-pla-mestre.md`.

## 2.93.1 · 2026-12-03

### Corregit
- **Traducció completa de `#app` als mons de Lengua Castellana (`motor/eines/ui-es.js`, `motor/dades/historias.js`, `motor/dades/castellano.js`, `motor/prova-ui-es.js` · `g55`):** completat `UIES` amb totes les cadenes noves del motor dins `#app` (Pla d'estudi d'avui, Vigília i «Mañana tengo examen», Àlbum i segells, Bosses 2.0, Escut de Coneixement, Cop Crític, Rescat d'errors en gel, motius de «¿Pregunta confusa?», «Hacer el test» i missions plegables), actualitzat `curs: "1.º ESO"` als dos mons de castellà (`castellano/historias` i `castellano/t2-t3`) mantenint la capçalera/menú en català i les trampes `b → v` (pla `docs/superpowers/specs/2026-12-03-castellano-immersio-total-pla-mestre.md`).

## 2.93.0 · 2026-12-03

### Afegit
- **Equilibri de temps d'estudi vs. Arkanoid — «Bossa de Pausa» (SDD · `g53`):**
  - **SQL (`supabase/bn_control.sql`, `supabase/bn_jocs_activitat.sql`):** ampliada la configuració `arkanoid_inv` amb `ratio_estudi_joc` (`2:1` per defecte), `max_joc_min` (`15 min/dia` per defecte, editable `5..30`) i `vigilia_mode` (`meitat` / `tancat` / `igual`), afegit `motiu_fi = 'temps'` a `bn_priv.jocs_partides` i creada la RPC **`public.bn_joc_saldo(p_nom, p_pin, p_joc, p_vigilia)`** que creua en temps real `public.bn_log` (`temps` d'avui) amb `bn_priv.jocs_partides` (`durada_s` d'avui) i l'horari nocturn.
  - **Arkanoid (`jocs/arkanoid/index.html`):** comptador visible `#tempsPill` (`⏱ MM:SS`, només descompta en estat `jugant` i pestanya visible), avís suau a `≤ 1 min`, període de cortesia «Últim alè» (`+30 s` màx. o fi de vida/nivell), pantalla amable `#ovTemps` («⏱ Pausa completada!») amb resum Estudi vs. Joc i retorn directe al món, tancament nocturn automàtic i etiqueta `🔧 Mode admin` per a proves il·limitades.
  - **Mons (`motor/plantilla-estudi-interactiu.html`):** el popup d'invitació `#modalInvArkanoid` mostra els minuts reals guanyats (`min(floor(estudi/ràtio), max_joc_min)`) i respecta `vigilia_mode = 'tancat'`.
  - **Tauler `/admin/` (`admin/index.html`):** controls de **Ràtio**, **Màx/dia** i **Vigília** amb resum planer en viu a `Control ràpid → 🎮 Arkanoid`, etiqueta `⏱ Temps esgotat` a `Activitat → 🎮 Jocs` i nova targeta a `Nens → Missatges al nen`.
  - **Proves i especificació:** ampliades `motor/prova-control-sql.js` i `motor/prova-jocs-activitat-sql.js`, i especificada a `docs/superpowers/specs/2026-12-02-equilibri-temps-arkanoid-pla-mestre.md`.

## 2.92.0 · 2026-12-02

### Afegit
- **Món 11 · Lengua Castellana (2n trimestre): Contar historias (`castellano/historias` · `g54`):**
  - 10 temes en 4 blocs (*El cómic*, *La narración*, *El adjetivo* i *Palabras y letras*) a [motor/dades/historias.js](motor/dades/historias.js): 100 preguntes de test (20 marcades ⚡ difícils a `motor/dificultat.json`), 12 preguntes obertes i 19 jocs (6 de frases amb buits incloent escolta de narradors i trampes català→castellà `b → v`, 2 de pintar paraules `jocMarca`, 1 figura SVG de la vinyeta del còmic, 3 parelles, 1 d'ordenar el conte, 5 de classificar i «🔍 Encuentra el error» amb 6 trampes d'examen).
  - Il·lustració animada [motor/ilu/historias.svg](motor/ilu/historias.svg), sprite `bafarada` al rànquing, 3 peces del xat (`76`–`78`: *el cómic*, *el narrador*, *los adjetivos*) i Boss propi **El Borrador de Viñetas** (sprite 16×16 i melodia WebAudio propis, `llapis · taca · goma`).

### Canviat
- **Interfície en castellà per a «Encuentra el error» (`motor/eines/ui-es.js`, `motor/prova-ui-es.js` · `g54`):** afegides les traduccions al castellà de la mecànica `jocError` (passos, missatges de comprovació i llibreta corregida).

## 2.91.1 · 2026-12-02

### Corregit
- **Alçada igualada de «Repassa» i «Laboratori Visual» als mons (`motor/plantilla-estudi-interactiu.html` · `g53`):** corregit el selector CSS de `.inici-hub` (`.bn-vis-card` en lloc de `.bn-visual-card`, eliminant el `margin-top: 14px` que desquadrava el Laboratori Visual) i aplicat `height: 100%` amb `box-sizing: border-box` perquè Repassa, Laboratori Visual i Boss tinguin sempre exactament la mateixa alçada i alineació a la graella d'inici.

## 2.91.0 · 2026-12-02

### Afegit
- **Pestanya «Gràfics» dins la Fitxa del nen a `/admin/` (SDD · `g52`):**
  - Nova pestanya **`Gràfics`** (`#tb-graf`, `?v=nens&id=<nen>&tab=grafics`) ubicada just al costat de **`Resum i estrelles`** a [admin/index.html](admin/index.html), amb filtres locals de Trimestre, Món i granularitat (`Per dia` / `Per setmana`), 4 KPIs del nen i 4 gràfics individuals (Activitat d'estudi, Evolució de les notes amb ampliació modal, Mapa de calor horari amb `🔥 Pic` i Estrelles per origen), reutilitzant les RPCs existents (0 canvis d'SQL) i amb suport complet en `?demo=1`.
  - Botó directe **`📈`** a cada alumne de `Activitat → Gràfics → Constància` per obrir directament la seva pestanya de gràfics.
  - Especificació SDD arxivada a `docs/superpowers/specs/2026-12-02-admin-fitxa-grafics-hores-pla-mestre.md`.

### Canviat
- **Format de temps unificat (`≥ 60 min` → hores) a tot `/admin/` (`g52`):** unificats `fmtM()` i `fmtT()` perquè a partir de `60 min` mostrin sempre `1 h` / `1 h 15 min` (sense `0 min` ni `0 h 60 min`) i aplicat a tots els KPIs, tooltips i eixos de `Gràfics`, `Constància`, `Mapa de calor` i informes del nen.

## 2.90.1 · 2026-12-02

### Corregit
- **Pastilla de novetats a `/admin/` (`admin/index.html`, `motor/prova-admin-auto.js` · `g51`):** en obrir el popup `#novetatsDlg`, les novetats d'activitat i els `SUG` mostrats queden marcats automàticament com a vistos (`bn_admin_sug_vists` a `localStorage` i avenç de `NOV_BASE`/`NOV_BASE_ID`) i la pastilla `#novetats` desapareix a l'instant fins que arribi una acció o un `SUG` realment nou (mantenint el badge del menú lateral `Bústia` pels pendents).

## 2.90.0 · 2026-12-02

### Afegit
- **Popup de Novetats i avisos de nous `SUG` de la Bústia a `/admin/` (SDD · `g50`):**
  - En clicar la pastilla `#novetats` (`● N novetats · Mostra-les`) s'obre ara el popup `#novetatsDlg` amb el detall real de les novetats acumulades (avatar, nom clicable cap a la Fitxa del nen, hora, món, descripció clara de l'acció i filtres ràpids) i el botó **«🔄 Actualitza la vista»** (que manté el repintat suau sense esquelets ni moviment d'scroll).
  - `comprovaNovetats()` detecta també els suggeriments nous (`estat = 'nou'` de `bn_admin_suggeriments`), afegeix l'avís destacat **`📬 M nous SUG`** a la pastilla, mostra un comptador al botó **Bústia** del menú lateral i mòbil, i llista cada `SUG` al capdamunt del popup amb accés directe en 1 clic al seu panell de detall a `?v=bustia`.
  - Suport complet en mode `?demo=1` (3 accions + 2 `SUG` nous), proves ampliades a [motor/prova-admin-auto.js](motor/prova-admin-auto.js) i especificació SDD a `docs/superpowers/specs/2026-12-02-admin-popup-novetats-bustia-pla-mestre.md`.

## 2.89.1 · 2026-12-02

### Canviat
- **Còpies de seguretat al menú principal d'`/admin/` (`admin/index.html`, `motor/prova-admin-ordre.js` · `g49`):** moguda la vista **Còpies** fora de `Configuració` a una secció pròpia del menú principal (`?v=copies`, també a la barra inferior mòbil de 9 botons sense desbordament a 360/390 px), mantenint redirecció automàtica des de l'adreça anterior `?v=config&tab=copies` i ocultant el selector de període.

## 2.89.0 · 2026-12-02

### Afegit
- **Visibilitat d'espai i retenció intel·ligent de còpies de seguretat (SDD · `g48`):**
  - Nou motor de retenció **GFS + topall d'espai** a [supabase/bn_copies.sql](supabase/bn_copies.sql) (aplicat a Supabase `bonanota`): conserva automàticament les còpies diàries dels últims `7` dies, `1` còpia setmanal fins a `30` dies, còpies puntuals (`abans d'esborrar/canviar/restaurar`) fins a `14` dies (màx. `10`), manuals fins a `30` dies, topall dur de `50 MB` reals en disc i xarxa de seguretat inviolable de mínim `3` còpies recents + còpies marcades com a protegides (`📌`, màx. `3`).
  - Noves RPCs idempotents `bn_admin_copies_estat` (espai real a disc TOAST, JSON total i % de quota BD), `bn_admin_copies_config_desa`, `bn_admin_copia_protegeix` i `bn_admin_copies_purga` (amb simulació *dry-run*).
  - Actualitzada la pestanya **⚙ Configuració → Còpies** d'[admin/index.html](admin/index.html) amb 4 KPIs d'espai real (`MB` a disc, `MB` JSON, total de còpies i ús de la BD / `500 MB` amb barra semàfor), targeta plegable de política de retenció editable, botó **«🧹 Neteja antigues»** amb vista prèvia prèvia a confirmar, botó **«📌 Protegeix»** al panell lateral i suport complet en `?demo=1`.
  - Nova prova PGlite [motor/prova-copies-retencio-sql.js](motor/prova-copies-retencio-sql.js) connectada a `prova-tot.js` i a la CI; especificació SDD a `docs/superpowers/specs/2026-12-02-copies-retencio-espai-pla-mestre.md`.

## 2.88.0 · 2026-12-01

### Afegit
- **Popup inicial d'anunci del joc amagat (Arkanoid · `n3026`):**
  - Nou popup `#modalAnunciArk` a la portada ([index.html](index.html)) i com a fallback a l'inici dels 10 mons ([motor/plantilla-estudi-interactiu.html](motor/plantilla-estudi-interactiu.html)) que explica als alumnes que hi ha **Arkanoid Bona Nota** amagat dins Bona Nota i que apareix sol quan estudien `min_min` minuts i sumen `+min_pts ⭐` avui (llegits dinàmicament de `bn_estat_web().arkanoid_inv`).
  - Surt **1 sol cop per alumne** (`bn_ark_anunci_v1_<nom>`), amb botons **«🚀 Entesos, anem a estudiar!»** i **«Recorda-m'ho demà»**, paràmetre `?demoAnunciArk=1`, línia discreta a `? Com funciona` (`#intro`) i respecte estricte a `docs/BON-US.md` (mai de nit, en mode tast ni sobre altres modals).
  - Nou interruptor **`Anunci ON` / `Anunci OFF`** (`#ctrlArkAnunciSw`) a `Control ràpid → 🎮 Arkanoid Bona Nota` d'[admin/index.html](admin/index.html) sincronitzat via `arkanoid_inv.anunci` ([supabase/bn_control.sql](supabase/bn_control.sql)), i dues fitxes noves a `Nens → Missatges al nen` (`Anunci inicial` i `Invitació a Arkanoid`).
  - Nova prova Playwright [motor/prova-anunci-arkanoid.js](motor/prova-anunci-arkanoid.js) i ampliació de [motor/prova-control-sql.js](motor/prova-control-sql.js); especificació SDD a `docs/superpowers/specs/2026-12-01-anunci-joc-amagat-arkanoid-pla-mestre.md`.

## 2.87.1 · 2026-12-01

### Canviat
- **CI selectiva per fitxers canviats (`.github/workflows/revisa.yml` · `n3025`):**
  - El job `base` (`Motor, generat i regles`) detecta ara quins blocs cal executar segons `git diff`:
    - **`mons`**: només aixeca Playwright per als mons concrets tocats (`motor/dades/<mon>.js`, il·lustració, visual o recursos propis); només passa tots els mons si es toca la plantilla/eines compartides o en `workflow_dispatch`.
    - **`sql`**: només s'executa si es toca `supabase/**` o proves SQL.
    - **`interficie`**: només s'executa si es toca portada, admin, perfil, pares, suggeriments, jocs o proves d'interfície.
  - `Revisa Bona Nota · tot` accepta `success` o `skipped` als blocs no afectats, mantenint el mateix check únic exigit per `main`.

## 2.87.0 · 2026-12-01

### Afegit
- **Activitat de Jocs / Arkanoid a `/admin/` (`n3024`):**
  - Nou SQL idempotent [supabase/bn_jocs_activitat.sql](supabase/bn_jocs_activitat.sql) (aplicat a Supabase `bonanota`) amb `bn_priv.jocs_partides`, RPC `bn_joc_registra` (rècord + historial amb anti-duplicats 8 s) i `bn_admin_jocs` (resum, evolució diària, comparativa Estudi vs. Joc creuant `bn_log` només lectura, últimes 200 partides i alertes suaus de `docs/BON-US.md`).
  - Nova pestanya **`🎮 Jocs`** dins d'`Activitat` (`?v=sessions&tab=jocs`) a [admin/index.html](admin/index.html), drecera **`Activitat →`** des de `Control ràpid`, mode demo i prova PGlite [motor/prova-jocs-activitat-sql.js](motor/prova-jocs-activitat-sql.js) integrada a `prova-tot.js` i a la CI.
  - Telemetria de durada, món màxim, origen (`invitacio` / `directe`) i motiu de finalització a [jocs/arkanoid/index.html](jocs/arkanoid/index.html).
- **Accés directe a `/jocs/arkanoid/` protegit per contrasenya d'admin (`n3024`):**
  - L'entrada normal dels alumnes a `/jocs/arkanoid/` només s'obre quan cliquen el popup d'invitació dins d'un món (`sessionStorage.bn_arkanoid_pass`, vàlid 45 min).
  - Si algú entra directament per URL (`/jocs/arkanoid/`), apareix la pantalla **«🔐 ACCÉS NOMÉS PER INVITACIÓ»** (`#ovClauAdmin`) que demana la contrasenya d'administrador (verificada per hash SHA-256).

## 2.86.3 · 2026-12-01

### Canviat
- **Popup de perfil del rànquing desactivat (`n3023`):** desactivada la targeta popup de perfil (`#rkCardOv`) en clicar jugadors al podi, a la classificació o al xat de la portada ([index.html](index.html)), traient també el cursor clicable.

## 2.86.2 · 2026-12-01

### Corregit
- **Edició i desat de Minuts i ⭐ d'Arkanoid a `/admin/` (`n3022`):**
  - Corregides les variables CSS inexistents (`--vora` → `--border2`, `--acc` → `--primary`) als camps de Minuts i ⭐ de la targeta **🎮 Arkanoid Bona Nota** a `Control ràpid` ([admin/index.html](admin/index.html)), fent visibles els contorns i ampliant els inputs.
  - Embolcallats en un formulari (`#ctrlArkForm`) amb enviament amb **Enter**, ressaltat automàtic del botó **«Desa canvis»** quan hi ha canvis pendents, estat **«Desant…»**, validació explícita d'enters (`1–60` min i `1–500` ⭐) i preservació dels valors editats en prémer els interruptors del joc o de la invitació.

## 2.86.1 · 2026-12-01

### Afegit
- **Botó per paralitzar Arkanoid des de `/admin/` (`n3021`):**
  - Nou interruptor **`Joc obert` / `🔒 Paralitzat`** (`#ctrlArkJocSw`) a `Control ràpid` d'[admin/index.html](admin/index.html) sincronitzat via `arkanoid_inv.obert` (`supabase/bn_control.sql`, aplicat a producció).
  - Quan està paralitzat, [jocs/arkanoid/index.html](jocs/arkanoid/index.html) bloqueja l'accés i mostra la pantalla **«🔒 PARALITZAT PER L'ADMIN»** (comprovat en obrir, en tornar a la pestanya i cada 60 s) i els mons deixen d'enviar invitacions al joc.

## 2.86.0 · 2026-12-01

### Afegit
- **Popup d'invitació a Arkanoid amb control ON/OFF a `/admin/` (`n3020`):**
  - Nou control **«🎮 Invitació a Arkanoid»** a `/admin/` (`Control ràpid`) amb interruptor **ON/OFF** d'1 clic i llindars editables (`Minuts` i `Estrelles ⭐`, per defecte `10 min` i `25 ⭐`), sincronitzat via `bn_admin_control` i `bn_estat_web` (`supabase/bn_control.sql`).
  - Popup `#modalInvArkanoid` dins dels 10 mons amb captura atractiva del joc (`jocs/arkanoid/preview.webp`), respectant `docs/BON-US.md` (màx. 1 cop/dia, mai de nit ni a mitja pregunta/test, llindar ampliat en vigília) i retorn directe **`← Torna al món`** des de `/jocs/arkanoid/?retorn=<carpeta>`.
  - Documentació SDD completa arxivada a `docs/superpowers/specs/2026-12-01-arkanoid-bonanota-pla-mestre.md` i `docs/superpowers/specs/2026-12-01-invitacio-arkanoid-pla-mestre.md`.

## 2.85.0 · 2026-12-01

### Afegit
- **Mini-joc Arkanoid Bona Nota (`/jocs/arkanoid/` · `n3019`):**
  - Nova pàgina [jocs/arkanoid/index.html](jocs/arkanoid/index.html) integrada amb l'estètica arcade oficial de Bona Nota (`sprites.js`, `actualitza.js`, `sw.js`), el perfil real de l'alumne (`bn_jugador`, `bn_aspectes`, poders passius segons la categoria de `BN_SKILLS`) i marca d'aigua personalitzada al fons del tauler.
  - 5 mons de 1r d'ESO amb 1 logo rival de la colla per món (escut d'energia, contraatacs esquivables i bafarades esportives), arma **🔫 Canó Làser** amb canons dobles al llapis-pala, 6 power-ups, barra **⚡ SÚPER**, **🎓 Bonus d'Estudiant**, mode suau i barra tàctil inferior al mòbil.
  - Rànquing arcade independent estil `#hsPop` connectat a Supabase (`supabase/bn_jocs_ranking.sql`: `bn_priv.jocs_scores`, `bn_joc_desa` i `bn_joc_ranking`, separat de les estrelles d'estudi) + prova automatitzada `motor/prova-jocs-sql.js` a `prova-tot.js` i a la CI.

## 2.84.0 · 2026-12-01

### Afegit
- **SQL i proves dels laboratoris visuals (`supabase/bn_visual_premi.sql` · `n3018`):** versionat el DDL idempotent de `bn_priv.premis_visuals` i `public.bn_visual_premi` amb prova automatitzada a PGlite (`motor/prova-visual-premi-sql.js`), i connectades tant aquesta prova com `motor/prova-suggeriments-sql.js` a `motor/prova-tot.js` i a la CI (`.github/workflows/revisa.yml`).
- **Super Combo a `enters` i `prehistoria` (`motor/dificultat.json` · `n3018`):** marcades `14` preguntes difícils ⚡ a Matemàtiques (Enters) i `16` a Socials (La Prehistòria) (`177` en total a `docs/DIFICILS.md`), amb verificació de cobertura a `motor/prova-mons.js`.
- **Optimització d'índexs Supabase (`supabase/bn_indexs_neteja.sql` · `n3018`):** nous índexs per a les claus foranes `frase`, `peca` i `reply_to` de `bn_priv.xat_msg` (aplicats a producció) i neteja de l'índex duplicat de `public.bn_log`.

### Corregit
- **Seguretat del webhook `avisa-suggeriment` (`supabase/functions/avisa-suggeriment/index.ts` · `n3018`):** canviat a mode *fail-closed* (retorna `500` si falta `WEBHOOK_SECRET` i `401` si no coincideix) i redesplegat a Supabase.
- **Segell «🧪 Científic» de l'Àlbum (`motor/plantilla-estudi-interactiu.html` · `n3018`):** substituïda la crida inexistent `obreVisual()` per `BonaNotaVisuals.obre()` perquè clicar el segell obri realment el laboratori visual.
- **Placeholder de correu a `/suggeriments/` (`n3018`):** separat el text d'ajuda entre la categoria *Privacitat o perfil* i *Recuperació de PIN*.

### Canviat
- **Rendiment del laboratori visual de Prehistòria i PWA (`visuals/prehistoria.html`, `motor/tot.py` · `n3018`):** recomprimides les 26 imatges incrustades a WebP (`2,07 MB` → `897 KB`, `-56,7 %`) i afegits `assets/bonanota-visuals.js` i `motor/mons.json` a la memòria cau de `sw.js`.
- **Neteja i documentació (`admin/index.html`, `docs/ESTAT.md`, `docs/ARQUITECTURA.md`, `README.md` · `n3018`):** eliminades les mencions obsoletes a «fotos de quadern» als subtítols/informes d'`/admin/` i actualitzada la documentació als 10 mons actuals i Xat 3.0.

## 2.83.1 · 2026-11-30

### Canviat
- **Portada (`index.html` · `n3017`):** mogut el botó **«🗂️ Tots»** al primer lloc de la barra de trimestres (abans de *1r Trimestre*, *2n Trimestre* i *3r T*).

## 2.83.0 · 2026-11-28

### Afegit
- **Esborrany de correu arcade preomplert (`.eml`) a `/admin/` (`g45`):**
  - Nou botó **«🎨 Correu arcade (.eml)»** al modal de confirmació de PIN al costat de **«✉️ Correu text»** (`mailto:`): descarrega un fitxer `bonanota-pin-<nom>.eml` `multipart/alternative` (`text/html` + `text/plain` en UTF-8 base64, assumpte RFC 2047, destinatari preomplert des de la Bústia) amb les capçaleres `X-Uniform-Type-Identifier: com.apple.mail-draft` (Apple Mail) i `X-Unsent: 1` (Outlook/Thunderbird) perquè s'obri directament com a esborrany visual llest per enviar.

### Canviat
- **Redacció del correu de recuperació de PIN (`admin/index.html`):** unificat tot el missatge (targeta HTML i text pla) en 3a persona dirigit a la família (*«Què ha de fer (3 passos): Entrar… Escriure… li demanarà…»*) i substituït «perfil arcade» per «perfil de joc».

## 2.82.0 · 2026-11-28

### Canviat
- **Correu de recuperació de PIN amb format de joc arcade (`admin/index.html` · `g44`):**
  - Nou botó **«✨ Copia correu arcade»** al modal de confirmació de PIN (utilitza `ClipboardItem` amb `text/html` + `text/plain`): en enganxar a Gmail, Apple Mail o Outlook surt la targeta visual fosca de Bona Nota («🔑 CLAU D'ACCÉS DESBLOQUEJADA», franja de tranquil·litat, caixa daurada del PIN, 3 passos numerats i botó `ENTRAR A BONA NOTA ▶`, sense imatges externes); en enganxar a WhatsApp o obrir `mailto:` surt la versió text pla polida amb estètica de joc.
  - Previsualització plegable **«👀 Previsualitza el correu arcade»** dins el mateix modal d'`/admin/` i comprovacions ampliades a `motor/prova-admin-pin.js`.

## 2.81.0 · 2026-11-28

### Afegit
- **Guia i flux dedicat de recuperació de PIN a la Bústia (`/suggeriments/?tipus=pin` · `g43`):**
  - Nova opció destacada **«🔑 He oblidat el PIN (o compte bloquejat)»** amb targeta de tranquil·litat (*no perds estrelles, `#ID` ni perfil arcade*), guia visual en 3 passos del PIN temporal i camps guiats (*Nom d'usuari*, *Dispositiu habitual*, *Últim món*, *Motiu* i *Correu obligatori de pare/mare/tutor*) que generen un missatge estructurat `[RECUPERACIÓ DE PIN]` (0 canvis d'SQL) perquè `/admin/ → Bústia` pre-detecti automàticament l'alumne.
  - Enllaços directes **«🔑 Has oblidat el PIN?»** a la portada (`index.html`), als 10 mons (`motor/plantilla-estudi-interactiu.html`) i dins dels avisos de PIN incorrecte / bloqueig de 15 minuts, pre-omplint automàticament el nom i el món a la URL.
  - Nova prova automatitzada `motor/prova-suggeriments.js` a la CI.

### Canviat
- **Guia per a les famílies (`pares/index.html`):** actualitzada la pregunta freqüent sobre el PIN oblidat al flux real de PIN temporal (`v2.80.0`) amb enllaç directe a `/suggeriments/?tipus=pin`.

## 2.80.0 · 2026-11-28

### Afegit
- **Gestió i recuperació de PIN perdut des de `/admin/` (`g41`–`g42`):**
  - Nova pestanya **Nens → PINs** (`?v=nens&tab=pins`) amb 4 KPIs, filtres (`PIN temporal`, `Sense PIN`, `PIN antic`, `Bloquejats`), generador criptogràfic de PIN nou (4 números + 1 lletra majúscula sense `I/L/O` ni `4587R`), pantalla de confirmació d'un sol ús amb còpia del PIN i del missatge per a la família, i botó **Desbloqueja** per a bloquejos de 5 intents fallits.
  - Drecera **Resolució ràpida de PIN** dins el panell lateral de **Bústia** (amb pre-detecció d'alumne, `mailto:` preomplert i tancament del tiquet sense desar mai el PIN a la nota interna).
  - SQL idempotent [supabase/bn_pin_reset.sql](supabase/bn_pin_reset.sql) (`bn_priv.perfils.pin_temp`, `bn_admin_usuari` amb `posapin`/`posapin_fix`/`desbloqueja`, `bn_admin_pins` i suport de `pin_temp` a `bn_progres_llegeix`, `bn_perfil_canvia_pin` i `bn_admin_fitxa`) sense esborrar mai l'`id`, la data `creat` ni l'avatar arcade (`aspecte`).
  - Proves automatitzades `motor/prova-pin-reset-sql.js`, `motor/prova-admin-pin.js` i `motor/prova-pin-reset.js`.

### Canviat
- **PIN temporal obligatori i avís de sessió caducada (`index.html`, `motor/plantilla-estudi-interactiu.html`):** en entrar amb un PIN temporal, la portada i els mons obren automàticament el diàleg obligatori per triar un PIN personal nou; als dispositius amb sessió oberta i PIN antic caducat surt un avís amable per posar el PIN nou sense perdre el progrés local.
- **Fitxa del nen → Núvol i gestió (`admin/index.html`):** «Treu el PIN» se substitueix per **«Genera PIN nou»** (i **«Desbloqueja intents»** quan escau) per evitar perdre dades del perfil i eliminar la finestra d'usurpació.

## 2.79.3 · 2026-11-27

### Canviat
- **Bústia privada de contacte (`suggeriments/index.html` · `n3016`):** en triar la categoria *Privacitat o perfil*, s'afegeix un avís de verificació per a reinicis de PIN (demanant nom d'usuari, dispositiu habitual i últim món treballat) i el correu electrònic del pare, mare o tutor/a passa a ser obligatori (conservant-lo sempre al servidor).

## 2.79.2 · 2026-11-27

### Corregit
- **Guia per a les famílies (`pares/index.html` · `n3015`):** eliminades les referències obsoletes a les fotos de la llibreta (funció ja retirada) i substituïda la targeta de privadesa per «Zero càmera i zero micròfon».

## 2.79.1 · 2026-11-27

### Canviat
- **Guia per a les famílies actualitzada (`pares/index.html` · `n3014`):** incorporats els Laboratoris Visuals interactius (`+10 ⭐` únic), el quadre transparent de com es guanyen les estrelles i els 10 nivells, les millores del rànquing (finestra de 120 dies i *Premis setmanals de la colla*), les xifres reals del Xat 3.0 (`46` frases, `96` peces, `5 ⭐` per crèdit, màx. `10`/dia) i enllaços directes a la Bústia privada de contacte.

## 2.79.0 · 2026-11-27

### Afegit
- **Bústia privada de Contacte i Suggeriments (`/suggeriments/` · `n3013`):**
  - Nova pàgina pública [suggeriments/index.html](suggeriments/index.html) amb 4 categories (`Error`, `Idea`, `Família/Docent`, `Privacitat`), selector de món pre-omplert per URL (`?tipus=error&mon=<id>`), protecció automàtica de privacitat per a menors, anti-spam sense CAPTCHA (honeypot, temps mínim, rate-limit 3/hora) i enllaços des de la portada, `/pares/` i el peu de cada món.
  - Esquema SQL privat (`supabase/bn_suggeriments.sql`) + prova automatitzada a PGlite (`motor/prova-suggeriments-sql.js`) + nova vista **Bústia** integrada dins `/admin/` (KPIs, filtres, detall lateral, canvi d'estat, nota interna i `mailto:`).
  - Edge Function de notificació per correu (`supabase/functions/avisa-suggeriment/index.ts`) preparada per a Resend i Cloudflare Email Routing.

## 2.78.0 · 2026-11-27

### Canviat
- **Nova pàgina Activitat → Gràfics 2.0 al tauler `/admin/` (`admin/index.html` · `n3012`):**
  - Barra de filtres globals: Trimestre (`Tots · 1r T · 2n T`), Món, comparativa d'1 a 5 alumnes amb xips, granularitat (`Per dia · Per setmana`), exclusió de comptes ocults/prova (`Amaga ocults`) i franja de 4 KPIs resum.
  - **Activitat d'estudi:** barres totals + línia d'alumnes actius (sense llegenda de 40 noms) i toggle `Totals + actius` / `Top 5 + Altres`.
  - **Evolució de les notes:** banda estadística `P25–P75` + mediana de la classe (fi del *spaghetti chart*) i línies individuals nítides en comparar 1–5 alumnes.
  - **Quan estudien, Constància i Orígens:** mapa de calor sense talls amb badge `🔥 Pic`, mini-distribució de notes, constància accionable (`Top 10 / Tots / A vigilar` + cerca + clic per filtrar), i evolució d'estrelles amb `Top 5 + Altres`, escala `%`, tooltip polit i barres clicables.

## 2.77.1 · 2026-11-27

### Afegit
- **Caràtula animada per a La Prehistòria (`motor/ilu/prehistoria.svg` · `n3011`):** il·lustració SVG pròpia a la portada amb fogar prehistòric de flames vives, guspires pujant, fum, halo càlid, pintura rupestre i dolmen (respectant `prefers-reduced-motion`).

## 2.77.0 · 2026-11-27

### Afegit
- **Nou món: Ciències socials · La Prehistòria (1r ESO, 2n trimestre · Món 10 · `n3010`):**
  - 8 fitxes en 4 blocs (orígens humans, paleolític, art rupestre cantàbric i llevantí, neolític, metalls, Península Ibèrica i Catalunya), 71 preguntes de test, 10 jocs interactius, 6 preguntes obertes, boss propi (*El Mamut de Pedra*) i 3 peces noves del Xat (`73–75`).
  - **Laboratori Visual integrat (`visuals/prehistoria.html`):** 6 fitxes interactives (alliberament de la mà, Abric Romaní, Altamira vs. Ulldecona, revolució neolítica, estratigrafia/temps aC i fosa dels metalls) incrustades inline i en modal amb premi únic `+10 ⭐`.

### Canviat
- **Portada sempre amb 6 mons en gran (`index.html` · `n3010`):** la vista per defecte arrenca a «🗂️ Tots» (`TRIM_SEL = 0`) per mostrar sempre els 6 mons més recents independentment del trimestre, mantenint les pestanyes de filtre per trimestre.

## 2.76.5 · 2026-11-26

### Corregit
- **Disseny mòbil i tablet del Xat de la Colla 3.0 (`index.html`, `motor/prova-xat.js` · `n3009`):**
  - Corregit l'aixafament vertical de `.x-previ` i el solapament d'`ENVIA` sobre `🎲 Idea` a pantalles `≤ 760 px`: la previsualització ocupa ara el 100 % d'amplada, amb `+ Rematada` i `🎲 Idea` a sota (50 % / 50 %) i `ENVIA` a tota l'amplada (`46 px` d'alt).
  - Pestanyes de categoria en graella neta 3×2 a mòbil (`≤ 640 px`), scroll intern controlat a frases/peces/rematades, 10 monedes de crèdits en una sola fila i nova prova geomètrica anti-solapament a 390 px a `motor/prova-xat.js`.

## 2.76.4 · 2026-11-26

### Canviat
- **Combos polits als tests (colors, moviment i zero duplicats · `motor/plantilla-estudi-interactiu.html` · `n3006`):**
  - El rètol flotant gran (`.combo`) ara surt només a les **fites reals (`×3`, `×5`, `×10`…)** i passa per la **cua `horaRetol()`**, evitant que es repeteixi a cada encert (×4, ×6, ×7…) o es solapi amb `⚡ SUPER COMBO` i `🎯 MISSIÓ FETA!`.
  - L'avatar ja no duplica el mateix text a les fites (`⚡ En ratxa! Segueix així!` a les fites i `🔥 Ratxa ×4! Imparable!` als passos intermedis).
  - Nou estil de **pastilla arcade d'alt contrast** (`#1e1b4b` translúcid + vora daurada/verda + ombra suau) i animació d'entrada elàstica neta (respectant Mode suau i `prefers-reduced-motion`).
- **Barra «↩️ Responent a…» sobre la línia del missatge i amb pampallugues (`index.html` · `n3008`):** moguda just a sobre de la previsualització prèvia a enviar (`.x-env`), amb degradat blau cel viu, pampallugues al contorn i reflex diagonal animat (respectant `prefers-reduced-motion`).

## 2.76.3 · 2026-11-26

### Canviat
- **Continguts explicatius del Xat 3.0 actualitzats (`index.html`, `admin/index.html` · `n3007`):**
  - Actualitzat el desplegable **«❓ Com funciona i Regla d'Or»** del xat amb totes les novetats (🙋 Jo +1000, 💭 Opino, multi-menció d'1 a 3 companys, + Rematada, ↩️ Respon en fil, reaccions ràpides 🔥 😂 💪 👑 i recompte de respostes ràpides a l'àlbum).
  - Actualitzada la targeta informativa del Xat dins `/admin/` (**Què veu el nen**) amb les regles del Xat 3.0 sense text lliure.

## 2.76.1 · 2026-11-26

### Afegit
- **Novetats del Xat 3.0 dins `/admin/` → Xat i Catàleg (`admin/index.html`, `supabase/bn_xat.sql` · `n3004`):**
  - La taula de missatges de moderació mostra ara les **rematades (`· però me n'he sortit 💪`, etc.)**, les **respostes en fil (`↩️ En resposta a …`)**, les **reaccions ràpides (`🔥 😂 💪 👑`)** i la **multi-menció d'1 a 3 companys** («Laia, Pau i Nora»).
  - **Configuració → Catàleg** i el formulari **«Afegeix una peça»** admeten ara també el tipus **Resposta ràpida (`R`)** i les noves categories `Jo (+1000)`, `Opino` i `Resposta` (també al servidor `bn_admin_xat_peca_nova` i `bn_admin_xat_msgs`).
  - **Mode demo (`/admin/?demo=1&v=xat`)** actualitzat amb exemples reals de `+1000 d'aura`, multi-menció de 3 companys, rematades, respostes en fil i reaccions.

### Corregit
- **Compatibilitat en enviar al Xat (`index.html` · `n3004`):** si el servidor encara té una versió anterior de `bn_xat_envia` (5 paràmetres) i s'envia amb rematada o resposta en fil, reintenta automàticament sense aquests camps en lloc de mostrar «no hi ha connexió».

## 2.76.0 · 2026-11-26

### Afegit
- **Xat de la Colla 3.0 Expressiu (`index.html`, `supabase/bn_xat.sql`, `admin/index.html` · `n3003`):**
  - **`↩️ Respon` en fil:** cada bombolla té el botó «Respon», que cita el missatge original i ofereix 12 respostes ràpides de conversa (`id 521–532`) o qualsevol altra frase del catàleg.
  - **Rematades opcionals (2n bloc · >15.000 combinacions):** botó `+ Rematada` amb 16 tancaments positius (`rematada` 1–16) que es poden afegir al final de qualsevol frase.
  - **4 Reaccions ràpides (`🔥 😂 💪 👑`):** nova taula `bn_priv.xat_reac` i funció `bn_xat_reacciona` per reaccionar a qualsevol bombolla sense gastar crèdit de frase.
  - **Nova pestanya `💭 OPINO`:** 6 frases d'opinió i estudi (`id 40–45`).

### Canviat
- **Més capacitat de xat estudiant:** configuració inicial actualitzada a **`5 ⭐` per crèdit i fins a `10 frases al dia`** (+1 extra amb el missatge d'ahir), mantenint sempre l'exigència de guanyar estrelles estudiant.
- **Vista del Xat neta i més viva:** eliminat el podi dins la pestanya Xat (ara el xat ocupa el 100 % de l'amplada), **Missatge del dia** convertit en desplegable compacte (`<details id="xMdd">`), desplegable **«❓ Com funciona i Regla d'Or»** a amplada completa, més altura per al fil de missatges (`.x-feed`), línia de previsualització prèvia a enviar amb **pampallugues lluminoses i reflex animat**, i `?demo=1` amb tot obert (20 crèdits, 0 s d'espera i botó «Prova Tancat/Obert»).

## 2.75.0 · 2026-11-26

### Afegit
- **Xat de la Colla 2.0 Interactiu (`index.html`, `supabase/bn_xat.sql`, `admin/index.html` · `n3002`):**
  - **Nova categoria `🙋 Jo (+1000)`:** 8 frases noves en primera persona encapçalades per **«Avui estic +1000 d'aura ___»** i variants (`+10000`, `mode pro`, `en ratxa`, `carregat/da de piles`, `al 100%`, `imparable`, `no hi ha qui m'aturi`), amb 9 peces positives pròpies (`id 501–509`).
  - **Multi-menció de fins a 3 companys (`🤝 Colla`):** ara es poden triar **d'1 a 3 companys** del rànquing en un sol missatge (formatat automàticament com «Pol, Jana i Marc», amb 3 ranures visuals `#xRanures` i validació estricta al servidor a `bn_xat_envia`) i 5 frases noves pensades per a equip (`id 35–39`).
  - **Banner destacat `🟢 XAT OBERT` / `🔴 XAT TANCAT`:** estat del xat gran i impossible de passar per alt a la capçalera, amb comptador de crèdits integrat.
  - **Explicació plegable (`<details class="xinfo-det">`):** «ℹ️ Com funciona el xat?» comença plegat i allibera ~240 px verticals perquè les bombolles i el compositor llueixin des del primer cop d'ull.
  - **Més interactiu i viu:** avatars clicables dins les bombolles (obren la Targeta Ràpida d'Heroi), títol del jugador dins la bombolla, destacat `✨ T'han esmentat!` quan algú t'etiqueta, botó `👍 Ben dit` amb bot elàstic, previsualització en forma de bombolla real amb el teu avatar i botó `🎲 Idea` per muntar frases a l'atzar.

## 2.74.0 · 2026-11-26

### Afegit
- **Moviments tàctils i Targeta Ràpida d'Heroi al rànquing per a mòbil i tablet (Opció A · `index.html` · `n3001`):**
  - **Vida suau automàtica:** els avatars del podi i la teva fila (`TU`) fan una respiració suau visible també en mòbil i tablet (desactivada en `prefers-reduced-motion`).
  - **Toc animat + Targeta Ràpida d'Heroi:** en tocar qualsevol fila del rànquing o jugador del podi (mòbil, tablet o escriptori), l'avatar creix i fa el bot arcade i s'obre una targeta ràpida amb l'**avatar gegant (`96 px`)**, marc, complement, títol, insígnia + estil i desglossament d'estrelles per món (i botó directe a `/perfil/` si ets tu).
  - **Millora mòbil (`≤ 640 px`):** avatar ampliat de `34 px` a `44 px` amb graella de 4 files sense retalls.

## 2.73.1 · 2026-11-25

### Corregit
- **Contrast i `:hover` de les pestanyes de Trimestre i filtres d'assignatura a la portada (`index.html` · `n3000`):** corregida l'especificitat de `.trim-bt:hover` que enfosquia el botó actiu (`1r Trimestre`) deixant el text blau marí il·legible sobre fons fosc, i millorat el contrast de totes les pestanyes de trimestre i filtres d'assignatures sobre el cel nocturn.

## 2.73.0 · 2026-11-25

### Afegit
- **Detall de perfil i animació *motion* al rànquing i podi (`index.html` · `n2999`):**
  - Cada posició de la classificació mostra ara el **Títol de jugador** (compartit via `bnTitolHtml`), el **Complement** (`👑 Domini Total`, etc.) i la **Insígnia arcade + Estil** (`⚔️ Franctirador · Clàssic`), i el podi llueix també el títol sota el nom.
  - En passar el ratolí per sobre d'una fila del rànquing o d'un jugador del podi, la targeta s'eleva suaument i l'**avatar creix (`scale(1.28)`) amb un bot i balanceig divertit** (respectant `prefers-reduced-motion`).

## 2.72.1 · 2026-11-25

### Corregit
- **Navegació amb fletxes del teclat (`←` / `→`) i so «clinc» al Passe de Cartes (`perfil/index.html`):** les fletxes del teclat ara mouen les targetes del carrusel actiu des de qualsevol punt de la pàgina, mantenen el focus després de repintar i reprodueixen el so «clinc-clinc» en passar cada carta (respectant Mode suau i silenci).

## 2.72.0 · 2026-11-25

### Canviat
- **Redisseny `/perfil/` en format «Passe de Cartes» (`perfil/index.html`, `sprites.js`, `index.html`, `motor/plantilla-estudi-interactiu.html`, `motor/prova-perfil.js` · `n2997`):**
  - **Carrusel amb carta en focus (`scroll-snap`):** 3–4 cartes visibles a l'escriptori i ~1,6 al mòbil, amb brillantor i botó d'acció només al centre, raresa declarada com a dada (5 nivells amb nom + 1–5 gemmes + 6è aspecte «GESTA» amb progrés real) i previsualització viva del teu avatar dins les cartes de Marcs i Complements.
  - **10 Cartes de Classe per a les 50 insígnies arcade** (amb escala fixa de 5 rangs i les 3 mostres d'estil dins la carta oberta), **Emprovador** de peces bloquejades sense desar, franja clicable **PRÒXIM PREMI** a la carta d'heroi, **Mini-vista «Així et veuen»** compartida via `bnAvatarHtml()` / `bnTitolHtml()` a `sprites.js`, i **Camí de nivells** clicable centrat al nivell actual.
  - **Mòbil primer (`390 px`) i rendiment:** avatar `160 px` a mòbil / `192 px` a escriptori (fix del bug `.gran` duplicat), 6 pestanyes fixes a baix a l'abast del polze, botó `DESA` flotant només amb canvis, `IntersectionObserver` per pausar animacions fora de pantalla, 0 `backdrop-filter` i 0 animacions/transicions/so en equipar en mode suau.

## 2.71.0 · 2026-11-25

### Canviat
- **Redisseny de `/perfil/` en format «Armari de Videojoc» horitzontal (`perfil/index.html`, `motor/prova-perfil.js`):**
  - **Avatar protagonista molt més gran (`420px` d'amplada · cercle de `204px` sobre pedestal lluminós):** s'ha ampliat l'aparador esquerre i l'insígnia (`80px`), amb els botons `🎲 Sorpresa` i `DESA EL PERFIL ▶` en paral·lel.
  - **Navegació horitzontal per 6 pestanyes (`🐾 Animals`, `🖼️ Marcs`, `🏷️ Títols`, `⚔️ Insígnies`, `✨ Complements`, `🗺️ Camí`):** elimina la cascada vertical llarga i deixa tot el perfil accessible sense scroll a l'escriptori.
  - **Graella visual de 20 animals (5×4) i filtre horitzontal de categories d'insígnies (`Totes` + 10 categories):** tots els personatges es veuen d'un sol cop d'ull sense carrusel estret, i les 50 insígnies arcade es filtren per categoria en un panell compacte.

## 2.70.0 · 2026-11-25

### Afegit
- **Perfil 2.0, Camí de Nivells (fins a 1.000 ⭐) i Esdeveniment Premiat (`perfil/index.html`, `index.html`, `motor/plantilla-estudi-interactiu.html`, `supabase/bn_aspecte.sql`):**
  - **Camí de Nivells visual horitzontal (`Nivell 1 · 0 ⭐` → `Nivell 10 · 330 ⭐` + `Màster I/II/III · 500/750/1.000 ⭐`):** mostra clarament cada fita aconseguida, el pròxim premi i quantes estrelles falten.
  - **8 Marcs d'Avatar (`Clàssic`, `Bronze`, `Plata`, `Or Reial`, `Neó Cian`, `Foc Mític`, `Diamant`, `Prisma Estel·lar`)** visibles a `/perfil/`, Podi, Rànquing, salutació de la portada i capçalera dels 9 mons.
  - **12 Títols de Jugador** (per nivells fins a `1.000 ⭐` i per fites reals: *Caçador de Caps Finals*, *Científic del Lab*, *Rescatador en Gel*, *Imbatible de 10*) visibles a `/perfil/` i als 9 mons.
  - **Claredat total Meves / Bloquejades:** barra de filtre `🗂️ Totes` · `✅ Meves` · `🔒 Per desbloquejar` + comptadors `X/Y` a cada bloc.
  - **🎁 Esdeveniment Premiat:** pastilla parpellejant **`🎁 Perfil +N`** a la portada, avís al cartell de *Level Up* dins dels mons i **Cofre d'Estrena** interactiu a `/perfil/` amb confeti, fanfàrria i botó 1-clic **`✨ Equipa-ho ara!`** (respectant Mode suau).

## 2.69.1 · 2026-11-25

### Canviat
- **Nom i ordre de les llengües a la portada (`motor/mons.json`, `motor/dades/catala.js`, `index.html`):** canviat «Català» per **«Llengua Catalana»** i agrupades les tres llengües juntes al filtre d'assignatures (`Llengua Catalana · Lengua Castellana · Anglès`).

## 2.69.0 · 2026-11-25

### Afegit
- **Estructura de 3 Trimestres i Baralla compacta de mons a la portada (Fórmula D · `motor/mons.json`, `motor/tot.py`, `index.html`, `admin/index.html`):**
  - Nou camp `"trimestre": 1 | 2 | 3` a `motor/mons.json` (tots 9 mons actuals al `1r Trimestre`), propagat automàticament per `motor/tot.py` (`data-trimestre`, `data-materia`), `motor/registres.py` (`TRIM_MON` a `/admin/`) i `motor/nou_mon.py`.
  - **Portada (`index.html`, `1100px`):** barra de pestanyes de trimestre (`🔥 1r Trimestre`, `📅 2n T · aviat`, `📅 3r T · aviat`, `🗂️ Tots`) + filtre ràpid d'assignatura (`#matFiltres`). Dins del trimestre actiu, els 6 mons més recents surten en targetes grans i els anteriors es compacten en una **baralla inferior (`.as-deck`)** amb botó `Mostra en gran ▾` / `Plega compactes ▴`; els trimestres passats s'obren directament en format compacte.
  - **Tauler `/admin/` (`Control ràpid`):** mostra l'etiqueta de trimestre (`1r T` / `2n T` / `3r T`) a cada targeta de món.

### Corregit
- **Alçada dels quadres de `.inici-hub` (Repàs / Boss / Lab) i pampallugues de «Missions d'avui»:** els quadres de `.inici-hub` passen a format horitzontal compacte (~72 px en lloc de 220 px amb espai buit) i `#app>#missions.pend:not([open])` força l'animació `misPulsa` + puntet parpellejant (`misPunt`) sense interferència de `#app>*`.

## 2.68.0 · 2026-11-25

### Corregit
- **Pampallugues de «Missions d'avui» (`#app>#missions.pend:not([open])`):** corregida l'especificitat CSS respecte a `#app>*` (`vEntra`), que trepitjava l'animació `misPulsa` (ara el quadre fa pampallugues ambre clares fins que es desplega o es completen les 3 missions).

### Eliminat
- **Pissarra tàctil (✏️) dels mons de Matemàtiques:** eliminada l'eina `motor/eines/pissarra.js`, el botó ✏️ de la capçalera a `matematiques/divisibilitat` i `matematiques/enters`, i les seves referències a la plantilla i documentació (`README.md`, `docs/ARQUITECTURA.md`, `docs/MON-MATES.md`).

## 2.67.2 · 2026-11-25

### Afegit
- **Avís visual a «Missions d'avui» (`.missions.pend` · 9 mons):** quan hi ha missions pendents i el quadre està plegat, fa un pols ambre suau amb puntet d'avís per convidar a obrir-lo; s'atura en desplegar-lo o en completar totes les missions, i en **Mode suau** / `prefers-reduced-motion` mostra un ressaltat estàtic sense moviment.

## 2.67.1 · 2026-11-25

### Corregit
- **Contrast de l'avís de canvi de fase del Boss (`.boss-fase-av` · 9 mons):** substituït el text clar sobre fons translúcid (il·legible dins la targeta blanca de pregunta) per fons `#fff7ed`, vora `#ea580c` i text fosc `#9a3412` (contrast WCAG AAA > 8:1).

## 2.67.0 · 2026-11-25

### Canviat
- **Blocs de temes intel·ligents i amplada fluida als 9 mons (Opció A · `motor/plantilla-estudi-interactiu.html`):**
  - Contenidor principal (`main`) i capçalera (`.hd`) ampliats de `960px` a **`1160px`** (+21 % d'amplada útil en portàtil i escriptori).
  - **Emparellament automàtic de blocs curts (`n ≤ 2`):** dos blocs consecutius curts es col·loquen de costat en proporció exacta (`2-2`, `2-1`, `1-2`, `1-1`), reduint `matematiques/enters` de 4 files mig buides a 2 files plenes.
  - **Graella equilibrada per nombre de temes (`.grid[data-n]`):** `n=3` (3 cols), `n=4` (4 cols), `n=5` (5 cols en pantalla ampla), `n=6` (3×2), `n=9` (5+4), eliminant les targetes òrfenes i els buits a la dreta en tots 9 mons.
  - **`Preguntes obertes d'examen` (`.tile-ob`):** passa a franja horitzontal al 100 % d'amplada en lloc d'una targeta quadrada solitària al 25 %.

## 2.66.0 · 2026-11-25

### Canviat
- **Inici dels mons compactat (Opció B · `motor/plantilla-estudi-interactiu.html` → 9 mons):** capçalera Hero + barra de nivell + pastilla de PIN fusionades en una sola targeta, `#plaDia` compacte, graella 2×2 `.inici-hub` per a Repàs / Laboratori visual / Boss, **Missions d'avui** plegables (`<details>`) i **Àlbum del món** comprimit en 1 línia de 6 segells (~40% menys scroll vertical).
- **Tauler `/admin/` · «Control ràpid» al menú lateral (`?v=control`):** mogut fora d'`Inici` a una secció pròpia del menú lateral (i barra inferior mòbil de 7 icones sense desbordament a 360/390/430 px); *Xat de la colla* passa a una franja horitzontal compacta superior i *Mons a la web* disposa del 100% de l'amplada en graella espaiosa de 3–4 columnes.

## 2.65.0 · 2026-11-25

### Afegit
- **Pla Mestre de Gamificació Sana (Pilars 1–5 + Camí d'Evolució a `/perfil/`, 100 % compatible amb `docs/BON-US.md` §6 i Mode suau):**
  - **Bosses 2.0 (`motor/plantilla-estudi-interactiu.html` → 9 mons):** 3 fases visuals i narratives (`100–67%`, `66–34% 🔥 S'ESCALFA`, `<30% 🔥 FASE DE FÚRIA`), Cop Crític (`×1,5`) en encertar preguntes difícils (`⚡`) o de la cua de repàs (`🔁`), i **Escut de Coneixement (`🛡️`)** que absorbeix la primera errada sense perdre cap cor si s'ha completat el Laboratori visual o s'han aprovat tots els temes (`?demoCombat=1`).
  - **Àlbum de 6 segells del món (`#albumMon`):** targeta compacta a l'inici de cada món (`📖 Explorador`, `🎯 Domini`, `🧠 Memòria neta`, `🧪 Científic` / `🎮 Jugador`, `👾 Caçabosses`, `🏆 Nota de 10`) amb corona `👑 COMPLETAT 100%!` (`?demoAlbum=1`).
  - **Mode «❄️ Rescat d'errors en gel» (`repas()` i `?demoRescat=1`), Duel contra el teu rècord (`👻 Rècord` + `📈 NOU RÈCORD PERSONAL!`) i Avatar reactiu en directe (`#avReac`).**
  - **Boss Cooperatiu de la Classe (`index.html`, `/?demo`):** evolució de la *Meta de la colla* amb 4 Bosses setmanals rotatius, barra de vida cooperativa `VIDA X / Y` i botó `🎉 Festa de la colla!` en derrotar-lo entre tots.
  - **Camí d'Evolució i Complements Èpics a `/perfil/` (`perfil/index.html`, `/?demo=1`):** desbloqueig progressiu sense atzar ni pèrdua de peces prèvies (`73` peces: 20 animals `0 → 140 ⭐`, 50 perfils arcade `0 / 15 / 40 / 75 / 120 ⭐` amb 10 inicials, 3 estils `0 / 25 / 70 ⭐`), barra de progrés, simulador d'estrelles en `?demo=1` i 5 complements èpics amb ornaments SVG i aura de fitxa (`✨ Estel·lar`, `🔥 Caçabosses`, `🧪 Científic`, `⚡ Remuntada`, `👑 Domini Total`) visibles també a la portada, rànquing, podi i capçalera dels 9 mons (`supabase/bn_aspecte.sql`).
- **Pla Mestre de Tractament de Dades a `/admin/` (Onades 1–4):**
  - **Onada 1 (`supabase/bn_admin_matriu_mon.sql`):** 3 índexs compostos a `public.bn_log`, RPC `bn_admin_matriu_mon`, **Matriu de preparació de classe (`Alumnes × Temes`)** a `Fitxa del Món → Domini i errors` i **Informe de classe del món** (`PDF/HTML` + `.md`).
  - **Onada 2 (`supabase/bn_admin_nens_resum.sql`):** RPC `bn_admin_nens_resum` (agrega `Nens → Llista` a Postgres sense baixar logs crus) + capa `CACHE` unificada amb TTL i deduplicació de peticions en vol.
  - **Onada 3 (`admin/index.html`):** targeta **«Qui necessita ajuda avui»** a `Inici` (Top 5 amb botó directe `Full A4`) + botó **`Copia resum`** setmanal en 1 clic (lliure de noms i senyals sensibles).
  - **Onada 4 (`admin/index.html`):** exportació **`Revisió (.md)`** de preguntes a `Mons → Dificultat real`, detector plegable **`🧹 Higiene de comptes`** a `Nens → Llista`, quadre KPI **`Temps total`** en 1 fila compacta de 5 KPIs a `Activitat → Sessions`, i taula transparent de regles de desbloqueig de `/perfil/` a `Configuració → Llindars` + `Nens → Missatges al nen`.
- **Laboratori Visual del Clima (`visuals/clima.html`):** 6 fitxes interactives integrades a `sociales/t3-clima` i seguiment complet de laboratoris visuals a `/admin/` (`supabase/bn_admin_visuals.sql`).
- **Àudio v3 del Boss i celebracions (`docs/BOSS-I-EFECTES.md`):** síntesi WebAudio ADSR (`metallPro`, `corda`, `timbala`, `plat`, `brillant`), partitures en 3 actes i celebració D+ (~14,5 s).

### Canviat
- **`admin/index.html` (`Inici → Nens nous` i `Fitxa del nen`):** data i hora exacta d'alta fins al segon (`dataExacta`) i panell lateral detallat en clicar qualsevol alta.
- **`motor/prova-perfil.js`:** ampliat amb la suite 7 que verifica el bloqueig progressiu a `0 ⭐` i el desbloqueig per estrelles.

### Corregit
- **`admin/index.html` (`Activitat → Sessions`):** aplicat `.kpis-5` a `filaKpis(items, 5)` perquè els 5 quadres KPI (`Sessions`, `Temps total`, `Durada mitjana`, `Nens únics`, `Accions`) surtin alineats en una sola fila.

## 2.64.0 · 2026-11-23

### Afegit
- **Motor compartit de laboratoris visuals (`assets/bonanota-visuals.js`, `BonaNotaVisuals`):** xassís lleuger sense dependències que injecta la targeta llançadora a `inici()`, les fitxes inline amb auto-alçada (`BONANOTA_VISUAL_RESIZE`, zero doble scroll) a `fitxa()`, el botó contextual («🧪 Obre laboratori visual») a `joc()` i el modal a pantalla completa (`>= 48px` + `Escape`). Inclou aïllament per alumne (`uid` a `localStorage`), premi únic de `+10 ⭐` amb idempotència server-side via RPC `bn_visual_premi` i animació d'estrelles volant + pujada del marcador (`#bnVisualModalPunts` i `#punts`).
- **Suport natiu opcional a `motor/` (`motor/build.py` i `motor/plantilla-estudi-interactiu.html`):** qualsevol món que defineixi `ASSIG.visual` a `motor/dades/<mon>.js` rep automàticament el motor en regenerar amb `python3 motor/tot.py`, sense alterar els mons que no en porten.
- **Laboratoris visuals en producció:** **La Geosfera** (`visuals/geosfera.html`, 6 fitxes interactives amb Mode Duel de Mohs) i **Els nombres enters** (`visuals/enters.html`, 6 fitxes interactives amb termòmetre, recta ℤ, talons/factures, màquina dels signes, PA·MU·SU i potències).
- **Documentació de laboratoris visuals:** `docs/motor-bonanota-visuals.md`, `docs/guia-disseny-bona-nota.md`, `docs/integrar-visual.md` i apartat dedicat al `README.md`.
- **Seguiment de laboratoris visuals al panell d'administració (`admin/index.html`):** badge `🧪 Lab (N)` i comptador d'alumnes premiats a la vista **Mons**, laboratoris completats a la fitxa del nen (**Nens**) i format clar `🧪 Lab <món> (+10 ⭐)` als registres de **Sessions / Activitat** (`LABS_MON` generat automàticament per `motor/tot.py`).

## 2.63.0 · 2026-11-20

### Afegit
- **Món 9 · Matemàtiques: Tema 3, els nombres enters** (`matematiques/enters`, `motor/dades/enters.js`), fet a partir del pack de Bona Nota del llibre de 1r d'ESO (Barcanova, unitat 3, pàg. 66-83): 7 temes en 4 blocs (un per secció del llibre), 62 preguntes de test, 13 obertes i 9 jocs (dues figures de la recta numèrica, classificar, ordenar, parelles, PA · MU · SU i 🔍 Troba l'error amb 6 exercicis). Boss «El Rei Sota Zero», il·lustració `motor/ilu/enters.svg`, sprite `termometre` per al rànquing i les 3 peces del xat (70-72) aplicades a Supabase.

## 2.62.0 · 2026-11-20

### Afegit
- **GSAP 3.13 en local (`lib/gsap/`):** nucli + `MotionPathPlugin`, `SplitText`, `Physics2DPlugin` i `CustomEase` (`110,7 KB` / `45,1 KB` gzip, sense CDN), desats a la memòria de `sw.js` i amb càrrega diferida només en entrar al Boss (`carregaGsap()`). Referència del Laboratori arxivada a `docs/referencia/laboratori-boss.html`.
- **Catàleg de peces del Boss (`BOSS_PECES_CAT`) i selecció determinista (`bossPeces()`):** 3 peces × 3 opcions (`tret`: `estrella | rosa | llapis`; `atac`: `embat | taca | ensurt`; `mort`: `pixels | goma | esvaeix`). El motor tria automàticament segons `fx`, matèria i `spr` (sense atzar); Comarques fixa `tret:"rosa"`.
- **Vistes prèvies sense guardar ni sumar ⭐:** `?demoCombat=1` (combat en viu) i `?demoBoss=1&tret=…&atac=…&mort=…`.
- Validació de peces a `motor/revisa-mon.js` (falla si alguna peça no és al catàleg i mostra les peces triades per a cada món) i captura de `?demoCombat=1` a `motor/prova-visual.js`.

### Canviat
- **Combat Pro del Boss (`motor/plantilla-estudi-interactiu.html`):** projectils corbats amb estela reciclada, aturada d'impacte (`70 ms` / `150 ms` al crític), flaix blanc (`.wh`), aixafar i estirar, retrocés, número d'encert en positiu (`+12`, `+18!`), barra de vida animada amb `transform` (`xPercent`), atacs amb anticipació (`embat`, `taca`, `ensurt`), cor partit en dues meitats, doble batec a l'últim cor i entrada en memòria. Tots els sons pels busos `SB`/`BG` del motor; zero animacions en mode suau i `prefers-reduced-motion`.
- **Celebració D a pantalla completa (`bossFesta()`):** seqüència GSAP escrita amb etiquetes (`cop`, `agonia`, `trenca` amb càmera lenta i peça `mort`, `boti` de 20 estrelles, `segell` amb la música pròpia del món, `recompte`, `cors` girant-se en estrelles i `medalla` amb canons de confeti del món).

## 2.61.0 · 2026-11-20

### Afegit
- **Pàgina pròpia de «món no trobat» (`404.html`):** autocontinguda a l'arrel amb totes les rutes absolutes (`/`), suport de 404 a `motor/local.py`, filtre `resp.ok` al service worker (`motor/sw-plantilla.js`) i prova `motor/prova-404.js`.

### Canviat
- **Celebració del Boss a pantalla completa en 5 fases** (`motor/plantilla-estudi-interactiu.html`): ocupa tot el viewport (`position: fixed`, per sobre dels menús i bloquejant l'scroll) amb els colors del món i animacions fluides amb `transform` i `opacity`: (1) KO amb flaix blanc, sacsejada, caiguda girant amb bot i pols; (2) rètol entrant des de lluny amb rebot, lletres una a una i brillantor + música del món; (3) estrelles volant en corba fins al marcador amb «pop» i so; (4) cors restants bategant i esclatant en `+1 ⭐` volant al marcador; (5) medalla `🏆 N` baixant girant amb rebot i pluja de confeti del món (`em`). Tocar en qualsevol moment tanca i torna a `#bossFi`; en mode suau o `prefers-reduced-motion` surt només la banda quieta.
- **Premi del Boss apujat a `+20 ⭐` + `+1 ⭐` per cada cor que queda (fins a `+23 ⭐`)** a la primera victòria del dia als 8 mons (les victòries següents del dia continuen donant `+0 ⭐`). Actualitzats `COM_GUANYAR` («boss +20 · +1 per cor»), `docs/PUNTUACIO.md`, `docs/BOSS-I-EFECTES.md` i `docs/MONS.md`.
- `motor/prova-visual.js` captura també les 5 fases de la celebració a 390 px (`?demoBoss=1&fase=1..5`).

## 2.60.2 · 2026-11-20

### Canviat
- **Resum final del Boss (`.boss-resum`):** les rondes amb dany mostren el signe `+` («+12», «+18», «+36»), els errors continuen mostrant «0» i la suma diu «Has fet +X de Y» (durant el combat, el dany que salta damunt del Boss continua amb `-`).

## 2.60.1 · 2026-11-20

### Corregit
- **Pantalla final del Boss (`#bossFi`):** l'sprite KO tombat (`.boss-spr.ko`) ja no es desplaça cap avall ni tapa el títol, ni al mòbil ni a l'ordinador.
- **Resum de rondes (`.boss-resum`):** només mostra les rondes jugades (sense buits «· —») i afegeix al final el rètol «🏁 KO a la ronda N» quan cau el Boss.

## 2.60.0 · 2026-11-20

### Canviat
- **Combat del Boss sense pregunta oberta** (`motor/plantilla-estudi-interactiu.html`): les 10 rondes són només de test i jocs (la ronda 6 passa a ser de classificació o test; les obertes de la pestanya «Obertes» no canvien).
- **COP CRÍTIC real (×1,5):** el número que surt en pantalla és sempre exactament el que es resta de la vida del Boss, amb la vida inicial recalculada (`90 %` del dany base) perquè el combat mantingui l'equilibri.
- **Sense errors, el Boss cau sempre:** si després de l'última ronda amb 0 cors perduts encara li quedava vida, salta un «⚡ COP FINAL!» que el tomba.

### Afegit
- **Resum de les 10 rondes a `#bossFi`:** franja amb icones (`✅` cop sencer · `⚡` crític · `½` mig cop · `❌` error), dany de cada ronda i suma total («Has tret X de Y») perquè el nen entengui per què ha guanyat o perdut.
- Comprovacions noves a `bnProvaBoss` (cap ronda oberta, tot bé guanya sempre inclòs el COP FINAL, dany mostrat = dany restat i resum final).

## 2.59.0 · 2026-11-20

### Afegit
- **El combat del Boss sobreviu a recarregar** (`motor/plantilla-estudi-interactiu.html`): a cada ronda es desa l'estat (ronda, vida, cors, rondes sortejades i hora d'inici) a l'aparell, amb una clau per món i per nom. En tornar a entrar surt «⚔️ Continua el combat (ronda X, vida Y/Z)» sense tornar a sortejar les preguntes; caduca al cap de 30 minuts o en canviar de dia.
- **Un combat abandonat i caducat es registra com a derrota** (`abandonat: 1` al registre).
- **Estrelles extra pels cors que queden en vèncer el Boss**: a la primera victòria del dia, `+10 ⭐` + `+1 ⭐` per cada cor que queda (fins a `+13 ⭐`), comptat a la font `boss`; les victòries següents del dia no sumen estrelles. Actualitzats `COM_GUANYAR` i `docs/PUNTUACIO.md`.
- **Celebració de victòria en 5 fases (~8,5-9 s)** per als 8 Bosses: cop final i KO, rètol del món amb música, recompte d'estrelles una a una amb so, conversió dels cors restants en estrelles extra i medalla `🏆 N` amb el total. Tocar en qualsevol moment tanca la festa; «🎬 Celebració» la repeteix sencera sense sumar res; en mode suau o `prefers-reduced-motion` surt només la banda quieta amb el resum.
- **Combat del Boss més viu i llegible al mòbil**: barra de vida de 36 px amb «👾 VIDA X / Y» a 14 px (sense «HP» enlloc) i tros blanc amb retard en rebre un cop, cors de 48 px (el que es perd esclata i l'últim batega), sprite del Boss a 140 px (visible sempre també en fase de fúria), sacsejada i espurnes en encertar, atac del Boss quan es falla, «⚡ COP CRÍTIC!» amb doble dany visual als 3 encerts seguits i «🔥 FASE DE FÚRIA» per sota del 30 % de vida (més vermell i més ràpid). Tot respecta `docs/BON-US.md` §6 i queda sense animacions en mode suau o `prefers-reduced-motion`.
- Prova automàtica `bnProvaBossCombat` i comprovacions ampliades a `bnProvaBoss` (+13 amb 3 cors, +11 amb 1 cor, +0 a la 2a victòria, zero «HP» al DOM).

## 2.58.3 · 2026-11-18

### Corregit
- **Tauler d'admin:** a la dreta de les pestanyes (Llista · Benestar · Missatges al nen, i les de totes les seccions) sortia una barra de desplaçament vertical que no servia per a res. Amb `overflow-x:auto` el navegador també posava `overflow-y:auto`, i el `margin-bottom:-1px` de les pestanyes feia la fila 1 px massa alta. Ara la fila té `overflow-y:hidden`, i `motor/prova-admin-ordre.js` ho comprova.

## 2.58.2 · 2026-11-18

### Corregit
- **«Etiqueta la versió» ja no s'atura si no pot crear una etiqueta.** A la 2.58.1 va fallar en la primera (`v2.25.0`): GitHub no deixa que el token de l'Action etiqueti commits on els fitxers de `.github/workflows/` són diferents dels d'ara (cal el permís `workflows`, que aquest token no pot tenir). Per això no es va crear cap etiqueta, tampoc la de la `v2.58.1`.
  - Ara va de la versió més nova a la més antiga, avisa de les que no pot crear sense aturar-se, i només falla si la versió actual es queda sense etiqueta.
  - Les etiquetes antigues que falten (`v2.25.0`, `v2.47.0`-`v2.58.0` i `v2.58.1`) s'han de posar a mà des d'un ordinador. Explicació a `docs/TRAMPES.md`.

## 2.58.1 · 2026-11-18

### Corregit
- **El número de versió té una sola font: la primera entrada del `CHANGELOG.md`** (fase 1 del pla `docs/superpowers/specs/2026-11-18-readme-changelog-motor-pla-mestre.md`). Abans, l'Action «Etiqueta la versió» llegia la capçalera del README, que s'havia de canviar a mà i s'havia quedat a la 2.46.1. Per això no s'havien creat les etiquetes de la `v2.47.0` a la `v2.58.0` (ni la `v2.25.0`).
  - `motor/tot.py` escriu el número a la capçalera del README, i el check «generat» falla si no s'ha executat.
  - `.github/workflows/etiqueta.yml` llegeix el `CHANGELOG.md`.
  - L'Action recorre l'historial de `main` i posa totes les etiquetes que falten des de la 2.9.0, al commit on va entrar cada versió. En fusionar aquesta versió, posa les 13 que faltaven (`v2.25.0` i `v2.47.0`-`v2.58.0`) i la `v2.58.1`. Té també un botó per llançar-la a mà (`workflow_dispatch`).
  - README §3 «Versions» amb el procés nou, en 3 passos.

## 2.58.0 · 2026-11-18

### Canviat
- **El tauler d'admin només baixa el que és nou** (fase 4 del pla `docs/superpowers/specs/2026-11-18-admin-ordre-paginacio-pla-mestre.md`):
  - `bn_admin_logs` (`supabase/bn_log.sql`) té un paràmetre nou, `p_des_id`: només torna les files amb un id més gran, és a dir, les que el tauler encara no té. La versió vella de 3 paràmetres s'esborra perquè PostgREST no hagi de triar entre dues.
  - En clicar «Mostra-les» o «Actualitza», el tauler demana només les files noves i les ajunta amb les que ja té (sense repetir-ne cap i retallades al període). La comprovació de novetats de cada minut també fa servir `p_des_id`.
  - **Cal aplicar `supabase/bn_log.sql` al SQL Editor de Supabase** (aplicat el 18/11/2026). Mentre no s'aplica, el tauler ho detecta (la funció amb `p_des_id` no existeix) i continua amb la baixada sencera, com fins ara.
- Prova nova `motor/prova-admin-logs-sql.js` (grup `sql`), i `motor/prova-admin-auto.js` prova la baixada incremental i el retorn a la sencera.

## 2.57.0 · 2026-11-18

### Canviat
- **Tauler d'admin més ordenat** (fase 3 del pla `docs/superpowers/specs/2026-11-18-admin-ordre-paginacio-pla-mestre.md`):
  - El menú passa a ser Inici · Nens · Mons · **Activitat** · Rànquing · **Xat**. «Sessions» es diu Activitat (pestanyes Sessions · Log per dia · Gràfics) i conserva l'adreça `?v=sessions`.
  - **El xat té secció pròpia** (`?v=xat`): la moderació és a un clic. Rànquing es queda amb Classificació i Reptes, i l'adreça vella `?v=ranquing&tab=xat` porta al Xat.
  - A Inici, les **Alertes** surten a dalt, abans del Control ràpid.
  - Fora el botó repetit «Log complet per dia» de la pestanya Sessions.
  - A la fitxa del món, la targeta es diu «Dificultat real d'aquest món».
  - La barra inferior del mòbil té 6 botons.
- Prova nova `motor/prova-admin-ordre.js`, i `motor/prova-admin-xat.js` va a la secció Xat.

## 2.56.0 · 2026-11-18

### Afegit
- **Paginació al tauler d'admin** (fase 2 del pla `docs/superpowers/specs/2026-11-18-admin-ordre-paginacio-pla-mestre.md`):
  - Totes les taules (`taula()`) van de 25 en 25, amb «Anterior · Pàgina 2 de 14 · Següent», «Files 26-50 de 340» i un selector de 25/50/100 que es desa al navegador. Les taules de menys de 25 files queden igual.
  - La cerca, l'ordenació i el CSV treballen amb totes les files. En cercar, ordenar o canviar un filtre o el període es torna a la pàgina 1; en actualitzar o tornar d'una fitxa, la pàgina es manté.
  - El **log per dia ja no talla a 500 accions**: 7 dies per pàgina («Dies més recents / Dies més antics») i, dins de cada dia, 50 accions amb «Mostra'n 50 més». La vista Taula del log tampoc no talla a 1.500.
  - Les alertes d'Inici van de 10 en 10, amb les «malament» primer.
- Prova nova `motor/prova-admin-pagines.js` (al grup `interficie` i a la revisió de GitHub).

## 2.55.0 · 2026-11-18

### Canviat
- **Tauler d'admin sense pantallasso** (fase 1 del pla `docs/superpowers/specs/2026-11-18-admin-ordre-paginacio-pla-mestre.md`):
  - La pantalla ja no es repinta sola cada 30 s. Cada minut, i en tornar a la pestanya, només es comprova en silenci si hi ha accions noves (les 50 últimes, no tot el registre).
  - Si n'hi ha, surt l'avís «N novetats · Mostra-les» a la capçalera, i a Inici les 6 xifres canvien al seu lloc.
  - En clicar «Mostra-les» o «Actualitza», o en canviar el període, la vista nova es prepara amagada i substitueix la vella d'una vegada: sense esquelets, sense que els gràfics desapareguin i amb l'scroll al mateix lloc (`repintaSuau`).
  - Una versió nova del web ja no recarrega el tauler: surt la banda «Hi ha una versió nova del tauler · Recarrega / Més tard».
- Prova nova `motor/prova-admin-auto.js` (al grup `interficie` i a la revisió de GitHub).

## 2.54.0 · 2026-11-18

### Afegit
- **Socials · El clima:** 3 mapes del temps més (5 en total), amb l'anticicló i la depressió en llocs diferents perquè no s'aprenguin de memòria: una borrasca de l'Atlàntic amb front càlid i fred, una llevantada a la costa i un anticicló d'hivern amb boira a l'Anoia. Els fronts es dibuixen amb `svgFront` (semicercles vermells o triangles blaus).
- **Socials · Les comarques:** al mapa de cada fitxa de demarcació, tocar una comarca (al mapa o a la llista) l'il·lumina als dos llocs i en diu el nom i la capital (`mpDemLlum`). Tornar-la a tocar l'apaga.

## 2.53.0 · 2026-11-18

### Afegit
- **Socials · El clima:**
  - 5 jocs de frases amb buits (atmosfera, elements i factors, pressió i mapes del temps, canvi climàtic i l'Anoia), amb el perquè de cada error.
  - **«Calcula amb el climograma»** (generador `climograma` a `motor/eines/clima.js`, sobre el taller de mates): un climograma nou cada vegada, i es calcula el mes més calorós, l'amplitud tèrmica, la temperatura mitjana, la precipitació total, els mesos secs (P < 2·T) i el tipus de clima. Amb pistes en 3 graons i el gràfic marcat.
  - **«Construeix el climograma»**: es toca la graella per posar les barres i la línia a partir d'una taula (Igualada i una ciutat de muntanya).
  - **«Compara dos climogrames»** (Girona i Igualada) i **2 mapes del temps** (anticicló, depressió, isòbares i front fred).
  - Esquemes a la teoria (temps o clima, les capes de l'atmosfera, elements i factors, anticicló i depressió, efecte d'hivernacle). Jocs agrupats i «Practica-ho com a classe» als 10 temes.
- **Socials · Les comarques:**
  - **El mapa a cada fitxa de demarcació**: enquadrat, amb les comarques numerades i la llista de capitals.
  - 3 jocs de frases amb buits: «Escriu la capital», «De quina demarcació és?» i «Els paranys».
  - Esquemes (capses dins de capses, les 4 demarcacions, regalades i paranys), jocs agrupats i «Practica-ho com a classe» als 7 temes.
- **Plantilla:** `T[i].esquema` accepta `{fn:"nomFuncio"}`, una funció de les dades que torna l'HTML de l'esquema (per exemple, un mapa).
- `prova-generadors.js` comprova el generador `climograma` (màxim i mínim únics, mitjana exacta i càlculs).

## 2.52.0 · 2026-11-17

### Afegit
- **Castellano · activitats en castellà** (`motor/eines/ui-es.js`, nou): dins del món, els textos del motor passen al castellà a les activitats, els jocs, el test, l'inici i «Com vaig». Per exemple: «Toca la palabra que falta», «❌ No es esta», «Exámenes». El menú i la capçalera es queden iguals a tots els mons. Prova nova `motor/prova-ui-es.js` (també a la CI).
- **Castellano · «¿Catalán o castellano?»:** 12 frases amb les interferències típiques (el diente, la costumbre, el postre, la señal, el olor, el calor, Marta sin artículo, los lápices, cumplir años, aprobado…), cadascuna amb el perquè.
- **Castellano · «Pinta las palabras»:** determinantes, concreto o abstracto, masculino o femenino, i «Las 5 W» d'una entradilla.
- **Castellano · jocs nous:**
  - «Escucha y puntúa» (¿…? ¡…! amb la veu castellana) i «Puntúa el texto» (cartes i textos amb comes, ; i :);
  - «¿Qué género es este texto?» (8 fragments) i «Busca en el diccionario» (forma d'entrada i acepcions);
  - «¿Qué falla en el texto?» (adecuación, coherencia, cohesión) i «¿Con b o con v?»;
  - «¿Fiable o clickbait?» i «Una palabra, dos significados» (polisèmia).
- **Revisor (`motor/revisa-mon.js`):** avisa si dos jocs tenen el mateix id.
- **Castellano · esquemes a la teoria** a 8 temes, i «Practícalo como en clase» als 14 temes que tenen un joc per practicar.
- **Castellano · el perquè de cada error** (`per`) a les frases de triar, `clau` i 4 frases de regla convertides en frases d'ús (mantenen el repàs).

### Corregit
- «Pinta les paraules»: «mal pintades» (abans sortia «mal pintadas» en català).

## 2.51.0 · 2026-11-17

### Afegit
- **Català · joc nou «Pinta les paraules»** (`motor/eines/marca-llengua.js`, genèric per als mons de llengua): el nen tria un color i pinta cada paraula. Al Tema 2 n'hi ha 3: les peces del SN (especificador, nucli i complement), propi o comú, i masculí o femení.
- **Català · puntuació en context:**
  - «Puntua el text»: 8 textos amb tots els signes buits.
  - «🔊 Escolta i puntua»: 10 frases que es poden escoltar abans de respondre, amb el camp de joc nou `escoltaAbans`.
- **Català · literatura amb fragments:** «Quin gènere és aquest text?», 9 fragments (poesia lírica i èpica, narrativa, teatre, assaig, rondalla, cançó popular i refrany) que es poden escoltar.
- **Català · esquemes a la teoria** (`T[i].esquema`): el SN pintat, propi o comú, la taula de gènere i nombre, porta tancada o entreoberta i vers, prosa o diàleg. També «Practica-ho com a classe» a 7 temes.
- **Català · el perquè de cada error** (`per`) a 62 de les 71 frases de triar, la paraula pista (`clau`) i 3 frases de regla convertides en frases d'ús (mantenen el repàs).
- Guia nova `docs/MON-LLENGUA.md`.

### Canviat
- **Frases amb buits:** les fitxes del banc es comparen exactes («?» no és «!», ni «Demà» és «demà»). Les respostes escrites continuen sense tenir en compte les majúscules ni el punt final.

## 2.50.0 · 2026-11-17

### Afegit
- **Tauler · Log complet per dia plegable** (`admin/index.html`):
  - Cada dia es plega i es desplega tocant-ne la capçalera.
  - Per defecte, només el dia més recent surt obert, i els altres ensenyen només el resum («Qui ha entrat», temps i accions).
  - Botons «Desplega-ho tot» i «Plega-ho tot». Amb un dia filtrat, aquell dia surt sempre obert.
  - Prova a `motor/prova-admin-alta.js`.

## 2.49.0 · 2026-11-17

### Canviat
- **Capçalera dels mons més clara** (`motor/plantilla-estudi-interactiu.html`, a tots els mons):
  - A l'ordinador, el menú (⟵ Mons │ Inici · Temes · Jocs · Obertes · Com vaig) va centrat.
  - El títol puja a 22 px i el nom a 16 px, amb l'avatar arcade si el nen n'ha triat un.
  - El curs surt en una etiqueta (**1r ESO**).
- **Al mòbil, el títol i el nom tornen a veure's:** abans, a 360 px, hi havia 9 px per al títol i ara n'hi ha 149. Les estrelles queden en «⭐ 666»: el nivell i les superestrelles surten en tocar-les.
- **El so en un sol botó 🔊**, amb un panell per a la música, el silenci i el volum, que es tanca tocant fora o amb Escape.
- **Contrast del menú:** el text és blanc, sobre una banda fosca translúcida. Abans, el text blau clar quedava entre 1,4 i 2,2 de contrast sobre la punta clara dels degradats; ara arriba a 4,5 o més als 8 mons.
- A l'ordinador, en baixar la pàgina, la capçalera s'encongeix.
- `motor/prova-visual.js` comprova ara que el títol, el nom i el curs es veuen a 360, 390 i 430 px, i que a 1400 px el menú està centrat i té prou contrast.

## 2.48.0 · 2026-11-17

### Afegit
- **Taller de mates visual** (`motor/eines/vistes-mates.js`, nou; `motor/eines/exercicis-mates.js`): el dibuix de cada pas marca on cal mirar.
  - A l'escala: la fila que toca, la tira de primers i com es prova el primer.
  - A la divisió llarga: el nombre que es divideix, el que es resta, la xifra que baixa (↓) i el quocient.
  - Al MCM i el MCD: una taula de potències alineada per columnes, amb les comunes en verd.
  - Als criteris: les xifres que manen.
  - En fallar, el dibuix també ho marca.
- **💡 Pistes en 3 graons**: una pregunta (no treu l'estrella), la marca al dibuix i mig resultat.
- **👀 Mira pas a pas** («pensa-hi tu» i després «mostra la resposta») i botó «✍️ Fes aquest mateix tu».
- **Ponts** del taller a les granotes i les rajoles (amb els mateixos números, d'anada i tornada), i de les granotes i les rajoles a la Fitxa 5.
- **Teoria amb un exemple dibuixat** (`T[i].vista`) a 5 temes de Divisibilitat.
- Guia nova `docs/MON-MATES.md` i prova nova `motor/prova-vistes-mates.js` (també a la CI). La prova del món ara juga cada fitxa amb un error a cada pas.

### Canviat
- Pantalla compacta: passos fets plegats, barra de passos, «Comprova» dins del teclat, i a partir del 2n pas la pantalla es col·loca al dibuix. A 360 px hi cap tot als nivells 🟢 i 🟡.
- Les potències només ofereixen els primers que hi surten (i el 2, el 3 i el 5).
- Granotes: recta més ampla, que es pot lliscar, amb números més grans. Rajoles: el terra ja surt amb la quadrícula abans de triar.

## 2.47.0 · 2026-11-17

### Afegit
- **Veu bilingüe al món d'Anglès** (`motor/plantilla-estudi-interactiu.html`, camp `ASSIG.veuContingut`): a la fitxa, les targetes, el test i les obertes, el que és en anglès sona amb veu anglesa (més a poc a poc) i les explicacions, amb veu catalana. Abans tot sonava en català, també «She's got curly hair.». Si l'aparell no té veu anglesa, avisa un cop. Prova nova `motor/prova-veu.js` (també a la CI).
- **Frases amb buits que s'expliquen**: el buit mostra quantes paraules hi van, «🔎 Hi falta» (`falta`), la paraula pista subratllada (`clau`), «🗣️ Què vol dir?» abans de respondre, el perquè de cada opció falsa (`per`) en fallar, 🔊 a l'explicació i, als buits múltiples, es pot triar quin buit s'omple.
- Tema 2 d'Anglès: 46 frases amb el perquè dels errors, paraules clau a les de temps verbals, «Hi falta» a les de gramàtica, dues traduccions arreglades i el joc «I really like…» de fàcil a difícil.

## 2.46.1 · 2026-11-17

### Canviat
- Al tauler (`admin/index.html` · g33), el món nou surt amb el nom **Geosfera** (abans «Bio i Geo (geosfera)», que es confonia amb el Bloc 1 de Bio i Geo) i amb una etiqueta taronja en lloc de grisa.

## 2.46.0 · 2026-11-17

### Afegit
- **Món 8 · Biologia i Geologia: Geosfera** (`bio-i-geo/geosfera`, `motor/dades/geosfera.js` · g32), fet amb les diapositives, l'esquema de 4 fulls, l'examen i el full de respostes del tema:
  - 16 temes en 4 blocs (la Terra per dins, roques i minerals, la força de dins i la força de fora), 129 preguntes de test (17 ⚡ difícils) i 16 preguntes obertes, entre elles la de l'examen sobre la força de dins i la de fora.
  - 16 jocs: el viatge al centre de la Terra, el cicle de les roques, l'escala de Mohs, les quatre fases, propietats i minerals famosos, mineral o no, tipus de roques, mètodes directes o indirectes, límits de plaques, força de dins o de fora, meteorització, tres dibuixos per llegir (tall de la Terra, fletxes del cicle i límits de plaques) i «Troba l'error del geòleg».
  - Boss **El Gegant de Magma** amb sprite i melodia propis i el rètol `MAGMA REFREDAT!`.
  - Il·lustració animada a la portada (`motor/ilu/geosfera.svg`), sprite `volca` (`sprites.js`), color propi al tauler (`admin/index.html`) i 3 peces d'estudi al xat (`la geosfera`, `el cicle de les roques`, `l'escala de Mohs`).
  - Les dades dubtoses de les diapositives (Kola, Lehmann i la diapositiva 6) no es pregunten i surten com a «pregunta-ho al profe».
- **Icona central pròpia a la celebració del Boss** (`motor/plantilla-estudi-interactiu.html`): el camp opcional `ASSIG.boss.ic` canvia la icona de l'efecte (la rosa d'`explosio`, per exemple), també a la banda del mode suau.

### Canviat
- `supabase/bn_control.sql` accepta `geosfera` com a món vàlid per tancar-lo i obrir-lo des del tauler, i `supabase/bn_xat.sql` afegeix les peces `67`–`69`.

## 2.45.0 · 2026-11-13

### Afegit
- **Gràfic «Evolució de les notes» ampliat, amb pantalla completa, línies d'aprovat i filtres de notes** (`admin/index.html`, `motor/prova-admin-evolucio.js` · g31):
  - Mida en línia més gran (`.cv.cv-evo`, `360 px` en escriptori / `300 px` al mòbil) tant a `Sessions → Activitat` (`#gEvo`) com a `Mons → Fitxa del món → Resum` (`#gMonEvo`).
  - Botó **«Pantalla completa»** que obre `<dialog id="evoDlg">` gran (~`96vw × 90vh`) tancable amb `Esc`, clic a fora o botó `Tanca`, amb els filtres sincronitzats en temps real amb la targeta.
  - Línies horitzontals discontínues de referència dibuixades al gràfic (`evoLlindars`): **50%** i **70% aprovat**.
  - Filtres ràpids per concentrar el gràfic en un sol tipus de notes (`Totes`, `Bones (≥ 70%)`, `Fluixes (< 70%)` i `Dolentes (< 50%)`) amagant automàticament els alumnes sense coincidències i mostrant un comptador de nens i notes.

## 2.44.0 · 2026-11-13

### Afegit
- **Horari diferent de cap de setmana (dissabtes i diumenges) per tancar i obrir els mons** (`supabase/bn_control.sql`, `admin/index.html`, `index.html`, `motor/plantilla-estudi-interactiu.html`, `motor/prova-control-sql.js`, `motor/prova-admin-xat.js`, `motor/prova-xat.js` · g29):
  - A `Configuració → Horaris` s'afegeix l'interruptor **«Horari diferent el cap de setmana (ds i dg)»** (`#xcMonsCap`) i les hores editables `#xcMonsCapTancaH` → `#xcMonsCapObreH` (per defecte `23:00 → 09:00`), amb etiqueta clara `dl–dv` per a l'horari d'entre setmana.
  - `bn_priv.xat_horari_cfg()`, `bn_priv.mons_en_horari_tancat()`, `public.bn_estat_web()` i `public.bn_admin_control()` guarden i avaluen `mons_cap_actiu`, `mons_cap_tanca_h` i `mons_cap_obre_h` (hora de Madrid, `isodow` 6 i 7), i tant la portada (`horariMonsPortada()`) com els 7 mons (`horariMonsSrv()`) i el tauler (`monsHorariEfectiu()`) apliquen l'horari corresponent cada dia automàticament.

## 2.43.0 · 2026-11-12

### Afegit
- **Celebracions audiovisuals pròpies per als 7 Bosses i sistema modular de variants per a nous mons** (`motor/plantilla-estudi-interactiu.html`, `motor/dades/*.js`, `docs/BOSS-I-EFECTES.md`, `README.md`, `docs/MONS.md` · g27):
  - Els 7 Bosses tenen ara cadascun un **sprite pixel-art 16×16 propi** (`drac`, `cometa`, `borrasca`, `gegant`, `signes`, `faltas`, `fantasma`), una **celebració amb motion temàtic** (`explosio`, `orbites`, `tempesta`, `blocs`, `espiral`, `esborra`, `focus`) i una **fanfara musical WebAudio (~4 s)** (`epica`, `cosmos` *Zarathustra*, `primavera` Vivaldi, `chiptune` 8-bit, `alegria` Beethoven, `toreador` Bizet, `estrena` Hollywood), respectant `SUAU` / `prefers-reduced-motion`, `VOL === 0` i el topall diari de `+10 ⭐`.
  - Medalla `🏆 N` a `.boss-carta`, botó `🎬 Celebració` a `#bossFi`, paràmetre `?demoBoss=1` per provar qualsevol Boss en 1 clic sense desar res, suport per definir `pix` 16×16 i `notes` WebAudio directament a `motor/dades/<nou>.js` sense tocar el motor, prova `bnProvaBossFesta` i guia completa a `docs/BOSS-I-EFECTES.md`.
- **Tancament i reobertura automàtica a la nit també dins dels 7 mons** (`motor/plantilla-estudi-interactiu.html`, `docs/BON-US.md` · g27):
  - `horariMonsSrv()`, `esMonsTancatsNit()` i `actualitzaTancamentMon()` apliquen l'horari nocturn propi (`mons_tanca_h` → `mons_obre_h`, p. ex. `22:00 → 08:00` quan `tanca_mons` és actiu) dins de cada món (`🌙 Hora de descansar!`), buidant el temps pendent en tancar i reobrint sol a l'hora d'obertura sense alterar `bn_mons_tancats` manual.

## 2.42.0 · 2026-11-12

### Afegit
- **Horari nocturn propi i editable per tancar i obrir tots els mons (`22:00 → 08:00`)** (`supabase/bn_control.sql`, `admin/index.html`, `index.html`, `motor/prova-control-sql.js`, `motor/prova-admin-xat.js`, `motor/prova-xat.js` · g26):
  - `bn_priv.xat_horari_cfg()`, `public.bn_estat_web()` i `public.bn_admin_control()` (desplegats a `agippwtqvhpxdockuigl`) afegeixen `mons_tanca_h` (`'22:00'`), `mons_obre_h` (`'08:00'`), `mons_tanca_min` (`1320`) i `mons_obre_min` (`480`), avaluant `mons_tancats_nit` amb el seu propi horari encara que l'horari del xat tingui una altra franja o estigui desactivat.
  - A `Configuració → Horaris` s'afegeix la fila editable `Tanca / Obre dels mons` (`#xcMonsTancaH` → `#xcMonsObreH`, horitzontal i independent del xat), i a la portada (`index.html`) tots els mons s'apaguen automàticament a l'hora configurada (`🌙 DESCANS`, `🌙 FINS HH:MM`, `#avisNitPortada` i avís en clicar) i es tornen a obrir sols a l'hora d'obertura sense trepitjar els tancaments manuals.
  - A `Inici → Alertes` les alertes col·lectives mostren ara l'etiqueta clara `👥 Tot el grup` en lloc de `Colla`.
- **Dues festes noves al rànquing públic (5 tocs): `🚀 GRAVETAT ZERO!` i `🐉 FOC DE DRAC!`** (`index.html`, `motor/prova-xat.js` · g26):
  - `FESTES` passa de 3 a 5 celebracions musicals en WebAudio i motion: vals espacial *El Danubi blau* (Strauss) amb òrbites ingràvides i fanfara heroica amb vol del Drac, roses i flames.

## 2.41.0 · 2026-11-12

### Afegit
- **Taula detallada de preguntes confuses («🤔 Pregunta confusa?») amb món, tema, activitat d'origen, pregunta i nen** (`supabase/bn_admin_dificultat.sql`, `admin/index.html`, `motor/prova-dificultat-sql.js`, `motor/prova-admin-dificultat.js` · g25):
  - `public.bn_admin_dificultat(...)` (desplegada a `agippwtqvhpxdockuigl`) incorpora ara `dubtes_detall` per pregunta i `dubtes_llista` ordenat cronològicament amb el nen (`nom`, `k`), el motiu (`enunciat`, `resposta`, `pista`), si la resposta va ser encertada (`ok`), el `ts` i l'origen exacte (`'test' | 'repas' | 'examen' | 'examen-real'`, llegit de `detall->>'on'` o inferit per sessió ±30 min).
  - Nova targeta i taula directa `#tDifDubBox` (6 columnes a `Mons → Dificultat real`, 5 a `Fitxa del món → Domini i errors`, i mode dedicat `🤔 Dubtes`) que mostra d'un cop d'ull el món, el tema, on ha sorgit, l'enunciat amb la resposta correcta, l'alumne (amb enllaç a la seva fitxa) i el motiu.
- **Pestanya «Nens → Missatges al nen» amb catàleg complet de Bon Ús i Benestar** (`admin/index.html`, `motor/prova-admin-benestar.js` · g25):
  - Nova sub-pestanya `?v=nens&tab=missatges` (amb accés directe des de `Benestar` i `Configuració → Horaris`) que mostra les 13 vistes prèvies literals dels missatges que pot veure un alumne (horari de nit, descansos de 25 min, avís de 60/120 min, pla diari i vigília, ànims i escut d'error, tancaments de xat/rànquing/mons), amb les xifres reals configurades, explicant **quan surten**, **per què** i què queda 100 % privat als adults.
- **Interruptor «Tanca també els mons a la nit» a `Configuració → Horaris`** (`supabase/bn_control.sql`, `admin/index.html`, `motor/prova-control-sql.js`, `motor/prova-admin-xat.js` · g25):
  - Nou paràmetre `horari.tanca_mons` (i `mons_tancats_nit` calculat segons hora de Madrid a `bn_estat_web()` i `bn_admin_control()`, desplegats a `agippwtqvhpxdockuigl`) i interruptor `#xcTancaMons` a `Configuració → Horaris` i indicador a `Inici → Control ràpid`.

## 2.40.0 · 2026-11-12

### Afegit
- **Full d'examen d'1 pàgina A4 per a l'alumne des de la Fitxa del nen** (`admin/index.html`, `motor/prova-admin-fitxa.js` · g24):
  - Nou botó `Full d'examen (1 pàg.)` (`#btFullExamen`) a la capçalera de `?v=nens&id=<nen>` (operatiu també en `?demo` sense cap crida a Supabase): obre el selector de món `#feMon` (preseleccionant el món amb data d'examen propera o amb més activitat) i descarrega `full-examen-<nen>-<món>-<data>.html` maquetat en **1 sola pàgina A4** (`@page { size: A4 portrait }`) amb to amable per a l'alumne i zero dades d'admin/benestar: 🎯 preguntes fallades (amb la resposta correcta en verd i avís d'opció parany), 📚 temes per repassar, ✍️ idees clau d'obertes / Taller de mates i 💡 3 passos tranquils abans de l'examen.
- **Agregació d'avisos «🤔 Pregunta confusa?» (`dubte`) i filtre específic al tauler d'administració** (`supabase/bn_admin_dificultat.sql`, `admin/index.html`, `motor/prova-dificultat-sql.js`, `motor/prova-admin-dificultat.js` · g24):
  - `public.bn_admin_dificultat(...)` (desplegada a `agippwtqvhpxdockuigl`) agrega els events `'dubte'` per `(assig, qid)` amb el recompte per motiu (`enunciat`, `resposta`, `pista`), el nombre de nens diferents (`dubtes_nens`), `'amb_dubtes'` al resum i `full outer join` perquè també hi surtin preguntes marcades confuses amb `< 8` o `0` respostes de test.
  - Nou filtre `🤔 Dubtes` a `Mons → Dificultat real` i `Fitxa del món → Domini i errors`, pastilla `🤔 N` amb desglossament dels motius al `title` (mantenint 6 columnes `≤ 8`), i visualització + filtre `Preguntes confuses` a `Sessions` i `Log complet per dia`.
- **Comparativa `fitxer vs real` i descàrrega d'1 clic de `motor/dificultat.json` proposat** (`admin/index.html`, `motor/prova-admin-dificultat.js` · g24):
  - Cada fila de `Dificultat real` mostra explícitament el contrast entre `motor/dificultat.json` i les dades reals (`fitxer: ⚡ difícil / normal · real: ⚡ difícil / normal / fàcil / pendent`).
  - Nou botó `⚡ Proposa dificultat.json` (`#btProposaDif`) que genera i descarrega en 1 clic el fitxer `dificultat.json` actualitzat aplicant les propostes `+afegir` (`< 55 %`) i `−revisar` (`≥ 75 %`).

## 2.39.0 · 2026-11-12

### Afegit
- **Pastilles d'errors per repassar avui (`🧠 X per repassar`) i de pròxim examen (`📅 Examen …`) a les targetes de la portada** (`index.html`, `motor/tot.py`, `supabase/bn_control.sql`, `motor/prova-control-sql.js`, `motor/prova-xat.js` · g23):
  - Cada targeta `.as` de la portada mostra ara al jugador actiu (fora del mode `?tast=1` i si el món està obert i no reiniciat) quants errors del repàs espaiat (`S.rep` amb `prox <= avui`) li toquen avui (`🧠 X per repassar`) i la data del proper examen (`📅 Examen avui!`, `📅 Examen demà!` o `📅 Examen dj. 19/11`), combinant les dates oficials de `bn_priv.examens` (servides sense cap dada personal a `public.bn_estat_web().examens` via `bn_priv.examens_propers()`, desplegada a `agippwtqvhpxdockuigl`) i els avisos «Demà tinc examen» marcats pel nen (`S.vigilia_dies`).
- **Botonet discret «🤔 Pregunta confusa?» després de respondre una pregunta** (`motor/plantilla-estudi-interactiu.html`, `supabase/bn_bon_us.sql`, `motor/prova-bon-us-sql.js` · g23):
  - Als tests, al repàs, a l'Examen sorpresa i a la revisió de l'Examen de veritat apareix un botó discret `🤔 Pregunta confusa?` amb **3 motius tancats** (`enunciat`, `resposta`, `pista`, zero text lliure), **topall de 2 avisos al dia per món** (`diaEst().dub`), 0 ⭐ de recompensa i amagat en mode tast anònim (`?tast=1`), enregistrat com a event `'dubte'` a `public.bn_log` (`bn_log_event_check` ampliat i desplegat a `agippwtqvhpxdockuigl`).
- **Export de la dificultat actual (`"dif": 1 | 3`) a `admin/preguntes.json`** (`motor/tot.py` · g23): `motor/tot.py` incorpora el valor de `motor/dificultat.json` a cada entrada d'`admin/preguntes.json` per permetre comparar-lo amb la dificultat real al tauler d'administració.

### Eliminat
- **Targeta «🔒 PRÒXIMAMENT» al final de la portada** (`index.html`, `motor/prova-xat.js` · g23): s'elimina la casella buida `.prox` que, amb l'ordre invers dels mons (`MÓN 7` → `MÓN 1`), quedava a sota del `MÓN 1`.

## 2.38.0 · 2026-11-12

### Afegit
- **Configuració del rànquing públic (`XX primers` i opcions de visibilitat) al panell d'administració i a Supabase** (`supabase/bn_control.sql`, `admin/index.html`, `index.html`, `motor/prova-control-sql.js`, `motor/prova-admin-alta.js`, `motor/prova-xat.js` · g22):
  - **`⚙ Configuració → Rànquing` (`?v=config&tab=ranquing`)** i drecera directa des de `Rànquing → Classificació` (`#btRkAjusta` + pastilla `#rkTopPill`): permet obrir o posar en pausa el rànquing públic (`actiu`), escollir quants jugadors surten a la taula pública (`top`: de `3` a `100`, per defecte `Top 10`, amb dreceres `Top 3`, `Top 5`, `Top 10`, `Top 15`, `Top 25`, `Tots`), decidir si un nen fora del tall veu la seva pròpia fila sota `···` (`mostrar_propia`), triar quina pestanya s'obre primer (`pestanya_inicial`), activar o amagar qualsevol pestanya (`punts`, `setmana`, `remuntada`, `dies`, `nivell`), i ajustar tant la «🌍 Meta de la colla» (`mostra_meta`, `meta_estrelles`, `meta_pct`) com els «🏆 Premis de la colla» (`mostra_premis`), amb botó de restauració als valors inicials.
  - **Persistència validada a Supabase (`bn_priv.config`, clau `'ranquing'`)**: noves funcions privades `bn_priv.ranquing_normalitza` i `bn_priv.ranquing_cfg()` a `bn_control.sql` (desplegades a `agippwtqvhpxdockuigl`), integrades a `public.bn_estat_web().ranquing` i `public.bn_admin_control(...)`.

### Canviat
- **Pestanya «🧠 Remuntada» del rànquing per errors recuperats al repàs espaiat** (`supabase/bn_ranking_remuntada.sql`, `index.html`, `motor/prova-bon-us-sql.js`, `motor/prova-xat.js`, `docs/PUNTUACIO.md`, `docs/MONS.md` · g22):
  - `public.bn_ranking_remuntada()` (desplegada a `agippwtqvhpxdockuigl`) suma ara cada error encertat al repàs en els últims 7 dies (**+1 🧠** per encert de test `bones` o d'extensió `ext`: frases, mapa, taller, troba l'error… amb topall de 20 per sessió) més **+2 🧠 extra** per cada error que arriba al 3r repàs i queda après per sempre (`apr`), mantenint intactes les capses `[0, 3, 7]` del motor perquè el rànquing reflecteixi l'esforç des del primer dia de la setmana d'estudi.
  - Textos de la pestanya `Remuntada` i del premi *Remuntada de la setmana* a `index.html` ajustats a `errors recuperats` / `Repàs` i missatge específic a «La teva posició» quan encara no hi ha repassos fets.

## 2.37.0 · 2026-11-12

### Afegit
- **Alertes plegables amb filtres a Inici i configuració editable de llindars (`Malament` / `Avís` / `Informatiu` / `Desactivat`) a Supabase** (`admin/index.html`, `supabase/bn_control.sql`, `supabase/bn_admin_tauler.sql`, `supabase/bn_admin_benestar.sql`, `motor/prova-control-sql.js`, `motor/prova-admin-benestar-sql.js`, `motor/prova-admin-alta.js` · g21):
  - **`Inici → Alertes` (`#alertes`) plegable i filtrable**: capçalera amb botó de plegar/desplegar (`#btAlPlega`), resum de pastilles (`X malament`, `Y avís`, `Z informatiu`), obertura automàtica quan hi ha alguna alerta `malament` o `avís` i plegat automàtic quan no n'hi ha cap, drecera `⚙ Ajusta` (`#btAlAjusta`), 3 desplegables de filtre (`#fAlGrav` per defecte a `Malament i avís`, `#fAlTipus` i `#fAlAssig`) i resolució de l'enunciat real de `admin/preguntes.json` a les alertes de pregunta fallada.
  - **`⚙ Configuració → Llindars` (`?v=config&tab=llindars`) editable al servidor**: taula `#tLlindarsAl` per a les 6 regles d'`Alertes d'Inici` (`inactiu`, `encallat`, `baixa`, `rapid`, `pregunta`, `pendent`) i taula `#tLlindarsBen` per als 11 senyals de vigilància de `Benestar` (`marato_bloc`, `marato_dia`, `nit`, `salta_descans`, `pressa`, `repetir`, `frustracio_suspesos`, `frustracio_costa`, `enganxa`, `xat`, `inactiu`), on cada regla permet triar si compta com a **Malament** (vermell), **Avís** (groc), **Informatiu** (bé/context) o **Desactivat**, ajustar-ne els llindars numèrics i desar-ho o restaurar-ho als valors inicials (`#btDesaLlindars` / `#btResetLlindars`).
  - **Persistència validada a Supabase (`bn_priv.config`, clau `'llindars'`)**: noves funcions privades `bn_priv.llindars_normalitza` i `bn_priv.llindars_cfg()` a `bn_control.sql` (desplegades a `agippwtqvhpxdockuigl`), integrades dins `bn_admin_control`, `bn_admin_alertes` i `bn_admin_benestar` conservant intacta la vigília d'examen en blau.

### Canviat
- **Ordre invers dels mons: dels més nous als més antics (`MÓN 7` → `MÓN 1`)** (`motor/tot.py`, `motor/build.py`, `admin/index.html`, `motor/prova-admin-alta.js` · g21): la portada (`bonanota.net`), el desglossament d'estrelles dins de cada món (`MONS`) i el panell d'administració mostren ara primer els mons més recents (`Anglès`, `Català`, `Matemàtiques`, `Comarques`, `Castellano`, `Bio i Geo`, `Socials`), mantenint `motor/mons.json` en ordre cronològic perquè cada món nou afegit al final aparegui automàticament a dalt de tot.

## 2.36.0 · 2026-11-12

### Canviat
- **Panell d'administració — Fase 5: neteja final, 7 mons sempre visibles a Dificultat/Domini i documentació** (`admin/index.html`, `docs/ARQUITECTURA.md`, `README.md`, `docs/XAT.md`, `docs/BENESTAR.md`, `motor/prova-admin-dificultat.js`, `motor/prova-admin-alta.js` · g20):
  - **7 mons sempre visibles a `Mons → Dificultat real` i `Mons → Domini global`**: abans `htmlDificultat()` i `tDomini()` amagaven els mons que encara no tenien cap pregunta amb `≥ 8` respostes (o sense activitat en el període curt), de manera que a producció només sortien `Comarques`, `Català` i `Socials`; ara surten sempre els 7 mons de `ASSIGS`, mostrant a la capçalera i en desplegar si el món té preguntes vistes amb `< 8` respostes (amb botó d'1 clic cap a `Totes`) o si encara no té respostes de test/examen (indicant a `divisibilitat` que els exercicis generats són a `Fitxa del món → Taller`).
  - **Neteja final d'`admin/index.html`**: eliminats els últims estils i funcions heretats de l'antic Tauler que havien quedat sense ús (`gTipus`, `esqTauler`, `dataH`, `.seccio-t`, `.kpi.xok`, `.ctrl-hores*` i regles mòbils antigues `.xm-l`), mantenint intactes les 35 funcions RPC d'admin i afegint a `prova-admin-alta.js` la verificació automàtica de `≤ 8` columnes per taula i de zero desbordament mòbil a `Sessions + #panell`.
  - **Documentació actualitzada**: `docs/ARQUITECTURA.md`, `README.md`, `docs/XAT.md`, `docs/BENESTAR.md` i `docs/ESTAT.md` reflecteixen l'estructura definitiva dels 5 eixos + `Configuració` del panell d'administració.

## 2.35.0 · 2026-11-12

### Canviat
- **Panell d'administració — Fase 4: Rànquing i Xat compactats** (`admin/index.html`, `motor/prova-admin-xat.js` · g19):
  - **`Rànquing → Classificació` (`?v=ranquing`)**: 4 xifres clau sense subtítol (`Nens visibles`, `Nens amagats`, `Estrelles del període` via `bn_admin_fonts_dia` i `Missatges avui` via `bn_admin_xat_resum`), selector de vista (`Total`, `Per món` amb desplegable `#rkMon` i `Setmana`) alimentat per `bn_ranking_mons`, taula principal `#tRk` de 5 columnes (`Posició`, `Nen` clicable cap a la Fitxa, `Estrelles`, `Nivell` i interruptor `Visible` directe d'1 clic via `bn_admin_usuari` `'amaga'`) i bloc inferior `#rkAmagatsCard` / `#rkAmagats` amb els nens amagats i interruptor d'1 clic (`'mostra'`) per tornar-los a fer visibles.
  - **`Rànquing → Reptes` (`?v=ranquing&tab=reptes`)**: resum compacte de `Combos i repàs` i `Repàs i boss` amb KPIs sense subtítol i enllaços directes a la Fitxa de cada nen.
  - **`Rànquing → Xat` (`?v=ranquing&tab=xat`)**: capçalera amb interruptor directe `#xatModSw` per obrir/tancar el xat al moment, dreceres a `Catàleg` i `Horaris`, taula compacta `#tXMsgs` de 5 columnes (`Hora`, `Nen`, `Text`, `Estat` i `Silenciar`) adaptada sense cap desbordament al mòbil (`360`/`390`/`430 px`) i bloc de `Silenciats` amb botó per aixecar el silenci o silenciar ràpidament.

## 2.34.0 · 2026-11-12

### Afegit
- **Informe complet descarregable a la Fitxa del nen i Log complet per dia a Sessions (`/admin`)** (`admin/index.html`, `motor/prova-admin-fitxa.js`, `motor/prova-admin-alta.js` · g18):
  - **Informe complet de la Fitxa del nen (`?v=nens&id=<nen>`)**: nous botons `Informe HTML / PDF` (`#btInfHtml`, document visual autònom amb barra d'impressió/PDF `window.print()` i estils `@media print`) i `Informe .md` (`#btInfMd`, Markdown estructurat amb taules i cites) que carreguen automàticament sota demanda totes les dades de les 4 pestanyes (`Resum i estrelles`, `Aprenentatge` amb domini per tema, preguntes fallades, combos/repàs/boss, errors del Taller de mates i respostes obertes amb el text íntegre escrit, `Sessions i benestar` amb cronologia detallada i `Al núvol` amb tots els mons desats).
  - **Log complet per dia i filtre per data a `Sessions` (`?v=sessions` i `?v=sessions&tab=registre`)**: nova vista `Log complet per dia` agrupada per data on a cada dia es veu qui ha entrat (amb xips clicables per filtrar al vol), el temps i les accions totals, seguit del detall hora per hora de tot el que ha fet cadascú, amb filtres compartits per **Món (`#fAssig`)**, **Nen (`#fNen`)**, **Data (`#fDia` de dies actius + `#fDiaCal` de calendari)**, **Tipus d'acció (`#fEvent`)** i cerca lliure (`#fLogQ`), més selector cap a la vista `Taula` (`#tLog`) i `CSV complet`.

## 2.33.0 · 2026-11-12

### Corregit
- **Horari automàtic i avís nocturn d'anar a dormir connectats als mons i a la portada** (`motor/plantilla-estudi-interactiu.html`, `index.html`, `motor/prova-admin-alta.js` · g17):
  - **Connexió amb `Configuració → Horaris` (`bn_estat_web.horari`)**: els 7 mons i la portada ara llegeixen i guarden l'horari configurat al tauler (`actiu`, `tanca_h`/`obre_h` o `tanca_min`/`obre_min`, sumant +30 min a les vigílies d'examen) i el revaliden automàticament en tornar a la pestanya i cada 2 minuts.
  - **Avís visible a totes les pantalles d'estudi (`#avisNitWrap` global + diàleg `#modalNit`)**: `#avisNitWrap` passa a fora d'`#app` (just sota la capçalera) perquè mai desaparegui en entrar a fitxes, targetes, tests, jocs, preguntes obertes o exàmens; quan arriba l'hora de tancar salta un diàleg clar i amable (`🌙 Ja és hora de descansar, <Nom>!`, amb `🏠 Plegar per avui` i `Acabo el que estic fent`, sense restar ni bloquejar estrelles i activant el mode suau), seguit d'un recordatori suau cada 15 minuts si el nen continua estudiant de nit.
  - **Avís nocturn a la portada (`#avisNitPortada`)**: quan un nen amb sessió oberta entra a la portada en horari nocturn, veu d'entrada el bàner convidant-lo a descansar fins demà.

## 2.32.0 · 2026-11-12

### Canviat
- **Panell d'administració — Fase 3: Mons, Fitxa del món i autorefresc automàtic** (`admin/index.html`, `motor/prova-admin-*.js` · g16):
  - **`Mons` (`?v=mons`)**: 3 sub-pestanyes (`Llista` amb 0 KPIs, taula de 7 columnes per als 7 mons, interruptor directe d'obertura/tancament via `bn_admin_control` i fila clicable cap a la Fitxa del món; `Domini global` i `Dificultat real` sense barres de filtre redundants).
  - **`Fitxa del món` (`?v=mons&id=<mon>&tab=…`)**: nova vista individual amb selector ràpid `<select id="selFitxaMon">` i 3 pestanyes sota demanda (`Resum i notes` amb 4 KPIs, evolució de notes, estrelles per origen i resum per tema; `Domini i errors` amb matriu tema × nen clicable cap a la Fitxa del nen, fallades, errors pendents i dificultat real del món; i `Obertes` amb detall complet al panell lateral `#panell`), més una 4a pestanya `Taller` visible només als mons de matemàtiques (`divisibilitat`).
  - **Autorefresc automàtic del tauler (`?v=sessions&p=curs` i totes les vistes)**: refresc en segon pla cada 30 s, en tornar a la pestanya (`visibilitychange` / `focus`), en recuperar connexió (`online`) i en canviar de secció, sense `cache` HTTP i conservant la posició de desplaçament i qualsevol cerca activa (`input.tb-q`), més recàrrega automàtica si hi ha una `VERSIO_ADMIN` més nova publicada.
- **Horari a Configuració (`admin/index.html`)**: `estatXatCtrl()` i `pintaXCfg()` llegeixen també `tanca_h` i `obre_h` quan el servidor no envia `tanca_min`/`obre_min`, i desen tots dos formats a `bn_admin_control` (g16).

## 2.31.0 · 2026-11-12

### Canviat
- **Panell d'administració — Fase 2: Nens, Fitxa completa, Benestar i Sessions** (`admin/index.html`, `motor/prova-admin-fitxa.js`, `motor/prova-admin-alta.js` · g15):
  - **`Nens` (`?v=nens`)**: sub-pestanyes `Llista` (4 KPIs sense subtítol i taula compacta de 7 columnes amb constància/ratxa, estrelles + nivell i semàfor unificat de benestar, eliminant duplicats de `Nens nous` i d'`Estrelles per origen`) i `Benestar` (`?v=nens&tab=benestar`, semàfor del grup en paraules planeres, fases del món i gestió de dates d'examen).
  - **`Fitxa del nen` (`?v=nens&id=<nen>&tab=…`)**: vista completa amb **selector ràpid `<select id="selFitxaNen">`** per saltar entre qualsevol nen mantenint la pestanya activa i 4 pestanyes amb càrrega sota demanda i navegació per teclat (`Resum i estrelles`, `Aprenentatge` amb domini individual, fallades pròpies, combos/repàs/boss i obertes amb detall al panell lateral `#panell`, `Sessions i benestar` amb semàfor individual i cronologia al panell lateral, i `Núvol i gestió` amb progrés sincronitzat, drecera directa a còpia de seguretat i accions del compte).
  - **`Sessions` (`?v=sessions`)**: 3 sub-pestanyes (`Sessions` amb filtres locals `#fAssig`/`#fNen`, 4 KPIs i cronologia al panell lateral; `Activitat` amb gràfics d'activitat, mapa de calor, evolució de notes, constància i nova targeta d'**evolució diària d'estrelles per origen** `bn_admin_fonts_dia`; i `Registre` acotat a 1.500 files visibles amb cerca ràpida i descàrrega de CSV complet).

## 2.30.0 · 2026-11-12

### Canviat
- **Panell d'administració — Fase 1: base, navegació, Inici i Configuració** (`admin/index.html`, `motor/prova-admin-*.js` · g14):
  - **Base visual compacta i components comuns**: tipografia numèrica `tabular-nums`, files de taula d'unes ~36 px, component únic `taula()` (màxim 8 columnes, ordenació, cerca local ràpida i exportació CSV), ajudes plegables `(i)` (`.btn-ajuda` + `.ajuda-box`), píndoles semàfor unificades (`bé`, `avís`, `malament`), colors fixos per món i panell lateral superposat (`#panell`) per als detalls llargs.
  - **Navegació reorganitzada per 5 eixos + Configuració (⚙)**: barra lateral a escriptori i barra inferior fixa de 5 icones al mòbil (`≤ 767 px`: `Inici`, `Nens`, `Mons`, `Sessions`, `Rànquing`) amb accés `Configuració` a la capçalera, gestor d'estat a l'URL (`?v=…&id=…&tab=…&p=…` amb `pushState`/`popstate`) i càrrega **sota demanda** (cada vista demana només les seves pròpies funcions RPC).
  - **Inici i Configuració complets**: `Inici` amb 6 KPIs clau, `Control ràpid` d'1 clic (xat i 7 mons), taula compacta d'`Alertes` (4 columnes) i resum de `Nens nous` + `Estrelles per origen`; `Configuració` amb 4 pestanyes (`Horaris i crèdits`, `Catàleg del xat` de 5 columnes amb alta de peça al panell lateral, `Llindars` informatius i `Còpies` de 4 columnes amb desglossament i accions al panell lateral).

## 2.29.0 · 2026-11-12

### Afegit
- **Xat de la colla — Premi al «Missatge del dia»** (`index.html`, `supabase/bn_xat.sql`, `docs/XAT.md`, `motor/prova-xat-sql.js`, `motor/prova-xat.js` · g13):
  - **Corona d'ahir i 1 crèdit extra (`premi_ahir`)**: qui ahir va escriure el missatge visible amb més vots «Ben dit» (`≥ 1` vot; empat desfet pel primer escrit) lluu avui la corona **«👑 Missatge d'ahir»** a la capçalera del xat, la insígnia **«👑 Ahir»** als seus missatges i rep **1 crèdit extra** per parlar avui (fins a `max_dia + 1` frases, per defecte `6`).
  - **Zero estrelles al registre i bon ús**: el premi no afegeix cap estrella a `bn_log` ni altera el rànquing, i votar «Ben dit» continua requerint haver guanyat el primer crèdit estudiant avui (`10 ⭐`).

### Canviat
- **Matemàtiques (`motor/dades/divisibilitat.js`)**: s'amaga temporalment el botó «📷 Fes una foto del full» (`foto: false`) a les preguntes de quadern mentre la correcció per foto (`bn-corregeix` / `ANTHROPIC_API_KEY`) resta arxivada, deixant actiu «✔ Comprova els resultats» (g13).

## 2.28.0 · 2026-11-12

### Afegit
- Mons de **Català** (`catala/t2`) i **Lengua Castellana** (`castellano/t2-t3`): estès el tipus de joc **«✍️ Frases amb buits»** (`tipus:"frases"`) a totes les llengües amb **12 jocs nous i 144 frases** (g12):
  - **Català (`motor/dades/catala.js`)**: **6 jocs de frases (72 frases)** enllaçats des de la fitxa dels 12 temes (`T[i].frases`): *De viva veu o per escrit*, *Els quatre gèneres en frases*, *El sintagma nominal i els noms*, *Gènere, nombre i invariables*, *El clau o la clau?* i *Porta tancada o entreoberta*.
  - **Castellà (`motor/dades/castellano.js`)**: **6 jocs de frases (72 frases)** amb lectura en veu alta en castellà (`es-ES`), enllaçats des de la fitxa dels 15 temes (`T[i].frases`): *El texto y el diccionario*, *Sustantivos, género y número*, *Comas, punto y coma y cartas*, *La noticia, la lírica y los relatos*, *Artículos, demostrativos y numerales* i *Polisemia y reglas de la B*.

## 2.27.0 · 2026-11-12

### Afegit
- Admin, Tauler (`admin/index.html`, `motor/prova-admin-dificultat.js`): nou apartat **«⚡ Dificultat real de les preguntes»** (`#dificultat` / `#tDif`, complement de l'issue `#16`), que consulta `bn_admin_dificultat` i el compara directament al navegador amb `motor/dificultat.json` i `admin/preguntes.json`:
  - Mostra 4 KPIs resum (preguntes amb `≥ 8` respostes sobre el banc total, difícils reals `< 55 %`, fàcils reals `> 90 %` i proposta de canvis `+afegir / −revisar` amb la mateixa regla que `motor/dificultat.py --proposa`).
  - Selector de vista (`≥ 8 resp.`, `Canvis` i `Totes`), blocs plegables per món amb taula ordenable (Pregunta, Estat `➕ Proposa ⚡` / `➖ Revisa ⚡` / `⚡ Confirmada` / `Fàcil`, Encert, 1a resp., Nens i Segons), suport de `?demo` i botó **«Baixa JSON»** per descarregar la resposta llesta per a `python3 motor/dificultat.py --proposa` (g11).

## 2.26.0 · 2026-11-11

### Afegit
- **Mode tast anònim** a la portada, als 7 mons, a la guia de famílies i al perfil (`index.html`, `motor/plantilla-estudi-interactiu.html`, `pares/index.html`, `perfil/index.html`, `supabase/bn_ranking_net.sql`, `motor/prova-tast.js`, `docs/superpowers/specs/2026-11-11-mode-tast-anonim-design.md` · g10):
  - **Tres portes d'entrada sense compte ni PIN**: botó «👀 Fes un tast sense compte (anònim)» a la portada (`/?tast=1`), «👀 Tasta aquest món sense compte (anònim)» a la benvinguda de cada món (`/<mon>/?tast=1`) i «👀 Tasta un món per dins (sense registrar-te)» des de `/pares/`.
  - **Mostra controlada dins de cada món**: obre sencers el **Tema 1** (fitxa, targetes i 5 preguntes de mostra explicades sense rellotge d'avanç), el **primer joc** del món (`ASSIG.jocs[0]`) i l'enunciat de mostra de la **primera pregunta oberta** (`OB[0]`, només lectura); la resta de temes, jocs, exàmens i el Boss conviden amablement a entrar amb nom i PIN (`convidaPin()`).
  - **100 % anònim, zero rànquing i zero petjada a l'aparell**: no envia res a `bn_log` ni a cap RPC d'usuari, no desa estrelles (`suma()` no acumula punts), mostra el xat en mode lectura, viu només a `sessionStorage` mentre la pestanya és oberta (respectant intactes els noms desats dels germans i el topall de 2 perfils per aparell) i reserva al client i a la base de dades (`bn_priv.nom_prohibit`) els noms genèrics (`_…`, `tast`, `convidat`, `anònim`, `visitant`, `guest`).
  - **Documentació i guia per a famílies**: explicació completa del mode tast anònim a `README.md`, `docs/BON-US.md`, `docs/ESTAT.md` i `pares/index.html` (`#privadesa` i `#dubtes`).

## 2.25.0 · 2026-11-11

### Afegit
- Tipus de joc nou **«✍️ Frases amb buits»** (`tipus:"frases"`, `jocFrases` a la plantilla), per practicar amb frases fetes on falta un tros (n2564):
  - Tres menes de frase: **tria** (toca la paraula que falta; amb més d'un buit fa de banc de paraules), **escriu** (el nen escriu el verb del parèntesi o la paraula; valen les formes contretes i no compten majúscules ni el punt final) i **ordena** (paraules desordenades, amb paraules que sobren si es vol).
  - Després de cada frase es veu la frase sencera, la traducció, el perquè i el botó 🔊 que la llegeix **en anglès** (`ASSIG.veuFrases`), i es demana dir-la en veu alta.
  - Primer error: pista. Segon error: s'ensenya la resposta. 1 ⭐ per frase bé a la primera (el joc paga un cop al dia, com els altres) i cada frase fallada entra a «🔁 Repassa els teus errors» (`BN_REP_TIPUS.frase`).
  - Cada partida tria 8 frases de les 12 del joc, així no surt sempre igual.
  - Botó «✍️ Practica-ho amb frases» a la fitxa dels temes que tenen joc de frases (`T[i].frases`).
- Món 7 (`angles/t2`): **7 jocs de frases amb 84 frases** fetes amb el vocabulari i la gramàtica del mòdul: *Describe a person*, *What's happening now?*, *Simple or Continuous?*, *I really like…*, *Words from the texts*, *What are they like?* i *Let's watch a film!*
- Proves: `motor/prova.js` juga tots els jocs de frases i en revisa les dades (`frValida`), i la prova pròpia `frRepProva` comprova que un error entra al repàs i en surt.

## 2.24.0 · 2026-11-11

### Afegit
- Motor, mons i Benestar (`motor/plantilla-estudi-interactiu.html`, `supabase/bn_admin_benestar.sql`, `motor/prova-admin-benestar-sql.js`): un cop marcat «📅 Demà tinc examen», el rètol superior de `#plaDia` passa a ser clicable (**«Has marcat examen demà · desmarca ✕»**, `#btExDemaTreu`) per desfer l'avís d'avui en un toc, recuperar l'avís disponible, sincronitzar el desmarcat al núvol (`S.vigilia_mod` a `fusiona()`) i no comptar el dia desmarcat (`accio: 'treu'`) al tauler de Benestar (g9).
- Dificultat calculada amb dades reals, base de l'issue `#16` (`supabase/bn_admin_dificultat.sql`, `motor/prova-dificultat-sql.js`, `motor/dificultat.py --proposa`): funció SQL `bn_admin_dificultat` que calcula l'encert i l'encert a la primera resposta de cada pregunta (`< 55 %` → difícil `3`, `> 90 %` → fàcil `1` a partir de `p_min = 8` respostes en tests i exàmens) i mode `--proposa` per generar l'informe de canvis sobre `motor/dificultat.json` (g9).

### Canviat
- Tauler d'administració en mode demostració (`admin/index.html` `?demo`): s'hi incorpora el món 7 (`angles`) als jocs, a les sessions simulades i als mons de Benestar (g9).
- Action «Revisa Bona Nota» (`.github/workflows/revisa.yml`): executa en paral·lel 4 blocs (`base`, `sql` amb PGlite, `interficie` i matriu dinàmica de 7 `mons`) amb memòria cau de Chromium, baixant el temps de revisió de ~18 min a ~3,5 min (g8/g9).

## 2.23.0 · 2026-11-11

### Afegit
- Món 7 (`angles/t2` · *Tema 2: That's Entertainment*), integració completa amb la resta de mons (g7):
  - **Preguntes difícils i Super Combo** (`motor/dificultat.json`, `motor/dificultat-motius.json`, `docs/DIFICILS.md`): 19 preguntes d'anglès marcades amb `⚡ difícil` (falsos amics, *stative verbs* amb *now*, plurals irregulars, *million/thousands* i *How about + -ing*), passant el total a 130 preguntes difícils.
  - **Il·lustració animada de portada** (`motor/ilu/angles.svg`): claqueta de cinema amb feix de focus, crispetes i estrelles flotants (amb suport de `prefers-reduced-motion`).
  - **Sprite i color d'assignatura** (`sprites.js`): icona pixel art 16×16 `cinema`, matèria `Anglès` (`#db2777`) a `BN_MAT` i entrada `angles` a `BN_MON` per al rànquing i el tauler d'admin.
  - **Peces del xat** (`index.html`, `supabase/bn_xat.sql`, `motor/prova-xat-sql.js`): 3 peces noves desbloquejables amb 25 ⭐ a Anglès (`64` «el Present Continuous», `65` «els stative verbs» i `66` «el tresor de Fenn»; catàleg inicial de 66 peces).

### Canviat
- Guia per a les famílies (`pares/index.html`, `motor/prova-pares.js`): redactat més planer del paràgraf inicial («Com funciona Bona Nota»), menú superior `.salt-llista` centrant i mostrant senceres les 7 pestanyes sense retallar «Preguntes freqüents» ni transparentar el fons, i recompte de peces del xat actualitzat a 66 (g7).

## 2.22.0 · 2026-11-11

### Afegit
- Guia per a les famílies (`pares/index.html` a `https://bonanota.net/pares/`, enllaçada des de la portada i integrada a `motor/tot.py` i `sw.js`): explica sense cap tecnicisme què fa el fill o filla a Bona Nota, els 6 passos d'aprenentatge, per què les estrelles i el rànquing no enganxen, les mesures de bon ús, descans i son, la seguretat del xat sense teclat lliure, la privadesa i les preguntes freqüents (`docs/superpowers/specs/2026-11-11-pagina-pares-design.md`, `motor/prova-pares.js` · g6).
- Prova automàtica `motor/prova-fotos-sql.js` a l'Action per a `supabase/bn_fotos.sql`, i desplegament en viu de `bn_fotos.sql` i l'Edge Function `bn-corregeix` a Supabase amb CORS actiu per a `https://bonanota.net` (g6).

### Eliminat
- `motor/jocs_generics.js`: còpia antiga dels jocs genèrics que ja no carregava cap pàgina (els jocs viuen a `motor/plantilla-estudi-interactiu.html`) (g6).

## 2.21.0 · 2026-11-11

### Canviat
- Portada, rànquing (`index.html`, `supabase/bn_ranking_mons.sql`): la pestanya «Temps» i el premi «Més constant» se substitueixen per **«Dies» («Dies d'estudi»)**, comptant els dies diferents d'estudi dels últims 120 dies a l'hora de Catalunya (`ADR-0008`, `docs/BON-US.md` PR F · g5).

### Afegit
- Admin, apartat «Benestar» (`admin/index.html`, `motor/prova-admin-benestar.js`): motius en paraules planeres i llegenda per als tres senyals nous del servidor (`fa_descans` en verd, `salta_descans` en groc i `examen_dema` en context) (g5).
- Documentació (`docs/BON-US.md`, `docs/DECISIONS.md` ADR-0008, `docs/BENESTAR.md`, `docs/ESTAT.md`, `README.md`): decisions confirmades i documentació completa dels hàbits saludables de `2.20.0` i `2.21.0` (g5).

## 2.20.0 · 2026-11-11

### Afegit
- Motor i mons (`motor/plantilla-estudi-interactiu.html`, `motor/mons.json`, `motor/build.py`): hàbits saludables segons la fase del món (`docs/BON-US.md`, PR C, D, E i G · g5):
  - **Fases del món (`aprendre`, `vigilia`, `despres`) i pla de 10 dies**: cada món sap quan va néixer (`neix` a `mons.json`) i consulta `bn_vigilia` per adaptar la targeta `#plaDia` a l'inici (un tema nou + repàs dels errors a `aprendre`, repàs d'errors + Examen de veritat a `vigilia`, i repàs lliure sense pressa a `despres`).
  - **Botó «📅 Demà tinc examen»**: confirmació en dos tocs dins del món, màxim 2 dies per món (`S.vigilia_dies`), sincronitzat al núvol i registrat amb `event = 'examen_dema'`.
  - **Descans cada 25 minuts amb límit de salts**: es registra a `bn_log` (`event = 'descans'`, `accio: 'fet' | 'salta'`) i es pot saltar com a màxim 2 vegades seguides els dies normals (3 a la vigília); després cal completar els 5 minuts de pausa.
  - **Avís amable de temps diari**: bàner informatiu sense bloqueig als 60 minuts d'estudi del dia (120 minuts a la vigília).
  - **Franja de nit (`21:30` / `22:00` hora de Catalunya)**: activa automàticament el mode suau sense alterar `localStorage.bn_suau` i mostra un missatge amable convidant a anar a dormir mentre les estrelles continuen funcionant.
  - **Textos amables de mentalitat de creixement**: missatge de consol quan es trenca un combo als tests i missatges encoratjadors en suspendre un test o examen.
- Base de dades (`supabase/bn_bon_us.sql`, `supabase/bn_admin_benestar.sql`) i proves (`motor/prova-bon-us-sql.js`, `motor/prova-admin-benestar-sql.js`): funció pública `bn_vigilia(assig, neix)` sense noms de nens, clau `'bon_us'` a `bn_priv.config`, events `'descans'` i `'examen_dema'` a `bn_log`, i senyals nous `fa_descans`, `salta_descans` i `examen_dema` al Benestar (g5).

## 2.19.0 · 2026-11-11

### Afegit
- Admin, filtre superior de nens (`#fNen`): mostra tots els nens que existeixen a la base de dades (`bn_admin_ids`, que ara uneix `bn_priv.perfils` i `public.bn_log`), encara que no tinguin registres en el període triat o que tinguin 0 registres (n2537).
- Admin, càrrega del registre (`bn_admin_logs`): pagina en blocs de 1.000 files (`?limit=1000&offset=…`) fins a carregar tot el període, de manera que el límit de 1.000 files per resposta de PostgREST ja no deixa fora els nens amb registres més antics (n2537).
- Base de dades (`bn_copies.sql`, `bn_pin_nou.sql`, `bn_admin_usuari.sql`, `bn_admin_tauler.sql`, `bn_admin_fonts_rep.sql`):
  - Les còpies de seguretat (`bn_priv.fes_copia` i `bn_admin_copia_restaura`) inclouen les taules del xat (`xat_frases`, `xat_peces`, `xat_msg`, `xat_vots` i `xat_silenci`).
  - Quan l'admin canvia el nom d'un nen (`bn_admin_usuari` amb `'canvia'`), es conserven els seus missatges, vots i silencis del xat sota el nom nou.
  - Els `::int` de `bn_admin_tauler.sql` validen abans amb regex d'1 a 7 dígits (`^[0-9]{1,7}$`) per evitar desbordaments.
  - S'ha afegit l'índex `bn_log_nom_assig_ts` sobre `public.bn_log ((lower(trim(nom))), assig, ts desc)` per accelerar `bn_admin_fonts_dia`.

## 2.18.1 · 2026-11-11

### Corregit
- Seguretat, PIN al núvol: `bn_aspecte_desa`, `bn_perfil_canvia_pin`, `bn_progres_llegeix` i `bn_progres_desa` tornen un codi (`'pin'`, `{"ok":false,"codi":"pin"}` o `-3`) en lloc de fer `raise exception 'pin incorrecte'` quan `bn_priv.pin_ok` torna `false`, de manera que el comptador d'intents fallits de `bn_priv.intents` no es desfà i el bloqueig de 15 minuts al 5è intent fallit s'aplica a totes les crides amb PIN (#33).
- Proves: `motor/prova-pin-intents-sql.js` (PGlite) afegida a l'Action (#33).

## 2.18.0 · 2026-11-10

### Afegit
- **Món 7 · Anglès: Tema 2 · That's Entertainment** (`angles/t2/`): 8 temes en 3 blocs (adjectius per descriure algú per fora i per dins, Present Continuous, Present Simple / Continuous i stative verbs, gèneres de pel·lis i llibres, les lectures «Museum exhibits» i «Fenn's Treasure» i com proposar un pla), 85 preguntes de test, 12 preguntes obertes, 8 jocs i el boss «El Fantasma del Cinema». Fet a partir del resum, la pràctica extra, l'examen i els fulls de respostes del tema 2, el Module 2 del llibre (n2555).
- Preguntes obertes: les respostes escrites en anglès amb frases senceres (amb `is`, `are`, `and`, `but` o `because`) també compten per al ✍️ triple combo.
- Admin: el món nou surt amb el seu nom a les llistes i es pot obrir o tancar des del «Control ràpid» (`supabase/bn_control.sql` accepta `angles`).

## 2.17.1 · 2026-11-10

### Corregit
- Portada, perfil i mons: `rpcP` i `rpc` accepten tant l'error HTTP 400 `'pin incorrecte'` com les respostes sense excepció (`"pin"`, `{"ok":false,"codi":"pin"}` i `-3` a `bn_progres_desa`), com a pas 1 per conservar el comptador de 5 intents de PIN fallits a la base de dades (#33).

## 2.17.0 · 2026-11-10

### Afegit
- Admin, Tauler i Xat: panell «Control ràpid: Xat, Horari i Mons» (`#control`, a dalt de tot del Tauler, i horari també a la pestanya Xat). Permet obrir o tancar el xat amb un clic, programar-ne l'horari automàtic de tancament i obertura (hora de Madrid, per exemple `21:30` → `07:00`) i activar o desactivar cada món per separat.
- Portada i mons: quan l'admin desactiva un món, la seva targeta a la portada surt en gris amb «🔒 TANCAT» i no deixa entrar-hi (tampoc per enllaç directe), mentre que totes les estrelles es conserven al rànquing.
- Base de dades: `supabase/bn_control.sql` (funcions `public.bn_estat_web`, `public.bn_admin_control`, `bn_priv.xat_horari_cfg`, `bn_priv.xat_en_horari_tancat`, `bn_priv.xat_obert_ara` i `bn_priv.mons_tancats`).
- Proves: `motor/prova-control-sql.js` (PGlite) i `motor/prova-admin-alta.js` actualitzada a l'Action.

### Eliminat
- Admin, portada i perfil: s'ha tret la targeta «Embut d'alta» (`M7`) i l'enviament de l'esdeveniment `alta` per simplificar el panell.

## 2.16.0 · 2026-11-10

### Afegit
- Admin, nivells al tauler (M5): el tauler llegeix `admin/regles.json` i mostra el nivell de cada nen a la llista de Nens, a la capçalera i els KPIs de la fitxa, a cada assignatura i a la pestanya «Al núvol» (amb les estrelles que li falten per al nivell següent).
- Portada, perfil i admin: embut d'alta (M7). La portada (`index.html`) i la pàgina de perfil (`perfil/index.html`) apunten els passos d'alta (`nom`, `pin_ko`, `pin_creat`, `perfil` i `pin_ara_no`) a `bn_log` sense desar mai el PIN ni el nom escrit abans de tenir perfil (`_alta` amb aparell `alta:…`, exclòs de rànquing, llistes i filtres). A la vista Nens de l'admin hi ha la targeta «Embut d'alta».
- Base de dades: `supabase/bn_admin_alta.sql` (amplia `bn_log_event_check` amb `'alta'`, afegeix el trigger `aa_bn_log_alta_net`, actualitza `bn_priv.logs`, `bn_admin_altes` i `bn_admin_benestar` i crea `bn_admin_alta_embut`).
- Proves: `motor/prova-admin-alta-sql.js` (PGlite) i `motor/prova-admin-alta.js` (Playwright) afegides a l'Action.

## 2.15.0 · 2026-11-10

### Afegit
- Motor: `motor/tot.py` extreu les regles del joc (`NIVELLS`, `COM_GUANYAR`, `SUPER_PREMIS`/`SUPER_MAX`, `OB_COMBO_*`, `APROVA` i `REP_PREMI`/`REP_MAX`) de `motor/plantilla-estudi-interactiu.html` i escriu `motor/regles.json` i `admin/regles.json`. La plantilla continua sent l'única font de veritat i el joc funciona exactament igual.
- Proves: `motor/prova-regles.js` (afegida a l'Action) comprova que `motor/regles.json` i `admin/regles.json` coincideixen amb la plantilla i que cap còpia manual dels nivells o de l'aprovat (`index.html`, `perfil/index.html`, `admin/index.html`, `supabase/bn_xat.sql` i `supabase/bn_admin_tauler.sql`) es desquadra.

## 2.14.0 · 2026-11-10

### Afegit
- Admin, Tauler: apartat «Combos i repàs», amb les estrelles de combo, triple combo, super combo i repàs de cada dia i de cada nen. Així es pot veure si les millores d'estrelles de la 2.9.0 i la 2.10.0 funcionen. Surt de les diferències entre registres, sense canviar res de l'app dels nens.
- Admin, Tauler: apartat «Errors pendents de la colla», amb els temes de cada món que acumulen més errors per repassar entre tots els nens, quants nens hi ha, quants toquen avui i les preguntes que més es repeteixen.
- Base de dades: `supabase/bn_admin_fonts_rep.sql`, amb `bn_admin_fonts_dia` i `bn_admin_rep_pendents`.

## 2.13.0 · 2026-11-10

### Afegit
- Admin, Tauler: apartat «Benestar» (`docs/BON-US.md`). Té una fila per nen amb un semàfor (verd, groc o vermell) i el motiu en paraules planeres. Els senyals són: marató, nit, pressa, repetir sense aprendre, frustració, enganxar text, entrar per xatejar, deixar de venir, estudiar poc i sovint, aprendre dels errors i fer servir dos aparells.
- La vigília d'examen es detecta sola pel pic del grup a cada món. Aquells dies, les sessions llargues surten en blau i no en vermell. També es pot posar la data de l'examen de cada món, que mana sobre el pic. En dissabte i diumenge, el llindar de marató puja 30 minuts.
- Base de dades: `supabase/bn_admin_benestar.sql` (s'ha d'executar una vegada a Supabase), amb `bn_admin_benestar`, `bn_admin_examen_desa` i la taula de dates d'examen.

## 2.12.0 · 2026-11-10

### Afegit
- Admin, fitxa del nen: pestanya «Al núvol» amb l'estat real de cada món (temes amb la millor nota, intents i preguntes que més falla, errors pendents de repàs, obertes, exàmens, boss, dies d'estudi i d'on surten les estrelles). Abans la fitxa només veia el registre del període triat.
- Admin, vista Nens: targeta «Nens nous» amb les altes del període (primer registre, PIN creat, perfil triat, mons, estrelles i dies actius la primera setmana), també els que han creat el PIN però encara no han jugat.
- Base de dades: `supabase/bn_admin_fitxa.sql` (s'ha d'executar una vegada a Supabase): `bn_admin_fitxa`, `bn_admin_altes` i la data d'alta dels perfils nous (`perfils.creat`).

## 2.11.0 · 2026-11-10

### Afegit
- **Xat de la colla** al rànquing de la portada (pestanya «Xat»). Els nens es parlen amb peces: una frase amb un forat i una paraula, una cosa de classe, una cosa seva o el nom d'un company. No hi ha cap text lliure, i el nom d'un company només surt en frases bones.
- **Per parlar, t'ho guanyes estudiant:** cada 10 ⭐ guanyades avui donen 1 crèdit, és a dir, 1 frase, fins a 5 al dia. A mitjanit tornen a zero. Les estrelles no es gasten: parlar no fa baixar ningú al rànquing. Les monedes de crèdit i els cartells INSERT COIN, SENSE CRÈDITS i TORNA DEMÀ diuen què falta.
- Frases i peces que es desbloquegen pujant de nivell o fent 25 ⭐ en un món.
- Bafarades al podi amb l'últim missatge dels tres primers, targeta «Xat de la colla», botó «Digues-li alguna cosa a…» per al company que tens al davant i missatges a la cinta de notícies.
- «Ben dit» per votar els missatges dels altres i missatge del dia (sense premi en aquesta versió).
- Admin: pestanya «Xat» per veure i esborrar missatges, silenciar un nom 1, 3 o 7 dies, canviar les regles (estrelles per crèdit, màxim al dia, espera i xat obert o tancat), activar o desactivar frases i peces i afegir-ne de noves.
- Base de dades: `supabase/bn_xat.sql` (s'ha d'executar una vegada a Supabase). Només es guarden números (qui, quina frase i quina peça o company), mai text.

## 2.10.0 · 2026-11-10

### Afegit
- ⚡ Super combo: les preguntes difícils porten la marca «⚡ difícil». Encertar-ne 3 seguides dona +3 ⭐ i 5 seguides +5 ⭐ (després es torna a començar), fins a 10 ⭐ al dia per món. La ratxa dura tot el dia, encara que canviïs de tema; les preguntes normals no la fan pujar ni la trenquen, i un error sí. Funciona als tests, a l'examen sorpresa i a l'examen de veritat (es compta en lliurar-lo).
- La dificultat de cada pregunta és a `motor/dificultat.json` (primera passada: 111 de 524 preguntes). `motor/dificultat.py` en fa la llista `docs/DIFICILS.md`.

### Corregit
- Preguntes amb el text o la resposta discutibles: l'Acord de París (2 °C i 1,5 °C), l'ozó com a resposta falsa d'un gas d'efecte d'hivernacle, «meteorits» on calia «meteoroides», Ptolemeu (Alexandria, segle II), el delta de l'Ebre, dues preguntes de català que es podien llegir de dues maneres, i a castellà «primero», «treintaiséis», «clubs» i Teseu amb el Minotaure.
- Les tres preguntes de català «Com es diu en català?» ara tenen cada una el seu enunciat, i per tant el seu identificador.

## 2.9.0 · 2026-11-10

### Afegit
- ✍️ Triple combo a les preguntes obertes: 3 respostes bones seguides el mateix dia donen +3 ⭐ i 6 en donen +5 (després es torna a començar), fins a 8 ⭐ al dia per món. Una resposta és bona si puntua, té com a mínim el 60 % de les idees i està explicada amb frases.
- Resposta de 10: si una oberta té totes les idees, +1 ⭐ més.
- La targeta «On guanyes les estrelles» i el tauler (font «Triple combo») ja ho expliquen.

### Canviat
- Si una oberta té prou idees però és una llista de paraules, el programa demana «explica-ho amb frases» i la ratxa no avança.

## 2.8.3 · 2026-11-09

### Canviat
- Rànquing: els «Premis de la colla» passen a una franja a tota l'amplada, just sota el podi, amb targetes més grans. A l'ordinador surten tots en una fila; al mòbil, de 2 en 2 i abans de la classificació (abans sortien al final).

## 2.8.2 · 2026-11-09

### Corregit
- Un aparell amb el progrés vell ja no pot fer baixar les estrelles del núvol. En obrir un món on el nen ja era l'actiu, ara es baixa el progrés del núvol abans de desar-hi res, i el núvol no accepta un progrés amb menys estrelles que el que ja té (`supabase/bn_progres_no_baixa.sql`). Això feia que les estrelles d'un món no quadressin amb les del rànquing.
- Les estrelles de cada test, joc, examen i pregunta oberta s'apunten al registre en el moment, i no només en tancar la pàgina. Així el rànquing no se'n perd cap si el navegador es tanca de cop.

## 2.8.1 · 2026-11-09

### Canviat
- La classificació del rànquing mostra els 25 primers (abans, els 10 primers). Si quedes més avall, la teva fila continua sortint a sota.

## 2.8.0 · 2026-11-09

### Canviat
- El combo dels tests només puja amb les respostes que donen estrella. Repetir el mateix test el mateix dia, o encertar al repàs, ja no fa pujar el combo (tampoc el trenca). Un error el trenca sempre.
- La targeta «On guanyes les estrelles» explica totes les maneres de guanyar-ne: tests, jocs, idees, combo, rècords, repàs, missions i boss.

### Afegit
- El repàs dona +1 ⭐ per cada error que encertes, un cop per error i dia, fins a 10 al dia per món. Les +2 ⭐ quan un error queda après es mantenen.
- Barra de ratxa a cada pregunta del test (🔥 ×N i 5 caselles fins al proper regal del combo).
- Cada test, joc, examen i pregunta oberta apunta al registre les estrelles que ha donat (`est`).
- Tauler d'admin: a «Nens», la targeta «Estrelles per origen» (de tots els nens) amb les estrelles per minut de cada activitat. Els orígens de cada nen agafen el màxim de cada font, de manera que gairebé desapareix la fila «D'abans (sense detall)».

### Corregit
- Les +2 ⭐ d'un rècord ara compten dins del test que el fa.
- Amb «efectes suaus», els rètols de combo i missions ja no s'animen.

## 2.7.1 · 2026-11-09

### Canviat
- Pàgina de perfil: el botó «Torna a la portada» passa a sota de «Desa el perfil», amb un espai; ja no és a la cantonada de dalt.

## 2.7.0 · 2026-11-09

### Afegit
- Pàgina de perfil (`bonanota.net/perfil/`, «PLAYER SELECT»): cada nen tria el seu animal, el seu perfil arcade (50 insígnies de pixel art) i l'estil de color (Clàssic, 🔥 Ofensiva, ❄️ Tàctica), amb animacions, so i el botó «Sorpresa». S'hi arriba des de la salutació de la portada i tocant l'avatar de la salutació de cada món.
- La tria es veu al rànquing (podi i files), a la portada, a la salutació dels mons i al tauler d'admin, i es guarda al perfil del nen a Supabase (SQL nou: `supabase/bn_aspecte.sql`). Sense connexió queda guardada a l'aparell i es puja sola després.

### Canviat
- `sprites.js` incorpora els 50 perfils arcade (`BN_SKILLS`) amb els seus noms, categories i paletes d'estil.
- Qui no ha triat res es veu exactament com abans (animal calculat pel nom, sense insígnia).

## 2.6.1 · 2026-11-09

### Canviat
- «Canviar d'usuari» ja no surt dins dels mons. Per canviar de nen es fa servir «No ets tu?», a la portada.

## 2.6.0 · 2026-11-09

### Afegit
- Tauler d'admin: apartat «Preguntes obertes: respostes sospitoses».
- La pantalla d'entrada del tauler mostra el número de versió.

### Canviat
- Preguntes obertes i boss: el text ha de ser una resposta real. Es rebutja el text massa curt, sense sentit o copiat, i no es pot enganxar.
- La nota de les preguntes obertes la posa el programa segons les idees que troba al text. Abans la marcava el nen.
- Un cop vista la resposta model, aquella pregunta queda 3 dies en pràctica i no puntua.

### Corregit
- Copiar l'enunciat ja no fa guanyar idees clau, ni amb paraules ni amb els seus números.

## 2.5.1 · 2026-11-09

### Canviat
- El text de benvinguda de la portada parla de l'escola en general i explica el repàs, les missions, els exàmens, el boss i el rànquing.

## 2.5.0 · 2026-11-09

### Afegit
- Tauler d'admin: apartat «Repàs, boss i missions», amb errors apresos, repassos, intents i victòries de boss i estrelles de missions per nen.
- La capçalera del tauler mostra el número de versió.

### Corregit
- Tauler: les estrelles de boss, missions, repàs i rècords ja no surten com «D'abans (sense detall)».
- Tauler: l'examen de mates surt amb la seva nota, en lloc de «undefined%» i d'un «Millor examen» sense número.
- Tauler: les sessions expliquen el resultat del boss, els errors apresos al repàs i les pistes.

## 2.4.0 · 2026-11-09

### Afegit
- 🏷️ El número de versió surt al peu de la portada i de cada món.

### Canviat
- El peu dels mons ja no mostra la línia amb el llibre i el tema.

### Corregit
- 📷 La funció que corregeix la foto del quadern accepta peticions des de bonanota.net.

## 2.3.0 · 2026-11-08

### Afegit
- 👾 El boss del món també s'obre si treus un 70 % o més en un examen (sorpresa o de veritat).
- 🔄 Actualització automàtica: en obrir la portada o un món, si la còpia del mòbil és vella, l'app es posa al dia sola. No toca mai el progrés, el nom ni el PIN.

### Corregit
- Rànquing al mòbil: la cinta de notícies ja no es queda quieta a l'iPhone, i la festa dels 5 tocs i els efectes de les pestanyes tornen a sortir bé.
- Els errors de «🔍 Troba l'error» de mates tornen a entrar al repàs.

## 2.2.0 · 2026-11-07

### Afegit
- 🔍 «Troba l'error» de mates més complet: l'error pot ser a qualsevol línia, cal tornar a escriure bé la línia dolenta, surt la llibreta corregida sencera i els errors van al repàs.
- 🔍 «Troba l'error al climograma» al món del clima, amb un tipus de joc nou que pot fer servir qualsevol món.
- ⌨️ Dreceres de teclat als tests, les targetes i les finestres.
- Barra dins de cada tema per anar a «Tots els temes» o canviar entre la fitxa i el test, i botó ⏸ Pausa als reptes amb compte enrere.
- ⭐ Insígnia a la portada amb les estrelles de tots els mons, que obre el rànquing.
- ♿ Accessibilitat amb teclat i lector de pantalla a la portada i a tots els mons.
- 🔗 Accés directe per provar pantalles: `?demo`, `?joc=`, `?tema=`, `?vista=` i `?llibreta=1`.
- 📄 Skill modular per generar els PDFs d'estudi (`skills/bona-nota/`).
- 🧰 Nucli: regles, docs i comprovacions comunes per als agents d'IA.

### Canviat
- Mates: la multiplicació s'escriu amb el punt volat `·`, i la llibreta correcta (vora verda) es distingeix de la que té l'error (vora vermella).

### Corregit
- `?joc=` obre bé el joc demanat, també amb l'àlies `err` de «Troba l'error».

## 2.1.0 · 2026-11-06

### Afegit
- 📖 Món 6 · Català, tema 2: la literatura, el nom i la puntuació.
- 🌐 Domini propi: [bonanota.net](https://bonanota.net).

### Canviat
- Tauler d'admin: el domini per tema i les preguntes més fallades surten plegats per món.

## 2.0.0 · 2026-11-06

Bona Nota 2.0.

### Afegit
- Repàs d'errors ampliat al Taller de mates i al mapa de comarques, 💡 pistes als tests i 🛡️ escut del combo.
- 🎯 Missions d'avui, meta de la colla i pestanya 🧠 Remuntada al rànquing.
- 👾 Boss del món.

## 1.0.0 · 2026-11-05

Recull de tot el que hi havia abans de Bona Nota 2.0.

### Afegit
- Motor comú i 5 mons: clima, Biologia i Geologia, Castellano, comarques i Matemàtiques.
- Portada arcade, entrada amb nom i PIN, progrés al núvol, estrelles, nivells i rànquing.
- Taller de mates i correcció de la foto del quadern.
- Tauler d'admin, base de dades pròpia i còpies de seguretat.
