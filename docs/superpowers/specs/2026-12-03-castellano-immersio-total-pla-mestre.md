# Pla Mestre SDD · Immersió 100 % Castellà Perfecte als Mons de Lengua Castellana (`historias` i `t2-t3`)

**Data:** 2026-12-03  
**Estat:** Aprovada (1: capçalera/menú en català · 2: mantenim trampes català→castellà · 3: aplicat a `historias` i `t2-t3`) — tasca `g55`  
**Àmbit previst:** `motor/dades/historias.js`, `motor/dades/castellano.js`, `motor/eines/ui-es.js`, `motor/plantilla-estudi-interactiu.html`, `motor/prova-ui-es.js` i regeneració dels mons de castellà amb `python3 motor/tot.py`.

---

## 1. Diagnòstic real (què surt avui en català i per què)

En auditar [`motor/dades/historias.js`](../../../motor/dades/historias.js), [`castellano/historias/index.html`](../../../castellano/historias/index.html) i [`motor/eines/ui-es.js`](../../../motor/eines/ui-es.js) hem detectat **3 fonts concretes de català** dins el món de *Lengua Castellana · Contar historias* (i també a *Temas 2 y 3*):

| Font | Què hi passa avui | Exemples visibles reals |
|---|---|---|
| **1. `ui-es.js` només tradueix `#app`** | Per disseny antic (`v2.52.0`), l'observador ignora `<header>`, `<nav>` i tots els modals afegits a `document.body`. | `Inici`, `Temes`, `Jocs`, `Obertes`, `Com vaig`, `Tots els mons`, `Surt`, modals de descans (`Toca descans`), nit (`Ja és hora de descansar`), PIN, mode tast i popup d'Arkanoid (`Pausa arcade merescuda`). |
| **2. `ui-es.js` no cobreix les novetats `v2.53–v2.93`** | Totes les mecàniques noves afegides a `plantilla-estudi-interactiu.html` surten en català dins `#app`. | `📅 Pla d'estudi d'avui`, `Et queden 10 temes per aprovar. Pla d'avui: fes…`, `📅 Demà tinc examen`, `🏅 Àlbum`, `Caçabosses`, `Fes el test`, `🛡️ Escut de Coneixement`, `Cop Crític`, `❄️ Rescat d'errors en gel`, `👻 Duel`, i els 3 motius de `🤔 Pregunta confusa?` (`No s'entén la pregunta`, etc.). |
| **3. Dades i metadades (`historias.js` / `castellano.js`)** | Les 100 preguntes de test, 12 obertes, 10 fitxes i 19 jocs de `historias.js` ja són en castellà, però hi queden detalls en català (`curs: "1r ESO"`) i referències al català dins el Tema 10 / joc `fr-v-trampas` (`oblidar`, `mòbil`, `corba`, `calb`, `basc`, `biga`, `berruga`, `rebentar`, `bena`) que cal revisar si es volen mantenir com a contrast o eliminar. | `curs: "1r ESO"` → `"1.º ESO"`; `motor/mons.json` (`curt`, `xmon`); revisió fina de les 100 preguntes, 12 obertes i 19 jocs per garantir castellà 100 % natural i normatiu (RAE). |

> **Nota important:** si a més hi ha alguna pantalla o pregunta concreta que hagis vist en català en un altre punt (p. ex. a la portada `index.html`, al rànquing o a un altre món), ho inclourem dins l'auditoria de la Fase 1 abans d'escriure codi.

---

## 2. Objectiu del Pla Mestre

