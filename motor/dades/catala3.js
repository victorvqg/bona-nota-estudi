const ASSIG={
 id:"catala3",
 nom:"Llengua Catalana", tema:"Unitat 3: El text dialogat, l'adjectiu i la coma", curs:"1r ESO", ic:"🗣️",
 color:["#1e1b4b","#4338ca","#818cf8"],
 peu:"Bona Nota · Català 1r ESO · Unitat 3: el text dialogat, les interjeccions, l'adjectiu i la coma",
 blocs:[
  {titol:"📖 La lectura i la veu dels personatges",n:3},
  {titol:"💬 El text i el diàleg",n:5},
  {titol:"🎨 L'adjectiu",n:4},
  {titol:"✏️ La coma",n:2}
 ],
 jocs:[
  // ==================== ✍️ FRASES AMB BUITS ====================
  {id:"fr-lectura-veu",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🎭",titol:"Reproduir la veu (directe i indirecte)",sub:"Les 4 maneres de fer parlar els personatges",col:"#ecfccb",
   enunciat:"🎭 Identifica el discurs o passa la frase a discurs indirecte",
   items:[
    {f:"Quan no hi ha narrador i els personatges parlen sols (com al teatre), és discurs directe ___.",ok:"lliure",no:["dirigit","indirecte","enllaçat"],per:{"dirigit":"El directe dirigit porta narrador i guions («—preguntà el nen»).","indirecte":"A l'indirecte el narrador explica el que han dit amb les seves paraules.","enllaçat":"No és cap de les quatre formes: és directe lliure."},clau:"no hi ha narrador",pista:"Al teatre, sense narrador.",ex:"Directe lliure = sense narrador, amb el nom del personatge davant (com al teatre)."},
    {f:"«—I te la van comprar, la nina? —preguntà el nen.» Aquí hi ha guions i narrador: és discurs directe ___.",ok:"dirigit",no:["lliure","indirecte","mut"],per:{"lliure":"El directe lliure és el del teatre, sense narrador.","indirecte":"A l'indirecte no hi ha guions ni paraules exactes.","mut":"No existeix cap discurs mut."},clau:"guions i narrador",pista:"Hi ha un narrador que diu qui parla.",ex:"Directe dirigit = paraules exactes amb guions + narrador que diu qui parla."},
    {f:"«El nen va preguntar a la nena si li havien comprat aquella nina.» És discurs ___.",r:["indirecte"],per:{"directe":"No hi ha guions ni paraules exactes: el narrador ho explica.","directe dirigit":"No hi ha guions: el narrador fa servir «va preguntar si…»."},pista:"El narrador explica el que van dir amb «va preguntar si…», sense guions.",ex:"Al discurs indirecte el narrador explica el que han dit amb <b>que</b> o <b>si</b>, sense guions."},
    {f:"Quan el narrador cedeix la veu al personatge i les seves paraules es colen barrejades dins la narració, és discurs ___.",ok:"indirecte lliure",no:["directe dirigit","directe lliure","oral"],per:{"directe dirigit":"El directe dirigit separa la veu amb guions.","directe lliure":"El directe lliure no té narrador (teatre).","oral":"Parlem d'una de les quatre formes de reproduir la veu en un text."},clau:"es colen barrejades",pista:"Té narrador, però la veu del personatge s'hi barreja sense guions.",ex:"Indirecte lliure = hi ha narrador, però deixa colar expressions del personatge dins del seu relat."},
    {f:"Pas a indirecte: «—Tinc un gosset de debò —va dir la nena.» → La nena va dir ___ ___ un gosset de debò.",ok:["que","tenia"],no:["si","tinc"],per:{"si":"«Si» es fa servir per a preguntes; aquí és una afirmació → «que».","tinc":"En passar a indirecte, el temps del verb va un pas enrere: tinc → tenia."},pista:"Afirmació → «que», i el present passa a imperfet.",ex:"De directe a indirecte: verb de dir + <b>que</b> + canvi de persona + verb un pas enrere (tinc → <b>tenia</b>)."},
    {f:"Pas a indirecte: «—Què feu, xafarders? —va preguntar l'avi, rient.» → L'avi, rient, els va preguntar què ___.",r:["feien"],per:{"feu":"El verb ha de canviar de persona i anar un pas enrere: feu → feien.","fan":"En passat («va preguntar»), el verb va un pas enrere: feien.","faran":"Ha d'anar un pas enrere en el temps, no en futur: feien."},pista:"Canvia «feu» a tercera persona plural i en passat (imperfet).",ex:"L'avi, rient, els va preguntar què <b>feien</b> (sense guions i amb el verb un pas enrere)."},
    {f:"Pas a indirecte: «—Què remeneu, tafaners? —va preguntar la iaia.» → La iaia els va preguntar què ___.",r:["remenaven"],per:{"remeneu":"Cal canviar la persona i el temps: remeneu → remenaven.","remenen":"Amb «va preguntar» (passat), el verb va un pas enrere: remenaven."},pista:"Passa «remeneu» a 3a persona plural d'imperfet.",ex:"La iaia els va preguntar què <b>remenaven</b>."},
    {f:"Pas a indirecte: «—Arribaré tard —va dir la mare.» → La mare va dir que ___ tard.",ok:"arribaria",no:["arribaré","arribo","vaig arribar"],per:{"arribaré":"En indirecte canvia la persona (jo → ella) i el temps (futur → condicional).","arribo":"No pot anar en present de 1a persona.","vaig arribar":"Canvia el sentit: encara no havia arribat."},pista:"De futur en 1a persona («arribaré») passa a condicional en 3a («…ia»).",ex:"En discurs indirecte: «Arribaré tard» → va dir que <b>arribaria</b> tard."},
    {f:"Pas a indirecte: «—Puc sortir? —va preguntar en Joan.» → En Joan va preguntar ___ ___ sortir.",ok:["si","podia"],no:["que","puc"],per:{"que":"Per a una pregunta de sí o no fem servir «si», no «que».","puc":"Cal canviar la persona i tirar el verb un pas enrere: puc → podia."},pista:"És una pregunta de sí o no: «si» + verb en passat.",ex:"En preguntes de sí o no: verb de dir + <b>si</b> + verb un pas enrere (puc → <b>podia</b>)."},
    {f:"A «Conversa al parc», el nen diu «Les nenes no són res»: aquesta frase deixa veure el ___ de la societat dels anys 60.",ok:"masclisme",no:["paisatge","esport","clima"],per:{"paisatge":"Aquesta frase no descriu cap paisatge del parc.","esport":"No parlen d'esports, sinó de desigualtats entre nens i nenes.","clima":"No parla del temps, sinó de com pensava la gent."},clau:"Les nenes no són res",pista:"Menysprear algú pel fet de ser nena o dona.",ex:"Les paraules del nen mostren el <b>masclisme</b> i les diferències socials dels anys 60."},
    {f:"Un botiguer que ven aliments i espècies és un ___.",r:["adroguer"],pista:"Surt al glossari de «Conversa al parc» i comença per «adro…».",ex:"<b>Adroguer</b> = botiguer d'aliments i espècies (i <i>vailet</i> és el català per a «mozalbete»)."},
    {mots:"Un detall cert no és el tema.",no:["sempre"],pista:"«El papà té un 1400» surt al text, però no n'és el tema.",ex:"Tema = el que passa + per què importa. Un detall cert d'una sola frase no és el tema."}
   ],
   final:"Lliure = teatre · Dirigit = guió + «va dir» · Indirecte = «va dir que/si…» · Indirecte lliure = veu colada dins del narrador."},

  {id:"fr-interjeccions",grup:"✍️ Frases amb buits",tipus:"frases",ic:"💥",titol:"Interjeccions i actituds",sub:"Expressives, apel·latives, de contacte i gestos",col:"#fef3c7",escoltaAbans:true,
   enunciat:"💥 Tria o escriu la interjecció que encaixa amb l'actitud i el gest",
   items:[
    {f:"—___, compte amb les fotos, que són molt velles! —el va renyar la Laia.",ok:"Ep",no:["Bah","Ecs","Xit"],per:{"Bah":"«Bah!» expressa indiferència (no m'importa), no pas advertir d'un perill.","Ecs":"«Ecs!» expressa fàstic.","Xit":"«Xit!» serveix per fer callar, no per advertir que vigilis."},clau:"compte",pista:"Vol advertir que vigili abans de fer malbé les fotos.",ex:"<b>Ep!</b> i <b>compte!</b> són interjeccions apel·latives per <b>advertir</b>."},
    {f:"—___, això són trastos —va dir en Pol, arronsant les espatlles—. Tant me fa.",ok:"Bah",no:["Visca","Ep","Enhorabona"],per:{"Visca":"«Visca!» expressa alegria, no indiferència.","Ep":"«Ep!» serveix per advertir, no per mostrar desinterès.","Enhorabona":"«Enhorabona!» serveix per felicitar."},clau:"arronsant les espatlles",pista:"Mostra indiferència: no li importa gens.",ex:"<b>Bah!</b> és una interjecció expressiva d'<b>indiferència</b>."},
    {f:"—A la fàbrica de dia i a l'orquestra a la nit? ___! —va exclamar l'Ona, bocabadada.",ok:"Déu-n'hi-do",no:["Xit","I ca","Elis, elis"],per:{"Xit":"«Xit!» serveix per fer callar.","I ca":"«I ca!» serveix per negar rotundament.","Elis, elis":"«Elis, elis!» serveix per fer burla."},clau:"bocabadada",pista:"Expressa que una cosa és més grossa del que s'espera.",ex:"<b>Déu-n'hi-do!</b> expressa que una cosa és <b>més del que s'espera</b>."},
    {f:"—___! Aquesta noia de la foto té la mateixa piga que la iaia!",ok:"Ves per on",no:["Sisplau","Muts i a la gàbia","Per molts anys"],per:{"Sisplau":"«Sisplau!» serveix per pregar o demanar un favor.","Muts i a la gàbia":"Serveix per fer callar tothom.","Per molts anys":"Serveix per felicitar per l'aniversari."},pista:"Mostra estranyesa en descobrir una coincidència inesperada.",ex:"<b>Ves per on!</b> és una interjecció expressiva d'<b>estranyesa</b>."},
    {f:"—Dius que la iaia cantava en una orquestra? ___! No m'ho crec pas!",ok:"Sí home, i un be negre",no:["Visca","Apa, som-hi","Entesos"],per:{"Visca":"«Visca!» expressa alegria, no incredulitat.","Apa, som-hi":"«Apa, som-hi!» serveix per animar a començar.","Entesos":"«Entesos?» serveix per demanar confirmació."},clau:"No m'ho crec",pista:"Expressa incredulitat: no s'ho creu gens.",ex:"<b>Sí home!</b> i <b>i un be negre!</b> són interjeccions de contacte d'<b>incredulitat</b>."},
    {f:"—Avi, avui no et deixem anar fins que ens ho expliquis tot, ___?",r:["entesos"],per:{"oi":"Aquí busca la forma que comença per «en…» per demanar acord: entesos?","bah":"«Bah!» mostra indiferència, no demana confirmació."},pista:"Demana confirmació o acord: «…sos?».",ex:"<b>Entesos?</b>, <b>no trobes?</b> i <b>oi?</b> serveixen per demanar <b>confirmació</b>."},
    {f:"—___! Que ara comença la pel·lícula i no se sent res!",ok:"Xit",no:["Bufa","Apa","Enhorabona"],per:{"Bufa":"«Bufa!» expressa sorpresa, no fa callar.","Apa":"«Apa!» serveix per animar a començar.","Enhorabona":"«Enhorabona!» serveix per felicitar."},clau:"no se sent res",pista:"Serveix per fer callar.",ex:"<b>Xit!</b> i <b>muts i a la gàbia!</b> són apel·latives per <b>fer callar</b>."},
    {f:"—Que has vingut a córrer mentre plou a bots i barrals? —diu l'Ona tocant-se el front amb el dit—: ___!",ok:"Tu estàs tocat del bolet",no:["Estic ben tip","Enhorabona","Muts i a la gàbia"],per:{"Estic ben tip":"Això ho diu qui ja ha menjat prou i es toca la panxa.","Enhorabona":"No el felicita: li sembla una bogeria.","Muts i a la gàbia":"No el vol fer callar."},clau:"tocant-se el front",pista:"El gest de tocar-se el front vol dir que fa una bogeria.",ex:"Cal mirar el gest i la situació: tocar-se el front + pluja forta → <b>Tu estàs tocat del bolet!</b>"},
    {f:"La Laia veu que en Pol s'ha acabat totes les galetes. Arrufa les celles i diu: «___»",ok:"Quina barra que té!",no:["De cap manera! Estic ben tip!","Per molts anys!","Valga'm Déu!"],per:{"De cap manera! Estic ben tip!":"«Estic ben tip» ho diu qui ja ha menjat i no té més gana.","Per molts anys!":"No el felicita: està molesta perquè s'ho ha menjat tot.","Valga'm Déu!":"«Valga'm Déu!» expressa esglai o ensurt."},clau:"Arrufa les celles",pista:"Troba que ha tingut molta cara d'acabar-se-ho tot.",ex:"Arrufar les celles perquè algú s'ha acabat tot el menjar → <b>Quina barra que té!</b>"},
    {f:"En Pol somriu, es toca la panxa i diu: «¿Que m'he quedat amb gana? De cap manera! ___»",ok:"Estic ben tip!",no:["Quina barra que té!","I un be negre!","Ecs!"],per:{"Quina barra que té!":"Això expressa indignació per un abús, no estar ple.","I un be negre!":"Això mostra incredulitat.","Ecs!":"«Ecs!» expressa fàstic."},clau:"es toca la panxa",pista:"Ha menjat molt i ja està ple.",ex:"Tocar-se la panxa i somriure → <b>De cap manera! Estic ben tip!</b>"},
    {f:"—No vols venir al parc? —___! Tinc massa feina.",ok:"I ca",no:["Som-hi","Visca","Oi"],per:{"Som-hi":"«Som-hi!» anima a anar-hi, just el contrari.","Visca":"«Visca!» expressa alegria.","Oi":"«Oi?» demana confirmació."},clau:"massa feina",pista:"Expressa negació rotunda (igual que «Ni parlar-ne!»).",ex:"<b>I ca!</b> i <b>ni parlar-ne!</b> expressen <b>negació</b> rotunda."},
    {f:"Algú arrufa el nas, es tapa la cara i diu «___!»: expressa fàstic.",r:["ecs"],per:{"visca":"«Visca!» és alegria; per al fàstic diem «Ecs!»","oh":"«Oh!!» és disgust; per al fàstic diem «Ecs!»"},pista:"Tres lletres que expressen fàstic.",ex:"Les 5 emocions bàsiques: alegria (Visca!), sorpresa (Òndia!), disgust (Oh!!), por (Ai, mare!) i fàstic (<b>Ecs!</b>)."}
   ],
   final:"Sento (expressives), mano (apel·latives), pregunto o responc (de contacte). I vigila: «doncs» no forma part de la interjecció!"},

  {id:"fr-connectors",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🧩",titol:"Propietats del text i connectors",sub:"Conseqüència, contrast, ordre i cohesió",col:"#dbeafe",
   enunciat:"🧩 Tria o escriu el connector o la propietat del text adequada",
   items:[
    {f:"Aquest any ha plogut molt poc; ___, els embassaments estan gairebé buits.",ok:"per tant",no:["malgrat tot","en canvi","tot i que"],per:{"malgrat tot":"«Malgrat tot» expressa contrast (una cosa en contra); aquí els embassaments buits són la conseqüència.","en canvi":"«En canvi» contraposa dues coses diferents, no indica conseqüència.","tot i que":"«Tot i que» introdueix un obstacle, no un resultat."},clau:"plogut molt poc",pista:"Que estiguin buits és el resultat lògic d'haver plogut poc.",ex:"<b>Per tant</b> o <b>en conseqüència</b> indiquen una <b>conseqüència</b>."},
    {f:"Ha plogut tota la setmana; ___, el camp de futbol està ple de bassals.",ok:"en conseqüència",no:["malgrat tot","ara bé","en canvi"],per:{"malgrat tot":"No hi ha cap contrast: els bassals són efecte de la pluja.","ara bé":"«Ara bé» oposa o matisa, no dona conseqüència.","en canvi":"«En canvi» contrasta dues idees oposades."},clau:"ple de bassals",pista:"Els bassals són efecte directe de la pluja.",ex:"Pluja → bassals = <b>conseqüència</b> (<b>en conseqüència</b> / <b>per tant</b>)."},
    {f:"A Groenlàndia cada vegada hi neva menys sovint; ___, cada vegada s'hi acumula menys neu.",ok:"en conseqüència",no:["malgrat tot","en canvi","ara bé"],per:{"malgrat tot":"Trampa clàssica! Nevar menys → menys neu és el que esperes, no un contrast.","en canvi":"No oposa dues idees contràries.","ara bé":"No contradiu l'anterior."},clau:"neva menys",pista:"Passa exactament el que esperes: causa → efecte.",ex:"Menys neu que cau → menys neu acumulada: <b>en conseqüència</b> (mai «malgrat tot»!)."},
    {f:"Estava molt cansat; ___, va acabar tots els exercicis abans de sopar.",ok:"malgrat tot",no:["per tant","en conseqüència","és a dir"],per:{"per tant":"Si estava cansat, l'esperable era parar; acabar-los va en contra → contrast.","en conseqüència":"Acabar tot estant cansat no és una conseqüència lògica, sinó un contrast.","és a dir":"«És a dir» serveix per aclarir o explicar."},clau:"molt cansat",pista:"Va en contra del que esperaries.",ex:"<b>Malgrat tot</b> expressa <b>oposició o contrast</b> (va en contra del que s'esperava)."},
    {f:"Al meu germà li encanta la muntanya; a mi, ___, m'agrada més la platja.",ok:"en canvi",no:["per tant","en resum","com ara"],per:{"per tant":"No és una conseqüència: són dos gustos diferents.","en resum":"«En resum» sintetitza al final.","com ara":"«Com ara» introdueix un exemple."},clau:"m'agrada més",pista:"Oposa o contrasta dos gustos diferents.",ex:"<b>En canvi</b> contraposa dues idees diferents."},
    {f:"Ha nevat tota la nit; ___, han tancat l'escola.",r:["per tant","en conseqüència"],per:{"malgrat tot":"Tancar l'escola és la conseqüència de la nevada, no un contrast.","en canvi":"No hi ha oposició entre les dues idees."},pista:"Tancar l'escola és el resultat de la nevada (dues paraules: «per…» o «en…»).",ex:"Nevades → escola tancada: <b>per tant</b> / <b>en conseqüència</b>."},
    {f:"Posar «malgrat tot» on caldria «per tant» és un error de ___.",ok:"cohesió",no:["coherència","adequació","vocatiu"],per:{"coherència":"Les dues idees tenen sentit; el que falla és el lligam (el connector).","adequació":"El registre i la situació estan bé; falla el connector.","vocatiu":"El vocatiu és un ús de la coma, no una propietat del text."},clau:"on caldria",pista:"La propietat que és la «cola» del text (connectors i referències).",ex:"Els connectors formen part de la <b>cohesió</b> gramatical: lliguen les parts del text."},
    {f:"Una notícia sobre un partit de futbol que a mig text parla de receptes de pastís falla en la ___.",ok:"coherència",no:["cohesió","adequació","puntuació"],per:{"cohesió":"Aquí no falla un connector, sinó que les idees no tenen relació amb el tema.","adequació":"El problema principal és que barra temes que no vénen al cas.","puntuació":"No és un error de signes de puntuació."},clau:"receptes de pastís",pista:"Falla el contingut: hi ha informació que no és rellevant per al tema.",ex:"La <b>coherència</b> exigeix que tota la informació sigui rellevant i ordenada sobre el tema."},
    {f:"Escriure un examen amb faltes volgudes i emojis com si fos un xat amb amics falla en l'___.",ok:"adequació",no:["cohesió","coherència","entonació"],per:{"cohesió":"No parlem de connectors, sinó d'ajustar-se a la situació comunicativa.","coherència":"Parlem del to i la situació (a qui escrius i per a què).","entonació":"L'entonació és del canal oral."},clau:"com si fos un xat",pista:"No s'ajusta a la situació ni al receptor (el professor).",ex:"L'<b>adequació</b> és ajustar el text al context: qui parla, a qui i per a què."},
    {f:"Per ordenar una explicació fem servir: ___, llegeix el text; ___, subratlla les preguntes; ___, repassa.",ok:["primer","tot seguit","en darrer lloc"],no:["malgrat tot","en resum"],per:{"malgrat tot":"«Malgrat tot» és de contrast, no d'ordre.","en resum":"«En resum» serveix per sintetitzar al final, no per numerar passos."},pista:"Tres connectors d'ordre: inici, mig i final.",ex:"Connectors per ordenar idees: <b>primer</b>, <b>tot seguit</b>, <b>en darrer lloc</b>."},
    {f:"Un text coherent i cohesionat, ___, un text ben fet, s'entén a la primera.",ok:"és a dir",no:["en canvi","per tant","malgrat tot"],per:{"en canvi":"No contraposa: aclareix el mateix amb altres paraules.","per tant":"No és una conseqüència, sinó una explicació.","malgrat tot":"No hi ha cap contrast."},pista:"Serveix per explicar o aclarir el que s'acaba de dir.",ex:"<b>És a dir</b> i <b>o sigui</b> serveixen per <b>explicar o aclarir</b>."},
    {mots:"La coherència és el contingut i la cohesió la cola.",no:["l'accent"],pista:"Truc per no confondre mai coherència i cohesió.",ex:"A-C-C: Adequat al context, Coherent (contingut/ordre), Cohesionat (cola: connectors i referències)."}
   ],
   final:"A-C-C: Adequat (context), Coherent (contingut) i Cohesionat (cola: connectors i referències)."},

  {id:"fr-text-dialeg",grup:"✍️ Frases amb buits",tipus:"frases",ic:"💬",titol:"Oral, escrit, gèneres i conversa",sub:"Canal, context, 4 gèneres i 5 parts",col:"#e0f2fe",
   enunciat:"💬 Completa les frases sobre el text oral, l'escrit i el diàleg",
   items:[
    {f:"El text oral és ___ (només el sents un cop), mentre que el text escrit és ___ (el pots rellegir).",ok:["efímer","durador"],no:["elaborat","silenciós"],per:{"elaborat":"Elaborat s'oposa a espontani, no a la durada.","silenciós":"Parlem de si dura en el temps o s'esvaeix."},clau:"només el sents un cop",pista:"Verba volant (les paraules volen), scripta manent (l'escrit es queda).",ex:"Canal oral = <b>efímer</b>; canal escrit = <b>durador</b>."},
    {f:"El text oral és ___ (improvisat, amb pauses), i el text escrit és ___ (planificat, amb puntuació).",ok:["espontani","elaborat"],no:["efímer","extralingüístic"],per:{"efímer":"Efímer fa referència a la durada, no a si s'improvisa o es planifica.","extralingüístic":"Extralingüístic parla del context, no de la preparació."},clau:"improvisat",pista:"Improvisat vs planificat.",ex:"El text oral és <b>espontani</b> i el text escrit és <b>elaborat</b>."},
    {f:"Quan en Marc assenyala la foto i diu «aquí, a la galta», el missatge depèn del context ___.",ok:"extralingüístic",no:["lingüístic","escrit","literari"],per:{"lingüístic":"El context lingüístic és propi del text escrit autònom.","escrit":"Aquesta frase només s'entén si veus el gest en persona.","literari":"No depèn de la literatura sinó del lloc i del gest."},clau:"assenyala",pista:"De fora de les paraules: el lloc, el moment i els gestos.",ex:"El text oral depèn del context <b>extralingüístic</b> (emissor i receptor són al mateix lloc)."},
    {f:"Les persones que prenen part en un diàleg i s'intercanvien els papers d'emissor i receptor són els ___.",r:["interlocutors"],per:{"narradors":"El narrador explica una història; qui parla en un diàleg són els interlocutors.","receptors":"No només escolten: fan d'emissor i receptor per torns."},pista:"Comença per «inter…» i acaba en «-tors».",ex:"Els <b>interlocutors</b> parlen per torns i s'intercanvien els papers d'emissor i receptor."},
    {f:"Un intercanvi espontani de missatges entre amics, sense que ningú el dirigeixi, és una ___.",r:["conversa"],per:{"entrevista":"A l'entrevista un periodista fa preguntes per publicar-les.","debat":"El debat té moderador i dos bàndols enfrontats."},pista:"El gènere dialogat més quotidià i espontani.",ex:"La <b>conversa</b> és espontània i ningú no la dirigeix."},
    {f:"Un periodista fa preguntes a una infermera per conèixer la seva feina i publicar-ho: és una ___.",r:["entrevista"],per:{"conversa":"Aquí un pregunta i l'altre respon per publicar-ho: és una entrevista.","col·loqui":"El col·loqui és un intercanvi d'opinions amb moderador després d'un acte."},pista:"Un pregunta i l'altre respon.",ex:"A l'<b>entrevista</b> un periodista o enquestador pregunta a una persona per publicar-ne les idees."},
    {f:"Després d'una pel·lícula, el públic intercanvia opinions amb un moderador: és un ___.",ok:"col·loqui",no:["debat","entrevista","conversa"],per:{"debat":"Al debat hi ha dos bàndols amb opinions contraposades sobre un tema polèmic.","entrevista":"A l'entrevista un periodista pregunta a una sola persona.","conversa":"La conversa no té moderador ni ve després d'un acte."},clau:"Després d'una pel·lícula",pista:"Ve després d'un acte o conferència, amb moderador.",ex:"<b>Col·loqui</b> = intercanvi d'opinions amb moderador després d'una conferència, pel·lícula o acte."},
    {f:"Dues persones a favor i dues en contra dels deures discuteixen amb un moderador: és un ___.",ok:"debat",no:["col·loqui","entrevista","conversa"],per:{"col·loqui":"El col·loqui no té dos bàndols contraposats: és un intercanvi obert després d'un acte.","entrevista":"A l'entrevista no hi ha dos bàndols enfrontats.","conversa":"La conversa és espontània i sense moderador."},clau:"a favor i dues en contra",pista:"Hi ha dos bàndols enfrontats i un moderador.",ex:"<b>Debat</b> = discussió ordenada amb moderador sobre un tema controvertit entre opinions contraposades."},
    {f:"«—Doncs quedem a les cinc, d'acord? —Perfecte!» Aquesta part de la conversa és la ___.",ok:"conclusió",no:["tancament","obertura","orientació"],per:{"tancament":"Trampa clàssica! Encara no es diuen adeu: arriben a un acord (conclusió).","obertura":"L'obertura és la salutació inicial («Hola!»).","orientació":"L'orientació presenta el tema al principi."},clau:"d'acord?",pista:"S'estan posant d'acord sobre el tema, però encara no marxen.",ex:"<b>Conclusió</b> = acord o desacord sobre el tema; <b>tancament</b> = comiat (adeu)."},
    {f:"«—Ara he d'anar a classe. Fins després! —Adeu!» Aquesta part de la conversa és el ___.",r:["tancament"],per:{"conclusió":"No s'estan posant d'acord sobre el tema: s'estan acomiadant (tancament).","desenvolupament":"La conversa ja s'acaba: és el tancament."},pista:"El comiat final de la conversa.",ex:"Quan es diuen adeu i s'acaba la conversa és el <b>tancament</b>."},
    {f:"Per introduir un tema nou en una conversa diem «Ah!, per ___…»; per reprendre'n un, «___ al que et deia…».",ok:["cert","Tornant"],no:["tant","Adeu"],per:{"tant":"«Per tant» és un connector de conseqüència.","Adeu":"«Adeu» serveix per tancar la conversa, no per reprendre un tema."},pista:"Expressions típiques per canviar o recuperar el fil.",ex:"Tema nou: <b>Ah!, per cert…</b> · Reprendre: <b>Tornant al que et deia…</b> · Precisar: <b>Volia dir que…</b>"},
    {mots:"Al debat hi ha dos bàndols contraposats.",no:["sempre"],pista:"És el que diferencia el debat del col·loqui.",ex:"Tots dos tenen moderador, però el debat enfronta opinions contraposades i el col·loqui ve després d'un acte."}
   ],
   final:"Recorda: Com En Cap Dia (4 gèneres) i obertura → orientació → desenvolupament → conclusió → tancament!"},

  {id:"fr-concordanca",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🧦",titol:"La concordança de l'adjectiu",sub:"Un nom, dos noms i darrere de ser/estar/semblar",col:"#dcfce7",
   enunciat:"🧦 Tria o escriu l'adjectiu amb la concordança correcta",
   items:[
    {f:"Ens han robat una joia i un rellotge molt ___.",ok:"valuosos",no:["valuoses","valuós","valuosa"],per:{"valuoses":"Hi ha un nom femení (joia) i un de masculí (rellotge) → masculí plural!","valuós":"Són dos objectes: ha d'anar en plural (valuosos).","valuosa":"Són dos objectes i un és masculí → masculí plural."},clau:"una joia i un rellotge",pista:"Un nom femení + un nom masculí = masculí plural.",ex:"Quan un adjectiu acompanya un nom femení i un de masculí, va en <b>masculí plural</b> (<b>valuosos</b>)."},
    {f:"Tinc una carpeta i un bolígraf ___.",r:["nous"],per:{"noves":"Hi ha una carpeta (f.) i un bolígraf (m.): masculí + femení = masculí plural (nous).","nou":"Són dues coses: ha d'anar en plural (nous)."},v:"nou",clau:"una carpeta i un bolígraf",pista:"Femení + masculí → masculí plural.",ex:"Una carpeta (f.) + un bolígraf (m.) → masculí plural: <b>nous</b>."},
    {f:"Voldria una bufanda i una gorra ___.",r:["vermelles"],per:{"vermell":"Són dues peces femenines: cal femení plural (vermelles).","vermells":"Tots dos noms són femenins (bufanda, gorra) → femení plural (vermelles)."},v:"vermell",clau:"una bufanda i una gorra",pista:"Dos noms femenins → femení plural.",ex:"Dos noms femenins (una bufanda i una gorra) → femení plural: <b>vermelles</b>."},
    {f:"Voldria uns pantalons i un jersei ___.",r:["verds"],per:{"verd":"Són dues peces: ha d'anar en plural (verds).","verdes":"Pantalons i jersei són masculins → masculí plural (verds)."},v:"verd",clau:"uns pantalons i un jersei",pista:"Dos noms masculins → masculí plural.",ex:"Dos noms masculins → masculí plural: <b>verds</b>."},
    {f:"Les paraules de l'Anna van ser ___.",ok:"desmesurades",no:["desmesurats","desmesurat","desmesurada"],per:{"desmesurats":"El subjecte és «les paraules» (femení plural) → desmesurades.","desmesurat":"Cal concordar en femení i plural amb «les paraules».","desmesurada":"«Les paraules» és plural: desmesurades."},clau:"Les paraules",pista:"Darrere de «ser», concorda amb el subjecte (les paraules).",ex:"Darrere de <b>ser, estar o semblar</b>, l'adjectiu concorda amb el subjecte: les paraules → <b>desmesurades</b>."},
    {f:"Aquesta acció és molt ___.",r:["lletja"],per:{"lleig":"«Aquesta acció» és femení singular → lletja.","lleja":"Compte amb l'ortografia! El femení de lleig porta -tj-: lletja."},v:"lleig",clau:"Aquesta acció",pista:"Concorda amb «aquesta acció» (f. sing.) i vigila el canvi -ig → -tja.",ex:"Darrere de «ser», concorda amb el subjecte (aquesta acció, f. sing.): <b>lletja</b>."},
    {f:"Felicitem les alumnes i els alumnes ___.",r:["seleccionats"],per:{"seleccionades":"Hi ha alumnes femenins i masculins → masculí plural (seleccionats).","seleccionat":"Són molts alumnes: plural (seleccionats)."},v:"seleccionat",clau:"les alumnes i els alumnes",pista:"Femení + masculí = masculí plural.",ex:"Amb un nom femení i un de masculí, l'adjectiu va en masculí plural: <b>seleccionats</b>."},
    {f:"Aquesta paraula sembla molt ___, però aquell nom sembla molt ___.",ok:["bonica","bonic"],no:["boniques","bonics"],per:{"boniques":"«Aquesta paraula» és singular → bonica.","bonics":"«Aquell nom» és singular → bonic."},clau:["Aquesta paraula","aquell nom"],pista:"Darrere de «semblar», concorda amb cada subjecte.",ex:"Aquesta paraula (f. sing.) → <b>bonica</b> · aquell nom (m. sing.) → <b>bonic</b>."},
    {f:"He trobat una clau i un barret ben ___.",ok:"antics",no:["antigues","antic","antiga"],per:{"antigues":"Clau (f.) + barret (m.) → masculí plural (antics).","antic":"Són dos objectes: plural (antics).","antiga":"Són dos objectes i un és masculí → antics."},clau:"una clau i un barret",pista:"Un femení i un masculí junts → masculí plural.",ex:"Femení + masculí → masculí plural: <b>antics</b>."},
    {f:"Si hi pots posar «molt» davant (molt tranquil, molt valent), la paraula és un ___.",ok:"adjectiu",no:["nom","verb","connector"],per:{"nom":"No podem dir «molt parc» ni «molt nena».","verb":"Els verbs es conjuguen (llegeixo, llegim), no van amb «molt» davant.","connector":"Els connectors lliguen oracions (per tant, en canvi)."},clau:"molt",pista:"La prova del «molt».",ex:"La prova del <b>«molt»</b> serveix per distingir l'<b>adjectiu</b> del nom i del verb."},
    {f:"Una paraula que accepta «un» o «una» al davant (un parc, una nena) és un ___, i una que es pot conjugar (llegeixo, llegim) és un ___.",ok:["nom","verb"],no:["adjectiu","vocatiu"],per:{"adjectiu":"Els adjectius passen la prova del «molt» i acompanyen un nom.","vocatiu":"El vocatiu és una funció dins la frase per cridar algú."},pista:"Prova del determinant vs conjugació.",ex:"Prova del determinant → <b>nom</b>; es pot conjugar → <b>verb</b>; accepta «molt» → <b>adjectiu</b>."},
    {mots:"Un masculí i un femení fan masculí plural.",no:["singular."],pista:"La regla d'or de la concordança amb dos noms.",ex:"Una joia i un rellotge molt <b>valuosos</b>: masculí + femení = masculí plural."}
   ],
   final:"Concordar és anar a joc: mira sempre el nom (o el subjecte darrere de ser/estar/semblar)!"},

  {id:"fr-formes-adj",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🔤",titol:"Canvis ortogràfics i invariables",sub:"poruga, lletja, capaces, fàcil, gegant",col:"#fef9c3",
   enunciat:"🔤 Escriu o tria la forma ben escrita de cada adjectiu",
   items:[
    {f:"Aquest gos és molt ___, i la seva germana és encara més ___.",ok:["manyac","manyaga"],no:["manyag","manyaca"],per:{"manyag":"Compte! En masculí acaba en -c (manyac), mai en -g!","manyaca":"La -c canvia a -g- al femení per mantenir el so: manyaga."},pista:"Masculí en -c, femení en -ga.",ex:"<b>manyac, manyaga, manyacs, manyagues</b> (mai «manyag» ni «manyaca»)."},
    {f:"Aquesta gossa és massa ___, però les seves germanes encara són més ___.",ok:["poruga","porugues"],no:["poruca","poruques"],per:{"poruca":"Poruc fa el femení amb -g-: poruga.","poruques":"El femení plural de poruc porta -gues: porugues."},pista:"Canvi ortogràfic -c → -ga / -gues.",ex:"<b>poruc, poruga, porucs, porugues</b>."},
    {f:"Aquelles sabates són molt ___.",r:["lletges"],per:{"lleges":"El femení de lleig porta -tj- / -tg-: lletja, lletges!","lleiges":"Cal canviar -ig per -tg- davant de e: lletges."},v:"lleig",pista:"Femení plural de «lleig»: porta -tg-!",ex:"<b>lleig, lletja, lleigs (o lletjos), lletges</b>."},
    {f:"El nen anava ___ per la platja, i les seves cosines també anaven ___.",ok:["descalç","descalces"],no:["descalçat","descalçes"],per:{"descalçat":"L'adjectiu és «descalç», no «descalçat».","descalçes":"Davant de e, la ç sempre es torna c: descalces!"},pista:"Davant de «e», la «ç» es torna «c»!",ex:"<b>descalç, descalça, descalços, descalces</b> (davant de e, sempre c!)."},
    {f:"Aquestes dones són molt ___ de resoldre el repte.",r:["capaces"],per:{"capaçes":"Mai «ç» davant de «e»! Davant de e la ç es torna c: capaces.","capaç":"«Aquestes dones» és femení plural: capaces."},v:"capaç",pista:"Compte amb la «ç» davant de «e»!",ex:"<b>capaç, capaç, capaços, capaces</b> (invariable en singular, variable en plural, amb c davant de e)."},
    {f:"Aquelles lleones semblaven molt ___.",r:["feroces"],per:{"feroçes":"Davant de «e», la «ç» es torna «c»: feroces!","feroç":"«Aquelles lleones» és plural: feroces."},v:"feroç",pista:"Mateixa regla que «capaces»: mai «çe».",ex:"<b>feroç, feroç, feroços, feroces</b>."},
    {f:"Aquesta tasca és molt ___ i la gossa és molt ___.",ok:["fàcil","dòcil"],no:["facil","docil"],per:{"facil":"Les paraules planes acabades en -il porten accent: fàcil!","docil":"Les paraules planes acabades en -il porten accent: dòcil!"},pista:"Vigila els accents de les paraules planes en -il!",ex:"<b>fàcil, dòcil, hàbil</b> són invariables en gènere i porten accent perquè són planes acabades en -il."},
    {f:"Al parc hi havia una tortuga ___ i unes fulles ___.",ok:["gegant","gegants"],no:["geganta","gegantes"],per:{"geganta":"«La geganta» és el nom (de la festa major); l'adjectiu és invariable: una tortuga gegant.","gegantes":"L'adjectiu «gegant» és invariable en gènere: unes fulles gegants."},clau:"una tortuga",pista:"El nom té femení (geganta), però l'adjectiu és invariable!",ex:"L'adjectiu <b>gegant</b> és invariable: una tortuga <b>gegant</b>, unes tortugues <b>gegants</b>."},
    {f:"La classe està molt ___ i les dues rectes són ___.",ok:["tranquil·la","paral·leles"],no:["tranquil","paral·lels"],per:{"tranquil":"«Tranquil» és una excepció dels acabats en consonant: sí que té femení (tranquil·la).","paral·lels":"«Paral·lel» té femení (paral·lela, paral·leles) i porta ela geminada."},pista:"Dues excepcions en consonant que SÍ que canvien (i porten l·l!).",ex:"<b>tranquil·la / tranquil·les</b> i <b>paral·lela / paral·leles</b> són excepcions variables."},
    {f:"La casa és ___ i porta una bufanda ___.",ok:["negra","pobra"],no:["negre","pobre"],per:{"negre":"«Negre» és una excepció dels acabats en -re: fa femení en -a (negra).","pobre":"«Pobre» és una excepció dels acabats en -re: fa femení en -a (pobra)."},pista:"Dues excepcions acabades en -re que SÍ que canvien a -a.",ex:"<b>pobre/pobra</b>, <b>negre/negra</b>, agre/agra, tendre/tendra i neutre/neutra són excepcions variables."},
    {f:"Aquella solució va ser del tot ___, i les mesures van resultar ___.",ok:["ineficaç","ineficaces"],no:["ineficas","ineficaçes"],per:{"ineficas":"S'escriu amb ç final: ineficaç.","ineficaçes":"Davant de e la ç es torna c: ineficaces."},pista:"Singular invariable en -ç; plural femení en -ces.",ex:"<b>ineficaç, ineficaç, ineficaços, ineficaces</b>."},
    {f:"Vam menjar ___ síndria i unes pomes molt ___.",ok:["mitja","grosses"],no:["mija","groses"],per:{"mija":"Mig fa el femení amb -tj-: mitja!","groses":"Gros dobla la s en femení: grossa, grosses."},pista:"Canvis -ig → -tj- i -s → -ss-.",ex:"<b>mig, mitja, mitjos, mitges</b> · <b>gros, grossa, grossos, grosses</b>."}
   ],
   final:"Vigila els 4 grans paranys: poruc→poruga, lleig→lletja, capaç→capaces (mai çe!) i fàcil/dòcil amb accent!"},

  {id:"fr-comes",grup:"✍️ Frases amb buits",tipus:"frases",ic:"✏️",titol:"Els 8 usos de la coma i on no va mai",sub:"Vocatiu, incís, connector, però i subjecte-verb",col:"#fee2e2",
   enunciat:"✏️ Tria l'ús correcte o el lloc exacte de la coma",
   items:[
    {f:"«Sandra, em pots dir quin dia és?» Aquí la coma separa un ___.",ok:"vocatiu",no:["incís","connector","circumstancial"],per:{"incís":"Un incís és una explicació intercalada enmig de l'oració, entre dues comes.","connector":"«Sandra» és el nom de la persona a qui cridem, no un connector.","circumstancial":"Un circumstancial indica temps, lloc o condició al davant."},clau:"Sandra",pista:"És el nom de la persona a qui cridem l'atenció.",ex:"<b>Vocatiu</b> = nom amb què cridem l'atenció d'algú (<i>Sandra, …</i> · <i>Escolteu, nois, …</i>)."},
    {f:"«El ciríl·lic, l'alfabet de les llengües eslaves, té 33 lletres.» Les dues comes tanquen un ___.",ok:"incís",no:["vocatiu","verb sobreentès","sèrie"],per:{"vocatiu":"No estem cridant ningú: estem afegint una explicació.","verb sobreentès":"No s'ha omès cap verb.","sèrie":"No és una enumeració d'elements."},clau:"l'alfabet de les llengües eslaves",pista:"És una explicació intercalada enmig de la frase, entre dues comes.",ex:"<b>Incís</b> = explicació enmig de l'oració, sempre amb dues comes (una obre i una tanca)."},
    {f:"«Abans de començar, deixeu-me presentar els músics.» La coma separa un ___.",ok:"circumstancial",no:["vocatiu","connector","adversativa"],per:{"vocatiu":"No crida cap persona pel nom.","connector":"«Abans de començar» indica quan passa (temps), no és un connector com «per tant».","adversativa":"No hi ha «però» ni «sinó que»."},clau:"Abans de començar",pista:"Un complement de temps, lloc o condició posat al davant.",ex:"<b>Circumstancial</b> = complement de temps, lloc o condició desplaçat al davant."},
    {f:"«Han acabat el pont nou; per tant, ja no passarem pel vell.» La coma darrere de «per tant» és d'un ___.",r:["connector"],per:{"vocatiu":"«Per tant» no és el nom de ningú: és un connector.","incís":"«Per tant» lliga dues oracions: és l'ús de connector."},clau:"per tant",pista:"Paraula que lliga dues oracions (per tant, en canvi…).",ex:"Els <b>connectors</b> entre oracions porten coma darrere: <i>per tant,</i> · <i>en canvi,</i>."},
    {f:"«La paraula veí s'escriu amb accent i la paraula veïna, amb dièresi.» Aquí la coma marca un ___.",ok:"verb sobreentès",no:["incís","vocatiu","element conegut"],per:{"incís":"Només hi ha una coma i ocupa el lloc de «s'escriu».","vocatiu":"No s'adreça a ningú pel nom.","element conegut":"Aquí la coma substitueix el verb «s'escriu» que no es repeteix."},clau:"veïna,",pista:"La coma ocupa el lloc de «s'escriu», que no es repeteix.",ex:"<b>Verb sobreentès</b> = la coma substitueix el verb que ja ha sortit abans."},
    {f:"«Aquest jersei, no el fiquis mai a la rentadora.» Posar el tema al marge es diu ___.",ok:"element conegut",no:["sèrie","vocatiu","adversativa"],per:{"sèrie":"No enumera diversos elements.","vocatiu":"No parlem amb el jersei: el posem com a tema al davant.","adversativa":"No hi ha cap «però»."},clau:"Aquest jersei",pista:"El tema del qual parlem, posat al principi al marge.",ex:"<b>Element conegut</b> = el tema, desplaçat al marge de l'oració."},
    {f:"«Heu de dur una carpeta, unes tisores, un regle i un bolígraf.» Aquest ús de la coma és de ___.",r:["sèrie"],per:{"incís":"No és una explicació intercalada, sinó una enumeració.","connector":"No és un connector, sinó una llista d'elements."},pista:"Una enumeració d'elements (cinc lletres, amb accent obert).",ex:"<b>Sèrie</b> = enumeració d'elements separats per comes (i davant de l'últim, «i»)."},
    {f:"Tria la frase ben puntuada amb «però»: ___",ok:"M'agradaria venir, però avui no puc.",no:["M'agradaria venir però, avui no puc.","M'agradaria venir, però, avui no puc.","M'agradaria, venir però avui no puc."],per:{"M'agradaria venir però, avui no puc.":"La coma va DAVANT de «però», mai darrere!","M'agradaria venir, però, avui no puc.":"No es posa coma darrere de «però».","M'agradaria, venir però avui no puc.":"No es separa el verb i falta la coma davant de «però»."},pista:"Amb «però», la coma va DAVANT, mai darrere.",ex:"Coordinació <b>adversativa</b>: la coma va sempre <b>davant</b> de <i>però</i>."},
    {f:"Tria la frase correcta (recorda on no va mai la coma): ___",ok:"La directora li ha encarregat una feina delicada.",no:["La directora, li ha encarregat una feina delicada.","La directora li ha encarregat, una feina delicada.","La, directora li ha encarregat una feina delicada."],per:{"La directora, li ha encarregat una feina delicada.":"Mai una coma entre el subjecte (la directora) i el verb!","La directora li ha encarregat, una feina delicada.":"No es talla el verb del seu complement directe.","La, directora li ha encarregat una feina delicada.":"Mai no se separa l'article del nom."},pista:"Subjecte i verb són inseparables!",ex:"No s'escriu <b>mai</b> una coma entre el subjecte (<i>La directora</i>) i el verb (<i>ha encarregat</i>)."},
    {f:"Tria la frase correcta amb un incís entre el subjecte i el verb: ___",ok:"Els ocells, quan es fa fosc, s'ajoquen a les branques.",no:["Els ocells, quan es fa fosc s'ajoquen a les branques.","Els ocells quan es fa fosc, s'ajoquen a les branques.","Els ocells, quan es fa fosc, s'ajoquen, a les branques."],per:{"Els ocells, quan es fa fosc s'ajoquen a les branques.":"Has obert l'incís però no l'has tancat! Queda una sola coma entre subjecte i verb.","Els ocells quan es fa fosc, s'ajoquen a les branques.":"Falta la coma per obrir l'incís darrere d'«Els ocells».","Els ocells, quan es fa fosc, s'ajoquen, a les branques.":"Sobra la coma darrere del verb «s'ajoquen»."},pista:"Un incís sempre té DUES comes: una obre i una tanca.",ex:"Si hi ha un <b>incís</b> entre subjecte i verb, s'obre i es tanca amb dues comes: <i>Els ocells, quan es fa fosc, s'ajoquen</i>."},
    {f:"Tria la frase ben escrita: ___",ok:"El germà gran de la Carla juga a bàsquet.",no:["El germà gran de la Carla, juga a bàsquet.","El germà gran, de la Carla juga a bàsquet.","El germà gran de la Carla juga, a bàsquet."],per:{"El germà gran de la Carla, juga a bàsquet.":"Encara que el subjecte sigui llarg, mai coma entre subjecte i verb!","El germà gran, de la Carla juga a bàsquet.":"No es talla el subjecte per la meitat.","El germà gran de la Carla juga, a bàsquet.":"No es separa el verb del seu complement."},pista:"Encara que el subjecte sigui llarg, no el separis del verb!",ex:"Mai coma entre el subjecte (<i>El germà gran de la Carla</i>) i el verb (<i>juga</i>)."},
    {mots:"No posis mai coma entre subjecte i verb.",no:["sempre"],pista:"La regla d'or que salva més punts a l'examen.",ex:"Subjecte i verb són inseparables: entre ells, mai una coma sola!"}
   ],
   final:"VSICCAEV per als 8 usos · i recorda sempre: mai coma entre subjecte i verb, i la coma va DAVANT de «però»!"},

  {id:"fr-textos-coma",grup:"✍️ Frases amb buits",tipus:"frases",ic:"📝",titol:"Puntua textos sencers amb comes",sub:"Textos reals com els de l'examen (posa coma o res)",col:"#fee2e2",n:6,
   enunciat:"📝 Posa la coma (,) on toca o «—» (sense coma) on estigui prohibida",
   items:[
    {f:"Marta___ saps què va passar ahir? L'avi___ el meu avi de Calaf___ va trobar unes fotos velles. Després de sopar___ ens les va ensenyar.",ok:[",",",",",",","],no:["—",";"],pista:"Vocatiu (Marta) + incís amb dues comes (el meu avi de Calaf) + circumstancial al davant.",ex:"<b>Marta,</b> (vocatiu) · <b>L'avi, el meu avi de Calaf,</b> (incís, 2 comes) · <b>Després de sopar,</b> (circumstancial)."},
    {f:"Jan___ has vist el meu mòbil? La Carla___ la meva germana gran___ el buscava ahir. Abans d'anar a dormir___ l'ha trobat a la nevera!",ok:[",",",",",",","],no:["—",":"],pista:"Vocatiu + incís (dues comes) + circumstancial al davant.",ex:"<b>Jan,</b> (vocatiu) · <b>La Carla, la meva germana gran,</b> (incís) · <b>Abans d'anar a dormir,</b> (circumstancial)."},
    {f:"La directora___ li ha encarregat una feina delicada___ però ella___ que és molt hàbil___ la farà de seguida.",ok:["—",",",",",","],no:[";"],pista:"Vigila el primer buit: entre subjecte i verb NO hi va coma!",ex:"<b>La directora</b> (sense coma!) · <b>, però</b> (davant de però) · <b>, que és molt hàbil,</b> (incís)."},
    {f:"Plovia molt; per tant___ vam suspendre l'excursió. En Pol___ volia sortir igualment___ però___ no el vam deixar.",ok:[",","—",",","—"],no:[";"],pista:"Darrere del connector sí · entre subjecte i verb no · davant de «però» sí, darrere de «però» no!",ex:"<b>per tant,</b> (connector) · <b>En Pol volia</b> (subjecte-verb sense coma) · <b>, però no</b> (coma només davant)."},
    {f:"Escolta___ Pau___ aquest llibre___ el meu preferit___ és d'aventures.",ok:[",",",",",",","],no:["—",":"],pista:"Vocatiu (Pau, entre comes) + incís (el meu preferit, entre comes).",ex:"<b>Escolta, Pau,</b> (vocatiu enmig) · <b>, el meu preferit,</b> (incís amb dues comes)."},
    {f:"N'hi havia fotos del poble___ de la verema___ de la cursa i de la bicicleta. Els ocells___ quan es fa fosc___ s'ajoquen.",ok:[",",",",",",","],no:["—",";"],pista:"Sèrie (enumeració) + incís que s'obre i es tanca.",ex:"<b>del poble, de la verema, de la cursa i…</b> (sèrie) · <b>Els ocells, quan es fa fosc, s'ajoquen</b> (incís)."},
    {f:"Estava cansat; en canvi___ la seva germana___ volia continuar. No va estudiar gaire___ però___ va aprovar.",ok:[",","—",",","—"],no:[";"],pista:"Connector (sí) · subjecte-verb (no) · davant de «però» (sí) · darrere de «però» (no).",ex:"<b>en canvi,</b> · <b>la seva germana volia</b> (sense coma!) · <b>, però va aprovar</b>."},
    {f:"Els alumnes de primer___ han guanyat el concurs. La paraula veí s'escriu amb accent i la paraula veïna___ amb dièresi.",ok:["—",","],no:[";",":"],pista:"Primer buit: subjecte i verb! Segon buit: verb sobreentès.",ex:"<b>Els alumnes de primer han guanyat</b> (mai coma entre subjecte i verb) · <b>veïna, amb dièresi</b> (verb sobreentès)."}
   ],
   final:"Comprova sempre dues coses abans de lliurar: cap coma entre subjecte i verb, i tots els incisos oberts i tancats!"},

  // ==================== 📖 LECTURA, VEU I INTERJECCIONS ====================
  {id:"discursos",grup:"📖 Lectura i veu",tipus:"parelles",ic:"🎭",titol:"Les 4 maneres de reproduir la veu",sub:"Uneix cada discurs amb la seva pista i exemple",col:"#ecfccb",
   enunciat:"🎭 Uneix cada discurs amb l'exemple o pista que li correspon",instr:"Toca un discurs a l'esquerra i després la seva pista a la dreta.",
   pars:[
    ["Directe lliure","Teatre, sense narrador: «NEN: I te la van comprar?»"],
    ["Directe dirigit","Guions + narrador: «—Tinc gana —va dir el nen.»"],
    ["Indirecte","El narrador explica sense guions: «Va dir que tenia gana.»"],
    ["Indirecte lliure","Narrador que cedeix la veu barrejada: «I la nena exclama i ara!»"]
   ],
   final:"Lliure = teatre · Dirigit = guió + «va dir» · Indirecte = «va dir que/si…» · Indirecte lliure = veu colada dins del narrador."},

  {id:"clf-interj",grup:"📖 Lectura i veu",tipus:"classifica",ic:"💥",titol:"Expressiva, apel·lativa o de contacte?",sub:"Les tres classes d'interjeccions",col:"#fef3c7",
   enunciat:"💥 Classifica cada interjecció segons el que fa",instr:"Recorda el truc: Sento (expressives), Mano (apel·latives), Pregunto o responc (de contacte).",
   caixes:[["ex","😮 Expressiva (com em sento)"],["ap","👉 Apel·lativa (què vull que facis)"],["co","🤝 De contacte (què vull que responguis)"]],
   items:[
    ["Bah! (indiferència)","ex"],
    ["Bufa! / Mosca! (sorpresa)","ex"],
    ["Ves per on! (estranyesa)","ex"],
    ["Déu-n'hi-do! (més del que s'espera)","ex"],
    ["Valga'm Déu! (esglai)","ex"],
    ["Apa! / Som-hi! (iniciar, incitar)","ap"],
    ["Xit! / Muts i a la gàbia! (fer callar)","ap"],
    ["Ep! / Compte! (advertir)","ap"],
    ["Sisplau! / Vinga! (pregar)","ap"],
    ["Enhorabona! / Per molts anys! (felicitació)","co"],
    ["I ca! / Ni parlar-ne! (negació)","co"],
    ["Sí home! / I un be negre! (incredulitat)","co"],
    ["Entesos? / Oi? (confirmació)","co"]
   ],
   final:"Sento = expressives · Mano = apel·latives · Pregunto o responc = de contacte."},

  // ==================== 💬 EL TEXT I EL DIÀLEG ====================
  {id:"par-connectors",grup:"💬 El text i el diàleg",tipus:"parelles",ic:"🔗",titol:"Per a què serveix cada connector?",sub:"Els 8 grups de connectors textuals",col:"#dbeafe",
   enunciat:"🔗 Uneix cada grup de connectors amb la seva funció",instr:"Toca els connectors a l'esquerra i la seva funció a la dreta.",
   pars:[
    ["per tant, en conseqüència","Dir una conseqüència"],
    ["malgrat tot, tot i que, ara bé, en canvi","Oposar o contrastar"],
    ["així mateix","Afegir una idea"],
    ["primer, tot seguit, en darrer lloc","Ordenar les idees"],
    ["és a dir, o sigui","Explicar o aclarir"],
    ["per exemple, com ara","Posar un exemple o detall"],
    ["en resum, globalment","Resumir"],
    ["pel que fa a, quant a","Tornar a un tema ja dit"]
   ],
   final:"No confonguis mai conseqüència (per tant / en conseqüència) amb contrast (malgrat tot / en canvi)!"},

  {id:"clf-oralescrit",grup:"💬 El text i el diàleg",tipus:"classifica",ic:"🗣️",titol:"Text oral o text escrit?",sub:"Les 4 grans diferències de canal",col:"#e0f2fe",
   enunciat:"🗣️ Aquest tret és del canal oral o del canal escrit?",instr:"Toca cada tret i porta'l a la seva caixa.",
   caixes:[["o","🗣️ Canal oral"],["e","📄 Canal escrit"]],
   items:[
    ["Efímer (verba volant): només el sents una vegada","o"],
    ["Espontani, improvisat, amb pauses i vacil·lacions","o"],
    ["Signes no verbals abundants: mirada, gestos, to de veu","o"],
    ["Context extralingüístic: «Posa-ho aquí» assenyalant","o"],
    ["Frases curtes, inacabades, interjeccions i tics","o"],
    ["Durador (scripta manent): el pots rellegir","e"],
    ["Elaborat i planificat, amb signes de puntuació","e"],
    ["Signes no verbals escassos: subratllats, esquemes, símbols","e"],
    ["Context lingüístic: el text és autònom","e"],
    ["Frases més llargues i precises","e"]
   ],
   final:"Verba volant, scripta manent: les paraules volen, l'escrit es queda. I a l'examen compara sempre els DOS costats!"},

  {id:"par-emocions",grup:"💬 El text i el diàleg",tipus:"parelles",ic:"😮",titol:"Emocions i llenguatge no verbal",sub:"Gestos, expressions i interjeccions",col:"#cffafe",
   enunciat:"😮 Uneix cada emoció o situació amb l'expressió que hi encaixa",instr:"Toca l'emoció a l'esquerra i la seva expressió a la dreta.",
   pars:[
    ["Alegria (somriure i braços amunt)","Visca!"],
    ["Sorpresa (ulls ben oberts)","Òndia!"],
    ["Disgust (cara llarga)","Oh!!"],
    ["Por (ensurt)","Ai, mare!"],
    ["Fàstic (arrufar el nas i tapar-se)","Ecs!"],
    ["Indignació per un abús (arrufar les celles)","Quina barra que té!"]
   ],
   final:"En un diàleg, la cara també parla: gest + to + paraula = missatge complet."},

  {id:"clf-generes",grup:"💬 El text i el diàleg",tipus:"classifica",ic:"🎙️",titol:"Quin dels 4 gèneres dialogats és?",sub:"Conversa, entrevista, col·loqui i debat",col:"#e0e7ff",
   enunciat:"🎙️ Classifica cada situació en el gènere dialogat que toca",instr:"Recorda: Com En Cap Dia (Conversa, Entrevista, Col·loqui, Debat).",
   caixes:[["cv","💬 Conversa"],["en","🎤 Entrevista"],["cl","🎭 Col·loqui"],["db","⚖️ Debat"]],
   items:[
    ["Dos amics xerren al pati sobre el cap de setmana","cv"],
    ["Una filla demana permís a la mare a la cuina","cv"],
    ["Dues veïnes comenten el temps a l'ascensor","cv"],
    ["Un periodista pregunta a una infermera sobre la seva feina","en"],
    ["Una revista fa preguntes a un escriptor per publicar-les","en"],
    ["Un enquestador pregunta a la gent què opina del transport","en"],
    ["Després d'una pel·lícula, el públic opina amb un moderador","cl"],
    ["En acabar una conferència, els assistents pregunten i comenten","cl"],
    ["Després d'una obra de teatre, els actors xerrar amb el públic guiats per un moderador","cl"],
    ["Dos equips a favor i en contra dels deures discuteixen amb moderador","db"],
    ["Polítics amb opinions contraposades discuteixen un tema polèmic","db"],
    ["Alumnes en dos bàndols enfrontats defensen si cal dur mòbil a l'institut","db"]
   ],
   final:"El debat té dos bàndols contraposats; el col·loqui ve després d'un acte; l'entrevista publica respostes; la conversa és lliure."},

  {id:"ord-conversa",grup:"💬 El text i el diàleg",tipus:"ordena",ic:"🪜",titol:"Les 5 parts de la conversa",sub:"Ordena la conversa de principi a fi",col:"#ede9fe",
   enunciat:"🪜 Ordena les 5 parts d'una conversa espontània",instr:"Toca les parts en ordre, <b>de la primera (1) a l'última (5)</b>.",
   items:[
    ["1 · Obertura","—Hola, Laia! —Ei, Pol! Quina veu de son! (salutació inicial)","#dcfce7"],
    ["2 · Orientació","—És que estic preocupat. —Per què? —Per l'examen de català. (el tema)","#e0f2fe"],
    ["3 · Desenvolupament","—No entenc les comes. —Però si són fàcils! Sempre en poso entre subjecte i verb.","#fef9c3"],
    ["4 · Conclusió","—Doncs demà les repassem junts, d'acord? —D'acord, gràcies! (acord o desacord)","#ffedd5"],
    ["5 · Tancament","—Me'n vaig a sopar. Adeu! —Adeu, fins demà! (comiat final)","#ede9fe"]
   ],
   final:"Com una visita: truco (obertura), dic per què vinc (orientació), parlem (desenvolupament), acordem (conclusió), adeu (tancament)."},

  // ==================== 🎨 L'ADJECTIU ====================
  {id:"mc-adj",grup:"🎨 L'adjectiu",tipus:"custom",fn:"jocMarca",prova:"jocMarcaProva",ic:"🖍️",titol:"Pinta noms, adjectius i verbs",sub:"Repàs de base amb la prova del «molt»",col:"#dcfce7",
   enunciat:"🖍️ Pinta els noms, els adjectius i els verbs (les altres paraules no es pinten)",
   cats:[["N","Nom","#93c5fd"],["A","Adjectiu","#fde68a"],["V","Verb","#bbf7d0"]],
   items:[
    {t:"La gata manyaga dorm al sofà",m:"-NAV-N",ex:"<b>gata</b> i <b>sofà</b> són noms; <b>manyaga</b> és adjectiu (molt manyaga); <b>dorm</b> és verb."},
    {t:"Aquell noi valent llegeix llibres antics",m:"-NAVN A".replace(" ",""),ex:"<b>noi</b> i <b>llibres</b> són noms; <b>valent</b> i <b>antics</b> són adjectius; <b>llegeix</b> és verb."},
    {t:"Una tortuga gegant camina pel parc",m:"-NAV-N",ex:"<b>tortuga</b> i <b>parc</b> són noms; <b>gegant</b> és adjectiu invariable; <b>camina</b> és verb."},
    {t:"El gos poruc corre ràpid",m:"-NAV-",ex:"<b>gos</b> és nom, <b>poruc</b> és adjectiu (molt poruc) i <b>corre</b> és verb."},
    {t:"Aquesta tasca fàcil sembla divertida",m:"-NAVA",ex:"<b>tasca</b> és nom; <b>fàcil</b> i <b>divertida</b> són adjectius; <b>sembla</b> és verb."},
    {t:"La directora escolta paraules amables",m:"-NVNA",ex:"<b>directora</b> i <b>paraules</b> són noms; <b>escolta</b> és verb; <b>amables</b> és adjectiu."},
    {t:"Els nens tranquils juguen al pati",m:"-NAV-N",ex:"<b>nens</b> i <b>pati</b> són noms; <b>tranquils</b> és adjectiu; <b>juguen</b> és verb."},
    {t:"Un rellotge valuós brilla molt",m:"-NAV-",ex:"<b>rellotge</b> és nom, <b>valuós</b> és adjectiu i <b>brilla</b> és verb."}
   ],
   final:"Prova del «molt» → adjectiu · prova del determinant (un/una) → nom · es pot conjugar → verb!"},

  {id:"clf-invariables",grup:"🎨 L'adjectiu",tipus:"classifica",ic:"🛡️",titol:"Variable o invariable en femení singular?",sub:"Trampes dels acabats en consonant, -e, -a i -ç",col:"#ffedd5",
   enunciat:"🛡️ Canvia al femení singular o es queda igual?",instr:"Vigila les excepcions: tranquil/tranquil·la, pobre/pobra, negre/negra, i gegant!",
   caixes:[["inv","🛡️ Invariable (igual en m. i f. sing.)"],["var","🔄 Variable (canvia en femení sing.)"]],
   items:[
    ["fàcil (una tasca fàcil)","inv"],
    ["actual (una bicicleta actual)","inv"],
    ["capaç (una noia capaç)","inv"],
    ["feroç (una lleona feroç)","inv"],
    ["gegant (una tortuga gegant)","inv"],
    ["alegre (una música alegre)","inv"],
    ["agrícola (una zona agrícola)","inv"],
    ["tranquil (tranquil·la)","var"],
    ["paral·lel (paral·lela)","var"],
    ["valent (valenta)","var"],
    ["pobre (pobra)","var"],
    ["negre (negra)","var"],
    ["descalç (descalça)","var"],
    ["poruc (poruga)","var"]
   ],
   final:"Invariables: consonant (tret de tranquil, paral·lel, valent, calent…), -e/-re (tret de pobre, negre, tendre…), -a, -ç en singular i gegant!"},

  // ==================== ✏️ LA COMA I TRAMPES ====================
  {id:"mc-coma",grup:"✏️ La coma",tipus:"custom",fn:"jocMarca",prova:"jocMarcaProva",ic:"🖍️",titol:"Pinta vocatius, incisos i connectors",sub:"Detecta les peces que demanen coma",col:"#fee2e2",
   enunciat:"🖍️ Pinta el vocatiu, l'incís o el connector de cada frase",
   cats:[["V","Vocatiu","#fde68a"],["I","Incís","#bfdbfe"],["C","Connector","#fbcfe8"]],
   items:[
    {t:"Sandra, em pots dir quin dia és?",m:"V------",ex:"<b>Sandra</b> és el <b>vocatiu</b>: el nom amb què cridem l'atenció d'algú."},
    {t:"La Carla, la meva germana, estudia música",m:"--III--",ex:"<b>la meva germana</b> és un <b>incís</b>: explicació intercalada entre dues comes."},
    {t:"Plovia molt; per tant, vam quedar-nos dins",m:"--CC---",ex:"<b>per tant,</b> és un <b>connector</b> de conseqüència i porta coma darrere."},
    {t:"Escolteu, nois, avui farem un debat",m:"-V----",ex:"<b>nois</b> és un <b>vocatiu</b> enmig de la frase (va entre dues comes)."},
    {t:"Estava cansat; en canvi, va voler continuar",m:"--CC---",ex:"<b>en canvi,</b> és un <b>connector</b> de contrast seguit de coma."},
    {t:"Aquest llibre, el meu preferit, és genial",m:"--III--",ex:"<b>el meu preferit</b> és un <b>incís</b> que s'obre i es tanca amb dues comes."},
    {t:"Marta, aquest mapa, molt antic, sembla màgic",m:"V--II--",ex:"<b>Marta</b> és vocatiu i <b>molt antic</b> és un incís."},
    {t:"Jan, hem acabat; en conseqüència, podem sortir",m:"V--CC--",ex:"<b>Jan</b> és vocatiu i <b>en conseqüència</b> és connector."}
   ],
   final:"Vocatiu = a qui parles · Incís = explicació entre dues comes · Connector = enllaç seguit de coma."},

  {id:"err-cat3",grup:"✏️ La coma",tipus:"error",ic:"🔍",titol:"Troba l'error de l'examen",sub:"6 trampes clàssiques de la Unitat 3",col:"#ffe4e6",
   enunciat:"🔍 Troba l'error a la llibreta del company",
   exercicis:[
    {id:"err-subj-verb",nom:"Pau",
     enun:"Posa les comes correctes en aquestes oracions.",
     linies:[
      "1. Marta, saps què va passar ahir?",
      "2. L'avi, el meu avi de Calaf, va trobar unes fotos velles.",
      "3. La directora, li ha encarregat una feina molt delicada.",
      "4. Després de sopar, ens les va ensenyar."
     ],
     mal:2,
     per:[
      "Ha posat una coma entre el subjecte (la directora) i el verb (li ha encarregat), i no es pot fer mai",
      "Falta una coma darrere de «va trobar» a la línia 2",
      "«Marta» no ha de portar coma perquè és al principi de l'oració"
     ],
     t:"tria",q:"Com ha de quedar la frase 3?",
     op:["La directora, li ha encarregat una feina delicada.","La directora li ha encarregat una feina molt delicada.","La directora li ha, encarregat una feina molt delicada."],r:1,
     pista:"Mira la frase 3: què separa aquella coma?",
     pistaR:"Subjecte i verb són inseparables: cap coma entre ells.",
     llibreta:[
      "1. Marta, saps què va passar ahir?",
      "2. L'avi, el meu avi de Calaf, va trobar unes fotos velles.",
      "3. <b>La directora li ha encarregat una feina molt delicada.</b> (Mai coma entre subjecte i verb!)",
      "4. Després de sopar, ens les va ensenyar."
     ],ok:[2]},

    {id:"err-incis-pero",nom:"Biel",
     enun:"Puntua bé aquestes oracions amb incisos i coordinació adversativa.",
     linies:[
      "1. M'agradaria venir, però avui no puc.",
      "2. Els ocells, quan es fa fosc s'ajoquen a les branques.",
      "3. Han acabat el pont nou; per tant, ja no passarem pel vell.",
      "4. Va lluitar fins al final, però no se'n va sortir."
     ],
     mal:1,
     per:[
      "Ha obert l'incís «quan es fa fosc» però no l'ha tancat amb la segona coma, i queda una coma sola entre subjecte i verb",
      "A la línia 1, la coma hauria d'anar darrere de «però» i no davant",
      "«Per tant» no porta mai coma al darrere"
     ],
     t:"tria",q:"Com s'escriu correctament la frase 2?",
     op:["Els ocells, quan es fa fosc, s'ajoquen a les branques.","Els ocells quan es fa fosc, s'ajoquen a les branques.","Els ocells, quan es fa fosc s'ajoquen, a les branques."],r:0,
     pista:"Busca un incís que només tingui una coma en lloc de dues.",
     pistaR:"Tot incís porta dues comes: una per obrir i una per tancar.",
     llibreta:[
      "1. M'agradaria venir, però avui no puc.",
      "2. <b>Els ocells, quan es fa fosc, s'ajoquen a les branques.</b> (Incís obert i tancat!)",
      "3. Han acabat el pont nou; per tant, ja no passarem pel vell.",
      "4. Va lluitar fins al final, però no se'n va sortir."
     ],ok:[1]},

    {id:"err-connector",nom:"Nora",
     enun:"Completa amb un connector adequat i indica quina propietat textual hi intervé.",
     linies:[
      "1. Aquest any ha plogut molt poc.",
      "2. Malgrat tot, els embassaments estan gairebé buits.",
      "3. Els connectors lliguen les parts del text i formen part de la cohesió.",
      "4. Si el connector no encaixa, falla la cohesió del text."
     ],
     mal:1,
     per:[
      "«Malgrat tot» expressa contrast, però els embassaments buits són la conseqüència d'haver plogut poc (cal «Per tant» o «En conseqüència»)",
      "Els connectors formen part de la coherència i no de la cohesió",
      "No es pot posar coma darrere d'un connector a principi de frase"
     ],
     t:"tria",q:"Quin connector encaixa a la línia 2?",
     op:["Malgrat tot,","En conseqüència,","En canvi,"],r:1,
     pista:"Ploure poc → embassaments buits: és un contrast o una conseqüència?",
     pistaR:"És una conseqüència lògica: «Per tant» o «En conseqüència».",
     llibreta:[
      "1. Aquest any ha plogut molt poc.",
      "2. <b>En conseqüència (o Per tant), els embassaments estan gairebé buits.</b>",
      "3. Els connectors lliguen les parts del text i formen part de la cohesió.",
      "4. Si el connector no encaixa, falla la cohesió del text."
     ],ok:[1]},

    {id:"err-conclusio",nom:"Arnau",
     enun:"Identifica les parts d'aquesta conversa espontània.",
     linies:[
      "1. —Hola, Laia! —Ei, Pol! → Obertura.",
      "2. —Estic preocupat per l'examen de català. → Orientació.",
      "3. —No entenc les comes. —Sempre en poso entre subjecte i verb. → Desenvolupament.",
      "4. —Doncs demà les repassem junts, d'acord? —D'acord! → Tancament."
     ],
     mal:3,
     per:[
      "A la línia 4 es posen d'acord sobre el tema: això és la conclusió, no el tancament (el tancament és dir-se adeu)",
      "La línia 1 hauria de ser l'orientació",
      "La conversa espontània només té tres parts"
     ],
     t:"tria",q:"Quina part de la conversa és la línia 4?",
     op:["Tancament","Conclusió","Obertura"],r:1,
     pista:"S'estan dient adeu o s'estan posant d'acord?",
     pistaR:"Acord o desacord = conclusió; adeu = tancament.",
     llibreta:[
      "1. —Hola, Laia! —Ei, Pol! → Obertura.",
      "2. —Estic preocupat per l'examen de català. → Orientació.",
      "3. —No entenc les comes. —Sempre en poso entre subjecte i verb. → Desenvolupament.",
      "4. —Doncs demà les repassem junts, d'acord? —D'acord! → <b>Conclusió</b> (el tancament és el comiat final)."
     ],ok:[3]},

    {id:"err-concord",nom:"Aina",
     enun:"Fes concordar l'adjectiu amb els noms de cada frase.",
     linies:[
      "1. Voldria uns pantalons i un jersei verds.",
      "2. Voldria una bufanda i una gorra vermelles.",
      "3. Ens han robat una joia i un rellotge molt valuoses.",
      "4. Les paraules de l'Anna van ser desmesurades."
     ],
     mal:2,
     per:[
      "Quan hi ha un nom femení (una joia) i un de masculí (un rellotge), l'adjectiu va en masculí plural: «valuosos»",
      "«Bufanda i gorra» hauria d'anar en masculí plural («vermells»)",
      "Darrere de «van ser» l'adjectiu sempre va en masculí singular"
     ],
     t:"tria",q:"Com ha d'anar l'adjectiu a la frase 3?",
     op:["valuoses","valuosos","valuós"],r:1,
     pista:"Mira la frase 3: de quin gènere són «joia» i «rellotge»?",
     pistaR:"Un nom femení + un de masculí → masculí plural (valuosos).",
     llibreta:[
      "1. Voldria uns pantalons i un jersei verds.",
      "2. Voldria una bufanda i una gorra vermelles.",
      "3. <b>Ens han robat una joia i un rellotge molt valuosos.</b> (Masc. + fem. = masc. plural!)",
      "4. Les paraules de l'Anna van ser desmesurades."
     ],ok:[2]},

    {id:"err-adj-ort",nom:"Marc",
     enun:"Escriu el femení plural o singular correcte d'aquests adjectius.",
     linies:[
      "1. poruc → poruga, porucs, porugues.",
      "2. descalç → descalça, descalços, descalces.",
      "3. capaç → capaç, capaços, capaçes.",
      "4. fàcil → fàcil, fàcils, fàcils."
     ],
     mal:2,
     per:[
      "Ha escrit «capaçes» amb ç davant de e: en català, davant de e la ç es torna c («capaces»)",
      "«Poruc» hauria de fer el femení «poruca»",
      "«Fàcil» no porta accent perquè acaba en -l"
     ],
     t:"tria",q:"Com s'escriu el femení plural de «capaç»?",
     op:["capaçes","capaces","capaçs"],r:1,
     pista:"Revisa la lletra que hi ha davant de la «e» a la línia 3.",
     pistaR:"Davant de «e», la «ç» sempre passa a «c»: capaces.",
     llibreta:[
      "1. poruc → poruga, porucs, porugues.",
      "2. descalç → descalça, descalços, descalces.",
      "3. <b>capaç → capaç, capaços, capaces.</b> (Davant de e, la ç es torna c!)",
      "4. fàcil → fàcil, fàcils, fàcils."
     ],ok:[2]}
   ],
   final:"Has caçat les 6 grans trampes de la Unitat 3! Si les recordes a l'examen, tens mig examen fet."}
 ]
};

