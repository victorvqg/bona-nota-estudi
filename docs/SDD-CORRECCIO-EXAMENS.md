# Pla Mestre SDD · Solucionaris Privats (Pujada en Crear Món) i Correcció Automàtica

**Data:** 2026-12-09 *(v2 — integrat el flux de pujada del solucionari al crear cada món + fidelitat al Solucionari i Full de correcció A4 real)*  
**Estat:** Proposta pendent d'aprovació *(Mode només planificació — **cap fitxer de codi, SQL ni configuració modificat**)*  
**Àmbit:** `admin/index.html`, `assets/bonanota-examens.js`, `supabase/functions/bn-corregeix-examen/index.ts` (nova Edge Function), `supabase/bn_examens_ia.sql`, `docs/MON-EXAMEN.md`, `motor/prova-correccio-examens.js`.

> **Regla d'or de seguretat (Solucionari 100% Backend-Only):**
> - **L'alumne NO rep ni veu MAI el solucionari** (ni respostes model, ni criteris, ni errors típics, ni al repo públic).
> - **En crear cada món nou**, el flux entrega **2 sortides separades**:
>   1. `motor/examens/<monId>.json` *(públic, només enunciats)* → va al repo i es compila al món.
>   2. `solucionari-<monId>.json` *(privat, format `bn-solucionari-v1`)* → **es puja directament des d'`/admin/?v=examens&tab=control` amb 1 clic** (importador de fitxer `.json`, accepta Versió A i B juntes) cap a `bn_priv.examens_solucionaris`, sense pujar-lo mai al repo públic.
> - La correcció automàtica s'executa **100% al servidor** (Edge Function de Supabase amb `SUPABASE_SERVICE_ROLE_KEY`), que llegeix en privat les respostes de l'alumne (`bn_priv.examens_intents`) i el solucionari (`bn_priv.examens_solucionaris`), calcula la nota `/10` i el diagnòstic **A–E**, i retorna a l'alumne **només l'Informe Final i el Full de Reforç**.

> **Regla permanent de drets d'autor (`AGENTS.md`):** Tots els solucionaris i comentaris estan **100% nets de noms d'editorials, números de pàgina i mencions «del llibre»**.

---

## 1. Diagnòstic Actual (Què falta per tancar el cercle)

Ara mateix tenim en producció (`v2.105.0`):
- ✅ L'alumne pot fer i entregar l'examen de **Castellà U4 (Versió A i B)** a `bonanota.net/castellano/historias/` i les seves respostes es desen a `bn_priv.examens_intents`.
- ✅ L'administrador pot veure els intents a `bonanota.net/admin/?v=examens` i té la taula privada `bn_priv.examens_solucionaris`.

**Què falta ara mateix:**
1. **No hi ha els solucionaris carregats** a `bn_priv.examens_solucionaris` (ni per a Castellà U4 Versió A ni Versió B), ni un botó per imprimir el Solucionari + Full de correcció A4 des d'`/admin/`.
2. **La correcció manual a `/admin/` és massa bàsica:** ara només hi ha un camp numèric de nota total; falta una **rúbrica clicable pregunta per pregunta i criteri per criteri** (veient costat a costat *Resposta alumne* vs. *Resposta model* + *Criteris* + *Error típic* + selector **A–E**).
3. **No hi ha correcció automàtica:** quan l'alumne entrega l'examen, queda *Pendent de correcció* i no s'avalua sol.

---

## 2. Arquitectura de Solucionaris Privats i Correcció Automàtica

```mermaid
flowchart LR
    A["Alumne entrega examen<br/>(nom + PIN)"] --> B["bn_examen_desa<br/>(bn_priv.examens_intents)"]
    B --> C{"ia_activa = true?"}
    C -- "Sí (Automàtic)" --> D["Edge Function<br/>bn-corregeix-examen"]
    C -- "No (Manual/Admin)" --> E["/admin/?v=examens<br/>Pendent de correcció"]
    E -- "1 clic: Corregeix amb IA" --> D
    E -- "Rúbrica clicable (0 €)" --> F["bn_admin_examen_edita"]
    S[("bn_priv.examens_solucionaris<br/>(100% privat, SERVICE_ROLE)")] --> D
    S --> E
    D --> G["Capa 1: Determinista (0 €)<br/>+ Capa 2: Claude (obertes + A-E)"]
    G --> H["Desa nota /10, detall i A-E<br/>a bn_priv.examens_intents"]
    F --> H
    H --> I["Alumne veu Informe + Full de Reforç<br/>(ZERO solucionari)"]
```

