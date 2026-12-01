# Pla Mestre SDD v3.0 · Arkanoid Bona Nota (Edició Definitiva)

**Data:** 2026-12-01  
**Estat:** Especificació completa reimaginada — del prototip local (`/arkanoid/`) fins a una experiència arcade 100 % integrada dins l'ecosistema de `bonanota.net`.

---

## 1. Visió del Producte

**Arkanoid Bona Nota** és el mini-joc arcade oficial de descans i recompensa de Bona Nota:
- **100 % identitat Bona Nota:** cel còsmic `#0b1033`, `Press Start 2P` + `Nunito`, sprites pixel-art oficials (`sprites.js`), perfil real de l'alumne (`bn_jugador` + `bn_aspectes`) i rànquing estil `#hsPop`.
- **Un sol rival per pantalla (el logo del perfil d'un altre nen de la colla):** cada món és un **Duel d'Escut** contra el logo real d'un company visible de la classe (el seu animal + la seva insígnia `BN_SKILLS` + el seu nom + barra d'escut), sense 2 nens barrejats al tauler i amb to 100 % esportiu.
- **Pont sa amb l'estudi (`docs/BON-US.md` §6):** jugar **mai** dona estrelles d'estudi ni altera el rànquing acadèmic, però **haver estudiat avui** dona un *Bonus d'Estudiant* dins el joc!

---

## 2. Els 6 Pilars Consolidats (el que ja hem definit)

| Pilar | Especificació tancada |
|---|---|
| **1 · Sessió i Perfil Real** | Llegeix `localStorage.bn_jugador` + `bn_aspectes` + `bn_pins`: l'alumne entra directe amb el seu nom, animal (`av`), insígnia (`sk`/`v`) i títol (`titol`) sense tornar a posar PIN. Accés ràpid a `../perfil/`. |
| **2 · Logo Rival (1 per món)** | 5 mons de 1r d'ESO, cadascun amb **1 sol logo rival** d'un altre alumne de la colla (excloent l'alumne actual i comptes amagats). Escut d'energia (`8 → 16 HP`), fases de velocitat, bafarades esportives i `+2 ⭐` en superar-lo. |
| **3 · Arma 🔫 Canó Làser + 6 Power-ups** | Càpsules que cauen dels blocs i cada 3 cops al rival: `🔫 Canó Làser` (doble raig al llapis, `Espai`/clic/auto-fire/botó mòbil), `🔵 Multibola ×3`, `⚡ Llapis XL`, `🔥 Bola de Foc`, `🧲 Imant`, `🐢 Lent`, `❤️ +1 Vida`. |
| **4 · Marca d'aigua al fons** | Nom de l'alumne en `Press Start 2P` + silueta del seu animal + títol personalitzat al centre del tauler (`opacity: 0.075`), amb pols daurat subtil en combos i victòries (desactivat en mode suau). |
| **5 · Botó i Modal Rànquing `#hsPop`** | Botó daurat `🏆 Rànquing #X` a la barra superior, menú i fi de partida. Podi Top 3 escalonat (or/plata/bronze + corona + medalles + avatars `sprites.js`) i 3 pestanyes (`🏆 Punts`, `⭐ Estrelles`, `👾 Rivals superats`). |
| **6 · Bon Ús i Mòbil** | Mode suau (`bn_suau` / `prefers-reduced-motion`), so 8-bit silenciable, avís amable de descans als 15 min, i barra tàctil inferior + botó `🔫 DISPARA` al mòbil (`360–430 px`) perquè el dit no tapi mai el llapis. |

---

## 3. Les 5 Millores Xules que el fan Inoblidable

### ⚡ Millora 1 · El Poder Real de la Teva Insígnia (`BN_SKILLS`)
Ara les 50 insígnies que els nens trien a `/perfil/` són només visuals. Dins Arkanoid, **cada categoria d'insígnia atorga un petit poder passiu equilibrat** (mostrat en una etiqueta a l'inici de la partida):