const T=[
 // ==================== PART 1 · LA LECTURA I LA VEU DELS PERSONATGES ====================
 {id:"lectura",frases:"fr-lectura-veu",ic:"🌳",col:"#3f6212",titol:"Conversa al parc: llegir un diàleg",font:"Unitat 3",
  idea:"«Conversa al parc» és un diàleg entre una nena i un nen dels anys 60 que, parlant de coses petites, deixen veure com els han educat: el masclisme i les diferències socials.",
  pts:[
   "<b>On i quan:</b> en un parc, a la dècada de <b>1960</b>. El text no t'explica com era la societat: t'ho ensenya a través del que diuen els personatges.",
   "<b>La Nena:</b> diu <i>pare</i> i <i>mare</i>, sap la lliçó, vol llegir llibres com la mare; el pare sempre escriu.",
   "<b>El Nen (Jose Mari):</b> diu <i>papà</i> i <i>mamà</i>; el pare «guanya» i té un Seat 1400 (cotxe de gamma alta); la mare, un 600.",
   "<b>Què revelen les seves paraules:</b> el <b>masclisme</b> («Les nenes no són res», «No saps res, noia!»), les <b>diferències socials</b> (l'adroguer, el pagès, els cotxes) i les desigualtats entre homes i dones. Malgrat tot, les ganes de fer-se amics són més fortes que qualsevol diferència.",
   "<b>Paraules del glossari:</b> <i>adroguer</i> (botiguer d'aliments i espècies) · <i>mozalbete</i> (en català, <b>vailet</b>) · <i>ves!</i> (interjecció de contrarietat o estranyesa).",
   "<b>Com trobar el tema:</b> el tema resumeix <b>tot</b> el text (el que passa + per què importa). Una frase certa que només surt un cop (com «El papà té un 1400») és un <b>detall</b>, no el tema.",
   "<b>Com llegir un diàleg d'examen:</b> busca sempre les respostes <b>al text</b> (no responguis amb idees pròpies), posa un títol curt a cada paràgraf i, si et pregunten quina opció <b>no</b> és certa, ratlla les que sí que hi surten.",
   "⚠ <i>Dubte per comentar a classe:</i> l'expressió «punt d'inflexió» indica el moment a partir del qual les coses canvien de manera fonamental («inici d'un canvi»); si alguna pregunta de classe hi posa un matís concret, pregunta-ho al profe."
  ],
  truc:"<b>Tema = el que passa + per què importa.</b> Un detall cert d'una sola frase del text NO és el tema.",
  compte:"Dos errors clàssics de comprensió lectora: 1) triar l'opció trampa del tema només perquè «surt al text» (és un detall!); 2) contestar amb idees pròpies en comptes de copiar proves del text.",
  fc:[
   ["Quin és el tema de «Conversa al parc»?","Dos nens dels anys 60 mostren, parlant, el masclisme i les diferències socials amb què els han educat."],
   ["Per què «El papà té un 1400» no és el tema?","Perquè és només un detall cert d'una frase, no la idea global de tot el text."],
   ["Què revelen «Les nenes no són res» i «No saps res, noia!»?","El masclisme i les desigualtats entre homes i dones de la dècada de 1960."],
   ["Què vol dir «adroguer»?","Botiguer d'aliments i espècies."],
   ["Com es diu «mozalbete» en català?","Vailet."],
   ["Com s'ha de respondre una pregunta sobre un text?","Buscant les proves dins del text i copiant-ne frases, mai inventant idees pròpies."]
  ],
  q:[
   ["Quin és el tema principal de «Conversa al parc»?",["El masclisme i les diferències socials dels anys 60","Els models de cotxes Seat 1400 i 600 que es venien als anys 60","Un nen que ensenya a llegir llibres a una nena mentre juguen al parc"],0,"El tema recull el sentit global de tot el diàleg, no un detall concret."],
   ["Per què «El papà té un 1400 i la mamà, un 600» NO és el tema del text?",["Perquè és una afirmació inventada que no surt enlloc de la lectura","Perquè és un detall cert, no la idea de tot el text","Perquè els cotxes de gamma alta encara no existien a la dècada dels 60"],1,"Una opció pot ser certa al text i ser només un detall, no el tema."],
   ["Què deixen veure frases del nen com «Les nenes no són res»?",["El masclisme i les desigualtats de l'època","Que la nena encara no havia anat mai a l'escola del barri","Que els dos nens són germans bessons que sempre es barallen"],0,"Les seves paraules reflecteixen com l'han educat als anys 60."],
   ["A quina dècada se situa la conversa del parc?",["Als anys 60","A l'Edat Mitjana","Al segle XXI actual"],0,"El diàleg retrata la societat de la dècada de 1960."],
   ["Què significa la paraula «adroguer» del glossari?",["Botiguer d'aliments i espècies","Conductor de cotxes antics de gamma alta","Escriptor de diàlegs i obres de teatre"],0,"Adroguer = botiguer d'aliments i espècies."],
   ["Quina és la paraula catalana equivalent a «mozalbete»?",["Vailet","Adroguer","Xafarder"],0,"Mozalbete en català és «vailet»."],
   ["Què expressa la interjecció «ves!» a la lectura?",["Contrarietat o estranyesa","Alegria intensa o celebració","Ordres per fer callar la gent"],0,"Ves! expressa contrarietat o estranyesa."],
   ["Si en un examen et pregunten com canvia l'actitud d'un personatge al llarg del text, què has de fer?",["Explicar només com acaba i afegir la teva opinió personal sense copiar res","Explicar principi i final, amb una frase del text per cada moment","Inventar un final alternatiu més divertit amb altres personatges del conte"],1,"Cal contestar totes les parts (principi + final) i demostrar-ho amb frases del text."],
   ["Quina estratègia funciona millor quan et pregunten quina frase NO és certa d'un text?",["Triar l'opció més llarga de totes sense tornar a llegir el text","Buscar cada opció al text i ratllar les certes","Respondre ràpidament de memòria sense comprovar cap línia del text"],1,"Buscant i ratllant les certes evites marcar per error una frase que sí que era al text."]
  ]},

 {id:"veu",frases:"fr-lectura-veu",practica:"discursos",
  esquema:{titol:"Les 4 maneres de reproduir la veu",html:"<table><tr><th>Forma</th><th>Narrador?</th><th>Paraules exactes?</th><th>On surt</th></tr><tr><td><b>1 · Directe lliure</b></td><td>No</td><td>Sí</td><td>Teatre (<code>NEN: …</code>)</td></tr><tr><td><b>2 · Directe dirigit</b></td><td>Sí</td><td>Sí, amb guions</td><td>Narració dialogada (<code>—… —va dir</code>)</td></tr><tr><td><b>3 · Indirecte</b></td><td>Sí</td><td>No (les explica)</td><td>Narració (<code>va dir que / si…</code>)</td></tr><tr><td><b>4 · Indirecte lliure</b></td><td>Sí, cedeix la veu</td><td>Barrejades</td><td>Narració</td></tr></table>"},
  ic:"🎭",col:"#0d9488",titol:"Les 4 maneres de reproduir la veu",font:"Unitat 3",
  idea:"Hi ha 4 maneres de fer parlar els personatges. La diferència clau és si hi ha narrador i si copia les paraules exactes.",
  pts:[
   "<b>1 · Discurs directe lliure:</b> <b>no</b> hi ha narrador; copia les paraules exactes. És el del <b>teatre</b>: <i>NEN: I te la van comprar, la nina? NENA: I ara!</i>",
   "<b>2 · Discurs directe dirigit:</b> <b>sí</b> que hi ha narrador; copia les paraules exactes amb <b>guions</b> i un verb que diu qui parla: <i>—I te la van comprar, la nina? —preguntà el nen, encuriosit.</i>",
   "<b>3 · Discurs indirecte:</b> hi ha narrador i <b>no</b> copia les paraules exactes, sinó que les explica amb <b>que</b> o <b>si</b> (sense guions): <i>El nen va preguntar a la nena si li havien comprat aquella nina.</i>",
   "<b>4 · Discurs indirecte lliure:</b> hi ha narrador, però <b>li cedeix la veu</b> al personatge i les paraules surten barrejades dins el relat: <i>I el nen, encuriosit, que t'han comprat la nina? I la nena exclama i ara!</i>",
   "<b>Recepta per passar de directe a indirecte:</b> 1) treu els guions i posa verb de dir + <b>que</b> (o <b>si</b> en preguntes de sí/no); 2) canvia la <b>persona</b> (<i>jo tinc → ella tenia</i>); 3) tira el <b>temps verbal un pas enrere</b> (<i>tinc → tenia</i> · <i>feu → feien</i> · <i>han comprat → havien comprat</i>)."
  ],
  truc:"<b>Lliure</b> = teatre (sense narrador) · <b>Dirigit</b> = guió + «va dir» · <b>Indirecte</b> = «va dir que/si…» · <b>Indirecte lliure</b> = la veu es cola dins del narrador.",
  compte:"No confonguis directe dirigit (narració amb guions i «va dir») amb directe lliure (teatre sense narrador). I en passar a indirecte, recorda treure els guions i canviar el verb (<i>feu → feien</i>)!",
  fc:[
   ["Discurs directe lliure","Sense narrador, paraules exactes; típic del teatre (NEN: …)."],
   ["Discurs directe dirigit","Amb narrador que diu qui parla i paraules exactes amb guions (—… —va dir)."],
   ["Discurs indirecte","El narrador explica el que han dit amb «que» o «si», sense guions."],
   ["Discurs indirecte lliure","Hi ha narrador, però cedeix la veu al personatge i es barregen dins la narració."],
   ["3 passos per passar a indirecte","1) Verb de dir + que/si (sense guions) · 2) Canviar la persona · 3) Temps verbal un pas enrere."],
   ["Passa a indirecte: «—Què feu? —va preguntar l'avi.»","L'avi els va preguntar què feien."]
  ],
  q:[
   ["Quina forma de reproduir la veu NO té narrador i és típica del teatre?",["Discurs directe lliure","Discurs directe dirigit","Discurs indirecte lliure"],0,"Al directe lliure els personatges parlen directament sense narrador."],
   ["«—Ep, compte amb les fotos! —el va renyar la Laia.» Quin tipus de discurs és?",["Discurs directe lliure","Discurs directe dirigit","Discurs indirecte"],1,"Hi ha paraules exactes amb guions i un narrador que diu qui parla («el va renyar la Laia»)."],
   ["«El nen va preguntar a la nena si li havien comprat aquella nina.» Quin discurs és?",["Discurs directe dirigit","Discurs indirecte","Discurs indirecte lliure"],1,"No hi ha guions: el narrador ho explica amb «va preguntar… si»."],
   ["Què passa al discurs indirecte lliure?",["No hi ha narrador i només surten els noms dels personatges en majúscula","El narrador copia les paraules exactes dels personatges sempre entre guions","Hi ha narrador, però cedeix la veu barrejada dins el relat"],2,"Exemple: «I el nen, encuriosit, que t'han comprat la nina? I la nena exclama i ara!»"],
   ["Passa a discurs indirecte: «—Tinc un gosset de debò —va dir la nena.»",["La nena va dir que encara tinc un gosset de debò.","La nena va dir que tenia un gosset de debò.","La nena va dir: —Tenia un gosset de debò."],1,"Sense guions, amb «que», canvi de persona i verb un pas enrere (tinc → tenia)."],
   ["Passa a discurs indirecte: «—Què feu, xafarders? —va preguntar l'avi, rient.»",["L'avi, rient, els va preguntar què feu ara.","L'avi, rient, els va preguntar què feien.","L'avi, rient, va preguntar: —Què feien?"],1,"Cal treure els guions i canviar el verb (feu → feien)."],
   ["Quina paraula fem servir després del verb de dir quan passem una pregunta de sí o no a indirecte?",["si","però","doncs"],0,"«—Puc sortir?» → «Va preguntar si podia sortir.»"],
   ["Passa a discurs indirecte: «—Què remeneu, tafaners? —va preguntar la iaia.»",["La iaia els va preguntar què remenaven.","La iaia els va preguntar si remeneu.","La iaia els va preguntar: —Què remeneu?"],0,"Sense guions i amb el verb en imperfet de 3a persona (remenaven)."],
   ["Quina diferència hi ha entre el discurs directe dirigit i l'indirecte?",["Cap diferència: tots dos porten guions i copien sempre les paraules exactes","Dirigit = guions + paraules exactes; indirecte = ho explica el narrador","L'indirecte només es fa servir al teatre i el dirigit, a les notícies escrites"],1,"Dirigit = guions + paraules exactes; indirecte = «va dir que/si…», sense guions."]
  ]},

 {id:"interjeccions",frases:"fr-interjeccions",practica:"clf-interj",
  esquema:{titol:"Les tres classes d'interjeccions",html:"<table><tr><th>Expressives (sento)</th><th>Apel·latives (mano)</th><th>De contacte (pregunto/responc)</th></tr><tr><td>suficiència: <i>tira peixet!</i><br>indiferència: <i>bah!</i><br>esglai: <i>valga'm Déu!</i><br>estranyesa: <i>ves per on!</i><br>sorpresa: <i>bufa!, mosca!</i><br>més del que s'espera: <i>déu-n'hi-do!</i></td><td>iniciar/incitar: <i>apa!, som-hi!</i><br>fer callar: <i>xit!, muts i a la gàbia!</i><br>advertir: <i>ep!, compte!</i><br>pregar: <i>sisplau!, vinga!</i></td><td>felicitació: <i>enhorabona!, per molts anys!</i><br>burla: <i>elis, elis!, pam i pipa!</i><br>negació: <i>i ca!, ni parlar-ne!</i><br>disconformitat: <i>i ara!, no s'hi val!</i><br>incredulitat: <i>sí home!, i un be negre!</i><br>confirmació: <i>entesos?, no trobes?, oi?</i></td></tr></table>"},
  ic:"💥",col:"#d97706",titol:"Les interjeccions",font:"Unitat 3",
  idea:"Les interjeccions són paraules especials que mostren actituds: com ens sentim (expressives), què volem que facin els altres (apel·latives) o què volem que ens responguin (de contacte).",
  pts:[
   "<b>Expressives (com em sento):</b> suficiència (<i>tira peixet!</i>), indiferència (<i>bah!</i>), esglai (<i>valga'm Déu!</i>), estranyesa (<i>ves per on!</i>), sorpresa (<i>bufa!, mosca!</i>), més del que s'espera (<i>déu-n'hi-do!</i>).",
   "<b>Apel·latives (què vull que facis):</b> iniciar o incitar (<i>apa!, som-hi!</i>), fer callar (<i>xit!, muts i a la gàbia!</i>), advertir (<i>ep!, compte!</i>), pregar (<i>sisplau!, vinga!</i>).",
   "<b>De contacte (què vull que em responguis):</b> felicitació (<i>enhorabona!, per molts anys!</i>), befa o burla (<i>elis, elis!, pam i pipa!</i>), negació (<i>i ca!, ni parlar-ne!</i>), disconformitat (<i>i ara!, no s'hi val!</i>), incredulitat (<i>sí home!, i un be negre!</i>), confirmació (<i>entesos?, no trobes?, oi?</i>)."
  ],
  truc:"<b>Sento, mano, pregunto:</b> les expressives diuen com em sento, les apel·latives manen fer alguna cosa i les de contacte pregunten o responen a l'altre.",
  compte:"Vigila de no copiar paraules que NO són interjeccions! Paraules com <i>doncs</i> o <i>mira</i> no en formen part: la interjecció és <b>tira peixet!</b> (no «doncs tira peixet!»).",
  fc:[
   ["Què són les interjeccions?","Paraules especials que mostren actituds: emocions, ordres o contacte amb l'interlocutor."],
   ["Interjeccions per advertir","Ep!, compte! (apel·latives)."],
   ["Interjeccions per fer callar","Xit!, muts i a la gàbia! (apel·latives)."],
   ["Interjeccions d'incredulitat","Sí home!, i un be negre! (de contacte)."],
   ["Interjeccions de negació rotunda","I ca!, ni parlar-ne! (de contacte)."],
   ["Què expressen «Bah!», «Ves per on!» i «Déu-n'hi-do!»?","Indiferència · estranyesa · més del que s'espera (totes tres són expressives)."]
  ],
  q:[
   ["Quina interjecció serveix per mostrar indiferència?",["Bah!","Ep!","Xit!"],0,"«Bah!» expressa indiferència (tant me fa)."],
   ["Quina interjecció serveix per advertir algú d'un perill o descuit?",["Ep!, compte!","Elis, elis!","Valga'm Déu!"],0,"Ep! i compte! són interjeccions apel·latives d'advertiment."],
   ["Què expressa la interjecció «Ves per on!»?",["Estranyesa","Felicitació","Fer callar"],0,"«Ves per on!» és una interjecció expressiva d'estranyesa."],
   ["Quina d'aquestes interjeccions expressa incredulitat?",["Sí home!, i un be negre!","Apa!, som-hi tots plegats!","Sisplau!, vinga, ajuda'ns!"],0,"Expressa que no t'ho creus gens."],
   ["Quina funció tenen «Entesos?», «No trobes?» i «Oi?»?",["Demanar confirmació","Fer callar els altres","Mostrar esglai o ensurt"],0,"Són interjeccions de contacte per demanar confirmació."],
   ["Quina interjecció serveix per negar rotundament una cosa?",["I ca!, ni parlar-ne!","Bufa!, mosca!, quina sorpresa!","Déu-n'hi-do!, que fort!"],0,"I ca! i ni parlar-ne! expressen negació."],
   ["A la frase «Doncs… tira peixet!», quina és exactament la interjecció?",["Doncs… tira peixet!","Tira peixet!","Només «doncs»"],1,"«Doncs» no forma part de la interjecció; la interjecció de suficiència és «tira peixet!»."],
   ["De quin grup són les interjeccions que serveixen per fer callar, advertir o pregar?",["Expressives","Apel·latives","De contacte"],1,"Les apel·latives busquen que l'altra persona faci alguna cosa."],
   ["Què expressa «Déu-n'hi-do!»?",["Més del que s'espera","Burla o befa cap a algú altre","Disconformitat amb les regles del joc"],0,"És una interjecció expressiva: més del que s'espera."]
  ]},

 // ==================== PART 2 · EL TEXT I EL DIÀLEG ====================
 {id:"propietats",frases:"fr-connectors",practica:"par-connectors",
  esquema:{titol:"Comunicació i les 3 propietats (A-C-C)",html:"<div class='esq-col'><div style='background:#dbeafe'><b>EMISSOR</b><br>Elabora el text</div><div style='background:#fef3c7'><b>→ TEXT →</b><br>Unitat comunicativa</div><div style='background:#dcfce7'><b>RECEPTOR</b><br>Interpreta el text</div></div><table style='margin-top:6px'><tr><th>Propietat</th><th>Què mira?</th></tr><tr><td><b>Adequació</b></td><td>S'ajusta al context (qui parla, a qui, per a què)</td></tr><tr><td><b>Coherència</b></td><td>Informació rellevant i ordenada (contingut)</td></tr><tr><td><b>Cohesió</b></td><td>Parts ben lligades amb referències i connectors (la cola)</td></tr></table>"},
  ic:"🧩",col:"#2563eb",titol:"Les propietats del text i els connectors",font:"Unitat 3",
  idea:"Un text ben construït és adequat al context, coherent (informació rellevant i ordenada) i cohesionat (parts ben lligades amb referències i connectors).",
  pts:[
   "<b>Acte comunicatiu:</b> l'<b>emissor</b> elabora el <b>text</b> (unitat comunicativa) i el <b>receptor</b> l'interpreta amb les seves capacitats i coneixements.",
   "<b>Adequació al context:</b> el text s'ajusta a la situació: qui parla, a qui s'adreça i amb quina finalitat (per exemple, informar d'un fet astronòmic en format de notícia).",
   "<b>Coherència informativa:</b> dona la informació rellevant del tema, ordenada (qui? què? com? quan? on? per què?), sense barrejar temes que no vénen al cas.",
   "<b>Cohesió gramatical:</b> les parts del text queden lligades amb <b>lligams de referència</b> (pronoms, sinònims, per no repetir sempre el mateix nom) i <b>connectors textuals</b>.",
   "<b>Connectors principals:</b> conseqüència (<i>per tant, en conseqüència</i>) · oposar o contrastar (<i>malgrat tot, tot i que, ara bé, en canvi</i>) · afegir (<i>així mateix</i>) · ordenar (<i>primer, tot seguit, en darrer lloc</i>) · aclarir (<i>és a dir, o sigui</i>) · exemple (<i>per exemple, com ara</i>) · resumir (<i>en resum, globalment</i>) · tornar a un tema / obrir-ne un de nou (<i>pel que fa a, quant a · una altra qüestió és</i>)."
  ],
  truc:"<b>A-C-C:</b> Adequat (al context), Coherent (té sentit i ordre = el contingut), Cohesionat (ben lligat amb connectors = la cola).",
  compte:"No confonguis <b>malgrat tot / en canvi</b> (contrast: va en contra del que esperes) amb <b>per tant / en conseqüència</b> (resultat lògic). Si neva menys, <i>en conseqüència</i> s'acumula menys neu!",
  fc:[
   ["Quines són les 3 propietats del text?","Adequació, coherència i cohesió (A-C-C)."],
   ["Diferència entre coherència i cohesió","Coherència = el contingut (idees rellevants i ordenades). Cohesió = la cola (connectors i referències)."],
   ["Connectors de conseqüència","Per tant, en conseqüència."],
   ["Connectors de contrast o oposició","Malgrat tot, tot i que, ara bé, en canvi."],
   ["Connectors per ordenar i aclarir","Ordenar: primer, tot seguit, en darrer lloc · Aclarir: és a dir, o sigui."],
   ["Quina propietat falla si poses «malgrat tot» on va «per tant»?","La cohesió, perquè els connectors lliguen les parts del text."]
  ],
  q:[
   ["Quines són les tres propietats d'un text ben construït?",["Adequació, coherència i cohesió","Obertura, desenvolupament i tancament","Vocatiu, incís i connector"],0,"Recorda les inicials A-C-C."],
   ["Què vol dir que un text té adequació?",["Que les frases tenen molts connectors textuals seguits","S'ajusta al context: qui parla, a qui i per a què","Que només parla d'un sol tema ordenat de dalt a baix"],1,"Adequació = adequat al context comunicatiu."],
   ["Una notícia sobre un incendi que a mig text explica com es fa un pastís falla en la…",["coherència","cohesió","ortografia"],0,"Hi ha informació que no és rellevant per al tema: falla la coherència."],
   ["«En Joan va comprar pa. Després en Joan es va menjar el pa d'en Joan.» Quina propietat hi falla?",["Adequació","Coherència","Cohesió"],2,"Es repeteixen noms perquè falten lligams de referència (pronoms: «se'l va menjar»)."],
   ["«Ha plogut molt poc. Malgrat tot, els embassaments estan buits.» Quin connector hi hauria d'anar?",["Per tant / En conseqüència","En canvi / Ara bé / Malgrat tot","Tot i que / Així mateix / Com ara"],0,"Els embassaments buits són la conseqüència d'haver plogut poc, no un contrast."],
   ["L'error d'utilitzar un connector equivocat («Malgrat tot» en lloc de «Per tant») afecta…",["la coherència, perquè totes dues idees són falses i desordenades","la cohesió, perquè els connectors lliguen malament les parts","l'adequació, perquè el text és massa llarg per al seu receptor"],1,"Els connectors formen part de la cohesió gramatical."],
   ["Per a què serveixen «és a dir» i «o sigui»?",["Per explicar o aclarir una idea","Per oposar dues idees contràries","Per expressar una conseqüència"],0,"Són connectors d'aclariment o explicació."],
   ["Quin d'aquests connectors serveix per oposar o contrastar?",["En conseqüència","Ara bé","Així mateix"],1,"Malgrat tot, tot i que, ara bé i en canvi expressen contrast."],
   ["A l'esquema de la comunicació, què és el text?",["La persona que interpreta el missatge amb els seus coneixements","La unitat comunicativa que es transmet","El gest que acompanya la veu mentre parlem en directe"],1,"Emissor → Text (unitat comunicativa) → Receptor."]
  ]},

 {id:"oral-escrit",frases:"fr-text-dialeg",practica:"clf-oralescrit",
  esquema:{titol:"Canal oral vs Canal escrit",html:"<table><tr><th>Tret</th><th>🗣️ Canal oral</th><th>📄 Canal escrit</th></tr><tr><td><b>Durada</b></td><td>Efímer (<i>verba volant</i>)</td><td>Durador (<i>scripta manent</i>)</td></tr><tr><td><b>Com es fa</b></td><td>Espontani, pauses, frases curtes</td><td>Elaborat, planificat, puntuació</td></tr><tr><td><b>No verbals</b></td><td>Abundants (gestos, mirada, to)</td><td>Escassos (subratllats, esquemes)</td></tr><tr><td><b>Context</b></td><td>Extralingüístic (lloc, gestos)</td><td>Lingüístic (autònom)</td></tr></table>"},
  ic:"🗣️",col:"#0284c7",titol:"El text oral i el text escrit",font:"Unitat 3",
  idea:"El text oral (canal oral, amb sons) és efímer i espontani; el text escrit (canal escrit, amb grafies sobre un suport) és durador i elaborat.",
  pts:[
   "<b>Durada:</b> l'oral és <b>efímer</b> (<i>verba volant</i>: només el sents una vegada, si no l'enregistres); l'escrit és <b>durador</b> (<i>scripta manent</i>: el pots llegir moltes vegades).",
   "<b>Com es fa:</b> l'oral és <b>espontani</b> (improvisat, amb pauses, entonacions, frases curtes o inacabades, interjeccions, vacil·lacions i tics); l'escrit és <b>elaborat</b> (planificat, amb signes de puntuació i frases més llargues i precises).",
   "<b>Signes no verbals:</b> a l'oral són <b>abundants</b> (mirada, to de veu, gestos); a l'escrit són <b>escassos</b> (subratllats, esquemes, tipus de lletra, símbols).",
   "<b>Context:</b> l'oral depèn del <b>context extralingüístic</b> (emissor i receptor són al mateix lloc i s'entenen amb el que veuen: «Posa-ho aquí», «aquí, a la galta»); l'escrit té <b>context lingüístic</b> (és autònom i l'escriptor crea el context amb paraules)."
  ],
  truc:"<b>Verba volant, scripta manent:</b> les paraules volen, l'escrit es queda.",
  compte:"En una pregunta de «quina diferència hi ha entre l'oral i l'escrit», explica <b>sempre els DOS costats</b> (com és l'oral I com és l'escrit). Amb un sol costat només val la meitat!",
  fc:[
   ["Què vol dir «Verba volant, scripta manent»?","Les paraules volen (l'oral és efímer), l'escrit es queda (l'escrit és durador)."],
   ["Oral vs escrit: com es fa?","L'oral és espontani (improvisat, pauses, vacil·lacions); l'escrit és elaborat (planificat, puntuació)."],
   ["Oral vs escrit: signes no verbals","A l'oral són abundants (gestos, mirada, to); a l'escrit, escassos (subratllats, esquemes, tipus de lletra)."],
   ["Què és el context extralingüístic?","El lloc, el moment i els gestos compartits; per això «aquí, a la galta» només s'entén si veus qui parla."],
   ["Què vol dir que el text escrit és autònom?","Que té context lingüístic: l'escriptor explica el context amb paraules perquè el lector no hi és."],
   ["Quines proves del text mostren comunicació espontània?","Interjeccions («Bufa!»), frases curtes o inacabades, pauses i vacil·lacions."]
  ],
  q:[
   ["Què significa l'expressió llatina «verba volant»?",["Que el text oral és efímer","Que el text escrit és molt més ràpid de llegir","Que l'oral sempre té rima i versos curts"],0,"Verba volant (les paraules volen), scripta manent (l'escrit es queda)."],
   ["Com és el canal escrit respecte a la durada?",["Efímer","Durador","Improvisat"],1,"El text escrit és durador: es conserva sobre un suport i es pot rellegir."],
   ["Quin conjunt de trets correspon al text oral?",["Planificat, frases llargues i precises i context lingüístic autònom","Espontani, pauses, frases curtes i vacil·lacions","Signes no verbals escassos, esquemes, subratllats i tipus de lletra"],1,"L'oral s'improvisa sobre la marxa."],
   ["Per què la frase «aquí, a la galta» (assenyalant una foto) és pròpia d'un text oral?",["Perquè té moltes faltes d'ortografia i no es pot escriure en un paper","Depèn del context extralingüístic (el gest i el lloc)","Perquè és una expressió literària pròpia dels poemes en vers"],1,"Sense veure on assenyala qui parla, «aquí» no queda clar."],
   ["Quins són exemples de signes no verbals al canal escrit?",["Mirada fixa, to de veu variat i moure molt les mans","Subratllats, esquemes i tipus de lletra","Pauses llargues, interjeccions i vacil·lacions"],1,"A l'escrit els signes no verbals són escassos: tipus de lletra, subratllats, esquemes…"],
   ["Com és el context del text escrit?",["Extralingüístic: depèn del lloc i els gestos on és el lector","Lingüístic: el text és autònom","Inexistent: el text escrit no necessita cap mena de context"],1,"Com que lector i escriptor no són al mateix lloc, el text escrit ha de ser autònom."],
   ["Si un text escrit imita una conversa amb «Bufa, quina pols!», quina característica de l'oral mostra?",["L'espontaneïtat (interjeccions)","La durabilitat del paper sobre el qual s'ha imprès","L'ús d'esquemes, subratllats i símbols tipogràfics"],0,"Interjeccions i frases curtes reprodueixen la parla espontània."],
   ["En què consisteix el canal oral?",["En grafies escrites sobre un suport durador","En sons transmesos per l'aire","Només en gestos de la cara sense paraules"],1,"Canal oral = sons; canal escrit = grafies sobre un suport."],
   ["Quina resposta guanya tots els punts en una pregunta de «quina diferència hi ha entre oral i escrit»?",["L'oral és molt espontani, té pauses llargues i s'hi fan molts gestos.","L'oral és efímer i l'escrit és durador.","L'escrit es fa sempre amb bolígraf o ordinador en un full net."],1,"Cal comparar sempre els dos costats en el mateix tret!"]
  ]},

 {id:"dialogat",frases:"fr-interjeccions",practica:"par-emocions",ic:"😮",col:"#0891b2",titol:"El text dialogat i el llenguatge no verbal",font:"Unitat 3",
  idea:"En un text dialogat, dues o més persones (els interlocutors) es van intercanviant els papers d'emissor i receptor, i el llenguatge no verbal hi té molt de pes.",
  pts:[
   "<b>Interlocutors:</b> són les persones que prenen part en el diàleg. Parlen per <b>torns</b> i s'intercanvien els papers: ara un fa d'emissor i l'altre de receptor, i després al revés.",
   "<b>Signes no verbals:</b> expressions de la cara, mirada, gestos, postura i to de veu. Serveixen sobretot per <b>comunicar emocions</b> i completar el significat del que diem.",
   "<b>Cinc emocions clau i les seves interjeccions:</b> alegria (<i>Visca!</i>) · sorpresa (<i>Òndia!</i>) · disgust (<i>Oh!!</i>) · por (<i>Ai, mare!</i>) · fàstic (<i>Ecs!</i>).",
   "<b>Llegir el gest i la situació:</b> una mateixa escena canvia completament segons el gest! Qui es toca la panxa i somriu diu <i>«De cap manera! Estic ben tip!»</i>; qui arrufa les celles perquè algú s'ha acabat la pizza o les galetes diu <i>«Quina barra que té!»</i>; qui es toca el front amb el dit davant d'una bogeria diu <i>«Tu estàs tocat del bolet… o què?»</i>."
  ],
  truc:"En un diàleg, la cara també parla: <b>gest + to + paraula = missatge complet</b>.",
  compte:"No triïs la resposta d'un diàleg sense mirar el <b>gest</b> i la <b>situació</b>! «Estic ben tip!» ho diu qui ha menjat massa, mai algú enfadat perquè un altre s'ha acabat el menjar.",
  fc:[
   ["Què són els interlocutors?","Les persones que participen en un diàleg i s'intercanvien els papers d'emissor i receptor per torns."],
   ["Per a què serveixen els signes no verbals en un diàleg?","Per comunicar emocions i completar el missatge (cara, mirada, gestos, to de veu)."],
   ["Alegria · Sorpresa · Disgust","Visca! · Òndia! · Oh!!"],
   ["Por · Fàstic","Ai, mare! · Ecs!"],
   ["Gest de tocar-se la panxa i somriure","«De cap manera! Estic ben tip!» (ja ha menjat prou)."],
   ["Arrufar les celles perquè algú s'ha acabat les galetes","«Quina barra que té!» (indignació per un abús)."]
  ],
  q:[
   ["Què són els interlocutors d'un text dialogat?",["Només les persones del públic que escolten el diàleg en silenci","Les persones que parlen per torns i s'intercanvien els papers","Els signes de puntuació que separen les frases dins d'un text"],1,"En un diàleg tothom fa d'emissor i de receptor per torns."],
   ["Quina emoció expressa la interjecció «Ecs!» acompanyada d'arrufar el nas?",["Por","Fàstic","Alegria"],1,"Arrufar el nas + «Ecs!» = fàstic."],
   ["Quina emoció expressa «Òndia!»?",["Sorpresa","Disgust","Fàstic"],0,"Alegria (Visca!), sorpresa (Òndia!), disgust (Oh!!), por (Ai, mare!), fàstic (Ecs!)."],
   ["Quina interjecció correspon a la por?",["Ai, mare!","Visca!","Òndia!"],0,"«Ai, mare!» expressa por."],
   ["Quina emoció comunica «Oh!!» amb cara llarga?",["Disgust","Alegria","Fàstic"],0,"«Oh!!» expressa disgust o decepció."],
   ["En Pol s'ha acabat totes les galetes. La Laia arrufa les celles i parla amb la mare. Què encaixa millor?",["De cap manera! Estic ben tip!","Quina barra que té!","Per molts anys!"],1,"Arrufa les celles perquè està molesta per l'abús: «Quina barra que té!»."],
   ["Algú es toca la panxa i somriu quan li pregunten si s'ha quedat amb gana. Què respon?",["De cap manera! Estic ben tip!","Quina barra que té! No ha deixat res!","Tu estàs tocat del bolet… o què?"],0,"El gest de tocar-se la panxa i somriure indica que ja està ben ple."],
   ["En Marc proposa sortir a córrer sota una pluja torrencial i l'Ona es toca el front amb el dit. Què li diu?",["Enhorabona! Quina bona idea que has tingut!","Tu estàs tocat del bolet… o què?","De cap manera! Estic ben tip d'aigua!"],1,"Tocar-se el front amb el dit vol dir «estàs boig»."],
   ["Quin paper té el llenguatge no verbal en el text dialogat?",["Gairebé no hi té cap importància perquè només compten les paraules","Molt de pes: cara, gestos i to comuniquen emocions","Només serveix per substituir totes les paraules escrites en un llibre"],1,"Gest + to + paraula construeixen el missatge complet."]
  ]},

 {id:"generes-dial",frases:"fr-text-dialeg",practica:"clf-generes",
  esquema:{titol:"Els 4 gèneres dialogats (Com En Cap Dia)",html:"<table><tr><th>Gènere</th><th>Què és</th><th>La pista</th></tr><tr><td><b>Conversa</b></td><td>Intercanvi espontani entre dues o més persones</td><td>Ningú no la dirigeix</td></tr><tr><td><b>Entrevista</b></td><td>Un periodista pregunta a algú per publicar les seves idees</td><td>Un pregunta, l'altre respon</td></tr><tr><td><b>Col·loqui</b></td><td>Intercanvi d'opinions amb moderador després d'un acte</td><td>Ve després d'un acte</td></tr><tr><td><b>Debat</b></td><td>Discussió ordenada amb moderador sobre un tema controvertit</td><td>Hi ha dos bàndols</td></tr></table>"},
  ic:"🎙️",col:"#4f46e5",titol:"Els 4 gèneres dialogats",font:"Unitat 3",
  idea:"Els textos orals dialogats es classifiquen en 4 gèneres: la conversa, l'entrevista, el col·loqui i el debat.",
  pts:[
   "<b>1 · Conversa:</b> intercanvi <b>espontani</b> de missatges entre dues o més persones (per preguntar, agrair, prometre, excusar-se, amenaçar…). <b>Ningú no la dirigeix.</b>",
   "<b>2 · Entrevista:</b> un <b>periodista o enquestador</b> fa preguntes a una persona per conèixer les seves opinions o idees, prendre'n nota i <b>publicar-les</b>.",
   "<b>3 · Col·loqui:</b> intercanvi d'<b>opinions</b> entre diverses persones, conduït per un <b>moderador</b>, <b>després d'una conferència, un espectacle o un acte</b>.",
   "<b>4 · Debat:</b> discussió ordenada i conduïda per un <b>moderador</b> sobre una qüestió <b>controvertida</b>, entre persones amb <b>opinions contraposades</b> (dos bàndols)."
  ],
  truc:"<b>Com En Cap Dia:</b> <b>C</b>onversa (tothom) · <b>En</b>trevista (un pregunta) · <b>C</b>ol·loqui (opinions després d'un acte) · <b>D</b>ebat (dos bàndols).",
  compte:"En una pregunta de llista («digues els 4 gèneres»), compta que n'hagis escrit <b>tots 4</b>! I si et demanen la diferència entre dos gèneres (per exemple col·loqui i debat), explica <b>tots dos</b>.",
  fc:[
   ["Quins són els 4 gèneres dialogats?","Conversa, entrevista, col·loqui i debat (Com En Cap Dia)."],
   ["Què caracteritza la conversa?","És un intercanvi espontani entre dues o més persones i ningú no la dirigeix."],
   ["Què caracteritza l'entrevista?","Un periodista o enquestador fa preguntes a una persona per publicar-ne les opinions o idees."],
   ["Què és un col·loqui?","Un intercanvi d'opinions entre diverses persones amb moderador després d'una conferència, espectacle o acte."],
   ["Què és un debat?","Una discussió ordenada amb moderador sobre un tema controvertit entre persones amb opinions contraposades."],
   ["Diferència clau entre col·loqui i debat","Tots dos tenen moderador, però el col·loqui ve després d'un acte (opinions diverses) i el debat enfronta dos bàndols contraposats."]
  ],
  q:[
   ["Quins són els quatre gèneres textuals dialogats?",["Conversa, entrevista, col·loqui i debat","Poesia, narrativa, teatre i assaig","Obertura, orientació, conclusió i tancament"],0,"Recorda el truc: Com En Cap Dia."],
   ["Quin gènere dialogat NO té ningú que el dirigeixi?",["El debat","La conversa","El col·loqui"],1,"La conversa és espontània i ningú no la dirigeix."],
   ["Quins dos gèneres dialogats són conduïts per un moderador?",["Conversa i entrevista","Col·loqui i debat","Entrevista i col·loqui"],1,"Tant el col·loqui com el debat tenen un moderador que dona els torns."],
   ["Després d'una pel·lícula, el públic comenta què li ha agradat amb un moderador. Quin gènere és?",["Debat","Col·loqui","Entrevista"],1,"Intercanvi d'opinions amb moderador després d'un acte o espectacle = col·loqui."],
   ["Dues persones a favor i dues en contra dels deures discuteixen amb una moderadora. Quin gènere és?",["Col·loqui","Conversa","Debat"],2,"Tema controvertit + opinions contraposades (dos bàndols) + moderador = debat."],
   ["Un periodista pregunta a una esportista com s'entrena per escriure un article. Quin gènere és?",["Entrevista","Col·loqui","Conversa"],0,"Un periodista pregunta per conèixer les idees i publicar-les = entrevista."],
   ["Quina diferència fonamental hi ha entre un col·loqui i un debat?",["El col·loqui no té moderador ni públic, mentre que el debat sí que en té","Col·loqui = opinions després d'un acte; debat = dos bàndols contraposats","El col·loqui és sempre un text escrit llarg i el debat és sempre una entrevista"],1,"Tots dos tenen moderador; la diferència és l'acte previ vs els dos bàndols enfrontats."],
   ["Quina diferència hi ha entre una entrevista i una conversa?",["Entrevista = un pregunta per publicar-ho; conversa = espontània","L'entrevista sempre té dos bàndols enfrontats i la conversa només un moderador","No hi ha cap diferència entre totes dues perquè són exactament sinònims"],0,"Entrevista = un pregunta i l'altre respon per publicar-ho; conversa = intercanvi espontani."],
   ["Després d'una xerrada sobre reciclatge, els assistents pregunten i opinen guiats per un moderador. Què és?",["Un col·loqui","Un debat","Una entrevista"],0,"Ve després d'una conferència o xerrada: és un col·loqui."]
  ]},

 {id:"parts-conv",frases:"fr-text-dialeg",practica:"ord-conversa",
  esquema:{titol:"Les 5 parts de la conversa espontània",html:"<div class='esq-col'><div style='background:#dcfce7'><b>1. Obertura</b><br>Hola!</div><div style='background:#e0f2fe'><b>2. Orientació</b><br>El tema</div><div style='background:#fef9c3'><b>3. Desenvolupament</b><br>Parlem del tema</div><div style='background:#ffedd5'><b>4. Conclusió</b><br>Acord / desacord</div><div style='background:#ede9fe'><b>5. Tancament</b><br>Adeu!</div></div>"},
  ic:"🪜",col:"#7c3aed",titol:"La conversa espontània: les 5 parts",font:"Unitat 3",
  idea:"Una conversa espontània té 5 parts: obertura, orientació, desenvolupament, conclusió i tancament. És improvisada i avança de manera irregular.",
  pts:[
   "<b>1 · Obertura:</b> salutació inicial, presa de contacte (<i>«—Hola, mare! —Hola! Què vols?»</i>).",
   "<b>2 · Orientació:</b> introducció del <b>tema</b> de la conversa (<i>«—Et vull parlar d'una cosa. —Quina? —Voldria fer-me un pírcing.»</i>).",
   "<b>3 · Desenvolupament:</b> intercanvi de missatges sobre el tema (<i>«—Al nas? Si ja n'hi tens dos! —Vull un pírcing!»</i>).",
   "<b>4 · Conclusió:</b> s'arriba a un <b>acord o desacord</b> sobre el tema, però la conversa encara no ha acabat (<i>«—No, ni parlar-ne! —Perquè no.»</i> o <i>«—Quedem a les cinc, d'acord? —Perfecte!»</i>).",
   "<b>5 · Tancament:</b> el <b>comiat</b>, fi de la conversa (<i>«—Me'n vaig a l'habitació. Adeu!»</i>).",
   "<b>Expressions útils en la conversa:</b> introduir un tema nou (<i>Ah!, per cert… · Ah!, i parlant d'això…</i>) · reprendre un tema (<i>Com t'anava dient… · Tornant al que et deia…</i>) · precisar el tema (<i>No volia pas dir això. · Volia dir que…</i>)."
  ],
  truc:"<b>Com una visita:</b> truco (obertura), dic per què vinc (orientació), parlem (desenvolupament), quedem d'acord (conclusió), adeu (tancament).",
  compte:"L'error més típic és <b>intercanviar conclusió i tancament</b>! Pregunta't sempre: s'estan posant d'acord (<b>conclusió</b>) o s'estan dient adeu (<b>tancament</b>)?",
  fc:[
   ["Les 5 parts de la conversa en ordre","1. Obertura · 2. Orientació · 3. Desenvolupament · 4. Conclusió · 5. Tancament."],
   ["Què passa a l'obertura i a l'orientació?","Obertura = salutació inicial. Orientació = es presenta el tema de la conversa."],
   ["Diferència entre conclusió i tancament","Conclusió = acord o desacord sobre el tema (encara no marxen). Tancament = comiat (es diuen adeu)."],
   ["Per introduir un tema nou","Ah!, per cert… · Ah!, i parlant d'això…"],
   ["Per reprendre un tema","Com (t')anava dient… · Tornant al que (et) deia…"],
   ["Per precisar el tema","No volia pas dir això. · Volia dir que…"]
  ],
  q:[
   ["Quin és l'ordre correcte de les 5 parts d'una conversa espontània?",["Obertura, orientació, desenvolupament, conclusió i tancament","Obertura, desenvolupament, orientació, tancament i conclusió","Salutació, debat, conclusió, col·loqui i tancament"],0,"Truco → tema → parlem → acord → adeu."],
   ["«—Doncs demà repassem les comes junts, d'acord? —D'acord, gràcies!» Quina part és?",["Tancament","Conclusió","Orientació"],1,"Arriben a un acord sobre el tema: és la conclusió."],
   ["«—Me'n vaig a sopar. Adeu! —Adeu, fins demà!» Quina part és?",["Conclusió","Desenvolupament","Tancament"],2,"És el comiat final: el tancament."],
   ["«—No t'acompanyaré, no insisteixis. —Doncs hi aniré sola.» Quina part és?",["Conclusió","Tancament","Desenvolupament"],0,"La conclusió pot ser tant un acord com un desacord!"],
   ["«—Et vull parlar d'una cosa. —Quina? —De l'examen de català.» Quina part és?",["Obertura","Orientació","Desenvolupament"],1,"S'introdueix el tema de què parlaran: orientació."],
   ["Si ja han arribat a una conclusió, quina part ve immediatament després?",["El desenvolupament","L'orientació","El tancament"],2,"Després de la conclusió ve el tancament (el comiat)."],
   ["Per a què serveix l'expressió «Ah!, per cert…» en una conversa?",["Introduir un tema nou","Acomiadar-se al final del diàleg","Tancar un debat amb moderador"],0,"«Ah!, per cert…» i «Ah!, i parlant d'això…» introdueixen un tema nou."],
   ["Per a què serveix «Tornant al que et deia…»?",["Per reprendre un tema","Per saludar al principi","Per expressar fàstic"],0,"Serveix per recuperar el fil d'un tema que ja havien començat."],
   ["Quina expressió serveix per precisar el que volem dir en una conversa?",["Fins demà! Que vagi molt bé!","Volia dir que…","Ah!, per cert, saps què ha passat?"],1,"«No volia pas dir això» i «Volia dir que…» precisen el tema."]
  ]},

 // ==================== PART 3 · L'ADJECTIU ====================
 {id:"que-es-adj",frases:"fr-concordanca",practica:"mc-adj",
  esquema:{titol:"Nom, adjectiu i verb en una frase",marca:{t:"La gata manyaga dorm al sofà",m:"-NAV-N"},joc:"mc-adj"},
  ic:"🔎",col:"#16a34a",titol:"Repàs: què és un adjectiu",font:"Unitat 3",
  idea:"L'adjectiu és la paraula que acompanya un nom i en diu com és: expressa una qualitat.",
  pts:[
   "<b>Què fa l'adjectiu:</b> acompanya un nom per dir com és (una qualitat): <i>un comportament <b>estrany</b></i>, <i>una gata <b>manyaga</b></i>.",
   "<b>Prova del «molt»:</b> si hi pots posar «molt» al davant i té sentit, és un adjectiu (<i>molt tranquil</i> ✓, <i>molt valent</i> ✓). Amb un nom no funciona (<i>molt parc</i> ✘).",
   "<b>Prova del determinant (per al nom):</b> un nom accepta <i>un, una</i> tot sol al davant (<i>un parc</i>, <i>una nena</i>).",
   "<b>Prova de la conjugació (per al verb):</b> un verb es pot conjugar en persones i temps (<i>llegeixo, llegim, llegia</i>)."
  ],
  truc:"<b>Prova del «molt»:</b> si hi pots posar «molt» davant (<i>molt alt, molt tranquil</i>), és un adjectiu.",
  compte:"No confonguis mai un adjectiu (<i>tranquil, valent</i>) amb un nom (<i>parc, nena</i>) ni amb un verb (<i>llegir</i>): passa-li sempre les tres proves!",
  fc:[
   ["Què és un adjectiu?","La paraula que acompanya un nom i en diu com és (una qualitat)."],
   ["Prova del «molt»","Si hi pots posar «molt» davant (molt tranquil, molt valent), és adjectiu."],
   ["Com reconeixes un nom?","Accepta un determinant sol davant (un parc, una nena) i no accepta «molt»."],
   ["Com reconeixes un verb?","Es pot conjugar (llegeixo, llegim, llegia)."],
   ["Classifica: parc · tranquil · llegir · valent · nena","parc (nom), tranquil (adj.), llegir (verb), valent (adj.), nena (nom)."]
  ],
  q:[
   ["Què és un adjectiu?",["La paraula que acompanya un nom i en diu com és","Una paraula que sempre indica una acció i es conjuga","Un signe de puntuació que separa oracions"],0,"L'adjectiu expressa una qualitat del nom."],
   ["Quina prova ràpida serveix per comprovar si una paraula és un adjectiu?",["Posar «molt» al davant","Conjugar-la en present","Posar-la entre dues comes"],0,"Molt tranquil, molt valent → adjectiu. Molt parc ✘."],
   ["Quina d'aquestes paraules és un adjectiu?",["parc","tranquil","llegir"],1,"Podem dir «molt tranquil»; parc és nom i llegir és verb."],
   ["Quina classe de paraula és «llegir»?",["Adjectiu","Nom","Verb"],2,"Es pot conjugar: llegeixo, llegim, llegíem."],
   ["Quina classe de paraula és «valent»?",["Adjectiu","Verb","Nom"],0,"Passa la prova del «molt»: molt valent."],
   ["Per què «nena» és un nom i no un adjectiu?",["Perquè es pot conjugar en tots els temps verbals","Accepta «una» davant i no «molt»","Perquè porta accent gràfic a la primera síl·laba"],1,"Prova del determinant: una nena ✓."],
   ["A «una gata manyaga», quina paraula és l'adjectiu?",["una","gata","manyaga"],2,"«Manyaga» acompanya el nom «gata» i diu com és."],
   ["A «un comportament estrany», quin és el nom i quin és l'adjectiu?",["Nom: comportament · adjectiu: estrany","Nom: estrany · adjectiu: comportament","Tots dos són verbs"],0,"«Estrany» diu com és el comportament (molt estrany)."],
   ["Quina d'aquestes llistes només conté adjectius?",["tranquil, valent, manyaga","comportament, finestra, valent","llegir, escriure, tranquil·litat"],0,"Tots tres passen la prova del «molt»."]
  ]},

 {id:"concordanca",frases:"fr-concordanca",practica:"fr-concordanca",
  esquema:{titol:"Concordança amb dos noms",html:"<table><tr><th>Els dos noms són…</th><th>L'adjectiu va en…</th><th>Exemple</th></tr><tr><td>masculí + masculí</td><td>masculí plural</td><td>uns pantalons i un jersei <b>nous</b></td></tr><tr><td>femení + femení</td><td>femení plural</td><td>una bufanda i una gorra <b>vermelles</b></td></tr><tr><td><b>masculí + femení</b></td><td><b>masculí plural</b></td><td>una joia i un rellotge molt <b>valuosos</b></td></tr></table>"},
  ic:"🧦",col:"#059669",titol:"La concordança de l'adjectiu",font:"Unitat 3",
  idea:"L'adjectiu concorda en gènere i nombre amb el nom que acompanya; si va darrere de ser, estar o semblar, concorda amb el subjecte.",
  pts:[
   "<b>Amb un nom:</b> l'adjectiu adopta el mateix gènere i nombre que el nom: <i>un comportament estrany · uns éssers estranys</i>.",
   "<b>Darrere de ser, estar o semblar:</b> concorda amb el <b>subjecte</b> de l'oració: <i>Aquest nom és molt bonic · Aquesta paraula és molt bonica · Les paraules de l'Anna van ser desmesurades</i>.",
   "<b>Dos noms masculins:</b> masculí plural (<i>uns pantalons i un jersei nous</i>).",
   "<b>Dos noms femenins:</b> femení plural (<i>una bufanda i una gorra vermelles</i>).",
   "<b>Un nom masculí i un de femení:</b> sempre <b>masculí plural</b> (<i>una joia i un rellotge molt valuosos · una carpeta i un bolígraf nous · les alumnes i els alumnes seleccionats</i>)."
  ],
  truc:"Un nom masculí i un de femení junts? L'adjectiu va en <b>masculí plural</b>: <i>una joia i un rellotge valuosos</i>.",
  compte:"El cas que fa caure més gent a l'examen és un nom femení seguit d'un masculí (o al revés): mai en femení plural ni en singular! Sempre <b>masculí plural</b>.",
  fc:[
   ["Què vol dir que l'adjectiu concorda?","Que va «a joc» en gènere (m./f.) i nombre (sing./pl.) amb el nom que acompanya."],
   ["Amb què concorda l'adjectiu darrere de ser, estar o semblar?","Amb el subjecte de l'oració (Aquesta paraula és bonica)."],
   ["Dos noms masculins + adjectiu","Masculí plural (uns pantalons i un jersei nous)."],
   ["Dos noms femenins + adjectiu","Femení plural (una bufanda i una gorra vermelles)."],
   ["Un nom masculí i un de femení + adjectiu","Masculí plural (una joia i un rellotge molt valuosos)."]
  ],
  q:[
   ["Completa: «Ens han robat una joia i un rellotge molt ___.»",["valuoses","valuosos","valuós"],1,"Un nom femení (joia) + un de masculí (rellotge) → masculí plural."],
   ["Completa: «Les paraules de l'Anna van ser ___.»",["desmesurats","desmesurades","desmesurada"],1,"Darrere de «ser», concorda amb el subjecte («les paraules», femení plural)."],
   ["Completa: «Voldria una bufanda i una gorra ___.»",["vermell","vermells","vermelles"],2,"Dos noms femenins → femení plural."],
   ["Completa: «Tinc una carpeta i un bolígraf ___.»",["noves","nous","nou"],1,"Una carpeta (f.) + un bolígraf (m.) → masculí plural (nous)."],
   ["Completa: «Aquesta acció és molt ___.»",["lleig","lletja","lletges"],1,"Concorda amb el subjecte «aquesta acció» (femení singular)."],
   ["Completa: «Voldria uns pantalons i un jersei ___.»",["verd","verdes","verds"],2,"Dos noms masculins → masculí plural."],
   ["Completa: «Felicitem les alumnes i els alumnes ___.»",["seleccionades","seleccionats","seleccionat"],1,"Femení + masculí → masculí plural."],
   ["Darrere de quins verbs concorda l'adjectiu amb el subjecte?",["Ser, estar i semblar","Córrer, saltar i dormir","Obrir, tancar i plegar"],0,"Aquesta paraula és molt bonica · sembla fàcil · està contenta."],
   ["Per què «Aquesta paraula és molt bonic» està malament?",["Darrere de «ser», concorda amb «paraula» (bonica)","Perquè «molt» no pot anar mai davant d'un adjectiu en femení","Perquè «bonic» és un adjectiu invariable que no té femení"],0,"El subjecte és «aquesta paraula» (f. sing.), així que ha de ser «bonica»."]
  ]},

 {id:"marques-adj",frases:"fr-formes-adj",practica:"fr-formes-adj",
  esquema:{titol:"Canvis ortogràfics al femení i plural",html:"<table><tr><th>Canvi</th><th>Les 4 formes</th></tr><tr><td><b>-c → -g- / -gues</b></td><td>poruc, <b>poruga</b>, porucs, <b>porugues</b> · manyac, <b>manyaga</b>, manyacs, <b>manyagues</b> · groc, <b>groga</b>, grocs, <b>grogues</b></td></tr><tr><td><b>-c → -qu-</b></td><td>bonic, bonica, bonics, <b>boniques</b></td></tr><tr><td><b>-s → -ss-</b></td><td>gros, <b>grossa</b>, grossos, <b>grosses</b></td></tr><tr><td><b>-ig → -j- / -tj-</b></td><td>boig, <b>boja</b>, bojos, <b>boges</b> · mig, <b>mitja</b>, mitjos, <b>mitges</b> · lleig, <b>lletja</b>, lleigs/lletjos, <b>lletges</b></td></tr><tr><td><b>-ç → -c- (davant e)</b></td><td>descalç, descalça, descalços, <b>descalces</b> · dolç, dolça, dolços, <b>dolces</b></td></tr></table>"},
  ic:"🔤",col:"#ca8a04",titol:"Les marques de gènere i nombre",font:"Unitat 3",
  idea:"El gènere i el nombre de l'adjectiu es marquen amb morfemes (-a, -s, -os, -es), i en alguns adjectius la lletra final canvia perquè soni igual.",
  pts:[
   "<b>Els 5 models de morfemes:</b> 1) <i>tranquil, tranquil·la, tranquils, tranquil·les</i> · 2) <i>dolç, dolça, dolços, dolces</i> · 3) <i>còmode, còmoda, còmodes, còmodes</i> · 4) <i>fondo, fonda, fondos, fondes</i> · 5) <i>capaç, capaç, capaços, capaces</i>.",
   "<b>Canvi -c → -g- / -gues:</b> <i>poruc → poruga, porucs, porugues</i> · <i>manyac → manyaga, manyacs, manyagues</i> · <i>groc → groga, grocs, grogues</i>.",
   "<b>Canvi -c → -qu-:</b> <i>bonic → bonica, bonics, boniques</i>.",
   "<b>Canvi -s → -ss-:</b> <i>gros → grossa, grossos, grosses</i>.",
   "<b>Canvi -ig → -j- / -tj-:</b> <i>boig → boja, bojos, boges</i> · <i>mig → mitja, mitjos, mitges</i> · <i>lleig → lletja, lleigs (o lletjos), lletges</i>.",
   "<b>Canvi -ç davant de e → c:</b> <i>descalç → descalça, descalços, descalces</i> · <i>dolç → dolça, dolços, dolces</i>. Mai «ç» davant de «e»!"
  ],
  truc:"Al femení, la lletra canvia perquè soni igual: <b>poruc → poruga</b>, <b>lleig → lletja</b>, <b>gros → grossa</b>, <b>boig → boja</b>.",
  compte:"Errors molt repetits: escriure «manyag» en masculí (és <b>manyac</b>!), «lleja» (és <b>lletja</b>!), «descalçat» (és <b>descalç</b>!) o «descalçes» (és <b>descalces</b>, amb c!).",
  fc:[
   ["4 formes de «manyac»","manyac, manyaga, manyacs, manyagues."],
   ["4 formes de «poruc»","poruc, poruga, porucs, porugues."],
   ["4 formes de «lleig»","lleig, lletja, lleigs (o lletjos), lletges."],
   ["4 formes de «mig» i «boig»","mig, mitja, mitjos, mitges · boig, boja, bojos, boges."],
   ["4 formes de «descalç»","descalç, descalça, descalços, descalces."],
   ["4 formes de «gros» i «bonic»","gros, grossa, grossos, grosses · bonic, bonica, bonics, boniques."]
  ],
  q:[
   ["Quines són les quatre formes correctes de «manyac»?",["manyag, manyaga, manyags, manyagues","manyac, manyaga, manyacs, manyagues","manyac, manyaca, manyacs, manyaques"],1,"Masculí en -c (manyac) i femení amb -g- (manyaga, manyagues)."],
   ["Quines són les quatre formes de «lleig»?",["lleig, lleja, lleigs, lleges","lleig, lletja, lleigs (o lletjos), lletges","lleig, lleiga, lleigs, lleigues"],1,"Lleig porta -tj- / -tg- al femení: lletja, lletges."],
   ["Com s'escriu el femení plural de «descalç»?",["descalçes","descalces","descalçats"],1,"Davant de e, la ç es torna c: descalces."],
   ["Quin és el femení singular i plural de «poruc»?",["poruca, poruques","poruga, porugues","poruga, poruges"],1,"La -c passa a -g- i davant de e cal -gu-: poruga, porugues."],
   ["Quines són les quatre formes de «mig»?",["mig, mija, migs, miges","mig, mitja, mitjos, mitges","mig, miga, migs, migues"],1,"Canvi -ig → -tj- / -tg-: mitja, mitges."],
   ["Quin és el femení plural de «bonic»?",["bonices","bonigues","boniques"],2,"Davant de e, la c passa a qu: boniques."],
   ["Quines són les quatre formes de «boig»?",["boig, boja, bojos, boges","boig, botja, botjos, botges","boig, boiga, boigs, boigues"],0,"Boig fa -j- / -g- (sense t): boja, bojos, boges."],
   ["Quin és el femení singular de «gros»?",["grosa","grossa","groça"],1,"Gros dobla la s: grossa, grossos, grosses."],
   ["Quines són les quatre formes de «groc»?",["groc, groca, grocs, groques","groc, groga, grocs, grogues","grog, groga, grogs, grogues"],1,"Igual que poruc i manyac: groc, groga, grocs, grogues."]
  ]},

 {id:"invariables",frases:"fr-formes-adj",practica:"clf-invariables",
  esquema:{titol:"Els 4 grups d'adjectius invariables",html:"<table><tr><th>Grup</th><th>Exemples invariables</th><th>Excepcions (SÍ que canvien)</th></tr><tr><td><b>Consonant</b></td><td>actual, cruel, <b>fàcil</b>, <b>dòcil</b>, constant, diferent, <b>gegant</b></td><td><b>paral·lel/a</b>, <b>tranquil/·la</b>, calent/a, valent/a, corpulent/a</td></tr><tr><td><b>-e o -re</b></td><td>xerraire, amable, alegre, uniforme, bilingüe</td><td><b>pobre/a</b>, <b>negre/a</b>, agre/a, tendre/a, neutre/a</td></tr><tr><td><b>-a (m. i f.)</b></td><td>agrícola, cosmopolita, indígena, nòmada, pirata</td><td>—</td></tr><tr><td><b>-ç</b> (sing. inv., pl. var.)</td><td><b>capaç</b>, <b>feroç</b>, <b>feliç</b>, <b>ineficaç</b> → -ços / <b>-ces</b></td><td>—</td></tr></table>"},
  ic:"🛡️",col:"#ea580c",titol:"Els adjectius invariables",font:"Unitat 3",
  idea:"Els adjectius invariables tenen la mateixa forma per al masculí i el femení: un patinet actual, una bicicleta actual.",
  pts:[
   "<b>Acaben en consonant:</b> <i>actual, cruel, fàcil, dòcil, hàbil, constant, diferent, familiar, superior</i>. <b>Excepcions</b> (sí que canvien): <i>paral·lel/paral·lela, tranquil/tranquil·la, calent/calenta, valent/valenta, corpulent/corpulenta, fraudulent/fraudulenta</i>.",
   "<b>Acaben en -e o -re:</b> <i>xerraire, rectangle, unànime, amable, uniforme, bilingüe, alegre</i>. <b>Excepcions</b> (sí que canvien): <i>pobre/pobra, negre/negra, agre/agra, tendre/tendra, neutre/neutra</i>.",
   "<b>Acaben en -a en tots dos gèneres:</b> <i>agrícola, cavernícola, cosmopolita, indígena, nòmada, persa, pirata, suïcida</i>.",
   "<b>Acaben en -ç:</b> són <b>invariables en singular</b> però <b>variables en plural</b>: <i>feliç → feliços, felices</i> · <i>capaç → capaços, capaces</i> · <i>feroç → feroços, feroces</i> · <i>ineficaç → ineficaços, ineficaces</i>.",
   "<b>Cas especial «gegant»:</b> el nom té dues formes (<i>el gegant, la geganta</i>), però l'adjectiu és <b>invariable</b>: <i>una tortuga gegant, unes tortugues gegants</i>.",
   "<b>Accent dels -il:</b> les paraules planes acabades en <b>-il</b> porten accent: <b>fàcil, dòcil, hàbil</b>."
  ],
  truc:"La <b>-ç</b> és tímida en singular (<i>feliç</i> per a tots dos) però en plural es retrata: <b>feliços, felices</b> (i davant de e, sempre <b>c</b>!).",
  compte:"Tres trampes segures a l'examen: 1) escriure «capaçes» o «feroçes» (és <b>capaces, feroces</b>!); 2) oblidar l'accent a <b>fàcil, dòcil</b>; 3) escriure «una tortuga geganta» (l'adjectiu és <b>gegant</b>!).",
  fc:[
   ["4 formes de «capaç» i «feroç»","capaç, capaç, capaços, capaces · feroç, feroç, feroços, feroces."],
   ["4 formes de «fàcil» i «dòcil»","fàcil, fàcil, fàcils, fàcils · dòcil, dòcil, dòcils, dòcils (tots amb accent!)."],
   ["Per què diem «una tortuga gegant»?","Perquè l'adjectiu «gegant» és invariable («geganta» només és el nom de la festa major)."],
   ["Excepcions en consonant que SÍ canvien","paral·lel/a, tranquil/·la, calent/a, valent/a, corpulent/a, fraudulent/a."],
   ["Excepcions en -e / -re que SÍ canvien","pobre/a, negre/a, agre/a, tendre/a, neutre/a."],
   ["Per què «fàcil» i «dòcil» porten accent?","Perquè són paraules planes acabades en -il (no acaba en a, e, i, o, u, as, es, is, os, us, en, in)."]
  ],
  q:[
   ["Quines són les quatre formes correctes de «capaç»?",["capaç, capaça, capaços, capaçes","capaç, capaç, capaços, capaces","capaç, capaç, capaçs, capaçs"],1,"Invariable en singular (capaç) i variable en plural (capaços, capaces amb c)."],
   ["Quines són les quatre formes correctes de «ineficaç»?",["ineficas, ineficas, ineficaços, ineficaçes","ineficaç, ineficaç, ineficaços, ineficaces","ineficaç, ineficaça, ineficaços, ineficaces"],1,"Acaba en -ç, invariable en singular i -ços / -ces en plural."],
   ["Com s'escriuen correctament aquests dos adjectius?",["facil i docil","fàcil i dòcil","fàcila i dòcila"],1,"Són invariables i porten accent perquè són planes acabades en -il."],
   ["Per què diem «una tortuga gegant» i no «una tortuga geganta»?",["Perquè «gegant» és un verb que no canvia de gènere ni nombre","L'adjectiu «gegant» és invariable («geganta» és el nom)","Perquè «tortuga» és un nom masculí quan acompanya un adjectiu"],1,"El nom fa el gegant / la geganta; l'adjectiu és invariable: gegant, gegants."],
   ["Quin d'aquests adjectius acabats en consonant SÍ que canvia en femení?",["actual","cruel","paral·lel"],2,"Paral·lel fa paral·lela (i tranquil → tranquil·la, valent → valenta)."],
   ["Quin d'aquests adjectius acabats en -e / -re SÍ que canvia en femení?",["alegre","amable","pobre"],2,"Pobre fa pobra (i negre → negra, tendre → tendra, agre → agra, neutre → neutra)."],
   ["Quines són les quatre formes de «tranquil»?",["tranquil, tranquil, tranquils, tranquils","tranquil, tranquil·la, tranquils, tranquil·les","tranquil, tranquila, tranquils, tranquiles"],1,"És una excepció variable i porta ela geminada (l·l) en femení!"],
   ["Quines són les quatre formes de «feroç»?",["feroç, feroç, feroços, feroces","feroç, feroça, feroços, feroçes","feroç, feroç, feroçs, feroces"],0,"Mateix patró que capaç i feliç: feroç, feroç, feroços, feroces."],
   ["Quin d'aquests adjectius acabats en -a serveix per a tots dos gèneres?",["cosmopolita","bonica","groga"],0,"Agrícola, cosmopolita, indígena, nòmada, persa, pirata són invariables en -a."]
  ]},

 // ==================== PART 4 · LA COMA ====================
 {id:"usos-coma",frases:"fr-comes",practica:"mc-coma",
  esquema:{titol:"Els 8 usos de la coma (VSICCAEV)",html:"<table><tr><th>Ús</th><th>Exemple</th></tr><tr><td><b>1 · Vocatiu</b></td><td><b>Sandra,</b> em pots dir quin dia és?</td></tr><tr><td><b>2 · Sèrie</b></td><td>Una carpeta<b>,</b> unes tisores<b>,</b> un regle i un bolígraf.</td></tr><tr><td><b>3 · Incís</b></td><td>El ciríl·lic<b>,</b> l'alfabet de les llengües eslaves<b>,</b> té 33 lletres.</td></tr><tr><td><b>4 · Connector</b></td><td>Han acabat el pont nou; <b>per tant,</b> no passarem pel vell.</td></tr><tr><td><b>5 · Circumstancial</b></td><td><b>Abans de començar,</b> deixeu-me presentar els músics.</td></tr><tr><td><b>6 · Adversativa</b></td><td>M'agradaria estudiar més<b>, però</b> no sé com fer-ho.</td></tr><tr><td><b>7 · Element conegut</b></td><td><b>Aquest jersei,</b> no el fiquis mai a la rentadora.</td></tr><tr><td><b>8 · Verb sobreentès</b></td><td>Veí s'escriu amb accent i veïna<b>,</b> amb dièresi.</td></tr></table>"},
  ic:"✏️",col:"#dc2626",titol:"Els 8 usos de la coma",font:"Unitat 3",
  idea:"La coma indica una pausa menor i separa elements d'una mateixa oració. Té 8 usos habituals que pots recordar amb el truc VSICCAEV.",
  pts:[
   "<b>1 · Vocatiu:</b> nom amb què cridem l'atenció d'algú (<i>Sandra, em pots dir quin dia és? · Escolteu, nois, a la biblioteca…</i>).",
   "<b>2 · Sèrie:</b> enumeració d'elements (<i>Heu de dur una carpeta, unes tisores, un regle i un bolígraf.</i>).",
   "<b>3 · Incís:</b> explicació intercalada enmig de l'oració, sempre entre <b>dues comes</b> (<i>El ciríl·lic, l'alfabet de les llengües eslaves, té 33 lletres.</i>).",
   "<b>4 · Connector:</b> connector entre oracions (<i>Han acabat el pont nou; per tant, ja no haurem de passar pel vell.</i>).",
   "<b>5 · Circumstancial:</b> complement de temps, lloc o condició posat al davant (<i>Abans de començar, deixeu-me presentar els músics.</i>).",
   "<b>6 · Adversativa:</b> davant de <i>però</i>, <i>sinó que</i>… (<i>M'agradaria estudiar més, però no sé com fer-ho.</i>).",
   "<b>7 · Element conegut:</b> el tema, posat al marge de l'oració (<i>Aquest jersei, no el fiquis mai a la rentadora.</i>).",
   "<b>8 · Verb sobreentès:</b> la coma ocupa el lloc del verb que no es repeteix (<i>La paraula veí s'escriu amb accent i la paraula veïna, amb dièresi.</i>).",
   "⚠ <i>Dubte per comentar a classe:</i> en una frase com «La tundra, d'un fragant verd marronós, esquitxa l'escena», «d'un fragant verd marronós» és una explicació intercalada (un <b>incís</b>); si en algun exercici de classe ho classifiquen diferent, pregunta-ho al profe."
  ],
  truc:"<b>Vaig Sopar I Comprar Croquetes, Amanida, Enciam i Verdura:</b> <b>V</b>ocatiu, <b>S</b>èrie, <b>I</b>ncís, <b>C</b>onnector, <b>C</b>ircumstancial, <b>A</b>dversativa, <b>E</b>lement conegut, <b>V</b>erb sobreentès.",
  compte:"Abans de triar l'ús, pregunta't què hi ha entre les comes: un nom de persona a qui parles → <b>vocatiu</b>; una explicació intercalada → <b>incís</b>; un «quan», «si», «abans de» al principi → <b>circumstancial</b>.",
  fc:[
   ["Truc dels 8 usos de la coma","VSICCAEV: Vocatiu, Sèrie, Incís, Connector, Circumstancial, Adversativa, Element conegut, Verb sobreentès."],
   ["Diferència entre vocatiu i incís","Vocatiu = nom de la persona a qui parlem (Pau,). Incís = explicació intercalada entre dues comes (el meu preferit,)."],
   ["Què és un circumstancial amb coma?","Un complement de temps, lloc o condició posat al davant (Abans de començar, …)."],
   ["Què és la coma d'adversativa?","La coma que va davant de «però» o «sinó que»."],
   ["Què és la coma de verb sobreentès?","La coma que ocupa el lloc d'un verb que no es repeteix (veí s'escriu amb accent i veïna, amb dièresi)."],
   ["Què és l'element conegut?","El tema posat al marge de l'oració (Aquest jersei, no el fiquis a la rentadora)."]
  ],
  q:[
   ["Quin ús té la coma a «Escolteu, nois, a la biblioteca no es pot parlar»?",["Vocatiu","Incís","Sèrie"],0,"«Nois» és a qui cridem l'atenció: vocatiu."],
   ["Quin ús tenen les comes a «L'avi, el meu avi de Calaf, va trobar unes fotos»?",["Vocatiu","Incís","Connector"],1,"«El meu avi de Calaf» és una explicació intercalada entre dues comes."],
   ["Quin ús té la coma a «Després de sopar, ens les va ensenyar»?",["Circumstancial","Adversativa","Verb sobreentès"],0,"Complement de temps desplaçat al davant de l'oració."],
   ["Quin ús té la coma a «Estava cansat; en canvi, la seva germana volia continuar»?",["Connector","Sèrie","Element conegut"],0,"«En canvi» és un connector entre oracions."],
   ["Quin ús té la coma a «No va estudiar gaire, però va aprovar»?",["Connector","Coordinació adversativa","Circumstancial"],1,"Davant de «però» o «sinó que» → coordinació adversativa."],
   ["Quin ús té la coma a «En Marc juga a futbol i la Carla, a bàsquet»?",["Verb sobreentès","Incís","Vocatiu"],0,"La coma substitueix el verb «juga», que no es repeteix."],
   ["Quin ús té la coma a «Ha mirat al sofà, al calaix, a la motxilla i a la cuina»?",["Sèrie","Incís","Connector"],0,"Enumera una sèrie d'elements."],
   ["Quin ús té la coma a «Aquest jersei, no el fiquis mai a la rentadora»?",["Element conegut","Verb sobreentès","Sèrie"],0,"Posa el tema («aquest jersei») al marge de l'oració."],
   ["On falten les comes a «Escolta Pau aquest llibre el meu preferit és d'aventures»?",["Escolta, Pau, aquest llibre, el meu preferit, és d'aventures.","Escolta Pau, aquest llibre el meu preferit, és d'aventures.","Escolta, Pau aquest llibre, el meu preferit és, d'aventures."],0,"«Pau» és vocatiu (entre comes) i «el meu preferit» és incís (entre comes)."]
  ]},

 {id:"no-coma",frases:"fr-textos-coma",practica:"err-cat3",
  esquema:{titol:"Les 3 regles d'or (on NO va la coma)",html:"<div class='esq-col'><div style='background:#fee2e2'>🚫 <b>Subjecte + Verb</b><br><i>La directora ha encarregat…</i><br>Mai una coma sola al mig!</div><div style='background:#fef3c7'>✂️ <b>Incís = 2 comes</b><br><i>Els ocells<b>,</b> quan es fa fosc<b>,</b> s'ajoquen.</i><br>S'obre i es tanca!</div><div style='background:#dcfce7'>↩️ <b>Davant de però</b><br><i>…fins al final<b>,</b> però no…</i><br>Mai darrere de però!</div></div>"},
  ic:"🚫",col:"#be123c",titol:"On no va mai la coma",font:"Unitat 3",
  idea:"No hem d'escriure mai una coma entre el subjecte i el verb de l'oració. Si al mig hi ha un incís, s'obre i es tanca amb dues comes.",
  pts:[
   "<b>Subjecte i verb són inseparables:</b> <i>La directora ha encarregat una feina</i> ✓ · <i>El germà gran de la Carla juga a bàsquet</i> ✓. Mai no hi posis una coma al mig, encara que el subjecte sigui llarg!",
   "<b>Incís entre subjecte i verb:</b> si hi intercales una explicació, ha de portar <b>dues comes</b> (una obre i una tanca): <i>Els ocells, quan es fa fosc, s'ajoquen a les branques</i> ✓. Mai una sola coma!",
   "<b>Amb «però»:</b> la coma va <b>davant</b>, mai darrere: <i>Va lluitar fins al final, però no se'n va sortir</i> ✓ («però, no se'n va sortir» ✘)."
  ],
  truc:"<b>Subjecte i verb són inseparables:</b> entre ells, mai una coma sola!",
  compte:"Aquest és l'error més repetit de tota la unitat! Repassa sempre el teu escrit abans de lliurar per comprovar: 1) cap coma entre subjecte i verb; 2) cap incís a mig tancar; 3) cap coma darrere de «però».",
  fc:[
   ["On no va mai la coma?","Entre el subjecte i el verb de l'oració."],
   ["«La directora, li ha encarregat una feina.» Quin és l'error?","Hi ha una coma entre el subjecte (la directora) i el verb (li ha encarregat)."],
   ["«Els ocells, quan es fa fosc s'ajoquen.» Quin és l'error?","L'incís està obert però no tancat: falta la segona coma darrere de «fosc»."],
   ["On va la coma amb «però»?","Sempre davant de «però», mai darrere."],
   ["«El germà gran de la Carla, juga a bàsquet.» Per què és dolenta?","Encara que el subjecte sigui llarg, no es pot posar coma entre subjecte i verb."]
  ],
  q:[
   ["Quina d'aquestes frases està ben puntuada?",["La directora, ha encarregat una feina.","La directora ha encarregat una feina.","La directora ha encarregat, una feina."],1,"Mai no es posa coma entre el subjecte i el verb."],
   ["Per què està malament «Els alumnes de primer, han guanyat el concurs»?",["Separa el subjecte del verb amb una coma","Perquè falta un punt i coma darrere de la paraula «concurs»","Perquè «els alumnes de primer» és un vocatiu i necessita dues comes"],0,"Subjecte i verb no se separen mai amb una coma sola."],
   ["Quina frase té l'incís ben puntuat?",["Els ocells, quan es fa fosc s'ajoquen.","Els ocells quan es fa fosc, s'ajoquen.","Els ocells, quan es fa fosc, s'ajoquen."],2,"Un incís sempre porta dues comes: una per obrir i una per tancar."],
   ["On va la coma quan fem servir «però»?",["Darrere de «però»","Davant de «però»","Tant davant com darrere"],1,"«Va lluitar fins al final, però no se'n va sortir.»"],
   ["Quina frase està mal puntuada?",["Va estudiar molt, però estava nerviós.","Va estudiar molt però, estava nerviós.","Estava nerviós; per tant, va respirar fons."],1,"Mai no va coma darrere de «però»!"],
   ["«La paraula harmonia, s'escriu amb hac.» Quin error té?",["Falta una segona coma darrere de «s'escriu» per tancar l'incís","Coma prohibida entre el subjecte i el verb","«Harmonia» no porta hac i s'hauria de separar amb punt i coma"],1,"«La paraula harmonia» és el subjecte i «s'escriu» el verb: sense coma."],
   ["«El germà gran de la Carla, juga a bàsquet.» Per què sobra la coma?",["Perquè el subjecte és massa llarg i llavors s'hi ha de posar un punt","Mai coma entre subjecte i verb, encara que sigui llarg","Perquè «Carla» és un nom propi i no pot portar mai coma al darrere"],1,"Encara que el subjecte tingui diverses paraules, no se separa del verb."],
   ["Si un alumne escriu «Sobra una coma» per explicar «La directora, li ha encarregat una feina», què li falta per tenir nota màxima?",["Explicar la regla: mai coma entre subjecte i verb","Canviar la coma per un interrogant i reescriure tot el paràgraf","Afegir dues comes més darrere del verb per convertir-ho en incís"],0,"Sempre cal dir quina regla es trenca i escriure la frase bé."],
   ["Quina frase respecta totes les regles de la coma?",["La meva germana, que viu a Calaf, vindrà demà, però marxarà d'hora.","La meva germana, que viu a Calaf vindrà demà però, marxarà d'hora.","La meva germana que viu a Calaf, vindrà demà, però, marxarà d'hora."],0,"Incís obert i tancat + coma davant de «però»!"]
  ]}
];

