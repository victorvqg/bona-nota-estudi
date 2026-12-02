# Estat actual

Data: 2026-12-02

## Què funciona
- **Versió actual: 2.90.0** (historial a `CHANGELOG.md`, regles a l'apartat «Versions» del README). El número surt al peu de la portada i de cada món, i a la capçalera del tauler.
- **Popup de Novetats i avisos de nous `SUG` a `/admin/` (`2.90.0`, `g50`):** `#novetats` obre `#novetatsDlg` amb el detall de l'activitat recent i els nous suggeriments (`estat = 'nou'`) de la Bústia + badge numèric al menú `Bústia` i accés directe al detall del `SUG`; «🔄 Actualitza la vista» manté el repintat suau (`prova-admin-auto.js`). **Còpies** promoguda al menú principal (`?v=copies`, `2.89.1`, `g49`).
- **Visibilitat d'espai i retenció intel·ligent de còpies (`2.89.0`, `g48`):** retenció GFS + topall d'espai (7d diàries, 1/setmana fins a 30d, 14d puntuals màx. 10, 30d manuals, topall 50 MB reals en disc, mín. 3 còpies recents i protecció `📌` màx. 3) a `supabase/bn_copies.sql` (aplicat a Supabase), 4 KPIs d'espai + barra de quota BD + política editable + purga amb *dry-run* a `/admin/ → Configuració → Còpies`, i prova PGlite `motor/prova-copies-retencio-sql.js`.
- **Popup inicial d'anunci del joc amagat Arkanoid (`2.88.0`, `n3026`):** popup `#modalAnunciArk` a portada i fallback als 10 mons (1 cop per alumne, `?demoAnunciArk=1`, línia a `#intro`), interruptor `Anunci ON/OFF` a `Control ràpid` (`arkanoid_inv.anunci` a `supabase/bn_control.sql`), fitxes a `Nens → Missatges al nen` i prova `motor/prova-anunci-arkanoid.js`.
- **Activitat de Jocs / Arkanoid a `/admin/` i porta d'accés per invitació (`2.87.0`, `n3024`):** nova pestanya **`Activitat → 🎮 Jocs`** (`?v=sessions&tab=jocs`, `supabase/bn_jocs_activitat.sql` aplicat a Supabase + `motor/prova-jocs-activitat-sql.js`) amb KPIs, evolució diària, equilibri Estudi vs. Joc (`BON-US.md`) i historial de partides; i accés directe a `/jocs/arkanoid/` bloquejat per contrasenya d'admin (hash SHA-256), reservat per defecte al popup d'invitació dels mons.
- **Popup d'invitació a Arkanoid + ON/OFF a `/admin/` (`2.86.0`, `n3020`):** targeta «🎮 Invitació a Arkanoid» a `Control ràpid` (`bn_control.sql` aplicat a Supabase) amb interruptor ON/OFF i llindars configurables (`10 min` + `25 ⭐`), popup amb captura del joc (`jocs/arkanoid/preview.webp`) en moments segurs (màx. 1/dia, mai de nit) i botó de retorn directe al món.
- **Arkanoid Bona Nota (`/jocs/arkanoid/` · `2.85.0`, `n3019`):** mini-joc arcade oficial amb perfil real de Bona Nota (`bn_jugador`, `bn_aspectes`, poders passius de `BN_SKILLS`), 5 mons de 1r d'ESO amb 1 logo rival de la colla per món (escut + contraatacs esquivables), arma 🔫 Canó Làser + 6 power-ups + barra `⚡ SÚPER`, marca d'aigua personalitzada, Bonus d'Estudiant, mode suau i rànquing independent a Supabase (`supabase/bn_jocs_ranking.sql`, aplicat a producció + prova `motor/prova-jocs-sql.js`).
- **Auditoria SDD integral (`2.84.0`, `n3018`):** webhook `avisa-suggeriment` endurit en mode *fail-closed* i redesplegat; corregit el segell «🧪 Científic» de l'Àlbum (`BonaNotaVisuals.obre()`); versionat `supabase/bn_visual_premi.sql` + prova `motor/prova-visual-premi-sql.js`; connectades `prova-suggeriments-sql.js` i `prova-visual-premi-sql.js` a `prova-tot.js` i CI; afegides 30 preguntes ⚡ difícils per a `enters` (14) i `prehistoria` (16) a `motor/dificultat.json` (177 totals) amb control a `prova-mons.js`; optimitzades les 26 imatges de `visuals/prehistoria.html` a WebP (-56,7 % de pes); precachejat `assets/bonanota-visuals.js` i `motor/mons.json` a `sw.js`; índexs FK de `bn_priv.xat_msg` aplicats a Supabase (`supabase/bn_indexs_neteja.sql`); i netejats textos obsolets de «fotos de quadern» a `/admin/`.
- **Correu arcade de recuperació de PIN (`2.82.0`–`2.83.0`, `g44`–`g45`, pla `docs/superpowers/specs/2026-11-28-email-pin-format-joc-pla-mestre.md`, Fase 1 feta):** `htmlCorreuPin()` + `textMissatgePin()` en 3a persona dirigit a la família, esborrany preomplert `.eml` (`emlCorreuPin()` amb `com.apple.mail-draft` + `X-Unsent: 1`, «🎨 Correu arcade (.eml)»), botó `mailto:` («✉️ Correu text»), còpia HTML enriquida amb `ClipboardItem` («✨ Copia correu arcade») i previsualització en directe al modal de `/admin/`.
- **Guia de recuperació de PIN a la Bústia (`2.81.0`, `g43`, pla `docs/superpowers/specs/2026-11-28-bustia-recuperacio-pin-pla-mestre.md`, tancat):** mode dedicat `/suggeriments/?tipus=pin` amb guia de 3 passos, tranquil·litat de dades i camps guiats (`[RECUPERACIÓ DE PIN]`), enllaços «Has oblidat el PIN?» a portada i mons, FAQ actualitzada a `/pares/` i prova `motor/prova-suggeriments.js`.
- **Gestió i recuperació de PIN perdut (`2.80.0`, `g41`–`g42`, pla `docs/superpowers/specs/2026-11-28-canvi-pin-perdut-pla-mestre.md`, tancat):** SQL idempotent `supabase/bn_pin_reset.sql` (aplicat a Supabase el 28/11/2026) amb `pin_temp`, `bn_admin_usuari` (`posapin`/`posapin_fix`/`desbloqueja`, conservant `id`, `creat` i `aspecte`), `bn_admin_pins`, pestanya `Nens → PINs`, modal unificat, drecera a `Bústia`, canvi obligatori del PIN temporal a portada/mons i avís de sessió caducada. Proves `prova-pin-reset-sql.js`, `prova-admin-pin.js` i `prova-pin-reset.js`.
- **10 mons publicats** a `https://bonanota.net/` (`sociales/t3-clima`, `bio-i-geo/univers`, `castellano/t2-t3`, `sociales/comarques`, `matematiques/divisibilitat`, `catala/t2`, `angles/t2`, `bio-i-geo/geosfera`, `matematiques/enters`, `sociales/prehistoria`), tots 10 amb il·lustració animada (`motor/ilu/*.svg`), sprite i color propi (`sprites.js`), preguntes difícils per al super combo (`motor/dificultat.json`, 177 en total) i 3 peces del xat per món (Xat 3.0: 46 frases, 96 peces, 5 ⭐/crèdit, màx. 10/dia).
- **Versió amb una sola font (`2.58.1`, fase 1 del pla `docs/superpowers/specs/2026-11-18-readme-changelog-motor-pla-mestre.md`)**: el número surt de la primera entrada del `CHANGELOG.md`. `tot.py` l'escriu també a la capçalera del README, i l'Action «Etiqueta la versió» llegeix el CHANGELOG i etiqueta la versió de cada PR (`2.58.2`: de la més nova a la més antiga, sense aturar-se). Les etiquetes de commits antics no les pot crear (permís `workflows`, `docs/TRAMPES.md`): la `v2.25.0`, de la `v2.47.0` a la `v2.58.0` i la `v2.58.1` les va posar el Víctor a mà el 18/11/2026. **Fases 2 i 3 fetes:** README i ARQUITECTURA amb totes les eines i proves, 11.700 exercicis, CHANGELOG amb 4 apartats (Afegit, Canviat, Corregit, Eliminat) i la prova `motor/prova-docs.js` (grup `base`), que falla si una eina o una prova queda sense documentar. Pla tancat: totes les etiquetes des de la 2.9.0 són a GitHub.
- **Tauler sense pantallasso (`2.55.0`, fase 1 del pla `docs/superpowers/specs/2026-11-18-admin-ordre-paginacio-pla-mestre.md`)**: comprovació silenciosa de novetats cada minut (`comprovaNovetats`) amb l'avís «Mostra-les», repintat sense esquelets (`repintaSuau`) i banda de versió nova sense recàrrega. Prova `motor/prova-admin-auto.js`. **Fase 2 (`2.56.0`):** paginació a totes les taules (25/50/100, `TPAG`), log per dia sense tall (7 dies per pàgina i «Mostra'n 50 més») i alertes de 10 en 10, amb la prova `motor/prova-admin-pagines.js`. **Fase 3 (`2.57.0`):** menú Inici · Nens · Mons · Activitat · Rànquing · Xat (el xat, secció pròpia a `?v=xat`), alertes a dalt d'Inici i fora el botó repetit del log, amb la prova `motor/prova-admin-ordre.js`. **Fase 4 (`2.58.0`):** baixada incremental amb `bn_admin_logs(…, p_des_id)` (`supabase/bn_log.sql`, aplicat a Supabase el 18/11/2026), amb la prova `motor/prova-admin-logs-sql.js`. **Fase 5:** README (apartat 9), arquitectura i captures revisats. Pla tancat.
- **Mons de Socials millorats (`2.53.0`, pla `docs/superpowers/specs/2026-11-18-mons-socials-pla-mestre.md`)**: clima amb frases, «Calcula amb el climograma» (`motor/eines/clima.js`), «Construeix el climograma», comparació i 5 mapes del temps (`2.54.0`); comarques amb el mapa a les fitxes (`mapaDem`), que s'il·lumina en tocar una comarca (`mpDemLlum`, `2.54.0`), frases de capitals, demarcacions i paranys, i esquemes.
- **Món de Castellano millorat (`2.52.0`, pla `docs/superpowers/specs/2026-11-17-mon-castellano-pla-mestre.md`)**: activitats en castellà (`motor/eines/ui-es.js`), interferències del català, 4 jocs de pintar, escoltar i puntuar ¿¡, fragments, diccionari, «¿Qué falla?», b/v, clickbait, polisèmia i esquemes.
- **Món de Català millorat (`2.51.0`, pla `docs/superpowers/specs/2026-11-17-mon-catala-pla-mestre.md`, guia `docs/MON-LLENGUA.md`)**: joc «Pinta les paraules» (`motor/eines/marca-llengua.js`), textos per puntuar, «Escolta i puntua» (`escoltaAbans`), fragments literaris, esquemes a la teoria i `per`/`clau` a les frases.
- **Tauler: Log complet per dia plegable (`2.50.0`)**: només el dia més recent obert per defecte, i «Desplega-ho tot» / «Plega-ho tot».
- **Capçalera dels mons (`2.49.0`, pla `docs/superpowers/specs/2026-11-17-capcalera-menu-pla-mestre.md`)**: menú centrat amb banda fosca (contrast ≥ 4,5), títol i nom més grans, curs en etiqueta, avatar arcade, so en un sol botó amb panell i estrelles compactes al mòbil. Ho comprova `prova-visual.js`.
- **Taller de mates visual (`2.48.0`, pla `docs/superpowers/specs/2026-11-17-mons-mates-pla-mestre.md`, guia `docs/MON-MATES.md`)**: vistes amb marca (`motor/eines/vistes-mates.js`), pistes en 3 graons, Mira pas a pas, ponts amb els manipulatius i teoria dibuixada.
- **Món d'Anglès millorat (`2.47.0`, pla `docs/superpowers/specs/2026-11-17-mon-angles-pla-mestre.md`)**: veu bilingüe (`ASSIG.veuContingut`, `trossos()` i `motor/prova-veu.js`) i frases amb buits amb `per`, `clau`, `falta`, buits comptats, «Què vol dir?» i buit a triar.
- **Blocs `g34`–`g40` (pla `docs/superpowers/plans/2026-11-17-mons-sense-interrupcions.md`, sense canvi de versió): mons nous d'una tirada**. `g38` i `g39` hi van afegir els arranjaments de les revisions, i `g40`, la documentació del motor nou al README (apartats 2, 4, 5, 6, 9, 10 i 11) i a `docs/ARQUITECTURA.md`:
  - Fusió automàtica: job «Revisa Bona Nota · tot» (exigit pel ruleset «main protegida»), `allow_auto_merge` i branques esborrades soles; l'Action «Etiqueta la versió» posa `vX.Y.Z` en arribar a `main`.
  - `motor/mons.json` és l'única font de cada món: `motor/registres.py` genera l'admin (`ASSIGS`, `COL_MON`, `XMON`, `DEMO_JOCS`), `BN_MON` i les peces de món del xat; `bn_control.sql` valida els mons pel format de l'id (aplicat a Supabase); les proves llegeixen el nombre de mons de `mons.json`.
  - Revisions automàtiques a la CI: `motor/revisa-mon.js` (contingut) i `motor/prova-visual.js` (360/390/430 px, captures com a artefacte).
  - Un sol camí: `motor/nou_mon.py`, `motor/publica.py`, `motor/prova-tot.js` i la skill `nou-mon`. Permisos locals a `.claude/settings.local.json` (sense finestres per a `gh`, `git push` i les proves).