Quan un alumne entra a **`bonanota.net/castellano/historias/`** (i per coherència també a **`bonanota.net/castellano/t2-t3/`**):
- **100 % dels textos visibles** (capçalera, menú, pla d'estudi, fitxes, targetes, tests, jocs, preguntes obertes, examen de veritat, repàs, Boss 2.0, Àlbum, missions, modals de descans/nit/Arkanoid i atributs `aria-label`/`title`/`placeholder`) han d'aparèixer en **castellà perfecte i normatiu**.
- **Síntesi de veu (TTS)** configurada sempre en **`es-ES`**.
- **Zero regressions** a la resta dels 9 mons en català i anglès.
- **Prova automatitzada a la CI** que bloquegi qualsevol futur text en català dins dels mons `llengua: "es"`.

---

## 3. Disseny de la Solució (3 Fases)

```mermaid
flowchart LR
  F1["Fase 1 · Revisió de Dades<br/>historias.js + castellano.js<br/>1.º ESO · Revisió RAE 100% ES"] --> F2["Fase 2 · Motor ui-es.js v2<br/>Tot document.body (menú + modals)<br/>Totes les mecàniques v2.53–v2.93"]
  F2 --> F3["Fase 3 · Guarda Automàtica CI<br/>Playwright audita totes les vistes<br/>Fallada si detecta català"]
```

### Fase 1 · Auditoria i Revisió Lingüística Completa de les Dades
1. **`motor/dades/historias.js` (Món 11 · *Contar historias*):**
   - Canviar `curs: "1r ESO"` → **`curs: "1.º ESO"`** (i igual a `motor/dades/castellano.js`).
   - Revisar ortografia, puntuació (`¿…?`, `¡…!`), lèxic i naturalitat RAE de:
     - **100 preguntes de test** (`T[0..9].q`: enunciat, 3 opcions i explicació).
     - **10 fitxes** (`idea`, `pts`, `truc`, `compte`, `esquema`) i **targetes `fc`**.
     - **12 preguntes obertes** (`OB`: enunciat, punts clau i resposta model).
     - **19 jocs** (frases amb buits, `jocMarca`, `vinyeta` SVG, parelles, ordenar, classificar i 6 exercicis de `Encuentra el error`).
   - Revisar les mencions a paraules catalanes del Tema 10 / `fr-v-trampas` (*«En catalán es oblidar…»*): decidir si es mantenen com a secció explícita de falsos amics o si es substitueixen per exemples 100 % en castellà.
2. **`motor/dades/castellano.js` (Món 3 · *Temas 2 y 3*):**
   - Aplicar els mateixos ajustos (`1.º ESO` i qualsevol cadena menor) perquè tots dos mons de Lengua Castellana tinguin el mateix nivell de qualitat.

### Fase 2 · `motor/eines/ui-es.js` v2 (Traducció Integral de `document.body`)
1. **Ampliar l'abast del `MutationObserver` de `#app` a `document.body`:**
   - Tradueix també la **capçalera** (`← Todos los mundos`, `1.º ESO`, `Nivel`, `Estrellas`, `Sonido`, `Suave`, `Salir`), el **menú de navegació** (`Inicio`, `Temas`, `Juegos`, `Abiertas`, `Cómo voy`) i **tots els modals globals** (`#modalInvArkanoid`, `#modalAnunciArk`, `#modalNit`, `.descans`, `#modalPin`, mode tast).
2. **Completar el diccionari `UIES` amb totes les cadenes noves (`v2.53`–`v2.93`):**
   - **Pla d'estudi i vigília:** `📅 Plan de estudio de hoy`, `Te quedan N temas por aprobar. Plan de hoy: haz…`, `📅 Mañana tengo examen`, `Has marcado examen mañana · desmarcar ✕`, `🎯 Hoy es víspera de examen`, `🌿 Repaso libre, sin prisa`.
   - **Àlbum del món i segells:** `🏅 Álbum`, `Sellos`, `Cazajefes`, `Estudioso`, `Constante`, `Sin fallos`, `Científico`, `Explorador`.
   - **Bosses 2.0 i duel:** `⚔️ Jefe del mundo`, `🛡️ Escudo de Conocimiento`, `⚡ Golpe Crítico`, `🎬 Celebración`, `Fase 1/2/3`, `👻 Duelo contra tu récord`.
   - **Rescat en gel i repàs:** `❄️ Rescate de errores en hielo`, `¡Error rescatado!`, `Repasa tus errores`.
   - **Test i `🤔 ¿Pregunta confusa?`:** `Hacer el test`, `No se entiende la pregunta`, `La respuesta no me cuadra`, `Falta algún dato o explicación`, `👍 ¡Gracias! Lo revisaremos.`.
   - **Bon ús, descans, nit i Arkanoid:** `🧠 ¡Ya llevas 25 minutos! Toca descanso`, `🌙 Ya es hora de descansar`, `🎮 ¡Pausa arcade merecida!`, `🔒 ¡Hay un juego oculto en Bona Nota!`, `⏱ Minutos de pausa`.
3. **Verificació de veu (`es-ES`):** comprovar que tots els botons «Escucha…» de `historias` i `t2-t3` llancen `SpeechSynthesisUtterance` amb `lang = "es-ES"`.

### Fase 3 · Prova Automàtica Anti-Català a la CI (`motor/prova-ui-es.js`)
1. Ampliar [`motor/prova-ui-es.js`](../../../motor/prova-ui-es.js) amb totes les noves entrades de `UIES` (verificació unitària sense navegador).
2. Afegir una comprovació E2E amb Playwright sobre `castellano/historias/` i `castellano/t2-t3/` que recorri les pantalles principals (**Inici, Temes, Fitxa, Targetes, Test, Jocs, Obertes, Examen, Boss, Com vaig**) i falli si detecta paraules o construccions exclusivament catalanes visibles al DOM (fora de les cites explícites de contrast si es mantenen).
3. Regenerar amb `python3 motor/tot.py`, passar `node motor/prova-tot.js base` + proves dels mons de castellà, `nucli ship seal` i PR amb auto-merge.

---

## 4. Decisions per confirmar abans d'implementar

1. **Capçalera i menú superior:** confirmes que vols traduir **també la capçalera i el menú** (`Inicio · Temas · Juegos · Abiertas · Cómo voy` i `← Todos los mundos`) dins els mons de Castellano, o només el contingut interior? *(Recomanat: **tot en castellà**, immersió 100 %.)*
2. **Joc de trampes català → castellà (`fr-v-trampas` i Tema 10: *oblidar → olvidar*, *mòbil → móvil*):** vols **mantenir** aquestes comparacions didàctiques (són del curs de 1r ESO a Catalunya per evitar faltes de `b/v`) o prefereixes **eliminar qualsevol paraula en català** fins i tot en aquest joc?
3. **Abast:** apliquem aquest pla als **dos mons de Castellano** (`castellano/historias` i `castellano/t2-t3`) alhora? *(Recomanat: **sí**, comparteixen `ui-es.js`.)*
