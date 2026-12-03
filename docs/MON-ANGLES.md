# Com es construeix un món d'Anglès

Guia per fer un món nou d'Anglès (una unitat o tema del currículum) igual que el del Tema 2 (`motor/dades/angles.js`,
publicat a `angles/t2`). El motor és el mateix de tots els mons: aquí només hi ha el que és propi d'Anglès.
Els passos comuns (`mons.json`, `tot.py`, proves, versió) són a l'apartat «Afegir o actualitzar un món» del [README](../README.md).

## 1. Què ha de tenir

| Peça | Quantitat | On va |
|---|---|---|
| Blocs | Els blocs de la unitat (A, B, C) | `ASSIG.blocs` |
| Temes | Un per secció de la unitat (Vocabulary, Reading, Grammar…), amb `font: "Tema N"` sense pàgines ni editorial | `T` |
| Preguntes de test | 10 o 11 per tema (mínim 8) | `T[i].q` |
| Targetes | 6 per tema | `T[i].fc` |
| Preguntes obertes | 10 a 15, tretes de l'examen i la pràctica | `OB` |
| **Jocs de frases amb buits** | **Un per tema de vocabulari o gramàtica; 12 frases cada un** | `ASSIG.jocs`, `tipus:"frases"` |
| Jocs clàssics | 6 a 8 (parelles, classifica, ordena) | `ASSIG.jocs` |
| Boss | Nom i monstre | `ASSIG.boss` |

Camps propis d'Anglès a `ASSIG`:

```js
veuFrases:"en-GB",     // el botó «Escolta-la» de les frases llegeix en anglès
veuContingut:"en-GB",  // veu bilingüe: a la resta, el que és en anglès sona en anglès i les explicacions, en català
```

No posis `veu:"en-GB"` a `ASSIG`: les fitxes s'expliquen en català i el català sonaria amb accent anglès.

### La veu bilingüe

Amb `veuContingut`, cada botó 🔊 (fitxa, targetes, test, obertes i el perquè de les frases) parteix el text en trossos i diu cada tros amb la seva veu: l'anglès a `en-GB` i més a poc a poc (0,85), la resta en català. El motor ho decideix sol:

1. Una marca `<span lang="en">…</span>` o `<span lang="ca">…</span>` mana sempre. Posa-la només on el detector s'equivoqui.
2. Si un text no té res de català (el revers «She's got curly hair.», una pregunta en anglès), tot sona en anglès.
3. Si no, paraula per paraula. Les paraules angleses surten de les frases amb buits i dels títols dels temes (`A1 · Adjectives…`); les catalanes, de les traduccions `ca`, de les glosses entre parèntesis («tall (alt)») i de les paraules amb accents. Les ambigües (*a, no, on, he, film, musical…*) prenen la llengua de les veïnes. Una paraula desconeguda en `<b>` és anglesa.

Per això: **posa en `<b>` les paraules angleses de les fitxes i la traducció catalana entre parèntesis** (`<b>curly</b> (arrissat)`). Comprova com sona amb `node motor/prova-veu.js` i, si cal, afegeix-hi un cas. Si l'aparell no té veu anglesa, el motor avisa un cop i ho llegeix igualment.

## 2. Regles de llengua

- **Contingut en anglès, explicacions en català.** Les fitxes, les pistes, el perquè (`ex`) i les traduccions (`ca`) van en català.
- **Res de fora del mòdul.** Les frases noves només fan servir el vocabulari i la gramàtica que surten a les fitxes del mateix món.
- **Anglès britànic**, com el llibre (`favourite`, `film`, `have got`).
- Les respostes falses són **errors típics** dels fulls del profe (`danceing`, `She dancing`, `I am wanting`, `womans`…).
- Els *false friends* del mòdul van a un joc de parelles («Paraules trampa») i també a les frases.

## 3. Frases amb buits

Cada joc és un objecte a `ASSIG.jocs`, tots amb `grup:"✍️ Frases amb buits"` i **posats al principi** de la llista perquè surtin a dalt:

```js
{id:"fr-continuous",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🔴",titol:"What's happening now?",
 sub:"am / is / are + verb en -ing",col:"#ffe4e6",
 enunciat:"🔴 Completa les frases en Present Continuous",
 items:[ /* 12 frases */ ],
 final:"BE + ING van sempre de la mà."}
```

- `id` comença per `fr-`. `titol` en anglès, `sub` i `enunciat` en català.
- `items`: **12 frases**. Cada partida en tria 8 (`n`, per defecte 8) i les posa en l'ordre de les dades: escriu-les de fàcil a difícil.
- `final`: el truc del tema, en una línia.

### Les tres menes de frase

El motor sap quina és pels camps que porta.

**Tria** (toca la paraula que falta). `ok` és la bona i `no`, dues falses:

```js
{f:"Her hair ___ red.",ok:"is",no:["are","have"],
 ca:"Té els cabells vermells.",ex:"<b>Hair</b> va en singular: Her hair <b>is</b>…"}
```

**Tria amb més d'un buit** (banc de paraules; s'omple en ordre). `ok` és una llista, una paraula per buit:

```js
{f:"One person, two ___. One man, two ___. One woman, two ___.",ok:["people","men","women"],
 no:["persons","mans","womans"],ca:"…",ex:"Plurals irregulars, sense -s."}
```

Serveix també per a un diàleg sencer: les línies se separen amb `<br>` i `no` pot ser `[]`.

**Escriu** (el nen tecleja). `v` és el que surt entre parèntesis i `r`, totes les respostes que valen (la primera és la model):

```js
{f:"She ___ at the party now.",v:"dance",r:["is dancing","'s dancing"],
 ca:"Ara està ballant a la festa.",ex:"She → <b>is</b>. I dance perd la e: <b>dancing</b>."}
```