| Categoria de `BN_SKILL_INFO` | Exemples | Poder passiu a Arkanoid |
|---|---|---|
| **Velocitat i temps** | `cronos`, `cometa`, `bala_roja` | Càpsules cauen un `20 %` més lentes (més fàcils d'agafar) |
| **Escuts i supervivència** | `tita`, `paladi`, `fenix`, `bunquer` | Comences cada món amb **1 Barrera Làser de Fons** (salva la 1a bola que cau!) |
| **Punts, combos i risc** | `corsari`, `magnat`, `alquimista` | El multiplicador de combo puja més ràpid (`×2` cada 2 blocs en lloc de 3) |
| **Precisió i lògica** | `franctirador`, `hacker`, `detectiu`, `oracle` | L'arma **🔫 Canó Làser** dura `+3 s` extra i mostra línia guia més llarga |

> **Per què és brutal:** dona un motiu real i divertit per explorar `/perfil/` i canviar d'insígnia segons el teu estil de joc!

---

### ☄️ Millora 2 · Contraatacs Esquivables del Logo Rival
Perquè el duel contra el logo del company tingui tensió arcade de debò:
- Cada `4–6 segons`, el logo rival llança un **projectil lent i molt visible** cap avall (una espurna / bombolla de gel del color del món, fàcil d'esquivar movent el llapis).
- **Si et toca el llapis:** no et treu cap vida, però et **congela/encongeix el llapis `1,5 s`** (feedback clar i just!).
- **Si el dispares amb el 🔫 Canó Làser:** el destrueixes a l'aire i sumes `+50` punts!
- En mode suau (`🌙`), la freqüència es redueix a la meitat.

---

### 🔥 Millora 3 · Barra de SÚPER PODER (`⚡ SÚPER 100 %`)
- Cada bloc trencat i cada impacte al rival carrega una barra de neó **`⚡ SÚPER`** integrada al HUD (`0 → 100 %`).
- En arribar al `100 %`, el llapis brilla en daurat i amb **`Shift` / doble clic / botó `⚡ SÚPER`** actives una **Ràfega Especial d'1 cop**:
  - **5 raigs làser en ventall** que netegen blocs i impacten el rival + `3 s` de Bola de Foc!
- Dona moments èpics de remuntada quan queda 1 sola vida.

---

### 🎓 Millora 4 · «Bonus d'Estudiant» (Pont Positiu amb Bona Nota)
Complint al 100 % [`docs/BON-US.md`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/docs/BON-US.md):
- **Arkanoid mai dona estrelles d'estudi.**
- **Estudiar SÍ que premia a Arkanoid:** si avui l'alumne ha sumat estrelles d'estudi a qualsevol món (comprovat localment a `localStorage`), entra a Arkanoid amb la insígnia **`🎓 BONUS D'ESTUDIANT ACTIU`**: comença el Món 1 directament amb **6 segons de 🔫 Canó Làser carregat**!

---

### 🏆 Millora 5 · Producció Completa (Supabase + Control a `/admin/`)
Quan decideixis pujar-lo a `https://bonanota.net/arkanoid/`:
- **BD aïllada (`supabase/bn_jocs_ranking.sql`):**
  - Taula `bn_priv.jocs_scores(k, joc, punts, estrelles, bosses, actualitzat)` amb RLS tancat.
  - `public.bn_joc_desa(p_nom, p_pin, p_joc, p_punts, p_estrelles, p_bosses)`: valida PIN sense `raise` (respectant bloqueig de 5 intents), aplica topalls anti-trampa al servidor i desa només si supera el rècord personal.
  - `public.bn_joc_ranking(p_joc)`: retorna Top 20 públic respectant `bn_priv.amagats` i `bn_aspectes`.
- **Rivals 100 % reals del rànquing:** els 5 logos rivals es carreguen directament de `bn_joc_ranking` / `bn_aspectes` (del `#5` fins al `#1` real de la classe!).
- **Control d'administració (`/admin/`):** interruptor per **obrir/tancar Arkanoid** (i tancament automàtic en franja nocturna, igual que el Xat i els Mons).

---

## 4. Full de Ruta SDD (2 Fases clares)

```mermaid
flowchart LR
  F1["Fase 1 · Local a /arkanoid/<br/>Millores 1–4:<br/>Poder d'insígnia · Contraatacs<br/>Barra SÚPER · Bonus d'Estudiant"] --> T["Prova i feedback del Víctor<br/>a http://localhost:8765/arkanoid/"]
  T --> F2["Fase 2 · Producció (PR)<br/>Millora 5:<br/>SQL Supabase · Rànquing real<br/>Control a /admin/ · Enllaç portada"]
```

| Fase | Què inclou | On es fa |
|---|---|---|
| **Fase 1 · Prototip definitiu local** | Implementar les **Millores 1, 2, 3 i 4** dins [`arkanoid/index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/arkanoid/index.html) i verificar-les a escriptori i mòbil (`390 px`). | Només en local (`arkanoid/index.html`) |
| **Fase 2 · Publicació a `bonanota.net`** | `supabase/bn_jocs_ranking.sql` + prova PGlite `motor/prova-jocs-sql.js` + connexió del rànquing real + control a `/admin/` + PR a `main`. | Quan tu donis el vistiplau després de provar la Fase 1 |

---

## Confirmació

Vols que implementi ja la **Fase 1 (les 4 millores arcade: Poder de la insígnia `BN_SKILLS`, Contraatacs esquivables del rival, Barra de `⚡ SÚPER` i `🎓 Bonus d'Estudiant`)** en local dins `arkanoid/index.html` perquè ho provis? *(Si hi ha alguna de les 4 que prefereixes treure o ajustar, digue-m'ho i l'adapto!)*
