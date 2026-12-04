# Pla Mestre Spec (SDD) · Recuperació de PIN a `/admin/`: còpia de correu normal, `mailto:` i feedback fiable dins el modal

**Estat:** Aprovat i implementat (`g63`, `v2.96.1`)  
**Data:** 2026-12-04  
**Versió base:** `2.96.0`  
**Àmbit:** `admin/index.html`, `motor/prova-admin-pin.js`, documentació (`CHANGELOG.md`, `README.md`, `docs/ESTAT.md`)  
**Zero canvis d'SQL ni de Supabase.**

---

## 1. Problema reportat i diagnosi tècnica

En generar un PIN nou des de `/admin/` (modal `obreModalPin()` a `admin/index.html`), l'administrador es troba tres problemes reals:

1. **No es pot copiar el missatge normal de recuperació (text pla):** en fer *copy/paste* a Gmail, Apple Mail o Outlook sempre s'enganxa la targeta visual fosca «arcade» i no hi ha manera directa de copiar un correu normal de text.
2. **El botó «✉️ Correu text» sembla no funcionar.**
3. **El botó «✨ Copia correu arcade» sembla no funcionar** (sense feedback visible o amb comportament inconsistent).

### Causes arrel verificades al codi (`admin/index.html`)

| # | Causa arrel | On al codi | Efecte real per a l'usuari |
|---|---|---|---|
| **C1** | **No existeix cap botó de còpia en text pla pur (`text/plain`).** Només hi ha `✨ Copia correu arcade` (`#mpCopiaMsg`), que escriu `ClipboardItem` amb `text/html` + `text/plain`. | `admin/index.html:3108-3120`, `3212-3217` | En enganxar (`Cmd+V`) dins Gmail web, Apple Mail, Outlook o Notes, l'editor sempre prioritza `text/html` → **sempre enganxa la targeta arcade fosca**, mai text normal. A més, `textMissatgePin()` (`2988-3007`) també té decoració arcade (`★`, `━━━━━`, `1️⃣`), així que ni tan sols hi ha un text normal sobri. |
| **C2** | **Error RFC 6068 i manca de client a `mailto:` (`#mpMail`).** | `admin/index.html:3199` | Fa `mailto:${encodeURIComponent(opts.email)}`, codificant `@` com a `%40` (`mailto:familia%40exemple.cat`), cosa invàlida segons RFC 6068 i rebutjada per diversos navegadors/clients. A més, usa `\n` en lloc de `\r\n` (`%0D%0A`), porta emojis/símbols llargs i, si l'usuari fa servir **Gmail web** sense client `mailto:` configurat al SO, el clic no fa res i no mostra cap avís. |
| **C3** | **Feedback invisible per la *Top Layer* de `<dialog>`.** | `admin/index.html:256`, `856-857`, `1029-1030`, `3165` | `dlg.showModal()` situa `<dialog id="dlg">` a la *Top Layer* del navegador, per sobre de `#toasts` (`z-index: 300`) i amb `::backdrop`. Els `toast()` de confirmació queden tapats o enfosquits darrere el modal, i els botons no canvien d'estat (`✓ Copiat!`) → sembla que el botó no ha fet res. |
| **C4** | **Fallback `execCommand("copy")` trencat dins d'un `<dialog>` modal.** | `admin/index.html:3105` | `copiaText()` afegeix el `<textarea>` de fallback a `document.body`, que és **inert** mentre hi ha un `<dialog>` obert amb `showModal()`. Si `navigator.clipboard` falla o no està permès, `ta.select()` no pot agafar el focus i la còpia falla en silenci. |
| **C5** | **Fals positiu silenciós a `copiaCorreuHtml()`.** | `admin/index.html:3108-3120` | Si `navigator.clipboard.write([new ClipboardItem(...)])` llança error (p. ex. permisos de Safari/WebKit o context no segur), cau al fallback `copiaText(txt, okMsg)` passant el **mateix `okMsg`** («✨ Correu arcade copiat!»), dient que s'ha copiat HTML quan en realitat no s'ha copiat HTML (o ha fallat del tot per C4). |

---

## 2. Objectius del redisseny

1. **Separació inequívoca entre «Missatge normal (text pla)» i «Correu arcade (visual HTML)»:**
   - L'admin ha de poder copiar el **missatge normal en text pla pur** en 1 clic i enganxar-lo a Gmail web, Apple Mail, Outlook o WhatsApp sabent que **mai sortirà la targeta HTML fosca**.
   - Qui vulgui la targeta visual **arcade** ha de poder copiar-la (HTML enriquit real) o baixar l'esborrany `.eml` sense confusions.
