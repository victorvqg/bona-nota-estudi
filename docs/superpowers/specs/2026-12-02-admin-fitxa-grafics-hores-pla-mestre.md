# Pla Mestre Spec (SDD) · Pestanya «Gràfics» a la Fitxa del nen i format d'hores (`≥ 60 min`) a `/admin/`

**Estat:** Aprovat i implementat (`g52`, `v2.91.0`)  
**Data:** 2026-12-02  
**Àmbit:** `admin/index.html`, `motor/prova-admin-alta.js`, documentació (`CHANGELOG.md`, `README.md`, `docs/ESTAT.md`)

---

## 1. Objectius

1. **Nova pestanya «Gràfics» dins la Fitxa del nen (`?v=nens&id=<nen>&tab=grafics`)**, ubicada **just al costat de `Resum i estrelles`**:
   - Filtre local de Trimestre, Món i granularitat (`Per dia` / `Per setmana`).
   - 4 KPIs propis del nen al període (`Temps d'estudi`, `Dies actius`, `Nota mitjana`, `Estrelles guanyades`).
   - 4 gràfics individuals reaprofitant les RPCs existents amb `p_nom: n.nom` (0 canvis d'SQL): **Activitat d'estudi**, **Evolució de les notes** (amb ampliació modal), **Quan estudia** (mapa de calor + badge `🔥 Pic`) i **Estrelles per origen** (barres apilades).
   - Suport complet en `?demo=1` i en canviar de nen amb `#selFitxaNen`.
2. **Enllaç directe des d'`Activitat → Gràfics → Constància`:** cada fila d'alumne porta un botó directe `📈` per obrir els gràfics d'aquell nen (`?v=nens&id=<nen>&tab=grafics`), mantenint `Activitat → Gràfics` enfocada a la visió de classe.
3. **Format de temps unificat (`≥ 60 min` → hores) a tot `/admin/`:**
   - `fmtM(m)` i `fmtT(s)` mostren `< 60 min` en minuts (`45 min`), múltiples exactes d'hora sense `0 min` (`1 h`, `2 h`) i `> 60 min` com `1 h 15 min`.
   - Aplicat a KPIs de gràfics, tooltips de `gActivitat`, `tCalor`, `tConstancia`, pestanya `🎮 Jocs` i informes del nen.
