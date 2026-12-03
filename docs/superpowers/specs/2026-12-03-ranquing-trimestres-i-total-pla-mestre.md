# Pla mestre · Rànquing per Trimestre (1r, 2n, 3r) i Total del Curs

Data: 2026-12-03  
Estat: Implementat (`v2.95.0` · `g60`)  
Àmbit: `index.html`, `motor/prova-portada.js` (zero canvis a Supabase; 100 % calculat en client des de les dades actuals de `bn_ranquing`)

---

## 1. Problema actual i oportunitat

Amb la vista actual (`v2.94.0` · Híbrid A+B), la classificació ja és escalable a 30+ mons gràcies a les 6 columnes d'assignatura i l'acordió desplegable. Però té **dues limitacions importants**:

1. **L'ordre és sempre el Total del curs:** encara que cliquis `2n T` o `1r T`, els jugadors continuen ordenats pel total acumulat de tot l'any. Quan comença un trimestre nou (2n o 3r), un alumne que s'esforça moltíssim aquest trimestre continua veient-se a la posició #18 perquè arrossega la distància del 1r trimestre.
2. **Es barregen dos conceptes diferents als botons de dalt:** ara mateix els botons (`📚 Per assignatura` | `2n T` | `1r T`) mesclen *com s'agrupen les columnes* (per assignatura vs. per món) amb *quin període s'està mirant* (tot el curs vs. un trimestre). I quan arribi el 3r trimestre (o quan el 2n trimestre tingui 10+ mons), mostrar una columna per cada món del trimestre tornarà a fer la taula massa ampla!

---

## 2. Requisits de l'usuari

- Poder consultar el **rànquing real per trimestre**: **1r T**, **2n T**, **3r T** i **Total** (curs complet).
- En seleccionar un trimestre, **el rànquing s'ha de recalcular i reordenar** per les estrelles d'aquell trimestre (posició `#1`, `#2`, `#3`, medalles, posició `TU` i subtotal del trimestre).
- Mantenir la taula sempre neta, sense scroll horitzontal ni solapaments, encara que un trimestre arribi a tenir 10–15 mons.
- Estudiar la millor visualització dels filtres i proposar idees pròpies que facin el rànquing més motivador i alineat amb `docs/BON-US.md`.

---

## 3. Comparativa d'opcions de visualització

### Opció A · Selector de Període (1r T · 2n T · 3r T · Total) + sempre 6 columnes d'assignatura + Acordió filtrat
- **A dalt del rànquing (una sola fila de pestanyes netes):**
  `[ 🏆 2n Trimestre (actual) ]  [ 1r Trimestre ]  [ 3r Trimestre ]  [ 🌟 Total curs ]`
  *(Nota: el 3r Trimestre només apareix actiu o visible quan hi ha almenys 1 món del 3r T, o bé es mostra atenuat amb `Pròximament`.)*
- **Columnes de la taula:** **SEMPRE les 6 assignatures fixes** (`CASTELLANO`, `SOCIALS`, `MATES`, `BIO-GEO`, `ANGLÈS`, `CATALÀ`) + **`★ 2n T`** (o `★ 1r T` / `★ Total`) + **`🔥 7 dies`**.
  - Quan estàs a **`2n Trimestre`**, cada columna d'assignatura mostra només les estrelles dels mons del 2n T d'aquella matèria, la columna daurada és **`★ 2n T`** i els jugadors s'ordenen per **`★ 2n T` descendent**!
  - Quan estàs a **`Total curs`**, cada columna suma tots els trimestres i ordena per **`★ Total`**.
- **Acordió en clicar una assignatura o fila** (combinat amb el pla `2026-12-03-ranquing-acordio-filtre-assignatura-pla-mestre.md`):
  - Si cliques la cel·la de **Mates** estant a **`2n Trimestre`**, l'acordió s'obre mostrant **només els mons de Mates del 2n Trimestre**.
  - Si cliques **Mates** estant a **`Total curs`**, mostra tots els mons de Mates agrupats per trimestre.
- **Pros:**
  - **100 % escalable per sempre:** encara que el 2n trimestre acabi tenint 12 mons, la taula sempre té exactament 6 columnes d'assignatura. Mai més no desborda ni es trenca!
  - **Model mental cristal·lí:** els botons de dalt són *només* el període del rànquing (`1r T` / `2n T` / `3r T` / `Total`), sense barrejar-ho amb «per assignatura vs. per món».
  - **Càlcul instantani en client:** zero canvis a Supabase; cada jugador ja porta el diccionari d'estrelles per món i `mons.json` té el `trimestre` de cada món.

