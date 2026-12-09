# Pla Mestre SDD · Evolució Visual i Sistema de Disseny de Bona Nota (`bonanota.net`)

**Data:** 2026-12-09  
**Estat:** En curs — **`FASE-01`, `FASE-02` i `FASE-03` implementades** (`feat/sdd-fase-03-icones-lucide`; fases 04–05 pendents d'aprovació)  
**Autor:** Auditoria UI/UX + Frontend (codi font + revisió en viu al navegador a `1440×900`, `1024×768` i `768×1024`)  
**Àmbit global:** Portada (`index.html`), Plantilla de Mons (`motor/plantilla-estudi-interactiu.html`), Catàleg (`motor/mons.json`), Perfil (`perfil/index.html`), Famílies (`pares/index.html`), Suggeriments (`suggeriments/index.html`), Laboratoris Visuals (`visuals/*.html`, `assets/bonanota-visuals.js`) i Panell d'Admin (`admin/index.html`).

---

## 1. Diagnòstic Visual Actual

### 1.1. Què funciona bé (NO s'ha de trencar)
- **Navegació dels mons sòlida en totes les pantalles:** la capçalera enganxosa (*sticky*) i la barra de pestanyes (`Mons`, `Inici`, `Temes`, `Jocs`, `Obertes`, `Com vaig`) caben en una sola fila sense embolcallar ni desbordar fins i tot a `768×1024` (iPad vertical), amb icones SVG monocromes netes.
- **Jerarquia pedagògica de les fitxes i targetes:** la vista de lectura de fitxes té molt bona claredat per a alumnes de 1r d'ESO (bloc verd `IDEA CLAU`, comparatives en paral·lel, caixes `Truc:` i `Compte:`), i les targetes (*flashcards*) són centrades, netes i sense distraccions.
- **Graelles responsives sense desbordament horitzontal:** la portada adapta netament de 3 columnes (`1440px` / `1024px`) a 2 columnes (`768px`), i el rànquing encaixa les 8 columnes a `1024×768` i les 6 pestanyes superiors en una sola fila a `768×1024`.
- **Base de rendiment recentment optimitzada (`PR #202`):** Performance mòbil **96/100**, escriptori **100/100**, `CLS = 0.000`, `0` animacions no compositades i fonts `.woff2` auto-allotjades a la portada.
- **Accés d'Admin net:** la pantalla d'entrada d'`/admin/` està ben proporcionada, amb focus visible i botó SVG de visibilitat de contrasenya.

### 1.2. Mancances visuals detectades (prioritzades per impacte)

1. **[CRÍTICA] Quatre llenguatges visuals inconnexos dins el mateix producte:**
   - **Portada / Rànquing / Perfil:** tema fosc *arcade pixel-art* (`Press Start 2P`, neons, cel d'estrelles).
   - **Pàgines de món (`plantilla-estudi-interactiu.html`):** LMS clar i arrodonit (`#eef2f8`, targetes blanques).
   - **Laboratoris visuals (`visuals/*.html`):** 4 estètiques i 4 famílies tipogràfiques diferents (`EB Garamond` a `clima.html`, `Instrument Sans` + `Geist Mono` a `enters.html`, `Outfit` a `geosfera.html`, `Cormorant Garamond` en tema clar pergamí a `prehistoria.html`), completament deslligades de `Nunito` i de la paleta del món pare.
   - **Admin (`admin/index.html`):** SaaS minimalista amb `Inter`.
2. **[ALTA] Incoherència cromàtica dels 6 mons/assignatures i fallades de contrast WCAG AA:**
   - A `motor/mons.json`, mons de la mateixa assignatura canvien completament de color (p. ex., *Ciències socials* usa blau a Clima, taronja a Comarques i marró a Prehistòria; *Matemàtiques* usa verd-blau a Divisibilitat i blau a Enters; *Biologia i Geologia* usa lila a Univers i negre/vermell a Geosfera), i `col_admin` assigna colors diferents dels de la portada (i falta del tot als mons `M9–M12`).
   - Fallades de contrast detectades: `.mat` sobre blanc (`#0d9488` = `3.74:1`, `#0284c7` = `4.09:1`, sota el mínim AA de `4.5:1`), pestanya activa `🗂️ Tots 12` amb text massa clar sobre fons brillant, i targeta **Boss Cooperatiu** al rànquing mesclant text blanc i negre sobre degradat verd clar.
3. **[ALTA] Solapaments visuals i errors de layout en iPad (`768×1024` i `1024×768`):**
   - A la portada (`768×1024`), els emojis flotants decoratius (`.flota`: 🎮 i ⭐) tapen la vora i el text («rànquing») del banner de *Mode tast anònim*.
   - Al laboratori `visuals/clima.html?embed=1` (`768×1024`), l'etiqueta `ESQUEMA VISUAL` se solapa amb la unitat `mm` de l'eix Y dret del climograma.
   - Al modal de Rànquing (`1024×768`), la cinta superior retalla text a la dreta (`div.xpeek` arriba a `x=726.5 + 480px` dins `1024px`) i el bloc del podi `#2` es veu visualment més alt que el `#1`.
4. **[ALTA] Abús d'emojis natius del sistema com a iconografia UI (`1,410` emojis vs. `25` SVGs):**
   - `plantilla-estudi-interactiu.html` té **519 emojis** i només 4 SVGs; `admin/index.html` 333 emojis i 3 SVGs; `index.html` 322 emojis. Això provoca rendiment visual desigual entre iPadOS, Android i Windows, duplicacions (dos tubs d'assaig `🧪 🧪` al banner del laboratori) i casos il·legibles com `🌫️` a «El clima d'Igualada», que sembla una imatge trencada.
5. **[MITJANA-ALTA] Zones tàctils inferiors al mínim ergonòmic (`44×44px`) en iPad:**
   - Filtres d'assignatura (`29px`), pestanyes de trimestre (`34–36px`), botó de so al món (`30×28px`), pestanyes de període al rànquing (`32px`) i camps/botons d'`/admin/` (`35.5–36px`). A més, les targetes clicables dels mons fan servir `<div role="button">` en comptes de `<button>`/`<a>` natius.
6. **[MITJANA] Flash d'esquelet / salt de layout a `/perfil/` sense sessió:**
   - Sense sessió iniciada (`1440×900` i `1024×768`), `/perfil/` pinta primer tot l'esquelet `PLAYER SELECT` (avatar buit, animals, botons) damunt la targeta d'avís del mussol fins que l'estat d'autenticació resol i el fa desaparèixer.
7. **[MITJANA] Apilament redundant en `?tast=1` i densitat sobre el plec a la portada:**
   - Dins un món en `?tast=1` apareixen 3 blocs consecutius amb el mateix missatge (*banner blau de mode tast* + *hero «Mode tast!»* + *CTA groc «Comença la mostra»*), empenyent les fitxes massa avall.
   - A la portada (`1440×900`), capçalera + formulari d'entrada + filtres deixen les targetes dels mons tot just treient el cap al límit inferior.
8. **[MITJANA] Pes i càrrega de tercers en laboratoris i pàgines secundàries:**
   - `visuals/prehistoria.html` pesa **874 KB**; i `plantilla-estudi-interactiu.html`, `perfil/`, `pares/`, `suggeriments/` i `admin/` encara carreguen Google Fonts externes en lloc de reutilitzar els `.woff2` auto-allotjats a `assets/fonts/`.

---

## 2. Sistema de Disseny Unificat (Design Tokens)

L'objectiu és conservar la **personalitat arcade-divertida** a la portada/gamificació i la **claredat d'estudi** dins els mons i laboratoris, però units sota un únic arxiu de tokens compartits (`assets/bonanota-tokens.css`, o bloc generat per `motor/tot.py`).

### 2.1. Identitat cromàtica dels 6 mons/assignatures (WCAG AA verificat)

Cada assignatura té **una única família cromàtica fixa** a la portada, dins el món, al rànquing, als laboratoris i al panell d'admin. Els diferents temes d'una mateixa assignatura es diferencien per la seva il·lustració SVG i una variació subtil del degradat, **mai canviant d'identitat cromàtica**. Tots els colors `primary` compleixen contrast **≥ 5.0:1** sobre `#ffffff` (superant WCAG AA `4.5:1`).

| Assignatura | Família | Primari (`--mat-primary` · text/CTA) | Contrast vs `#fff` | Secundari (`--mat-secondary`) | Fons suau (`--mat-soft`) | Accent (`--mat-accent`) | Fosc (`--mat-deep`) |
|---|---|---|---:|---|---|---|---|
| **Matemàtiques** | Blau Cobalt | `#1d4ed8` | `6.7:1` | `#3b82f6` | `#eff6ff` | `#38bdf8` | `#1e3a8a` |
| **Biologia i Geologia** | Verd Maragda | `#047857` | `5.5:1` | `#10b981` | `#ecfdf5` | `#34d399` | `#064e3b` |
| **Ciències Socials** | Ambre Terracota | `#b45309` | `5.0:1` | `#d97706` | `#fffbeb` | `#fbbf24` | `#78350f` |
| **Llengua Catalana** | Índigo Reial | `#4338ca` | `7.5:1` | `#6366f1` | `#eef2ff` | `#a5b4fc` | `#1e1b4b` |
| **Lengua Castellana** | Robí / Carmesí | `#be123c` | `6.4:1` | `#e11d48` | `#fff1f2` | `#fb7185` | `#881337` |
| **Anglès** | Porpra Acadèmic | `#7e22ce` | `6.9:1` | `#a855f7` | `#faf5ff` | `#e879f9` | `#3b0764` |

### 2.2. Tokens globals (Tipografia, Espaiat, Superfícies i Profunditat)

Dissenyats per a alumnes de **1r d'ESO (12–13 anys)**: alta llegibilitat, cos còmode (`16px–17px`), amplada de lectura acotada (`65ch`), i zones tàctils mínimes de `44×44px` en tauletes.

```css
:root {
  /* === Tipografia (auto-allotjada a assets/fonts/) === */
  --font-ui: 'Nunito', system-ui, -apple-system, sans-serif;
  --font-display: 'Press Start 2P', monospace; /* Només títol hero, podi i insígnies curtes */
  --font-mono: ui-monospace, 'SFMono-Regular', Menlo, monospace; /* Dades numèriques en labs/mates */

  /* Escala tipogràfica fluida */
  --text-xs: 0.75rem;                  /* 12px · metadades / etiquetes */
  --text-sm: 0.875rem;                 /* 14px · subtítols / chips */
  --text-base: clamp(1rem, 0.96rem + 0.2vw, 1.0625rem); /* 16–17px · lectura 1r ESO */
  --text-lg: 1.25rem;                  /* 20px · títols de targeta */
  --text-xl: clamp(1.35rem, 1.15rem + 0.9vw, 1.75rem);  /* 22–28px · capçaleres secció */
  --text-hero: clamp(1.4rem, 5.5vw, 4.2rem);            /* Display portada */

  /* Ritme d'espaiat (base 4px) i ergonomia tàctil */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px;
  --tap-min: 44px;

  /* Superfícies (Tema Clar d'Estudi i Tema Fosc Arcade) */
  --surface-study-bg: #eef2f8;
  --surface-study-card: #ffffff;
  --surface-study-subtle: #f8fafc;
  --surface-study-border: #dce3ee;
  --ink-study: #1e293b;
  --ink-study-muted: #475569; /* Contrast ≥ 7:1 sobre #fff */

  --surface-arcade-bg: #0b1033;
  --surface-arcade-card: #131a4a;
  --surface-arcade-border: rgba(255, 255, 255, 0.16);
  --ink-arcade: #f8fafc;
  --ink-arcade-muted: #cbd5e1;
  --brand-gold: #facc15;
  --brand-gold-ink: #1e1b4b;

  /* Estats semàntics (WCAG AA) */
  --ok: #15803d;   --ok-bg: #dcfce7;
  --warn: #b45309; --warn-bg: #fef3c7;
  --bad: #b91c1c;  --bad-bg: #fee2e2;

  /* Radis i profunditat */
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-pill: 999px;

  --shadow-card: 0 1px 2px rgba(15, 23, 42, .06), 0 8px 20px -6px rgba(15, 23, 42, .10);
  --shadow-card-hover: 0 4px 10px rgba(15, 23, 42, .08), 0 16px 32px -8px rgba(15, 23, 42, .18);
  --shadow-modal: 0 24px 60px -12px rgba(2, 6, 23, .65);
  --shadow-btn-3d: 0 4px 0 var(--mat-deep, #1e3a8a);
  --focus-ring: 0 0 0 3px #22d3ee;
}
```

### 2.3. Regles d'estats interactius unificats
- **Targetes (`a.as`, targetes de tema, targetes de lab):** vora subtil de `1.5px`, ombra `--shadow-card`, elevació en hover `transform: translateY(-4px)` (compositada GPU), i focus visible `outline: 3px solid #22d3ee; outline-offset: 3px`.
- **Botons primaris:** tacte arcade 3D suau (`--shadow-btn-3d`) que s'enfonsa `translateY(2px)` en `:active`, alçada mínima `--tap-min` (`44px`), contrast mínim `4.5:1`.
- **Pestanyes actives:** fons sòlid d'alt contrast (`--brand-gold` amb text `--brand-gold-ink` en fosc; `--mat-primary` amb text `#ffffff` en clar) — mai text clar sobre blanc.

---

## 3. Estàndard d'Imatges, Icones i Gràfics

Stack **100% natiu i zero-dependències** (sense React, Tailwind ni CDNs pesats):

### 3.1. Iconografia UI unificada (**Lucide Icons** en sprite SVG inline)
- **Decisió:** adoptar un conjunt acotat (~35 icones) de **Lucide Icons** (llicència MIT, traç `2px`, `stroke-linecap="round"`, `20×20px`, `currentColor`) encapsulat en un sprite SVG compartit (o mapa dins `sprites.js` / `motor/eines/icones.js`).
- **On s'aplica:** navegació, pestanyes, filtres, botons d'acció (so, tornar, tancar, rànquing, perfil, laboratori, rellotge, filtre, cadenat, check, alerta, ajuda).
- **Què es manté:**
  - Els **sprites pixel-art propis de `sprites.js`** (20 animals, monedes, corones, habilitats) es conserven com a segell d'identitat de la gamificació.
  - Els emojis queden restringits a contingut narratiu/xat o reaccions opcionals, **mai** com a icona funcional de botons o targetes (eliminant el bug de `🌫️` invisible i els `🧪 🧪` duplicats).

### 3.2. Fons i textures lleugeres
- Substituir qualsevol fons fotogràfic o efecte costós per **patrons SVG repetibles en CSS data-URI** (< 400 bytes cadascun, `opacity: 0.08–0.14`) propis de cada assignatura:
  - *Matemàtiques:* quadrícula de punts / coordenades.
  - *Biologia i Geologia:* trama orgànica / cel·lular subtil.
  - *Ciències Socials:* corbes de nivell topogràfiques.
  - *Català / Castellano:* pauta tipogràfica / cometes suaus.
  - *Anglès:* ones o línies diagonals lleugeres.
- A la portada en `≤ 1024px` (iPad i mòbil), ocultar o desplaçar els elements `.flota` als marges exteriors per garantir **zero solapaments** sobre banners i text.

### 3.3. Assets de gamificació
- **Podi del Rànquing:** alçades estrictament proporcionals (`1r: 100%`, `2n: 76%`, `3r: 58%`) amb corones/medalles SVG coherents.
- **Targeta Boss Cooperatiu:** fons amb gradient fosc/saturat controlat i text únicament blanc (`≥ 7:1`) o fons clar amb tinta fosca (mai barreja blanc+negre sobre verd clar).
- **Estrelles i ratxes:** comptador unificat amb icona SVG + nombre tabular (`font-variant-numeric: tabular-nums`) i barra de progrés amb transició compositada `transform: scaleX(...)`.

### 3.4. Estàndard de Laboratoris Interactius (`Lab Shell`)
Perquè tots els laboratoris (`clima`, `enters`, `geosfera`, `prehistoria` i futurs) semblin dissenyats pel mateix estudi:
- **Un únic tema base compartit (`Lab Shell`):**
  - Tipografia única: `Nunito` (títols i textos) + `ui-monospace` (només valors numèrics i eixos de gràfics). S'eliminen `EB Garamond`, `Cormorant Garamond`, `Outfit`, `Instrument Sans` i `Plus Jakarta Sans` de Google Fonts.
  - Paleta heretada de l'assignatura del món pare via variables `--mat-primary` / `--mat-accent` sobre superfícies fosques coherents (`--surface-arcade-bg` / `--surface-arcade-card`) o clares (`--surface-study-bg`) seleccionables per atribut `data-lab-tema`.
  - **Regla anti-solapament en gràfics SVG/Canvas:** les etiquetes de capçalera (`ESQUEMA VISUAL`) van sempre en una barra flex superior separada del `<svg viewBox>`, mai posicionades en `position: absolute` damunt dels eixos del gràfic.

### 3.5. Micro-interaccions
- **Només propietats GPU-compositades (`transform`, `opacity`)** per mantenir `0` animacions no compositades i `TBT ≤ 100 ms`.
- **Feedback pedagògic immediat:** pols suau (`scale(1.03)`) en encert, sacsejada curta (`translateX(±5px)`) en error, i confeti lleuger en canvas/WAAPI només en completar un tema, examen o pujar de nivell.
- Respecte estricte de `@media (prefers-reduced-motion: reduce)` en totes les animacions.

---

## 4. Pressupost de Rendiment i Restriccions Tècniques

### 4.1. Restriccions arquitectòniques inviolables
- **Zero frameworks pesats i zero build JS complex:** tot continua sent HTML + CSS + JS estàtic generat per `python3 motor/tot.py` i desplegat a **GitHub Pages**.
- **Compatibilitat 100% amb Supabase i `nucli`:** cap canvi en esquemes SQL, RPCs, claus de `localStorage` (`bn_*`) ni flux d'actualització automàtica (`actualitza.js` + `versio.json`).
- **Zero regressions funcionals:** totes les proves automàtiques existents (`motor/prova-*.js`, especialment `prova-xat.js`, `prova-tast.js`, `prova-perfil.js`, `prova-mons.js`, `prova-generadors.js`, `prova-visual.js`) han de passar en verd en cada fase.
- **Compliment permanent de drets d'autor (`AGENTS.md`):** cap referència a editorials ni números de pàgina.

### 4.2. Pressupost de rendiment (Performance Budget)

| Recurs / Mètrica | Pressupost màxim | Estat actual |
|---|---:|---:|
| **Lighthouse Performance (Mòbil / Escriptori)** | **≥ 95 / ≥ 98** | 96 / 100 |
| **Lighthouse Accessibility** | **100 / 100** | 96 / 100 |
| **LCP (Mòbil / Escriptori)** | **≤ 2.0 s / ≤ 0.8 s** | 2.3 s* / 0.5 s |
| **TBT (Mòbil)** | **≤ 100 ms** | 60 ms |
| **CLS (Mòbil i Escriptori)** | **≤ 0.02** | 0.000 |
| **Imatges raster (WebP / AVIF)** | **< 80 KB** per imatge | Complert (`preview.webp`) |
| **Il·lustracions SVG** | **< 15 KB** (optimitzades) | Complert |
| **Laboratori visual (`visuals/*.html`)** | **≤ 200 KB** per fitxer | `prehistoria.html` = **874 KB** (a reduir a Fase 5) |
| **Fonts web externes (Google Fonts)** | **0 peticions externes** (tot `.woff2` local) | 0 a portada; 5 pàgines + 4 labs pendents |

---

## 5. Roadmap SDD per Fases Executables

Totes les millores es divideixen en **5 fases incrementals**, ordenades de **menor risc / major retorn visual** a millores estructurals. Cada fase va en la seva pròpia branca i PR verificat amb `nucli`.

---

### `FASE-01`: Design Tokens, Paleta WCAG AA dels 6 Mons i Contrast (Accessibility 96 → 100)
- **Objectiu concret:** unificar la identitat cromàtica de les 6 assignatures arreu de Bona Nota (portada, mons, rànquing i admin) i corregir totes les fallades de contrast detectades a l'auditoria.
- **Impacte visual vs. Esforç:** **Impacte: Alt** · **Esforç: Baix** *(Quick win recomanat per començar)*
- **Abast tècnic:** `motor/mons.json`, `index.html`, `motor/plantilla-estudi-interactiu.html`, `admin/index.html`, `motor/tot.py`.
- **Especificació detallada:**
  1. Introduir els tokens `:root` de la secció 2.2 a `index.html` i `motor/plantilla-estudi-interactiu.html`.
  2. Unificar `colors` i `col_admin` dels 12 mons a `motor/mons.json` segons la taula oficial de les 6 assignatures (afegint `col_admin` als mons `M9–M12` que ara no en tenen).
  3. Corregir el contrast de `.mat` sobre blanc (`≥ 5.0:1`), la pestanya activa `Tots 12` (fons sòlid daurat `--brand-gold` amb tinta `#1e1b4b`), i la targeta **Boss Cooperatiu** al rànquing (tinta coherent d'alt contrast).
  4. Reutilitzar les fonts `.woff2` auto-allotjades (`assets/fonts/`) a `plantilla-estudi-interactiu.html`, `perfil/`, `pares/` i `suggeriments/` per eliminar peticions a Google Fonts.
- **Criteris d'acceptació verificables (Definition of Done):**
  - Al navegador integrat (`1440×900`, `1024×768`, `768×1024`): cada assignatura mostra el mateix color identificatiu a la portada, dins el món i al panell d'admin.
  - La pestanya activa `Tots 12` i la targeta **Boss Cooperatiu** són 100% llegibles sense zones rentades.
  - Lighthouse Accessibility passa de **96 → 100** en mòbil i escriptori; zero regressions de CWV (`Mòbil ≥ 95`, `CLS = 0`).
  - `python3 motor/tot.py`, `prova-mons.js`, `prova-generadors.js` i `prova-xat.js` 100% en verd.
- **Riscos i pla de rollback:** risc molt baix (només tokens CSS i JSON de colors). Rollback immediat revertint el commit únic de la fase o regenerant amb `tot.py`.

---

### `FASE-02`: Ergonomia Tàctil iPad, Zero Solapaments i Flux Net a `/perfil/`
- **Objectiu concret:** eliminar tots els bugs visuals detectats en pantalla tàctil (`1024×768` i `768×1024`), garantir targets tàctils `≥ 44×44px` i treure el flash d'esquelet de `/perfil/`.
- **Impacte visual vs. Esforç:** **Impacte: Alt** · **Esforç: Baix-Mitjà**
- **Abast tècnic:** `index.html`, `perfil/index.html`, `motor/plantilla-estudi-interactiu.html`, `admin/index.html`.
- **Especificació detallada:**
  1. **Portada (`768×1024`):** ocultar `.flota` per sota de `1024px` (o moure'ls fora de la zona central) perquè mai tapin el banner de *Mode tast anònim* ni el text «rànquing».
  2. **Rànquing (`1024×768`):** corregir el desbordament de `div.xpeek` / cinta superior dins el modal (`overflow: hidden` + amplada fluida) i ajustar les proporcions del podi perquè el bloc `#1` sigui sempre més alt que el `#2` i `#3`.
  3. **Targets tàctils (`≥ 44px`):** pujar l'alçada mínima a `44px` als filtres d'assignatura (`.mat-bt`), pestanyes de trimestre (`.trim-bt`), pestanyes de període del rànquing, botó de so dels mons i inputs/botons d'`/admin/`.
  4. **`/perfil/` sense flash d'esquelet:** aplicar el mateix patró síncron pre-paint del `<head>` (`html.bn-sense-sessio`) que ja ha eliminat el CLS a la portada, ocultant `PLAYER SELECT` abans del primer paint quan no hi ha `bn_jugador`.
  5. **Semàntica i wrapping:** evitar línies òrfenes com «PIN» sol a `768×1024` (`text-wrap: balance` als subtítols) i migrar les targetes `<div role="button">` dels mons a `<button type="button">` natius.
- **Criteris d'acceptació verificables (Definition of Done):**
  - A `768×1024`: cap emoji flotant toca el banner de mode tast; zero paraules òrfenes a «Preguntes obertes d'examen».
  - A `1024×768`: el modal de Rànquing no retalla el ticker ni solapa el botó de tancar; el podi mostra `#1 > #2 > #3`.
  - A `1440×900` i `1024×768`: `/perfil/` sense sessió pinta directament la targeta del mussol sense cap flash previ de `PLAYER SELECT` (`CLS = 0`).
  - Inspecció DOM a iPad confirma tots els controls principals amb caixa clicable `≥ 44×44px`.
  - `prova-perfil.js`, `prova-xat.js`, `prova-tast.js` i proves d'admin en verd.
- **Riscos i pla de rollback:** risc baix-mitjà (canviar `<div role="button">` a `<button>` pot afectar selectors de tests Playwright). Mitigació: executar tota la bateria `prova-*.js` abans d'obrir el PR; rollback via revert del PR.

---

### `FASE-03`: Unificació d'Iconografia Vectorial (Lucide Sprite) i Neteja d'Emojis UI
- **Objectiu concret:** substituir els emojis natius emprats com a icones d'interfície per un set vectorial **Lucide** uniforme (traç `2px`), eliminant inconsistències entre sistemes operatius i icones trencades.
- **Impacte visual vs. Esforç:** **Impacte: Alt** · **Esforç: Mitjà**
- **Abast tècnic:** `motor/eines/icones.js` (nou), `motor/tot.py`, `index.html`, `motor/plantilla-estudi-interactiu.html`, `perfil/index.html`, `admin/index.html`.
- **Especificació detallada:**
  1. Crear un registre lleuger d'~35 icones Lucide SVG inline (`motor/eines/icones.js`, `< 8 KB` total) injectat via `tot.py` o `sprites.js`.
  2. Substituir els emojis funcionals en: barra de filtres de portada, pastilles de fitxes/jocs/examen/lab (eliminant el doble `🧪 🧪`), navegació i botons dels mons, panell d'admin (unificant amb la classe `.ic` ja existent), i targetes de tema (reemplaçant l'emoji `🌫️` il·legible de «El clima d'Igualada» per una icona vectorial neta de boira/núvol).
  3. Mantenir intactes els sprites pixel-art d'avatars/rànquing de `sprites.js`.
- **Criteris d'acceptació verificables (Definition of Done):**
  - Revisió visual a `1440×900`, `1024×768` i `768×1024`: totes les icones UI (filtres, xips, botons, menús, lab) tenen traç i mida uniformes; zero emojis duplicats (`🧪 🧪`) i «El clima d'Igualada» mostra una icona clara i contrastada.
  - Increment de pes HTML/JS `< 10 KB` gzipped; `Lighthouse Performance ≥ 95`.
  - Totes les proves (`prova-mons.js`, `prova-xat.js`, `prova-admin-*.js`) en verd (sense trencar comprovacions de text).
- **Riscos i pla de rollback:** risc mitjà perquè alguns tests comproven text amb emojis literals (p. ex. `«👀 Tast anònim»`). Mitigació: conservar el text accessible i revisar qualsevol assert literal de `motor/prova-*.js` abans de substituir; rollback net per PR.

---

### `FASE-04`: Jerarquia Visual, Targetes, Onboarding `?tast=1` i Micro-interaccions
- **Objectiu concret:** donar profunditat i poliment de «producte d'estudi» a les targetes, compactar l'onboarding redundant de `?tast=1`, millorar el *above-the-fold* a la portada i afegir micro-interaccions GPU-compositades.
- **Impacte visual vs. Esforç:** **Impacte: Alt** · **Esforç: Mitjà**
- **Abast tècnic:** `index.html`, `motor/plantilla-estudi-interactiu.html`, `motor/ilu/*.svg`.
- **Especificació detallada:**
  1. **Portada *above-the-fold* (`1440×900`):** compactar el padding superior de la capçalera i la caixa d'entrada perquè la primera fila de targetes dels mons sigui clarament visible dins els `900px` inicials.
  2. **Targetes amb profunditat i textura:** aplicar les textures SVG subtils per assignatura a les capçaleres de targeta, millorar el contrast i tacte 3D del botó `JUGA ▶` / `TASTA ▶` sobre fons blanc (`--surface-study-card` en lloc de gris apagat), i unificar hover/focus.
  3. **Consolidació de `?tast=1`:** fondre els 3 blocs superiors redundants (*banner blau* + *hero Mode tast* + *CTA groc*) en un **únic bloc compacte de benvinguda de mostra** amb el botó directe «Comença la mostra» i l'accés secundari «Entra amb nom i PIN», pujant la graella de temes ~180px.
  4. **Micro-interaccions:** feedback visual compositat en encert/error dels tests i animació suau de barra de progrés (`scaleX`), respectant `prefers-reduced-motion`.
- **Criteris d'acceptació verificables (Definition of Done):**
  - A `1440×900`: a la portada, la primera fila de targetes és visible per sobre del plec; dins un món `?tast=1`, només apareix 1 bloc d'onboarding net i les targetes de temes entren a la primera pantalla.
  - A `1024×768` i `768×1024`: targetes amb profunditat clara, botons `JUGA ▶` amb contrast `≥ 5:1` i transicions sense cap animació no compositada a Lighthouse.
  - `prova-tast.js` i `prova-xat.js` passen al 100%.
- **Riscos i pla de rollback:** risc mitjà (tocar l'estructura del bloc de tast pot requerir ajustar visibilitat d'elements esperats per `prova-tast.js`). Mitigació: mantenir els IDs `#btTastMon` i text clau intactes; rollback per PR.

---

### `FASE-05`: Estàndard Comú de Laboratoris Visuals (`Lab Shell`) i Optimització de Pes
- **Objectiu concret:** unificar visualment els 4 laboratoris (`clima`, `enters`, `geosfera`, `prehistoria`) sota el `Lab Shell` de Bona Nota, corregir el solapament del climograma en iPad i reduir el pes de `prehistoria.html` (`874 KB` → `≤ 200 KB`).
- **Impacte visual vs. Esforç:** **Impacte: Alt** · **Esforç: Alt**
- **Abast tècnic:** `assets/bonanota-visuals.js`, `assets/bonanota-lab-tokens.css` (nou), `visuals/clima.html`, `visuals/enters.html`, `visuals/geosfera.html`, `visuals/prehistoria.html`, `motor/sw-plantilla.js` (caching sota demanda opcional).
- **Especificació detallada:**
  1. Crear `assets/bonanota-lab-tokens.css` amb `Nunito` local + `ui-monospace`, radis, superfícies i herència de `--mat-primary`/`--mat-accent` del món pare.
  2. Migrar els 4 laboratoris al `Lab Shell` eliminant les 4 càrregues externes de Google Fonts (`EB Garamond`, `Cormorant Garamond`, `Outfit`, `Instrument Sans`, `Plus Jakarta Sans`).
  3. Corregir el solapament de `ESQUEMA VISUAL` amb l'etiqueta `mm` a `visuals/clima.html` (`768×1024`) movent la insígnia a la capçalera flex del panell fora del `viewBox`.
  4. Auditar i optimitzar `visuals/prehistoria.html` (`874 KB`: extreure/comprimir SVGs o imatges incrustades en base64 a WebP `< 80 KB`) per complir el pressupost `≤ 200 KB`.
  5. *(Opcional dins aquesta fase)* Passar `sw.js` a pre-catxejar només el *shell* mínim i guardar cada món/laboratori sota demanda en visitar-lo.
- **Criteris d'acceptació verificables (Definition of Done):**
  - Obrir els 4 laboratoris en modal (`?embed=1`) a `1440×900`, `1024×768` i `768×1024`: tots comparteixen la mateixa tipografia (`Nunito`), capçalera, targetes i botons coherents amb Bona Nota.
  - A `visuals/clima.html?embed=1` (`768×1024`): zero solapament entre `ESQUEMA VISUAL` i l'eix `mm`.
  - `visuals/prehistoria.html` ≤ `200 KB`; zero peticions a Google Fonts als 4 laboratoris.
  - `prova-visual.js` i `prova-visual-premi-sql.js` 100% en verd.
- **Riscos i pla de rollback:** risc mitjà-alt (els 4 laboratoris tenen CSS/JS molt extens i propi). Mitigació: migrar-los d'un en un dins la fase (començant per `clima.html`) amb captura comparativa abans/després a desktop i iPad; rollback independent per laboratori o per PR.
