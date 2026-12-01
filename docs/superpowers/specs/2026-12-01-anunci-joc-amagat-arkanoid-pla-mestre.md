# Pla Mestre SDD · Popup Inicial d'Anunci del Joc Amagat (Arkanoid)

**Data:** 2026-12-01  
**Àmbit:** [`index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/index.html) (portada) + [`motor/plantilla-estudi-interactiu.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/motor/plantilla-estudi-interactiu.html) (tots els 10 mons) + [`admin/index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/admin/index.html) (`Missatges al nen` i opcionalment `Control ràpid`) + prova E2E.  
**Relacionat amb:** [`2026-12-01-invitacio-arkanoid-pla-mestre.md`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/docs/superpowers/specs/2026-12-01-invitacio-arkanoid-pla-mestre.md) · [`docs/BON-US.md`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/docs/BON-US.md) §6.

---

## 1. Problema i Objectiu

Actualment, **Arkanoid Bona Nota** (`/jocs/arkanoid/`) està protegit per porta d'invitació (`sessionStorage.bn_arkanoid_pass`) i només s'obre quan l'alumne rep el popup `#modalInvArkanoid` dins d'un món en superar el doble llindar d'estudi (`min_min` minuts + `+min_pts ⭐`, per defecte `10 min` i `+25 ⭐`).

- **El problema:** Com que no hi ha cap botó visible a la portada ni als mons, els alumnes **no saben que existeix un joc amagat** dins Bona Nota ni que estudiant una estona i sumant estrelles el poden desbloquejar.
- **L'objectiu:** Mostrar un **popup d'anunci inicial** clar, atractiu i curt que expliqui als nens que hi ha un joc arcade amagat, com s'aconsegueix que aparegui (estudiant una estona i fent punts ⭐) i que no han de buscar cap enllaç perquè **el joc els convidarà sol** en un moment segur.

---

## 2. Enfocament de Comunicació (Què expliquem?)

Hi ha tres nivells possibles de «misteri». Es recomana l'**Opció A**:

| Opció | Estil | Què veu l'alumne | Pros i contres |
|---|---|---|---|
| **A (Recomanada)** | **Misteri + Pista clara** | Diu que hi ha un joc arcade amagat (**Arkanoid Bona Nota**), ensenya la captura `jocs/arkanoid/preview.webp` amb etiqueta `🔒 JOC AMAGAT`, i explica els 2 requisits exactes (`min_min` min + `+min_pts ⭐`). | Genera ganes reals de jugar sense confusió. L'alumne sap què esperar i per què val la pena estudiar una estona seguida. |
| **B** | **100 % Secret** | Parla d'un «mini-joc arcade secret» sense dir el nom *Arkanoid* ni ensenyar captura (només una icona `🕹️ ?`). | Màxima sorpresa el primer dia, però menys ganxo visual inicial. |
| **C** | **Sense xifres exactes** | Diu «estudia una estona i guanya estrelles avui» sense ensenyar els números concrets (`10 min` / `25 ⭐`). | Evita que mirin el rellotge, però pot generar dubtes («ja porto 5 minuts, per què no surt?»). |

> **Regla clau de `docs/BON-US.md`:** En cap cas s'afegirà una barra de compte enrere persistent («et falten 3 minuts per a Arkanoid») mentre estudien, per evitar que l'estudi es converteixi en esperar que passi el temps.

---

## 3. Quan, On i Quantes Vegades Surt (`#modalAnunciArk`)

### 3.1 Punts d'entrada (Portada + Fallback als Mons)
Molts alumnes entren per la portada (`index.html`), però d'altres obren directament un món des d'un enllaç o favorit. Per assegurar que tothom ho vegi **exactament 1 cop**:

```mermaid
flowchart TD
  E["Alumne obre Portada o Món"] --> C1{"Sessió iniciada<br/>(nom + PIN) i NO tast?"}
  C1 -- "No" --> NO1["No surt"]
  C1 -- "Sí" --> C2{"Arkanoid obert i<br/>invitació ON a /admin/?"}
  C2 -- "No" --> NO2["No surt"]
  C2 -- "Sí" --> C3{"És de nit, món tancat<br/>o hi ha un altre modal?"}
  C3 -- "Sí" --> NO3["Espera a la propera visita"]
  C3 -- "No" --> C4{"Ja ha vist l'anunci<br/>(bn_ark_anunci_v1_<nom>)<br/>o ja ha rebut invitació avui?"}
  C4 -- "Sí" --> NO4["No surt"]
  C4 -- "No" --> OK["Mostra #modalAnunciArk<br/>(1 sol cop)"]
```

- **A la Portada (`index.html`):** salta ~400 ms després d'haver carregat `bn_estat_web()` (o just després que l'alumne faci login amb nom + PIN).
- **Als 10 Mons (`motor/plantilla-estudi-interactiu.html`):** només a `inici()`, si l'alumne encara no l'havia vist a la portada. Com que tots comparteixen origen (`bonanota.net`) i `localStorage`, veure'l en un lloc el marca com a vist arreu.

