# Guia · Afegir Exàmens Reals (A/B) a un Món Nou

Aquesta guia explica com activar el sistema d'**Exàmens Reals (A/B)** en qualsevol món nou de Bona Nota **sense afectar cap dels mons ja existents**.

## 1. Activació 100% *opt-in*

- Els mons que **no** tenen `motor/examens/<monId>.json` continuen exactament com sempre (`Mons | Inici | Temes | Jocs | Obertes | Com vaig`, 0 KB extra).
- Tan bon punt un món nou inclou **`motor/examens/<monId>.json`** (mateix nom que `motor/dades/<monId>.js`):
  1. `motor/build.py` injecta automàticament `const EXAMENS = ...;` i `assets/bonanota-examens.js`.
  2. La pestanya `Obertes` es transforma automàticament en **`Examen`** (`Mons | Inici | Temes | Jocs | Examen | Com vaig`), mantenint **`Jocs` i el Boss** intactes a la pestanya `Jocs`.
  3. L'alumne disposa del Lobby net d'`Examen` (Versió A/B, *Mapa de l'examen + Semàfor*, *Parelles que es confonen*, *Com es contesta*, Briefing amb predicció obligatòria `/10`, crono 50 min, impressió A4 neta, Gate Checklist, Informe Final i Full de Reforç).

## 2. Pas a pas per crear els exàmens d'un món nou

1. Copia [`motor/examens/_plantilla.json`](../motor/examens/_plantilla.json) a `motor/examens/<monId>.json`.
2. Omple:
   - `assig`: el mateix identificador que `motor/dades/<monId>.js`.
   - `unitat` i `llengua` (`"ca"` o `"es"`).
   - `mapaExamen`: els punts clau del temari amb `pregA` / `pregB` (números de pregunta que avaluen cada punt).
   - `parellesConfusio` (per reforçar errors **D**) i `comEsContesta` (per reforçar errors **B**).
   - `versions`: Versió **A** i Versió **B**, cadascuna amb `puntuacioTotal: 10` i preguntes que sumin **exactament `10,00`** punts.
3. Compila i valida:
   ```bash
   python3 motor/tot.py
   node motor/prova-mons.js
   node motor/prova-examens.js
   ```

## 3. Regles obligatòries (verificades al CI per `motor/prova-mons.js` §7)

1. **Solucionari 100% Backend-Only (Seguretat):** **MAI** posis respostes model, criteris de puntuació ni errors típics dins `motor/examens/<monId>.json` (claus prohibides: `model`, `criteris`, `errorTipic`, `solucionari`, `respostaModel`). El solucionari es desa exclusivament a Supabase (`bn_priv.examens_solucionaris`) i només és accessible des d'`/admin/?v=examens`.
2. **Suma exacta de punts:** la suma de `punts` de totes les preguntes de cada versió ha de ser exactament igual a `puntuacioTotal` (`10`).
3. **Drets d'autor (`AGENTS.md`):** zero noms d'editorials (`Barcanova`, `Vicens Vives`, `Santillana`…), números de pàgina (`p. 16`, `pág. 108`) ni mencions «del llibre».

## 4. Els 11 arquetips de pregunta suportats

`lectura_narrador` · `lectura_estructura` · `relaciona_i_dedueix` · `afirmacio_trampa` · `escena_vinyeta` · `concorda_classifica` · `error_reescriptura` · `analisi_frase` · `sinonims_context` · `ortografia_regla` · `trampa_bilingue` *(i `oberta` / `multipart` genèriques per a qualsevol assignatura)*.
