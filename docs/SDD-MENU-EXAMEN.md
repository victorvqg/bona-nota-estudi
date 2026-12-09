# Pla Mestre SDD · Sistema d'«Examen» Preparat per a Mons Nous + Panell `/admin/` (Zero Canvis als Mons Existents)

**Data:** 2026-12-09 *(v6 — regla estricta de seguretat: el **Solucionari viu 100% al backend/admin** i mai s'envia ni s'exposa al client de l'usuari)*  
**Estat:** Aprovat (FASE-01 en curs)  
**Autor:** Auditoria d'Arquitectura, UX Pedagògic i Full-Stack sobre `bona-nota-estudi`  
**Àmbit:** Plantilla compartida amb activació condicional (`motor/plantilla-estudi-interactiu.html`), motor d'exàmens (`motor/eines/examens-motor.js`), compilador (`motor/build.py`, `motor/tot.py`), plantilla i guia per a mons nous (`motor/examens/_plantilla.json`, `docs/MON-EXAMEN.md`), Supabase (`supabase/bn_examens_v2.sql`), nova secció **`Exàmens`** a `/admin/index.html` i `Com vaig`.

> **Regla d'or de seguretat (Solucionari 100% Backend-Only):**
> - **L'usuari/alumne NO pot tenir MAI el solucionari** ni al navegador, ni al codi HTML/JS, ni als fitxers públics `motor/examens/*.json`.
> - Els fitxers públics `motor/examens/<monId>.json` contenen **només els enunciats** (preguntes, puntuacions, text base, checklist, mapa de l'examen, *Parejas que se confunden* i *Cómo se contesta*).
> - El **Solucionari** (respostes model, criteris de puntuació, *Error típic* i Full de correcció A4) viu **exclusivament al backend** (`bn_priv.examens_solucionaris` a Supabase) i només és accessible des d'**`/admin/?v=examens`** amb autenticació d'administrador.

> **Regla d'or d'aquest pla (Zero impacte als mons actuals):**
> - **Cap dels 12 mons ja publicats canvia.** Tots conserven exactament la seva barra (`Mons | Inici | Temes | Jocs | Obertes | Com vaig`), els seus `Jocs`, les seves `Obertes`, els seus exàmens i el seu HTML sense cap alteració funcional ni visual.
> - **Activació 100% *opt-in* per fitxer:** el nou menú **`Examen`** (en lloc d'`Obertes`, mantenint **`Jocs`**) s'activa **automàticament i només** quan un món nou inclou un fitxer `motor/examens/<monId>.json`.

> **Regla permanent de drets d'autor (`AGENTS.md`):** Tots els exàmens, mapes d'examen, solucionaris i fulls de reforç generats a `motor/examens/*.json` i a la web han d'estar **100% nets de noms d'editorials, números de pàgina i mencions «del llibre»** (només unitats/apartats del currículum: p. ex. `U4 · 1A`, `U4 · 4B`), validat automàticament al CI per `motor/prova-mons.js` §6.

---

## 1. Arquitectura Opt-in: Com conviuen els Mons Existents i els Mons Nous

### 1.1. Auditoria tècnica del repositori actual

1. **Navegació actual (`#nav`):**
   - Es renderitza en **un únic lloc compartit**: `motor/plantilla-estudi-interactiu.html` (línies 805–812), compilat per `motor/build.py` i `motor/tot.py` (amb traducció al castellà a `motor/eines/ui-es.js` per als mons `llengua: "es"`).
   - Barra actual als 12 mons existents: `Mons | Inici | Temes | Jocs | Obertes | Com vaig` (6 ítems).
2. **Com es garanteix ZERO impacte als 12 mons actuals:**
   - `motor/build.py` comprova si existeix `motor/examens/<monId>.json`:
     - **Si NO existeix (els 12 mons actuals):** `EXAMENS` és `null`. La plantilla renderitza exactament el que té avui (`Obertes` al menú, `Jocs` intacte, zero codi d'examen executat, zero canvis a `S.jocs`, `S.ob`, `S.examens`, `S.fonts`, ni a cap test existent).
     - **Si SÍ existeix (el pròxim món nou que es creï):** `build.py` injecta `const EXAMENS = <json>;` i la plantilla substitueix automàticament la pestanya `Obertes` per **`Examen`** (`Mons | Inici | Temes | Jocs | Examen | Com vaig`; en castellà `Mundos | Inicio | Temas | Juegos | Examen | Cómo voy`).
   - **Separació confirmada amb Arkanoid:** `supabase/bn_jocs_activitat.sql` i `supabase/bn_jocs_ranking.sql` corresponen exclusivament a `/jocs/arkanoid/`. Cap col·lisió.
   - **Infraestructura IA existent:** `supabase/functions/bn-corregeix/` ja corregeix amb Claude, PIN i límits diaris (10/nen, 200/dia) i es pot reutilitzar opcionalment sense trencar `Obertes` dels mons existents.

### 1.2. Com queda un Món Nou amb `Examen` activat

1. **Barra superior del món nou (6 ítems):**
   `Mons | Inici | Temes | Jocs | Examen | Com vaig`
   *(En mons `llengua: "es"`: `Mundos | Inicio | Temas | Juegos | Examen | Cómo voy`.)*
2. **`Jocs` es manté intacte** per a totes les activitats pràctiques del tema (`frases`, `ordena`, `parelles`, `classifica`, `figura`, `error`, `custom`).
3. **`Examen` ocupa el lloc d'`Obertes`** i concentra tot el cicle d'examen d'institut (1r d'ESO):
   - **Mapa de l'examen + Semàfor** (`Lo sé` / `Dudo` / `No`)
   - **Miniprova d'arrencada** (prerequisits)
   - **Examen Real Versió A i Versió B** (50 min, `10,00 p.`, 11 arquetips de pregunta, imprimible A4 net en 3 pàgines)
   - **Checklist «Abans d'entregar»** obligatori
   - **Mode Correcció + Solucionari per a Pares + Mode Paper A4** amb rúbrica fina, caixa «Error típic» i diagnòstic **A–E**
   - **Full de Reforç automàtic** connectat a *«Parejas que se confunden»* (errors D) i *«Cómo se contesta»* (errors B)
   - *(Opcional a sota)* *Simulacre ràpid (test)* + *Boss* (i si el món nou també defineix `obertes`, queden accessibles com a *«Entrenament 1 a 1»* dins el mateix Lobby).

---

## 2. Arquitectura de Dades i Schema JSON d'Examen

### 2.1. Ecosistema complet d'una Unitat d'Examen (`motor/examens/<monId>.json`)

A partir dels models reals de Castellà U4 (*Examen A*, *Examen B*, *Resum d'estudi* i *Solucionari*), cada fitxer `motor/examens/<monId>.json` encapsula **tot el cicle d'examen d'una unitat** (compilat estàticament per `motor/build.py` com `const EXAMENS = ...`, 100% offline-ready):

1. **`mapaExamen`** *(del Resum pàg. 1 + pàg. 10)*: llista dels 8–12 punts que entren a l'examen, pregunta de prova «sense mirar», mapa de quines preguntes de la Versió A/B ho avaluen, i **Semàfor interactiu** (`Lo sé` / `Dudo` / `No`).
2. **`miniprova`** *(del Resum pàg. 1)*: 5 preguntes breus de prerequisits de temes anteriors (*«si falles 2 o més, repassa-les abans de començar»*).
3. **`parellesConfusio`** *(del Resum pàg. 9)*: taula `Esta… / …no es esta / Cómo las distingues` — s'enllaça automàticament quan l'alumne acumula **errors tipus D** (*he confós dos conceptes*).
4. **`comEsContesta`** *(del Resum pàg. 10)*: parells contrastats `Respuesta floja` (vermell) vs. `Respuesta de nota máxima` (verd) + regla d'or — s'enllaça automàticament quan l'alumne acumula **errors tipus B** (*incomplet / sense justificar*).
5. **`versions`** (`A` i `B`): dues proves paral·leles de **50 minuts i exactament `10,00 p.`** amb els **9 tipus d'arquetip de pregunta** detectats als exàmens reals:
   - `lectura_narrador` *(P1 · 1 p.)*: text base compartit + tipus de narrador + en què et fixes + copiar 2 paraules/verbs del text.
   - `lectura_estructura` *(P2 · 1 p.)*: inici de *nudo*/*desenlace* + problema o final obert/tancat + justificació.
   - `relaciona_i_dedueix` *(P3 · 0,75 p.)*: 4 caselles per aparellar lletres (`a..d`) **+** pregunta oberta sobre quin element falta i quina pregunta respon.
   - `afirmacio_trampa` *(P4 · 0,75 p.)*: «Un alumne afirma… ¿Es cierto? ¿Por qué?» (pensament crític).
   - `escena_vinyeta` *(P5 · 1,5 p.)*: caixa destacada amb descripció d'escena/vinyeta + múltiples preguntes concatenades (element + funció + 3 recursos + què expressa cadascun).
   - `concorda_classifica` *(P6 · 1 p.)*: 4 sintagmes en línia (`unas serpientes (largo) ___ → ___` — forma concordada + 1 o 2 terminacions).
   - `error_reescriptura` *(P7 · 1 p.)*: 2 frases amb error (`a)` i `b)`) → detectar error + per què és error + reescriure bé.
   - `analisi_frase` *(P8 · 0,75 p.)*: frase donada → extreure 3 categories + justificar com has identificat una d'elles.
   - `sinonims_context` *(P9 · 1 p.)*: 2 sinònims + 2 frases contrastades (una on SÍ són sinònims i una on NO) + «¿Por qué pasa esto?».
   - `ortografia_regla` *(P10 · 0,75 p.)*: 8 paraules amb buit (`b/v`, etc.) on les **4 primeres exigeixen regla/motiu** (`→ ___`) i les **4 últimes només la lletra**.
   - `trampa_bilingue` *(P11 · 0,5 p.)*: traducció de 4 paraules trampa català→castellà + «¿Por qué es fácil equivocarse?».
6. **Rúbrica de Solucionari integrada a cada pregunta** *(del Solucionari pàg. 1–4)*:
   - `criteris`: llista de subparts amb **puntuació exacta** (`[{ txt, p }]` que sumen el `punts` de la pregunta, p. ex. `0.4 + 0.3 + 0.15 + 0.15 = 1.0`).
   - `model`: resposta model escrita en la llengua de l'assignatura i **amb paraules naturals d'un alumne de 12 anys**.
   - `errorTipic`: explicació en català dels errors més habituals amb la seva **etiqueta A–E** (`[{ txt, tipus: "B"|"D"|... }]`).

#### Exemple fidel de Schema JSON (`motor/examens/historias.json` · extracte real Versió A)

```json
{
  "schema": "bn-examen-v2",
  "assig": "historias",
  "unitat": "U4 · Contar historias",
  "llengua": "es",
  "llenguaGuia": "ca",
  "mapaExamen": [
    { "id": "1A", "punt": "El cómic: viñeta, globo, rabillo y cartucho", "prova": "¿Qué va en un cartucho y qué va en un globo?", "pregA": [5], "pregB": [5] },
    { "id": "1B", "punt": "Las formas del globo y los 4 recursos expresivos", "prova": "¿Cómo es el globo de alguien que grita? ¿Y el de alguien que piensa?", "pregA": [5], "pregB": [4, 5] },
    { "id": "2A", "punt": "La narración: los 5 elementos; real o ficción", "prova": "¿Una biografía es real o de ficción? ¿Por qué?", "pregA": [3, 4], "pregB": [3, 4] },
    { "id": "2B", "punt": "Las 3 partes: planteamiento, nudo y desenlace", "prova": "¿Cuál es la parte más larga? ¿Qué es un final abierto?", "pregA": [2], "pregB": [2] },
    { "id": "2C", "punt": "El narrador interno y el externo", "prova": "Pasa a narrador interno: «Ana cerró la puerta».", "pregA": [1], "pregB": [1] },
    { "id": "3A", "punt": "El adjetivo: género y número (1 o 2 terminaciones)", "prova": "¿«Feliz» tiene una o dos terminaciones?", "pregA": [6], "pregB": [6] },
    { "id": "3B", "punt": "Los 3 grados del adjetivo", "prova": "Escribe el superlativo de «fácil» de dos maneras.", "pregA": [7], "pregB": [7] },
    { "id": "3C", "punt": "Clases: relacional, calificativo, especificativo, explicativo, epíteto", "prova": "¿Por qué no se puede decir «muy nacional»?", "pregA": [7, 8], "pregB": [7, 8] },
    { "id": "4A", "punt": "La sinonimia (y el contexto)", "prova": "¿«Tropezar» y «encontrarse» son sinónimos siempre?", "pregA": [9], "pregB": [9] },
    { "id": "4B", "punt": "Las 6 reglas de la v + palabras que el catalán escribe con b", "prova": "¿Por qué «dibujante» va con b y «divertido» con v?", "pregA": [10, 11], "pregB": [10, 11] }
  ],
  "parellesConfusio": [
    { "a": "Globo", "b": "Cartucho", "clau": "Globo: hablan los personajes, con rabillo. Cartucho: el narrador, rectángulo arriba o abajo.", "mapaId": "1A" },
    { "a": "Onomatopeya", "b": "Figura cinética", "clau": "La onomatopeya es una palabra que suena (¡plic!). La figura cinética es un dibujo de movimiento (rayas).", "mapaId": "1B" },
    { "a": "Nudo", "b": "Desenlace", "clau": "El nudo es lo más largo, donde pasa todo. El desenlace es el final, donde se resuelve.", "mapaId": "2B" },
    { "a": "Narrador", "b": "Autor", "clau": "El autor escribió la obra. El narrador es la voz que cuenta la historia.", "mapaId": "2C" },
    { "a": "Relacional", "b": "Calificativo", "clau": "Relacional clasifica y no admite «muy» (nacional). Calificativo dice una cualidad y sí lo admite (rápida).", "mapaId": "3C" },
    { "a": "Venda", "b": "Vena", "clau": "La venda tapa una herida (catalán: bena). La vena lleva la sangre.", "mapaId": "4B" }
  ],
  "comEsContesta": [
    { "q": "¿Qué narrador tiene este texto? ¿En qué te fijas?", "fluixa": "Interno.", "maxima": "Es un narrador interno, porque cuenta en primera persona: «abrí», «mi hermano». Además es el protagonista, porque le pasa a él.", "consell": "Si preguntan «¿en qué te fijas?», hay que poner la pista y copiar palabras del texto." },
    { "q": "Un alumno escribe «una carretera muy nacional». ¿Es correcto? ¿Por qué?", "fluixa": "No, porque suena raro.", "maxima": "No es correcto, porque «nacional» es un adjetivo relacional: sirve para clasificar, no dice una cualidad. Los relacionales no admiten grado, así que no se les puede poner «muy».", "consell": "Usa siempre el término exacto del temario (relacional, no admite grado)." }
  ],
  "versions": [
    {
      "id": "historias-u4-a",
      "versio": "A",
      "titol": "Examen — Unidad 4 · Versión A",
      "duradaMin": 50,
      "puntuacioTotal": 10,
      "avís": "50 minutos · sin apuntes. Los puntos de cada pregunta están a la derecha. Cuando una pregunta pide dos cosas, contesta las dos. El espacio que tienes es más o menos lo que hay que escribir.",
      "peu": "Lee cada pregunta dos veces: la primera para saber qué piden y la segunda para ver si piden dos cosas.",
      "checklistPreEntrega": [
        "¿He contestado todas las partes de cada pregunta?",
        "Si piden 4 cosas, ¿he puesto 4?",
        "Donde dice «por qué», ¿hay un «porque» en mi respuesta?"
      ],
      "textBase": {
        "id": "cometa-roja",
        "titol": "La cometa roja",
        "instruccio": "Lee el texto y contesta las preguntas 1 y 2.",
        "paragrafs": [
          "El sábado por la mañana, mi primo Álex y yo fuimos al parque con su cometa nueva, una cometa roja enorme. Hacía un viento suave y el cielo estaba limpio.",
          "De repente, una ráfaga fortísima me arrancó el hilo de las manos. La cometa subió, dio dos vueltas y se quedó enganchada en lo alto de un árbol. Álex se puso a llorar. Yo intenté trepar, pero las ramas eran demasiado finas. Entonces apareció un jardinero con una escalera larguísima.",
          "Al final, el jardinero bajó la cometa, un poco rota pero entera. Álex me dio un abrazo y volvimos a casa, cansados y contentos."
        ]
      },
      "preguntes": [
        {
          "num": 1, "id": "p1", "mapaId": "2C", "tipus": "lectura_narrador", "textRef": "cometa-roja", "punts": 1.0, "liniesA4": 3,
          "enunciat": "¿Qué tipo de narrador cuenta esta historia? ¿En qué te fijas para saberlo? Copia dos palabras del texto que lo demuestren.",
          "criteris": [
            { "txt": "Narrador intern", "p": 0.4 },
            { "txt": "Pista: primera persona / participa a la història", "p": 0.3 },
            { "txt": "1a paraula copiada del text (mi, yo, fuimos, me, intenté, volvimos)", "p": 0.15 },
            { "txt": "2a paraula copiada del text", "p": 0.15 }
          ],
          "model": "Es un narrador interno, porque cuenta la historia en primera persona y está dentro de ella. Lo sé por palabras como «mi primo» y «fuimos».",
          "errorTipic": "Dir «intern» sense explicar per què (tipus B) o confondre narrador amb autor (D)."
        },
        {
          "num": 3, "id": "p3", "mapaId": "2A", "tipus": "relaciona_i_dedueix", "punts": 0.75, "liniesA4": 2,
          "enunciat": "Escribe en cada casilla la letra del elemento de la narración que corresponde a cada fragmento de este principio de cuento. Después, explica por qué falta un elemento en la lista y qué pregunta responde ese elemento.",
          "esquerra": [
            { "txt": "«En un pequeño pueblo de la costa»", "ok": "c" },
            { "txt": "«hace muchos años»", "ok": "d" },
            { "txt": "«un pescador y su hija»", "ok": "b" },
            { "txt": "«una tormenta los dejó aislados»", "ok": "a" }
          ],
          "opcions": ["a) historia", "b) personajes", "c) espacio", "d) tiempo"],
          "criteris": [
            { "txt": "Caselles c · d · b · a (0,1 cadascuna)", "p": 0.4, "auto": true },
            { "txt": "Identifica que falta el narrador i explica per què", "p": 0.2 },
            { "txt": "Respon la pregunta «¿quién lo cuenta?»", "p": 0.15 }
          ],
          "model": "Falta el narrador, porque no sale en un trozo del cuento: es la voz que lo cuenta. Responde a la pregunta «¿quién lo cuenta?».",
          "errorTipic": "Barrejar història i personatges (D). No contestar la segona part (B)."
        },
        {
          "num": 5, "id": "p5", "mapaId": "1B", "tipus": "escena_vinyeta", "punts": 1.5, "liniesA4": 5,
          "caixa": "Arriba, un rectángulo amarillo dice: «A la mañana siguiente, en el laboratorio...». Una científica tiene una bombilla encendida encima de la cabeza. Un ayudante corre hacia ella con rayas detrás de los pies, y el globo de lo que dice tiene picos, como una explosión. Al fondo, un tubo de ensayo explota y aparece escrito «¡BOOM!» con letras enormes.",
          "enunciat": "¿Cómo se llama el rectángulo de arriba y quién habla en él? ¿Qué nos dice el globo con picos del ayudante? Nombra los 3 recursos expresivos que aparecen y explica qué expresa cada uno.",
          "criteris": [
            { "txt": "Cartucho", "p": 0.2 },
            { "txt": "Hi parla el narrador", "p": 0.2 },
            { "txt": "Globus amb pics = crida", "p": 0.2 },
            { "txt": "Recurs 1: metàfora visual (nom 0,15 + què expressa 0,15)", "p": 0.3 },
            { "txt": "Recurs 2: figura cinètica (nom 0,15 + què expressa 0,15)", "p": 0.3 },
            { "txt": "Recurs 3: onomatopeia / tipus de lletra (nom 0,15 + què expressa 0,15)", "p": 0.3 }
          ],
          "model": "Es un cartucho y en él habla el narrador. El globo con picos dice que el ayudante grita. Los recursos son la bombilla, que es una metáfora visual y quiere decir que la científica tiene una idea; las rayas de los pies, que son figuras cinéticas y muestran que corre; y «¡BOOM!», una onomatopeya que imita la explosión.",
          "errorTipic": "Dir «globus» en lloc de cartucho (D). Nomenar els recursos sense dir què expressen (B)."
        },
        {
          "num": 10, "id": "p10", "mapaId": "4B", "tipus": "ortografia_regla", "punts": 0.75,
          "enunciat": "Escribe b o v. En las cuatro primeras, escribe también el número de la regla o el motivo.",
          "items": [
            { "l": "a", "prompt": "di__ujante", "ok": "b", "motiu": true, "motiuOk": "Excepció de di- (dibujo)", "pLletra": 0.05, "pMotiu": 0.0875 },
            { "l": "b", "prompt": "estu__iste", "ok": "v", "motiu": true, "motiuOk": "Regla 4 (estar)", "pLletra": 0.05, "pMotiu": 0.0875 },
            { "l": "c", "prompt": "ne__ada", "ok": "v", "motiu": true, "motiuOk": "Regla 6 (de nieve)", "pLletra": 0.05, "pMotiu": 0.0875 },
            { "l": "d", "prompt": "en__iar", "ok": "v", "motiu": true, "motiuOk": "Regla 1 (després de n)", "pLletra": 0.05, "pMotiu": 0.0875 },
            { "l": "e", "prompt": "ad__ersario", "ok": "v", "motiu": false, "pLletra": 0.05 },
            { "l": "f", "prompt": "acti__a", "ok": "v", "motiu": false, "pLletra": 0.05 },
            { "l": "g", "prompt": "andu__o", "ok": "v", "motiu": false, "pLletra": 0.05 },
            { "l": "h", "prompt": "di__ertido", "ok": "v", "motiu": false, "pLletra": 0.05 }
          ],
          "model": "a) dibujante con b, porque viene de dibujo, que es la excepción de di-. b) estuviste, regla 4. c) nevada, regla 6, viene de nieve. d) enviar, regla 1, después de n. e) adversario, f) activa, g) anduvo, h) divertido.",
          "errorTipic": "Posar v a «dibujante» seguint la regla de di- (A: no sabia l'excepció)."
        }
      ]
    }
  ]
}
```

### 2.2. Disseny de taules i RPCs a Supabase (`supabase/bn_examens_v2.sql`)

Sense alterar cap taula existent (`bn_log`, `bn_priv.progres`, rànquings intactes), s'afegeix una taula additiva dins `bn_priv` + RPCs amb `bn_priv.pin_ok` i `bn_priv.admin_ok`:

```sql
create table if not exists bn_priv.examens_intents (
  id             bigserial primary key,
  ts             timestamptz not null default now(),
  k              text not null,                -- lower(trim(nom))
  assig          text not null,                -- ex. 'historias'
  examen_id      text not null,                -- ex. 'historias-u4-a'
  versio         text not null check (versio in ('A','B')),
  mode           text not null default 'real' check (mode in ('real','paper')),
  prediccio      numeric(4,2) check (prediccio between 0 and 10),
  nota           numeric(4,2) not null check (nota between 0 and 10),
  nota_max       numeric(4,2) not null default 10,
  durada_s       integer not null default 0,
  mode_correccio text not null default 'rubrica' check (mode_correccio in ('rubrica','pares','ia')),
  checklist_ok   boolean not null default true,
  errors_ae      jsonb not null default '{"A":0,"B":0,"C":0,"D":0,"E":0}'::jsonb,
  detall         jsonb not null default '[]'::jsonb -- [{num, mapaId, punts, max, error_cat}]
);
create index if not exists examens_intents_k_assig on bn_priv.examens_intents(k, assig, ts desc);
```

- **RPCs noves:**
  - `bn_examen_desa(p_nom, p_pin, p_assig, p_payload jsonb)` → valida `bn_priv.pin_ok`, desa l'intent complet i retorna l'`id`.
  - `bn_examen_historial(p_nom, p_pin, p_assig)` → retorna intents propis i perfil A–E per al Lobby d'`Examen` i `Com vaig`.
  - `bn_admin_examens(p_email, p_pass, p_dies, p_assig)` → retorna resultats A/B, desviació de predicció i mapa d'errors A–E per a `/admin/` (inclosa la fitxa individual del nen).
- **Estat local (`S.examensV2` + `S.semafor`):** còpia lleugera a `localStorage` per al semàfor del Mapa de l'Examen i l'última nota offline.

---

## 3. Flux UX/UI Complet (Desktop 1440×900 + iPad 1024×768 / 768×1024)

```mermaid
flowchart LR
    M["0. Preparació: Mapa + Semàfor + Miniprova"] --> L["1. Lobby d'Exàmens (Versió A / B)"]
    L --> P["Impressió A4 neta (Examen + Solucionari Pares)"]
    L --> B["2. Briefing + Predicció (/10)"]
    B --> E["3. Execució (50 min, vista partida)"]
    E --> C["4. Gate Checklist Abans d'entregar"]
    C --> R["5. Correcció (Rúbrica + Error típic + A-E)"]
    R --> F["6. Informe + Full de Reforç personalitzat"]
```

1. **Lobby d'Exàmens (`vista('examen')`):**
   - **Targetes d'Examen Real (Versió A i Versió B):** estat (*No fet* / *Última nota 7,25/10* / *Predicció vs Real*), botó **«Comença (50 min) ▶»**, botó **«🖨️ Imprimeix A4»** (replica exacta del PDF de 3 pàgines amb línies pautades i quadre «Antes de entregar») i botó **«👨‍👩‍👧 Solucionari i Full de correcció (Pares)»** (amb avís/confirmació per a pares i mares).
   - **Eines de preparació prèvia (plegables dins el Lobby):**
     - **Mapa de l'examen + Semàfor (`Lo sé / Dudo / No`):** el nen marca com porta cada un dels 10 punts abans de fer l'examen.
     - **Miniprova d'arrencada (5 preguntes):** diagnòstic ràpid de prerequisits.
     - **Guia ràpida «Parejas que se confunden» i «Cómo se contesta»** (targetes vermell/verd).
   - **Bloc secundari a sota:** *Entrenament de preguntes obertes (1 a 1)* (antigues `Obertes` amb foto de quadern `bn-corregeix`) + *Simulacre ràpid tipus test* (antics *Examen sorpresa* i *Examen de veritat*) + *Boss del món*.
2. **Briefing + Predicció prèvia (obligatòria):**
   - Mateix quadre doble del model real: regles a l'esquerra (`50 minutos · sin apuntes · Cuando una pregunta pide dos cosas, contesta las dos`) + caixa de predicció a la dreta (`¿Qué nota crees que sacarás?`, botons tàctils `≥ 44px` de `0` a `10` en passos de `0,5`).
3. **Execució de l'examen (Mode Focus):**
   - **Desktop (`1440×900`) i iPad horitzontal (`1024×768`):** vista partida (*split-pane*) per a les preguntes vinculades al `textBase` (P1–P2): text fix a l'esquerra (`40%`) i preguntes amb puntuació a la dreta (`(1 p.)`, `(0,75 p.)`, `(1,5 p.)`).
   - **iPad vertical (`768×1024`):** botó superior **«📄 Veure text»** que obre el text en un *drawer* ràpid sense perdre el que s'escriu.
   - **Cronòmetre discret de 50 min** (ocultable amb 1 toc per evitar ansietat; avís suau als 10 min finals) i **auto-desat a `sessionStorage`** a cada tecla.
   - **Imprimible A4 fidel (`@media print`):** produeix exactament el disseny net de 3 pàgines (capçalera `Nombre / Fecha / Nota / 10`, caixa de predicció, espai de línies pautades calibrat per `liniesA4`, quadre taronja `Antes de entregar`, i peu *«Lee cada pregunta dos veces…»*).
4. **Gate Checklist «✎ Antes de entregar» (obligatori):**
   - Modal previ a l'entrega amb les 3 caselles exactes del model real + detector automàtic de preguntes o subparts buides (amb salt directe per revisar-les).
5. **Mode Correcció amb Rúbrica, «Error típic» i Full A–E:**
   - Les parts objectives (`relaciona_i_dedueix` caselles, `ortografia_regla` lletres, `concorda_classifica` formes) es puntuen **automàticament**.
   - Les parts obertes/justificades mostren: **Resposta de l'alumne** + **Resposta model** (en la llengua de l'assignatura, paraules de 12 anys) + **Criteris clicables amb puntuació fina** (`+0,4`, `+0,3`, `+0,15`) + **Caixa vermella «Error típic»** en català amb la lletra suggerida.
   - Per a cada pregunta amb puntuació incompleta, selector obligatori d'1 toc (`≥ 44px`): **A** (*no ho sabia*) · **B** (*no he contestat tot*) · **C** (*no he entès la pregunta*) · **D** (*he confós dos conceptes*) · **E** (*forma o ortografia*).
   - **Mode paper A4:** permet als pares introduir directament les notes i les marques A–E del Full de correcció imprès (pàg. 5 del Solucionari) en menys d'1 minut.
6. **Informe Final + Full de Reforç personalitzat:**
   - **Nota sobre 10** vs. **Predicció prèvia** + diferència (`±X,XX`).
   - **Taula resum** (idèntica al Full de correcció A4) + **Mapa visual d'errors A–E**.
   - **Pla de Reforç automàtic («Només del que has fallat»):**
     - Si predominen **B** → obre les targetes *«Cómo se contesta»* (Resposta fluixa vs. Nota màxima) + recordatori del checklist.
     - Si predominen **D** → obre *«Parejas que se confunden»* filtrat als `mapaId` fallats.
     - Si predominen **A / C / E** → enllaç directe a les fitxes, pràctiques d'ortografia o reintent amb la **Versió B** (i botó per imprimir el *Full de reforç* només amb els punts fallats!).

---

## 4. Estratègia de Correcció de Preguntes Obertes

| Enfocament | Com funciona | Pros | Contres | Cost |
|---|---|---|---|---|
| **1. Rúbrica guiada + Solucionari de Pares** *(model del PDF real)* | L'alumne (o el pare/mare en Mode Pares) puntua cada criteri clicable (`+0,4`, `+0,3`, `+0,15`) veient la *Resposta model* (12 anys) i l'*Error típic* (A–E). | 100% fidel al mètode pedagògic real, zero latència, offline, educatiu (el nen veu per què perd 0,3 p.) i cost 0 €. | Si ho fa el nen sol sense adult pot ser massa indulgent o sever. | **0 €** |
| **2. Mode Paper A4 + Full de correcció ràpid** | L'alumne fa l'examen imprès a mà (3 pàg.) i el pare entra la nota + A–E en una graella ràpida (o fa foto). | Fidelitat 100% a l'examen real d'institut (escriptura a mà, cal·ligrafia, accents sense corrector). | Requereix impressora i 1 min de registre posterior. | **0 €** |
| **3. Correcció IA assistida (`bn-corregeix`)** | L'Edge Function existent `bn-corregeix` (Claude + PIN) avalua les respostes escrites (o foto de l'examen A4) i pre-marca els criteris i la lletra A–E suggerida. | Ideal quan els pares no hi són; detecta molt bé incomplets (**B**) i faltes (**E**). | Cost API (~0,01–0,03 €/examen) i depèn de connexió. | **~0,02 €/examen** |

### Recomanació: **Model Híbrid Fidel al Solucionari (Rúbrica + Mode Pares/A4 de base, IA opcional)**
- **Base gratuïta (Fases 2–3):** Autocorrecció de parts objectives + **Rúbrica clicable per subpart** (amb *Resposta model* + *Error típic* del Solucionari) + **Mode Paper A4** (impressió de l'Examen i del Solucionari/Full de correcció per a pares).
- **Ampliació opcional (Fase 5):** botó **«✨ Suggeriment IA»** via `bn-corregeix` que pre-omple la rúbrica i suggereix A–E per confirmar amb 1 clic.

---

## 5. Nova Secció «Exàmens» al Backend `/admin/` (Control Total)

Per donar control absolut sobre els exàmens sense tocar el codi ni redesplegar, s'afegeix una **secció principal nova al menú lateral i mòbil d'`/admin/index.html`**:

- **Menú d'`/admin/` (`MENU`):** `Inici | Control ràpid | Nens | Mons | Exàmens | Activitat | Rànquing | Xat | Bústia | Còpies` *(nou ítem `["examens","Exàmens","examen"]`, suportant tema clar/fosc i mode `?demo=1`)*.

### 5.1. KPIs superiors (4 targetes `.kpis-4`)
1. **Exàmens fets (període):** total + desglossament `Versió A / B` i `Pantalla / Paper A4`.
2. **Nota mitjana `/10`:** mitjana global i `% d'aprovats (≥ 5)`.
3. **Calibratge de predicció:** desviació mitjana `Real − Predicció` (per detectar si els alumnes tendeixen a sobreestimar o subestimar la seva nota).
4. **Error dominant (A–E):** codi d'error més freqüent del període amb recomanació directa.

### 5.2. Les 4 pestanyes de control dins `/admin/?v=examens`

| Pestanya | Què permet controlar a l'administrador |
|---|---|
| **1. Intents i resultats** (`intents`) | Taula filtrable (món, alumne, versió A/B, mode pantalla/paper, període) + cerca + **exportació CSV**. Clicar una fila obre el **panell lateral (`#panell`)** amb el detall pregunta per pregunta (puntuació subpart, resposta model vs. alumne, codi A–E) i accions d'admin: **ajustar/corregir nota manualment** o **esborrar intent de prova**. |
| **2. Mapa d'errors A–E** (`errors`) | Distribució visual **A / B / C / D / E** per alumne i per món + rànquing dels punts del `mapaExamen` i preguntes més fallades, per saber exactament què cal reforçar. |
| **3. Entrada ràpida Paper A4** (`paper`) | Formulari ràpid perquè el pare/administrador registri un examen fet en paper (triar alumne, món, versió A/B, predicció i graella de notes + A–E en < 1 min) desant-lo directament a Supabase (`mode = 'paper'`). |
| **4. Control i configuració** (`control`) | **Interruptors en temps real** (desats a Supabase, sense redesplegar):<br>• **Obrir / tancar** Versió A i Versió B per món (p. ex. bloquejar Versió B fins que hagi fet la A, o activar l'examen només el dia de la prova).<br>• **PIN / bloqueig del Solucionari de pares** (activar/desactivar).<br>• **Suggeriment IA (`bn-corregeix`)** activat/desactivat.<br>• **Recompensa d'estrelles** activada/desactivada.<br>• Accés directe per **imprimir l'Examen A/B o el Solucionari + Full de correcció A4** des de l'admin. |

### 5.3. Integració a la Fitxa individual del nen (`#fitxa`)
- Nou bloc/pestanya **Exàmens A/B** dins la fitxa de cada alumne amb la seva evolució `Versió A → Versió B`, desviació de predicció i perfil d'errors A–E propi.

### 5.4. RPCs d'administració noves (`supabase/bn_examens_v2.sql`)
- `bn_admin_examens(p_email, p_pass, p_periode, p_assig, p_nom)` → intents, KPIs i agregat A–E.
- `bn_admin_examen_desa_paper(p_email, p_pass, p_payload)` → alta ràpida d'examen fet en paper A4.
- `bn_admin_examen_edita(p_email, p_pass, p_id, p_accio, p_payload)` → editar nota/A–E o esborrar intent erroni.
- `bn_admin_examen_config(p_email, p_pass, p_assig, p_patch)` + lectura pública `bn_examens_estat()` → taula `bn_priv.examens_config` per obrir/tancar versions A/B, PIN de solucionari, IA i estrelles en calent.

---

## 6. Roadmap SDD per Fases Executables (100% Opt-in · Zero Canvis als Mons Existents)

*(Cada fase anirà en branca pròpia + PR amb bump de versió a `CHANGELOG.md` + `motor/tot.py` + `nucli ship seal`. **Cap dels 12 mons existents pateix cap canvi visible ni funcional** en cap fase.)*

### `FASE-01`: Suport Opt-in al Compilador, Navegació Condicional i Lobby d'Examen
- **Objectiu concret:** preparar `motor/build.py`, `motor/plantilla-estudi-interactiu.html` i `motor/eines/ui-es.js` perquè, **només** quan un món nou disposi de `motor/examens/<monId>.json`, canviï automàticament la pestanya `Obertes` per `Examen` (`Mons | Inici | Temes | Jocs | Examen | Com vaig`) i carregui el Lobby d'`Examen`. Els 12 mons existents (sense fitxer JSON d'examen) resten **100% idèntics**.
- **Fitxers afectats:** `motor/build.py`, `motor/plantilla-estudi-interactiu.html`, `motor/eines/ui-es.js`, `motor/prova-mons.js`, `CHANGELOG.md`.
- **Especificació tècnica exacta:**
  - `motor/build.py`: si existeix `motor/examens/<monId>.json`, injectar `const EXAMENS = <json>;` i carregar `motor/eines/examens-motor.js` (si no existeix, `const EXAMENS = null;` i zero canvis al comportament del món).
  - `#nav`: quan `EXAMENS` és present, el botó `Obertes` mostra **`Examen`** (icona Lucide `clipboard-check`) i obre el Lobby d'`Examen` (targetes Versió A/B + bloc plegable *Mapa de l'examen + Semàfor* + *Miniprova* + *Simulacre ràpid* + *Boss*). Quan `EXAMENS === null`, `#nav` mostra `Obertes` exactament com avui.
- **Criteris d'acceptació (DoD — Desktop 1440×900 + iPad 1024×768 / 768×1024):**
  - Els 12 mons actuals mantenen exactament `Mons | Inici | Temes | Jocs | Obertes | Com vaig` i tota la bateria `prova-*.js` passa al 100% sense regressions.
  - En una compilació de prova amb JSON d'examen activat, la barra mostra `Mons | Inici | Temes | Jocs | Examen | Com vaig` en 1 fila neta i obre el Lobby d'`Examen`.
- **Riscos i rollback:** **risc molt baix** (codi condicional darrere `if (EXAMENS)`); rollback immediat per revert del PR.

---

### `FASE-02`: Motor d'Execució d'Exàmens (11 arquetips), Predicció `/10`, Crono 50 min, Impressió A4 i Gate Checklist
- **Objectiu concret:** construir el mòdul independent `motor/eines/examens-motor.js` capaç de renderitzar i imprimir fidelment qualsevol examen `bn-examen-v2` (Versió A i B) del pròxim món nou.
- **Fitxers afectats:** `motor/eines/examens-motor.js` (nou, documentat a `README.md` i `docs/ARQUITECTURA.md`), `motor/plantilla-estudi-interactiu.html` (CSS base i `@media print` només per `.exv2-*`), `CHANGELOG.md`.
- **Especificació tècnica exacta:**
  - Briefing amb caixa de predicció obligatòria (`/10`), execució amb *split-pane* en desktop/iPad horitzontal + drawer «Veure text» en iPad vertical, cronòmetre discret de 50 min i auto-desat a `sessionStorage`.
  - Suport complet als **11 arquetips reals** (text base, caselles + deducció, afirmació trampa, caixa de vinyeta, concordar + 1/2 terminacions, 2 frases amb error, anàlisi de frase, sinònims + context, 8 paraules `b/v` amb 4 motius, 4 trampes bilingües).
  - Impressió `@media print` A4 neta (3 pàgines amb línies pautades) + modal obligatori **Gate Checklist «✎ Abans d'entregar»** amb avís de preguntes buides.
- **Criteris d'acceptació (DoD — Desktop + iPad):**
  - Verificat en navegador (escriptori + iPad vertical/horitzontal) contra una pàgina de prova aïllada (sense tocar els 12 mons): bloqueig sense predicció, zero pèrdua en obrir el text, controls `≥ 44×44px`, impressió A4 neta.
- **Riscos i rollback:** risc baix sobre producció (els 12 mons existents no executen `examens-motor.js`); rollback per PR.

---

### `FASE-03`: Motor de Correcció (Rúbrica + Solucionari Pares + Mode Paper A4), Diagnòstic A–E i Full de Reforç
- **Objectiu concret:** completar `motor/eines/examens-motor.js` amb la correcció per criteris clicables, caixa «Error típic», classificació A–E, Solucionari imprimible per a pares, entrada ràpida de Mode Paper A4 i **Full de Reforç automàtic**.
- **Fitxers afectats:** `motor/eines/examens-motor.js`, `motor/prova-examens.js` (nou), `CHANGELOG.md`.
- **Especificació tècnica exacta:**
  - Autocorrecció d'ítems tancats + rúbrica clicable per subpart (*Resposta model* en la llengua de l'assignatura + *Error típic* en català) + selector obligatori **A–E** en preguntes no perfectes.
  - Mode **Solucionari i Full de correcció (Pares)** imprimible + entrada ràpida de notes d'un examen fet en paper A4.
  - Informe Final: nota `/10`, diferència vs. predicció, mapa d'errors A–E, enllaços a *«Parejas que se confunden»* (**D**) i *«Cómo se contesta»* (**B**), i generador de **Full de reforç** només dels punts fallats.
- **Criteris d'acceptació (DoD — Desktop + iPad):**
  - Suma exacta dels criteris sobre `10,00 p.`, diagnòstic A–E i reforç verificats amb `motor/prova-examens.js` i al navegador.
- **Riscos i rollback:** risc baix (100% dins `examens-motor.js`); rollback per PR.

---

### `FASE-04`: Kit de Creació per al Pròxim Món Nou + Guardià Automàtic de CI
- **Objectiu concret:** deixar preparat tot el material perquè crear el **pròxim món nou** amb exàmens A/B sigui immediat, repetible i blindat contra errors de puntuació o drets d'autor — sense tocar cap món existent.
- **Fitxers afectats:** `motor/examens/_plantilla.json` (nou, plantilla comentada amb els 11 arquetips), `docs/MON-EXAMEN.md` (nou, guia pas a pas referenciada a `AGENTS.md`), `motor/prova-mons.js` (estendre guardià §6 de drets d'autor + validació `sum(punts) === 10` i coherència de criteris a tots els `motor/examens/*.json`), `motor/prova-examens.js` (test end-to-end amb fixture sintètic), `CHANGELOG.md`.
- **Criteris d'acceptació (DoD):**
  - Qualsevol nou fitxer `motor/examens/<nou-mon>.json` passa validació automàtica d'esquema, suma exacta `10,00 p.` i `0` referències d'editorials/pàgines.
  - Els 12 mons existents continuen 100% intactes i tota la suite CI en verd.
- **Riscos i rollback:** risc molt baix (només plantilla, documentació i validadors CI).

---

### `FASE-05`: Backend Supabase (`bn_examens_v2.sql`), `Com vaig` i (Opcional) Suggeriment IA via `bn-corregeix`
- **Objectiu concret:** crear la capa de dades additiva a Supabase (`bn_priv.examens_intents`, `bn_priv.examens_config` i totes les RPCs d'alumne i d'admin), connectar la persistència a `examens-motor.js` i `Com vaig` (condicional: només surt en mons/alumnes amb exàmens v2), i deixar llest el botó opcional de suggeriment IA.
- **Fitxers afectats:** `supabase/bn_examens_v2.sql` (nou), `motor/prova-examens-sql.js` (PGlite), `motor/eines/examens-motor.js`, `motor/plantilla-estudi-interactiu.html`, `supabase/functions/bn-corregeix/index.ts` (opcional), `CHANGELOG.md`.
- **Criteris d'acceptació (DoD — Desktop + iPad):**
  - `prova-examens-sql.js` verifica en PGlite totes les taules i RPCs (`bn_examen_desa`, `bn_examen_historial`, `bn_examens_estat`, `bn_admin_examens*`); rànquings i taules dels 12 mons actuals 100% intactes.
- **Riscos i rollback:** risc mitjà (canvi SQL 100% additiu a Supabase, verificat prèviament en PGlite sense alterar cap taula existent).

---

### `FASE-06`: Nova Secció «Exàmens» al Panell `/admin/` (Control Total + Mode Demo)
- **Objectiu concret:** construir la nova secció principal **`Exàmens`** a `admin/index.html` amb les 4 pestanyes (*Intents i resultats* + panell lateral d'edició/esborrat + CSV, *Mapa d'errors A–E*, *Entrada ràpida Paper A4*, i *Control i configuració* en temps real per obrir/tancar versions A/B, PIN solucionari, IA i estrelles), el bloc d'exàmens dins la Fitxa del nen i dades sintètiques per a `?demo=1`.
- **Fitxers afectats:** `admin/index.html`, `motor/prova-admin-examens.js` (nou), `CHANGELOG.md`.
- **Criteris d'acceptació (DoD — Desktop 1440×900 + iPad 1024×768 / 768×1024):**
  - Nova secció `Exàmens` operativa en tema clar i fosc, en mòbil/iPad/escriptori i en mode `?demo=1`; exportació CSV, panell lateral de detall, interruptors de control i entrada Paper A4 verificats al navegador.
  - Zero regressions a la resta de seccions d'`/admin/`.
- **Riscos i rollback:** risc baix (secció nova i aïllada dins `admin/index.html`); rollback immediat per PR.

---

## 7. Validació Final del Product Owner (abans d'arrencar la Fase 1)

*(Ja confirmat: **NO es toca cap dels 12 mons existents**; tot queda preparat en mode **opt-in** per al pròxim món nou, on **`Examen` substituirà `Obertes`** i **`Jocs` es mantindrà intacte**, i tindràs una nova secció **`Exàmens`** a `/admin/` amb control total.)*

Només em cal que em validis aquests **3 punts** per començar la **FASE-01**:
1. **Aproves aquest Roadmap de 6 fases** (Fases 1→4 motor + impressió A4 + rúbrica A–E + kit de creació; Fase 5 Supabase + `Com vaig`; Fase 6 nova secció `Exàmens` a `/admin/`)?
2. **Valor per defecte del Solucionari de pares** *(després el podràs canviar en calent des d'`/admin/`)*: protegit amb **PIN / confirmació simple** o obert un cop entregat l'examen?
3. **Valor per defecte d'Estrelles i IA** *(també configurables en calent des d'`/admin/`)*:
   - **Rúbrica + Mode Pares/A4** de base i **IA opcional** a FASE-05?
   - L'Examen A/B dóna **estrelles al rànquing** (ex. `+15 ⭐` + bonus predicció) o només **nota `/10` + mapa A–E**?
