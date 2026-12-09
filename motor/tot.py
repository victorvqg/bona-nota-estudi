#!/usr/bin/env python3
"""Bona Nota · regenera TOTS els mons i les targetes de la portada.

Ús (des de motor/):   python3 tot.py
  1. Per a cada entrada de mons.json: plantilla + dades/<dades>.js -> ../<carpeta>/index.html
  2. Compta temes i jocs de cada món (llegint les dades amb node).
  3. Reescriu les targetes de ../index.html entre <!-- MONS:inici --> i <!-- MONS:fi -->.
  3a. Omple els blocs copiats de ../perfil/index.html (so als mòbils, actualització automàtica) i el ?v= de sprites.js.

Per afegir un món nou: crea dades/<id>.js i afegeix una entrada a mons.json (o fes servir motor/nou_mon.py):
dades, carpeta, mon, materia, titol, desc, colors [3], ic, curt, spr, xat [3 × [id, "text"]];
opcionals llengua:"es", xmon, col_admin, demo_jocs (vegeu motor/registres.py). Després: python3 tot.py
"""
import json, pathlib, subprocess, sys, html

d = pathlib.Path(__file__).parent
arrel = d.parent
mons = json.loads((d / "mons.json").read_text())

# 1) pàgines
for m in mons:
    r = subprocess.run([sys.executable, str(d / "build.py"), m["dades"], m["carpeta"]], capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"ERROR construint {m['dades']}:\n{r.stderr}")
    print("✓", m["carpeta"])

# 2) recomptes (les dades són JavaScript: les avaluem amb node)
js = r"""
const fs=require('fs');const out={};
for(const f of process.argv.slice(1)){const src=fs.readFileSync(f,'utf8');
 const g={document:{getElementById:()=>({})},window:{},location:{search:''}};
 const r=new Function('document','window','location',src+';return {n:T.length,j:ASSIG.jocs.length,jocs:ASSIG.jocs.map(j=>j.id),clau:ASSIG.clau||("bn_"+ASSIG.id),id:ASSIG.id,visual:ASSIG.visual?{world:ASSIG.visual.world||ASSIG.id,total:ASSIG.visual.total||6}:null}')(g.document,g.window,g.location);
 out[f]=r}
console.log(JSON.stringify(out))"""
fitxers = [str(d / "dades" / f"{m['dades']}.js") for m in mons]
r = subprocess.run(["node", "-e", js] + fitxers, capture_output=True, text=True)
if r.returncode:
    sys.exit("ERROR llegint les dades amb node:\n" + r.stderr)
info = json.loads(r.stdout)

# 2b) el que surt de mons.json fora de les pàgines: admin (nom, colors, xat, demo), BN_MON de sprites.js i les peces
#     de món del xat (index.html i supabase/bn_xat.sql). Va abans de l'empremta de sprites.js. Detall: motor/registres.py.
import registres
registres.valida(mons, (arrel / "sprites.js").read_text(), registres.ids_xat_base((arrel / "index.html").read_text()))
jocs_mon = {m["dades"]: info[str(d / "dades" / f"{m['dades']}.js")]["jocs"] for m in mons}
visuals_mon = {m["dades"]: info[str(d / "dades" / f"{m['dades']}.js")]["visual"] for m in mons if info[str(d / "dades" / f"{m['dades']}.js")].get("visual")}
registres.escriu_bloc(arrel / "admin" / "index.html", registres.ADM, registres.bloc_admin(mons, jocs_mon, visuals_mon))
registres.escriu_bloc(arrel / "sprites.js", registres.BN_MON, registres.bloc_bn_mon(mons))
xat_js, xat_sql = registres.bloc_xat(mons)
registres.escriu_bloc(arrel / "index.html", registres.XAT_JS, xat_js)
registres.escriu_bloc(arrel / "supabase" / "bn_xat.sql", registres.XAT_SQL, xat_sql)
print("✓ admin, sprites i xat generats des de mons.json")