### 3.2 Freqüència i Persistència
- **Clau a `localStorage`:** `bn_ark_anunci_v1_<nom_en_minuscules>` = `"1"` (versionada amb `v1` per si en el futur es vol rellançar un anunci nou `v2` amb novetats).
- **Màxim 1 vegada per alumne** (zero spam).
- **Recordatori discret permanent:** dins del desplegable `? Com funciona` (`#intro`) de la portada s'afegeix una línia discreta (visible només quan Arkanoid i la invitació estan actius) perquè ho puguin rellegir si volen.

### 3.3 Barres de Seguretat (Quan NO surt MAI)
1. **Control d'`/admin/`:** si `arkanoid_inv.obert === false` (paralitzat) o `arkanoid_inv.actiu === false` (invitacions apagades), l'anunci **no surt**.
2. **Horari nocturn i mons tancats:** si `esHoraNit()` o `mons_tancats_nit` és actiu, no surt (a la nit només toca dormir).
3. **Mode tast anònim (`?tast=1`) o sense sessió (`!jugador()`):** mai no surt.
4. **Prioritat de modals:** mai no se sobreposa a `#hsPop` (rànquing), `#npPop` (canvi obligatori de PIN temporal `pin_temp`), `#modalNit` (avís de nit), `.descans` ni `#modalInvArkanoid`.
5. **Ja ha descobert el joc:** si ja té `bn_ark_inv_<nom>` registrat avui, no cal explicar-li que existeix.

---

## 4. Disseny Visual, Copy i Accessibilitat