- **Bloc `g32` (`2.46.0`, Món 8 · Biologia i Geologia: Geosfera)**:
  - Fet amb les diapositives, l'esquema de 4 fulls, l'examen i el full de respostes de la carpeta de Drive «Geosfera»: 16 temes en 4 blocs, 129 preguntes de test (17 ⚡ difícils), 16 obertes i 16 jocs (3 figures noves i un «Troba l'error del geòleg»).
  - Boss «El Gegant de Magma» amb sprite i melodia propis; la plantilla accepta `ASSIG.boss.ic` per canviar la icona central de la celebració.
  - Alta a `motor/mons.json`, `sprites.js` (sprite `volca`), `admin/index.html`, `supabase/bn_control.sql` (llistes de mons vàlids) i peces `67`–`69` del xat (`supabase/bn_xat.sql`), aplicats a Supabase.
- **Portada arcade (`index.html`)** amb entrada per nom + PIN (`4 números i 1 lletra`), rànquing amb 6 pestanyes (`punts`, `dies`, `nivell`, `setmana`, `remuntada` i `xat`), meta de la colla, insígnia d'estrelles totals clicable (`#enEst`) i accessibilitat WAI-ARIA completa.
- **Tauler d'administració (`admin/index.html`)** a `https://bonanota.net/admin/` connectat a Supabase (`agippwtqvhpxdockuigl`).
- **Bloc `g1` (Nucli)**: instal·lat i configurat amb les 3 portes de verificació (`generat`, `generadors`, `estricte`).
- **Bloc `g2` (`n2448` — Troba l'error i Llibreta)**:
  - Punt volat `·` per a la multiplicació a tot el mòdul de Matemàtiques.
  - Diferenciació visual de llibreta correcta (vora verda `.mx-llib`) vs llibreta amb error (vora vermella `.mx-llib.mx-err`) i ressaltat `.mx-lin-ok`.
  - 12 generadors `MXE` de «🔍 Troba l'error» amb posició d'error variable (`mxPos`), llargada d'opcions equilibrada (`mxPer3`, ~30% `per[0]` més llarga), Pas 3 «✍️ Escriu-ho bé», llibreta corregida completa i repàs espaiat (`window.BN_REP_TIPUS.err`).
  - Tipus de joc genèric `error: jocError` a `motor/jocs_generics.js` i nou joc `err-clima` («🔍 Troba l'error al climograma») a `motor/dades/socials.js`.
- **Bloc `g3` (`MILLORES.md` — UX, dreceres de teclat i accessibilitat WAI-ARIA)**:
  - Dreceres de teclat globals (`1`–`4`, `Espai`, `←`/`→`, `Enter`, `Escape`), barra contextual `.tema-nav`, botó `⏸ Pausa` als reptes amb temps, millores a `#popEst` i rols/focus WAI-ARIA a la portada i a tots els mons.
- **Bloc `g4` (`n2446` — Habilitat modular de PDFs `skills/bona-nota/`)**:
  - `SKILL.md` (95 línies), `INVENTARI.md`, `CANVIS.md`, 11 fitxers a `references/`, `assets/base.css`, `scripts/bonanota_pdf.py` i paquet `skills/bona-nota.zip` verificat amb WeasyPrint.
- **`n2490` — Rànquing al mòbil i actualització automàtica**:
  - Cinta de notícies feta de peces petites (`tickerHs`): ja no es queda quieta a l'iPhone i la primera notícia surt de seguida.
  - Festa (5 tocs): capa només a la part visible, focus de llum en feixos petits (sense `mix-blend-mode`), el terratrèmol sacseja les peces visibles i no la caixa sencera; sense `backdrop-filter` a la finestra del rànquing.
  - Pestanyes: cada toc esborra els efectes de l'anterior (màxim ~20 peces), menys peces al mòbil, el rètol surt a la vista i tocar la pestanya activa torna a fer l'efecte.
  - Actualització automàtica (`motor/eines/actualitza.js` + `versio.json`) a la portada i als mons; `sprites.js?v=…`; el service worker no guarda `versio.json` i baixa la còpia inicial sense memòria cau.
  - Arreglat: els errors de «Troba l'error» de mates tornen a entrar al repàs espaiat (la prova estricta de Divisibilitat tornava a fallar).

- **`n2497` — Perfil arcade (`perfil/`)**:
  - Pàgina «PLAYER SELECT» on el nen tria animal, perfil arcade (50 insígnies noves a `sprites.js`: `BN_SKILLS`) i estil (Clàssic / Ofensiva / Tàctica), amb animacions, so, Sorpresa i desat al núvol (`supabase/bn_aspecte.sql`: columna `aspecte` + `bn_aspecte_desa` + `bn_aspectes`).
  - Es veu al rànquing, a la salutació de la portada, a la salutació dels mons (que ara carreguen `sprites.js`) i al tauler.
  - Prova nova `motor/prova-perfil.js` a l'Action. Especificació: `docs/superpowers/specs/2026-11-09-perfil-arcade-design.md`.

- **`n2528` — Xat de la colla amb crèdits (2.11.0, publicat i actiu)**:
  - Pestanya «Xat» al rànquing: els nens es parlen amb frases del catàleg (26 frases i 69 peces, cap text lliure). Cada 10 ⭐ d'avui donen 1 frase, fins a 5 al dia. Hi ha bafarades al podi, la targeta «Xat de la colla», el botó «Digues-li…», la cinta, «Ben dit» i el missatge del dia (sense premi).
  - Base de dades: `supabase/bn_xat.sql` i `supabase/bn_control.sql` (aplicats a Supabase: taules `bn_priv.xat_*`, horari automàtic del xat i obertura/tancament de mons per separat).
  - Admin: pestanya «Xat» (moderació, silencis, configuració, horari automàtic, catàleg i peça nova) i targeta «Control ràpid: Xat, Horari i Mons» al Tauler (`2.17.0`).
  - Proves a l'Action: `motor/prova-xat-sql.js`, `motor/prova-xat.js`, `motor/prova-admin-xat.js`, `motor/prova-control-sql.js` i `motor/prova-admin-alta.js`.

- **Revisió del tauler i seguretat (`n2536`/`n2537` i `#33`, 2.12.0 → 2.19.0, publicat i actiu)**:
  - Fitxa «Al núvol» i «Nens nous» (`2.12.0`), apartat «Benestar» (`2.13.0`), «Combos i repàs» i «Errors pendents de la colla» (`2.14.0`), `regles.json` extret de la plantilla (`2.15.0`), nivells al tauler (`2.16.0`), panell «Control ràpid: Xat, Horari i Mons» (`2.17.0`), bloqueig de 5 intents de PIN fallits a totes les funcions (`2.17.1` i `2.18.1`, `#33`), filtre `#fNen` amb tots els nens + paginació de `bn_admin_logs` + còpies de `xat_*` + canvi de nom amb missatges/vots/silencis del xat (`2.19.0`).

- **Bloc `g5` (`docs/BON-US.md` PRs C–G · 2.20.0 i 2.21.0, publicat i actiu)**:
  - Fases del món (`aprendre`, `vigilia`, `despres`, `supabase/bn_bon_us.sql`), pla de 10 dies (`#plaDia`), botó «Demà tinc examen» (màx. 2 dies/món), descans de 25 min registrat (`fet`/`salta`) amb límit de 2 salts (3 a la vigília), avís amable als 60/120 min, franja de nit (`21:30`/`22:00`) amb mode suau automàtic, textos amables de mentalitat de creixement, pestanya «Dies» («Dies d'estudi») al rànquing (`bn_ranking_mons`) i senyals nous `fa_descans`, `salta_descans` i `examen_dema` al Benestar.

- **Bloc `g6` (`2.22.0`, guia per a les famílies, `bn-corregeix` i neteja)**:
  - Pàgina pública `https://bonanota.net/pares/` (`pares/index.html`, especificada a `docs/superpowers/specs/2026-11-11-pagina-pares-design.md`), enllaçada des de la portada i verificada amb `motor/prova-pares.js`.
  - Pàgina pròpia `404.html` a l'arrel (autocontinguda i amb totes les rutes absolutes `/` perquè es serveix a qualsevol profunditat), suport a `motor/local.py`, filtre `resp.ok` a `sw.js` i prova `motor/prova-404.js`.
  - Aplicat `supabase/bn_fotos.sql` i desplegada l'Edge Function `bn-corregeix` (`--no-verify-jwt`) a Supabase `agippwtqvhpxdockuigl` amb CORS actiu per a `https://bonanota.net` i prova `motor/prova-fotos-sql.js` (només falta definir el secret `ANTHROPIC_API_KEY` a Supabase quan es vulgui activar la lectura d'imatges amb Claude).
  - Esborrat `motor/jocs_generics.js` (còpia antiga que no carregava cap pàgina).
- **`n2564` — Frases amb buits (`2.25.0`)**:
  - Tipus de joc nou `frases` a la plantilla (`jocFrases`): frases per triar, escriure o ordenar, amb pista, frase sencera, traducció, perquè i veu en anglès; els errors entren al repàs espaiat (`BN_REP_TIPUS.frase`).
  - Món d'Anglès: 7 jocs de frases (84 frases, 8 per partida) i botó «Practica-ho amb frases» a la fitxa de cada tema.
  - Qualsevol altre món en pot tenir afegint jocs `tipus:"frases"` a les seves dades.

- **Blocs `g7`, `g8` i `g9` (`2.23.0` i `2.24.0`, publicats i actius)**:
  - Món 7 (`angles/t2`) completat al 100 % (`19` preguntes difícils a `dificultat.json`, `motor/ilu/angles.svg`, sprite `cinema` a `sprites.js`, peces `64`–`66` del xat i presència a `/admin/?demo`).
  - CI «Revisa Bona Nota» paral·lelitzada en 4 blocs (`base`, `sql`, `interficie` i 7 `mons` en matriu amb memòria cau de Chromium), baixant el temps de revisió de ~18 min a ~3,5 min (`g8`).
  - Desmarcat en un toc de «Demà tinc examen» prement «Has marcat examen demà · desmarca ✕» (`#btExDemaTreu`), sincronitzat al núvol (`S.vigilia_mod`) i al Benestar (`accio: 'treu'`) (`g9`).
  - Funció `public.bn_admin_dificultat` (`supabase/bn_admin_dificultat.sql`, desplegada a Supabase i provada amb `motor/prova-dificultat-sql.js`) i `motor/dificultat.py --proposa` llestos per a l'issue `#16`.

- **Bloc `g10` (`2.26.0`, Mode tast anònim, publicat i actiu)**:
  - Tres portes d'entrada sense compte ni PIN (`/?tast=1`, `/<mon>/?tast=1` i `#btParesTast` a `/pares/`), mostra del Tema 1 (`fitxa` + `targetes` + 5 preguntes explicades), del primer joc (`ASSIG.jocs[0]`) i de l'enunciat `OB[0]` en mode lectura; la resta obre `convidaPin()`.
  - 100 % anònim: zero crides d'escriptura a `bn_log` ni RPC d'usuari, zero estrelles ni rànquing, xat en mode lectura, memòria efímera a `sessionStorage` que no toca `localStorage` dels germans, noms reservats (`nomProhibit` + `bn_priv.nom_prohibit` aplicat a Supabase) i prova E2E `motor/prova-tast.js`.

- **Bloc `g11` (`2.27.0`, Dificultat real de les preguntes al tauler i neteja de branques)**:
  - Apartat «⚡ Dificultat real de les preguntes» (`#dificultat` / `#tDif`) al Tauler d'`admin/index.html` (amb `motor/prova-admin-dificultat.js`), que llegeix `bn_admin_dificultat`, compara en directe amb `motor/dificultat.json` (`➕ Proposa ⚡`, `➖ Revisa ⚡`, `⚡ Confirmada`, `Fàcil`) i permet baixar el JSON per a `motor/dificultat.py --proposa`.
  - Netejades les 20 branques remotes antigues ja fusionades i la nota local obsoleta `.nucli/atura-n2537.md`.

- **Bloc `g12` (`2.28.0`, Frases amb buits a Català i Castellà)**:
  - 6 jocs nous `tipus:"frases"` (72 frases) a `motor/dades/catala.js` i 6 jocs nous `tipus:"frases"` (72 frases, amb veu `es-ES`) a `motor/dades/castellano.js`, amb botó «✍️ Practica-ho amb frases» enllaçat des dels 12 temes de Català i els 15 de Castellà.

- **Bloc `g13` (`2.29.0`, Premi al missatge del dia al xat, botó foto arxivat i auditoria mòbil)**:
  - Xat de la colla (`index.html`, `supabase/bn_xat.sql`): corona «👑 Missatge d'ahir» (`mdd_ahir`), insígnia «👑 Ahir» als missatges del guanyador i premi d'**1 crèdit extra** l'endemà (`premi_ahir`, topall `max_dia + 1`), sense tocar `bn_log` ni les estrelles.
  - Matemàtiques (`motor/dades/divisibilitat.js`): `foto: false` per amagar temporalment «📷 Fes una foto del full» mentre `ANTHROPIC_API_KEY` resta arxivat.

- **Bloc `g14` (`2.30.0`, Nou panell d'administració — Fase 1: base, navegació, Inici i Configuració)**:
  - `admin/index.html` reorganitzat en 5 eixos (`Inici`, `Nens`, `Mons`, `Sessions`, `Rànquing`) amb barra inferior fixa al mòbil (`≤ 767 px`), accés `Configuració` (`⚙`) a la capçalera, gestor d'URL (`?v=…&id=…&tab=…&p=…`), càrrega d'RPC sota demanda, component `taula()` compacte (~36 px, `tabular-nums`, màxim 8 columnes), ajudes plegables `(i)`, semàfor unificat (`bé`/`avís`/`malament`), panell lateral `#panell` i vistes `Inici` + `Configuració` (`horaris`, `cataleg`, `llindars`, `copies`) completes.

- **Bloc `g15` (`2.31.0`, Nou panell d'administració — Fase 2: Nens, Fitxa completa, Benestar i Sessions)**:
  - `Nens` amb `Llista` compacta (4 KPIs sense subtítol + taula de 7 columnes amb constància, estrelles/nivell i semàfor de benestar, sense duplicats d'Inici) i `Benestar` del grup i fases/dates d'examen.
  - `Fitxa del nen` completa (`?v=nens&id=<nen>&tab=…`) amb selector ràpid `#selFitxaNen` (canvia de nen mantenint la pestanya activa) i 4 pestanyes sota demanda (`Resum i estrelles`, `Aprenentatge` amb domini/fallades/combos/obertes al panell lateral, `Sessions i benestar` amb semàfor individual i cronologia al panell lateral, i `Núvol i gestió` amb progrés al núvol, drecera a còpies i gestió del compte).
  - `Sessions` amb `Sessions` (filtres locals només aquí + cronologia al panell lateral), `Activitat` (inclosa evolució diària d'estrelles per origen `bn_admin_fonts_dia`) i `Registre` (1.500 files visibles + CSV complet).

- **Bloc `g16` (`2.32.0`, Nou panell d'administració — Fase 3: Mons, Fitxa del món i autorefresc)**:
  - `Mons` amb 3 sub-pestanyes (`Llista` de 7 columnes amb 0 KPIs i interruptor directe d'obertura/tancament, `Domini global` i `Dificultat real`).
  - `Fitxa del món` (`?v=mons&id=<mon>&tab=…`) amb selector ràpid `#selFitxaMon` i pestanyes `Resum i notes`, `Domini i errors`, `Obertes` (detall a `#panell`) i `Taller` (només a matemàtiques).
  - Autorefresc automàtic en segon pla cada 30 s, en tornar a la pestanya i en canviar de vista (especialment útil a `?v=sessions&p=curs`), conservant scroll i cerques actives, i lectura dual `tanca_h`/`obre_h` + `tanca_min`/`obre_min` a `Configuració → Horaris`.

- **Bloc `g17` (`2.33.0`, Horari automàtic connectat als mons i diàleg d'avís nocturn)**:
  - Els 7 mons i la portada llegeixen `bn_estat_web.horari` (sincronitzat amb `Configuració → Horaris` i refrescat en directe cada 2 min / `visibilitychange`), `#avisNitWrap` passa a ser global a totes les pantalles del món (fitxes, tests, jocs, obertes i exàmens), salta el diàleg amable `#modalNit` amb recordatori cada 15 min i la portada mostra `#avisNitPortada`.

- **Bloc `g18` (`2.34.0`, Informe complet de la Fitxa del nen i Log complet per dia a Sessions)**:
  - Botons `Informe HTML / PDF` (`#btInfHtml`) i `Informe .md` (`#btInfMd`) a `?v=nens&id=<nen>` amb totes les dades de les 4 pestanyes, i vista `Log complet per dia` a `Sessions` amb filtres per món, nen, data (`#fDia` + `#fDiaCal`), tipus i cerca.

- **Bloc `g19` (`2.35.0`, Nou panell d'administració — Fase 4: Rànquing i Xat)**:
  - `Rànquing → Classificació` amb 4 KPIs sense subtítol (`Nens visibles`, `Nens amagats`, `Estrelles del període`, `Missatges avui`), selector `Total`/`Per món` (`#rkMon`)/`Setmana` via `bn_ranking_mons`, taula `#tRk` de 5 columnes amb interruptor directe `Visible` d'1 clic (`bn_admin_usuari` `'amaga'`) i bloc inferior `#rkAmagats` amb interruptor per tornar a mostrar els nens amagats (`'mostra'`).
  - `Rànquing → Reptes` compactat i `Rànquing → Xat` amb interruptor `#xatModSw` d'1 clic, taula `#tXMsgs` de 5 columnes sense desbordament al mòbil i bloc de `Silenciats`.

- **Bloc `g20` (`2.36.0`, Nou panell d'administració — Fase 5 completada: neteja final, 7 mons a Dificultat/Domini i documentació)**:
  - Els 7 mons es mostren sempre a `Mons → Dificultat real` i `Mons → Domini global` encara que tinguin `< 8` respostes per pregunta o sense activitat al període, amb resum clar a la capçalera i accés d'1 clic a `Totes`.
  - Neteja definitiva de codi/CSS obsolet a `admin/index.html`, invariant `≤ 8` columnes verificat a `motor/prova-admin-alta.js` i documentació (`docs/ARQUITECTURA.md`, `README.md`, `docs/XAT.md`, `docs/BENESTAR.md`) actualitzada.

- **Bloc `g21` (`2.37.0`, Alertes plegables amb filtres, Llindars editables a Supabase i mons dels més nous als més antics)**:
  - `Inici → Alertes` (`#alertes`) plegable amb resum de pastilles (`malament`, `avís`, `informatiu`), auto-plegat quan no hi ha cap alerta urgent, 3 desplegables de filtre (`#fAlGrav`, `#fAlTipus`, `#fAlAssig`), enunciat real de `admin/preguntes.json` i drecera `⚙ Ajusta`.
  - `⚙ Configuració → Llindars` (`?v=config&tab=llindars`) editable amb desat i restauració a Supabase (`bn_priv.config` clau `'llindars'`, desplegat a `agippwtqvhpxdockuigl`), aplicable en directe a `bn_admin_alertes` (6 regles) i `bn_admin_benestar` (11 senyals de vigilància).
  - Ordre dels mons invertit a la portada (`index.html`), als mons (`MONS`) i a l'admin (`ASSIGS` i `monsLlista()`): surten primer els més nous (`MÓN 7` → `MÓN 1`).

- **Bloc `g22` (`2.38.0`, Pestanya «🧠 Remuntada» per errors recuperats al repàs i Configuració del rànquing `XX primers` a l'admin)**:
  - `public.bn_ranking_remuntada()` (`supabase/bn_ranking_remuntada.sql`, desplegada a `agippwtqvhpxdockuigl`) suma **+1 🧠** per cada error encertat al repàs (`bones` + numeradors d'`ext`, topall 20 per sessió) i **+2 🧠 extra** per cada error que arriba al 3r repàs i queda après per sempre (`apr`), en els últims 7 dies i conservant les capses `[0, 3, 7]`.
  - Etiquetes de la pestanya `Remuntada` i del premi *Remuntada de la setmana* a `index.html` ajustades a `errors recuperats` / `Repàs`, amb proves PGlite (`motor/prova-bon-us-sql.js`) i Playwright (`motor/prova-xat.js`).
  - `⚙ Configuració → Rànquing` (`?v=config&tab=ranquing`, desat a `bn_priv.config` clau `'ranquing'` via `bn_control.sql` i servit a `bn_estat_web().ranquing`): permet ajustar quants primers jugadors es mostren (`top`: `3..100`, per defecte `Top 10`), si qui queda fora del tall veu la seva pròpia fila (`mostrar_propia`), si el rànquing està obert o en pausa (`actiu`), la pestanya inicial, les pestanyes visibles, els premis i els llindars de la «Meta de la colla».

- **Bloc `g23` (`2.39.0`, Pastilles de repàs i examen a la portada, botonet «🤔 Pregunta confusa?» i eliminació de «Pròximament»)**:
  - Portada (`index.html`, `motor/tot.py`, `bn_control.sql`): cada targeta de món mostra `🧠 X per repassar` (errors de `S.rep` amb `prox <= avui`) i `📅 Examen …` (prioritzant `bn_estat_web().examens` sobre `S.vigilia_dies`), i s'elimina la targeta final `🔒 PRÒXIMAMENT`.
  - Motor (`motor/plantilla-estudi-interactiu.html`, `bn_bon_us.sql`): botonet discret `🤔 Pregunta confusa?` després de respondre una pregunta (`q.id`), amb 3 motius tancats (`enunciat`, `resposta`, `pista`), topall de 2 avisos/dia i món, 0 ⭐ i event `'dubte'` a `bn_log` (`bnProvaDubte`).
  - `admin/preguntes.json` exporta ara `"dif": 1 | 3` des de `motor/dificultat.json`.

- **Bloc `g24` (`2.40.0`, Full d'examen d'1 pàgina A4, agregació de dubtes i descàrrega de `dificultat.json` al tauler d'admin)**:
  - `Fitxa del nen` (`admin/index.html`): botó `Full d'examen (1 pàg.)` (`#btFullExamen`) que genera un full A4 per a l'alumne amb preguntes fallades + resposta bona en verd, temes per repassar, idees clau d'obertes / Taller i 3 passos tranquils abans de l'examen.
  - `bn_admin_dificultat.sql` (desplegat a `agippwtqvhpxdockuigl`) i `admin/index.html`: agregació de `'dubte'` per pregunta i motiu (`dubtes`, `dubtes_nens`, `dubtes_motius`, fins i tot amb `0` respostes), filtre `🤔 Dubtes`, pastilla `🤔 N`, filtre `Preguntes confuses` al log, contrast explícit `fitxer vs real` i botó `⚡ Proposa dificultat.json` (`#btProposaDif`).

- **Bloc `g25` (`2.41.0`, Detall de preguntes confuses per món/tema/nen, pestanya «Missatges al nen» i configuració de tancament nocturn de mons)**:
  - `bn_admin_dificultat.sql` i `admin/index.html`: taula directa `#tDifDubBox` de 6 columnes a `Mons → Dificultat real` (i 5 a `Fitxa del món`) amb el món, tema, activitat d'origen (`test` / `repas` / `examen` / `examen-real`), pregunta amb resposta correcta, nen i motiu (`dubtes_detall` i `dubtes_llista`).
  - `Nens → Missatges al nen` (`?v=nens&tab=missatges`): catàleg visual filtrable dels 13 missatges de Bon Ús i Benestar que pot veure l'alumne amb valors vius i explicació de quan i per què surten.
  - `bn_control.sql` i `Configuració → Horaris`: opció `horari.tanca_mons` (`#xcTancaMons`, «Tanca també els mons a la nit») i `mons_tancats_nit` a `bn_estat_web()`.

- **Bloc `g26` (`2.42.0`, Horari nocturn propi dels mons `22:00 → 08:00` a Admin i Portada + 2 festes noves al rànquing)**:
  - `bn_control.sql` (desplegat a `agippwtqvhpxdockuigl`) i `admin/index.html`: camps propis `mons_tanca_h` / `mons_obre_h` (`#xcMonsTancaH` → `#xcMonsTancaH` / `#xcMonsObreH`, per defecte `22:00 → 08:00`) a `Configuració → Horaris`, independents de l'horari del xat, i etiqueta `👥 Tot el grup` a `Inici → Alertes`.
  - `index.html`: apagat nocturn automàtic de totes les targetes dels mons (`🌙 DESCANS`, `🌙 FINS HH:MM`, `#avisNitPortada`) i reobertura automàtica a l'hora d'obertura, més 2 festes noves al rànquing (`🚀 GRAVETAT ZERO!` i `🐉 FOC DE DRAC!`).

- **Bloc `g27` (`2.43.0`, Celebracions audiovisuals dels 7 Bosses, tancament nocturn dins dels mons i guia de variants)**:
  - `motor/plantilla-estudi-interactiu.html` i `motor/dades/*.js`: 8 sprites 16×16 (`drac`, `cometa`, `borrasca`, `gegant`, `signes`, `faltas`, `fantasma`, `monstre`), 7 efectes motion (`BOSS_FX_CFG`), 7 fanfares WebAudio (`BOSS_MUS`), suport de `pix` i `notes` a mida per a nous mons, medalla `🏆`, botó `🎬 Celebració`, `?demoBoss=1`, prova `bnProvaBossFesta` i guia `docs/BOSS-I-EFECTES.md`.
  - Tancament i reobertura nocturna automàtica també dins dels 7 mons (`horariMonsSrv()`, `esMonsTancatsNit()`, `actualitzaTancamentMon()`), verificada a `bnProvaBonUs`.
- **Bloc `g28` (`docs/NOU-MON.md`)**: llista de comprovació única pas a pas per crear nous mons.
- **Bloc `g29` (`2.44.0`, Horari diferent de cap de setmana —dissabtes i diumenges— per tancar i obrir els mons)**:
  - `supabase/bn_control.sql`, `admin/index.html`, `index.html`, `motor/plantilla-estudi-interactiu.html`: interruptor `#xcMonsCap` i franja pròpia `#xcMonsCapTancaH` → `#xcMonsCapObreH` (`mons_cap_actiu`, `mons_cap_tanca_h`, `mons_cap_obre_h`), helper compartit `bn_priv.mons_en_horari_tancat()` i avaluació automàtica a portada, mons i tauler d'admin.
- **Versions `2.65.0`–`2.67.1` (9 mons actius, Gamificació Pilars 1–5, Camí d'evolució, Admin Onades 1–4 i redisseny compacte a `1160px`)**:
  - **Gamificació sana (`2.65.0`, `docs/BON-US.md` §6):** Bosses 2.0 (3 fases, Cop Crític `×1,5`, `🛡️ Escut de Coneixement`, àudio v3 ADSR i avís de fase `.boss-fase-av` d'alt contrast `2.67.1`), `🏅 Àlbum del món` (6 segells), `❄️ Rescat d'errors en gel`, Duel contra el rècord (`👻`) + Avatar reactiu (`#avReac`), **Boss Cooperatiu de la Classe** a la portada, i **Camí d'evolució + 5 complements èpics** a `/perfil/` sincronitzats a portada, rànquing i 9 mons (`supabase/bn_aspecte.sql`).
  - **Tauler `/admin/` (`2.65.0`–`2.66.0`):** Matriu de preparació de classe (`supabase/bn_admin_matriu_mon.sql`) + Informe de classe (`PDF/HTML` + `.md`), resum agregat de Nens (`supabase/bn_admin_nens_resum.sql`) + `CACHE` unificada, «Qui necessita ajuda avui» + `Copia resum` a `Inici`, `Revisió (.md)`, `🧹 Higiene de comptes`, 5 KPIs en 1 fila a `Activitat → Sessions`, taula transparent de desbloquejos a `Configuració → Llindars` + 14a targeta a `Missatges al nen`, i secció pròpia **`Control ràpid` al menú lateral (`?v=control`)** amb graella de mons al 100 % d'amplada.
  - **Redisseny dels mons (`2.66.0`–`2.67.0`):** inici compactat (Opció B: Hero+Nivell+PIN fusionats, `.inici-hub`, Missions plegables, Àlbum 1 línia) i **Blocs de temes intel·ligents a `1160px`** (Opció A: emparellament de blocs curts `n ≤ 2`, graella equilibrada `.grid[data-n]` sense òrfenes i `Preguntes obertes` al 100 %).

## En curs
- **Estrelles (`n2505` estudi, `n2506` pla)**: decisions aprovades el 9/11/2026. Implementació en 3 PR: #13 mesurar i tapar forats (v2.8.0, fet: combo net, repàs que paga, barra de ratxa, targeta amb totes les fonts, `est` al registre i orígens fiables al tauler), #14 triple combo a les obertes (v2.9.0, fet: ratxa d'obertes bones, resposta de 10 i filtre de frases) i #15 super combo de preguntes difícils (v2.10.0, fet: marca ⚡, super combo i 130 difícils a `motor/dificultat.json`); #16 dificultat calculada: el SQL (`bn_admin_dificultat`) i `dificultat.py --proposa` ja són actius, pendent d'acumular prou respostes (l'11/11/2026: 362 preguntes vistes, 95 amb ≥ 5 respostes i 40 amb ≥ 8, de 625 totals). Estudi: `docs/superpowers/specs/2026-11-09-estrelles-estudi.md` · pla: `docs/superpowers/plans/2026-11-09-estrelles-combos.md`.
- Preguntes obertes: la fase 2, correcció amb IA, queda per decidir quan hi hagi dades del tauler.

## Pendent
- Xat de la colla: per disseny («Treu el PIN» no amaga res, `prova-xat-sql.js` §11), el rànquing i la llista de companys inclouen qui té activitat a `bn_log`; si algú entra amb un nom inventat, l'admin el pot amagar o esborrar des d'`/admin/` i desapareix tant del rànquing com del xat.
- Foto del quadern (`bn-corregeix`, arxivat de moment): el SQL i la funció ja són desplegats a Supabase (`foto: false` a `divisibilitat.js` mentrestant); quan es vulgui activar l'enviament a Claude caldrà desar `ANTHROPIC_API_KEY` als Secrets d'Edge Functions i tornar `foto: true`.
