// ===================== 🇪🇸 INTERFÍCIE EN CASTELLÀ DINS DEL MÓN (motor/eines/ui-es.js) =====================
// Al món de Castellano, els textos del motor que surten DINS del contingut (#app: activitats, jocs, test, inici, «Com vaig»)
// passen al castellà. La capçalera i el menú es queden en català, iguals a tots els mons.
// S'inclou a les dades del món amb  //@inclou eines/ui-es.js  (només als mons en castellà).
// Com funciona: un MutationObserver mira el que s'afegeix a #app i canvia les frases del motor (UIES, de més llarga a més
// curta) als nodes de text i als atributs aria-label, title i placeholder. El contingut del món ja és en castellà i no es toca.
// Per afegir una frase: una entrada [català, castellà] o [/regex/, "castellà amb $1"]. Prova: motor/prova-ui-es.js.
const UIES=[
 // --- frases amb buits
 ["Toca la paraula que falta.","Toca la palabra que falta."],["Escriu la paraula que falta.","Escribe la palabra que falta."],
 ["Escriu el verb del parèntesi en la forma correcta.","Escribe el verbo del paréntesis en la forma correcta."],
 ["Toca les paraules en ordre per fer la frase.","Toca las palabras en orden para formar la frase."],
 ["Omple els buits tocant les paraules del banc. Per començar per un altre buit, toca'l primer.","Rellena los huecos tocando las palabras del banco. Para empezar por otro hueco, tócalo primero."],
 ["Omple els buits d'un en un, en ordre, tocant les paraules del banc.","Rellena los huecos uno a uno, en orden, tocando las palabras del banco."],
 ["Omple aquest buit","Rellena este hueco"],["❌ No és aquesta.","❌ No es esta."],["No és aquesta.","No es esta."],["Torna-ho a provar.","Vuelve a intentarlo."],
 ["❌ Encara no.","❌ Todavía no."],["✏️ Primer escriu la resposta.","✏️ Primero escribe la respuesta."],
 [/Comença per «([^»]*)» i són (\d+) paraules\./g,"Empieza por «$1» y son $2 palabras."],[/Comença per «([^»]*)» i és una sola paraula\./g,"Empieza por «$1» y es una sola palabra."],
 ["👉 Aquí hi va","👉 Aquí va"],["Continua amb els altres.","Sigue con los demás."],["Continua amb el següent.","Sigue con el siguiente."],
 ["👉 Fixa-t'hi bé: així queda la frase.","👉 Fíjate bien: así queda la frase."],[/Tu has escrit «/g,"Tú has escrito «"],
 ["✅ Molt bé! Bé a la primera.","✅ ¡Muy bien! A la primera."],["Escolta-la primer","Escúchala primero"],["Escolta-la","Escúchala"],
 ["🎤 Ara digues-la tu en veu alta, un cop.","🎤 Ahora dila tú en voz alta, una vez."],["🗣️ Què vol dir?","🗣️ ¿Qué significa?"],["En català:","En catalán:"],
 ["🔎 Hi falta:","🔎 Falta:"],["Següent frase ▶","Siguiente frase ▶"],["Veure el resultat 🏁","Ver el resultado 🏁"],
 ["👀 Fixa't en la paraula subratllada.","👀 Fíjate en la palabra subrayada."],["👆 Tria","👆 Elige"],["⌨️ Escriu","⌨️ Escribe"],["🔀 Ordena","🔀 Ordena"],
 ["Escriu aquí","Escribe aquí"],["Escriu la resposta","Escribe la respuesta"],[/^Frase (\d+) de (\d+)$/g,"Frase $1 de $2"],
 ["Has completat","Has completado"],["bé a la primera i","bien a la primera y"],["bé a la primera","bien a la primera"],
 ["amb algun error. Les fallades tornaran a «🔁 Repassa els teus errors».","con algún error. Las falladas volverán a «🔁 Repasa tus errores»."],
 ["amb algun error","con algún error"],["Les fallades tornaran a «🔁 Repassa els teus errors»","Las falladas volverán a «🔁 Repasa tus errores»"],
 ["✍️ Frases que et van enganyar","✍️ Frases que te engañaron"],
 // --- pinta les paraules
 ["Tria un color i toca les paraules per pintar-les. Quan les tinguis totes, comprova.","Elige un color y toca las palabras para pintarlas. Cuando las tengas todas, comprueba."],
 ["🖍️ Pinta","🖍️ Pinta"],["sense pintar","sin pintar"],["Color per pintar","Color para pintar"],["✏️ Encara hi ha paraules sense pintar.","✏️ Todavía hay palabras sin pintar."],
 [/Hi ha 1 paraula mal pintada \(en vermell\)\./g,"Hay 1 palabra mal pintada (en rojo)."],[/Hi ha (\d+) paraules mal pintades \(en vermell\)\./g,"Hay $1 palabras mal pintadas (en rojo)."],
 [/Mira «([^»]*)» un altre cop: quin paper hi fa\?/g,"Mira «$1» otra vez: ¿qué papel tiene?"],["✅ Ara sí!","✅ ¡Ahora sí!"],["👉 Fixa-t'hi bé: així queda pintada.","👉 Fíjate bien: así queda pintada."],
 [/Has pintat /g,"Has pintado "],
 // --- troba l'error
 [/^Exercici (\d+) de (\d+)$/g,"Ejercicio $1 de $2"],["Pas 1 de 3 · Troba la línia","Paso 1 de 3 · Encuentra la línea"],
 ["ha fet aquest exercici i hi ha","ha hecho este ejercicio y hay"],["un error","un error"],["Toca la línia que està malament.","Toca la línea que está mal."],
 ["❌ Així NO s'escriu (busca l'error)","❌ Así NO se escribe (busca el error)"],["Aquesta línia està bé.","Esta línea está bien."],["Busca'n una altra.","Busca otra."],
 ["🎯 L'has trobada!","🎯 ¡La has encontrado!"],["Pas 2 de 3 · Per què està malament?","Paso 2 de 3 · ¿Por qué está mal?"],
 ["👏 Exacte!","👏 ¡Exacto!"],["No ben bé.","No del todo."],["✍️ Pas 3 de 3 · Escriu-ho bé tu","✍️ Paso 3 de 3 · Escríbelo bien tú"],
 ["Escriu el resultat","Escribe el resultado"],["❌ La resposta correcta és","❌ La respuesta correcta es"],
 ["Mira com queda l'exercici corregit.","Mira cómo queda el ejercicio corregido."],["Mira la llibreta ▶","Mira la libreta ▶"],
 ["❌ No és correcte.","❌ No es correcto."],["✅ Molt bé! Ja has detectat i corregit l'error.","✅ ¡Muy bien! Ya has detectado y corregido el error."],
 ["👉 Fixa't bé en la correcció pas a pas.","👉 Fíjate bien en la corrección paso a paso."],
 ["📒 Així s'escriu a la llibreta · Exercici corregit","📒 Así se escribe en la libreta · Ejercicio corregido"],
 ["Següent exercici ▶","Siguiente ejercicio ▶"],["Has revisat i corregit","Has revisado y corregido"],
 [/(\d+) exercicis/g,"$1 ejercicios"],["passos bé a la primera i","pasos bien a la primera y"],["errors.","errores."],
 // --- jocs, test i resultats
 ["Comprova ✔","Comprobar ✔"],["Comprova la meva resposta","Comprobar mi respuesta"],["Acaba 🏁","Terminar 🏁"],["Torna-hi","Otra vez"],["Altres jocs","Otros juegos"],
 ["Següent →","Siguiente →"],["Següent ›","Siguiente ›"],["Següent ▶","Siguiente ▶"],["‹ Anterior","‹ Anterior"],["← Temes","← Temas"],
 ["Molt bé!","¡Muy bien!"],["Gairebé!","¡Casi!"],["💡 Pista","💡 Pista"],["🤔 Pregunta confusa?","🤔 ¿Pregunta confusa?"],["No s'entén la pregunta","No se entiende la pregunta"],["La resposta no em quadra","La respuesta no me cuadra"],["Falta alguna dada o explicació","Falta algún dato o explicación"],["👍 Gràcies! Ho revisarem.","👍 ¡Gracias! Lo revisaremos."],[/^Pregunta (\d+) de (\d+) · encertades (\d+)/g,"Pregunta $1 de $2 · aciertos $3"],
 ["Fes el test ✅","Hacer el test ✅"],["Fes 1 test","Haz 1 test"],
 [/encertades/g,"aciertos"],["tria ·","elige ·"],["següent","siguiente"],["gira ·","gira ·"],["Espai","Espacio"],["⚡ difícil","⚡ difícil"],["Pregunta difícil: compta per al super combo","Pregunta difícil: cuenta para el supercombo"],
 ["toca per girar","toca para girar"],["toca per tornar","toca para volver"],[/Targeta (\d+) de (\d+)\. Toca o prem Espai per girar/g,"Tarjeta $1 de $2. Toca o pulsa Espacio para girar"],[/^Targeta (\d+) de (\d+)$/g,"Tarjeta $1 de $2"],
 ["← Anterior","← Anterior"],["Ara les targetes →","Ahora las tarjetas →"],["✍️ Practica-ho amb frases","✍️ Practícalo con frases"],[/✏️ Practica-ho com a classe:/g,"✏️ Practícalo como en clase:"],
 ["Escolta la fitxa","Escucha la ficha"],["Escolta-ho en veu alta","Escúchalo en voz alta"],["Escolta","Escucha"],["IDEA CLAU","IDEA CLAVE"],["Truc:","Truco:"],["Compte:","Ojo:"],
 ["Passos del tema","Pasos del tema"],["Tema anterior","Tema anterior"],["Tema següent","Tema siguiente"],["Fitxa","Ficha"],["Targetes","Tarjetas"],["ESQUEMA","ESQUEMA"],
 [/^Tema (\d+) de (\d+) · /g,"Tema $1 de $2 · "],
 ["Escriu aquí la teva resposta amb les teves paraules…","Escribe aquí tu respuesta con tus palabras…"],["✏️ Escriu una mica més: com a mínim 6 paraules.","✏️ Escribe un poco más: como mínimo 6 palabras."],
 ["👀 Veure la resposta model","👀 Ver la respuesta modelo"],["Escolta la resposta model","Escucha la respuesta modelo"],
 // --- exàmens i repàs
 ["10 preguntes de tots els temes. No sabràs si l'encertes fins al final. Pots tornar enrere i canviar respostes.","10 preguntas de todos los temas. No sabrás si aciertas hasta el final. Puedes volver atrás y cambiar respuestas."],
 ["Les que fallis aniran al teu «🔁 Repassa els teus errors».","Las que falles irán a tu «🔁 Repasa tus errores»."],["⏳ Sense temps","⏳ Sin tiempo"],["⏱ Amb temps: 10 minuts","⏱ Con tiempo: 10 minutos"],["Comença l'examen ▶","Empieza el examen ▶"],
 ["🔁 Repassa els teus errors","🔁 Repasa tus errores"],
 ["Preguntes que vas fallar. Cada una que encertes avui: +1 ⭐. Tornarà d'aquí a uns dies; si l'encertes 3 vegades, ja l'has après (+2 ⭐)! 🧠","Preguntas que fallaste. Cada una que aciertes hoy: +1 ⭐. Volverá dentro de unos días; si la aciertas 3 veces, ¡ya la has aprendido (+2 ⭐)! 🧠"],
 ["📝 Exàmens","📝 Exámenes"],["15 preguntes de tot","15 preguntas de todo"],["10 preguntes · nota sobre 10","10 preguntas · nota sobre 10"],["Examen de veritat","Examen de verdad"],
 ["Mode Examen Real · 50 min · 10 punts","Modo Examen Real · 50 min · 10 puntos"],["Examen real","Examen real"],["Examen de la unitat","Examen de la unidad"],
 [/(\d+) versions \(A\/B\) · 50 min · 10 punts · imprimible A4 i diagnòstic A–E/g,"$1 versiones (A/B) · 50 min · 10 puntos · imprimible A4 y diagnóstico A–E"],
 ["Preparat","Listo"],[/^(\d+) fets$/g,"$1 hechos"],[/^Versió ([AB])$/g,"Versión $1"],["No fet","Sin hacer"],["Entregat · pendent de correcció","Entregado · pendiente de corrección"],[/Última nota: /g,"Última nota: "],
 [/^Comença \((\d+) min\) ▶$/g,"Empezar ($1 min) ▶"],["🖨️ Imprimeix A4","🖨️ Imprimir A4"],["🖨️ En blanc (A4)","🖨️ En blanco (A4)"],["Últim intent:","Último intento:"],["Els meus exàmens entregats","Mis exámenes entregados"],["Predicció:","Predicción:"],["Temps:","Tiempo:"],["📊 Veure informe i reforç","📊 Ver informe y refuerzo"],
 [/🗺️ Mapa de l'examen \+ Semàfor \((\d+)\/(\d+) dominats\)/g,"🗺️ Mapa del examen + Semáforo ($1/$2 dominados)"],["Prova sense mirar:","Prueba sin mirar:"],
 ["Ho sé","Lo sé"],["Dubto","Dudo"],[/🔀 Parelles que es confonen \((\d+)\)/g,"🔀 Parejas que se confunden ($1)"],
 [/🎯 Com es contesta per treure nota màxima \((\d+)\)/g,"🎯 Cómo se contesta para sacar nota máxima ($1)"],
 ["⚡ Simulacre ràpid (tipus test)","⚡ Simulacro rápido (tipo test)"],["Entrenament de preguntes obertes (1 a 1)","Entrenamiento de preguntas abiertas (1 a 1)"],
 [/🔒 Per obrir-lo: aprova (\d+) dels (\d+) temes \(ara: (\d+)\) o treu un 70 % en un examen/g,"🔒 Para abrirlo: aprueba $1 de los $2 temas (ahora: $3) o saca un 70 % en un examen"],
 ["Nou","Nuevo"],["NOU","NUEVO"],
 // --- pla d'estudi, vigília, àlbum, rescat i missions plegables
 ["📅 Pla d'estudi d'avui","📅 Plan de estudio de hoy"],[/^Dia (\d+) del món$/g,"Día $1 del mundo"],
 ["📅 Demà tinc examen","📅 Mañana tengo examen"],["Sí, demà tinc examen","Sí, mañana tengo examen"],["Ara no","Ahora no"],
 ["🎯 Avui és vigília d'examen","🎯 Hoy es víspera de examen"],["Has marcat examen demà · desmarca ✕","Has marcado examen mañana · desmarcar ✕"],
 ["Desmarca l'avís d'examen demà","Desmarca el aviso de examen mañana"],["Repàs tranquil","Repaso tranquilo"],
 ["Res d'atabalar-se amb temes nous amb pressa: repassa els errors pendents i fes un Examen de veritat per anar-hi ben segur.","Nada de agobiarse con temas nuevos con prisa: repasa los errores pendientes y haz un Examen de verdad para ir bien seguro."],
 ["Segur que demà tens l'examen d'aquest món? Això adapta el pla d'avui al repàs final (et queden 2 avisos en aquest món).","¿Seguro que mañana tienes el examen de este mundo? Esto adapta el plan de hoy al repaso final (te quedan 2 avisos en este mundo)."],
 ["Segur que demà tens l'examen d'aquest món? Això adapta el pla d'avui al repàs final (et queda 1 avís en aquest món).","¿Seguro que mañana tienes el examen de este mundo? Esto adapta el plan de hoy al repaso final (te queda 1 aviso en este mundo)."],
 ["Ja has aprovat tots els temes! Avui pots ","¡Ya has aprobado todos los temas! Hoy puedes "],["repassar ","repasar "],[" o practicar una pregunta oberta sense pressa."," o practicar una pregunta abierta sin prisa."],["practicar una pregunta oberta sense pressa.","practicar una pregunta abierta sin prisa."],
 ["Et queda ","Te queda "],["Et queden ","Te quedan "],[" per aprovar. Pla d'avui: fes "," por aprobar. Plan de hoy: haz "],[" i repassa "," y repasa "],
 [/^🔁 Repassa (\d+) errors?$/g,"🔁 Repasa $1 errores"],[/^(\d+) temes$/g,"$1 temas"],[/^(\d+) errors$/g,"$1 errores"],
 ["Àlbum de segells del món","Álbum de sellos del mundo"],["🏅 Àlbum","🏅 Álbum"],["Explorador","Explorador"],["Domini","Dominio"],["Memòria neta","Memoria limpia"],["Científic","Científico"],["Jugador","Jugador"],["Caçabosses","Cazajefes"],["Nota de 10","Nota de 10"],["Completat","Completado"],["Pendent","Pendiente"],
 [/^(\d+)\/(\d+) fitxes$/g,"$1/$2 fichas"],[/^(\d+)\/(\d+) temes$/g,"$1/$2 temas"],[/^(\d+)\/2 jocs$/g,"$1/2 juegos"],[/^(\d+) pendents$/g,"$1 pendientes"],[/^Vençut ×(\d+)$/g,"Vencido ×$1"],
 ["Veure tots els nivells","Ver todos los niveles"],["Progrés sincronitzat al núvol amb PIN","Progreso sincronizado en la nube con PIN"],["Nivell màxim 🌟","Nivel máximo 🌟"],[/^Falten (\d+) ⭐ → /g,"Faltan $1 ⭐ → "],
 [/🎉 Totes fetes! \+(\d+) ⭐/g,"🎉 ¡Todas hechas! +$1 ⭐"],[/(\d+) de (\d+) · \+(\d+) ⭐ cadascuna · desplega ▾/g,"$1 de $2 · +$3 ⭐ cada una · despliega ▾"],
 ["👀 Estàs en mode tast anònim","👀 Estás en modo prueba anónimo"],["Cap estrella ni nom es guarda ni surt al rànquing. Tens obert el ","Ninguna estrella ni nombre se guarda ni sale en el ranking. Tienes abierto el "],["primer joc","primer juego"],["1a pregunta oberta","1.ª pregunta abierta"],["🔐 Entra amb nom i PIN","🔐 Entra con nombre y PIN"],["🚪 Altres mons","🚪 Otros mundos"],
 ["❄️ Rescat: ","❄️ Rescate: "],[/Estrelles rescatades del gel: (\d+) de (\d+)/g,"Estrellas rescatadas del hielo: $1 de $2"],["RESCAT COMPLETAT!","¡RESCATE COMPLETADO!"],[/^(\d+) de (\d+) estrelles rescatades$/g,"$1 de $2 estrellas rescatadas"],["❄️ Torna a provar","❄️ Volver a probar"],
 // --- boss 2.0
 ["🛡️ Escut","🛡️ Escudo"],["Escut de Coneixement: absorbeix la primera errada","Escudo de Conocimiento: absorbe el primer fallo"],
 ["Escut de Coneixement actiu!","¡Escudo de Conocimiento activo!"],["— absorbeix la primera errada sense perdre cap cor.","— absorbe el primer fallo sin perder ningún corazón."],
 ["💡 Aprova tots els temes per començar amb 🛡️ Escut de Coneixement.","💡 Aprueba todos los temas para empezar con 🛡️ Escudo de Conocimiento."],
 ["Cada encert li treu vida (3 seguits, pregunta ⚡ difícil o del teu repàs = ⚡ cop crític ×1,5). Cada error et treu un cor. ","Cada acierto le quita vida (3 seguidos, pregunta ⚡ difícil o de tu repaso = ⚡ golpe crítico ×1,5). Cada error te quita un corazón. "],
 ["rondes de test i jocs.","rondas de test y juegos."],["⚔️ Lluita!","⚔️ ¡Lucha!"],["🔥 FASE DE FÚRIA","🔥 FASE DE FURIA"],["🔥 S'ESCALFA","🔥 SE CALIENTA"],
 ["Vida del boss","Vida del jefe"],[/Vida del boss: (\d+) de (\d+)/g,"Vida del jefe: $1 de $2"],["🔁 Del teu repàs (×1,5)","🔁 De tu repaso (×1,5)"],["⚡ Cop doble · ","⚡ Golpe doble · "],["Toca'ls en ordre.","Tócalos en orden."],
 ["✅ Cop!","✅ ¡Golpe!"],["💥 T'ha tocat!","💥 ¡Te ha alcanzado!"],["L'Escut de Coneixement t'ha protegit!","¡El Escudo de Conocimiento te ha protegido!"],["No perds cap cor.","No pierdes ningún corazón."],
 ["(Tranquil, l'error va al repàs 🔁)","(Tranquilo, el error va al repaso 🔁)"],["⚡ COP FINAL!","⚡ ¡GOLPE FINAL!"],["Sense cap error, el tombes de cop!","¡Sin ningún error, lo derribas de golpe!"],
 ["⚡ CRÍTIC DE REPÀS (×1,5)!","⚡ ¡CRÍTICO DE REPASO (×1,5)!"],["Has dominat una pregunta del teu repàs!","¡Has dominado una pregunta de tu repaso!"],["⚡ CRÍTIC DIFÍCIL (×1,5)!","⚡ ¡CRÍTICO DIFÍCIL (×1,5)!"],["⚡ COP CRÍTIC (×1,5)!","⚡ ¡GOLPE CRÍTICO (×1,5)!"],
 ["⚡ CRÍTIC DE REPÀS!","⚡ ¡CRÍTICO DE REPASO!"],["⚡ CRÍTIC DIFÍCIL!","⚡ ¡CRÍTICO DIFÍCIL!"],["⚡ COP CRÍTIC!","⚡ ¡GOLPE CRÍTICO!"],["Següent ronda ▶","Siguiente ronda ▶"],
 ["Resum de rondes","Resumen de rondas"],["✅ cop sencer · ⚡ crític · ½ mig cop · ❌ error","✅ golpe entero · ⚡ crítico · ½ medio golpe · ❌ error"],[/🏁 KO a la ronda (\d+)/g,"🏁 KO en la ronda $1"],["Has fet ","Has hecho "],
 ["🏆 HAS VENÇUT ","🏆 ¡HAS VENCIDO A "],["T'HA GUANYAT AQUESTA VEGADA!","¡TE HA GANADO ESTA VEZ!"],["S'HA ESCAPAT PER POC!","¡SE HA ESCAPADO POR POCO!"],
 ["T'has quedat sense cors.","Te has quedado sin corazones."],["T'has quedat sense cors!","¡Te has quedado sin corazones!"],[/Li quedaven (\d+) punts de vida\./g,"Le quedaban $1 puntos de vida."],
 [/Has encertat (\d+) de (\d+)\./g,"Has acertado $1 de $2."],["Abans de tornar-hi, repassa: ","Antes de volver a intentarlo, repasa: "],["Els errors ja són al teu repàs 🔁","Los errores ya están en tu repaso 🔁"],
 ["Ja estàs a punt per a l'examen d'aquest tema 💪","Ya estás listo para el examen de este tema 💪"],["🎬 Celebració","🎬 Celebración"],["Torna a lluitar","Volver a luchar"],["Torna-hi ⚔️","Otra vez ⚔️"],["🔁 Repassa els errors","🔁 Repasa los errores"],
 ["Mode demostració: no suma estrelles ni registra res al núvol.","Modo demostración: no suma estrellas ni registra nada en la nube."],["Avui ja l'havies vençut: aquesta vegada, sense estrelles.","Hoy ya lo habías vencido: esta vez, sin estrellas."],
 // --- inici
 ["👾 Tria el teu perfil arcade","👾 Elige tu perfil arcade"],["El teu perfil: canvia l'animal i la insígnia","Tu perfil: cambia el animal y la insignia"],["Canvia el teu perfil","Cambia tu perfil"],
 ["Comencem pel primer tema?","¿Empezamos por el primer tema?"],["estrelles","estrellas"],["temes","temas"],["encerts","aciertos"],
 [/Et falten (\d+) ⭐ per a /g,"Te faltan $1 ⭐ para "],["🌿 Repàs lliure, sense pressa","🌿 Repaso libre, sin prisa"],
 ["Entra quan et vingui de gust per mantenir fresc el que ja saps, al teu ritme.","Entra cuando te apetezca para mantener fresco lo que ya sabes, a tu ritmo."],
 [/^Comença per: /g,"Empieza por: "],["Vés-hi →","Ve →"],["🎯 Missions d'avui","🎯 Misiones de hoy"],[/(\d+) de 3 · \+3 ⭐ cada una · les 3: \+5 ⭐ més/g,"$1 de 3 · +3 ⭐ cada una · las 3: +5 ⭐ más"],
 ["Respon una pregunta oberta","Responde una pregunta abierta"],["Juga 2 jocs diferents","Juega 2 juegos diferentes"],["Encerta 10 preguntes","Acierta 10 preguntas"],
 ["Preguntes obertes d'examen","Preguntas abiertas de examen"],["Preguntes per desenvolupar","Preguntas para desarrollar"],[/(\d+) preguntes · escriu i compara amb la resposta model/g,"$1 preguntas · escribe y compara con la respuesta modelo"],
 [/^Pregunta (\d+) de (\d+) · /g,"Pregunta $1 de $2 · "],["✨ Efectes suaus: NO","✨ Efectos suaves: NO"],["✨ Efectes suaus: SÍ","✨ Efectos suaves: SÍ"],["📊 Veure com vaig","📊 Ver cómo voy"],["🚪 Tots els mons","🚪 Todos los mundos"],
 [/^Hola, /g,"¡Hola, "],
 // --- nivells i final dels jocs
 [/Nivell (\d+)/g,"Nivel $1"],["Llegenda d'or","Leyenda de oro"],[/\bAprenent\b/g,"Aprendiz"],[/\bSavi\b/g,"Sabio"],[/\bExpert\b/g,"Experto"],[/\bMestre\b/g,"Maestro"],[/\bCampió\b/g,"Campeón"],[/\bHeroi\b/g,"Héroe"],[/\bLlegenda\b/g,"Leyenda"],
 [/🎉 Fet \(amb (\d+) errors?\)!/g,"🎉 ¡Hecho (con $1 errores)!"],["🎉 Fet!","🎉 ¡Hecho!"],
 // --- com vaig
 [/^Com va /g,"Cómo va "],["Temes aprovats","Temas aprobados"],[/(\d+) sense fer/g,"$1 sin hacer"],["Encert als tests","Aciertos en los tests"],[/(\d+) tests fets/g,"$1 tests hechos"],
 ["Preguntes obertes","Preguntas abiertas"],["cap encara","ninguna todavía"],["Temps d'estudi","Tiempo de estudio"],[/^(\d+) dies?$/g,"$1 días"],["Nivell","Nivel"],["Estrelles","Estrellas"],
 [/(\d+) examens sorpresa/g,"$1 exámenes sorpresa"],["🚀 Tot just comencem","🚀 Acabamos de empezar"],["Què li recomano ara:","Qué le recomiendo ahora:"],["Començar els temes pendents:","Empezar los temas pendientes:"],
 ["🏁 Com vas","🏁 Cómo vas"],["Encara no has fet cap test","Todavía no has hecho ningún test"],["Fes-ne un i et diré si vas ràpid i bé.","Haz uno y te diré si vas rápido y bien."],
 ["⭐ D'on surten les estrelles","⭐ De dónde salen las estrellas"],[/entre tots els mons/g,"entre todos los mundos"],[/superestrelles/g,"superestrellas"],["ets aquí","estás aquí"],["⭐ per a ","⭐ para "],["Et falten","Te faltan"],
 ["⭐ On guanyes les estrelles","⭐ Dónde ganas las estrellas"],[/(\d+) en aquest món/g,"$1 en este mundo"],["Tests dels temes","Tests de los temas"],["Jocs","Juegos"],["Triple combo (obertes)","Triple combo (abiertas)"],
 ["Super combo (difícils)","Supercombo (difíciles)"],["Combos (ratxes)","Combos (rachas)"],["Rècords millorats","Récords mejorados"],["Repàs dels errors","Repaso de los errores"],["Boss del món","Jefe del mundo"],
 ["Encara cap estrella. Fes el primer test i mira com volen! ✨","Todavía ninguna estrella. ¡Haz el primer test y mira cómo vuelan! ✨"],
 ["🎮 joc +1","🎮 juego +1"],["🔁 error corregit +1 · après +2","🔁 error corregido +1 · aprendido +2"],["🎯 missió +3 · les 3 +5","🎯 misión +3 · las 3 +5"],["🏅 rècord +2","🏅 récord +2"],
 ["🏅 Nivells","🏅 Niveles"],["Cada encert als tests, als jocs i a les preguntes obertes suma ⭐, i les ⭐ fan pujar de nivell.","Cada acierto en los tests, los juegos y las preguntas abiertas suma ⭐, y las ⭐ hacen subir de nivel."],
 ["Tema per tema","Tema por tema"],["Millor","Mejor"],["Últim","Último"],["Ell diu","Él dice"],["sense fer","sin hacer"],["menys del 50% ·","menos del 50% ·"],["80% o més ·","80% o más ·"],
 ["❌ Preguntes que més falla","❌ Preguntas que más falla"],["🔁 Al repàs:","🔁 En el repaso:"],[/preguntes pendents \((\d+) per avui\) · 🏅 apreses del tot:/g,"preguntas pendientes ($1 para hoy) · 🏅 aprendidas del todo:"],
 ["Encara cap error registrat. 👌","Todavía ningún error registrado. 👌"],["Encara no n'ha fet cap.","Todavía no ha hecho ninguno."],["Jocs i examen","Juegos y examen"],["Joc","Juego"],["Vegades","Veces"],
 [/Cada nom té el seu progrés, guardat amb el seu nom i PIN\. Data: /g,"Cada nombre tiene su progreso, guardado con su nombre y PIN. Fecha: "],
 [/ encara no ha fet cap test\. El millor és començar pel primer tema: fitxa → targetes → test\./g," todavía no ha hecho ningún test. Lo mejor es empezar por el primer tema: ficha → tarjetas → test."]
];
// les cadenes es comparen senceres o com a tros (les més llargues primer); les regex, tal com són
const UIES_ORD=UIES.slice().sort((a,b)=>(typeof b[0]==="string"?b[0].length:0)-(typeof a[0]==="string"?a[0].length:0));
// una paraula sola (sense espais) només es canvia si és tot el text del node: «temes» no ha de tocar «tú temes»
function uiEs(t){if(!t||!/[a-zàèéíòóúç]/i.test(t))return t;let r=t;const tr=t.trim();
 for(const [a,b] of UIES_ORD){if(typeof a==="string"){if(!/\s/.test(a)&&!/[^\p{L}'-]/u.test(a)){if(tr===a)return t.replace(a,b)}else if(r.includes(a))r=r.split(a).join(b)}else{a.lastIndex=0;r=r.replace(a,b)}}return r}
function uiEsNode(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const ns=[];while(n=w.nextNode())ns.push(n);
 ns.forEach(x=>{const v=x.nodeValue,t=uiEs(v);if(t!==v)x.nodeValue=t});
 (root.querySelectorAll?[root,...root.querySelectorAll("[aria-label],[title],[placeholder]")]:[]).forEach(e=>{if(!e.getAttribute)return;["aria-label","title","placeholder"].forEach(a=>{const v=e.getAttribute(a);if(v){const t=uiEs(v);if(t!==v)e.setAttribute(a,t)}})})}
(function(){if(typeof document==="undefined"||typeof MutationObserver==="undefined")return;const app=document.getElementById("app");if(!app)return;
 document.documentElement.lang="es";uiEsNode(app);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")uiEsNode(m.target.parentNode);else m.addedNodes.forEach(x=>{if(x.nodeType===3){const t=uiEs(x.nodeValue);if(t!==x.nodeValue)x.nodeValue=t}else if(x.nodeType===1)uiEsNode(x)})}}).observe(app,{childList:true,subtree:true,characterData:true})})();
if(typeof module!=="undefined")module.exports={uiEs,UIES};