# 3) targetes (dels més nous als més antics, al revés de mons.json)
e = lambda t: html.escape(str(t), quote=False).replace('"', '&quot;')
_IC = {
    "book": '<svg class="ui-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>',
    "game": '<svg class="ui-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>',
    "exam": '<svg class="ui-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>',
    "lab": '<svg class="ui-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/></svg>',
}
targetes = []
for m in reversed(mons):
    i = info[str(d / "dades" / f"{m['dades']}.js")]
    c1, c2, c3 = m["colors"]
    es = m.get("llengua") == "es"
    ilu = d / "ilu" / f"{m['dades']}.svg"   # il·lustració pròpia del món (opcional; si no n'hi ha, es mostra l'emoji)
    dibuix = " ".join(ilu.read_text().split()) if ilu.exists() else m['ic']
    lab = i.get("visual") or None
    lab_n = lab["total"] if isinstance(lab, dict) else (lab or 0)
    lab_w = lab["world"] if isinstance(lab, dict) else i["id"]
    lab_attrs = f' data-lab-world="{e(lab_w)}" data-lab-total="{lab_n}"' if lab_n else ""
    lab_pill = f'<span class="lab-pill">{_IC["lab"]} LAB · +10 ⭐</span>' if lab_n else ""
    lab_xip = f'<span class="xip-lab">{_IC["lab"]} Lab 0/{lab_n}</span>' if lab_n else ""
    trim = int(m.get("trimestre") or 1)
    targetes.append(f''' <a class="as" href="{e(m['carpeta'])}/" data-clau="{e(i['clau'])}" data-id="{e(i['id'])}" data-ic="{e(m['ic'])}" data-temes="{i['n']}" data-trimestre="{trim}" data-materia="{e(m['materia'])}"{lab_attrs} style="--c1:{c1};--c2:{c2};--c3:{c3}">
  <div class="portada"><span class="tag">MÓN {e(m['mon'])}</span>{lab_pill}<span class="ic">{dibuix}</span></div>
  <div class="cos">
   <small class="mat">{e(m['materia'])}</small>
   <h2>{e(m['titol'])}</h2>
   <p>{e(m['desc'])}</p>
   <div class="xips"><span>{_IC["book"]} {i['n']} {'fichas' if es else 'fitxes'}</span><span>{_IC["game"]} {i['j']} {'juegos' if es else 'jocs'}</span><span>{_IC["exam"]} Examen</span>{lab_xip}</div>
   <div class="avisos-mon" hidden></div>
   <div class="prog"><div class="barra"><i></i></div><small><span class="pt"></span><span class="pc"></span></small></div>
   <div class="juga"><span>JUGA ▶</span></div>
  </div>
 </a>''')
idx = arrel / "index.html"
s = idx.read_text()
ini, fi = "<!-- MONS:inici (generat per motor/tot.py, no editar a mà) -->", "<!-- MONS:fi -->"
if ini not in s or fi not in s:
    sys.exit("ERROR: a index.html falten les marques MONS:inici / MONS:fi")
a, b = s.index(ini) + len(ini), s.index(fi)
s = s[:a] + "\n" + "\n".join(targetes) + "\n " + s[b:]
# el desbloqueig del so als mòbils és el mateix codi que als mons (motor/eines/so-mobil.js)
ini, fi = "/* SO-MOBIL:inici (copiat de motor/eines/so-mobil.js per motor/tot.py, no editar a mà) */", "/* SO-MOBIL:fi */"
if ini not in s or fi not in s:
    sys.exit("ERROR: a index.html falten les marques SO-MOBIL:inici / SO-MOBIL:fi")
a, b = s.index(ini) + len(ini), s.index(fi)
s = s[:a] + "\n" + (d / "eines" / "so-mobil.js").read_text().rstrip("\n") + "\n" + s[b:]
# l'actualització automàtica (motor/eines/actualitza.js) també és el mateix codi que als mons
ini, fi = "/* ACTUALITZA:inici (copiat de motor/eines/actualitza.js per motor/tot.py, no editar a mà) */", "/* ACTUALITZA:fi */"
if ini not in s or fi not in s:
    sys.exit("ERROR: a index.html falten les marques ACTUALITZA:inici / ACTUALITZA:fi")
