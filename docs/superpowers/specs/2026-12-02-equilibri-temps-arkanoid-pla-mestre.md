# Pla Mestre SDD · Equilibri de Temps d'Estudi vs. Arkanoid («Bossa de Pausa»)

**Data:** 2026-12-02  
**Estat:** Aprovada (topall màxim diari: **15 min**, ràtio per defecte **2:1**, vigília **meitat**) — tasca `g53`  
**Problema detectat:** Ara mateix els nens passen més estona jugant a Arkanoid que estudiant.  
**Àmbit previst:** `supabase/bn_control.sql`, `supabase/bn_jocs_activitat.sql`, `jocs/arkanoid/index.html`, `motor/plantilla-estudi-interactiu.html`, `admin/index.html` i proves automatitzades.

---

## 1. Per què passa ara? (Diagnòstic tècnic real)

En revisar el flux actual entre [`motor/plantilla-estudi-interactiu.html`](../../../motor/plantilla-estudi-interactiu.html) i [`jocs/arkanoid/index.html`](../../../jocs/arkanoid/index.html):

1. **Finestra desproporcionada (`10 min` d'estudi → `45 min` de passi):** un cop l'alumne estudia 10 minuts i suma 25 ⭐, la invitació li dona un passi (`sessionStorage.bn_arkanoid_pass`) vàlid durant **45 minuts** (`4,5×` més temps que el que ha estudiat).
2. **Sense topall real de joc:** als 15 minuts només surt un avís descartable (`#descansBar` amb botó `OK`), i l'alumne pot clicar «Torna a jugar» indefinidament sense que el joc s'aturi.
3. **Sense saldo persistent entre pestanyes o dispositius:** el control depèn només de `sessionStorage`/`localStorage`, no del temps real registrat avui a Supabase (`bn_log` vs. `bn_priv.jocs_partides`).
4. **Sense tancament nocturn propi dins Arkanoid:** si l'alumne ja és dins del joc quan arriba l'hora de dormir, no aplica l'horari nocturn de `bn_estat_web().horari`.

---

## 2. Proposta de Disseny: «Bossa de Temps de Pausa»

La regla d'or passa a ser explícita, justa i fàcil d'entendre pels nens i per les famílies:

> **Sempre s'estudia com a mínim el doble del que es juga, amb un topall màxim diari curt.**

### 2.1 Fórmula del saldo diari de joc

Per a cada alumne i dia (`Europe/Madrid`), el temps màxim d'Arkanoid disponible avui és:

$$\text{guanyat} = \left\lfloor \frac{\text{estudi\_avui}}{\text{ràtio}} \right\rfloor \qquad\text{i}\qquad \text{saldo\_restant} = \max\Big(0,\; \min(\text{guanyat},\; \text{topall\_dia}) - \text{jugat\_avui}\Big)$$

| Paràmetre (editable a `/admin/`) | Defecte recomanat | Rang editable | Què fa |
|---|---|---|---|
| **Llindar mínim per obrir** (`min_min` + `min_pts`) | `10 min` + `25 ⭐` | `5–30 min` / `10–100 ⭐` | No es desbloqueja cap minut d'Arkanoid fins que l'alumne ha fet un bloc mínim real d'estudi avui. |
| **Ràtio Estudi : Joc** (`ratio_estudi_joc`) | **`2 : 1`** *(recomanat)* | `2:1`, `3:1` o `1:1` | Amb `2:1`: `10 min` d'estudi = **`5 min`** d'Arkanoid; `20 min` d'estudi = **`10 min`** d'Arkanoid. Amb `3:1`: `15 min` = `5 min`. |
| **Topall màxim diari** (`max_joc_min`) | **`15 min / dia`** | `5–30 min` | Encara que estudiï 60 minuts, mai no pot jugar més de 15 minuts en un sol dia. |
| **Vigília d'examen** (`vigilia_mode`) | **`meitat`** (`5 min` màx.) | `meitat` / `tancat` / `igual` | El dia abans d'un examen es redueix la pausa a la meitat (o es tanca del tot) per prioritzar el repàs. |
| **Horari nocturn** | Automàtic (`horari` web) | Heretat d'Horaris | Si els mons entren en franja nocturna, Arkanoid tanca automàticament amb el missatge de descans. |

#### Exemples pràctics (amb defecte `2:1` i topall `10 min`)
- Estudia **8 min** → `0 min` d'Arkanoid (encara no arriba al llindar de 10 min).
- Estudia **10 min + 25 ⭐** → surt la invitació amb **`5 min` d'Arkanoid** disponibles.
- Juga **5 min** → Arkanoid tanca amablement i convida a tornar al món.
- Més tard estudia **10 min més** (20 min totals avui) → desbloqueja **els altres `5 min`** (i arriba al topall de `10 min` d'avui).
- Estudia **40 min** → continua tenint un màxim de **`10 min` d'Arkanoid** en tot el dia.

> **Resultat garantit:** la ràtio real Estudi / Joc passa d'estar invertida a ser com a mínim **2:1 (≥ 67 % estudi / ≤ 33 % joc)**, i sovint 3:1 o 4:1.

---

## 3. Experiència de l'Alumne (UX clara, amable i sense frustració)

El límit ha de funcionar com un **rellotge transparent de pausa**, mai com un càstig sobtat:

```mermaid
flowchart LR
  E["Estudia 10 min + 25 ⭐"] --> I["Popup Invitació:<br/>«Tens 5 min d'Arkanoid!»"]
  I --> J["Dins Arkanoid:<br/>HUD mostra ⏱ 4:59"]
  J --> A["A 1:00 restant:<br/>avís groc suau"]
  A --> G["A 0:00:<br/>+30 s cortesia / fi de vida<br/>(no talla a mitja bola)"]
  G --> F["Pantalla «⏱ Pausa completada!»<br/>Resum + Botó 📚 Torna al món"]
```

1. **Comptador visible al HUD (`⏱ 4:32`):** només descompta mentre `estat === "jugant"` i la pestanya és visible (no descompta al menú, en pausa ni mirant el rànquing).
2. **Avís suau quan queda `1 minut`:** pastilla groga no invasiva `⏱ Últim minut de pausa!` i canvi suau del color del temporitzador.
3. **Final respectuós (mai un tall brusc):** en arribar a `0:00`, el joc activa el mode **«Últim alè»** (màxim `30 s` de cortesia o fins que perdi la vida actual / completi el nivell, el que passi abans). En acabar, desa la partida amb `motiu_fi = 'temps'` i bloqueja el botó «Torna a jugar».
4. **Pantalla «⏱ Pausa completada · Bona partida!»:**
   - Mostra el balanç positiu d'avui: `📚 Estudi avui: 12 min · 🎮 Arkanoid avui: 5 min`.
   - **Si encara no ha arribat al topall diari:** *«Vols 5 minuts més més tard? Estudia 10 minuts més al teu món i els desbloquejaràs!»* + botó gran **`📚 Torna al món`**.
   - **Si ja ha arribat al topall diari (`10 min`):** *«Ja has gaudit dels 10 minuts de pausa d'avui. Molt bona feina, demà hi tornem!»* + botó **`📚 Torna al món`**.
5. **Re-invitació controlada (2n bloc opcional):** si el nen torna a estudiar i completa un 2n bloc de 10 min (p. ex. arriba a `20 min` d'estudi i encara li queden `5 min` de topall diari), pot aparèixer una pastilla discreta al món (`🎮 +5 min de pausa disponibles`) **sense popup invasiu**, només a la portada del món (`inici()`).

---

## 4. Arquitectura de Control (Client + Servidor Supabase)

Per evitar que esborrant `sessionStorage`, recarregant la pàgina o canviant de dispositiu es pugui reiniciar el comptador:

### 4.1 Configuració ampliada (`supabase/bn_control.sql`)
Ampliar la clau existent `bn_priv.config ('arkanoid_inv')` de manera 100 % retrocompatible:
```json
{
  "obert": true,
  "actiu": true,
  "anunci": true,
  "min_min": 10,
  "min_pts": 25,
  "ratio_estudi_joc": 2,
  "max_joc_min": 10,
  "vigilia_mode": "meitat"
}
```
`bn_estat_web()` serveix automàticament aquests camps tant als mons com a Arkanoid.

### 4.2 Nova RPC de saldo real (`supabase/bn_jocs_activitat.sql`)
Nova funció **`public.bn_joc_saldo(p_nom text, p_pin text, p_joc text default 'arkanoid') returns jsonb`**:
1. Valida el PIN (`bn_priv.pin_ok`, sense `raise`, respectant el bloqueig de 5 intents).
2. Llegeix `estudi_s` d'avui (`Europe/Madrid`) sumant `bn_log` (`event = 'temps'`).
3. Llegeix `jugat_s` d'avui sumant `bn_priv.jocs_partides` (`durada_s`).
4. Comprova `obert`, franja nocturna (`bn_priv.mons_en_horari_tancat()`) i la fórmula de saldo (`ratio_estudi_joc`, `max_joc_min`, `vigilia_mode`).
5. Retorna:
```json
{
  "ok": true,
  "permes": true,
  "estudi_s": 720,
  "jugat_s": 180,
  "guanyat_s": 360,
  "topall_s": 600,
  "disponible_s": 180,
  "motiu": "ok"
}
```
*(Possibles valors de `motiu`: `'ok'`, `'falta_estudi'`, `'saldo_esgotat'`, `'topall_dia'`, `'tancat_nit'`, `'paralitzat'`.)*

- **Heartbeat / desat net:** en acabar cada partida (o en sortir amb `≥ 10 s`), `bn_joc_registra` desa `durada_s` i retorna el `disponible_s` actualitzat, de manera que el servidor sempre té l'última paraula.
- **Accés admin:** l'entrada amb contrasenya d'admin (`bn_arkanoid_admin = "1"`) continua tenint mode proves il·limitat (indicat amb una etiqueta `🔧 Mode admin`).

---

## 5. Visibilitat i Control a `/admin/`

1. **`Control ràpid` → Targeta «🎮 Arkanoid Bona Nota»:**
   - Afegeix els 3 controls nous al costat de `min_min` i `min_pts`:
     - **Ràtio** (`2:1` / `3:1` / `1:1`)
     - **Màxim/dia** (`5` / `10` / `15` / `20 min`)
     - **Vigília** (`Meitat` / `Tancat` / `Igual`)
   - Resum automàtic en llenguatge planer sota els camps: *«Amb aquesta regla: 10 min d'estudi donen 5 min d'Arkanoid (màx. 10 min/dia).»*
2. **`Activitat → 🎮 Jocs` (`?v=sessions&tab=jocs`):**
   - A la taula `Últimes partides`, reconeix el nou `motiu_fi = 'temps'` amb l'etiqueta `⏱ Temps esgotat`.
   - A la taula `Activitat per alumne`, mostra el balanç clar `Estudi vs. Joc` i marca en verd els alumnes dins la ràtio saludable.
3. **`Nens → Missatges al nen`:**
   - Afegeix la targeta informativa del missatge **«⏱ Pausa completada d'Arkanoid»** amb els valors vius de la configuració.

---

## 6. Filtre obligatori de Bon Ús (`docs/BON-US.md` §6)

| Pregunta del filtre `BON-US.md` §6 | Resposta | Justificació |
|---|---|---|
| Premia aprendre i no pas estar-hi més estona? | **Sí** | Exigeix mínim d'estudi + estrelles reals abans de desbloquejar cap minut, i posa un topall diari baix (`10 min`). |
| Té topall al dia? | **Sí** | Topall dur configurable (`10 min/dia` per defecte) validat al servidor. |
| Si el nen no entra un dia, perd alguna cosa? | **No** | El saldo no s'acumula ni caduca com a pèrdua; cada dia comença net. |
| El premi depèn de l'atzar? | **No** | Fórmula 100 % transparent i previsible (`2:1`). |
| Fa sentir malament qui va darrere? | **No** | El temps depèn només del propi esforç d'estudi, mai de la posició al rànquing. |
| Funciona en mode suau i sense so? | **Sí** | Temporitzador i avisos visuals nets, sense sorolls bruscos ni animacions obligatòries. |
| Respecta el descans i la franja de nit? | **Sí** | Tanca automàticament en horari nocturn i limita les sessions a blocs curts de `5–10 min`. |
| Té en compte la fase del món? | **Sí** | Configuració específica per a vigília d'examen (`meitat` o `tancat`). |
| Guarda només el mínim i sense text lliure? | **Sí** | Només reutilitza `bn_log` i `bn_priv.jocs_partides` ja existents. |
| El pare la pot veure al tauler? | **Sí** | Editable des de `Control ràpid` i visible a `Activitat → 🎮 Jocs` i `Missatges al nen`. |

---

## 7. Full de Ruta en 3 Fases (quan decideixis activar-ho)

| Fase | Entregables | Proves obligatòries |
|---|---|---|
| **Fase 1 · SQL i Config** | Ampliar `arkanoid_inv` a `supabase/bn_control.sql` + crear `bn_joc_saldo` i `motiu_fi = 'temps'` a `supabase/bn_jocs_activitat.sql` | Ampliar `motor/prova-control-sql.js` i `motor/prova-jocs-activitat-sql.js` (PGlite: ràtio `2:1`, topall `10 min`, vigília, horari nocturn, anti-bypass) |
| **Fase 2 · Motor Arkanoid i Mons** | Temporitzador HUD + cortesia `30 s` + pantalla «Pausa completada» + tancament nocturn a `jocs/arkanoid/index.html`; text del popup amb els minuts guanyats i pastilla discreta de 2n bloc a `motor/plantilla-estudi-interactiu.html` | Nova prova Playwright `motor/prova-arkanoid-temps.js` (0 saldo → bloquejat, 10 min estudi → 5 min joc, esgotament → tancament amable, mòbil `390 px`) |
| **Fase 3 · Panell `/admin/` i Docs** | Controls de ràtio/topall/vigília a `Control ràpid`, etiqueta `⏱ Temps esgotat` a `Activitat → 🎮 Jocs` i fitxa a `Missatges al nen`; actualitzar `ESTAT.md` i `CHANGELOG.md` | `motor/prova-admin-jocs.js`, `python3 motor/tot.py`, `node motor/prova-tot.js` i PR amb auto-merge |

---

## 8. Decisions per tancar abans d'implementar

Quan vulguis posar-ho en marxa, només caldrà confirmar 3 números:
1. **Ràtio per defecte:** **`2:1`** (`10 min` estudi → `5 min` Arkanoid) o preferixes més estricte **`3:1`** (`15 min` estudi → `5 min` Arkanoid)?
2. **Topall màxim diari:** **`10 minuts/dia`** et sembla l'equilibri adequat, o prefereixes **`5–8 minuts/dia`**?
3. **Comportament en vigília d'examen:** reduir el topall a la **meitat (`5 min`)** o **tancar Arkanoid** els dies de vigília?