const OB=[
 {t:"1.1 · Llegir un diàleg: canvi d'actitud",
  q:"Al text <i>«El calaix de l'avi»</i>, en Pol obre un calaix ple de records antics amb la seva germana Laia. Explica <b>com canvia la seva actitud</b> al principi i al final de la història, i cita una frase d'exemple per a cada moment.",
  p:["al principi s'avorreix / passa de tot","Bah, això són trastos","al final està interessat / respecte","medalla amb molta cura"],
  m:"Al principi en Pol passa de tot, s'avorreix i no valora les coses velles: diu «Bah, això són trastos». Al final, després d'escoltar la història de l'avi, està molt interessat i ho tracta tot amb respecte: «En Pol va agafar la medalla amb molta cura, com si fos de vidre»."},

 {t:"1.1 · Tema vs detall a «Conversa al parc»",
  q:"Quin és el <b>tema</b> de «Conversa al parc»? Després explica per què la frase <i>«El papà té un 1400 i la mamà, un 600»</i> <b>no</b> és el tema del text, encara que sigui veritat.",
  p:["masclisme","diferències socials","anys 60","detall","no parla de tot el diàleg"],
  m:"El tema de «Conversa al parc» és com dos nens dels anys 60 deixen veure, parlant de coses quotidianes, el masclisme i les diferències socials amb què els han educat. «El papà té un 1400 i la mamà, un 600» és veritat, però només és un detall que surt en un moment del text, no la idea global de tot el diàleg."},

 {t:"1.2 · Les 4 maneres de reproduir la veu i discurs indirecte",
  q:"Explica la diferència entre el <b>discurs directe dirigit</b> i el <b>discurs indirecte</b> (parla de tots dos). Després reescriu aquestes dues frases en estil indirecte:<br>1) «—Què feu, xafarders? —va preguntar l'avi, rient.»<br>2) «—Tinc un gosset de debò —va dir la nena.»",
  p:["guions i paraules exactes","ho explica el narrador sense guions","els va preguntar què feien","que tenia un gosset de debò"],
  m:"Al discurs directe dirigit hi ha un narrador, però copia les paraules exactes del personatge amb guions («—preguntà el nen»). A l'indirecte, el narrador explica amb les seves paraules el que han dit («va dir que…», «va preguntar si…»), sense guions. Reescriptura: 1) L'avi, rient, els va preguntar què feien. 2) La nena va dir que tenia un gosset de debò."},

 {t:"1.3 · Les interjeccions",
  q:"Escriu una interjecció per <b>advertir</b>, una per <b>demanar confirmació</b> i una per mostrar <b>incredulitat</b>. Després explica què expressen <b>«Bah!»</b> i <b>«Ves per on!»</b>.",
  p:["Ep / compte","entesos / oi","Sí home / be negre","indiferència","estranyesa"],
  m:"Advertir: «Ep!» o «Compte!». Demanar confirmació: «Entesos?», «Oi?» o «No trobes?». Incredulitat: «Sí home!» o «I un be negre!». «Bah!» expressa indiferència (no m'importa) i «Ves per on!» expressa estranyesa."},

 {t:"2.1 · Propietats del text i connectors",
  q:"Un alumne ha escrit: <i>«Aquest any ha plogut molt poc. <b>Malgrat tot</b>, els embassaments estan gairebé buits.»</i><br>a) Quin connector hi hauria d'anar i per què?<br>b) Quina de les tres propietats del text falla aquí i per què?",
  p:["Per tant / En conseqüència","conseqüència, no contrast","cohesió","lliga les parts del text"],
  m:"a) Hi hauria d'anar «Per tant» o «En conseqüència», perquè que els embassaments estiguin buits és la conseqüència d'haver plogut poc, no un contrast. b) Afecta la cohesió, perquè els connectors són el que lliga les parts del text i aquí enllacen malament dues idees que tenen sentit."},

 {t:"2.2 · Text oral i text escrit",
  q:"Explica <b>dues diferències</b> entre el text oral i el text escrit (per a cada diferència, parla dels <b>dos costats</b>). Després explica per què diem que l'oral depèn del <b>context extralingüístic</b> i posa'n un exemple.",
  p:["efímer","durador","espontani","elaborat","mateix lloc i gestos","Posa-ho aquí / a la galta"],
  m:"1) El text oral és efímer (només el sents una vegada) i l'escrit és durador (el pots rellegir). 2) L'oral és espontani (improvisat, amb pauses i frases curtes) i l'escrit és elaborat (planificat i amb puntuació). L'oral depèn del context extralingüístic perquè emissor i receptor són al mateix lloc i s'entenen amb el que veuen: per exemple, «Posa-ho aquí» assenyalant la taula, o «aquí, a la galta» assenyalant una foto."},

 {t:"2.3 · Interlocutors i llenguatge no verbal",
  q:"Què són els <b>interlocutors</b> i què fan en un diàleg? Després explica quina expressió encaixa quan la Laia veu que en Pol s'ha acabat totes les galetes i arrufa les celles, i per què no serveix <i>«Estic ben tip!»</i>.",
  p:["persones que participen","intercanvien emissor i receptor","Quina barra que té","molesta per l'abús","qui ja ha menjat prou"],
  m:"Els interlocutors són les persones que participen en un diàleg i es van intercanviant els papers d'emissor i receptor per torns. A la situació de les galetes encaixa «Quina barra que té!» perquè la Laia arrufa les celles molesta per l'abús d'en Pol; en canvi, «Estic ben tip!» ho diu qui ja ha menjat prou."},

 {t:"2.4 · Els 4 gèneres dialogats",
  q:"Digues els <b>quatre gèneres</b> dels textos orals dialogats. Després explica quina diferència hi ha entre un <b>col·loqui</b> i un <b>debat</b> (parla de tots dos).",
  p:["Conversa","entrevista","després d'un acte","moderador","opinions contraposades / dos bàndols","tema controvertit"],
  m:"Els quatre gèneres dialogats són la conversa, l'entrevista, el col·loqui i el debat. Al col·loqui, diverses persones intercanvien opinions amb un moderador després d'un acte (com una conferència o una pel·lícula). Al debat, persones amb opinions contraposades (dos bàndols) discuteixen un tema controvertit, també amb moderador."},

 {t:"2.5 · Les 5 parts de la conversa espontània",
  q:"Digues en ordre les <b>cinc parts</b> d'una conversa espontània. Després explica la diferència entre les dues últimes parts i posa un exemple de cada una.",
  p:["obertura","orientació","desenvolupament","conclusió: acord o desacord","tancament: comiat / adeu"],
  m:"Les cinc parts són: 1) obertura, 2) orientació, 3) desenvolupament, 4) conclusió i 5) tancament. A la conclusió els interlocutors arriben a un acord o desacord sobre el tema («—Doncs demà repassem junts, d'acord? —D'acord!»). Al tancament es diuen adeu i s'acaba la conversa («—Me'n vaig a sopar. Adeu! —Adeu, fins demà!»)."},

 {t:"3.2 · La concordança de l'adjectiu",
  q:"Corregeix l'adjectiu de cada frase i escriu la <b>regla</b> que s'ha oblidat:<br>1) Ens han robat una joia i un rellotge molt <u>valuoses</u>.<br>2) Les paraules de l'Anna van ser <u>desmesurats</u>.<br>3) Voldria una bufanda i una gorra <u>vermell</u>.",
  p:["valuosos","masculí plural","desmesurades","concorda amb el subjecte","vermelles","femení plural"],
  m:"1) valuosos: quan hi ha un nom femení i un de masculí, l'adjectiu va en masculí plural. 2) desmesurades: darrere del verb «ser», l'adjectiu concorda amb el subjecte («les paraules», femení plural). 3) vermelles: amb dos noms femenins, l'adjectiu va en femení plural."},

 {t:"3.3 · Marques de gènere i nombre",
  q:"Escriu el femení singular i els dos plurals de <b>manyac</b>, <b>lleig</b>, <b>descalç</b> i <b>poruc</b>. Després explica per què «poruc» canvia la lletra final en femení.",
  p:["manyaga, manyacs, manyagues","lletja, lletges","descalça, descalços, descalces","poruga, porucs, porugues","mantenir el so"],
  m:"manyac, manyaga, manyacs, manyagues · lleig, lletja, lleigs (o lletjos), lletges · descalç, descalça, descalços, descalces · poruc, poruga, porucs, porugues. En afegir la -a, la c canvia a g (i -gues al plural) per mantenir el so."},

 {t:"3.4 · Els adjectius invariables",
  q:"Escriu el femení singular i els dos plurals de <b>capaç</b>, <b>feroç</b> i <b>fàcil</b>. Després explica per què diem <i>«una tortuga gegant»</i> i no amb <i>-a</i> final.",
  p:["capaços, capaces","feroços, feroces","fàcils","adjectiu invariable","femení del nom"],
  m:"capaç, capaç, capaços, capaces · feroç, feroç, feroços, feroces (davant de e la ç es torna c!) · fàcil, fàcil, fàcils, fàcils (amb accent!). Diem «una tortuga gegant» perquè l'adjectiu «gegant» és invariable; «la geganta» només és el femení del nom."},

 {t:"4.1 · Els 8 usos de la coma",
  q:"Explica quina diferència hi ha entre la coma d'un <b>vocatiu</b> i les comes d'un <b>incís</b>. Després escriu un exemple amb cadascun (per exemple parlant amb la Marta sobre l'avi de Calaf) i recorda un tercer ús com el de <b>circumstancial</b>.",
  p:["nom de la persona a qui cridem","explicació intercalada entre dues comes","Marta,","el meu avi de Calaf,","Després de sopar,"],
  m:"El vocatiu és el nom de la persona a qui cridem («Marta, saps què va passar ahir?»). L'incís és una explicació intercalada enmig de l'oració i va sempre entre dues comes («L'avi, el meu avi de Calaf, va trobar unes fotos velles»). Un circumstancial de temps al davant també porta coma («Després de sopar, ens les va ensenyar»)."},

 {t:"4.2 · On no va mai la coma",
  q:"Corregeix aquestes tres frases i explica quina <b>regla</b> trenca cadascuna:<br>1) «La directora, li ha encarregat una feina molt delicada.»<br>2) «Els ocells, quan es fa fosc s'ajoquen a les branques.»<br>3) «M'agradaria venir però, avui no puc.»",
  p:["mai coma entre subjecte i verb","obrir i tancar amb dues comes","davant de però, mai darrere","sense coma darrere directora"],
  m:"1) «La directora li ha encarregat una feina molt delicada.» (sense coma darrere directora): no es pot posar mai coma entre el subjecte i el verb. 2) «Els ocells, quan es fa fosc, s'ajoquen a les branques.»: l'incís sempre s'ha d'obrir i tancar amb dues comes. 3) «M'agradaria venir, però avui no puc.»: amb «però», la coma va davant de però, mai darrere."}
];