a, b = s.index(ini) + len(ini), s.index(fi)
s = s[:a] + "\n" + (d / "eines" / "actualitza.js").read_text().rstrip("\n") + "\n" + s[b:]
# sprites.js amb «?v=<empremta>»: quan canvia, l'adreça és nova i cap memòria cau no en pot servir una còpia vella
import hashlib, re
v_spr = hashlib.sha1((arrel / "sprites.js").read_bytes()).hexdigest()[:8]
s, n = re.subn(r'src="sprites\.js(\?v=[0-9a-f]*)?"', f'src="sprites.js?v={v_spr}"', s)
if n != 1:
    sys.exit("ERROR: a index.html hi ha d'haver exactament un <script src=\"sprites.js\">")
idx.write_text(s)
adm = arrel / "admin" / "index.html"
adm.write_text(re.sub(r'src="\.\./sprites\.js(\?v=[0-9a-f]*)?"', f'src="../sprites.js?v={v_spr}"', adm.read_text()))
print(f"✓ portada: {len(mons)} mons")

# 3a) pàgina de perfil (perfil/index.html): els mateixos blocs copiats que la portada (so als mòbils i actualització
#     automàtica) i el «?v=» de sprites.js. S'escriu a mà, com la portada; tot.py només li omple aquests blocs.
prf = arrel / "perfil" / "index.html"
s = prf.read_text()
for ini, fi, eina in [("/* SO-MOBIL:inici (copiat de motor/eines/so-mobil.js per motor/tot.py, no editar a mà) */", "/* SO-MOBIL:fi */", "so-mobil.js"),
                      ("/* ACTUALITZA:inici (copiat de motor/eines/actualitza.js per motor/tot.py, no editar a mà) */", "/* ACTUALITZA:fi */", "actualitza.js")]:
    if ini not in s or fi not in s:
        sys.exit(f"ERROR: a perfil/index.html falten les marques {eina}")
    a, b = s.index(ini) + len(ini), s.index(fi)
    s = s[:a] + "\n" + (d / "eines" / eina).read_text().rstrip("\n") + "\n" + s[b:]
s, n = re.subn(r'src="\.\./sprites\.js(\?v=[0-9a-f]*)?"', f'src="../sprites.js?v={v_spr}"', s)
if n != 1:
    sys.exit("ERROR: a perfil/index.html hi ha d'haver exactament un <script src=\"../sprites.js\">")
prf.write_text(s)
print("✓ perfil")

# 3a2) guia per a les famílies (pares/index.html), bústia de contacte (suggeriments/index.html) i jocs (jocs/arkanoid/index.html): actualització automàtica, versió al peu i service worker.
for pg_nom, pg_ruta in [("pares", arrel / "pares" / "index.html"), ("suggeriments", arrel / "suggeriments" / "index.html"), ("jocs/arkanoid", arrel / "jocs" / "arkanoid" / "index.html")]:
    s = pg_ruta.read_text()
    ini, fi = "/* ACTUALITZA:inici (copiat de motor/eines/actualitza.js per motor/tot.py, no editar a mà) */", "/* ACTUALITZA:fi */"
    if ini not in s or fi not in s:
        sys.exit(f"ERROR: a {pg_nom}/index.html falten les marques actualitza.js")
    a, b = s.index(ini) + len(ini), s.index(fi)
    s = s[:a] + "\n" + (d / "eines" / "actualitza.js").read_text().rstrip("\n") + "\n" + s[b:]
    if pg_nom == "jocs/arkanoid":
        s = re.sub(r'src="\.\./\.\./sprites\.js(\?v=[0-9a-f]*)?"', f'src="../../sprites.js?v={v_spr}"', s)
    pg_ruta.write_text(s)
    print(f"✓ {pg_nom}")

