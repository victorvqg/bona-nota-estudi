// Bona Nota · Estudi interactiu · dades de LENGUA CASTELLANA 1.º ESO · 2n trimestre: Contar historias
// Font: Lengua castellana 1.º ESO (Barcanova), pág. 100-124 + Resumen, Esquema visual, Examen y Full de respostes Bona Nota
const ASSIG={
 id:"historias",
 llengua:"es",
 nom:"Lengua Castellana", tema:"U4 · Contar historias", curs:"1.º ESO", ic:"💬",
 color:["#064e3b","#047857","#fbbf24"],
 peu:"Bona Nota · Lengua Castellana 1.º ESO (Barcanova) · U4 · Contar historias (pág. 100–124): el cómic, la narración, el narrador, el adjetivo, la sinonimia y el uso de la v",
 blocs:[
  {titol:"💬 El cómic",n:2},
  {titol:"📖 La narración",n:3},
  {titol:"🎨 El adjetivo",n:3},
  {titol:"✍️ Palabras y letras",n:2}
 ],
 jocs:[
  // ==================== ✍️ FRASES CON HUECOS ====================
  {id:"fr-comic",grup:"✍️ Frases con huecos",tipus:"frases",ic:"💬",titol:"El cómic y sus recursos",sub:"Viñetas, globos, cartuchos y recursos expresivos",col:"#d1fae5",
   enunciat:"✍️ Completa las frases sobre el cómic y sus recursos",
   items:[
    {f:"El cómic es una narración gráfica que cuenta una historia combinando ___ y palabras.",ok:"imágenes",no:["capítulos","versos","noticias"],per:{"capítulos":"Los capítulos son propios de la novela, no del cómic.","versos":"Los versos son de la poesía.","noticias":"Las noticias pertenecen al periodismo."},pista:"En el cómic es el elemento principal: sin texto casi se entiende igual.",ex:"El cómic combina <b>imágenes</b> (el elemento principal) y palabras, viñeta a viñeta."},
    {f:"Cada recuadro del cómic, con imagen y texto colocados en orden, se llama ___.",r:["viñeta"],pista:"Como las fotos de una secuencia (lleva ñ).",ex:"Las <b>viñetas</b> son los recuadros que representan momentos del relato en orden."},
    {f:"Lo que dicen los personajes va en ___ y lo que cuenta el narrador va en ___.",ok:["globos","cartuchos"],no:["rabillos","epítetos"],per:{"rabillos":"El rabillo es solo la colita que señala quién habla.","epítetos":"El epíteto es un tipo de adjetivo, no un elemento del cómic."},clau:["personajes","narrador"],pista:"Uno es redondeado (bocadillo) y el otro es un rectángulo arriba o abajo.",ex:"En los <b>globos</b> o bocadillos hablan los personajes; en los <b>cartuchos</b>, el narrador."},
    {f:"La colita que une el globo con el personaje que habla se llama ___ o rabillo.",r:["delta"],pista:"Tiene el mismo nombre que la desembocadura de un río.",ex:"La <b>delta</b> o <b>rabillo</b> señala qué personaje está hablando."},
    {f:"Salvo las notas del narrador, el texto del cómic es sobre todo un texto ___.",ok:"dialogado",no:["expositivo","científico","predictivo"],per:{"expositivo":"El expositivo informa sobre un tema, como un libro de texto.","científico":"El cómic reproduce lo que dicen los personajes.","predictivo":"El predictivo anuncia hechos futuros."},pista:"Está hecho sobre todo de conversaciones entre personajes.",ex:"El texto del cómic es un <b>texto dialogado</b>, salvo los cartuchos del narrador."},
    {f:"Un globo en forma de nube con burbujitas indica que el personaje ___.",ok:"piensa o sueña",no:["grita muy fuerte","está enfadado","habla a la vez con otros"],per:{"grita muy fuerte":"Para gritar se usa un globo con picos, como una explosión.","está enfadado":"El enfado se muestra con humo y rayos.","habla a la vez con otros":"Para eso se dibuja un globo con varios rabillos."},clau:"nube",pista:"No lo dice en voz alta: ocurre dentro de su cabeza.",ex:"El globo de nube con burbujitas significa que el personaje <b>piensa, sueña o imagina</b>."},
    {f:"Si un personaje grita, el dibujante traza un globo con ___, como una explosión.",ok:"picos",no:["corazones","burbujitas","varios rabillos"],per:{"corazones":"Los corazones indican que está enamorado.","burbujitas":"Las burbujitas indican que piensa o sueña.","varios rabillos":"Varios rabillos indican que hablan varios a la vez."},clau:"grita",pista:"Borde puntiagudo, parecido a un estallido.",ex:"Un globo con <b>picos</b> (como una explosión) indica que el personaje grita."},
    {f:"Palabras como «¡crack!», «boom», «snif» o «splash» que imitan sonidos son ___.",r:["onomatopeyas"],pista:"Truco «Oigo Tambores, Me Caigo»: empieza por O.",ex:"Las <b>onomatopeyas</b> son palabras que suenan como el ruido que imitan."},
    {f:"Una bombilla para indicar una idea o rayos y culebras para palabrotas son ___.",ok:"metáforas visuales",no:["figuras cinéticas","cartuchos","onomatopeyas"],per:{"figuras cinéticas":"Las figuras cinéticas dibujan el movimiento, como las rayitas al correr.","cartuchos":"Los cartuchos son los rectángulos del narrador.","onomatopeyas":"Las onomatopeyas son palabras que imitan sonidos, no dibujos."},clau:"bombilla",pista:"Dibujos que actúan como signos sin usar palabras.",ex:"Las <b>metáforas visuales</b> son signos dibujados que significan algo sin palabras."},
    {f:"Las rayitas detrás de alguien que corre o las líneas de la lluvia cayendo son ___.",ok:"figuras cinéticas",no:["onomatopeyas","metáforas visuales","deltas"],per:{"onomatopeyas":"La onomatopeya es una palabra que suena («¡plic, plic!»), no un dibujo de movimiento.","metáforas visuales":"Una metáfora visual es un signo como la bombilla = idea.","deltas":"La delta es el rabillo del globo."},clau:"rayitas",pista:"Dibujan el movimiento (la palabra viene del mismo origen que cine).",ex:"Las <b>figuras cinéticas</b> (líneas rectas o curvas, nubecitas, estrellas) representan el movimiento."}
   ],
   final:"¡Genial! En el globo hablan los personajes; en el cartucho, el narrador; y recuerda los cuatro recursos: Oigo Tambores, Me Caigo."},

  {id:"fr-narracion",grup:"✍️ Frases con huecos",tipus:"frases",ic:"📖",titol:"Narración, estructura y narrador",sub:"Elementos, planteamiento-nudo-desenlace y 1.ª o 3.ª persona",col:"#fef3c7",
   enunciat:"✍️ Completa las frases sobre la narración y el narrador",
   items:[
    {f:"Una noticia o una biografía son narraciones de hechos ___; un cuento o una novela son de ___.",ok:["reales","ficción"],no:["abiertos","humor"],per:{"abiertos":"«Abierto» se refiere al desenlace, no al tipo de hechos.","humor":"El humor puede estar en muchos textos; aquí distinguimos realidad y ficción."},clau:["noticia","novela"],pista:"Una se ajusta a la verdad sin inventar; la otra inventa todo o parte.",ex:"Noticias y biografías = hechos <b>reales</b>; cuentos, leyendas y novelas = <b>ficción</b>."},
    {f:"Cuando algo es inventado pero creíble, porque podría pasar de verdad, decimos que es ___.",r:["verosímil"],pista:"Empieza por v y lleva tilde en la segunda i.",ex:"<b>Verosímil</b> significa inventado pero creíble."},
    {f:"Los cinco elementos de toda narración son historia, personajes, espacio, tiempo y ___.",r:["narrador"],pista:"Responde a la quinta pregunta: ¿quién lo cuenta?",ex:"Las 5 preguntas del periodista: qué (historia), a quién (personajes), dónde (espacio), cuándo (tiempo) y quién lo cuenta (<b>narrador</b>)."},
    {f:"En el ___ se presentan los personajes, el tiempo, el espacio y suele aparecer un problema.",r:["planteamiento"],pista:"Truco «Presento, lío y arreglo»: es la primera parte.",ex:"El <b>planteamiento</b> (o introducción) presenta personajes, espacio, tiempo y tema."},
    {f:"La parte más extensa de una narración, donde evolucionan los hechos, es el ___.",ok:"nudo",no:["desenlace","planteamiento","cartucho"],per:{"desenlace":"¡Ojo! Error típico: el desenlace es el final, pero la parte más larga es el nudo.","planteamiento":"El planteamiento solo presenta la historia al principio.","cartucho":"El cartucho es el rectángulo del narrador en un cómic."},clau:"más extensa",pista:"También se llama desarrollo (en el esquema es la caja más ancha).",ex:"El <b>nudo</b> o desarrollo es el núcleo de la acción y la parte más extensa."},
    {f:"Cuando el desenlace no se cierra del todo y el lector imagina cómo acaba, hay un final ___.",ok:"abierto",no:["externo","verosímil","omnisciente"],per:{"externo":"Externo es un tipo de narrador, no de final.","verosímil":"Verosímil significa creíble.","omnisciente":"Omnisciente es el narrador que lo sabe todo."},clau:"imagina",pista:"Lo contrario de cerrado.",ex:"A veces el desenlace queda como un <b>final abierto</b>: el lector imagina el cierre."},
    {f:"El narrador ___ es un personaje de la historia y cuenta en ___ persona.",ok:["interno","primera"],no:["externo","tercera"],per:{"externo":"El narrador externo está fuera de la historia y usa la tercera persona.","tercera":"El narrador interno usa la primera persona (yo, nosotros)."},clau:"personaje",pista:"Interno = YO (dentro de la historia).",ex:"El narrador <b>interno</b> participa como protagonista o testigo y narra en <b>primera</b> persona."},
    {f:"El narrador externo está fuera del relato, usa tercera persona y suele ser ___ porque lo sabe todo.",r:["omnisciente"],pista:"Lleva «sc» en medio: omni-sciente.",ex:"El narrador externo suele ser <b>omnisciente</b>: conoce incluso lo que piensan los personajes."},
    {f:"Pasa a narrador interno: «Nacho abrió los ojos, se puso de pie y buscó la puerta». → «___ los ojos, ___ de pie y ___ la puerta.»",ok:["Abrí","me puse","busqué"],no:["Abrió","se puso","buscó"],per:{"Abrió":"Hay que cambiar también el verbo a primera persona: Abrí.","se puso":"¡Error típico! También cambia el pronombre y el verbo: me puse.","buscó":"No dejes el último verbo en tercera persona: busqué."},clau:"narrador interno",pista:"Cambia los tres verbos y el pronombre a primera persona (yo).",ex:"En narrador interno cambian todos los verbos y pronombres: «<b>Abrí</b> los ojos, <b>me puse</b> de pie y <b>busqué</b> la puerta»."},
    {mots:"El narrador no es lo mismo que el autor.",no:["cartucho."],pista:"Uno escribe el libro; el otro es la voz que cuenta la historia.",ex:"El autor escribe la obra; el narrador es la voz que cuenta la historia."}
   ],
   final:"¡Perfecto! Presento, lío y arreglo (planteamiento, nudo y desenlace) y recuerda: interno = YO, externo = ÉL/ELLA."},

  {id:"fr-narrador",grup:"✍️ Frases con huecos",tipus:"frases",ic:"🔊",titol:"¿Interno o externo? (Escucha)",sub:"Fragmentos narrativos para leer y escuchar",col:"#e0f2fe",escoltaAbans:true,n:8,
   enunciat:"🔊 Lee (o escucha) cada fragmento y di qué tipo de narrador lo cuenta",
   items:[
    {f:"«Abrí la puerta y vi que mi hermano ya se había comido toda la tarta.»<br>👉 Es un narrador ___.",escolta:"Abrí la puerta y vi que mi hermano ya se había comido toda la tarta.",ok:"interno",no:["externo","omnisciente"],per:{"externo":"Los verbos «abrí» y «vi» y el posesivo «mi» están en primera persona: está dentro de la historia.","omnisciente":"El narrador omnisciente es externo y cuenta en tercera persona."},clau:"Abrí",pista:"Fíjate en los verbos «abrí» y «vi»: ¿1.ª o 3.ª persona?",ex:"Primera persona (<b>abrí, vi, mi hermano</b>) → narrador <b>interno</b>."},
    {f:"«Una tarde de noviembre, Marta se quedó sola en casa con su perro Lupo. Lo buscó por todas las habitaciones.»<br>👉 Es un narrador ___.",escolta:"Una tarde de noviembre, Marta se quedó sola en casa con su perro Lupo. Lo buscó por todas las habitaciones.",ok:"externo",no:["interno","protagonista"],per:{"interno":"No participa en la historia ni habla en primera persona.","protagonista":"El protagonista es Marta, pero quien cuenta habla de ella en tercera persona."},clau:"se quedó",pista:"¿Habla desde dentro (yo) o desde fuera (ella)?",ex:"Tercera persona (<b>se quedó, lo buscó</b>), no es personaje → narrador <b>externo</b>."},
    {f:"«Vimos una luz al fondo del pasillo, bajamos despacio y teníamos el corazón a mil.»<br>👉 Es un narrador ___.",escolta:"Vimos una luz al fondo del pasillo, bajamos despacio y teníamos el corazón a mil.",ok:"interno",no:["externo","omnisciente"],per:{"externo":"«Vimos, bajamos, teníamos» son primera persona del plural: quien cuenta está dentro.","omnisciente":"El narrador omnisciente mira desde fuera en tercera persona."},clau:"Vimos",pista:"«Vimos» y «bajamos» están en primera persona del plural (nosotros).",ex:"Primera persona del plural (<b>vimos, bajamos, teníamos</b>) → narrador <b>interno</b>."},
    {f:"«El Zorro pensaba que los lectores querían en realidad un libro malo, así que decidió no escribir ninguno más.»<br>👉 Es un narrador externo ___.",escolta:"El Zorro pensaba que los lectores querían en realidad un libro malo, así que decidió no escribir ninguno más.",ok:"omnisciente",no:["interno","testigo"],per:{"interno":"Cuenta en tercera persona desde fuera: es externo.","testigo":"El testigo es un narrador interno que cuenta solo lo que ve, no entra en la mente del personaje."},clau:"pensaba",pista:"Está fuera y sabe hasta lo que piensa el personaje.",ex:"Cuenta en 3.ª persona y sabe lo que piensa el Zorro → narrador externo <b>omnisciente</b>."},
    {f:"«Becky dobló la esquina, salió a la avenida y la agarró justo antes de que se escapara.»<br>👉 Es un narrador ___.",escolta:"Becky dobló la esquina, salió a la avenida y la agarró justo antes de que se escapara.",ok:"externo",no:["interno","testigo"],per:{"interno":"Todos los verbos están en tercera persona: no participa en el relato.","testigo":"Un narrador testigo estaría dentro de la historia en primera persona."},clau:"dobló",pista:"Mira los verbos: dobló, salió, agarró.",ex:"Tercera persona (<b>dobló, salió, agarró</b>) → narrador <b>externo</b>."},
    {f:"«Yo solo estaba sentado en el banco mirando cómo mi amiga Clara ganaba la carrera.»<br>👉 Es un narrador interno ___.",escolta:"Yo solo estaba sentado en el banco mirando cómo mi amiga Clara ganaba la carrera.",ok:"testigo",no:["externo","omnisciente"],per:{"externo":"Dice «yo» y «mi amiga»: está dentro de la historia.","omnisciente":"Está dentro en primera persona y solo cuenta lo que ve pasar a Clara."},clau:"mirando",pista:"Está dentro de la historia, pero cuenta lo que le pasa a otra persona.",ex:"Un narrador interno que no es el protagonista, sino que observa los hechos, es narrador <b>testigo</b>."},
    {f:"«Marta cogió la mochila y salió corriendo.» Si lo cuenta la propia Marta: «___ la mochila y ___ corriendo.»",escolta:"Marta cogió la mochila y salió corriendo.",ok:["Cogí","salí"],no:["Cogió","salió"],per:{"Cogió":"Hay que pasarlo a primera persona: Cogí.","salió":"Hay que cambiar también el segundo verbo: salí."},pista:"Cambia los dos verbos a yo.",ex:"De externo a interno cambian todos los verbos: «<b>Cogí</b> la mochila y <b>salí</b> corriendo»."},
    {f:"«Al final, Marta oyó gemir a Lupo dentro del armario de las mantas. Lo abrazó y los dos se durmieron en el sofá.»<br>👉 Lo cuenta un narrador ___.",escolta:"Al final, Marta oyó gemir a Lupo dentro del armario de las mantas. Lo abrazó y los dos se durmieron en el sofá.",ok:"externo",no:["interno","protagonista"],per:{"interno":"Todos los verbos están en tercera persona: el narrador no participa en la historia.","protagonista":"Marta es la protagonista, pero quien cuenta el cuento habla desde fuera en tercera persona."},clau:"oyó",pista:"Fíjate en los verbos «oyó», «abrazó» y «se durmieron».",ex:"Tercera persona (<b>oyó, abrazó, se durmieron</b>), fuera del relato → narrador <b>externo</b>."}
   ],
   final:"Truco infalible: mira los verbos. Primera persona (abrí, vimos) = interno. Tercera persona (dobló, buscó) = externo."},

  {id:"fr-adjetivo",grup:"✍️ Frases con huecos",tipus:"frases",ic:"🎨",titol:"Adjetivos, grados y clases",sub:"Concordancia, comparativos, superlativos y usos",col:"#ede9fe",
   enunciat:"✍️ Completa las frases sobre el adjetivo",
   items:[
    {f:"El adjetivo concuerda con el sustantivo en género y número: «unas casas ___» (antiguo).",r:["antiguas"],per:{"antiguo":"«Casas» es femenino plural: antiguas.","antiguos":"«Casas» es femenino: antiguas."},clau:"unas casas",pista:"Femenino plural de «antiguo».",ex:"Concordancia en femenino plural: unas casas <b>antiguas</b>."},
    {f:"«Valiente» y «feliz» no cambian entre masculino y femenino: son adjetivos de ___ terminación.",ok:"una sola",no:["dos","tres","ninguna"],per:{"dos":"De dos terminaciones cambian en femenino (largo/larga, rubio/rubia).","tres":"Los adjetivos tienen una o dos terminaciones, nunca tres.","ninguna":"Tienen una sola terminación para ambos géneros y cambian en plural."},clau:"no cambian",pista:"Prueba del truco: niño valiente / niña valiente.",ex:"<b>De una sola terminación</b>: misma forma para masculino y femenino; solo cambia el número."},
    {f:"«Mi perro es ___ rápido ___ el tuyo.» Es un comparativo de igualdad.",ok:["tan","como"],no:["más","menos"],per:{"más":"«Más... que» es comparativo de superioridad.","menos":"«Menos... que» es comparativo de inferioridad."},clau:"igualdad",pista:"Fórmula de igualdad: TAN + adjetivo + COMO.",ex:"Comparativo de igualdad: <b>tan</b> rápido <b>como</b>."},
    {f:"«La serpiente es ___ peligrosa ___ el ser humano.» Es un comparativo de inferioridad.",ok:["menos","que"],no:["tan","como"],per:{"tan":"«Tan... como» es igualdad, no inferioridad.","como":"Con «menos» se usa «que», no «como»."},clau:"inferioridad",pista:"Fórmula de inferioridad: MENOS + adjetivo + QUE.",ex:"Comparativo de inferioridad: <b>menos</b> peligrosa <b>que</b>."},
    {f:"«La niña es ___ valiente ___ yo.» Es un comparativo de superioridad.",ok:["más","que"],no:["muy","como"],per:{"muy":"«Muy valiente» es superlativo, no comparativo.","como":"Con «más» va «que», no «como»."},clau:"superioridad",pista:"Fórmula de superioridad: MÁS + adjetivo + QUE.",ex:"Comparativo de superioridad: <b>más</b> valiente <b>que</b>."},
    {f:"Escribe el superlativo de «tranquila» acabado en -ísima (¡no olvides la tilde!): ___.",r:["tranquilísima"],per:{"tranquilisima":"¡Ojo con la tilde! Todas las formas en -ísimo/-ísima son esdrújulas: tranquilísima."},pista:"Superlativo en -ísima con tilde en la segunda i.",ex:"El superlativo de «tranquila» es <b>tranquilísima</b> (con tilde por ser esdrújula)."},
    {f:"También podemos formar el superlativo con «muy» o con los prefijos ___, extra- y archi-.",ok:"super-",no:["des-","anti-","pre-"],per:{"des-":"«Des-» indica negación o inversión, no grado máximo.","anti-":"«Anti-» indica oposición, no superlativo.","pre-":"«Pre-» indica anterioridad, no intensidad máxima."},pista:"Como en «___interesante».",ex:"Superlativo con prefijos: <b>super-</b> (superinteresante), <b>extra-</b> (extrafino) y <b>archi-</b> (archiconocida)."},
    {f:"En «biblioteca local» y «carretera nacional», los adjetivos clasifican y no admiten grado: son ___.",ok:"relacionales",no:["calificativos","epítetos","superlativos"],per:{"calificativos":"Los calificativos expresan una cualidad y SÍ admiten grado (rapidísima).","epítetos":"El epíteto destaca una cualidad propia del sustantivo (blanca nieve).","superlativos":"Los relacionales precisamente NO admiten grado."},clau:"clasifican",pista:"No existe una «biblioteca localísima» ni una «carretera muy nacional».",ex:"Los adjetivos <b>relacionales</b> clasifican al sustantivo y no admiten grado."},
    {f:"En «La serpiente africana, tranquila, dormía en la caja verde», «africana» es ___ y «tranquila» es ___.",ok:["relacional","explicativo"],no:["epíteto","especificativo"],per:{"epíteto":"Ni «africana» ni «tranquila» son cualidades que toda serpiente ya tenga por definición.","especificativo":"El especificativo de la frase es «verde», porque distingue qué caja es y no va entre comas."},clau:"tranquila",pista:"Uno clasifica la serpiente; el otro va entre comas.",ex:"«Africana» clasifica → <b>relacional</b>; «tranquila» va entre comas sin seleccionar → <b>explicativo</b>."},
    {f:"En «Mira la serpiente verde», el adjetivo «verde» distingue a esa serpiente de las demás: es ___.",ok:"especificativo",no:["explicativo","epíteto","relacional"],per:{"explicativo":"El explicativo va entre comas y no selecciona.","epíteto":"No todas las serpientes son verdes: no es un epíteto.","relacional":"«Verde» expresa una cualidad (color) y admite grado (verdísima): es calificativo especificativo."},clau:"distingue",pista:"Suele ir detrás del nombre y sin comas.",ex:"El adjetivo <b>especificativo</b> selecciona al sustantivo dentro de su grupo."},
    {f:"En «la blanca nieve» y «el frío invierno», el adjetivo destaca una cualidad que el sustantivo ya tiene: es un ___.",r:["epíteto"],per:{"epiteto":"Lleva tilde en la i: epíteto."},pista:"Palabra esdrújula (lleva tilde en la i).",ex:"Un <b>epíteto</b> subraya una cualidad propia del sustantivo (la nieve ya es blanca)."},
    {mots:"Los adjetivos relacionales no admiten grado.",no:["calificativos"],pista:"No puedes decir «biblioteca localísima».",ex:"Solo los calificativos tienen grado; los relacionales clasifican y no admiten «muy» ni «-ísimo»."}
   ],
   final:"¡De diez! Recuerda: relacional = etiqueta que clasifica; explicativo = entre comas; y epíteto = cualidad que el sustantivo ya tiene."},

  {id:"fr-sinonimia-v",grup:"✍️ Frases con huecos",tipus:"frases",ic:"✌️",titol:"Sinónimos y las seis reglas de la V",sub:"Prueba del cambiazo, reglas de la v y la excepción de dibujo",col:"#ffedd5",
   enunciat:"✍️ Completa las frases sobre la sinonimia y el uso de la v",
   items:[
    {f:"Para que dos palabras sean sinónimas deben tener significado igual o muy parecido y la misma ___.",ok:"categoría gramatical",no:["terminación","cantidad de sílabas","letra inicial"],per:{"terminación":"«Verano» y «estío» o «enorme» y «gigantesco» tienen distinta terminación y son sinónimos.","cantidad de sílabas":"«Miedo» (2) y «pavor» (2) o «huir» y «escapar» no necesitan igual número de sílabas.","letra inicial":"Los sinónimos pueden empezar por letras distintas."},pista:"Sustantivo con sustantivo, adjetivo con adjetivo, verbo con verbo.",ex:"Dos sinónimos tienen significado igual o muy parecido y la misma <b>categoría gramatical</b>."},
    {f:"«Tropezó con un amigo» equivale a «Se ___ con un amigo», pero en «tropezó con una baldosa» no son sinónimos.",r:["encontró"],per:{"encontro":"Lleva tilde en la o final: encontró."},clau:"baldosa",pista:"El contexto decide si dos palabras son sinónimas (en pasado, con tilde).",ex:"Muchos sinónimos dependen del <b>contexto</b>: haz siempre la prueba del cambiazo."},
    {f:"Un sinónimo de «abrasador» es ___, y un sinónimo de «helado» es ___.",ok:["ardiente","gélido"],no:["sencillo","gigantesco"],per:{"sencillo":"Sencillo es sinónimo de fácil, no de abrasador ni helado.","gigantesco":"Gigantesco es sinónimo de enorme."},pista:"Mucho calor frente a mucho frío (los dos son adjetivos).",ex:"Abrasador = <b>ardiente</b>; helado = <b>gélido</b> (todos adjetivos)."},
    {f:"Un sinónimo del verbo «luchar» es ___, y de «huir» es ___.",ok:["combatir","escapar"],no:["arrasar","demoler"],per:{"arrasar":"Arrasar es sinónimo de demoler.","demoler":"Demoler significa derribar, como arrasar."},pista:"Dos verbos de la lista de la unidad.",ex:"Luchar = <b>combatir</b>; huir = <b>escapar</b>."},
    {f:"Después de «n» se escribe siempre «v»: voy a ___ un correo antes del ___.",ok:["enviar","invierno"],no:["embiar","imbierno"],per:{"embiar":"¡Ojo! Delante de v va n, nunca m: enviar.","imbierno":"Después de n siempre va v: invierno."},clau:"Después de «n»",pista:"Truco: la N invita a la V (in-vitar).",ex:"Tras <b>n</b> siempre va <b>v</b>: <b>enviar</b>, <b>invierno</b>, invadir, convencer."},
    {f:"Las palabras que empiezan por «ad-» y «di-» van con v (como ___), excepto ___ y sus derivados.",ok:["dividir","dibujo"],no:["dibidir","divujo"],per:{"dibidir":"Dividir empieza por di- y va con v.","divujo":"¡Excepción clave! Dibujo, dibujar y dibujante van siempre con b."},clau:"excepto",pista:"AD- y DI- llevan V, menos el DIBUjo.",ex:"Empiezan por ad-/di- con v (adversario, <b>dividir</b>, divertido), salvo <b>dibujo</b> y sus derivados."},
    {f:"Aunque empieza por «di-», la persona que dibuja cómics es un ___ (con b).",r:["dibujante"],per:{"divujante":"¡Cuidado! Dibujo, dibujar y dibujante son la excepción de di- y van con b."},pista:"Derivado de «dibujo»: es la excepción de la regla de di-.",ex:"<b>Dibujante</b> se escribe con b porque deriva de dibujo."},
    {f:"En presente de indicativo y de subjuntivo del verbo «ir» escribimos v: «Yo ___ al cine aunque ellos no ___».",ok:["voy","vayan"],no:["boy","bayan"],per:{"boy":"El presente de ir se escribe siempre con v: voy.","bayan":"El presente de subjuntivo de ir va con v: vaya, vayamos, vayan."},pista:"Regla 3 de la v: verbo ir.",ex:"Presente de indicativo (<b>voy</b>, vas) y de subjuntivo (vaya, vayamos, <b>vayan</b>) del verbo ir van con v."},
    {f:"Ayer ___ (estar) en casa, ___ (tener) fiebre y no ___ (andar) nada.",ok:["estuve","tuve","anduve"],no:["estube","tube"],per:{"estube":"El pretérito perfecto simple de estar va con v: estuve.","tube":"El pretérito perfecto simple de tener va con v: tuve."},clau:"Ayer",pista:"Regla 4: pretérito perfecto simple de estar, tener y andar.",ex:"<b>Estuve</b>, <b>tuve</b> y <b>anduve</b> (y estuviera, tuviera, anduviera) se escriben siempre con v."},
    {f:"Los adjetivos terminados en -ivo/-iva, -ave, -eve, -avo/-ava van con v: «Una chica muy ___ y un resumen ___».",ok:["activa","breve"],no:["actiba","brebe"],per:{"actiba":"Adjetivo acabado en -iva: activa, con v.","brebe":"Adjetivo acabado en -eve: breve, con v."},pista:"Regla 5 de la v: adjetivos en -iva y -eve.",ex:"Adjetivos en -avo, -ava, -evo, -eva, -ivo, -iva, -ave, -eve: <b>activa</b>, <b>breve</b>, suave, nueva, bravo."},
    {f:"Como «nieve» lleva v, sus derivadas también: ayer empezó a ___ y hoy el monte está ___.",ok:["nevar","nevado"],no:["nebar","nebado"],per:{"nebar":"Viene de nieve, así que conserva la v: nevar.","nebado":"Viene de nieve: nevado, con v."},clau:"nieve",pista:"Regla 6: derivadas y compuestas de palabras con v.",ex:"De nieve: <b>nevar</b>, <b>nevado</b>, nevada, nevera. De volver: devolver, revolver."},
    {f:"Las palabras que empiezan por «ad-» van con v: «El profesor nos hizo una ___ antes del examen».",r:["advertencia"],per:{"adbertencia":"Las palabras que empiezan por ad- se escriben con v: advertencia."},pista:"Empieza por «ad-» y significa aviso.",ex:"Después de <b>ad-</b> siempre va v: <b>advertencia</b>, adversario."}
   ],
   final:"¡Brutal! La N invita a la V, AD- y DI- también menos el DIBUjo, y la prueba del cambiazo nunca falla con los sinónimos."},

  {id:"fr-v-trampas",grup:"✍️ Frases con huecos",tipus:"frases",ic:"🔀",titol:"¿Catalán o castellano? (b → v)",sub:"Palabras que en catalán llevan b y en castellano llevan v",col:"#fef9c3",
   enunciat:"🔀 Elige o escribe la forma correcta en castellano (¡el catalán engaña!)",
   items:[
    {f:"En catalán es «oblidar», pero en castellano no puedes ___ el paraguas.",ok:"olvidar",no:["oblidar","olbidar"],per:{"oblidar":"Esa es la forma en catalán; en castellano cambia el orden y lleva v: olvidar.","olbidar":"En castellano «olvidar» se escribe con v."},pista:"En castellano lleva «lv».",ex:"Catalán: oblidar · Castellano: <b>olvidar</b>."},
    {f:"En catalán es «mòbil», pero en castellano se escribe ___.",r:["móvil"],per:{"mobil":"En castellano lleva v y tilde (es llana acabada en -l): móvil.","mòbil":"En castellano es móvil, con tilde cerrada y v.","movil":"Lleva tilde por ser llana acabada en -l: móvil."},pista:"Con v y tilde en la o.",ex:"Catalán: mòbil · Castellano: <b>móvil</b>."},
    {f:"En catalán es «corba», pero en castellano el coche tomó una ___ cerrada.",ok:"curva",no:["curba","corba"],per:{"curba":"En castellano se escribe con v: curva.","corba":"Esa es la forma catalana; en castellano es curva."},pista:"Con «u» y con «v».",ex:"Catalán: corba · Castellano: <b>curva</b>."},
    {f:"En catalán es «calb», pero en castellano mi tío está ___.",ok:"calvo",no:["calbo","calb"],per:{"calbo":"En castellano se escribe con v: calvo.","calb":"Esa es la forma catalana; en castellano es calvo."},pista:"Con v al final.",ex:"Catalán: calb · Castellano: <b>calvo</b>."},
    {f:"En catalán es «basc», pero en castellano hablamos del País ___.",ok:"Vasco",no:["Basco","Basc"],per:{"Basco":"En castellano empieza por v: Vasco.","Basc":"Esa es la forma catalana; en castellano es Vasco."},pista:"Empieza por V mayúscula.",ex:"Catalán: basc · Castellano: <b>vasco</b>."},
    {f:"En catalán es «biga», pero en castellano el techo se sujeta con una ___ de madera.",ok:"viga",no:["biga","vija"],per:{"biga":"En catalán es biga, pero en castellano va con v: viga.","vija":"Con g suave: viga."},pista:"Empieza por v.",ex:"Catalán: biga · Castellano: <b>viga</b>."},
    {f:"En catalán es «berruga», pero en castellano la bruja tenía una ___ en la nariz.",ok:"verruga",no:["berruga","beruga"],per:{"berruga":"En catalán va con b, pero en castellano es verruga, con v.","beruga":"Con v y doble r: verruga."},pista:"Con v inicial y doble r.",ex:"Catalán: berruga · Castellano: <b>verruga</b>."},
    {f:"En catalán es «rebentar», pero en castellano el globo está a punto de ___.",ok:"reventar",no:["rebentar","revantar"],per:{"rebentar":"En catalán lleva b, pero en castellano reventar va con v.","revantar":"La segunda vocal es e: reventar."},pista:"Con v en medio.",ex:"Catalán: rebentar · Castellano: <b>reventar</b>."},
    {f:"En catalán es «bena», pero en castellano la enfermera puso una ___ en el tobillo.",ok:"venda",no:["benda","bena"],per:{"benda":"En castellano venda va con v.","bena":"Esa es la palabra catalana; en castellano es venda."},pista:"Con v y d.",ex:"Catalán: bena · Castellano: <b>venda</b>."},
    {f:"Ojo con «mb» y «nv»: en castellano escribimos ___ (no «embiar») y ___ (no «combencer»).",ok:["enviar","convencer"],no:["embiar","combencer"],per:{"embiar":"Delante de v siempre va n, nunca m: enviar.","combencer":"Es convencer, con nv."},pista:"Después de m va b (cambio); después de n va v.",ex:"<b>Enviar</b>, <b>invierno</b> y <b>convencer</b> van siempre con nv."}
   ],
   final:"¡Ojo con el catalán! Calvo, vasco, verruga, viga, olvidar, móvil, curva, reventar y venda van con V en castellano."},

  // ==================== 💬 EL CÓMIC ====================
  {id:"vinyeta",grup:"💬 El cómic",tipus:"figura",ic:"🖼️",titol:"Lee la viñeta del cómic",sub:"Identifica los 5 elementos en el dibujo",col:"#d1fae5",
   enunciat:"🖼️ Mira esta viñeta numerada y responde",figura:"svgVinyeta",
   q:[
    ["¿Qué elemento señala el número 1 (el rectángulo amarillo arriba)?",["Un globo o bocadillo","Un cartucho","Una metáfora visual"],1,"El cartucho es el rectángulo arriba o abajo de la viñeta con el texto del narrador."],
    ["¿Qué recurso expresivo señala el número 2 («¡TOC, TOC!»)?",["Una onomatopeya","Una figura cinética","Un epíteto"],0,"La onomatopeya es una palabra que imita un sonido real, como ¡TOC, TOC! o ¡CRACK!."],
    ["¿Qué señala el número 3 (donde pone «¿Hay alguien en casa?»)?",["El cartucho del narrador","El globo o bocadillo","La metáfora visual"],1,"En el globo o bocadillo va lo que dicen o piensan los personajes."],
    ["¿Cómo se llama la colita señalada con el número 4?",["Cartucho","Delta o rabillo","Figura cinética"],1,"La delta o rabillo une el globo con el personaje que habla y señala quién lo dice."],
    ["¿Qué representan las rayitas curvas del número 5 («)))»)?",["Onomatopeyas","Figuras cinéticas","Tipos de letra"],1,"Las figuras cinéticas son dibujos (líneas, nubecitas, estrellas) que muestran movimiento."],
    ["Si quitamos los textos de esta viñeta, ¿qué elemento manda en el cómic?",["La imagen, que representa el momento del relato","El cartucho, que siempre es obligatorio","La onomatopeya, porque sustituye al dibujo"],0,"En el cómic el elemento principal es la imagen; el texto ayuda a entender la historia."]
   ]},
  {id:"elem-comic",grup:"💬 El cómic",tipus:"parelles",ic:"🧩",titol:"Elementos del cómic",sub:"Une cada palabra con su definición",col:"#fef3c7",
   enunciat:"🧩 Une cada elemento del cómic con su significado",instr:"Toca un elemento a la izquierda y después su definición a la derecha.",
   pars:[
    ["Globo o bocadillo","Espacio donde va lo que dicen o piensan los personajes"],
    ["Delta o rabillo","Apéndice que une el globo con el personaje que habla"],
    ["Cartucho","Rectángulo con las indicaciones del narrador"],
    ["Onomatopeya","Palabra que imita un sonido, como ¡crack! o boom"],
    ["Figuras cinéticas","Líneas, nubecitas o estrellas que muestran movimiento"],
    ["Metáfora visual","Dibujo que significa algo sin palabras (bombilla = idea)"],
    ["Viñeta","Cada recuadro del cómic con imagen y texto, en orden"]
   ],
   final:"¡Perfecto! Globo = personajes · Cartucho = narrador · Rabillo = quién habla · Onomatopeya = sonido · Cinéticas = movimiento."},
  {id:"globos",grup:"💬 El cómic",tipus:"parelles",ic:"💭",titol:"La forma del globo",sub:"¿Qué quiere decir cada bocadillo?",col:"#e0f2fe",
   enunciat:"💭 Une cada forma de globo con lo que significa",instr:"Toca una forma de globo a la izquierda y después su significado a la derecha.",
   pars:[
    ["Normal, con rabillo","El personaje habla"],
    ["Nube con burbujitas","Piensa, sueña o imagina"],
    ["Con picos (explosión)","Grita"],
    ["Con humo y rayos","Está enfadado"],
    ["Borde tembloroso","Está nervioso o aturdido"],
    ["Con corazones","Está enamorado"],
    ["Varios rabillos","Hablan varios a la vez"]
   ],
   final:"La forma del globo cuenta emociones antes incluso de leer una sola palabra."},

  // ==================== 📖 LA NARRACIÓN ====================
  {id:"real-ficcion",grup:"📖 La narración",tipus:"classifica",ic:"🎭",titol:"¿Hechos reales o ficción?",sub:"Verdad sin inventar frente a invención",col:"#fef3c7",
   enunciat:"🎭 ¿Es una narración de hechos reales o de ficción?",instr:"Toca cada texto y después la caja donde corresponde.",
   caixes:[["r","📰 Hechos reales (verdad, sin inventar)"],["f","✨ Ficción (todo o parte inventado)"]],
   items:[
    ["Una noticia del periódico","r"],
    ["La biografía de Marie Curie","r"],
    ["Lo que cuentas que pasó ayer en el patio","r"],
    ["La crónica de un partido de fútbol real","r"],
    ["El cuento «El zorro es más sabio»","f"],
    ["Una novela de aventuras","f"],
    ["Una leyenda medieval con dragones","f"],
    ["Una fábula con animales que hablan","f"],
    ["Un mito griego de dioses y héroes","f"],
    ["Un relato inventado pero verosímil","f"]
   ],
   final:"Noticias y biografías cuentan hechos reales; cuentos, leyendas, fábulas, mitos y novelas son narraciones de ficción."},
  {id:"ordena-cuento",grup:"📖 La narración",tipus:"ordena",ic:"📚",titol:"Ordena el cuento de Marta y Lupo",sub:"Planteamiento → Nudo → Desenlace",col:"#d1fae5",
   enunciat:"📚 Ordena los tres trozos del cuento de principio a fin",instr:"Toca las partes del cuento en el orden correcto: <b>planteamiento, nudo y desenlace</b>.",
   items:[
    ["Una tarde de noviembre, Marta se quedó sola en casa con su perro Lupo. Fuera llovía sin parar.","Marta, Lupo y la lluvia","#dbeafe"],
    ["De repente, un trueno enorme hizo temblar las ventanas. Lupo se asustó, salió corriendo y Marta lo buscó por toda la casa.","El trueno y la búsqueda","#fef3c7"],
    ["Al final, lo oyó gemir dentro del armario de las mantas. Lo abrazó, puso música suave y los dos se durmieron en el sofá.","El armario y el sofá","#dcfce7"]
   ],
   final:"Truco: Presento, lío y arreglo = planteamiento, nudo (la parte más larga) y desenlace."},
  {id:"narrador-clf",grup:"📖 La narración",tipus:"classifica",ic:"👁️",titol:"¿Narrador interno o externo?",sub:"1.ª persona (dentro) o 3.ª persona (fuera)",col:"#ede9fe",
   enunciat:"👁️ ¿El narrador de cada frase es interno o externo?",instr:"Mira los verbos y los pronombres y coloca cada frase en su caja.",
   caixes:[["in","🙋 Interno (1.ª persona · dentro)"],["ex","🔭 Externo (3.ª persona · fuera)"]],
   items:[
    ["«Abrí la puerta y vi que faltaba la tarta.»","in"],
    ["«Vimos la cueva, bajamos despacio y teníamos frío.»","in"],
    ["«Aquel recuerdo todavía me asedia cada noche.»","in"],
    ["«Yo solo observaba cómo mi amigo subía al árbol.»","in"],
    ["«Cogí la mochila y salí corriendo hacia el patio.»","in"],
    ["«Marta lo buscó por todas las habitaciones.»","ex"],
    ["«Becky dobló la esquina, salió y la agarró.»","ex"],
    ["«El Zorro pensaba que los lectores querían un libro malo.»","ex"],
    ["«Nacho abrió los ojos y buscó la puerta a ciegas.»","ex"],
    ["«El capitán sabía que nadie diría la verdad.»","ex"]
   ],
   final:"Interno = YO / NOSOTROS (protagonista o testigo). Externo = ÉL / ELLA (suele ser omnisciente)."},

  // ==================== 🎨 EL ADJETIVO ====================
  {id:"mc-adjetivos",grup:"🎨 El adjetivo",tipus:"custom",fn:"jocMarca",prova:"jocMarcaProva",ic:"🖍️",titol:"Pinta los adjetivos (1 o 2 terminaciones)",sub:"Prueba con niño y niña",col:"#ede9fe",n:6,
   enunciat:"🖍️ Pinta cada adjetivo según tenga dos terminaciones o una sola",
   cats:[["D","Dos terminaciones","#fde68a"],["U","Una terminación","#93c5fd"]],
   items:[
    {t:"La niña valiente vio una serpiente larga",m:"--U---D",ex:"<b>Valiente</b> no cambia (niño/niña valiente = 1 terminación); <b>larga</b> sí cambia (largo/larga = 2 terminaciones).",pista:"Prueba con «niño» y «niña» delante de cada adjetivo."},
    {t:"El niño feliz tiene el cabello rubio",m:"--U---D",ex:"<b>Feliz</b> tiene 1 terminación (niño/niña feliz); <b>rubio</b> tiene 2 (rubio/rubia)."},
    {t:"Aquella piel brillante era muy suave",m:"--U--U",ex:"<b>Brillante</b> y <b>suave</b> tienen una sola terminación para masculino y femenino."},
    {t:"La caja verde guarda libros antiguos",m:"--U--D",ex:"<b>Verde</b> no cambia en género (1 terminación); <b>antiguos</b> sí (antiguo/antigua = 2 terminaciones)."},
    {t:"Mi perro rápido es muy fiel",m:"--D--U",ex:"<b>Rápido</b> tiene 2 terminaciones (rápido/rápida); <b>fiel</b> tiene 1 (perro/perra fiel)."},
    {t:"Una lección interesante y muy breve",m:"--U--U",ex:"<b>Interesante</b> y <b>breve</b> son de una sola terminación: solo cambian en plural."},
    {t:"El gato negro saltó el muro alto",m:"--D---D",ex:"<b>Negro/negra</b> y <b>alto/alta</b> tienen dos terminaciones."}
   ],
   final:"Truco: prueba con «niño» y «niña». Si cambia (alto/alta), tiene dos terminaciones; si no cambia (valiente, feliz), tiene una."},
  {id:"mc-clases-adj",grup:"🎨 El adjetivo",tipus:"custom",fn:"jocMarca",prova:"jocMarcaProva",ic:"🏷️",titol:"Pinta las clases de adjetivos",sub:"Relacional, especificativo, explicativo y epíteto",col:"#dcfce7",n:6,
   enunciat:"🏷️ Pinta cada adjetivo según su clase o uso en la frase",
   cats:[["R","Relacional","#fde68a"],["E","Especificativo","#93c5fd"],["X","Explicativo","#bbf7d0"],["P","Epíteto","#fbcfe8"]],
   items:[
    {t:"La serpiente africana, tranquila, dormía en la caja verde",m:"--RX----E",ex:"<b>Africana</b> clasifica (relacional); <b>tranquila</b> va entre comas (explicativo); <b>verde</b> distingue qué caja es (especificativo).",pista:"El explicativo va siempre entre comas; el relacional clasifica."},
    {t:"La blanca nieve cubrió la carretera nacional",m:"-P----R",ex:"<b>Blanca</b> subraya una cualidad que la nieve ya tiene (epíteto); <b>nacional</b> clasifica la carretera (relacional)."},
    {t:"El perro, cansado, dormía en la caseta municipal",m:"--X----R",ex:"<b>Cansado</b> va entre comas (explicativo); <b>municipal</b> clasifica sin admitir grado (relacional)."},
    {t:"Luis, avergonzado, salió de la biblioteca local",m:"-X----R",ex:"<b>Avergonzado</b> va entre comas (explicativo); <b>local</b> clasifica la biblioteca (relacional)."},
    {t:"El frío invierno llegó a la montaña alta",m:"-P-----E",ex:"<b>Frío</b> es un epíteto del invierno; <b>alta</b> distingue a esa montaña de otras (especificativo)."},
    {t:"Marta, contenta, abrió el cuaderno azul",m:"-X---E",ex:"<b>Contenta</b> va entre comas (explicativo); <b>azul</b> selecciona qué cuaderno abrió (especificativo)."}
   ],
   final:"Relacional = clasifica (sin «muy») · Especificativo = distingue sin comas · Explicativo = entre comas · Epíteto = cualidad propia."},
  {id:"grados",grup:"🎨 El adjetivo",tipus:"classifica",ic:"📊",titol:"¿Positivo, comparativo o superlativo?",sub:"Los tres grados de intensidad del adjetivo",col:"#fef3c7",
   enunciat:"📊 Clasifica cada expresión según el grado del adjetivo",instr:"Toca cada expresión y llévala a su grado: positivo, comparativo o superlativo.",
   caixes:[["pos","🟢 Positivo"],["cmp","⚖️ Comparativo"],["sup","🔥 Superlativo"]],
   items:[
    ["niña valiente","pos"],
    ["serpiente larga","pos"],
    ["cabello rubio","pos"],
    ["caja verde","pos"],
    ["tan grande como la niña","cmp"],
    ["más valiente que yo","cmp"],
    ["menos peligrosa que el ser humano","cmp"],
    ["tan rápido como el tuyo","cmp"],
    ["tranquilísima","sup"],
    ["muy joven","sup"],
    ["superinteresante","sup"],
    ["archiconocida","sup"]
   ],
   final:"Positivo = tal cual · Comparativo = tan...como / más...que / menos...que · Superlativo = -ísimo, muy o super-/extra-/archi-."},
  {id:"rel-cal",grup:"🎨 El adjetivo",tipus:"classifica",ic:"🧪",titol:"¿Relacional o calificativo?",sub:"¿Clasifica o expresa una cualidad con grado?",col:"#e0f2fe",
   enunciat:"🧪 ¿El adjetivo es relacional o calificativo?",instr:"Haz la prueba de «muy»: si NO se puede decir «muy + adjetivo», es relacional.",
   caixes:[["rel","🏷️ Relacional (clasifica, sin grado)"],["cal","✨ Calificativo (cualidad, con grado)"]],
   items:[
    ["biblioteca local","rel"],
    ["carretera nacional","rel"],
    ["serpiente africana","rel"],
    ["caseta municipal","rel"],
    ["historia literaria","rel"],
    ["visita rápida","cal"],
    ["lección interesante","cal"],
    ["serpiente venenosa","cal"],
    ["perro valiente","cal"],
    ["tarde tranquila","cal"]
   ],
   final:"Los relacionales ponen una etiqueta clasificadora y no admiten grado (no existe «biblioteca localísima»)."},

  // ==================== ✍️ SINÓNIMOS Y USO DE LA V ====================
  {id:"sinonimos",grup:"✍️ Sinónimos y uso de la V",tipus:"parelles",ic:"🔗",titol:"Parejas de sinónimos",sub:"Mismo significado y misma categoría gramatical",col:"#d1fae5",
   enunciat:"🔗 Une cada palabra con su sinónimo",instr:"Toca una palabra a la izquierda y después su sinónimo a la derecha.",
   pars:[
    ["sencillas","fáciles"],
    ["enorme","gigantesco"],
    ["abrasador","ardiente"],
    ["luchar","combatir"],
    ["helado","gélido"],
    ["miedo","pavor"],
    ["fatigado","agotado"],
    ["huir","escapar"]
   ],
   final:"Fíjate en que cada pareja comparte categoría gramatical: adjetivo con adjetivo, verbo con verbo, sustantivo con sustantivo."},
  {id:"vob",grup:"✍️ Sinónimos y uso de la V",tipus:"classifica",ic:"✌️",titol:"¿Con V o con B?",sub:"Las 6 reglas de la v, dibujo y trampas del catalán",col:"#ffedd5",
   enunciat:"✌️ ¿Falta una V o una B en el hueco?",instr:"Toca cada palabra y llévala a la caja de la letra correcta.",
   caixes:[["v","✌️ Con V"],["b","🅱️ Con B"]],
   items:[
    ["en_iar","v"],
    ["di_idir","v"],
    ["_ayamos","v"],
    ["estu_iste","v"],
    ["acti_a","v"],
    ["ad_ertencia","v"],
    ["ne_ado","v"],
    ["ol_idar","v"],
    ["mó_il","v"],
    ["cal_o","v"],
    ["di_ujante","b"],
    ["di_ujar","b"],
    ["cam_io","b"],
    ["am_ulancia","b"]
   ],
   final:"Tras n → v (enviar); ad-/di- → v excepto dibujo/dibujante (con b); tras m → b (cambio, ambulancia); olvidar/móvil/calvo → v."},
  {id:"err-historias",grup:"✍️ Sinónimos y uso de la V",tipus:"error",ic:"🔍",titol:"Encuentra el error",sub:"6 trampas clásicas del examen",col:"#fee2e2",
   enunciat:"🔍 Encuentra el error en la libreta",
   exercicis:[
    {id:"err-cartucho",nom:"Lucía",
     enun:"Explica cómo se mete el texto en un cómic.",
     linies:[
      "1. El cómic cuenta una historia combinando imágenes y palabras, viñeta a viñeta.",
      "2. Lo que dicen o piensan los personajes se escribe dentro de los globos o bocadillos.",
      "3. El cartucho es el globo con burbujitas donde se escriben los pensamientos del personaje.",
      "4. La delta o rabillo une el globo con el personaje que habla."
     ],
     mal:2,
     per:[
      "El cartucho es el rectángulo con el texto del narrador; los pensamientos van en un globo en forma de nube con burbujitas",
      "El rabillo sirve para escribir lo que cuenta el narrador",
      "En el cómic el texto es más importante que la imagen"
     ],
     t:"tria",q:"¿Qué va dentro del <b>cartucho</b> de una viñeta?",
     op:["Los pensamientos del personaje","Las indicaciones o el texto del narrador","Los sonidos y ruidos del cómic"],r:1,
     pista:"Recuerda el truco: en el GLOBO hablan los personajes; en el CARTUCHO, el narrador.",
     pistaR:"El cartucho es el rectángulo arriba o abajo de la viñeta para el narrador.",
     llibreta:[
      "1. El cómic cuenta una historia combinando imágenes y palabras, viñeta a viñeta.",
      "2. Lo que dicen o piensan los personajes va en globos (nube con burbujitas si piensa).",
      "3. El <b>cartucho</b> es el rectángulo arriba o abajo de la viñeta con lo que cuenta el <b>narrador</b>.",
      "4. La delta o rabillo une el globo con el personaje que habla."
     ],ok:[2]},
    {id:"err-desenlace",nom:"Hugo",
     enun:"Explica las tres partes de la estructura de una narración.",
     linies:[
      "1. Toda narración se organiza en planteamiento, nudo y desenlace.",
      "2. El planteamiento presenta a los personajes, el tiempo, el espacio y el problema inicial.",
      "3. El desenlace es la parte más extensa de toda la historia porque es la más importante.",
      "4. A veces el final queda abierto y el lector imagina cómo acaba."
     ],
     mal:2,
     per:[
      "La parte más extensa es el nudo (desarrollo), no el desenlace",
      "El planteamiento siempre va al final de la narración",
      "Todas las narraciones tienen que tener un final cerrado"
     ],
     t:"tria",q:"¿Cuál es la parte <b>más extensa</b> de una narración?",
     op:["El planteamiento","El nudo o desarrollo","El desenlace"],r:1,
     pista:"Piensa en la montaña rusa: el lío del medio es lo más largo.",
     pistaR:"El nudo o desarrollo ocupa la mayor parte de la historia.",
     llibreta:[
      "1. Toda narración se organiza en planteamiento, nudo y desenlace.",
      "2. El planteamiento presenta a los personajes, el tiempo, el espacio y el problema inicial.",
      "3. El <b>nudo (desarrollo)</b> es el núcleo de la acción y la <b>parte más extensa</b>; el desenlace es el final.",
      "4. A veces el final queda abierto y el lector imagina cómo acaba."
     ],ok:[2]},
    {id:"err-narrador",nom:"Nacho",
     enun:"Pasa a narrador interno (primera persona): «Nacho abrió los ojos, se puso de pie y buscó la puerta a ciegas.»",
     linies:[
      "1. El narrador interno es un personaje de la historia y cuenta en primera persona.",
      "2. Para cambiar la frase, paso el sujeto y los verbos a «yo».",
      "3. Resultado: «Abrí los ojos, se puso de pie y buscó la puerta a ciegas.»"
     ],
     mal:2,
     per:[
      "Solo cambió el primer verbo y dejó «se puso» y «buscó» en tercera persona",
      "El narrador interno cuenta en tercera persona",
      "Había que dejar «Nacho abrió los ojos» sin cambiar nada"
     ],
     t:"tria",q:"¿Cuál es la reescritura correcta en <b>narrador interno</b>?",
     op:["«Abrí los ojos, se puso de pie y busqué la puerta a ciegas.»","«Abrí los ojos, me puse de pie y busqué la puerta a ciegas.»","«Abrió los ojos, me puse de pie y buscó la puerta a ciegas.»"],r:1,
     pista:"Revisa los tres verbos y el pronombre «se» en la línea 3.",
     pistaR:"Todos los verbos y pronombres deben pasar a primera persona: Abrí, me puse, busqué.",
     llibreta:[
      "1. El narrador interno es un personaje de la historia y cuenta en primera persona.",
      "2. Para cambiar la frase, paso TODOS los verbos y pronombres a «yo».",
      "3. Resultado: «<b>Abrí</b> los ojos, <b>me puse</b> de pie y <b>busqué</b> la puerta a ciegas.»"
     ],ok:[1,2]},
    {id:"err-explicativo",nom:"Marta",
     enun:"En «La serpiente africana, tranquila, dormía en la caja verde», identifica el adjetivo relacional y el explicativo.",
     linies:[
      "1. «Africana» es un adjetivo relacional porque clasifica a la serpiente y no admite grado.",
      "2. «Verde» es el adjetivo explicativo porque dice el color de la caja.",
      "3. El superlativo de «tranquila» acabado en -ísima es «tranquilísima»."
     ],
     mal:1,
     per:[
      "«Verde» es especificativo (distingue qué caja es, sin comas); el explicativo es «tranquila», que va entre comas",
      "«Africana» admite grado y se puede decir «muy africana»",
      "«Tranquilísima» se escribe sin tilde"
     ],
     t:"tria",q:"En esa frase, ¿cuál es el adjetivo con valor <b>explicativo</b> y por qué?",
     op:["«verde», porque va detrás del sustantivo","«tranquila», porque va entre comas y no selecciona","«africana», porque clasifica al sustantivo"],r:1,
     pista:"El explicativo va siempre entre comas, como un susurro.",
     pistaR:"«Tranquila» va entre comas: es el explicativo. «Verde» selecciona qué caja es (especificativo).",
     llibreta:[
      "1. «Africana» es un adjetivo relacional porque clasifica a la serpiente y no admite grado.",
      "2. «<b>Tranquila</b>» es el adjetivo <b>explicativo</b> (va <b>entre comas</b>); «verde» es especificativo.",
      "3. El superlativo de «tranquila» acabado en -ísima es «tranquilísima»."
     ],ok:[1]},
    {id:"err-sinonimo",nom:"Luis",
     enun:"Explica si «tropezar» y «encontrarse» son siempre sinónimos.",
     linies:[
      "1. Dos palabras son sinónimas cuando tienen significado igual o muy parecido y la misma categoría.",
      "2. En «Tropezó con un amigo» podemos cambiarlo por «Se encontró con un amigo».",
      "3. Por lo tanto, «tropezar» y «encontrarse» son sinónimos en cualquier frase."
     ],
     mal:2,
     per:[
      "Solo son sinónimos en algunos contextos: en «tropezó con una baldosa» no se puede cambiar por «se encontró»",
      "«Tropezar» y «encontrarse» tienen distinta categoría gramatical",
      "«Tropezó con un amigo» no equivale a «se encontró con un amigo»"
     ],
     t:"tria",q:"¿En qué frase NO son sinónimos «tropezar» y «encontrarse»?",
     op:["«Tropezó con un viejo amigo en la plaza.»","«Tropezó con una baldosa a la salida del cine.»","«Tropezó con su prima donde menos lo esperaba.»"],r:1,
     pista:"Haz la prueba del cambiazo con «se encontró con una baldosa».",
     pistaR:"En «tropezó con una baldosa» significa dar un traspié, no coincidir con alguien.",
     llibreta:[
      "1. Dos palabras son sinónimas cuando tienen significado igual o muy parecido y la misma categoría.",
      "2. En «Tropezó con un amigo» SÍ equivale a «Se encontró con un amigo».",
      "3. Pero dependen del <b>contexto</b>: en «tropezó con una baldosa» <b>NO son sinónimos</b>."
     ],ok:[2]},
    {id:"err-dibujante",nom:"Berta",
     enun:"Completa con b o v aplicando las reglas del uso de la v: en_iar, di_idir, di_ujante, ad_ertencia.",
     linies:[
      "1. «Enviar» va con v porque detrás de n se escribe siempre v.",
      "2. «Dividir» va con v porque empieza por di-.",
      "3. «Divujante» va con v porque también empieza por di-.",
      "4. «Advertencia» va con v porque empieza por ad-."
     ],
     mal:2,
     per:[
      "«Dibujante» va con b porque «dibujo» y sus derivados son la excepción de la regla de di-",
      "«Enviar» va con m y b: «embiar»",
      "Las palabras que empiezan por ad- se escriben con b"
     ],
     t:"tria",q:"¿Qué grupo tiene TODAS las palabras bien escritas?",
     op:["enviar, dividir, divujante, advertencia","embiar, dividir, dibujante, advertencia","enviar, dividir, dibujante, advertencia"],r:2,
     pista:"Recuerda el truco: AD- y DI- llevan V, menos el DIBUjo.",
     pistaR:"Dibujo, dibujar y dibujante son la excepción de di- y van con b.",
     llibreta:[
      "1. «Enviar» va con v porque detrás de n se escribe siempre v.",
      "2. «Dividir» va con v porque empieza por di-.",
      "3. «<b>Dibujante</b>» va con <b>b</b> (excepción: <b>dibujo y sus derivados</b>).",
      "4. «Advertencia» va con v porque empieza por ad-."
     ],ok:[2]}
   ]}
 ]
};