- Posa-hi sempre la **forma contreta i la sencera** (`isn't watching`, `is not watching`).
- No compten les majúscules, l'apòstrof corbat ni el punt final.
- Sense `v`, la traducció `ca` es veu abans de respondre, perquè faci de pista. Llavors posa-hi també `pista`.
- Una frase d'escriure només pot tenir **un buit**.

**Ordena** (paraules desordenades). `no` són paraules que sobren, opcional:

```js
{mots:"She's got big eyes",no:["bigs"],ca:"Té els ulls grossos.",
 ex:"L'adjectiu va <b>davant del nom</b> i no té plural."}
```

- La traducció `ca` es veu abans de respondre.
- Només frases amb **un sol ordre correcte**. Evita «tall and thin» (també valdria «thin and tall»).
- Mínim 3 paraules.

### Camps de totes les frases

| Camp | Cal? | Què és |
|---|---|---|
| `ex` | Sí | El perquè, en català, amb la paraula clau en `<b>` |
| `ca` | Sí | La traducció al català |
| `pista` | Opcional | Ajuda que surt després del primer error. Si no n'hi ha, a les d'escriure el motor diu com comença la paraula |
| `per` | Recomanat a gramàtica | El perquè de cada error: `{are:"<b>Hair</b> és singular: va amb is."}`. A les de triar, cada clau ha de ser una opció de `no`; a les d'escriure, un error típic escrit (`"is danceing"`). Surt en tocar aquella opció |
| `clau` | Opcional | Paraula (o llista) de la frase que decideix la resposta: *now*, *every day*, *Listen!*. Surt subratllada; al final, il·luminada. Amb `clauDespres:true` al joc, només després del primer error (perquè el nen hi pensi sol) |
| `falta` | Opcional | Què hi falta, en català: «el verb <i>be</i>», «<i>be</i> + verb en -ing». Surt damunt de la frase |
| `id` | Opcional | Només si canvies el text d'una frase ja publicada i vols conservar-ne el repàs |

### Com repartir les 12 frases

- Unes 6 de triar, 3 o 4 d'escriure i 2 o 3 d'ordenar.
- Gramàtica (temps verbals): més d'escriure, amb el verb entre parèntesis.
- Vocabulari i lectures: més de triar. Les d'escriure, només amb paraules curtes i amb `pista`.
- Ordre de paraules (adverbis, adjectiu + nom, preguntes): d'ordenar.
- Cada error típic del tema ha de sortir almenys en una frase, com a opció falsa o com a paraula que sobra.
- Dues frases del mateix joc no poden tenir el mateix text.

### Enllaç des de la fitxa

Cada tema diu quin és el seu joc de frases i a la fitxa surt el botó «✍️ Practica-ho amb frases»:

```js
{id:"continuous",frases:"fr-continuous",ic:"🔴",…}
```

Dues lectures poden compartir un mateix joc (al Tema 2, el museu i el tresor de Fenn van a `fr-paraules`).

## 4. Què fa el motor tot sol

- El buit mostra tants guions com paraules té la resposta (*is dancing* → 2). A les d'ordenar, tants com paraules falten.
- A les de triar, «🗣️ Què vol dir?» ensenya la traducció abans de respondre (dona l'estrella igual).
- Als buits múltiples, el nen pot tocar el buit que vol omplir primer.
- Als diàlegs, el nom de qui parla (`A:`, `Aina:`) surt en gris.
- Primer error: el `per` d'aquella opció, o la pista. Segon error: ensenya la resposta (en taronja) i el perquè de l'opció triada.
- Després de cada frase: la frase sencera, la traducció, el perquè (amb 🔊 bilingüe), el botó 🔊 en anglès i «digues-la en veu alta».
- 1 ⭐ per frase bé a la primera; cada joc paga un cop al dia.
- Les frases fallades entren a «🔁 Repassa els teus errors» i tornen al cap d'uns dies.

## 5. Comprovació abans de publicar

```
python3 motor/tot.py
node motor/revisa-mon.js <id>
node motor/prova-tot.js mons angles/<carpeta>
```

L'última ordre passa dues proves del món: l'estricta (`ESTRICTE=1`) i la visual a 360, 390 i 430 px. Per publicar, `python3 motor/publica.py` (vegeu `docs/NOU-MON.md`).

La prova juga tots els jocs de frases i en revisa les dades. Falla si:

- una frase no té buit (`___`) o el nombre de buits no quadra amb `ok`;
- una opció falsa és igual que la bona, o una frase de triar té menys de 2 opcions falses;
- una frase no té `ex`, hi ha frases repetides o el joc té menys frases que les d'una partida;
- una clau de `per` no és cap opció falsa, o una `clau` no surt a la frase.

Després, mira-ho al mòbil (360 a 430 px): el diàleg amb banc de paraules és la frase més llarga i la que primer es desquadra.

## 6. Llista de comprovació d'un món nou d'Anglès

1. Dades a `motor/dades/angles-t<N>.js` amb un `id` nou (per exemple `angles3`): l'`id` és la clau del progrés i no pot repetir el d'un altre món.
2. Entrada a `motor/mons.json` amb la carpeta `angles/t<N>`.
3. `veuFrases:"en-GB"` i `veuContingut:"en-GB"` a `ASSIG`.
4. Un joc `fr-…` per tema de vocabulari o gramàtica, amb 12 frases, i `frases:"fr-…"` a cada tema.
5. La taula «Si el món és nou, també cal tocar això» del README (tauler, `bn_control.sql`, `sprites.js`, il·lustració, proves del tauler).
6. `docs/MONS.md`, `docs/ESTAT.md`, `CHANGELOG.md` i versió MENOR nova.
7. Branca, PR i Action en verd, com diu `AGENTS.md`.
