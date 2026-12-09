# Pla Mestre SDD · Retirada de la Pestanya «Exàmens» del Panell `/admin/`

- **Document:** `docs/SDD-RETIRADA-ADMIN-EXAMENS.md`
- **Versió:** 1.0 (Proposta per a aprovació)
- **Data:** 2026-12-09
- **Objectiu:** Retirar la pestanya **`Exàmens`** del tauler d'administració (`/admin/index.html`) i la seva generació auxiliar (`admin/examens.json`), mantenint **100 % intacta** l'experiència d'Exàmens Reals A/B i l'exportació en PDF A4 per a l'alumne (i les dades històriques a Supabase).

---

## 1. Diagnòstic i Impacte

### Per què es retira
- L'alumne ja pot fer l'examen (Versió A / B), desar-lo al núvol i descarregar/imprimir directament el **PDF A4 amb les seves respostes** (tant en entregar com des del desplegable *«Els meus exàmens entregats»*).
- La correcció es fa externament (paper/PDF). Per tant, mantenir una pestanya dedicada a `/admin/` afegeix un botó innecessari al menú lateral i a la barra inferior mòbil (10 botons → tornem a **9 botons** més còmodes).

### Què NO es toca (zero regressions)
- **Costat alumne (`castellano/historias/` i futurs mons amb `motor/examens/*.json`):** segueix funcionant al 100 % (pestanya `Examen`, Versió A/B, mode focus 50 min, checklist centrat, exportació PDF A4 via `assets/bonanota-examen-pdf.js`, historial *«Els meus exàmens entregats»* sincronitzat amb Supabase).
- **Activitat i estadístiques existents a `/admin/`:** els exàmens tipus test (`Examen sorpresa`, `Examen de veritat`) a *Nens*, *Mons* i *Activitat* NO es toquen.
- **Base de dades Supabase (`bn_priv.examens_intents`, `bn_priv.examens_config`):** NO s'esborra cap taula ni cap dada històrica. Les entregues dels alumnes continuen desant-se a `bn_priv.examens_intents` perquè l'alumne pugui recuperar el seu historial i tornar a baixar els PDFs des de qualsevol dispositiu.

---

## 2. Abast Tècnic Exacte (Fitxers Afectats)

| Fitxer | Canvi exacte |
|---|---|
| **`admin/index.html`** | 1. Eliminar `<script src="../assets/bonanota-examen-pdf.js"></script>` (línia 822).<br>2. Treure `["examens","Exàmens","examen"]` de `MENU` (9 botons), treure `"examens"` de `VISTES_OK`, `TABS_DEF`, `titols` i el dispatch `if(VISTA==="examens")...`.<br>3. Redirecció neta de compatibilitat: si algú entra a `/admin/?v=examens` (marcador antic), redirigir suaument a `inici` sense error.<br>4. Eliminar el bloc `// ====================== EXÀMENS REALS ...` (`EX_CATALOG`, `EX_DEMO_DATA`, `carregaCatalegExamens`, `rpcExamens`, `exObrePdf`, `vistaExamensSeccio`, ~150 línies). |
| **`motor/tot.py`** | Eliminar el bloc `# 3b1` que generava `admin/examens.json` (línies 163–181). |
| **`admin/examens.json`** | Esborrar el fitxer generat del repositori (ja no el consumeix ningú). |
| **`motor/prova-admin-ordre.js`** | Tornar l'ordre esperat del menú a **9 elements** (`Inici · Control ràpid · Nens · Mons · Activitat · Rànquing · Xat · Bústia · Còpies`) i barra inferior mòbil de **9 botons** (360 px i 390 px). |
| **`CHANGELOG.md` + `README.md`** | Pujar versió a **`3.6.2`** (`### Eliminat`) i actualitzar la menció d'`/admin/` a la documentació. |

---

## 3. Pla d'Execució (1 sola fase atòmica · `v3.6.2`)

Com que el canvi és molt acotat, net i reversible, s'executa en **1 sola fase** (`RET-01 · v3.6.2`):

1. **Branca nova des de `main`:** `refactor/retirar-admin-examens`.
2. **Neteja d'`admin/index.html`, `motor/tot.py` i eliminació d'`admin/examens.json`.**
3. **Actualització de `motor/prova-admin-ordre.js`** (9 botons desktop + mòbil).
4. **Actualització de `CHANGELOG.md` (`3.6.2`) i `README.md`.**
5. **Verificació completa:**
   - `python3 motor/tot.py`
   - `node motor/prova-admin-ordre.js` (verifica els 9 botons a 1280 px, 390 px i 360 px, i 0 errors JS)
   - `node motor/prova-examens.js` (verifica que el costat alumne + PDF A4 dels 11 arquetips segueix 100 % verd)
   - `node motor/prova-mons.js`, `node motor/prova-docs.js`, `node motor/prova-generadors.js`
   - Comprovació visual al navegador a `/admin/?demo=1` i `/admin/?demo=1&v=examens` (comprovant que cau net a *Inici* sense errors de consola).
6. **Segellat amb `nucli ship seal` i PR amb auto-merge cap a `main`.**

---

## 4. Riscos i Rollback
- **Risc:** molt baix (només s'elimina UI d'`/admin/`; zero canvis a la base de dades ni als mons d'estudi).
- **Rollback:** `git revert` del commit de merge recupera la pestanya en 1 minut si mai es volgués tornar a activar.

---

## 5. Decisions ràpides abans d'executar
1. **Confirmes mantenir les dades d'entregues a Supabase (`bn_priv.examens_intents`)** perquè l'alumne pugui continuar veient *«Els meus exàmens entregats»* i baixant el PDF des de qualsevol dispositiu? *(Recomanat: **Sí**).*
2. **Confirmes aplicar aquesta retirada en 1 sola fase (`v3.6.2`)?**