### Opció B · Doble fila de controls (Període + Vista per assignatura / per món)
- Fila 1: `Total | 1r T | 2n T | 3r T`
- Fila 2: `Per assignatura | Per món`
- **Contres:** afegeix soroll visual, duplica botons i la vista «Per món» tornarà a desbordar quan un trimestre tingui 8–10 mons. L'acordió ja cobreix el detall per món d'una manera molt més neta.

---

## 4. Idees pròpies per fer-ho encara millor 💡

### Idea 1 · «Temporades» (Seasons) per trimestre — Reenganxament sa (`BON-US.md`)
En tots els jocs moderns, el rànquing per **Temporada** (aquí: **Trimestre actual**) és la vista que més motiva perquè **tothom comença de zero cada trimestre**:
- **Vista per defecte intel·ligent:** obrir el rànquing en el **Trimestre actual** (el trimestre més alt que tingui mons publicats, ara `2n Trimestre`) — o bé recordar l'última pestanya triada a `localStorage` (`bn_rank_trim`), amb un botó destacat `🌟 Total curs` al costat.
- **Motiu pedagògic (`docs/BON-US.md`):** evita la desmotivació dels alumnes que van entrar més tard o van estudiar menys al 1r trimestre. Al començar el 2n o 3r trimestre, tothom torna a tenir opcions reals de pujar al podi!

### Idea 2 · Podi / Corona de Trimestre + Medalles pròpies per trimestre
- Al **`1r Trimestre`** (quan ja és un trimestre passat), mostrar una etiqueta discreta `🔒 Tancat` o `📜 Històric` (o simplement les estrelles dels mons del 1r T) perquè quedi com el **quadre d'honor del 1r trimestre**.
- A **`2n Trimestre`** (trimestre actiu), mostrar el badge **`🟢 En joc`** i la posició `#1, #2, #3` pròpia d'aquest trimestre.
- **Resum del teu lloc (barra fixa o pill a dalt de la taula):**
  `Tu a 2n Trimestre: #4 · 10 ⭐ (a 3 ⭐ del #3)` — un cop d'ull ràpid sense haver de fer scroll fins a trobar-te, i sense pressió negativa.

