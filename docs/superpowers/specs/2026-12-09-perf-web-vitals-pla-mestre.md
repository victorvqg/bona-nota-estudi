# Pla mestre SDD · Optimització de Core Web Vitals i rendiment (`bonanota.net`)

**Data:** 2026-12-09  
**Estat:** Implementat (`perf/web-vitals`)  
**Branca prevista (quan s'aprovi):** `perf/web-vitals`  
**Àmbit principal:** `index.html`, `motor/tot.py`, `motor/sw-plantilla.js`, `motor/ilu/*.svg` (i posteriorment `motor/plantilla-estudi-interactiu.html`)

---

## 1. Context i diagnòstic real (abans de tocar res)

Auditoria real executada amb **Chrome Headless + Lighthouse** sobre `https://bonanota.net` (versió publicada actual) en perfil **Mòbil (Moto G4 / 4x CPU / Slow 4G)** i **Escriptori**.

### 1.1. Taula de mètriques base (Baseline)

| Mètrica | Mòbil (actual) | Escriptori (actual) | Objectiu «Bo» (CWV) | Diagnòstic |
|---|---:|---:|---:|---|
| **Performance Score** | **67 / 100** | **90 / 100** | ≥ 90 | 🔴 Mòbil penalitzat per TBT i fil principal |
| **Accessibility Score** | 96 / 100 | 96 / 100 | 100 | 🟡 2 etiquetes `.mat` amb contrast < 4.5:1 |
| **Best Practices** | 100 / 100 | 100 / 100 | 100 | 🟢 Perfecte |
| **LCP** (`<h1>BONA NOTA</h1>`) | **2.3 s** | **0.6 s** | ≤ 2.5 s | 🟡 Al límit en mòbil (`1,594 ms` de *render delay*) |
| **FCP** | **2.3 s** | **0.6 s** | ≤ 1.8 s | 🟡 Bloquejat per Google Fonts + `sprites.js` |
| **TBT** *(proxy lab d'INP)* | **1,660 ms** | **0 ms** | ≤ 200 ms | 🔴 **Crític en mòbil** (`Max Potential FID: 2,330 ms`) |
| **CLS** | **0.000** | **0.201** | ≤ 0.10 | 🔴 **Crític en escriptori** (`main#mons` salta avall) |
| **Speed Index** | **4.3 s** | **0.6 s** | ≤ 3.4 s | 🟡 Penalitzat pel fil principal saturat |
| **Main-Thread Work** | **5.7 s** | **1.0 s** | ≤ 2.0 s | 🔴 `Other: 3.4 s` + `Style & Layout: 1.7 s` + `Rendering: 0.4 s` |
| **Pes inicial** | 163 KiB | 163 KiB | ≤ 500 KiB | 🟢 Molt lleuger (però `sw.js` descarrega 28 rutes en instal·lar) |

### 1.2. Desglose dels 3 colls d'ampolla reals

```mermaid
flowchart LR
    A["1. CLS Escriptori (0.201)"] --> A1["#entrada arrenca hidden + #monsBarra buida"]
    A1 --> A2["JS mostra el formulari i omple filtres després del 1r paint"]
    A2 --> A3["main#mons cau ~330px"]

    B["2. TBT Mòbil (1,660 ms) / 5.7s Main Thread"] --> B1["18 animacions CSS no compositades"]
    B --> B2["12 portades SVG animades fora de pantalla sense content-visibility"]
    B --> B3["90 estrelles DOM a #cel + graella animant background-position"]

    C["3. LCP Mòbil (2.3s · 84% Render Delay)"] --> C1["Google Fonts síncron sense preconnect (-842 ms)"]
    C --> C2["sprites.js síncron sense defer (-161 ms)"]
    C --> C3["1,731 ms de Style & Layout abans de pintar"]
```

1. **Per què falla el CLS en escriptori (`0.201`):**
   - L'element culpable únic és `body > main#mons` (`score = 0.201`).
   - A [index.html](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/index.html#L987-L1006), `<form class="entrada" id="entrada" hidden>` arrenca ocult i `<section class="mons-barra" id="monsBarra">` arrenca buida (`#trimTabs` i `#matFiltres` buits). Quan el JS inicial s'executa per a un visitant sense sessió, treu `hidden` del formulari i injecta els botons de filtre, empenyent `main#mons` avall després del primer *paint*.
2. **Per què el fil principal explota en mòbil (`TBT 1,660 ms`, `Main Thread 5.7 s`, `Long Task 2,329 ms`):**
   - L'execució de JS només costa `88 ms`! El problema real és **rendering i estil (`Style & Layout: 1,731 ms`, `Rendering: 422 ms`, `Other: 3,417 ms`)**.
   - Lighthouse detecta **18 animacions CSS no compositades** actives alhora, fins i tot en targetes a `3,500–4,700 px` per sota del plec:
     - `.graella` anima `background-position` (`@keyframes avanca`) sobre una capa amb `perspective(320px) rotateX(62deg)` i `mask-image`.
     - `button#btHs` anima `background` (`@keyframes parpelleja3`), forçant repintat cada 0.7 s.
     - Targetes `a.as` i botons `.juga > span` animen `box-shadow`.
     - Els SVGs inline (`svg.ilu`) animen `stroke-dashoffset` (`dvBranca`, `coRuta`, `ctTinta`) tot i estar fora de pantalla.
   - Les 12 targetes de `main#mons` (1,348 nodes DOM totals, amb 12 SVGs inline i 90 estrelles a `div#cel`) no tenen `content-visibility: auto`.
3. **Per què l'LCP mòbil té `1,594 ms` d'*Element Render Delay* (84% del total):**
   - El TTFB és bo (`313 ms` mòbil / `71 ms` escriptori), però el navegador es bloqueja esperant:
     - Full d'estils de Google Fonts (`842 ms` bloquejats en mòbil / `291 ms` en escriptori), sense `<link rel="preconnect">` a `fonts.googleapis.com` ni `fonts.gstatic.com`.
     - `<script src="sprites.js?v=9545648d">` (`161 ms` bloquejats en mòbil) carregat de forma síncrona sense `defer`.

---

## 2. Objectiu i abast (Les 3 millores de màxim impacte)

Seguint la regla del mínim canvi i màxim retorn, la **Fase 1 (`perf/web-vitals`)** ataca exclusivament els **3 problemes d'impacte més alt**, sense canviar el disseny visual ni la lògica funcional de Bona Nota:

### Millora 1 · Desbloquejar el fil principal i el rendering en mòbil *(impacte: TBT `1,660 ms` → `< 150 ms`, Score mòbil `67` → `≥ 92`)*
- **Contenció i rendering diferit sota el plec (`defer-rendering-heavy-content`):**
  - Aplicar `content-visibility: auto` + `contain-intrinsic-size: auto none auto 340px` (o equivalent amb `rem`/`lh` calibrat per mòbil/escriptori) a les targetes `main#mons > a.as` a partir de les que queden fora del viewport inicial (`:nth-child(n+4)` en escriptori / o grup sota el plec) i `contain: layout style paint` a cada targeta.
  - **Restricció obligatòria de Modern Web Guidance:** mai aplicar `content-visibility: auto` a elements per sobre del plec, i verificar navegació seqüencial amb teclat (`Tab`).
- **Eliminar les 18 animacions no compositades:**
  - `.graella` (`@keyframes avanca`): substituir l'animació de `background-position` per una translació compositada amb `transform: translate3d(0, 60px, 0)` (GPU-composited, zero repintat de CPU).
  - `#btHs` (`@keyframes parpelleja3`): substituir el canvi de `background` per un pseudo-element amb `opacity` (compositada) o una transició suau d'`opacity`/`transform`.
  - Targetes `a.as` i `.juga > span`: evitar animar `box-shadow` contínuament (fer servir `opacity` en un pseudo-element `::after` o reservar-ho només a `:hover`).
  - SVGs `svg.ilu` (`dvBranca`, `coRuta`, `ctTinta`): pausar animacions d'il·lustracions fora del viewport o substituir `stroke-dashoffset` per `transform`/`opacity` on sigui viable.
  - Reduir estrelles de `div#cel` en pantalles mòbils (`≤ 600px`) de 90 a ~35 nodes per baixar pressió de DOM/compositing.

### Millora 2 · Eliminar el CLS d'escriptori (`0.201` → `< 0.02`)
- **Reserva d'espai abans del primer paint:**
  - Reservar `min-height` a `#monsBarra` (i/o renderitzar l'esquelet dels tabs de trimestre en el HTML estàtic generat per `motor/tot.py`, ja que els trimestres són coneguts en temps de compilació!).
  - Evitar el salt sobtat de `#entrada`: o bé mostrar el contenidor amb una alçada reservada coherent quan no hi ha sessió a `localStorage` (comprovació síncrona mínima d'1 línia al `<head>` que posa una classe `html.te-sessio` abans del paint — patró *flicker-free*!), de manera que l'estat visible (`#entrada` vs `#hola`) es decideixi **abans** del primer fotograma i `main#mons` no es mogui ni 1 píxel.
- **Estabilitat tipogràfica (`visually-stable-font-fallbacks`):**
  - Afegir `font-size-adjust: from-font` (i `cap-height from-font` a `h1`) perquè el canvi de font fallback → `Nunito` / `Press Start 2P` no alteri les caixes de text.

### Millora 3 · Eliminar el bloqueig del Critical Rendering Path (`LCP 2.3 s` → `< 1.4 s`, `FCP 2.3 s` → `< 1.2 s`)
- **Google Fonts no bloquejants (`performance`):**
  - Afegir `<link rel="preconnect" href="https://fonts.googleapis.com">` i `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`.
  - Carregar el full de Google Fonts de forma no bloquejant (`<link rel="preload" as="style" ... onload="this.onload=null;this.rel='stylesheet'">` + `<noscript>`), o bé auto-allotjar els dos `.woff2` (`Press Start 2P` són només `4.7 KiB` i `Nunito` `38.8 KiB`) a `assets/fonts/` amb `<link rel="preload" as="font" type="font/woff2" crossorigin>` (elimina 100% la cadena DNS+TLS+CSS de tercers i funciona offline amb el Service Worker!).
- **Scripts no bloquejants:**
  - Afegir `defer` a `<script defer src="sprites.js?v=9545648d">` (i garantir que el script inline que usa `sprites.js` s'executi en `DOMContentLoaded` o dins d'un script `defer`).

---

## 3. Millores secundàries detectades (Fora de la Fase 1 · Backlog)

Es deixen documentades però **fora** dels 3 canvis de la Fase 1 per mantenir el PR acotat i fàcil de validar:

1. **Service Worker (`motor/sw-plantilla.js`):** Actualment, en `install`, descarrega en paral·lel 28 rutes (tots els 12 mons complets ~5+ MB) amb `cache: "reload"`, saturant l'amplada de banda en la primera visita mòbil. *Recomanació Fase 2:* pre-catxejar només el *shell* mínim (`./`, `index.html`, `sprites.js`, `manifest.webmanifest`, icones) i guardar cada món sota demanda en visitar-lo (*runtime caching*).
2. **Accessibilitat (96 → 100):** Corregir el contrast de 2 colors de `.mat` sobre fons blanc (`#0d9488` té ratio `3.74:1` i `#0284c7` té `4.09:1`; enfosquir-los lleugerament a `#0f766e` i `#0369a1` supera WCAG AA `4.5:1`).
3. **Plantilla dels mons (`motor/plantilla-estudi-interactiu.html`):** Replicar el `preconnect` / càrrega no bloquejant de fonts i la revisió de `sprites.js` quan es validi a la portada.

---

## 4. Criteris de verificació i acceptació (quan s'executi)

Abans de tancar el PR `perf/web-vitals`, cal verificar:

| Comprovació | Criteri d'èxit |
|---|---|
| **Lighthouse Mòbil** | Performance ≥ **90**, LCP ≤ **1.8 s**, TBT ≤ **200 ms**, CLS ≤ **0.05** |
| **Lighthouse Escriptori** | Performance ≥ **95**, LCP ≤ **0.8 s**, TBT = **0 ms**, CLS ≤ **0.05** |
| **Regressió visual i funcional** | Login amb PIN, mode tast anònim, filtres de trimestre/assignatura, modal de Rànquing i navegació amb teclat (`Tab`) funcionen idèntics |
| **Accessibilitat teclat (`content-visibility`)** | Navegació seqüencial amb `Tab` arriba a totes les targetes de `main#mons` sense salts ni elements inaccessibles |
| **Proves del repo i `nucli`** | `python3 motor/tot.py`, `node motor/prova-mons.js`, `node motor/prova-docs.js` i checks de `nucli` 100% en verd |
| **Informe al PR** | Taula comparativa *Abans vs. Després* (Mòbil i Escriptori) amb les captures/números reals |

---

## 5. Passos d'execució previstos (només quan s'aprovi aquest pla)

1. Crear branca `perf/web-vitals` des de `main` actualitzat.
2. Guardar aquest pla a `docs/superpowers/specs/2026-12-09-perf-web-vitals-pla-mestre.md` (si es vol versionar al repo).
3. Aplicar **Millora 1** (animacions compositades + `content-visibility: auto` amb `contain-intrinsic-size` + reducció d'estrelles en mòbil).
4. Aplicar **Millora 2** (classe síncrona pre-paint per sessió + reserva d'alçada de `#monsBarra` + `font-size-adjust: from-font`).
5. Aplicar **Millora 3** (`preconnect` + càrrega no bloquejant o auto-allotjament de fonts + `defer` a `sprites.js`).
6. Executar `python3 motor/tot.py` i totes les proves del repo.
7. Re-mesurar amb Lighthouse (Mòbil i Escriptori) contra servidor local / preview i comprovar la millora real.
8. Fer `nucli ship seal`, push i obrir PR cap a `main` amb la taula d'abans i després.