# 3b) text de totes les preguntes per al tauler d'admin (admin/preguntes.json): id → text, opcions, correcta, tema, dif (si != 2)
from qids import ids_mon
dif_tot = json.loads((d / "dificultat.json").read_text()) if (d / "dificultat.json").exists() else {}
preguntes = {}
for m in mons:
    aid, _, p = ids_mon(d / "dades" / f"{m['dades']}.js")
    dm = dif_tot.get(aid, {})
    for k, v in p.items():
        v["mon"] = m["titol"]
        qshort = k.split("/", 1)[1] if "/" in k else k
        if dm.get(qshort) in (1, 3):
            v["dif"] = dm[qshort]
    preguntes.update(p)
(arrel / "admin" / "preguntes.json").write_text(json.dumps(preguntes, ensure_ascii=False, separators=(",", ":")))
print(f"✓ admin/preguntes.json: {len(preguntes)} preguntes")

# 3b1) índex públic d'exàmens reals per al tauler d'admin (admin/examens.json): examen_id → versió (0 solucionaris)
examens_pub = {}
ex_dir = d / "examens"
if ex_dir.exists():
    for fp in sorted(ex_dir.glob("*.json")):
        if fp.name.startswith("_"):
            continue
        raw = json.loads(fp.read_text())
        for v in raw.get("versions", []):
            vid = v.get("id")
            if vid:
                examens_pub[vid] = {
                    "assig": raw.get("assig"),
                    "unitat": raw.get("unitat"),
                    "llengua": raw.get("llengua", "ca"),
                    **v,
                }
(arrel / "admin" / "examens.json").write_text(json.dumps(examens_pub, ensure_ascii=False, separators=(",", ":")))
print(f"✓ admin/examens.json: {len(examens_pub)} versions d'examen")

# 3b2) regles del joc per al motor i el tauler d'admin (motor/regles.json i admin/regles.json), extretes de la plantilla
js_regles = r"""
const fs=require('fs'),s=fs.readFileSync(process.argv[1],'utf8');
const linies=['NIVELLS','COM_GUANYAR','SUPER_PREMIS','OB_COMBO_PC','APROVA','REP_PREMI'].map(k=>{
 const m=s.match(new RegExp('^\\s*const '+k+'=[^;]+;','m'));
 if(!m)throw new Error('Falta const '+k+' a la plantilla');
 return m[0];
}).join('\n');
const r=new Function(linies+'\nreturn {NIVELLS,COM_GUANYAR,SUPER_PREMIS,SUPER_MAX,OB_COMBO_PC,OB_COMBO_PREMIS,OB_COMBO_MAX,OB_PARAULES_IDEA,APROVA,REP_PREMI,REP_MAX}')();
console.log(JSON.stringify(r));
"""
r_reg = subprocess.run(["node", "-e", js_regles, str(d / "plantilla-estudi-interactiu.html")], capture_output=True, text=True)
if r_reg.returncode:
    sys.exit("ERROR extraient regles de la plantilla:\n" + r_reg.stderr)
regles_txt = json.dumps(json.loads(r_reg.stdout), ensure_ascii=False, indent=2) + "\n"
(d / "regles.json").write_text(regles_txt)
(arrel / "admin" / "regles.json").write_text(regles_txt)
print("✓ motor/regles.json i admin/regles.json")

# 3c) número de versió del producte (la primera entrada de CHANGELOG.md) al peu de la portada i de cada món.
#     Va abans de l'empremta perquè un canvi de número també arribi als mòbils.
trobat = re.search(r"^## (\d+\.\d+\.\d+)\b", (arrel / "CHANGELOG.md").read_text(), re.M)
if not trobat:
    sys.exit("ERROR: a CHANGELOG.md no hi ha cap entrada «## X.Y.Z»")