// SVG de la viñeta del cómic (Hoja 1 del Esquema visual, pág. 108-109)
function svgVinyeta(){
 return `<svg viewBox="0 0 360 220" width="100%" style="max-width:420px;display:block;margin:6px auto;border-radius:12px;background:#fff;border:3px solid #1e293b" role="img" aria-label="Viñeta de cómic con 5 elementos numerados: 1 cartucho, 2 onomatopeya, 3 globo, 4 rabillo y 5 figuras cinéticas">
  <rect x="8" y="8" width="344" height="204" fill="#f8fafc" stroke="#0f172a" stroke-width="3" rx="4"/>
  <!-- 1 Cartucho -->
  <rect x="14" y="14" width="178" height="36" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
  <text x="103" y="29" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">AL DÍA SIGUIENTE, LUCÍA VOLVIÓ</text>
  <text x="103" y="42" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">A LLAMAR A LA PUERTA...</text>
  <!-- Puerta al fondo derecha -->
  <rect x="296" y="68" width="44" height="140" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
  <circle cx="305" cy="142" r="4" fill="#94a3b8"/>
  <!-- 2 Onomatopeya -->
  <text x="80" y="114" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="900" fill="#dc2626" transform="rotate(-10 80 114)">¡TOC, TOC!</text>
  <!-- 3 Globo + 4 Rabillo -->
  <ellipse cx="232" cy="96" rx="82" ry="26" fill="#fff" stroke="#0f172a" stroke-width="2.2"/>
  <polygon points="205,120 198,144 220,122" fill="#fff" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="206" y1="120" x2="219" y2="121" stroke="#fff" stroke-width="3.5"/>
  <text x="232" y="100" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#0f172a">¿Hay alguien en casa?</text>
  <!-- Personaje -->
  <circle cx="192" cy="164" r="18" fill="#fed7aa" stroke="#0f172a" stroke-width="2.2"/>
  <path d="M174 160q18-18 36 0" fill="#92400e"/>
  <circle cx="187" cy="165" r="2" fill="#0f172a"/><circle cx="198" cy="165" r="2" fill="#0f172a"/>
  <path d="M187 173q5 3 10 0" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M173 210c0-18 8-26 19-26s19 8 19 26z" fill="#60a5fa" stroke="#0f172a" stroke-width="2.2"/>
  <!-- 5 Figuras cinéticas -->
  <g stroke="#047857" stroke-width="2.6" fill="none" stroke-linecap="round">
   <path d="M140 156q6 10 0 20"/><path d="M148 158q6 8 0 16"/><path d="M156 160q5 6 0 12"/>
  </g>
  <!-- Etiquetas numeradas 1..5 -->
  <g font-family="sans-serif" font-size="12" font-weight="900" text-anchor="middle">
   <circle cx="204" cy="30" r="11" fill="#047857" stroke="#fff" stroke-width="2"/><text x="204" y="34" fill="#fff">1</text>
   <circle cx="34" cy="134" r="11" fill="#dc2626" stroke="#fff" stroke-width="2"/><text x="34" y="138" fill="#fff">2</text>
   <circle cx="322" cy="76" r="11" fill="#2563eb" stroke="#fff" stroke-width="2"/><text x="322" y="80" fill="#fff">3</text>
   <circle cx="234" cy="144" r="11" fill="#7c3aed" stroke="#fff" stroke-width="2"/><text x="234" y="148" fill="#fff">4</text>
   <circle cx="122" cy="176" r="11" fill="#d97706" stroke="#fff" stroke-width="2"/><text x="122" y="180" fill="#fff">5</text>
  </g>
 </svg>`;
}

