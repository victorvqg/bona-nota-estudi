# AGENTS.md

Instruccions per a qualsevol agent de codi (Claude Code, Gemini, Kimi, Codex) en aquest repo.

> **CRITERI TEMPORAL (laboratoris visuals en mons nous):** Fins a nou avís, en crear un món nou NO creïs cap fitxer a `visuals/`, NO afegeixis el bloc `visual` a les dades del món ni generis cap laboratori visual. Crea només el món estàndard (fitxes, jocs, examen i portada). Només s'integrarà un laboratori visual si jo ho demano explícitament amb `docs/integrar-visual.md`.

> **DRETS D'AUTOR I REFERÈNCIES DE LLIBRE (regla permanent):** Mai incloguis noms d'editorials o col·leccions (`Barcanova`, `Vicens Vives`, `Santillana`, `Anaya`, `Cruïlla`, `Edebé`, `Casals`, `McGraw-Hill`, `Burlington`, `Macmillan`, `Pearson`, `Marca 1`, `Carmen de Burgos`…), números de pàgina (`p. 16`, `pàg. 66-67`, `pág. 118`), `Llibre ·` ni mencions «del llibre» / «segons el llibre» a `motor/dades/*.js` (`font`, `peu`, fitxes, preguntes ni comentaris). Al camp `font` de cada fitxa posa només la unitat o tema del currículum (p. ex. `"U4"`, `"Tema 3"`, `"Unitat 2"`). `motor/prova-mons.js` ho verifica automàticament al CI.

## Nucli i SDD (Spec-Driven Development)

Aquest repo combina **SDD (Spec-Driven Development)** per dissenyar funcionalitats noves o canvis grans (pla mestre / especificació aprovada a `docs/superpowers/specs/` i plans a `docs/superpowers/plans/` abans d'escriure codi) amb el **nucli** (`nucli.json`: checks, regles i commits). Docs: estat `docs/ESTAT.md` · decisions `docs/DECISIONS.md` · trampes `docs/TRAMPES.md` · convencions `docs/CONVENCIONS.md` · arquitectura `docs/ARQUITECTURA.md` · món d'Anglès `docs/MON-ANGLES.md` (com es construeix i les frases amb buits) · món de mates `docs/MON-MATES.md` (taller, vistes i pistes) · mons de llengua `docs/MON-LLENGUA.md` · bon ús `docs/BON-US.md` (tota mecànica nova passa el filtre del seu apartat 6) · laboratoris visuals `docs/motor-bonanota-visuals.md` i protocol `docs/integrar-visual.md` (seguir sempre que es demani «Integra `<fitxer.html>` al món `<assignatura>/<mon>`»).

Cicle de cada canvi: llegeix els docs i la tasca → si toca més d'un mòdul, pla a `.nucli/pla-<id>.md` abans del codi → canvi mínim, amb commits `tipus(àmbit): què (<id>)` en català (a una branca d'issue, `issue/N-…`, l'id és `#N` i l'assumpte acaba en ` (#N)`) → `nucli ship plan` → `nucli ship run <check>` per a cada check automàtic → `nucli ship seal`. Si no pots acabar, escriu per què a `.nucli/atura-<id>.md` i no facis commit de feina a mitges.

## Pujar i publicar: sempre amb PR

Cada canvi va per una branca i un PR cap a `main`, i el fa l'agent de cap a cap:
1. Branca nova des de `main` actualitzat (`issue/N-…` si hi ha issue; si no, `nN-…` o `gN-…` amb l'id de la tasca).
2. `python3 motor/tot.py` i les proves; commit amb el format de sempre.
3. Push de la branca i PR cap a `main` (el títol, igual que el commit).
4. En obrir el PR, activa la fusió automàtica: `gh pr merge --auto --squash --delete-branch`. GitHub el fusiona sol i esborra la branca quan el check «Revisa Bona Nota · tot» surt en verd, i l'Action «Etiqueta la versió» posa `vX.Y.Z`. No cal esperar ni fusionar a mà. Fusionar és publicar: GitHub Pages ho posa a bonanota.net en 1-2 minuts. Si la tasca diu "no activis l'auto-merge" o "demo", el PR es deixa sense fusió automàtica.
5. Si l'Action falla, no fusionis: arregla-ho a la mateixa branca.

Mai: push directe a `main`, `push --force` a `main`, deploy manual ni `nucli finish` (el llança una persona). No editis `.nucli/rebuts/`, `nucli.json` ni `.claude/` per passar la porta.