for f, es in [("index.html", False), ("perfil/index.html", False), ("pares/index.html", False), ("suggeriments/index.html", False), ("jocs/arkanoid/index.html", False)] + [(m["carpeta"] + "/index.html", m.get("llengua") == "es") for m in mons]:
    peu = f'<small class="bn-versio">{"versión" if es else "versió"} {trobat.group(1)}</small>'
    t, n = re.subn(r'<small class="bn-versio">[^<]*</small>', peu, (arrel / f).read_text())
    if n != 1:
        sys.exit(f'ERROR: {f} ha de portar exactament un <small class="bn-versio">')
    (arrel / f).write_text(t)
t, n = re.subn(r'const VERSIO_ADMIN="[^"]*";', f'const VERSIO_ADMIN="{trobat.group(1)}";', adm.read_text())
if n != 1:
    sys.exit("ERROR: admin/index.html ha de portar exactament un const VERSIO_ADMIN")
adm.write_text(t)
# la capçalera del README també surt d'aquí: el CHANGELOG és l'única font del número (abans s'havia de canviar a mà i s'oblidava;
# pla docs/superpowers/specs/2026-11-18-readme-changelog-motor-pla-mestre.md). Si algú no executa tot.py, el check «generat» de la CI ho atrapa.
t, n = re.subn(r"\*\*Versió:\*\* \d+\.\d+\.\d+", f"**Versió:** {trobat.group(1)}", (arrel / "README.md").read_text())
if n != 1:
    sys.exit("ERROR: README.md ha de portar exactament un «**Versió:** X.Y.Z» a la capçalera")
(arrel / "README.md").write_text(t)
print(f"✓ versió {trobat.group(1)} al peu de la portada i dels mons, al tauler i a la capçalera del README")

# 4) versió publicada: una empremta del contingut (portada, sprites i mons, calculada amb el buit «__BN_VERSIO__» encara
#    sense omplir, perquè no depengui d'ella mateixa). Va a: cada pàgina (actualitza.js la compara amb versio.json en obrir-la
#    i, si no coincideixen, es recarrega sola), versio.json i el service worker (app instal·lable i sense connexió).
gsap_sw = [f"lib/gsap/{f}" for f in ["gsap.min.js", "MotionPathPlugin.min.js", "SplitText.min.js", "Physics2DPlugin.min.js", "CustomEase.min.js"]]
v_vis = hashlib.sha1((arrel / "assets" / "bonanota-visuals.js").read_bytes()).hexdigest()[:8]
fitxers_sw = ["./", "index.html", f"sprites.js?v={v_spr}", f"assets/bonanota-visuals.js?v={v_vis}", "assets/fonts/nunito-latin.woff2", "assets/fonts/press-start-2p-latin.woff2", "motor/mons.json", "manifest.webmanifest", "icones/icona-192.png", "icones/icona-512.png", "perfil/", "pares/", "suggeriments/", "jocs/arkanoid/"] + gsap_sw + [m["carpeta"] + "/" for m in mons]
pagines = ["index.html", "perfil/index.html", "pares/index.html", "suggeriments/index.html", "jocs/arkanoid/index.html"] + [m["carpeta"] + "/index.html" for m in mons]
h = hashlib.sha1()
for f in ["index.html", "sprites.js"] + pagines[1:]:
    h.update((arrel / f).read_bytes())
versio = h.hexdigest()[:10]
for f in pagines:
    t = (arrel / f).read_text()
    if t.count('VER="__BN_VERSIO__"') != 1:
        sys.exit(f"ERROR: {f} no porta l'actualització automàtica (motor/eines/actualitza.js)")
    (arrel / f).write_text(t.replace('VER="__BN_VERSIO__"', f'VER="{versio}"'))
(arrel / "versio.json").write_text(json.dumps({"v": versio}) + "\n")
sw = (d / "sw-plantilla.js").read_text().replace("__VERSIO__", versio).replace("__FITXERS__", json.dumps(fitxers_sw, ensure_ascii=False))
(arrel / "sw.js").write_text(sw)
print(f"✓ versió {versio}: pàgines, versio.json i sw.js")
