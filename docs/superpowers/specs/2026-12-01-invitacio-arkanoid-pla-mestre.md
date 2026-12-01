# Pla Mestre SDD · Popup d'Invitació a Arkanoid mentre s'Estudia

**Data:** 2026-12-01  
**Àmbit:** [`motor/plantilla-estudi-interactiu.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/motor/plantilla-estudi-interactiu.html) (tots els 10 mons) + [`jocs/arkanoid/index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/jocs/arkanoid/index.html) (botó de retorn al món d'origen) + prova E2E.  
**Filosofia (`docs/BON-US.md` §6):** Arkanoid es presenta com una **pausa activa merescuda per haver estudiat**, mai com una distracció invasiva ni un substitut de l'estudi.

---

## 1. Regles d'Activació (Quan surt i quan NO surt)

### 1.1 Doble Llindar (Temps + Punts)
La invitació només es desbloqueja quan l'alumne compleix **les dues condicions alhora** dins el dia d'avui:

| Condició | Valor recomanat (defecte) | Com es mesura |
|---|---|---|
| **Temps real d'estudi** | **`10 minuts`** (`600 s`) | Temps actiu visible acumulat avui entre mons (`localStorage.bn_estudi_avui`, sumat cada 15 s al costat de `SEST` — així si canvia de món no es perd!) |
| **Estrelles guanyades avui** | **`+25 ⭐`** | Estrelles reals guanyades avui a Bona Nota (`localStorage.bn_estudi_avui.pts`, sumades dins `suma(n)`) |

### 1.2 Barres de Seguretat (Quan NO surt MAI)
Per complir estrictament [`docs/BON-US.md`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/docs/BON-US.md):
1. **Màxim 1 cop al dia:** un cop mostrat (tant si accepta com si prem «Continuo estudiant»), es desa `bn_ark_inv_dia = avui()` i no torna a sortir fins demà.
2. **Mai de nit ni amb mons tancats:** si `esHoraNit()` o `MON_TANCAT` és actiu, la invitació queda bloquejada (a la nit només toca descansar!).
3. **Mai en mode tast anònim (`MODE_TAST`) ni sense usuari (`!S.nom`).**
4. **Vigília d'examen (`faseActual() === 'vigilia'`):** si demà té examen d'aquell món, el llindar puja automàticament a **`15 minuts` + `+40 ⭐`** (o es pot desactivar en vigília) per prioritzar el repàs.
5. **Zero interrupcions a mitja activitat:**
   ```mermaid
   flowchart LR
     T["Comprovació cada 15 s<br/>Temps ≥ 10 min AND Estrelles ≥ 25 ⭐"] --> S{"Està en un<br/>moment segur?"}
     S -- "No (a mig test, joc,<br/>oberta o Boss)" --> P["Marca ARK_PENDENT = true<br/>i espera en silenci"]
     P --> E["En acabar el test/joc<br/>o tornar a inici()"]
     S -- "Sí (a inici() o pantalla<br/>de resultats)" --> M["Mostra #modalInvArkanoid"]
     E --> M
   ```

---

## 2. Disseny Visual i UX del Popup (`#modalInvArkanoid`)

Estètica 100 % coherent amb l'arcade nocturn de Bona Nota i `bonanota.net/jocs/arkanoid/`:
- **Accessibilitat WAI-ARIA:** `role="dialog"`, `aria-modal="true"`, focus automàtic al botó principal, tancament amb `Escape`, i respecta `SUAU` / `prefers-reduced-motion` (sense animacions brusques).
- **Contingut del modal:**
  - **Capçalera visual:** l'avatar pixel-art de l'alumne (`sprites.js`) + `bnSpr("trophy")` amb etiqueta daurada `🎮 PAUSA MERESCUDA`.
  - **Títol (`Press Start 2P`):** `VOLS FER UN ARKANOID?`
  - **Cos personalitzat:**
    > *«Molt bona feina, **Rachita**! Portes **10 minuts** estudiant i has sumat **+25 ⭐** avui. T'has guanyat una pausa ràpida a **Arkanoid Bona Nota** amb el **🎓 Bonus d'Estudiant (+6 s de 🔫 Canó Làser)** activat!»*
  - **Nota tranquil·litzadora:** *«El teu progrés d'estudi queda guardat al núvol i podràs tornar al món quan vulguis.»*
  - **2 botons clars:**
    1. **Primari groc arcade:** `🎮 Juga a Arkanoid ▶` → crida `desa()` + `nuvolPuja()` i navega a `../../jocs/arkanoid/?retorn=<carpeta_del_mon>`.
    2. **Secundari net:** `📚 Continuo estudiant` → tanca el popup amb un missatge breu i no torna a sortir avui.

### Retorn directe des d'Arkanoid al Món d'origen
- A [`jocs/arkanoid/index.html`](file:///Users/victorquintana/PROJECTS/bona-nota-estudi/jocs/arkanoid/index.html): si la URL porta `?retorn=sociales/prehistoria` (validat contra `^[a-z0-9-]+/[a-z0-9-]+$`), el botó superior esquerre mostra **`← Torna al món`** i enllaça directament a `../../sociales/prehistoria/`! Si no porta `?retorn`, continua enllaçant a `../../` (portada).

---

## 3. Telemetria i Control a `/admin/` (Opcional · Fase 2)

| Element | Fase 1 (nucli del popup) | Fase 2 (control des de `/admin/`, opcional) |
|---|---|---|
| **Llindars (`10 min` / `25 ⭐`)** | Constants netes a la plantilla (`ARK_INV_MIN_S = 600`, `ARK_INV_MIN_PTS = 25`), provables amb `?demoInvArk=1` | Editables en directe des de `⚙ Configuració` (`bn_priv.config`, clau `control.arkanoid`) |
| **Interruptor ON/OFF** | Actiu per defecte (respetant nit i 1/dia) | Interruptor d'1 clic a `/admin/` per encendre/apagar la invitació sense tocar codi |
| **Registre a `bn_log`** | Event lleuger `joc_inv` (`accio: 'mostra' | 'accepta' | 'refusa'`) | Comptador a `/admin/` per saber quants alumnes hi entren |

---

## 4. Pla d'Execució i Verificació

1. **Canvis al motor (`motor/plantilla-estudi-interactiu.html`):**
   - Comptador diari transversal d'estudi (`bn_estudi_avui`: `{ d, s, pts }`) actualitzat des del tick de 15 s i des de `suma(n)`.
   - Comprovador `comprovaInvitacioArkanoid()` cridat a `inici()` i al final de tests/jocs, amb totes les barres de seguretat (`esHoraNit()`, `MODE_TAST`, `1/dia`, vigília).
   - Modal `#modalInvArkanoid` + paràmetre de prova `?demoInvArk=1` per poder-lo provar a l'instant sense esperar 10 minuts!
2. **Canvi a `jocs/arkanoid/index.html`:**
   - Llegir `?retorn=<carpeta>` (validat) per posar el botó **`← Torna al món`** a la barra superior.
3. **Prova automatitzada nova (`motor/prova-invitacio-arkanoid.js`):**
   - Verifica amb Playwright que: (a) no surt abans del llindar ni en mode tast ni de nit, (b) sí que surt en complir temps + punts en un moment segur, (c) el botó porta a `../../jocs/arkanoid/?retorn=…`, (d) en refusar no torna a sortir el mateix dia, i (e) zero overflow a `360/390/430 px`.
4. **Publicació:** `python3 motor/tot.py`, proves `base` + nova prova, `nucli ship seal` i PR amb auto-merge.

---

## 5. Decisions que necessito que aprovis abans de programar

1. **Llindars d'aparició:** et semblen bé **`10 minuts` d'estudi + `+25 ⭐`** (i **`15 min` + `+40 ⭐`** en vigília d'examen), o prefereixes altres números (p. ex. `5 min` + `15 ⭐`, o `15 min` + `30 ⭐`)?
2. **Abast:** fem primer la **Fase 1** (popup intel·ligent als 10 mons + retorn directe des d'Arkanoid + prova E2E) o hi incloem també ja la **Fase 2** (interruptor ON/OFF i llindars editables a `/admin/`)?
