# Pla Mestre Spec (SDD) · Popup de Novetats i Avisos de nous `SUG` (Bústia) a `/admin/`

**Estat:** Aprovat i implementat (`g50`, `v2.90.0`)  
**Data:** 2026-12-02  
**Àmbit:** `admin/index.html`, `motor/prova-admin-auto.js`, documentació (`CHANGELOG.md`, `README.md`, `docs/ESTAT.md`)

---

## 1. Diagnosi

A `/admin/`, `comprovaNovetats()` baixava les últimes accions noves de `bn_admin_logs` però només en comptava la llargada i les descartava; clicar `● N novetats · Mostra-les` repintava la vista en silenci sense mostrar què havia passat, i tampoc comprovava si hi havia suggeriments nous (`estat = 'nou'`) a `bn_admin_suggeriments`.

## 2. Disseny funcional

- **Pastilla de capçalera (`#novetats`):** mostra combinadament les novetats d'activitat i els nous `SUG` de la Bústia (`● N novetats`, `📬 M nous SUG`, o tots dos) + badge numèric al menú lateral i barra mòbil sobre **Bústia**.
- **Popup de Novetats (`#novetatsDlg`):** en clicar `#novetats` s'obre un `<dialog>` net i accessible (tema clar/fosc, `Escape`, `360–1280 px`) amb:
  1. **Bloc 📬 Bústia · Nous suggeriments (`estat = 'nou'`):** referència (`SUG-XXX`), categoria, món, hora relativa, extracte del missatge i botó directe `Obre a la Bústia →` (obre `?v=bustia` amb el panell lateral d'aquell `SUG` desplegat).
  2. **Bloc ⚡ Activitat recent dels alumnes (fins a 50 accions acumulades):** avatar, nom (clic → Fitxa del nen), hora exacta, món i descripció clara (`Test · 85 %`, `Examen real · 9,0`, `Joc`, `Fitxa`, `Boss 🏆`, `🧪 Lab +10 ⭐`, `Entra`, `Dubte 🤔`…), amb filtres ràpids si hi ha > 5 novetats.
  3. **Peu:** botó primari **«🔄 Actualitza la vista»** (executa `refrescaAuto(true)` sense esquelets ni pèrdua d'scroll, actualitza `NOV_BASE` / `NOV_BASE_ID` i tanca), accés ràpid **«Log per dia»** i **«Tanca»** (manté les novetats pendents fins a actualitzar).
- **Mode `?demo=1`:** mostra la pastilla de novetats amb 3 accions simulades + 2 `SUG` nous de `DEMO_SUG` per provar el popup en 1 clic.
- **Zero canvis d'SQL:** reutilitza `bn_admin_logs(..., p_des_id)` i `bn_admin_suggeriments(p_email, p_pass, 'nou')` (degradació silenciosa si retorna 404).

## 3. Verificació

- `motor/prova-admin-auto.js` ampliada per comprovar el popup `#novetatsDlg`, la detecció de nous `SUG` + badge de Bústia, la navegació directa a un `SUG`, i el repintat suau sense esquelets ni moviment d'scroll en clicar «🔄 Actualitza la vista».
- Comprovació visual a `1280 / 390 / 360 px`, `python3 motor/tot.py`, `node motor/prova-docs.js` i `nucli ship seal`.
