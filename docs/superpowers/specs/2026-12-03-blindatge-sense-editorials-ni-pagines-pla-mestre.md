# Pla mestre · Blindatge permanent: zero referències a editorials ni pàgines de llibre

Data: 2026-12-03  
Estat: Implementat (`g61`)  
Àmbit: `docs/CONVENCIONS.md`, `docs/MON-ANGLES.md`, `docs/MON-MATES.md`, `docs/MON-LLENGUA.md`, `AGENTS.md`, `motor/prova-mons.js` (o `motor/prova-sense-editorials.js`)

---

## 1. Context i estat actual

- **Fet avui als 11 mons existents (`PR #193` · `v2.94.2` i `PR #194` · `v2.94.3`):**
  - Eliminades totes les referències a editorials (`Barcanova`, `Vicens Vives`, `Marca 1`, `Carmen de Burgos`), números de pàgina (`p.`, `pàg.`, `pág.`) i mencions «del llibre» / «segons el llibre» dels 11 mons actuals (`angles`, `biogeo`, `castellano`, `catala`, `comarques`, `divisibilitat`, `enters`, `geosfera`, `historias`, `prehistoria`, `socials`).
  - A cada fitxa ara es mostra només el format net: **`Tema X de N · <Unitat/Tema>`** (per exemple: `Tema 1 de 10 · U4`, `Tema 1 de 7 · Tema 3`, `Tema 1 de 12 · Unitat 2`).
- **El risc que queda obert:**
  - La documentació de construcció de mons (`docs/CONVENCIONS.md`, `docs/MON-MATES.md`, `docs/MON-LLENGUA.md`, `docs/MON-ANGLES.md`) encara conté exemples antics amb `pàg. 66-67`, `Llibre · secció 1`, `Barcanova`, etc.
  - No hi ha cap **prova automàtica (guardià de CI)** que bloquegi un PR si un agent o humà torna a posar un número de pàgina, nom d'editorial o «del llibre» en un món nou!

---

## 2. Objectiu

Establir una **regla permanent i verificable automàticament** per a tots els mons existents i futurs:

1. **Zero mencions a editorials o col·leccions** en dades visibles ni comentaris públics (`Barcanova`, `Vicens Vives`, `Santillana`, `Anaya`, `SM`, `Cruïlla`, `Edebé`, `Teide`, `Casals`, `McGraw-Hill`, `Oxford`, `Cambridge`, `Burlington`, `Macmillan`, `Pearson`, `Marca 1`, `Carmen de Burgos`, etc.).
2. **Zero números de pàgina o d'activitat de llibre** (`p. 16`, `pàg. 66-67`, `pág. 118`, `activitat 13 del llibre`, `ajuda de l'F25`, `Module 2 del llibre`).
3. **Format estàndard únic del camp `font` a les fitxes:**
   - Només la unitat o tema del currículum: `"U4"`, `"Tema 3"`, `"Unitat 2"`, `"Secció 1 · Hominització"`, etc.
   - Mai no incloure `Llibre ·`, ni l'apartat copiat del llibre amb número de pàgina.
4. **Format estàndard únic del peu (`ASSIG.peu`):**
   - `Bona Nota · <Assignatura> <Curs> · <Unitat/Tema>: <resum de continguts>`
   - Sense parèntesis d'editorial ni rangs de pàgines.
5. **Excepcions legítimes ben definides (zero falsos positius):**
   - Referències pedagògiques genèriques a un llibre com a objecte cultural o exemple del temari (p. ex. *"un llibre de text d'història és una font secundària"*, *"el autor escribe el libro; el narrador cuenta la historia"*, *"el poema del seu llibre"* a Forrest Fenn, *"el Teide"* com a volcà).

---

## 3. Disseny de la solució (2 capes)

### Capa 1 · Regles clares als documents del repo
Actualitzar les guies que llegeixen tots els agents abans de crear un món nou:
1. **`AGENTS.md`:** afegir una regla breu i explícita: *"Drets d'autor i referències de llibre: mai posis noms d'editorials, números de pàgina (`p.`, `pàg.`, `pág.`) ni mencions «del llibre» / «segons el llibre» a `motor/dades/*.js` (`font`, `peu`, preguntes, fitxes ni comentaris)."*
2. **`docs/CONVENCIONS.md`:** documentar el format estàndard de `font` (`"U4"`, `"Tema 3"`, `"Unitat 2"`) i de `ASSIG.peu`, i la prohibició expressa d'editorials i pàgines.
3. **`docs/MON-MATES.md`, `docs/MON-LLENGUA.md`, `docs/MON-ANGLES.md`:** netejar qualsevol exemple antic que mostri `pàg.`, `p.` o noms d'editorial perquè els agents no els copiïn per inèrcia.

### Capa 2 · Guardià automàtic a `motor/prova-mons.js` (CI + `nucli`)
Afegir un **apartat 6** dins `motor/prova-mons.js` (que ja corre automàticament a tots els PRs al job «Motor, generat i regles» i no requereix documentar una prova nova, o bé un mòdul dedicat) que escanegi **tots els fitxers de `motor/dades/*.js`** i falli el CI si detecta:
- Qualsevol **editorial prohibida** (regex *case-insensitive* amb límits de paraula: `Barcanova`, `Vicens Vives`, `Santillana`, `Anaya`, `Cruïlla`, `Edebé`, `Casals`, `McGraw`, `Burlington`, `Macmillan`, `Pearson`, `Marca 1`, `Carmen de Burgos`…). *(S'evita `Teide` solt perquè és el volcà de Canàries, o només es bloqueja com a `Editorial Teide`.)*
- Qualsevol **referència de pàgina** (`\bpàg\.`, `\bpág\.`, `\bp\.\s*\d+`, `pàgina\s+\d+`, `página\s+\d+`).
- Qualsevol **camp `font:`** que comenci per `Llibre ·` o contingui `llibre` / `libro`.
- Qualsevol frase amb `del llibre`, `segons el llibre`, `al llibre`, `del libro`, `según el libro`, `en el libro` (fora d'una petita llista blanca documentada si mai fes falta, actualment **0 excepcions necessàries**!).

---

## 4. Verificació i criteris d'èxit

- `node motor/prova-mons.js` passa en verd sobre els 11 mons actuals (`0` infraccions).
- Prova negativa controlada (en desenvolupament): introduir temporalment `pàg. 42` o `Barcanova` a un món fa fallar `prova-mons.js` amb un missatge clar indicant fitxer, línia i motiu.
- `node motor/prova-docs.js` continua en verd.
- Cap guia de `docs/` ni `AGENTS.md` conté instruccions que indueixin a posar editorials o pàgines en mons nous.

---

## 5. Passos d'execució (quan s'aprovi)

1. Auditar i netejar exemples d'editorials/pàgines a `docs/CONVENCIONS.md`, `docs/MON-MATES.md`, `docs/MON-LLENGUA.md` i `docs/MON-ANGLES.md`.
2. Afegir la regla permanent a `AGENTS.md` i `docs/CONVENCIONS.md`.
3. Afegir l'apartat 6 de validació automàtica a `motor/prova-mons.js`.
4. Executar `python3 motor/tot.py`, `node motor/prova-mons.js`, `node motor/prova-docs.js`, `nucli ship seal` i obrir PR amb auto-merge.
