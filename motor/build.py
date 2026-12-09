#!/usr/bin/env python3
"""Bona Nota · estudi interactiu: plantilla + dades/<assig>.js -> ../<assig>/index.html
Ús: python3 build.py <dades> [carpeta]   ex.: python3 build.py socials sociales/t3-clima"""
import sys, re, pathlib
d = pathlib.Path(__file__).parent
assig = sys.argv[1]
plant = (d / "plantilla-estudi-interactiu.html").read_text()
dades = (d / "dades" / f"{assig}.js").read_text()
# eines compartides: una línia «//@inclou eines/<fitxer>.js» a les dades s'hi substitueix pel contingut del fitxer
dades = re.sub(r"^//@inclou (eines/[\w.-]+\.js)\s*$", lambda m: (d / m.group(1)).read_text(), dades, flags=re.M)
# la plantilla també pot incloure eines compartides (p. ex. eines/so-mobil.js, que també va a la portada)
plant = re.sub(r"^//@inclou (eines/[\w.-]+\.js)\s*$", lambda m: (d / m.group(1)).read_text(), plant, flags=re.M)
nom = re.search(r'nom:"([^"]+)"', dades).group(1)
curs = re.search(r'curs:"([^"]+)"', dades).group(1)
mt = re.search(r'tema:"([^"]+)"', dades.split("blocs:")[0])
tema = f" — {mt.group(1)}" if mt else ""
# llista de tots els mons (per sumar estrelles i enllaçar-los des de qualsevol món, dels més nous als més antics)
import json
mons = []
for m in reversed(json.loads((d / "mons.json").read_text())):
    src = (d / "dades" / f"{m['dades']}.js").read_text().split("const T=")[0]
    mid = re.search(r'\bid:"([^"]+)"', src).group(1)
    mc = re.search(r'\bclau:"([^"]+)"', src)
    item = {"id": mid, "clau": mc.group(1) if mc else "bn_" + mid, "ic": m["ic"], "materia": m["materia"],
            "titol": m["titol"], "url": "../../" + m["carpeta"] + "/"}
    if m.get("neix"):
        item["neix"] = m["neix"]
    mons.append(item)
mons_js = "const MONS=" + json.dumps(mons, ensure_ascii=False) + ";"
# identificadors estables de les preguntes (motor/qids.json) → const QIDS={tema:[números]}
from qids import ids_mon
_, qids, _p = ids_mon(d / "dades" / f"{assig}.js")
mons_js += "\nconst QIDS=" + json.dumps(qids, separators=(",", ":")) + ";"
# dificultat de cada pregunta (motor/dificultat.json → const QDIF={"tema/núm":3}); sense entrada vol dir 2 (normal). Issue #15.
_fd = d / "dificultat.json"
_dif = (json.loads(_fd.read_text()) if _fd.exists() else {}).get(assig, {})
_valids = {f"{t}/{n}" for t, ns in qids.items() for n in ns if n}
_dolents = sorted(k for k in _dif if k not in _valids)
assert not _dolents, f"motor/dificultat.json ({assig}): aquests ids no existeixen a motor/qids.json: {', '.join(_dolents)}"
assert all(v in (1, 2, 3) for v in _dif.values()), f"motor/dificultat.json ({assig}): la dificultat ha de ser 1, 2 o 3"
mons_js += "\nconst QDIF=" + json.dumps(_dif, separators=(",", ":")) + ";"
import hashlib
# exàmens reals opt-in (motor/examens/<assig>.json → const EXAMENS={...}|null); zero impacte als mons sense fitxer
_fex = d / "examens" / f"{assig}.json"
if _fex.exists():
    _ex = json.loads(_fex.read_text())
    mons_js += "\nconst EXAMENS=" + json.dumps(_ex, ensure_ascii=False, separators=(",", ":")) + ";"
    v_pdf = hashlib.sha1((d.parent / "assets" / "bonanota-examen-pdf.js").read_bytes()).hexdigest()[:8]
    v_ex = hashlib.sha1((d.parent / "assets" / "bonanota-examens.js").read_bytes()).hexdigest()[:8]
    ex_script = f'\n<script src="../../assets/bonanota-examen-pdf.js?v={v_pdf}"></script>\n<script src="../../assets/bonanota-examens.js?v={v_ex}"></script>'
else:
    mons_js += "\nconst EXAMENS=null;"
    ex_script = ""
# sprites.js (els avatars de la salutació) amb «?v=<empremta>», la mateixa que tot.py posa a la portada
v_spr = hashlib.sha1((d.parent / "sprites.js").read_bytes()).hexdigest()[:8]
# laboratori visual interactiu (opcional): només s'injecta si ASSIG.visual està definit a dades/<assig>.js
has_visual = bool(re.search(r'\bvisual\s*:\s*\{', dades.split("const T=")[0]))
if has_visual:
    v_vis = hashlib.sha1((d.parent / "assets" / "bonanota-visuals.js").read_bytes()).hexdigest()[:8]
    vis_script = f'\n<script src="../../assets/bonanota-visuals.js?v={v_vis}"></script>'
    vis_inici = '\n if(window.BonaNotaVisuals&&ASSIG.visual)h+=BonaNotaVisuals.cartaInici();'
    vis_fitxa = '${window.BonaNotaVisuals&&ASSIG.visual?BonaNotaVisuals.inlineTemaHtml(t):""}'
    vis_joc = ';if(window.BonaNotaVisuals&&ASSIG.visual)BonaNotaVisuals.insertaBotoJoc(j.id)'
    vis_init = (
        '\nif(window.BonaNotaVisuals&&ASSIG.visual){'
        'BonaNotaVisuals.init(Object.assign({'
        'getUserId:()=>{try{const u=new URLSearchParams(location.search).get("uid");if(u)return u}catch(e){}return(!MODE_TAST&&S&&S.nom)?S.nom:"anon"},'
        'getProfileState:()=>S,'
        'isDemoOrTast:()=>MODE_DEMO||MODE_TAST'
        '},ASSIG.visual));}'
    )
else:
    vis_script = vis_inici = vis_fitxa = vis_joc = vis_init = ""

html = (
    plant.replace("/*DADES*/", dades, 1)
    .replace("/*MONS*/", mons_js, 1)
    .replace("{{TITOL}}", f"{nom}{tema} · {curs} | Bona Nota")
    .replace("sprites.js?v=__SPR__", f"sprites.js?v={v_spr}")
    .replace("/*VISUAL_SCRIPT*/", vis_script, 1)
    .replace("/*EXAMEN_SCRIPT*/", ex_script, 1)
    .replace("/*VISUAL_INICI*/", vis_inici, 1)
    .replace("/*VISUAL_FITXA*/", vis_fitxa, 1)
    .replace("/*VISUAL_JOC*/", vis_joc, 1)
    .replace("/*VISUAL_INIT*/", vis_init, 1)
)
assert "{{" not in html and "/*DADES*/" not in html and "/*MONS*/" not in html and "__SPR__" not in html and "/*VISUAL_" not in html and "/*EXAMEN_" not in html
out = d.parent / (sys.argv[2] if len(sys.argv) > 2 else assig) / "index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print(out, len(html), "bytes")