const T=[
 // ==================== BLOC 1 · EL CÓMIC ====================
 {id:"comic",practica:"vinyeta",frases:"fr-comic",ic:"💬",col:"#047857",titol:"El cómic: viñetas, globos y cartuchos",font:"U4 · Comunicación · pág. 108",
  esquema:{titol:"Anatomía de una viñeta",html:"<div class='esq-col'><div style='background:#fef3c7'><b>Cartucho</b><br>rectángulo del narrador<br><i>«Al día siguiente...»</i></div><div style='background:#dbeafe'><b>Globo + rabillo</b><br>lo que dicen los personajes<br><i>«¿Hay alguien en casa?»</i></div></div>"},
  idea:"El cómic es una narración gráfica que cuenta una historia combinando imágenes y palabras, viñeta a viñeta.",
  pts:[
   "También se llama <b>historieta</b> o <b>tebeo</b> (por la revista <i>TBO</i> de 1917). En Japón se llama <b>manga</b>.",
   "Se compone de <b>viñetas</b>: recuadros con imagen y texto que van en orden, como los fotogramas de una película.",
   "La <b>imagen</b> es el elemento principal: si quitas los textos, la historia casi se entiende igual.",
   "El <b>texto</b> reproduce lo que dicen o piensan los personajes: salvo las notas del narrador, es un <b>texto dialogado</b>.",
   "El texto se mete de dos maneras: en <b>globos o bocadillos</b> (lo que dicen los personajes, unidos con una <b>delta o rabillo</b>) y en <b>cartuchos</b> (rectángulos arriba o abajo con las indicaciones del narrador)."
  ],
  truc:"En el GLOBO hablan los personajes; en el CARTUCHO, el narrador. El rabillo es el dedo que señala quién habla.",
  compte:"No confundas globo con cartucho: el globo es de los personajes; el cartucho, del narrador. Y en el cómic manda la imagen, no el texto.",
  fc:[
   ["¿Qué es un cómic?","Una narración gráfica que cuenta una historia con imágenes y palabras, viñeta a viñeta."],
   ["¿Qué es una viñeta?","Cada recuadro del cómic, con imagen y texto, colocados en orden."],
   ["¿Cuál es el elemento principal del cómic?","La imagen (el dibujo)."],
   ["¿Qué va en un globo o bocadillo?","Lo que dicen o piensan los personajes."],
   ["¿Qué es la delta o rabillo?","La colita que une el globo con el personaje que habla."],
   ["¿Qué es un cartucho?","El rectángulo arriba o abajo de la viñeta con lo que cuenta el narrador."]
  ],
  q:[
   ["En un cómic, ¿qué es el cartucho?",["El rectángulo donde va el texto del narrador","La colita que señala qué personaje habla","El espacio redondo donde gritan los personajes"],0,"El cartucho es el rectángulo arriba o abajo de la viñeta con las indicaciones del narrador."],
   ["¿Cuál es el elemento principal de un cómic?",["El cartucho del narrador","La imagen","El tipo de letra"],1,"En el cómic manda la imagen: si quitas los textos, la historia casi se entiende igual."],
   ["¿Cómo se llama la colita que une el globo con el personaje que habla?",["Cartucho","Viñeta","Delta o rabillo"],2,"La delta o rabillo funciona como el dedo que señala quién habla."],
   ["¿Cómo se llaman los recuadros que forman un cómic en orden?",["Cartuchos","Viñetas","Estrofas"],1,"Cada recuadro con imagen y texto es una viñeta."],
   ["Salvo las notas del narrador, ¿qué clase de texto predomina en un cómic?",["Texto dialogado","Texto instructivo","Texto expositivo"],0,"El texto del cómic reproduce sobre todo lo que dicen los personajes: es dialogado."],
   ["¿Cómo se llama el cómic hecho en Japón?",["Tebeo","Manga","Novela"],1,"También se llama historieta o tebeo, y en Japón, manga."],
   ["En «Al día siguiente, Lucía volvió a llamar a la puerta...», ¿dónde iría ese texto?",["En un cartucho","En un globo con picos","En una onomatopeya"],0,"Es una indicación del narrador, así que va en un cartucho."],
   ["¿Dónde se escribe «¿Hay alguien en casa?» dicho por un personaje?",["En un globo o bocadillo","En un cartucho del narrador","En una figura cinética"],0,"Lo que dicen o piensan los personajes va dentro de globos o bocadillos."],
   ["¿De qué dos maneras se mete el texto dentro del dibujo de un cómic?",["En globos y en cartuchos","En títulos y en capítulos","En estrofas y en acotaciones"],0,"El texto entra en globos (personajes) y en cartuchos (narrador)."],
   ["¿Qué diferencia hay entre el globo y el cartucho?",["El globo es del narrador y el cartucho del personaje","El globo es de los personajes y el cartucho del narrador","No hay diferencia: son dos nombres del mismo cuadro"],1,"Globo = personajes; cartucho = narrador."]
  ]},

 {id:"recursos",practica:"globos",frases:"fr-comic",ic:"💥",col:"#059669",titol:"La forma del globo y los recursos expresivos",font:"U4 · Comunicación · pág. 109",
  esquema:{titol:"Los 4 recursos: «Oigo Tambores, Me Caigo»",html:"<table><tr><th>Recurso</th><th>Ejemplo</th></tr><tr><td><b>O</b>nomatopeyas</td><td class='ex'>¡crack!, boom, snif, splash</td></tr><tr><td><b>T</b>ipos de letra</td><td class='ex'>letras grandes o temblorosas</td></tr><tr><td><b>M</b>etáforas visuales</td><td class='ex'>bombilla = idea · rayos = palabrotas</td></tr><tr><td><b>C</b>inéticas (figuras)</td><td class='ex'>líneas de movimiento, nubecitas</td></tr></table>"},
  idea:"El cómic consigue que «oigas» y «veas moverse» el papel gracias a la forma de los globos y a cuatro recursos expresivos.",
  pts:[
   "<b>Forma del globo:</b> normal con rabillo = habla · <b>nube con burbujitas</b> = piensa, sueña, imagina · <b>con picos</b> (explosión) = grita.",
   "Más formas de globo: <b>humo y rayos</b> = enfadado · <b>borde tembloroso</b> = nervioso o aturdido · <b>corazones</b> = enamorado · <b>varios rabillos</b> = hablan varios a la vez.",
   "<b>Onomatopeyas:</b> palabras que imitan sonidos: <i>bang</i> (disparo), <i>boom</i> (explosión), <i>splash</i> (zambullida), <i>snif</i> (llanto), <i>ouch</i> (dolor).",
   "<b>Tipos de letra y tamaños especiales:</b> letras grandes, temblorosas o raras para ruidos y estados de ánimo (un «¡CRACK!» gigante).",
   "<b>Metáforas visuales:</b> dibujos que son signos y significan algo sin palabras (<b>bombilla</b> = idea; <b>rayos y culebras</b> = palabrotas).",
   "<b>Figuras cinéticas:</b> líneas rectas o curvas, nubecitas o estrellas que dibujan el <b>movimiento</b> (las rayitas detrás de alguien que corre o la lluvia)."
  ],
  truc:"Los cuatro recursos del cómic: «Oigo Tambores, Me Caigo» → Onomatopeyas, Tipos de letra, Metáforas visuales, Cinéticas.",
  compte:"La onomatopeya es una PALABRA que suena («¡plic, plic!»). Las figuras cinéticas son DIBUJOS que muestran movimiento. ¡No las confundas!",
  fc:[
   ["Globo en forma de nube con burbujitas","El personaje piensa, sueña o imagina."],
   ["Globo con picos (como una explosión)","El personaje grita."],
   ["Globo con varios rabillos","Hablan varios personajes a la vez."],
   ["¿Qué es una onomatopeya?","Una palabra que imita un sonido (bang, boom, snif, splash)."],
   ["¿Qué es una metáfora visual?","Un dibujo que actúa como signo sin palabras (bombilla = idea)."],
   ["¿Qué son las figuras cinéticas?","Líneas, nubecitas o estrellas que dibujan el movimiento."]
  ],
  q:[
   ["¿Qué indica un globo en forma de nube con burbujitas?",["Que el personaje grita furioso o enfadado","Que el personaje piensa o sueña","Que hablan varios personajes a la vez"],1,"La nube con burbujitas representa pensamientos, sueños o imaginación."],
   ["¿Cómo se dibuja el globo cuando un personaje grita?",["Con picos, como una explosión","Con borde tembloroso y suave","Con corazones alrededor del texto"],0,"Los picos con forma de explosión indican que el personaje está gritando."],
   ["Si un globo tiene varios rabillos apuntando a distintos personajes, significa que...",["todos están pensando lo mismo en silencio","hablan varios personajes a la vez","uno de ellos está muy nervioso"],1,"Cada rabillo señala a un hablante: varios rabillos = hablan varios a la vez."],
   ["¿Qué indica un globo con borde tembloroso?",["Que el personaje está muy enamorado y feliz","Que el personaje está nervioso o aturdido","Que el personaje está soñando despierto"],1,"El borde tembloroso muestra nerviosismo, susto o aturdimiento."],
   ["¿Qué recurso expresivo es «¡SPLASH!» cuando alguien cae al agua?",["Una metáfora visual","Una onomatopeya","Una figura cinética"],1,"Es una palabra que imita el sonido de una zambullida: una onomatopeya."],
   ["Aparece una bombilla encendida sobre la cabeza de un personaje. ¿Qué recurso es?",["Una metáfora visual","Una onomatopeya sonora","Un cartucho narrativo"],0,"Es un signo dibujado que significa «tengo una idea» sin usar palabras."],
   ["Un personaje corre muy deprisa y el dibujante traza rayitas detrás de él. ¿Qué son?",["Onomatopeyas","Figuras cinéticas","Metáforas visuales"],1,"Las líneas que representan movimiento son figuras cinéticas."],
   ["¿Qué suelen significar los rayos y las culebras dentro de un globo?",["Que hace tormenta en la calle","Insultos o palabrotas","Que el personaje tiene una idea brillante"],1,"Son metáforas visuales que sustituyen insultos o palabrotas sin escribirlos."],
   ["¿Cuál es la diferencia entre una onomatopeya y una figura cinética?",["La onomatopeya es palabra sonora y la cinética dibuja movimiento","La onomatopeya dibuja el movimiento y la cinética reproduce el diálogo","Las dos son tipos de globos distintos para personajes enfadados"],0,"Onomatopeya = palabra sonora («¡plic, plic!»); cinética = dibujo de movimiento."],
   ["¿Por qué cambia el tipo o tamaño de letra en un «¡CRACK!» gigante?",["Para rellenar los huecos vacíos de la viñeta del cómic","Para expresar ruidos o estados de ánimo","Porque los cartuchos llevan siempre letra gigante"],1,"Los tipos de letra y tamaños especiales refuerzan ruidos y estados de ánimo."]
  ]},

 // ==================== BLOC 2 · LA NARRACIÓN ====================
 {id:"narracion",practica:"real-ficcion",frases:"fr-narracion",ic:"📖",col:"#d97706",titol:"La narración y sus elementos",font:"U4 · Educación literaria · pág. 112",
  esquema:{titol:"Las 5 preguntas del periodista",html:"<div class='esq-col' style='grid-template-columns:1fr 1fr'><div style='background:#fef3c7'><b>Hechos reales</b><br>la verdad, sin inventar<br><i>noticia, biografía</i></div><div style='background:#ede9fe'><b>Ficción</b><br>todo o parte inventado<br><i>cuento, leyenda, novela</i></div></div>"},
  idea:"Narrar es contar unos hechos, reales o inventados, que les pasan a unos personajes en un lugar y un tiempo concretos.",
  pts:[
   "Toda narración tiene <b>cinco elementos</b>: <b>historia</b> (¿qué ha ocurrido?), <b>personajes</b> (¿a quién?), <b>espacio</b> (¿dónde?), <b>tiempo</b> (¿cuándo?) y <b>narrador</b> (¿quién lo cuenta?).",
   "Ejemplo del libro (<i>El zorro es más sabio</i>): historia (un zorro se hace escritor), personajes (el Zorro y quienes le piden libros), espacio (los cócteles), tiempo («Un día»…), narrador (alguien de fuera).",
   "<b>Narración de hechos reales:</b> se ajusta a la verdad, sin inventar nada (lo que cuentas del patio, las <b>noticias</b>, las <b>biografías</b>).",
   "<b>Narración de ficción:</b> todo o parte es inventado (algo real con añadidos, inventado pero <b>verosímil</b> —creíble—, o un mundo imaginario).",
   "La <b>narración literaria</b> es ficción inventada por un autor para crear una obra artística: <b>cuentos, leyendas, fábulas, mitos, novelas</b>."
  ],
  truc:"Las 5 preguntas del periodista: ¿qué, a quién, dónde, cuándo y quién lo cuenta?",
  compte:"Que una historia sea verosímil (creíble) no la hace real: si es inventada, sigue siendo narración de ficción.",
  fc:[
   ["¿Qué es una narración?","El relato de unos hechos, reales o inventados, que les pasan a unos personajes en un lugar y un tiempo."],
   ["Los cinco elementos de la narración","Historia, personajes, espacio, tiempo y narrador."],
   ["¿Qué es una narración de hechos reales?","La que se ajusta a la verdad sin inventar (noticia, biografía)."],
   ["¿Qué es una narración de ficción?","La que tiene todo o parte inventado (cuento, leyenda, novela)."],
   ["¿Qué significa verosímil?","Inventado pero creíble: podría pasar de verdad."]
  ],
  q:[
   ["¿Cuáles son los cinco elementos de toda narración?",["Historia, personajes, espacio, tiempo y narrador","Título, viñetas, globos, cartuchos y rabillo","Planteamiento, nudo, desenlace, rima y estrofa"],0,"Responden a qué, a quién, dónde, cuándo y quién lo cuenta."],
   ["¿A qué pregunta responde el elemento «espacio»?",["¿Cuándo ocurren los hechos?","¿Dónde ocurren los hechos?","¿Quién cuenta la historia?"],1,"Espacio = dónde; tiempo = cuándo; narrador = quién lo cuenta."],
   ["Una noticia del periódico y una biografía son narraciones de...",["hechos reales","ficción literaria","final siempre abierto"],0,"Se ajustan a la verdad ocurrida, sin inventar nada."],
   ["¿Qué significa que una historia de ficción sea «verosímil»?",["Que ocurrió exactamente así en la vida real","Que es inventada pero creíble","Que solo tiene animales fantásticos y magia"],1,"Verosímil = inventado pero creíble."],
   ["¿Cuál de estos textos es una narración de ficción?",["Una biografía sobre una científica","Una novela de aventuras","Una noticia deportiva del domingo"],1,"Cuentos, leyendas, fábulas, mitos y novelas son narraciones de ficción."],
   ["En una narración, ¿qué elemento responde a «¿Qué ha ocurrido?»?",["El narrador","La historia","El tiempo"],1,"La historia son los hechos que han ocurrido."],
   ["«Un día de noviembre, hace diez años…» ¿Qué elemento de la narración indica?",["El espacio","El tiempo","Los personajes"],1,"Responde a «¿cuándo?»: es el tiempo."],
   ["Cuando llegas a casa y cuentas lo que pasó en el patio del instituto, estás haciendo una narración de...",["hechos reales","ficción literaria","teatro con acotaciones"],0,"Cuenta algo que ocurrió de verdad sin inventar."],
   ["¿Con qué intención escribe un autor una narración literaria?",["Para dar una noticia urgente sin opinar","Para crear una obra artística mediante la ficción","Para explicar las normas de un juego"],1,"La narración literaria es invención de un autor que busca crear una obra artística."],
   ["En «El zorro es más sabio», «en los cócteles» corresponde al elemento...",["tiempo","espacio","narrador"],1,"Responde a «¿dónde?»: el espacio del relato."]
  ]},

 {id:"estructura",practica:"ordena-cuento",frases:"fr-narracion",ic:"🎢",col:"#ea580c",titol:"Estructura de la narración",font:"U4 · Educación literaria · pág. 112",
  esquema:{titol:"Planteamiento → Nudo → Desenlace",html:"<div class='esq-col' style='grid-template-columns:1fr 1.6fr 1fr'><div style='background:#dbeafe'><b>Planteamiento</b><br>presenta y abre el lío</div><div style='background:#fef3c7'><b>Nudo (desarrollo)</b><br>núcleo de la acción · <b>la parte más extensa</b></div><div style='background:#dcfce7'><b>Desenlace</b><br>final y solución (o abierto)</div></div>"},
  idea:"Toda narración tiene tres partes: planteamiento, nudo y desenlace. El nudo es siempre la parte más larga.",
  pts:[
   "<b>Planteamiento (o introducción):</b> presenta los personajes, el tiempo, el espacio y el tema. Suele plantear un <b>problema o intriga</b> para atrapar al lector.",
   "<b>Nudo (o desarrollo):</b> es el <b>núcleo de la acción</b>: cómo evolucionan los hechos, qué les pasa a los personajes y cómo se va resolviendo el problema. <b>Es la parte más extensa.</b>",
   "<b>Desenlace (el final):</b> se cierra el tema y se resuelve el problema.",
   "<b>Final abierto:</b> a veces el desenlace no se cierra del todo y el lector imagina cómo acaba la historia.",
   "Ejemplo (<i>El zorro es más sabio</i>): planteamiento (el Zorro decide hacerse escritor) · nudo (sus dos libros triunfan y le piden otro) · desenlace (piensa que quieren un libro malo… «Y no lo hizo»)."
  ],
  truc:"Presento, lío y arreglo: planteamiento, nudo y desenlace. Como una montaña rusa: subes despacio, viene el lío largo de curvas y al final frenas.",
  compte:"El desenlace es el final, NO la parte más larga. Error típico de examen: pensar que el final es el más extenso. La parte más larga es el NUDO.",
  fc:[
   ["Las tres partes de una narración","Planteamiento, nudo (desarrollo) y desenlace."],
   ["¿Qué hace el planteamiento?","Presenta personajes, tiempo, espacio, tema y suele abrir un problema o intriga."],
   ["¿Cuál es la parte más extensa de una narración?","El nudo (o desarrollo)."],
   ["¿Qué pasa en el desenlace?","Se cierra el tema y se resuelve el problema."],
   ["¿Qué es un final abierto?","Un desenlace que no se cierra del todo: el lector imagina cómo acaba."]
  ],
  q:[
   ["¿Cuál es la parte más extensa de una narración?",["El planteamiento","El nudo o desarrollo","El desenlace"],1,"El nudo es el núcleo de la acción y siempre la parte más larga."],
   ["«En una narración, el desenlace es la parte más extensa de la historia.» Esta afirmación es...",["verdadera, porque es la más importante","falsa, porque la parte más extensa es el nudo","verdadera solo en las novelas largas"],1,"¡Trampa clásica del examen! La parte más extensa es el nudo, no el desenlace."],
   ["¿En qué parte se presentan los personajes, el lugar y el tiempo?",["En el planteamiento","En el desenlace","En el nudo"],0,"El planteamiento (o introducción) sitúa al lector al principio de la historia."],
   ["«Una tarde de noviembre, Marta se quedó sola en casa con su perro Lupo. Fuera llovía sin parar.» ¿Qué parte es?",["Desenlace","Planteamiento","Nudo"],1,"Presenta a los personajes (Marta y Lupo), el tiempo y el lugar."],
   ["«De repente, un trueno asustó a Lupo, que salió corriendo. Marta lo buscó por toda la casa.» ¿Qué parte es?",["Planteamiento","Nudo","Desenlace"],1,"Es el núcleo de la acción donde ocurre el problema y la búsqueda."],
   ["«Al final, lo oyó gemir en el armario, lo abrazó y se durmieron en el sofá.» ¿Qué parte es?",["Desenlace","Planteamiento","Nudo"],0,"Cierra la historia y resuelve el problema."],
   ["¿Qué significa que una historia tenga un «final abierto»?",["Que empieza directamente por el nudo sin ningún planteamiento","Que no se cierra y el lector imagina el final","Que el relato no tiene personajes ni espacio definidos"],1,"En un final abierto, la historia deja al lector imaginar el cierre."],
   ["¿Por qué el planteamiento suele introducir un problema o intriga?",["Para alargar el desenlace final de la historia","Para atrapar al lector desde el inicio","Para evitar escribir un nudo demasiado extenso"],1,"Plantear un conflicto o intriga engancha al lector."],
   ["¿Con qué otro nombre conocemos el nudo de una narración?",["Introducción","Desarrollo","Epíteto"],1,"Planteamiento = introducción; nudo = desarrollo; desenlace = final."],
   ["En un esquema visual del cuento, ¿por qué se dibuja más ancha la caja del nudo?",["Porque lleva más ilustraciones que las otras","Porque es la parte más larga de la narración","Porque incluye el título y el nombre del autor"],1,"El nudo ocupa la mayor extensión del relato."]
  ]},

 {id:"narrador",practica:"fr-narrador",frases:"fr-narracion",ic:"👁️",col:"#b45309",titol:"El narrador: interno y externo",font:"U4 · Educación literaria · pág. 113",
  esquema:{titol:"Interno vs. Externo",html:"<table><tr><th></th><th>INTERNO</th><th>EXTERNO</th></tr><tr><td><b>Dónde está</b></td><td>Dentro (personaje)</td><td>Fuera del relato</td></tr><tr><td><b>Persona</b></td><td class='ex'>1.ª (abrí, vimos)</td><td class='ex'>3.ª (dobló, buscó)</td></tr><tr><td><b>Papel</b></td><td>Protagonista o testigo</td><td>Suele ser omnisciente</td></tr></table>"},
  idea:"El narrador es la voz que cuenta la historia. Si está dentro de ella, es interno (1.ª persona); si está fuera, es externo (3.ª persona).",
  pts:[
   "<b>El narrador no es el autor:</b> el autor es la persona que escribe el libro; el narrador es la voz que cuenta la historia.",
   "<b>Narrador interno:</b> está <b>dentro</b>, es un personaje de la historia (<b>protagonista</b> o <b>testigo</b> de los hechos). Usa la <b>1.ª persona</b> (<i>vimos, bajamos, me asedia, teníamos</i>) y cuenta desde su punto de vista.",
   "<b>Narrador externo:</b> está <b>fuera</b>, no forma parte de la historia. Usa la <b>3.ª persona</b> (<i>Becky dobló, salió, la agarró</i>). Es el <b>más habitual</b>.",
   "El narrador externo suele ser <b>omnisciente</b>: lo sabe todo, incluso lo que piensan y sienten los personajes (<i>«El Zorro pensaba...»</i>).",
   "<b>Cómo cambiar de externo a interno:</b> cambia TODOS los verbos y pronombres a primera persona (yo): <i>«Nacho abrió los ojos, se puso de pie y buscó la puerta»</i> → <i>«<b>Abrí</b> los ojos, <b>me puse</b> de pie y <b>busqué</b> la puerta»</i>."
  ],
  truc:"Interno = YO (está dentro de la historia). Externo = ÉL/ELLA (lo mira desde fuera). Para detectarlo rápido, mira los verbos.",
  compte:"El narrador interno no siempre es el protagonista: también puede ser un testigo. Y al pasar de externo a interno, cambia TODOS los verbos y pronombres, no solo el primero.",
  fc:[
   ["¿Es lo mismo el autor que el narrador?","No: el autor escribe el libro; el narrador es la voz que cuenta la historia."],
   ["¿Qué persona usa el narrador interno?","Primera persona (yo, nosotros)."],
   ["¿Qué dos papeles puede tener un narrador interno?","Protagonista o testigo."],
   ["¿Qué persona usa el narrador externo?","Tercera persona (él, ella, ellos)."],
   ["¿Qué significa narrador omnisciente?","Que lo sabe todo, también lo que piensan los personajes."],
   ["Pasa a interno: «Nacho abrió los ojos y se puso de pie»","«Abrí los ojos y me puse de pie.»"]
  ],
  q:[
   ["Lee: «Abrí la puerta y vi que mi hermano ya se había comido toda la tarta.» ¿Qué narrador es?",["Externo, porque no participa en la historia","Interno, porque cuenta en primera persona","Omnisciente, porque cuenta en tercera persona"],1,"«Abrí», «vi» y «mi hermano» están en 1.ª persona: quien narra está dentro de la historia."],
   ["¿En qué persona cuenta habitualmente un narrador externo?",["En primera persona","En segunda persona","En tercera persona"],2,"El narrador externo mira desde fuera y narra en 3.ª persona."],
   ["¿Cuál es el tipo de narrador más habitual en las narraciones?",["El narrador externo","El narrador testigo en plural","El narrador sin verbos"],0,"Según el libro, la mayoría de las narraciones tienen narrador externo."],
   ["¿Qué significa que un narrador sea «omnisciente»?",["Que es el protagonista principal del cuento","Que lo sabe todo de los personajes","Que solo cuenta hechos reales de noticias"],1,"Omnisciente = que todo lo sabe (suele ser un narrador externo)."],
   ["¿El narrador interno tiene que ser siempre el protagonista?",["Sí, porque si no sería un narrador externo","No: también puede ser un testigo de los hechos","Sí, porque el testigo siempre narra en tercera persona"],1,"Un narrador interno puede ser protagonista o simplemente testigo."],
   ["¿Cuál es la diferencia entre el autor y el narrador?",["El autor escribe y el narrador cuenta la historia","El autor narra en primera persona y el narrador en tercera","No existe diferencia alguna entre autor y narrador"],0,"El autor es una persona real; el narrador es la voz dentro del relato."],
   ["Lee: «Marta lo buscó por todas las habitaciones sin encontrarlo.» ¿Qué narrador es?",["Interno protagonista","Interno testigo","Externo"],2,"Usa tercera persona («lo buscó») y no forma parte de la historia."],
   ["Pasa a narrador interno: «Nacho abrió los ojos, se puso de pie y buscó la puerta.»",["«Abrí los ojos, se puso de pie y buscó la puerta.»","«Abrí los ojos, me puse de pie y busqué la puerta.»","«Nacho abrí los ojos, me puse de pie y buscó la puerta.»"],1,"Hay que cambiar los tres verbos y el pronombre a 1.ª persona: abrí, me puse, busqué."],
   ["«Vimos las luces, bajamos corriendo y teníamos miedo.» ¿Por qué sabemos que el narrador es interno?",["Porque los verbos están en primera persona del plural","Porque sabe lo que piensa otro personaje lejano","Porque el texto está dividido en viñetas"],0,"Vimos, bajamos y teníamos son formas de 1.ª persona (nosotros)."],
   ["Pasa a narrador interno: «Marta cogió la mochila y salió corriendo.»",["«Cogí la mochila y salió corriendo.»","«Cogí la mochila y salí corriendo.»","«Marta cogí la mochila y salí corriendo.»"],1,"Se eliminan las marcas de 3.ª persona y pasan ambos verbos a 1.ª: cogí y salí."]
  ]},

 // ==================== BLOC 3 · EL ADJETIVO ====================
 {id:"adjetivo",practica:"mc-adjetivos",frases:"fr-adjetivo",ic:"🎨",col:"#2563eb",titol:"El adjetivo: género y número",font:"U4 · Gramática · pág. 118",
  esquema:{titol:"¿Una o dos terminaciones?",html:"<table><tr><th>Tipo</th><th>Masculino / Femenino</th><th>Plural</th></tr><tr><td><b>Dos terminaciones</b></td><td class='ex'>cabello largo / serpiente larga</td><td>largos / largas</td></tr><tr><td><b>Una terminación</b></td><td class='ex'>niño valiente / niña valiente</td><td>valientes</td></tr></table>"},
  idea:"El adjetivo dice cualidades o propiedades del sustantivo y concuerda siempre con él en género y número.",
  pts:[
   "Puede expresar tamaño, forma, color, carácter… del nombre: <i>niña <b>valiente</b>, cabello <b>rubio</b>, serpiente <b>larga</b>, piel <b>brillante</b></i>.",
   "<b>Concordancia:</b> el adjetivo lleva el mismo <b>género</b> (masculino o femenino) y el mismo <b>número</b> (singular o plural) que su sustantivo (<i>serpientes largas</i>).",
   "<b>De dos terminaciones (la mayoría):</b> cambia para masculino y femenino: <i>largo/larga, rubio/rubia, antiguo/antigua</i>.",
   "<b>De una sola terminación:</b> tiene la misma forma para los dos géneros y solo cambia el número: <i>valiente/valientes, feliz/felices, brillante/brillantes, verde/verdes</i>."
  ],
  truc:"¿Una o dos terminaciones? Prueba con «niño» y «niña»: si el adjetivo cambia (alto/alta), tiene dos; si no cambia (feliz, valiente), tiene una.",
  compte:"Que un adjetivo tenga una sola terminación en género no significa que no tenga plural: «niña valiente» → «niñas valientes».",
  fc:[
   ["¿Qué es un adjetivo?","La palabra que dice cualidades o propiedades del sustantivo al que acompaña."],
   ["¿Qué es la concordancia del adjetivo?","Llevar el mismo género y número que su sustantivo."],
   ["Adjetivo de dos terminaciones","Cambia para masculino y femenino (largo/larga, alto/alta)."],
   ["Adjetivo de una sola terminación","Igual en masculino y femenino; solo cambia el número (valiente, feliz)."],
   ["Concordancia: «unas casas (antiguo)»","Unas casas antiguas."]
  ],
  q:[
   ["¿Para qué sirve un adjetivo en una oración?",["Para decir cualidades o propiedades del sustantivo","Para unir dos oraciones como un conector","Para indicar únicamente el lugar de la acción"],0,"El adjetivo expresa cualidades o propiedades del sustantivo al que acompaña."],
   ["¿En qué concuerda el adjetivo con su sustantivo?",["Solo en número plural","En género y en número","En persona y en tiempo"],1,"Concuerda en género (masculino/femenino) y número (singular/plural)."],
   ["¿Cuál de estos adjetivos es de UNA sola terminación?",["rubio","valiente","largo"],1,"Decimos niño valiente y niña valiente: no cambia de género."],
   ["¿Cuál de estos adjetivos es de DOS terminaciones?",["feliz","brillante","antiguo"],2,"Cambia para masculino y femenino: antiguo / antigua."],
   ["Haz concordar el adjetivo: «unas casas (antiguo)».",["unas casas antiguo","unas casas antiguos","unas casas antiguas"],2,"«Casas» es femenino plural → antiguas."],
   ["En «niño feliz / niña feliz», ¿qué cambia si lo pasamos al plural?",["El género, que pasa a «feliza»","El número: «niños felices / niñas felices»","No cambia ni el género ni el número"],1,"Los de una terminación mantienen el género pero sí cambian el número (feliz → felices)."],
   ["¿Qué clase de adjetivos es la mayoría en castellano?",["Los de dos terminaciones","Los de tres terminaciones","Los que no tienen plural"],0,"La mayoría de adjetivos tienen dos terminaciones (masculino y femenino)."],
   ["En «una serpiente larga de piel brillante», ¿cuáles son los dos adjetivos?",["serpiente y piel","larga y brillante","una y de"],1,"«Larga» acompaña a serpiente y «brillante» a piel."],
   ["¿Cuál de estas parejas está formada por dos adjetivos de una sola terminación?",["verde y suave","alto y rubio","largo y feliz"],0,"Verde (caja verde / libro verde) y suave (piel suave / pelo suave) no cambian de género."],
   ["¿Qué grupo concuerda correctamente en género y número?",["unos cabellos largas","unas serpientes largas","una serpientes larga"],1,"«Unas serpientes largas» comparte femenino plural en las tres palabras."]
  ]},

 {id:"grado",practica:"grados",frases:"fr-adjetivo",ic:"📊",col:"#4f46e5",titol:"Los tres grados del adjetivo",font:"U4 · Gramática · pág. 119",
  esquema:{titol:"Fórmulas de los grados",html:"<table><tr><td><b>Positivo</b></td><td class='ex'>larga, rubio, valiente</td></tr><tr><td><b>Comp. igualdad</b></td><td class='ex'>tan + adj. + como</td></tr><tr><td><b>Comp. superioridad</b></td><td class='ex'>más + adj. + que</td></tr><tr><td><b>Comp. inferioridad</b></td><td class='ex'>menos + adj. + que</td></tr><tr><td><b>Superlativo</b></td><td class='ex'>-ísimo/a · muy + adj. · super-/extra-/archi-</td></tr></table>"},
  idea:"La cualidad del adjetivo puede expresarse en tres grados de intensidad: positivo, comparativo y superlativo.",
  pts:[
   "<b>Grado positivo:</b> el adjetivo solo, sin comparar ni intensificar (<i>larga, rubio, valiente</i>).",
   "<b>Grado comparativo:</b> compara la cualidad con otro término. Hay tres tipos: <b>igualdad</b> (<i>tan + adj. + como</i>), <b>superioridad</b> (<i>más + adj. + que</i>) e <b>inferioridad</b> (<i>menos + adj. + que</i>).",
   "Ejemplos: <i>tan grande como la niña</i> (igualdad) · <i>más valiente que yo</i> (superioridad) · <i>menos peligrosa que el ser humano</i> (inferioridad).",
   "<b>Grado superlativo (intensidad máxima):</b> no compara con nadie. Se forma de tres maneras: sufijo <b>-ísimo / -ísima</b> (<i>larguísima, tranquilísima</i>), adverbio <b>muy + adj.</b> (<i>muy joven</i>) o prefijos <b>super-, extra-, archi-</b> (<i>superinteresante, extrafino, archiconocida</i>)."
  ],
  truc:"TAN…COMO = igual; MÁS…QUE = más; MENOS…QUE = menos. Y -ísimo, muy o super- es «el que más» (intensidad máxima).",
  compte:"«Más valiente que» compara con otro (comparativo); «valentísima» o «muy valiente» no compara con nadie (superlativo). Y ¡no olvides la tilde en -ísimo / -ísima!",
  fc:[
   ["Los tres grados del adjetivo","Positivo, comparativo y superlativo."],
   ["Fórmula del comparativo de igualdad","tan + adjetivo + como."],
   ["Fórmula del comparativo de superioridad","más + adjetivo + que."],
   ["Fórmula del comparativo de inferioridad","menos + adjetivo + que."],
   ["Tres formas de hacer el superlativo","Sufijo -ísimo/-ísima, «muy + adjetivo» o prefijos super-, extra-, archi-."],
   ["Superlativo de «tranquila» en -ísima","Tranquilísima (con tilde)."]
  ],
  q:[
   ["Lee: «Mi perro es tan rápido como el tuyo.» ¿En qué grado está «rápido»?",["Comparativo de superioridad","Superlativo","Comparativo de igualdad"],2,"Lleva la fórmula «tan + adjetivo + como»: comparativo de igualdad."],
   ["Lee: «La serpiente es menos peligrosa que el ser humano.» ¿Qué grado es?",["Comparativo de inferioridad","Comparativo de igualdad","Grado positivo"],0,"Fórmula «menos + adjetivo + que»: comparativo de inferioridad."],
   ["Lee: «La niña es más valiente que yo.» ¿Qué grado es?",["Superlativo","Comparativo de superioridad","Comparativo de inferioridad"],1,"Fórmula «más + adjetivo + que»: comparativo de superioridad."],
   ["¿Cómo se escribe correctamente el superlativo de «tranquila» acabado en -ísima?",["tranquilisima","tranquilísima","tranquilíssima"],1,"Todas las formas en -ísimo / -ísima son esdrújulas y llevan tilde: tranquilísima."],
   ["¿Cuál de estas palabras es un superlativo formado con prefijo?",["archiconocida","más conocida que tú","conocida"],0,"Los prefijos super-, extra- y archi- forman el superlativo."],
   ["¿En qué grado está «muy joven»?",["Grado positivo","Comparativo de superioridad","Grado superlativo"],2,"«Muy + adjetivo» expresa la intensidad máxima: superlativo."],
   ["¿En qué grado está el adjetivo en «una serpiente larga»?",["Positivo","Comparativo","Superlativo"],0,"Dice la cualidad tal cual, sin comparar ni intensificar."],
   ["¿Qué diferencia hay entre «más rápida que tú» y «rapidísima»?",["La primera compara; la segunda es el máximo","Las dos son formas distintas del superlativo","«Rapidísima» es comparativo de superioridad"],0,"El comparativo lleva segundo término (que/como); el superlativo es intensidad máxima."],
   ["¿Cuál de estas opciones NO es una forma de construir el superlativo?",["Con el sufijo -ísimo/-ísima","Con la fórmula tan + adjetivo + como","Con el adverbio muy + adjetivo"],1,"«Tan + adjetivo + como» es comparativo de igualdad, no superlativo."],
   ["«Esta película es superinteresante.» ¿Cómo se ha formado el superlativo?",["Con un prefijo (super-)","Con un sufijo (-ísimo)","Con un comparativo de superioridad"],0,"Se añade el prefijo super- delante del adjetivo interesante."]
  ]},

 {id:"clases-adj",practica:"mc-clases-adj",frases:"fr-adjetivo",ic:"🏷️",col:"#7c3aed",titol:"Clases de adjetivos y epíteto",font:"U4 · Gramática · pág. 119",
  esquema:{titol:"Dos clasificaciones (¡no las mezcles!)",html:"<div class='esq-col'><div style='background:#fef3c7'><b>Qué expresan</b><br>Relacional (clasifica, sin grado)<br>Calificativo (cualidad, con grado)</div><div style='background:#dbeafe'><b>Cómo se usan</b><br>Especificativo (distingue, detrás)<br>Explicativo (entre comas)</div></div>"},
  idea:"Los adjetivos relacionales clasifican y no tienen grado; los calificativos expresan cualidades y sí tienen grado. Por su uso pueden ser especificativos o explicativos, y existe además el epíteto.",
  pts:[
   "<b>Según lo que expresan — Relacionales:</b> clasifican al sustantivo y <b>NO admiten grado</b> (<i>biblioteca local, carretera nacional, serpiente africana</i>: no existe «muy nacional» ni «localísima»).",
   "<b>Según lo que expresan — Calificativos:</b> dicen una cualidad y son los <b>únicos que admiten grado</b> (<i>visita rápida → rapidísima, lección interesante → superinteresante</i>).",
   "<b>Según su uso — Especificativo:</b> distingue al sustantivo de los demás de su grupo. Suele ir <b>detrás</b> del nombre y sin comas: <i>Mira la serpiente verde</i> (la verde, no la otra).",
   "<b>Según su uso — Explicativo:</b> expresa una cualidad sin seleccionar. Va siempre <b>entre comas</b>: <i>Luis, avergonzado, se fue de la fiesta</i>.",
   "<b>Epíteto:</b> adjetivo que destaca una cualidad que el sustantivo <b>ya tiene</b> por naturaleza: <i>la blanca nieve, el frío invierno</i>."
  ],
  truc:"Relacional = etiqueta que clasifica (no admite «muy»). Explicativo = va entre comas, como un susurro.",
  compte:"No mezcles las dos clasificaciones: relacional/calificativo mira QUÉ expresa; especificativo/explicativo mira CÓMO se usa. Y en «la caja verde», verde es especificativo, no explicativo.",
  fc:[
   ["¿Qué hace un adjetivo relacional?","Clasifica al sustantivo y NO admite grado (biblioteca local, serpiente africana)."],
   ["¿Qué adjetivos admiten grado?","Solo los calificativos (rápida → rapidísima)."],
   ["¿Qué hace un adjetivo especificativo?","Distingue al sustantivo de los demás; suele ir detrás y sin comas."],
   ["¿Cómo se reconoce un adjetivo explicativo?","Dice una cualidad sin seleccionar y va siempre entre comas."],
   ["¿Qué es un epíteto?","Un adjetivo que subraya una cualidad que el sustantivo ya tiene (la blanca nieve)."]
  ],
  q:[
   ["¿Qué clase de adjetivos NO admite grado?",["Los calificativos","Los relacionales","Los especificativos"],1,"Los relacionales clasifican y no admiten «muy» ni «-ísimo» (no existe «biblioteca localísima»)."],
   ["En «La serpiente africana, tranquila, dormía en la caja verde», ¿qué adjetivo es relacional?",["africana","tranquila","verde"],0,"«Africana» clasifica el origen de la serpiente y no admite grado."],
   ["En «La serpiente africana, tranquila, dormía en la caja verde», ¿cuál tiene valor explicativo?",["verde, porque dice de qué color es la caja","tranquila, porque va entre comas sin seleccionar","africana, porque va detrás del sustantivo"],1,"El adjetivo explicativo va siempre entre comas: «, tranquila,»."],
   ["En «La serpiente africana, tranquila, dormía en la caja verde», ¿qué valor tiene «verde»?",["Explicativo","Especificativo","Epíteto"],1,"Distingue la caja verde de otras cajas posibles y va sin comas: especificativo."],
   ["¿Dónde se coloca siempre el adjetivo explicativo?",["Entre comas","Delante de un verbo en infinitivo","Al final de una enumeración con punto y coma"],0,"Como en «Luis, avergonzado, se fue de la fiesta»: siempre entre comas."],
   ["«La blanca nieve había cubierto las calles.» ¿Qué es «blanca» en esa frase?",["Un adjetivo relacional","Un epíteto","Un comparativo de igualdad"],1,"Subraya una cualidad que la nieve ya posee por naturaleza: es un epíteto."],
   ["¿Por qué NO es correcto decir «una carretera muy nacional»?",["Porque «nacional» es relacional y no admite grado","Porque «nacional» es un epíteto de carretera","Porque «nacional» solo tiene una terminación"],0,"Los relacionales ponen una etiqueta clasificadora, no una cualidad graduable."],
   ["En «El perro, cansado, dormía en la caseta municipal», ¿cuál es explicativo y cuál relacional?",["«municipal» es explicativo y «cansado» es relacional","«cansado» es explicativo y «municipal» es relacional","Los dos son epítetos del sustantivo perro"],1,"«Cansado» va entre comas (explicativo); «municipal» clasifica la caseta (relacional)."],
   ["¿Cuál de estos ejemplos contiene un epíteto?",["el frío invierno","la bicicleta roja","la biblioteca local"],0,"El invierno ya es frío de por sí: «frío» es epíteto."],
   ["¿Por qué «lección interesante» lleva un adjetivo calificativo?",["Porque expresa una cualidad y admite grado (superinteresante)","Porque clasifica la lección por su origen","Porque va encerrado entre dos comas"],0,"Los calificativos dicen una cualidad y admiten grado."]
  ]},

 // ==================== BLOC 4 · PALABRAS Y LETRAS ====================
 {id:"sinonimia",practica:"sinonimos",frases:"fr-sinonimia-v",ic:"🔗",col:"#0d9488",titol:"La sinonimia",font:"U4 · Léxico · pág. 122",
  esquema:{titol:"El contexto decide",html:"<div class='esq-col'><div style='background:#dcfce7'>✅ <b>Sí aquí</b><br><i>Tropezó con un amigo</i> = <i>Se encontró con un amigo</i></div><div style='background:#fee2e2'>❌ <b>Aquí no</b><br><i>Tropezó con una baldosa</i> ≠ <i>Se encontró...</i></div></div>"},
  idea:"Dos palabras son sinónimas cuando tienen un significado igual o muy parecido y pertenecen a la misma categoría gramatical.",
  pts:[
   "<b>Mismo significado (o muy parecido):</b> <i>verano / estío</i> comparten la misma definición en el diccionario.",
   "<b>Misma categoría gramatical:</b> sustantivo con sustantivo (<i>miedo / pavor</i>), adjetivo con adjetivo (<i>enorme / gigantesco</i>), verbo con verbo (<i>luchar / combatir</i>).",
   "<b>El contexto decide:</b> muchas palabras solo son sinónimas en algunas frases. <i>«Tropezó con un amigo» = «Se encontró con un amigo»</i> (aquí SÍ), pero en <i>«Tropezó con una baldosa»</i> NO se puede cambiar por «se encontró».",
   "<b>Parejas clave de la unidad:</b> <i>sencillas = fáciles · enorme = gigantesco · abrasador = ardiente · luchar = combatir · helado = gélido · miedo = pavor · cólera = furia · fatigado = agotado · demoler = arrasar · escasez = falta · huir = escapar</i>."
  ],
  truc:"Prueba del cambiazo: si cambias una palabra por la otra en la frase y significa exactamente lo mismo, ahí son sinónimos.",
  compte:"Muchos sinónimos NO funcionan en cualquier frase (como «tropezar» y «encontrarse»). Además, «rápido» (adjetivo) nunca es sinónimo de «correr» (verbo).",
  fc:[
   ["¿Qué es la sinonimia?","Cuando dos o más palabras tienen un significado igual o muy parecido y la misma categoría gramatical."],
   ["¿Por qué «rápido» y «correr» no son sinónimos?","Porque tienen distinta categoría gramatical (adjetivo y verbo)."],
   ["¿Son siempre sinónimos «tropezar» y «encontrarse»?","No: solo en algunos contextos (con un amigo sí; con una baldosa no)."],
   ["Sinónimos de: sencillas, enorme, abrasador","Fáciles, gigantesco, ardiente."],
   ["Sinónimos de: luchar, helado, fatigado","Combatir, gélido, agotado."]
  ],
  q:[
   ["«Los verbos tropezar y encontrarse son sinónimos en cualquier frase.» Esta afirmación es...",["verdadera, porque los dos son verbos","falsa, porque solo son sinónimos en algunos contextos","verdadera solo si van en pasado"],1,"En «tropezó con una baldosa» no se puede cambiar por «se encontró»."],
   ["¿Qué dos condiciones deben cumplir dos palabras para ser sinónimas?",["Empezar por la misma letra y tener las mismas sílabas","Tener significado igual o muy parecido y la misma categoría gramatical","Aparecer siempre juntas en el mismo párrafo"],1,"Significado igual/parecido + misma categoría gramatical."],
   ["¿Cuál es un sinónimo de «abrasador»?",["gélido","ardiente","sencillo"],1,"Abrasador y ardiente son dos adjetivos sinónimos."],
   ["¿Cuál es un sinónimo de «helado»?",["gélido","ardiente","agotado"],0,"Helado = gélido (dos adjetivos)."],
   ["¿Por qué «rápido» NO es sinónimo de «correr»?",["Porque no tienen nada que ver con la velocidad de nadie","Porque tienen distinta categoría gramatical","Porque «correr» es una palabra compuesta con prefijo"],1,"Dos sinónimos deben pertenecer a la misma categoría gramatical."],
   ["¿En cuál de estas frases «tropezar» y «encontrarse» SÍ son sinónimos?",["Tropezó con un amigo donde menos lo esperaba.","Tropezó con una baldosa a la salida del cine.","Tropezó con el escalón al bajar rápido."],0,"Equivale a «Se encontró con un amigo donde menos lo esperaba»."],
   ["¿Qué palabra es sinónima de «luchar»?",["combatir","escapar","arrasar"],0,"Luchar = combatir (verbos)."],
   ["¿Qué palabra es sinónima de «verano» según el ejemplo del libro?",["otoño","estío","invierno"],1,"Verano y estío designan exactamente la misma estación del año."],
   ["¿Qué pareja está formada por dos sinónimos de la unidad?",["fatigado / agotado","enorme / gélido","escasez / pavor"],0,"Fatigado y agotado son sinónimos (igual que miedo/pavor o escasez/falta)."],
   ["¿Cómo se comprueba si dos palabras son sinónimas en una frase concreta?",["Cambiando una por otra para ver si significa lo mismo","Buscando si las dos acaban con la misma terminación exacta","Contando cuántas vocales y consonantes tiene cada palabra"],0,"Es la «prueba del cambiazo»: el contexto decide."]
  ]},

 {id:"letrav",practica:"vob",frases:"fr-v-trampas",ic:"✌️",col:"#15803d",titol:"El uso de la v",font:"U4 · Ortografía · pág. 124",
  esquema:{titol:"Las 6 pistas de la V",html:"<table><tr><td>1. Tras <b>n</b></td><td class='ex'>enviar, invierno, convencer</td></tr><tr><td>2. <b>ad-</b> y <b>di-</b></td><td class='ex'>advertencia, dividir (¡no dibujo!)</td></tr><tr><td>3. Verbo <b>ir</b></td><td class='ex'>voy, vas · vaya, vayamos · ve</td></tr><tr><td>4. <b>estar, tener, andar</b></td><td class='ex'>estuve, tuve, anduve / -iera</td></tr><tr><td>5. Adj. <b>-avo/-evo/-ivo/-ave/-eve</b></td><td class='ex'>bravo, nueva, activa, suave, breve</td></tr><tr><td>6. <b>Derivadas / compuestas</b></td><td class='ex'>nieve → nevado · volver → devolver</td></tr></table>"},
  idea:"En castellano la b y la v suenan igual, así que aplicamos seis reglas claras para saber cuándo escribir v.",
  pts:[
   "<b>1. Después de n:</b> <i>enviar, invadir, invierno, convencer</i> (recuerda: tras <b>m</b> va siempre <b>b</b>, como <i>cambio, ambulancia</i>).",
   "<b>2. Palabras que empiezan por ad- y di-:</b> <i>adversario, advertencia, dividir, divertido</i> — <b>EXCEPTO dibujo y sus derivados</b> (<i>dibujar, dibujante</i> van con b).",
   "<b>3. Verbo ir:</b> presente de indicativo (<i>voy, vas</i>), presente de subjuntivo (<i>vaya, vayamos</i>) e imperativo (<i>ve</i>). ⚠ <i>Aviso: en la pág. 124 el libro pone «vas, ve» como imperativo de ir; «vas» es presente de indicativo y el imperativo es «ve». Pregúntalo al profe.</i>",
   "<b>4. Pretérito perfecto simple e imperfecto de subjuntivo de estar, tener, andar y derivados:</b> <i>estuve, tuve, anduve · estuviera, tuviera, anduviera</i>.",
   "<b>5. Adjetivos terminados en -avo, -ava, -evo, -eva, -ivo, -iva, -ave, -eve:</b> <i>bravo, octava, longevo, nueva, activo, cautiva, suave, breve</i>.",
   "<b>6. Derivadas y compuestas de palabras con v:</b> <i>nieve → nevar, nevada, nevado, nevera · volver → devolver, revolver</i>.",
   "<b>Para memorizar (sin regla):</b> <i>avanzar, calavera, conservar, convertir, convidar, favor, hervir, lavar, móvil, nuevo, reservar, todavía, vacío, vender, venir, verdad, vivir, votar, vuelo</i>.",
   "<b>El catalán engaña (b → v):</b> <i>calb → <b>calvo</b>, basc → <b>vasco</b>, berruga → <b>verruga</b>, biga → <b>viga</b>, oblidar → <b>olvidar</b>, mòbil → <b>móvil</b>, corba → <b>curva</b>, rebentar → <b>reventar</b>, bena → <b>venda</b></i>."
  ],
  truc:"La N invita a la V (in-vitar). AD- y DI- también, menos el DIBUjo.",
  compte:"¡Error típico! Escribir «divujante» con v aplicando di- sin recordar la excepción de dibujo, o escribir «embiar» con m. Y cuidado con el catalán (oblidar → olvidar, mòbil → móvil).",
  fc:[
   ["¿Qué letra va siempre después de n?","La v (enviar, invierno, convencer)."],
   ["Excepción de la regla de di-","Dibujo y sus derivados (dibujar, dibujante van con b)."],
   ["Pretérito perfecto simple de estar, tener y andar","Estuve, tuve, anduve (siempre con v)."],
   ["Adjetivos que llevan v por terminación","-avo/-ava, -evo/-eva, -ivo/-iva, -ave, -eve (bravo, nueva, activa, suave, breve)."],
   ["Catalán → castellano: oblidar, mòbil, corba","Olvidar, móvil, curva (con v)."],
   ["Catalán → castellano: calb, basc, biga, bena","Calvo, vasco, viga, venda (con v)."]
  ],
  q:[
   ["¿En qué grupo están TODAS las palabras bien escritas?",["embiar, invierno, combencer","enviar, invierno, convencer","enviar, imbierno, convencer"],1,"Después de n siempre se escribe v: enviar, invierno, convencer."],
   ["¿Cuál es la excepción de la regla de las palabras que empiezan por «di-»?",["divertido y sus derivados","dibujo y sus derivados","dividir y sus derivados"],1,"AD- y DI- llevan v, excepto dibujo, dibujar, dibujante (con b)."],
   ["¿Por qué «dibujante» se escribe con b y «divertido» con v?",["Porque deriva de dibujo (excepción de di-)","Porque los adjetivos acabados en -ido llevan siempre v","Porque antes de u nunca se escribe la letra v"],0,"Dibujo y sus derivados son la excepción de la regla de di-."],
   ["¿Por qué «estuviste» se escribe con v?",["Porque todas las palabras que empiezan por es- llevan v","Porque es pretérito del verbo estar","Porque es un adjetivo terminado en -iste"],1,"Pretérito perfecto simple e imperfecto de subjuntivo de estar, tener y andar van con v."],
   ["¿Por qué «activa» se escribe con v?",["Porque es un adjetivo en -iva","Porque viene del verbo ir en presente","Porque va detrás de una consonante"],0,"Los adjetivos acabados en -avo/a, -evo/a, -ivo/a, -ave, -eve se escriben con v."],
   ["¿Por qué «nevado» se escribe con v?",["Porque todas las palabras que empiezan por n van con v","Porque deriva de nieve (con v)","Porque es un pretérito perfecto del verbo andar"],1,"Las derivadas y compuestas de una palabra con v conservan la v (nieve → nevado)."],
   ["¿Qué forma del verbo «ir» está bien escrita?",["bayamos","vayamos","ballamos"],1,"Presente de indicativo, presente de subjuntivo (vaya, vayamos) e imperativo de ir van con v."],
   ["En catalán es «oblidar» y «mòbil». ¿Cómo se escriben en castellano?",["olbidar y móbil","olvidar y móvil","oblidar y móvil"],1,"Son trampas del catalán: en castellano van con v (olvidar, móvil)."],
   ["¿Qué palabra está MAL escrita?",["advertencia","divujante","devolver"],1,"«Dibujante» va con b porque deriva de dibujo."],
   ["¿Qué pareja catalán → castellano está bien escrita?",["corba → curva y rebentar → reventar","corba → curba y bena → benda","biga → biga y basc → basco"],0,"Curva, reventar, viga, vasco y venda se escriben todos con v en castellano."]
  ]}
];