2. **Zero clics «muts»:**
   - Cada botó dona **feedback immediat i visible dins del mateix modal** (estat temporal al botó `✓ Copiat!` + barra d'estat inline `#mpEstatCopia` amb `aria-live="polite"`), independentment de la *Top Layer*.
3. **Resiliència total de còpia i `mailto:`:**
   - Fallback de còpia dins del `<dialog>` obert (`document.querySelector("dialog[open]") || document.body`).
   - `mailto:` estrictament conforme a RFC 6068 (sense `%40` a l'adreça destinatària, amb salts `\r\n` i text normal net).
   - Destinatari (`opts.email`) i assumpte copiables en 1 clic dins el modal (resol el flux de Gmail web sense client `mailto:`).
   - Previsualització plegable del missatge normal en `<textarea readonly>` seleccionable manualment com a xarxa de seguretat absoluta.

---

## 3. Disseny funcional i d'interfície

### 3.1 Dos generadors de text separats i clars

| Funció | Format | Ús |
|---|---|---|
| `textMissatgePinNormal(nom, pin, esTemp)` | **Text pla net i sobri** (en 3a persona, passos `1.`, `2.`, `3.`, sense barres `━━━━`, sense estrelles `★` ni emojis decoratius recarregats). | Botó **«📋 Copia missatge normal»**, enllaç **`mailto:`** i previsualització de text pla. |
| `textMissatgePinArcade(nom, pin, esTemp)` *(actual `textMissatgePin`)* | Text pla amb estètica de joc (`★`, `━━━━`, `1️⃣`, `2️⃣`, `3️⃣`). | Part `text/plain` de l'esborrany `.eml` i del `ClipboardItem` arcade (per a clients que no renderitzin HTML). |
| `htmlCorreuPin(nom, pin, esTemp, ref)` | Targeta HTML fosca arcade amb taules i estils inline (sense canvis visuals). | Esborrany `.eml`, còpia HTML arcade i previsualització visual. |

**Exemple de sortida de `textMissatgePinNormal("Mireia", "8975K", true)`:**

```text
Hola!

Aquí tens el nou PIN temporal per a Mireia a Bona Nota (https://bonanota.net).
Totes les seves estrelles, el número #ID i el perfil de joc continuen intactes al núvol.

PIN temporal: 8975K

Què ha de fer:
1. Entrar a https://bonanota.net (si ja té la sessió oberta i veu el seu nom a dalt, prémer primer «No ets tu?»).
2. Escriure el nom «Mireia» i aquest PIN (8975K), i prémer «Entra».
3. Tot seguit li demanarà que s'inventi el seu PIN personal nou (4 números i 1 lletra al final) — apunteu-lo junts.

Si jugava en un altre mòbil o tauleta, allà també caldrà prémer «No ets tu?» i entrar amb el PIN nou.

Una salutació,
Bona Nota · https://bonanota.net
```

*(Variant `esTemp = false`: «nou PIN» i pas 3 «Ja entrarà directament amb tot el progrés al núvol. Apunteu el PIN en un lloc segur.»)*

**Assumptes:**
- **Normal (`mailto:` i còpia d'assumpte):** `[Bona Nota · SUG-009] Nou PIN temporal per a Mireia` (sense emoji inicial que pugui donar problemes a `mailto:` o filtres).
- **Arcade (`.eml`):** es manté `🔑 [Bona Nota · SUG-009] Clau d'accés temporal per a Mireia`.

---

### 3.2 Nova estructura del modal de confirmació (`obreModalPin` · Pas 2)

```text
┌──────────────────────────────────────────────────────────┐
│ 🛡️ PIN temporal desat per a Mireia                       │
│ [⏳ PIN temporal (haurà de canviar-lo en entrar)]        │
│                                                          │
│  ┌ - - - - - - - - - - - - - - - - - - - - - - - - - ┐   │
│  │                     8 9 7 5 K                     │   │
│  └ - - - - - - - - - - - - - - - - - - - - - - - - - ┘   │
│                                                          │
│  [ 🔑 Copia el PIN ]                                     │
│                                                          │
│  ── Correu normal (text pla) ──────────────────────────  │
│  [ 📋 Copia missatge normal ]   [ ✉️ Obre al correu ]    │
│                                                          │
│  ── Correu arcade (targeta visual) ────────────────────  │
│  [ 🎨 Baixa esborrany (.eml) ]  [ ✨ Copia correu arcade]│
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ ✓ Missatge normal copiat (text pla, sense HTML).   │  │ ← #mpEstatCopia (sempre visible dins #dlg)
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  📧 Per a: familia@exemple.cat [Copia]                   │ ← només si hi ha opts.email vàlid
│  📝 Assumpte: [Bona Nota · SUG-009] Nou PIN... [Copia]   │
│                                                          │
│  ▸ 👀 Veure / seleccionar el missatge normal (text)      │ ← <details> amb <textarea readonly>
│  ▸ 👀 Previsualitza el correu arcade (HTML)              │ ← <details> amb la targeta HTML
│                                                          │
│  [ ✓ Marca el tiquet SUG-009 com a Fet (sense PIN) ]     │
│  🔒 Recordatori: un cop tanquis aquesta finestra...      │
│                                                [ Tanca ] │
└──────────────────────────────────────────────────────────┘
```

#### Comportament exacte de cada acció

1. **`📋 Copia missatge normal` (`#mpCopiaText`, botó primari del bloc normal):**
   - Crida `copiaText(msgNormal)` → **només escriu `text/plain`** al porta-retalls.
   - Mai escriu `text/html`. En enganxar (`Cmd+V`) a Gmail web, Apple Mail, Outlook o WhatsApp **sempre s'enganxa text pla normal**.
   - Marca el botó breument com a `✓ Copiat!` (~2 s) i actualitza `#mpEstatCopia`: `✓ Missatge normal copiat (text pla). Enganxa'l directament al correu o a WhatsApp.`

2. **`✉️ Obre al correu` (`#mpMail`, enllaç `mailto:` corregit):**
   - Construeix la URL conforme a **RFC 6068**:
     - Adreça destinatària **sense codificar `@`**: `mailValid ? encodeURI(opts.email.trim()) : ""` (validada prèviament amb regex estricte sense espais ni caràcters de control).
     - `subject=${encodeURIComponent(mailSubjNormal)}`
     - `body=${encodeURIComponent(msgNormal.replace(/\r?\n/g, "\r\n"))}`
   - En clicar, mostra també un missatge útil a `#mpEstatCopia`: `✉️ Obrint el client de correu… Si fas servir Gmail web i no s'obre res, prem «Copia missatge normal».` (sense `preventDefault()`, deixa actuar el navegador).

3. **`🎨 Baixa esborrany (.eml)` (`#mpEml`):**
   - Manté el funcionament actual (`emlCorreuPin()` + `baixaFitxer()`).
   - Actualitza `#mpEstatCopia`: `🎨 Esborrany bonanota-pin-<nom>.eml descarregat — obre'l amb Apple Mail o Outlook.`

4. **`✨ Copia correu arcade` (`#mpCopiaMsg`):**
   - Intenta copiar HTML real en 2 nivells:
     1. **Nivell 1 (API moderna):** `navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([htmlFam], { type: "text/html" }), "text/plain": new Blob([msgArcade], { type: "text/plain" }) })])`.
     2. **Nivell 2 (fallback HTML real dins `#dlg`):** si `ClipboardItem` no existeix o llança error (p. ex. alguns contextos de Safari/WebKit), crea un `div` ocult **dins del `<dialog>` obert** amb `htmlFam`, selecciona el rang (`Range` + `window.getSelection()`) i executa `document.execCommand("copy")`, netejant el node després.
   - **Feedback honest:**
     - Si Nivell 1 o Nivell 2 reïxen → botó `✓ Copiat!` + `#mpEstatCopia` (èxit): `✨ Targeta arcade (HTML) copiada! Enganxa-la a Gmail web, Apple Mail o Outlook.`
     - Si tots dos fallen → fa fallback a `copiaText(msgNormal)` i mostra **avís clar** (`avis`) a `#mpEstatCopia`: `⚠️ El navegador no permet copiar HTML directament. S'ha copiat el missatge normal, o pots baixar l'esborrany (.eml).` Mai menteix dient que s'ha copiat el correu arcade.

5. **`🔑 Copia el PIN` (`#mpCopiaPin`), `Copia` destinatari (`#mpCopiaEmail`) i `Copia` assumpte (`#mpCopiaSubj`):**
   - Cadascun fa `copiaText(...)` (només text pla), marca el botó `✓ Copiat!` i actualitza `#mpEstatCopia`.

---

### 3.3 Correccions tècniques de còpia i *Top Layer* (`admin/index.html`)

1. **`copiaText(txt, okMsg, opts)` dins de `<dialog>`:**
   - Quan falla `navigator.clipboard.writeText`, el `<textarea>` de fallback s'ha d'inserir dins del contenidor actiu:
     ```js
     const host = document.querySelector("dialog[open]") || document.body;
     ```
   - Cal posar `ta.setAttribute("readonly", "")`, `ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none"`, fer `ta.focus()`, `ta.select()`, `ta.setSelectionRange(0, ta.value.length)` i comprovar el booleà de retorn de `document.execCommand("copy")` (només retornar `true` si retorna `true`!).
2. **`copiaCorreuHtml(html, txtFallback)`:**
   - Retorna un resultat estructurat `{ ok: boolean, mode: "html" | "text" | "error" }` perquè el modal pugui donar un missatge honest a l'usuari.
   - Implementa Nivell 1 (`ClipboardItem`) + Nivell 2 (`Range` + `execCommand("copy")` dins `dialog[open]`) abans de degradar a text pla.
3. **Estils CSS (`admin/index.html`):**
   - Agrupació visual neta dels dos blocs (`.pin-bloc`, `.pin-bloc-t`, `.pin-meta`, `.pin-estat`, `.pin-prev-txt`), totalment compatible amb tema clar/fosc i pantalles de `360 px` i `390 px` sense desbordament horitzontal.

---

## 4. Pla d'implementació i fitxers a tocar

| Fitxer | Canvi |
|---|---|
| `admin/index.html` | - Afegir `textMissatgePinNormal(nom, pin, esTemp)` i conservar `textMissatgePinArcade(nom, pin, esTemp)`.<br>- Corregir `copiaText()` (fallback dins `dialog[open]` + comprovació de retorn de `execCommand`).<br>- Millorar `copiaCorreuHtml()` (fallback HTML via `Range` dins `dialog[open]` + resultat honest `{ ok, mode }`).<br>- Corregir `mailto:` sense `%40` a l'adreça i amb `\r\n` + text normal.<br>- Redissenyar el Pas 2 d'`obreModalPin()` amb els dos blocs separats (Correu normal / Correu arcade), barra d'estat `#mpEstatCopia`, còpia d'email/assumpte i previsualització `<textarea>` del text normal.<br>- Estils responsius i tema fosc/clar. |
| `motor/prova-admin-pin.js` | Ampliar la bateria de Playwright per verificar:<br>1. Presència i funcionament de `#mpCopiaText`, `#mpMail`, `#mpEml`, `#mpCopiaMsg`, `#mpCopiaPin`, `#mpEstatCopia`, `#mpPrevTextWrap` i `#mpPrevWrap`.<br>2. Que `#mpMail` té `href` RFC 6068 vàlid (`mailto:familia.garcia@exemple.cat?...`, **sense `%40`**) i porta el missatge normal net (sense `━━━━━`).<br>3. Que clicar `#mpCopiaText` escriu **només `text/plain`** (sense `text/html`) al porta-retalls i mostra confirmació visible dins `#mpEstatCopia`.<br>4. Que clicar `#mpCopiaMsg` escriu `text/html` + `text/plain` (i que si `navigator.clipboard.write` falla, degrada honestament sense mentir).<br>5. Que `#mpPrevTextWrap` conté un `<textarea readonly>` amb el missatge normal complet i el PIN.<br>6. Que a `360 px` i `390 px` (clar i fosc) el modal no té desbordament horitzontal ni errors de JS. |
| `CHANGELOG.md`, `README.md`, `docs/ESTAT.md` | Entrada de versió (`2.95.3` o `2.96.0` segons convenció) + regeneració amb `python3 motor/tot.py`. |

---

## 5. Criteris d'acceptació (Definition of Done)

- [x] Clicar **«📋 Copia missatge normal»** i fer `Cmd+V` a Gmail web, Apple Mail, Outlook o WhatsApp enganxa **sempre el missatge normal en text pla** (mai la targeta HTML fosca).
- [x] Clicar **«✉️ Obre al correu»** obre un esborrany amb el destinatari ben format (`@` literal, sense `%40`), assumpte net i cos de text pla amb salts de línia correctes; i mostra un avís útil dins el modal per a usuaris de Gmail web.
- [x] Clicar **«✨ Copia correu arcade»** copia la targeta visual HTML (via `ClipboardItem` o fallback `Range` dins `#dlg`) i, si el navegador bloqueja HTML, informa honestament sense falsos positius.
- [x] Totes les accions de còpia mostren **confirmació immediata dins del propi modal** (botó `✓ Copiat!` + `#mpEstatCopia`), sense quedar amagades darrere del `::backdrop` del `<dialog>`.
- [x] L'admin pot copiar destinatari i assumpte en 1 clic, o seleccionar manualment el text normal des del `<textarea readonly>` plegable.
- [x] `node motor/prova-admin-pin.js`, `node motor/prova-tot.js base`, `python3 motor/tot.py` i tots els checks de `nucli` passen en verd.

---

## 6. Decisions a confirmar abans d'implementar

1. **Estil del missatge normal:** t'agrada el text sobri i directe de l'apartat 3.1 (sense `★`, `━━━━` ni emojis decoratius), o vols mantenir-hi algun emoji puntual (p. ex. `🔑 PIN temporal: 8975K`)?
2. **Ordre dels blocs al modal:** posem **«Correu normal (text pla)»** primer (més ràpid i universal) i **«Correu arcade (visual)»** just a sota, o prefereixes mantenir **Correu arcade** primer?