### 4.1 Estructura del Popup (`#modalAnunciArk`)
Estètica idèntica a `#modalInvArkanoid` (fons arcade nocturn, vora groga `#facc15`, tipografia `Press Start 2P` per al títol, cos llegible per a 1r d'ESO):

- **Imatge superior:** `jocs/arkanoid/preview.webp` (ruta relativa `jocs/arkanoid/preview.webp` a portada, `../../jocs/arkanoid/preview.webp` als mons) amb etiqueta superior dreta **`🔒 JOC AMAGAT`**.
- **Títol:** `HI HA UN JOC AMAGAT A BONA NOTA!`
- **Cos (amb valors dinàmics de `ARK_CFG`, mai fixos al text):**
  > *«Sabies que dins Bona Nota s'hi amaga **Arkanoid Bona Nota**? No el trobaràs a cap menú: només apareix quan te'l guanyes estudiant!»*
  >
  > - **📚 1. Estudia en qualsevol món** (fitxes, tests, jocs o repàs).
  > - **⏱️ 2. Aguanta `${min_min}` minuts i suma `+${min_pts} ⭐` avui.**
  > - **🎮 3. Espera la invitació sorpresa!** Apareixerà sola quan acabis un test o un joc, amb el teu avatar i el **🎓 Bonus d'Estudiant** activat.
  >
  > *«(Els dies abans d'un examen es demana una mica més d'estudi per ajudar-te a repassar bé.)»*
- **Botons:**
  - **Primari verd/groc arcade (`#btArkAnunciOk`):** `🚀 Entesos, anem a estudiar!` → marca `bn_ark_anunci_v1_<nom> = "1"` i tanca el popup.
  - *(Opcional)* **Secundari discret (`#btArkAnunciMesTard`):** `Recorda-m'ho demà` → desa només la data d'avui (`bn_ark_anunci_dia_<nom>`) i el tanca sense marcar-lo com a definitiu.

### 4.2 Accessibilitat i Disseny Responsiu
- `role="dialog"`, `aria-modal="true"`, `aria-labelledby="arkAnunciTit"`.
- Focus automàtic al botó principal en obrir-se, tancament amb `Escape` i retorn del focus a l'element anterior.
- Respecta `SUAU` i `prefers-reduced-motion` (sense animacions ni brillors agressives, i respectant el mode silenci).
- **Zero overflow horitzontal** a `360 px`, `390 px` i `430 px`.
- Paràmetre de prova **`?demoAnunciArk=1`** tant a portada com a qualsevol món per poder-lo visualitzar i provar a l'instant.

---

## 5. Filtre de Bon Ús (`docs/BON-US.md` §6)

| Pregunta del filtre (`BON-US.md` §6) | Resposta | Justificació |
|---|---|---|
| Premia aprendre i no pas estar-hi més estona? | **Sí** | Explica explícitament que cal guanyar estrelles d'aprenentatge (`+min_pts ⭐`) a més de temps, sense cap comptador visual que convidi a deixar la pantalla oberta. |
| Té topall al dia? | **Sí** | L'anunci surt 1 sol cop per alumne i la invitació al joc té topall d'1 cop al dia. |
| Si el nen no entra un dia, perd alguna cosa? | **No** | No hi ha ratxes ni caducitat del joc amagat. |
| El premi depèn de l'atzar? | **No** | Regles clares i deterministes (`min_min` + `min_pts`). |
| Fa sentir malament qui va darrere? | **No** | El llindar és individual i assequible per a qualsevol alumne. |
| Funciona en mode suau i sense so? | **Sí** | Sense so forçat ni animacions brusques en mode suau / `prefers-reduced-motion`. |
| Respecta el descans i la franja de nit? | **Sí** | Bloquejat completament a la franja de nit, amb mons tancats i sobre la pantalla de descans. |
| Té en compte la fase del món (aprendre, vigília, després)? | **Sí** | Esmenta explícitament que en vigília d'examen el llindar d'estudi és més alt. |
| Guarda només el mínim i sense text lliure entre nens? | **Sí** | Només una marca booleana a `localStorage` (i opcionalment 1 event lleuger de telemetria sense text). |
| El pare la pot veure al tauler? | **Sí** | S'afegeix al catàleg `Nens → Missatges al nen` (`?v=nens&tab=missatges`) i s'apaga automàticament si l'admin apaga Arkanoid o la invitació. |

---

## 6. Arquitectura Tècnica i Fases

### Fase 1 · Implementació Principal (zero canvis de SQL)
Reutilitza directament `bn_estat_web().arkanoid_inv` (`{ obert, actiu, min_min, min_pts }`), que ja està desplegat a Supabase:

1. **Portada ([`index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/index.html)):**
   - A `sincronitzaEstatPortada()`, llegir `r.arkanoid_inv`, desar-lo a `ARK_PORTADA` i a `localStorage.bn_arkanoid_inv`.
   - Afegir `comprovaAnunciArkanoid()` + `mostraAnunciArkanoid(forca)` amb totes les barres de seguretat i suport `?demoAnunciArk=1`.
   - Afegir una línia discreta dins `#intro` (`? Com funciona`) sobre el joc amagat (amagada si `!ARK_PORTADA.obert || !ARK_PORTADA.actiu`).
2. **Motor dels 10 mons ([`motor/plantilla-estudi-interactiu.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/motor/plantilla-estudi-interactiu.html)):**
   - Afegir `comprovaAnunciArkanoid()` + `mostraAnunciArkanoid(forca)` a `inici()` (mateixa clau `bn_ark_anunci_v1_<nom>`) + suport `?demoAnunciArk=1`.
   - Regenerar els 10 mons amb `python3 motor/tot.py`.
3. **Tauler d'administració ([`admin/index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/admin/index.html)):**
   - Afegir les targetes **«Anunci inicial del joc amagat (Arkanoid)»** i **«Invitació a Arkanoid»** a `Nens → Missatges al nen` (`?v=nens&tab=missatges`) amb els valors vius de `min_min` i `min_pts`.

### Fase 2 · Opcional (Interruptor independent a `/admin/` + Telemetria)
Només si es vol poder apagar l'anunci inicial per separat de la invitació:
- Afegir la propietat `anunci` (`boolean`, defecte `true`) dins `arkanoid_inv` a [`supabase/bn_control.sql`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/supabase/bn_control.sql).
- Afegir un interruptor `Anunci inicial ON/OFF` a la targeta `🎮 Arkanoid Bona Nota` de `Control ràpid` a [`admin/index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/admin/index.html).

---

## 7. Pla de Verificació

Nova prova Playwright (o ampliació de `motor/prova-invitacio-arkanoid.js`):
1. **Seguretat:** comprovar que `#modalAnunciArk` NO surt en mode tast (`?tast=1`), ni sense jugador, ni de nit, ni quan `arkanoid_inv.obert === false` o `actiu === false`.
2. **Aparició i dades dinàmiques:** amb jugador actiu, surt a portada (o al món si entra directe) mostrant exactament `min_min` i `min_pts` rebuts de `bn_estat_web`.
3. **Persistència entre portada i mons:** en clicar `🚀 Entesos, anem a estudiar!`, es desa `bn_ark_anunci_v1_<nom>` i ja no torna a sortir ni recarregant la portada ni entrant a un món.
4. **Accessibilitat i mòbil:** `role="dialog"`, tancament amb `Escape`, `?demoAnunciArk=1` funcional i zero overflow horitzontal a `360 / 390 / 430 px`.

---

## 8. Decisions a Confirmar Abans d'Implementar

1. **Nivell de misteri:** preferim l'**Opció A** (dir «Arkanoid Bona Nota» + captura `preview.webp` + números `10 min` i `+25 ⭐`), l'**Opció B** (100 % secret sense dir que és Arkanoid) o l'**Opció C** (sense dir xifres exactes)?
2. **On surt:** **Portada + fallback als mons** (per qui entra per enllaç directe) o **només a la Portada**?
3. **Botó de tancament:** un sol botó net (`🚀 Entesos, anem a estudiar!`) o afegim també un botó secundari (`Recorda-m'ho demà`)?
4. **Abast a `/admin/`:** fem només **Fase 1** (s'encén/apaga automàticament amb els interruptors d'Arkanoid que ja existeixen + fitxa a `Missatges al nen`) o també **Fase 2** (interruptor separat `Anunci inicial ON/OFF` amb canvi a `bn_control.sql`)?