const OB=[
 {t:"El cómic (pregunta de examen)",q:"Explica qué es un cómic y qué son las viñetas. Después explica las dos maneras de meter el texto dentro del dibujo y qué se escribe en cada una. Por último, nombra dos recursos expresivos del cómic y pon un ejemplo de cada uno.",p:["Narración gráfica con imágenes y palabras","Viñetas: recuadros con imagen y texto en orden","Globos o bocadillos (personajes) y cartuchos (narrador)","Dos recursos expresivos con ejemplo (onomatopeyas, tipos de letra, metáforas visuales o figuras cinéticas)"],
  m:"Un cómic es una narración gráfica que cuenta una historia combinando imágenes y palabras. Se divide en viñetas, que son los recuadros con imagen y texto ordenados. Lo que dicen o piensan los personajes va en globos o bocadillos, y lo que cuenta el narrador va en cartuchos (rectángulos arriba o abajo de la viñeta). Dos recursos son las onomatopeyas, como «¡crack!» para un trueno, y las metáforas visuales, como una bombilla cuando alguien tiene una idea."},
 {t:"La forma del globo y recursos",q:"Di los cuatro recursos expresivos del cómic con un ejemplo de cada uno. Después explica cómo dibujarías el globo de un personaje que piensa y el de uno que grita.",p:["Onomatopeyas con ejemplo (bang, boom, crack, snif)","Tipos de letra especiales con ejemplo","Metáforas visuales con ejemplo (bombilla, rayos)","Figuras cinéticas con ejemplo (líneas de movimiento)","Globo de nube con burbujitas (piensa) y con picos (grita)"],
  m:"Los cuatro recursos son: onomatopeyas (¡boom! para una explosión), tipos de letra especiales (un ¡CRACK! gigante), metáforas visuales (una bombilla para una idea) y figuras cinéticas (rayitas detrás de alguien que corre). El globo de quien piensa es una nube con burbujitas, y el de quien grita tiene picos, como una explosión."},
 {t:"La narración y sus elementos",q:"Di los cinco elementos de la narración con la pregunta a la que responde cada uno. Después explica si una biografía y una novela son narraciones de hechos reales o de ficción y por qué.",p:["Historia (¿qué?), personajes (¿a quién?), espacio (¿dónde?), tiempo (¿cuándo?) y narrador (¿quién cuenta?)","Biografía: hechos reales porque se ajusta a la verdad sin inventar","Novela: ficción porque todo o parte es inventado"],
  m:"Los cinco elementos son la historia (¿qué ha ocurrido?), los personajes (¿a quién?), el espacio (¿dónde?), el tiempo (¿cuándo?) y el narrador (¿quién lo cuenta?). Una biografía es narración de hechos reales porque cuenta la verdad sin inventar; una novela es narración de ficción porque es inventada por un autor."},
 {t:"Estructura de la narración",q:"Explica qué pasa en cada una de las tres partes de una narración (planteamiento, nudo y desenlace). Di cuál es la parte más extensa y qué es un final abierto.",p:["Planteamiento: presenta personajes, espacio, tiempo y problema","Nudo: núcleo de la acción y parte más extensa","Desenlace: final donde se resuelve el problema","Final abierto: no se cierra y el lector imagina cómo acaba"],
  m:"El planteamiento presenta a los personajes, el tiempo, el espacio y el problema inicial. El nudo o desarrollo es el núcleo de la acción, cuenta cómo evolucionan los hechos y es la parte más extensa. El desenlace es el final donde se cierra la historia y se resuelve el problema; si es un final abierto, el lector imagina cómo acaba."},
 {t:"Ordenar un cuento (pregunta de examen)",q:"Lee estos tres trozos: [A] Un trueno asustó a Lupo, salió corriendo y Marta lo buscó por toda la casa. [B] Una tarde de noviembre, Marta se quedó sola en casa con su perro Lupo. [C] Al final, lo oyó gemir en el armario, lo abrazó y se durmieron en el sofá. Escribe el orden correcto, qué parte es cada trozo y si el narrador es interno o externo (explica por qué).",p:["Orden correcto: B - A - C","B planteamiento, A nudo, C desenlace","Narrador externo en tercera persona (Marta se quedó, lo buscó)","No es ningún personaje de la historia"],
  m:"El orden correcto es B – A – C. El trozo B es el planteamiento, el A es el nudo y el C es el desenlace. El narrador es externo porque está fuera de la historia y la cuenta en tercera persona («Marta se quedó», «lo buscó»)."},
 {t:"El narrador (pregunta de examen)",q:"Explica en qué se diferencian el narrador interno y el narrador externo (si forma parte de la historia y en qué persona cuenta). Después reescribe esta frase como si la contara el propio Nacho: «Nacho abrió los ojos, se puso de pie y buscó la puerta a ciegas.»",p:["Interno: personaje de la historia (protagonista o testigo) en primera persona","Externo: fuera de la historia en tercera persona (suele ser omnisciente)","Frase reescrita: Abrí los ojos, me puse de pie y busqué la puerta a ciegas"],
  m:"El narrador interno es un personaje de la historia (protagonista o testigo) y la cuenta en primera persona. El narrador externo no participa en la historia, la cuenta desde fuera en tercera persona y suele ser omnisciente. Frase: Abrí los ojos, me puse de pie y busqué la puerta a ciegas."},
 {t:"Género y número del adjetivo",q:"Explica qué diferencia hay entre un adjetivo de dos terminaciones y uno de una sola terminación, con dos ejemplos de cada tipo. Después haz concordar: «unas casas (antiguo)».",p:["Dos terminaciones: cambia para masculino y femenino (dos ejemplos)","Una sola terminación: igual en masculino y femenino, solo cambia el número (dos ejemplos)","Unas casas antiguas"],
  m:"Un adjetivo de dos terminaciones tiene una forma para masculino y otra para femenino, como largo/larga o rubio/rubia. Uno de una sola terminación tiene la misma forma para los dos géneros y solo cambia el número, como valiente o feliz. Concordancia: unas casas antiguas."},
 {t:"Los grados del adjetivo",q:"Escribe una frase con cada tipo de comparativo usando el adjetivo «rápido» (igualdad, superioridad e inferioridad). Después escribe el superlativo de «fácil» de dos maneras distintas.",p:["Comparativo de igualdad: tan rápido como","Comparativo de superioridad: más rápido que","Comparativo de inferioridad: menos rápido que","Dos superlativos de fácil (facilísimo, muy fácil o superfácil)"],
  m:"Igualdad: Mi perro es tan rápido como el tuyo. Superioridad: Mi perro es más rápido que el tuyo. Inferioridad: Mi perro es menos rápido que el tuyo. Superlativos de fácil: facilísimo y muy fácil (o superfácil)."},
 {t:"Clases de adjetivos (pregunta de examen)",q:"Lee la frase: «La serpiente africana, tranquila, dormía en la caja verde.» Di cuál es el adjetivo relacional, cuál es el explicativo (y cómo lo sabes), qué valor tiene «verde» y escribe el superlativo de «tranquila» acabado en -ísima.",p:["Africana: relacional (clasifica, no admite grado)","Tranquila: explicativo porque va entre comas","Verde: especificativo (distingue qué caja es)","Tranquilísima (con tilde)"],
  m:"El adjetivo relacional es «africana», porque clasifica a la serpiente y no admite grado. El explicativo es «tranquila», y se sabe porque va entre comas sin seleccionar. «Verde» es especificativo porque distingue qué caja es. El superlativo es tranquilísima."},
 {t:"El epíteto",q:"Explica qué es un epíteto, pon dos ejemplos del tema e inventa uno tuyo. Explica también por qué «biblioteca local» no lleva un adjetivo calificativo.",p:["Epíteto: cualidad que el sustantivo ya tiene por naturaleza","Ejemplos: blanca nieve, frío invierno + uno inventado","Local es relacional: clasifica y no admite grado"],
  m:"Un epíteto es un adjetivo que destaca una cualidad que el sustantivo ya tiene, como «la blanca nieve», «el frío invierno» o «la dulce miel». «Local» en «biblioteca local» no es calificativo sino relacional, porque clasifica la biblioteca y no admite grado (no existe «localísima»)."},
 {t:"La sinonimia y el contexto",q:"Escribe un sinónimo de «enorme», «sencillas», «abrasador», «luchar» y «helado». Después explica con el ejemplo de «tropezar» y «encontrarse» por qué dos palabras pueden ser sinónimas en una frase y no en otra.",p:["Sinónimos: gigantesco, fáciles, ardiente, combatir, gélido","El contexto decide si dos palabras son sinónimas","Ejemplo: tropezó con un amigo = se encontró con un amigo, pero tropezó con una baldosa no"],
  m:"Sinónimos: enorme = gigantesco, sencillas = fáciles, abrasador = ardiente, luchar = combatir, helado = gélido. Muchas palabras solo son sinónimas según el contexto: «tropezó con un amigo» equivale a «se encontró con un amigo», pero en «tropezó con una baldosa» no se puede cambiar por «se encontró»."},
 {t:"Las seis reglas de la v",q:"Escribe las seis reglas del uso de la v con un ejemplo cada una. Después explica por qué «dibujante» se escribe con b y «divertido» con v, y traduce al castellano «oblidar» y «mòbil».",p:["Seis reglas: tras n, ad-/di-, verbo ir, estar/tener/andar, adjetivos en -avo/-ivo/-eve..., derivadas/compuestas","Dibujante lleva b por ser derivado de dibujo (excepción de di-)","Olvidar y móvil (con v)"],
  m:"Se escribe v: 1) tras n (enviar), 2) en palabras que empiezan por ad- y di- (advertencia, dividir), 3) en presente de indicativo/subjuntivo e imperativo de ir (voy, vaya, ve), 4) en pretérito perfecto simple e imperfecto de subjuntivo de estar, tener y andar (estuve, tuve, anduve), 5) en adjetivos en -avo/-ava/-evo/-eva/-ivo/-iva/-ave/-eve (activa, breve) y 6) en derivadas y compuestas de palabras con v (nevado, devolver). «Dibujante» va con b porque dibujo y sus derivados son la excepción de di-. En castellano: olvidar y móvil."}
];