### 2.1. Motor Híbrid en 2 Capes (`supabase/functions/bn-corregeix-examen/index.ts`)

1. **Capa 1 · Autocorrecció determinista (0 €, instantània, 100% exacta):**
   - Avalua sense gastar tokens els camps tancats/objectius definits al solucionari:
     - `relaciona_i_dedueix`: caselles `a..d`
     - `afirmacio_trampa`: botó `Sí / No`
     - `concorda_classifica`: forma concordada + `1 / 2` terminacions
     - `ortografia_regla`: les 8 lletres `b/v`
     - `trampa_bilingue`: les 4 traduccions exactes
2. **Capa 2 · Correcció automàtica amb Claude (`ANTHROPIC_API_KEY` ja existent a Supabase):**
   - Llegeix des del servidor (mai des del navegador) les respostes obertes/justificades de l'alumne + el solucionari privat (`criteris`, `model`, `errorTipic`).
   - Per a **cada pregunta**, retorna un JSON estricte:
     ```json
     {
       "num": 1,
       "mapaId": "2C",
       "punts": 0.7,
       "max": 1.0,
       "criteris_ok": [true, true, false],
       "error_cat": "B",
       "nota_profe": "Has encertat el narrador i la 1a persona, però t'ha faltat copiar 2 paraules del text."
     }
     ```
   - Calcula la suma exacta sobre `10,00`, el recompte `{A, B, C, D, E}`, i ho desa directament a `bn_priv.examens_intents` (`mode_correccio = 'ia'`).
   - **Nota pedagògica clau:** `nota_profe` és un comentari breu, constructiu i en veu de professor de 1r d'ESO que explica *què ha faltat* **sense copiar mai la resposta model ni filtrar el solucionari**.