### Idea 3 · Unificació amb el filtre d'assignatura de l'acordió (1 sol gest = resposta exacta)
Integrar en una sola entrega aquest pla amb el de `2026-12-03-ranquing-acordio-filtre-assignatura-pla-mestre.md`:
- **Clic a una assignatura** (p. ex. cel·la de *Mates* d'en Guillem) → obre l'acordió filtrat **només pels mons de Mates del període actiu** (`2n T`, `1r T` o `Total`) + botó `Veure tots`.
- **Clic al botó fletxa `▾` o nom** → obre l'acordió amb **tots els mons del període actiu**.
- **Hover / cursor pointer** clar a cada cel·la d'assignatura (`title="Clica per veure el detall de Mates"`).

### Idea 4 · Gestió intel·ligent del `3r Trimestre` (abans que tingui mons)
- Mostrar la pestanya **`3r T`** des del principi (o només quan existeix?):
  - **Recomanació:** mostrar **`Total` · `1r T` · `2n T` · `3r T`** sempre visibles en ordre natural del curs, però si un trimestre encara té `0` mons publicats (ara `3r T`), mostrar-lo en estat *disabled* / atenuat amb tooltip `Encara no hi ha mons del 3r trimestre` (o si es clica, mostrar un estat buit amable: *"🌱 El 3r trimestre encara no ha començat. Quan s'obrin els primers mons apareixerà aquí el rànquing!"*). Així les famílies i alumnes veuen l'estructura completa del curs des del primer dia, i el dia que es publiqui el primer món amb `trimestre: 3` a `motor/mons.json`, s'activarà automàticament sense tocar ni una línia de codi!

### Idea 5 · Ordenació coherent i gestió d'empats / zeros
- En el rànquing d'un trimestre (`1r T`, `2n T`, `3r T`):
  1. **Ordenació:** `estrellesTrimestre` descendent → empat: `estrelles7dies` descendent → `totalCurs` descendent → nom alfabètic.
  2. **Jugadors amb `0 ⭐` en aquell trimestre:** es continuen mostrant al final (o s'agrupen amb un separador subtil *"Encara sense estrelles aquest trimestre"*), però **sempre** visibles perquè tothom hi sigui. No reben medalla 🥇🥈🥉 si tenen `0 ⭐`.
  3. **Columna `🔥 7 dies`:** a `Total` i al trimestre actiu (`2n T`) es mostra normal; a un trimestre ja passat (`1r T`) es pot mantenir (o atenuar) ja que la dada `d7` és global dels darrers 7 dies.

---

## 5. Proposta guanyadora recomanada

**Opció A + Idees 1, 2, 3, 4 i 5** (en un únic model súper net):

```text
📋 CLASSIFICACIÓ · 45 jugadors          [ 🌟 Total ] [ 1r T (9) ] [ 🟢 2n T (2) ] [ 3r T ]
────────────────────────────────────────────────────────────────────────────────────────────
#   Nom            CASTELLANO  SOCIALS  MATES  BIO-GEO  ANGLÈS  CATALÀ   ★ 2n T   🔥 7d  ▾
1   🥇 Biel            ·         13       ·       ·       ·       ·        13     +139   ▾
2   🥈 Mireia         10          ·       ·       ·       ·       ·        10     +175   ▾
...
```

- **Selector superior (4 pestanyes):** `🌟 Total` · `1r T (9)` · `2n T (2)` · `3r T` (desactivat o estat buit fins que hi hagi mons del 3r T).
- **Vista per defecte:** a escollir per tu entre:
  - **Opció 1 (Recomanada):** **`🌟 Total`** per defecte (perquè no sorprengui veure números petits al principi del 2n trimestre) i un clic a **`2n T`** per veure el rànquing viu del trimestre.
  - **Opció 2:** **`2n T`** (trimestre actual) per defecte, com a «Temporada activa».
- **Columnes fixes (sempre 6 assignatures):** zero desbordaments ni a 11 mons ni a 40 mons.
- **Acordió intel·ligent:** clic a una assignatura → mostra només els mons d'aquella assignatura (del trimestre seleccionat, o agrupats per trimestre si ets a `Total`); clic a la fila/fletxa → tots els mons del període.

---

## 6. Filtre de bon ús (`docs/BON-US.md`)

- **Reenganxament sense càstig:** el rànquing per trimestre permet començar net cada avaluació, premiant la constància actual en lloc d'arrossegar diferències de mesos enrere.
- **Zero comparació tòxica:** els jugadors amb `0 ⭐` al nou trimestre no s'amaguen ni es marquen en vermell; simplement surten amb `·` sense medalla fins que hi estrenin el primer món.
- **Zero fricció tècnica:** no afegeix cap petició nova a Supabase; tot es calcula en < 2 ms a partir del payload actual.

---

## 7. Pla d'implementació (quan s'aprovi)

1. **`index.html` (JS del rànquing):**
   - Substituir `RANK_VISTA` (`'mat'` / `'t1'` / `'t2'`) per `RANK_TRIM` (`'total'` | `'1'` | `'2'` | `'3'`), amb 4 botons de pestanya (`role="tablist"`).
   - Recalcular per cada jugador `trimPts(u, trim)` i `matPts(u, mat, trim)` filtrant els mons pel trimestre seleccionat.
   - Reordenar els jugadors segons `trimPts` (no mostrar medalla si `trimPts === 0`) i actualitzar el títol de la columna daurada (`★ Total`, `★ 1r T`, `★ 2n T`, `★ 3r T`).
   - Integrar el filtre d'assignatura a l'acordió (`RANK_OBERT = { nom, mat }` filtrat també pel `RANK_TRIM` actiu) + estat buit amable per a trimestres sense mons (`3r T`).
2. **Proves (`motor/prova-portada.js`):**
   - Verificar canvi entre `Total`, `1r T`, `2n T` i `3r T` (reordenació real, sumes d'assignatura coherents, absència de medalles amb 0 punts).
   - Verificar clic a cel·la d'assignatura → acordió mostra només els mons d'aquella matèria dins del trimestre seleccionat.
   - Verificar mòbil (`375 px`) i escriptori (`1280 px`) sense desbordament horitzontal.

---

## 8. Preguntes abans d'implementar

1. **Quina pestanya vols per defecte en obrir la portada?** `🌟 Total` (recomanat ara que el 2n T té només 2 mons) o `2n T` (trimestre actual)?
2. **El botó `3r T` (que encara té 0 mons):** el mostrem visible però atenuat/amb missatge amable («Encara no ha començat»), o només l'ensenyem quan hi hagi el primer món del 3r trimestre?
3. **Unifiquem en el mateix PR** el filtre d'assignatura de l'acordió (que en clicar Mates només ensenyi mons de Mates)?