// 👾 Boss del món: El Borrador de Viñetas (sprite 16×16 propi + melodia WebAudio pròpia)
ASSIG.boss={
 nom:"El Borrador de Viñetas",
 fx:"esborra",
 ic:"💬",
 tret:"llapis",
 atac:"taca",
 mort:"goma",
 rotul:"¡HISTORIA COMPLETA!",
 em:["💬","📖","✏️","✨"],
 pix:[
  "....KKKKKKKK....",
  "...KYYYYYYYYK...",
  "..KYWWWWWWWWYK..",
  "..KYWKKWWKKWYK..",
  "..KYWWWWWWWWYK..",
  "...KKKKKKKKKK...",
  "....KKMMMMKK....",
  "..KKMMMMMMMMKK..",
  ".KMMKWWKKWWKMMK.",
  ".KMMKRRKKRRKMMK.",
  ".KMMMMMMMMMMMMK.",
  ".KMMKWWWWWWKMMK.",
  "..KMMKKKKKKMMK..",
  "...KMMMMMMMMK...",
  "...KmmK..KmmK...",
  "...KKKK..KKKK..."
 ],
 bpm:138,
 timbre:"metall",
 notes:"G4:1 C5:1 E5:1 G5:2 E5:1 F5:1 D5:1 G5:2 A5:1 G5:1 F5:1 E5:1 D5:1 C5:3"
};

//@inclou eines/marca-llengua.js
//@inclou eines/ui-es.js