### 2.2. Dos Modes d'Ús (Controlables en calent des d'`/admin/`)
- **Mode Automàtic (`ia_activa = true` al món):** en prémer *«Entregar examen»*, la pantalla mostra *«Corregint el teu examen… (5–8 s)»*, crida `bn-corregeix-examen`, i obre automàticament l'**Informe Final** (nota `/10`, desviació vs. predicció, mapa **A–E** i **Full de Reforç**).
- **Mode Revisió Admin (`ia_activa = false`):** l'examen queda *Pendent* i a `/admin/?v=examens` l'administrador pot:
  - prémer **«✨ Corregeix automàticament amb IA»** (omple nota, criteris i A–E en 5 s i permet ajustar-ho abans o després de desar), o
  - corregir **a mà amb la Rúbrica clicable** (cost 0 €, clicant caselles `+0,4`, `+0,3`, `+0,15` mentre veu costat a costat la resposta de l'alumne i la resposta model).

---

## 3. Esquema Estàndard del Solucionari Privat (`bn-solucionari-v1`)

Guardat **exclusivament** a `bn_priv.examens_solucionaris` (mai a `motor/examens/*.json` ni al navegador de l'alumne):

```json
{
  "schema": "bn-solucionari-v1",
  "examen_id": "historias-u4-a",
  "titol": "Solucionari privat · Castellano U4 · Versió A",
  "preguntes": [
    {
      "num": 1,
      "mapaId": "2C",
      "punts": 1,
      "objectiu": null,
      "criteris": [
        { "txt": "Identifica narrador intern (protagonista)", "p": 0.4 },
        { "txt": "Explica que està en 1a persona", "p": 0.3 },
        { "txt": "Copia 2 paraules/verbs del text («subimos», «mis»...)", "p": 0.3 }
      ],
      "model": "Es un narrador interno (protagonista), porque cuenta en primera persona lo que le pasa a él. Se ve en palabras como «subimos» y «mis».",
      "errorTipic": "Posar només «interno» sense explicar en què es fixa ni copiar dues paraules del text (Error B)."
    }
  ]
}
```

- **Solucionaris inclosos a la Fase 1 (`CORR-01`):** les **11 preguntes completes** tant de **`historias-u4-a`** (*La cometa roja*) com de **`historias-u4-b`** (*El libro sin título*), sumant exactament `10,00 p.` cadascun, llestos per carregar amb 1 SQL idempotent (`supabase/bn_solucionari_historias_u4.sql` o des d'`/admin/`).

---

## 4. Seguretat, Límits i Cost Estimats

| Aspecte | Mesura |
|---|---|
| **Privacitat del solucionari** | `bn_priv.examens_solucionaris` revocat a `public/anon/authenticated`. Només accessible via `bn_priv.admin_ok` (a `/admin/`) o `SERVICE_ROLE_KEY` dins la Edge Function. |
| **Autenticació de la Edge Function** | Desplegada amb `--no-verify-jwt` (igual que `bn-corregeix`). Valida o bé `(nom, pin)` via `bn_priv.pin_ok` (alumne corregint el seu propi intent) o bé `(email, pass)` via `bn_priv.admin_ok` (admin). |
| **Anti-abús / Límits** | Comptador diari a `bn_priv.examens_ia_us`: màx. **4 correccions IA / alumne / dia** i **60 / dia globals** (configurable via Secrets `BN_EX_DIA` i `BN_EX_TOTAL`). |
| **Cost real** | ~1.800 tokens entrada + ~700 tokens sortida per examen complet de 11 preguntes ≈ **0,01–0,02 €/examen** (menys de 2 € per 100 exàmens!). |

---

## 5. Roadmap SDD en 4 Fases Executables

*(Cada fase en branca pròpia + PR + bump a `CHANGELOG.md` + `motor/tot.py` + proves + `nucli ship seal`.)*

### `CORR-01`: Importador 1-Clic de Solucionaris (A+B), Rúbrica Clicable i Impressió A4 fidel a `/admin/`
- **Objectiu:** deixar llest el flux de **pujar el solucionari al crear cada món** + donar-te **ja mateix** les solucions completes de Castellà U4 (A + B) i una correcció còmoda per criteris a `/admin/` (cost 0 €).
- **Què entrega:**
  1. **Importador de fitxer `.json` a `/admin/?v=examens&tab=control`:** botó *«📤 Puja fitxer de solucionari (.json)»* que accepta un fitxer `bn-solucionari-v1` (tant una sola versió com Versió A + B juntes) i el desa a `bn_priv.examens_solucionaris` en 1 clic, validant que cada versió suma `10,00 p.`.
  2. **Rúbrica clicable subpart per subpart dins el panell lateral d'`/admin/?v=examens`:** en obrir un intent, carrega automàticament el solucionari privat corresponent i mostra pregunta per pregunta: *Resposta alumne* vs. *Resposta model* (verd) + *Criteris clicables (`+0,4`, `+0,3`, `+0,15`…)* que sumen soles la nota `/10` + *Error típic* (vermell) + *Als deures…* (taronja, opcional) + selector **A / B / C / D / E** + comentari `nota_profe`.
  3. **Impressió A4 fidel del Solucionari + Full de correcció** (només dins `/admin/`): replica el disseny net de 5 pàgines (caixes verda/vermella/taronja + taula **Full de correcció Versió A / B** amb caselles `☐ A B C D E` i *Nota que creia que trauria / Diferència*).
  4. **Actualització de `docs/MON-EXAMEN.md`:** documenta que crear un món nou sempre genera `motor/examens/<mon>.json` (públic) + el JSON privat del solucionari per pujar a `/admin/`.
  5. **Paquet llest de Castellà U4 (A + B):** generació del JSON privat de solucionari (11 preguntes · `10,00 p.` per a `historias-u4-a` i `historias-u4-b`, 100% net d'editorials/pàgines) llest per pujar directament des d'`/admin/`!
- **DoD:** verificat en navegador (`Desktop 1440×900` + `iPad 768×1024`) a `/admin/?demo=1&v=examens` + `prova-admin-ordre.js`.
- **Risc:** molt baix.

---

### `CORR-02`: Edge Function `bn-corregeix-examen` (Motor Automàtic Híbrid: Determinista + Claude)
- **Objectiu:** crear el motor de correcció automàtica 100% server-side.
- **Fitxers afectats:** `supabase/functions/bn-corregeix-examen/index.ts`, `supabase/functions/bn-corregeix-examen/README.md`, `supabase/bn_examens_ia.sql` (comptador diari + RPCs privades), `motor/prova-correccio-examens.js` (tests unitaris de la Capa 1 determinista i validació del parser JSON de Claude).
- **Especificació:**
  - Llegeix intent + solucionari privat via `SERVICE_ROLE_KEY`.
  - Avalua Capa 1 (determinista) + Capa 2 (Claude) amb prompt blindat contra *prompt injection* de respostes d'alumnes.
  - Desa `nota`, `errors_ae`, `detall` (`[{num, mapaId, punts, max, error_cat, nota_profe}]`) i `mode_correccio = 'ia'` a `bn_priv.examens_intents`.
- **DoD:** `motor/prova-correccio-examens.js` en verd + instruccions de desplegament (`supabase functions deploy bn-corregeix-examen --no-verify-jwt`).
- **Risc:** mitjà (requereix 1 comanda `supabase functions deploy` a producció).

---

### `CORR-03`: Botó «✨ Corregeix automàticament amb IA» dins `/admin/?v=examens`
- **Objectiu:** permetre a l'administrador corregir qualsevol examen pendent en **1 sol clic** (i poder revisar/ajustar qualsevol criteri després).
- **Fitxers afectats:** `admin/index.html`, `CHANGELOG.md`.
- **Especificació:** al panell lateral d'un intent, botó **«✨ Corregeix amb IA»** que crida `bn-corregeix-examen`, omple automàticament totes les puntuacions, criteris, lletres **A–E** i comentaris `nota_profe`, i deixa desar o retocar.
- **DoD:** verificat en navegador en mode `?demo=1` i amb RPC simulada; 0 errors de consola.
- **Risc:** baix.

---

### `CORR-04`: Correcció Automàtica Immediata per a l'Alumne (quan `ia_activa = true`)
- **Objectiu:** tancar el flux 100% automàtic: l'alumne entrega l'examen i en 5–8 segons ja veu la seva nota real `/10`, el mapa d'errors **A–E** i el **Full de Reforç personalitzat**, **sense veure mai el solucionari**.
- **Fitxers afectats:** `assets/bonanota-examens.js`, `motor/prova-examens.js`, `CHANGELOG.md`.
- **Especificació:**
  - En entregar, `bonanota-examens.js` comprova `bn_examens_estat` / crida `bn-corregeix-examen` (si `ia_activa = true` per a aquell món): mostra estat *«Corregint el teu examen…»* i, en rebre el resultat, obre automàticament `mostraInforme(registre)`.
  - Si `ia_activa = false` o hi ha error de xarxa/límit, cau amb suavitat a *«Entregat · pendent de correcció»* sense perdre mai les respostes.
- **DoD:** verificat end-to-end en navegador + `motor/prova-examens.js` (garantint 0 filtració de solucionari).
- **Risc:** baix.

---

## 6. Decisions Clau per al Product Owner (abans d'arrencar `CORR-01`)

1. **Com vols que funcioni la correcció automàtica per defecte en activar-la?**
   - **(A · recomanat)** **Automàtica immediata en entregar** quan `ia_activa = true` (l'alumne veu nota `/10` + A–E + Full de Reforç en 5–8 s, sense solucionari), i sempre editable des d'`/admin/`.
   - **(B)** **Només sota demanda des d'`/admin/`** (l'alumne entrega, queda pendent, i tu prems «✨ Corregeix amb IA» quan vulguis).
2. **Proveïdor IA per a `bn-corregeix-examen`:** confirmes reutilitzar **Claude (`ANTHROPIC_API_KEY`)** que ja tens configurat a Supabase per a `bn-corregeix` (sense crear comptes ni secrets nous)?
3. **Vols que arrenquem ja per `CORR-01`** (Solucionaris complets de Castellà U4 A i B + Rúbrica clicable i impressió A4 a `/admin/`)?