// 👾 Boss del món: El Lladre de Comes (sprite 16×16 propi + melodia pròpia)
ASSIG.boss={
 nom:"El Lladre de Comes",
 fx:"espiral",
 ic:"🗣️",
 tret:"llapis",
 atac:"taca",
 mort:"goma",
 rotul:"DIÀLEG PERFECTE!",
 em:["🗣️","✏️","✨","🏆"],
 pix:[
  ".....KKKKKK.....",
  "...KKYYYYYYKK...",
  "..KYMMMMMMMMYK..",
  ".KYMMWWWWWWMMYK.",
  ".KMMWWKWWKWWMMK.",
  "KMMMWWKKWWKKMMMK",
  "KMMMWWWWWWWWMMMK",
  "KMMMWWRWWWRWMMMK",
  ".KMMWWKKKKWWMMK.",
  ".KYMMMMMMMMMMYK.",
  "..KKMMMMMMYMMYK.",
  "....KKKKKMMMYK..",
  ".......KMMMYK...",
  "......KMMMYK....",
  ".....KMMYK......",
  ".....KKKK......."
 ],
 bpm:134,
 timbre:"metall",
 notes:"C5:1 E5:1 G5:2 E5:1 F5:1 D5:2 B4:1 G4:1 C5:2 _:1 D5:1 E5:1 F5:1 G5:2 A5:1 G5:1 F5:1 E5:1 D5:1 C5:3"
};

//@inclou eines/marca-llengua.js
