const ASSIG={
 id:"anglesgrammar",
 nom:"Anglès", tema:"Module 2: Grammar & Vocabulary", curs:"1r ESO", ic:"⏱️",
 color:["#1e3a8a","#be123c","#f59e0b"],
 peu:"Bona Nota · Anglès 1r ESO · Module 2: Grammar & Vocabulary (llibre pàg. 34-35, 38-39, 48 i 50 + apunts de l'institut)",
 veuFrases:"en-GB",
 veuContingut:"en-GB",
 blocs:[
  {titol:"🔴 Part 1 · Present Continuous",n:3},
  {titol:"⏱️ Part 2 · Simple o Continuous?",n:4},
  {titol:"🎭 Part 3 · Vocabulary: descriure i classificar",n:3},
  {titol:"🎯 Part 4 · Exam skills: reading i speaking",n:2}
 ],
 jocs:[
  {id:"fr-forma",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🔴",titol:"Present Continuous: form & use",sub:"am / is / are + verb-ing, negatives i short answers",col:"#ffe4e6",
   enunciat:"🔴 Completa les frases en Present Continuous (forma i usos)",
   items:[
    {f:"I ___ wearing a beautiful costume right now.",ok:"am",no:["is","are"],clau:"right now",falta:"el verb <i>to be</i>",per:{is:"Amb <b>I</b> sempre va <b>am</b>. <i>Is</i> és per a he / she / it.",are:"Amb <b>I</b> sempre va <b>am</b>. <i>Are</i> és per a we / you / they."},ca:"Ara mateix porto una disfressa preciosa.",ex:"Present Continuous = <b>am / is / are + verb-ing</b>. Amb I sempre <b>am</b>."},
    {f:"Look! The children ___ dancing to the music.",ok:"are",no:["is","am"],clau:"Look!",falta:"el verb <i>to be</i>",per:{is:"<b>The children</b> és plural (they) → <b>are</b>.",am:"<i>Am</i> només va amb I."},ca:"Mira! Els nens estan ballant amb la música.",ex:"<b>Look!</b> avisa que passa ara. The children (they) → <b>are</b> dancing."},
    {f:"Mike ___ looking for a costume at the moment.",ok:"isn't",no:["doesn't","aren't"],clau:"at the moment",falta:"negativa en Continuous",per:{"doesn't":"<i>Doesn't</i> és del Present Simple. En Continuous es nega amb el <i>to be</i>: <b>isn't</b>.","aren't":"<b>Mike</b> (he) va en singular: <b>isn't</b>."},ca:"En Mike no està buscant disfressa en aquest moment.",ex:"Negativa del Continuous amb he/she/it: <b>isn't</b> + verb-ing."},
    {f:"Listen! Biel ___ the guitar in the music classroom right now.",v:"play",r:["is playing","'s playing"],clau:"Listen!",falta:"<i>be</i> + verb-ing",per:{"plays":"<b>Listen!</b> i <b>right now</b> indiquen ara mateix → Present Continuous: <b>is playing</b>.","playing":"No et deixis el <i>to be</i>! Biel <b>is</b> playing.","are playing":"<b>Biel</b> és singular (he) → <b>is</b> playing."},ca:"Escolta! En Biel està tocant la guitarra a l'aula de música ara mateix.",ex:"<b>Listen!</b> i <b>right now</b> → Present Continuous. Dues peces: <b>is playing</b>."},
    {f:"They ___ the show now.",v:"not watch",r:["aren't watching","are not watching","'re not watching"],clau:"now",falta:"negativa: <i>aren't</i> + verb-ing",per:{"don't watch":"<b>Now</b> demana Present Continuous, no Simple: <b>aren't watching</b>.","isn't watching":"<b>They</b> va amb <b>aren't</b>.","not watching":"Falta el <i>to be</i>: they <b>aren't</b> watching."},ca:"Ara no estan mirant l'espectacle.",ex:"Amb they, negativa del Continuous: <b>aren't watching</b>."},
    {f:"What ___ he doing this week?",ok:"is",no:["does","are"],clau:"this week",falta:"el verb <i>to be</i>",per:{does:"Amb <b>doing</b> (-ing) necessites el <i>to be</i>: What <b>is</b> he doing?",are:"Amb <b>he</b> va <b>is</b>."},ca:"Què està fent aquesta setmana?",ex:"Pregunta amb partícula: partícula + <b>am/is/are</b> + subjecte + verb-ing. <b>This week</b> = temporal."},
    {f:"___ they watching the show? — No, they ___.",ok:["Are","aren't"],no:["Do","don't"],per:{Do:"Amb <b>watching</b> (-ing) la pregunta comença amb <b>Are</b>.","don't":"La resposta curta repeteix el <i>to be</i>: No, they <b>aren't</b>."},ca:"Estan mirant l'espectacle? — No.",ex:"Pregunta amb <b>Are</b> i short answer sense -ing: No, they <b>aren't</b>."},
    {f:"Is Mike looking for a costume? — No, he ___.",ok:"isn't",no:["isn't looking","doesn't"],per:{"isn't looking":"A la resposta curta NO hi va el verb amb -ing: No, he <b>isn't</b>.","doesn't":"La pregunta comença amb <i>Is</i> → responem amb <b>isn't</b>."},ca:"En Mike està buscant disfressa? — No.",ex:"Compte! A la <b>short answer</b> no es repeteix el verb en -ing: No, he <b>isn't</b>."},
    {f:"She ___ a comic right now.",v:"read",r:["is reading","'s reading"],clau:"right now",falta:"<i>be</i> + verb-ing",per:{"reading":"No et deixis el <i>to be</i>! She <b>is</b> reading.","reads":"<b>Right now</b> demana Present Continuous: <b>is reading</b>."},ca:"Ara mateix està llegint un còmic.",ex:"Dues peces com un Lego: TO BE + -ING → <b>is reading</b>."},
    {f:"A woman in a white mask ___ near some gondolas right now.",v:"sit",r:["is sitting","'s sitting"],clau:"right now",falta:"<i>be</i> + verb-ing",per:{"is siting":"<b>Sit</b> és síl·laba curta (c-v-c) i dobla la t: <b>sitting</b>.","sitting":"No et deixis el <i>to be</i>: <b>is</b> sitting."},ca:"Ara mateix una dona amb màscara blanca està asseguda prop d'unes góndoles.",ex:"Acció que passa ara mateix: <b>is sitting</b> (amb doble t)."},
    {mots:"Are they watching the show?",no:["Do"],ca:"Estan mirant l'espectacle?",ex:"Pregunta en Present Continuous: <b>Are</b> + subjecte + verb-ing?"},
    {mots:"What is he doing this week?",no:["does"],ca:"Què està fent aquesta setmana?",ex:"Partícula + <b>is</b> + subjecte + verb-ing. <b>This week</b> = acció temporal."}
   ],
   final:"Dues peces, com un Lego: TO BE + -ING. I a la resposta curta, mai no hi posis el -ing!"},

  {id:"fr-spelling",grup:"✍️ Frases amb buits",tipus:"frases",ic:"✍️",titol:"Spelling rules (-ing)",sub:"copy, stop, write, lie i la pronunciació /ŋ/",col:"#fef3c7",
   enunciat:"✍️ Escriu o tria la forma correcta del verb en -ing",
   items:[
    {f:"They are ___ to music right now.",ok:"listening",no:["listenning","listeing"],per:{listenning:"La majoria de verbs només afegeixen <b>-ing</b>, sense doblar: <b>listening</b>.",listeing:"No s'esborra la n: listen + ing = <b>listening</b>."},ca:"Ara mateix estan escoltant música.",ex:"Regla general: només afegeixes <b>-ing</b> (wear → wearing, listen → listening)."},
    {f:"He is ___ the notes into his notebook.",ok:"copying",no:["copiing","coping"],per:{copiing:"Quan el verb acaba en <b>-y</b>, la y ES QUEDA: <b>copying</b>.",coping:"No treguis la y! copy → <b>copying</b>."},ca:"Està copiant els apunts a la llibreta.",ex:"Acaba en <b>-y</b>: la y es queda i afegeixes -ing (<b>copying</b>, studying)."},
    {f:"Look at that man! He is ___ on a caravan in the sun.",ok:"lying",no:["lieing","liing"],clau:"Look",per:{lieing:"Els verbs acabats en <b>-ie</b> canvien ie per <b>y</b>: <b>lying</b>.",liing:"ie es converteix en y: lie → <b>lying</b>."},ca:"Mira aquell home! Està estirat dalt d'una caravana al sol.",ex:"Acaba en <b>-ie</b>: ie → y + -ing → <b>lying</b> (mai «lieing»)."},
    {f:"She is ___ a story at the moment.",v:"write",r:["writing"],clau:"at the moment",falta:"només el verb en -ing",per:{"writeing":"La <b>-e</b> muda desapareix abans de -ing: <b>writing</b>.","writting":"<b>Write</b> porta una sola t: <b>writing</b> (no «writting»)."},ca:"En aquest moment està escrivint una història.",ex:"Acaba en <b>-e</b> muda: treus la e i poses una sola t → <b>writing</b>."},
    {f:"My grandmother is ___ pancakes in the kitchen right now.",v:"make",r:["making"],clau:"right now",falta:"només el verb en -ing",per:{"makeing":"<b>Make</b> acaba en -e muda: treus la e → <b>making</b>.","makking":"No dobla la k: <b>making</b>."},ca:"La meva àvia està fent creps a la cuina ara mateix.",ex:"Acaba en <b>-e</b> muda: make → <b>making</b>."},
    {f:"The bus is ___ at the corner now.",v:"stop",r:["stopping"],clau:"now",falta:"només el verb en -ing",per:{"stoping":"<b>Stop</b> acaba en consonant-vocal-consonant curta: dobla la p → <b>stopping</b>."},ca:"Ara l'autobús s'està aturant a la cantonada.",ex:"Síl·laba curta (c-v-c): dobles l'última consonant → <b>stopping</b>."},
    {f:"I am ___ in a café near the beach at the moment.",v:"sit",r:["sitting"],clau:"at the moment",falta:"només el verb en -ing",per:{"siting":"<b>Sit</b> és síl·laba curta (c-v-c): dobla la t → <b>sitting</b>."},ca:"En aquest moment estic asseguda en una cafeteria prop de la platja.",ex:"Consonant-vocal-consonant curta: sit → <b>sitting</b>."},
    {f:"Some women are ___ in the street.",v:"dance",r:["dancing"],falta:"només el verb en -ing",per:{"danceing":"<b>Dance</b> perd la e muda: <b>dancing</b>."},ca:"Unes dones estan ballant al carrer.",ex:"Acaba en <b>-e</b> muda: dance → <b>dancing</b>."},
    {f:"She is ___ for her English test this week.",v:"study",r:["studying"],clau:"this week",falta:"només el verb en -ing",per:{"studiing":"La <b>-y</b> es queda intacta: <b>studying</b>.","studing":"No es treu la y: <b>studying</b>."},ca:"Aquesta setmana està estudiant per a l'examen d'anglès.",ex:"Acaba en <b>-y</b>: la y es queda + -ing → <b>studying</b>."},
    {f:"They are ___ in the pool right now.",v:"swim",r:["swimming"],clau:"right now",falta:"només el verb en -ing",per:{"swiming":"<b>Swim</b> acaba en c-v-c curta: dobla la m → <b>swimming</b>."},ca:"Ara mateix estan nedant a la piscina.",ex:"Síl·laba curta (c-v-c): swim → <b>swimming</b>."},
    {f:"Write the -ing forms: copy → ___, write → ___, lie → ___.",ok:["copying","writing","lying"],no:["copiing","writting","lieing"],ca:"Escriu les formes -ing de copy, write i lie.",ex:"Els caps de família del llibre: <b>copying · writing · lying · stopping</b>."},
    {f:"The flowers in the garden are ___.",v:"die",r:["dying"],falta:"només el verb en -ing",per:{"dieing":"Igual que lie: <b>-ie → y</b> + -ing → <b>dying</b>."},ca:"Les flors del jardí s'estan morint.",ex:"Acaba en <b>-ie</b>: die → <b>dying</b>, com lie → lying."}
   ],
   final:"La Y es queda, la E se'n va, IE es fa Y, i la consonant curta es dobla."},

  {id:"fr-simple",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🔁",titol:"Present Simple: routines",sub:"verb (+s), don't / doesn't, do / does",col:"#dcfce7",
   enunciat:"🔁 Completa les frases en Present Simple (rutines i hàbits)",
   items:[
    {f:"They often ___ biographies.",ok:"read",no:["reads","are reading"],clau:"often",per:{reads:"Amb <b>they</b> el verb no porta -s: They <b>read</b>.","are reading":"<b>Often</b> és rutina → Present Simple, no Continuous."},ca:"Sovint llegeixen biografies.",ex:"<b>Often</b> = rutina → Present Simple. Amb I/you/we/they, el verb va sense -s."},
    {f:"Maren usually ___ in her family's dream shop.",ok:"works",no:["work","is working"],clau:"usually",per:{work:"Amb <b>Maren</b> (she), a l'afirmativa cal la <b>-s</b>: <b>works</b>.","is working":"<b>Usually</b> = rutina → Present Simple."},ca:"La Maren normalment treballa a la botiga de somnis de la seva família.",ex:"He, she, it: la <b>S</b> a la cua a l'afirmativa (<b>works</b>)."},
    {f:"My friends and I often ___ books after school.",ok:"discuss",no:["discusses","are discussing"],clau:"often",per:{discusses:"<b>My friends and I</b> = we (plural), sense -s: <b>discuss</b>.","are discussing":"<b>Often</b> = rutina → Present Simple."},ca:"Els meus amics i jo sovint comentem llibres després de classe.",ex:"<b>My friends and I</b> equival a <b>we</b> → verb sense -s: <b>discuss</b>."},
    {f:"He ___ play hockey on Saturdays.",ok:"doesn't",no:["don't","isn't"],clau:"on Saturdays",per:{"don't":"Amb <b>he</b> la negativa és <b>doesn't</b>.","isn't":"Amb un verb sense -ing (play) en rutina cal <b>doesn't</b>."},ca:"Ell no juga a hoquei els dissabtes.",ex:"Negativa en Present Simple amb he/she/it: <b>doesn't</b> + verb sense -s."},
    {f:"She always ___ on Sundays.",v:"cook",r:["cooks"],clau:"always",falta:"Present Simple",per:{"cook":"Amb <b>she</b>, a l'afirmativa hi va la -s: <b>cooks</b>.","is cooking":"<b>Always</b> i <b>on Sundays</b> són rutines → Present Simple: <b>cooks</b>."},ca:"Ella sempre cuina els diumenges.",ex:"<b>Always</b> + <b>on Sundays</b> = rutina. She → <b>cooks</b>."},
    {f:"We usually ___ TV at Grandma's house.",v:"not watch",r:["don't watch","do not watch"],clau:"usually",falta:"Present Simple negatiu",per:{"doesn't watch":"Amb <b>we</b> es nega amb <b>don't</b>, no doesn't.","aren't watching":"<b>Usually</b> = rutina → Present Simple: <b>don't watch</b>."},ca:"Normalment no mirem la tele a casa l'àvia.",ex:"<b>Usually</b> → Present Simple. Amb we: <b>don't watch</b>."},
    {f:"Maren ___ in a bookshop; she works in a dream shop.",v:"not work",r:["doesn't work","does not work"],falta:"Present Simple negatiu",per:{"doesn't works":"A la negativa la S salta a <b>doesn't</b>: el verb queda sense -s (<b>doesn't work</b>)!","don't work":"<b>Maren</b> = she → <b>doesn't</b> work."},ca:"La Maren no treballa en una llibreria; treballa en una botiga de somnis.",ex:"Compte! Mai «doesn't works»: la -s salta a <b>doesn't</b> i el verb queda pelat."},
    {f:"___ she play hockey on Mondays? — Yes, she ___.",ok:["Does","does"],no:["Do","plays"],per:{Do:"Amb <b>she</b>, la pregunta comença per <b>Does</b>.",plays:"La resposta curta fa servir l'ajudant: Yes, she <b>does</b>."},ca:"Juga a hoquei els dilluns? — Sí.",ex:"He/she/it: pregunta amb <b>Does</b> (verb sense -s) i short answer: Yes, she <b>does</b>."},
    {f:"___ they read comics every day? — No, they ___.",ok:["Do","don't"],no:["Does","doesn't"],clau:"every day",per:{Does:"Amb <b>they</b> la pregunta és amb <b>Do</b>.","doesn't":"Amb <b>they</b> la resposta curta negativa és <b>don't</b>."},ca:"Llegeixen còmics cada dia? — No.",ex:"Amb I/you/we/they: <b>Do</b> …? → Yes, they do. / No, they <b>don't</b>."},
    {f:"Every year my family ___ here in October.",v:"come",r:["comes"],clau:"Every year",falta:"Present Simple",per:{"come":"<b>My family</b> actua en singular (it) → <b>comes</b>.","is coming":"<b>Every year</b> és rutina → Present Simple: <b>comes</b>."},ca:"Cada any la meva família ve aquí a l'octubre.",ex:"<b>Every year</b> = rutina. Del missatge de la Júlia: my family <b>comes</b> here."},
    {mots:"Does she read biographies?",no:["reads"],ca:"Llegeix biografies?",ex:"A la pregunta la S salta a <b>Does</b>: «Does she reads?» ✗ → <b>Does she read?</b> ✓."},
    {mots:"He doesn't play every day",no:["plays"],ca:"Ell no juga cada dia.",ex:"«He doesn't plays» ✗ → <b>He doesn't play</b> ✓. La -s només va a l'afirmativa!"}
   ],
   final:"He, she, it: la S a la cua (she reads). A la negativa i a la pregunta, la S salta a DOES!"},

  {id:"fr-tria",grup:"✍️ Frases amb buits",tipus:"frases",ic:"⏱️",titol:"Simple or Continuous?",sub:"Tria el temps mirant la pista i el verb",col:"#e0f2fe",
   enunciat:"⏱️ Present Simple o Present Continuous? Escriu o tria el verb",clauDespres:true,
   items:[
    {f:"Look! The dog ___ my homework.",ok:"is eating",no:["eats","eating"],clau:"Look!",per:{eats:"<b>Look!</b> avisa que passa ara mateix → <b>is eating</b>.",eating:"No et deixis el <i>to be</i>: the dog <b>is</b> eating."},ca:"Mira! El gos s'està menjant els meus deures.",ex:"<b>Look!</b> = en directe (ara) → Present Continuous: <b>is eating</b>."},
    {f:"My mum ___ the newspaper every morning.",ok:"reads",no:["is reading","read"],clau:"every morning",per:{"is reading":"<b>Every morning</b> és una rutina → Present Simple: <b>reads</b>.",read:"Amb <b>my mum</b> (she) cal la -s: <b>reads</b>."},ca:"La meva mare llegeix el diari cada matí.",ex:"<b>Every morning</b> = rutina → Present Simple: <b>reads</b>."},
    {f:"My grandmother ___ pancakes in the kitchen right now.",v:"make",r:["is making","'s making"],clau:"right now",per:{"makes":"<b>Right now</b> vol dir ara mateix → Continuous: <b>is making</b>.","is makeing":"<b>Make</b> perd la e muda: <b>is making</b>."},ca:"La meva àvia està fent creps a la cuina ara mateix.",ex:"De l'examen (ex. 9): <b>right now</b> → <b>is making</b> (sense e)."},
    {f:"My brother ___ her at the moment.",v:"not help",r:["isn't helping","is not helping","'s not helping"],clau:"at the moment",per:{"doesn't help":"<b>At the moment</b> → Continuous negatiu: <b>isn't helping</b>.","not helping":"Falta el <i>to be</i>: he <b>isn't</b> helping."},ca:"El meu germà no l'està ajudant en aquest moment.",ex:"De l'examen (ex. 9): <b>at the moment</b> → <b>isn't helping</b>."},
    {f:"Right now my brother Pau ___ a horror film.",v:"watch",r:["is watching","'s watching"],clau:"Right now",per:{"watches":"<b>Right now</b> vol dir ara mateix → <b>is watching</b>.","watching":"Falta el <i>to be</i>: Pau <b>is</b> watching."},ca:"Ara mateix el meu germà Pau està mirant una pel·lícula de terror.",ex:"Del missatge de la Júlia: <b>Right now</b> → <b>is watching</b>."},
    {f:"We usually ___ three or four films at the festival.",v:"see",r:["see"],clau:"usually",per:{"are seeing":"<b>Usually</b> és una rutina → Present Simple: <b>see</b>.","sees":"Amb <b>we</b> no hi va la -s: <b>see</b>."},ca:"Normalment veiem tres o quatre pel·lícules al festival.",ex:"<b>Usually</b> = rutina → Present Simple: <b>see</b>."},
    {f:"Most people ___ this item on their floor, but they ___ on it at the moment.",ok:["put","are travelling"],no:["are putting","travel"],clau:"at the moment",per:{"are putting":"<i>Most people</i> parla d'un hàbit general → Present Simple (<b>put</b>).",travel:"<b>At the moment</b> indica que passa ara → Present Continuous (<b>are travelling</b>)."},ca:"La majoria de la gent posa aquest objecte a terra, però ara mateix hi estan viatjant a sobre.",ex:"Exercici 10 del llibre: rutina (<b>put</b>) + ara mateix (<b>are travelling</b>)."},
    {f:"People don't usually ___ with birds, but this bird is special.",ok:"communicate",no:["communicating","communicates"],clau:"usually",per:{communicating:"Després de <b>don't usually</b> el verb va en forma base: <b>communicate</b>.",communicates:"Amb <b>don't</b> (i subjecte plural <i>people</i>) no hi va -s."},ca:"La gent normalment no es comunica amb ocells, però aquest ocell és especial.",ex:"Exercici 10 del llibre: rutina negativa → <b>don't usually communicate</b>."},
    {f:"She ___ a science-fiction story at the moment.",v:"read",r:["is reading","'s reading"],clau:"at the moment",per:{"reads":"<b>At the moment</b> → Present Continuous: <b>is reading</b>.","reading":"Falta el <i>to be</i>: she <b>is</b> reading."},ca:"En aquest moment està llegint una història de ciència-ficció.",ex:"Exemple del llibre: <b>at the moment</b> → <b>is reading</b>."},
    {f:"I ___ Sundays at Grandma's house.",v:"love",r:["love"],per:{"am loving":"<b>Love</b> és un stative verb (del cor): mai va en -ing!","loves":"Amb <b>I</b> el verb no porta -s: <b>love</b>."},ca:"M'encanten els diumenges a casa l'àvia.",pista:"Vigila! Love és un verb del COR.",ex:"De l'examen (ex. 9): <b>love</b> és stative verb → Present Simple (<b>love</b>)."},
    {f:"I usually ___ a funny costume, but today I ___ a white mask.",ok:["wear","am wearing"],no:["wearing","wears"],clau:["usually","today"],per:{wearing:"Un -ing sol no funciona: falta el <i>to be</i> → <b>am wearing</b>.",wears:"Amb <b>I</b> el verb no porta -s: I <b>wear</b>."},ca:"Normalment porto una disfressa divertida, però avui porto una màscara blanca.",ex:"<b>Usually</b> (rutina) → Simple (<b>wear</b>). <b>Today</b> (temporal) → Continuous (<b>am wearing</b>)."},
    {mots:"I am writing this message now",no:["write"],ca:"Ara estic escrivint aquest missatge.",ex:"<b>Now</b> → Present Continuous: I <b>am writing</b> (sense e)."}
   ],
   final:"Mira el rellotge: EN DIRECTE (ara) → Continuous · RUTINA (sempre/sovint) → Simple."},

  {id:"fr-stative",grup:"✍️ Frases amb buits",tipus:"frases",ic:"❤️",titol:"Stative verbs: heart & mind",sub:"love, like, prefer, want, know, understand",col:"#fce7f3",
   enunciat:"❤️ Tria o escriu el verb sense caure en la trampa del -ing",
   items:[
    {f:"I ___ the book now.",ok:"understand",no:["am understanding","understanding"],clau:"now",per:{"am understanding":"<b>Understand</b> és un stative verb (del cap): mai va en -ing, encara que digui <i>now</i>!","understanding":"Ni -ing ni sense be: <b>I understand</b>."},ca:"Ara entenc el llibre.",ex:"Trampa clàssica! Encara que digui <b>now</b>, <b>understand</b> és stative → Present Simple."},
    {f:"She ___ this story.",ok:"loves",no:["is loving","loving"],per:{"is loving":"<b>Love</b> és un stative verb (del cor): a l'examen sempre sense -ing!","loving":"Falta estructura i <b>love</b> no fa -ing: She <b>loves</b>."},ca:"Li encanta aquesta història.",ex:"<b>Love</b> és un verb del COR: sempre Present Simple (amb she → <b>loves</b>)."},
    {f:"Lyra ___ to find her friend.",ok:"wants",no:["is wanting","want"],per:{"is wanting":"<b>Want</b> és un stative verb (desig): mai va en -ing!","want":"Amb <b>Lyra</b> (she) cal la -s: <b>wants</b>."},ca:"La Lyra vol trobar el seu amic.",ex:"<b>Want</b> expressa un desig (estat): Present Simple → Lyra <b>wants</b>."},
    {f:"Maren ___ Ms Malo.",ok:"doesn't like",no:["isn't liking","doesn't likes"],per:{"isn't liking":"<b>Like</b> és stative verb: es nega en Present Simple (<b>doesn't like</b>).","doesn't likes":"Després de <i>doesn't</i> el verb no porta -s: <b>doesn't like</b>."},ca:"A la Maren no li agrada la Sra. Malo.",ex:"<b>Like</b> és stative verb → Present Simple negatiu: <b>doesn't like</b>."},
    {f:"I ___ horror films — I prefer comedies!",v:"not like",r:["don't like","do not like"],per:{"am not liking":"<b>Like</b> és stative verb: mai en Continuous → <b>don't like</b>.","doesn't like":"Amb <b>I</b> es nega amb <b>don't</b>."},ca:"No m'agraden les pel·lícules de terror — prefereixo les comèdies!",ex:"Del missatge de la Júlia: <b>like</b> i <b>prefer</b> són verbs del cor → Present Simple."},
    {f:"She ___ the answer right now.",v:"know",r:["knows"],clau:"right now",per:{"is knowing":"<b>Know</b> és un verb del CAP (stative): mai va en -ing, ni amb <i>right now</i>!","know":"Amb <b>she</b> el Present Simple porta -s: <b>knows</b>."},ca:"Ella sap la resposta ara mateix.",pista:"Know passa dins del cap: no es mou!",ex:"<b>Know</b> és stative verb (del cap): She <b>knows</b> the answer."},
    {f:"I ___ a pizza right now.",v:"want",r:["want"],clau:"right now",per:{"am wanting":"<b>Want</b> és stative verb: «I'm wanting» ✗ → <b>I want</b> ✓.","'m wanting":"<b>Want</b> no fa -ing: <b>I want</b> a pizza."},ca:"Ara mateix vull una pizza.",pista:"Voler alguna cosa és un estat, no una acció física.",ex:"Compte del resum: «I'm wanting a pizza» ✗ → <b>I want</b> a pizza ✓."},
    {f:"Júlia ___ comedies to horror films.",v:"prefer",r:["prefers"],per:{"is preferring":"<b>Prefer</b> és un stative verb (del cor): mai va en -ing.","prefer":"Amb <b>Júlia</b> (she) cal la -s: <b>prefers</b>."},ca:"La Júlia prefereix les comèdies a les pel·lícules de terror.",ex:"<b>Prefer</b> és del COR → Present Simple: Júlia <b>prefers</b>."},
    {f:"___ Ms Malo ___ about Maren's secret?",ok:["Does","know"],no:["Is","knowing","knows"],per:{Is:"<b>Know</b> és stative verb → pregunta amb <b>Does</b>, no amb Is.",knowing:"<b>Know</b> no va en -ing!",knows:"Després de <b>Does</b> el verb va sense -s: <b>know</b>."},ca:"La Sra. Malo sap el secret de la Maren?",ex:"Exercici 13 del llibre: <b>know</b> és stative → <b>Does</b> Ms Malo <b>know</b>…?"},
    {f:"Do you ___ to come with us next year?",ok:"want",no:["wanting","wants"],per:{wanting:"<b>Want</b> és stative verb i darrere de <i>Do you</i> va forma base: <b>want</b>.",wants:"Amb <b>you</b> i <b>Do</b>, el verb va sense -s."},ca:"Vols venir amb nosaltres l'any que ve?",ex:"Del missatge de la Júlia: <b>Do you want</b> to come…?"},
    {mots:"I understand the book now",no:["am","understanding"],ca:"Ara entenc el llibre.",ex:"<b>Understand</b> és un verb del cap: mai -ing, encara que porti <b>now</b>."},
    {mots:"I know the answer",no:["am","knowing"],ca:"Sé la resposta.",ex:"<b>Know</b> és un stative verb: <b>I know</b>, mai «I am knowing»."}
   ],
   final:"Els verbs del COR i del CAP (love, like, prefer, want · know, understand) estan quiets: mai -ing!"},

  {id:"fr-preguntes",grup:"✍️ Frases amb buits",tipus:"frases",ic:"❓",titol:"Questions: do/does or be?",sub:"Exercici 13 del llibre i preguntes de l'examen",col:"#ede9fe",
   enunciat:"❓ Forma preguntes correctes en Present Simple o Present Continuous",
   items:[
    {f:"What ___ Isabella ___ at the moment?",ok:["is","reading"],no:["does","read"],clau:"at the moment",per:{does:"<b>At the moment</b> vol dir ara → Continuous: <b>is … reading</b>.",read:"Amb <b>is</b> el verb porta -ing: <b>reading</b>."},ca:"Què està llegint la Isabella en aquest moment?",ex:"Exercici 13: pista <b>at the moment</b> → <b>What is Isabella reading</b>…?"},
    {f:"Where ___ Maren and her family ___?",ok:["do","work"],no:["are","working"],per:{are:"És una pregunta sobre on treballen sempre (rutina) → <b>do … work</b>.",working:"Sense pista d'ara, rutina → Present Simple: <b>do … work</b>."},ca:"On treballen la Maren i la seva família?",ex:"Exercici 13: rutina + plural (they) → <b>Where do Maren and her family work?</b>"},
    {f:"___ Maren and her sister ___ together right now?",ok:["Are","working"],no:["Do","work"],clau:"right now",per:{Do:"<b>Right now</b> demana Continuous: <b>Are … working</b>?",work:"En Continuous el verb porta -ing: <b>working</b>."},ca:"La Maren i la seva germana estan treballant juntes ara mateix?",ex:"Exercici 13: <b>right now</b> + plural → <b>Are … working</b>? (No, they aren't.)"},
    {f:"How ___ Maren ___ about Ms Malo?",ok:["does","feel"],no:["is","feels"],per:{is:"Preguntem què sent habitualment (estat) → <b>does … feel</b>.",feels:"Després de <b>does</b> el verb va sense -s: <b>feel</b>!"},ca:"Com se sent la Maren respecte a la Sra. Malo?",ex:"Exercici 13: <b>How does Maren feel</b>…? (Mai «does Maren feels».)"},
    {f:"What ___ Pau ___ right now?",ok:["is","watching"],no:["does","watch"],clau:"right now",per:{does:"<b>Right now</b> vol dir ara → Continuous: <b>is … watching</b>.",watch:"Amb <b>is</b> cal el -ing: <b>watching</b>."},ca:"Què està mirant en Pau ara mateix?",ex:"Pregunta 11a de l'examen: <b>What is Pau watching right now?</b>"},
    {f:"How many films ___ Júlia's family usually ___?",ok:["does","see"],no:["is","sees"],clau:"usually",per:{is:"<b>Usually</b> és rutina → Simple: <b>does … see</b>.",sees:"Després de <b>does</b> el verb perd la -s: <b>see</b>."},ca:"Quantes pel·lícules sol veure la família de la Júlia?",ex:"Pregunta 11b de l'examen: <b>How many films does Júlia's family usually see?</b>"},
    {f:"Where ___ Júlia sitting right now?",v:"be",r:["is"],clau:"right now",per:{"does":"Hi ha <b>sitting</b> (-ing) i <b>right now</b> → <b>is</b>.","are":"<b>Júlia</b> (she) va amb <b>is</b>."},ca:"On està asseguda la Júlia ara mateix?",ex:"Pregunta 10a de l'examen: <b>Where is Júlia sitting right now?</b>"},
    {f:"What kind of films ___ Júlia prefer?",v:"do / does",r:["does"],per:{"is":"<b>Prefer</b> és stative verb → Simple amb <b>does</b>.","do":"<b>Júlia</b> (she) va amb <b>does</b>."},ca:"Quin tipus de pel·lícules prefereix la Júlia?",ex:"Pregunta 10b de l'examen: <b>prefer</b> és stative → <b>does</b>."},
    {f:"Where ___ your dad work?",v:"do / does",r:["does"],per:{"do":"<b>Your dad</b> = he → <b>does</b>.","is":"És una rutina (on treballa sempre) i <i>work</i> no porta -ing → <b>does</b>."},ca:"On treballa el teu pare?",ex:"Del Comprova del resum: rutina amb he → <b>Where does your dad work?</b>"},
    {f:"What ___ you reading at the moment?",v:"be",r:["are"],clau:"at the moment",per:{"do":"Hi ha <b>reading</b> (-ing) i <b>at the moment</b> → <b>are</b>.","is":"Amb <b>you</b> sempre va <b>are</b>."},ca:"Què estàs llegint en aquest moment?",ex:"Del Comprova del resum: <b>What are you reading at the moment?</b>"},
    {mots:"Does Ms Malo know her secret?",no:["knows","Is"],ca:"La Sra. Malo sap el seu secret?",ex:"<b>Know</b> és stative → comença amb <b>Does</b> i el verb sense -s."},
    {mots:"Where does Maren work?",no:["works","is"],ca:"On treballa la Maren?",ex:"Del Repàs llampec: <b>Where does Maren work?</b> (mai «works» darrere de does)."}
   ],
   final:"Pregunta en Continuous: comença pel TO BE. Pregunta en Simple: crida DO o DOES (i fora la -s!)."},

  {id:"fr-adj1",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🧑",titol:"Adjectives 1: appearance",sub:"Alçada, cos, cabell, edat, aspecte i mida",col:"#ffedd5",
   enunciat:"🧑 Completa les frases d'aspecte físic i contraris",
   items:[
    {f:"The opposite of tall is ___.",ok:"short",no:["thin","small"],per:{thin:"<b>Thin</b> és el contrari de <i>fat</i> (cos), no de <i>tall</i>.",small:"<b>Small</b> és el contrari de <i>big</i> (mida)."},ca:"El contrari d'alt és baix.",ex:"<b>Tall</b> (alt) ↔ <b>short</b> (baix)."},
    {f:"Her hair isn't long. It's ___.",ok:"short",no:["narrow","small"],per:{narrow:"<b>Narrow</b> vol dir estret (↔ wide).",small:"Per al cabell es diu <b>short</b> (curt), no small."},ca:"El seu cabell no és llarg. És curt.",ex:"Compte! <b>Short</b> té dos contraris: <b>tall</b> (alçada) i <b>long</b> (cabell)."},
    {f:"My brother isn't tall or short. He is ___.",ok:"medium height",no:["narrow","straight"],per:{narrow:"<b>Narrow</b> vol dir estret.",straight:"<b>Straight</b> vol dir llis (per al cabell)."},ca:"El meu germà no és ni alt ni baix. És d'alçada mitjana.",ex:"<b>Medium height</b> = d'alçada mitjana."},
    {f:"His hair isn't curly. It's ___.",ok:"straight",no:["light","narrow"],per:{light:"<b>Light</b> és clar (↔ dark).",narrow:"<b>Narrow</b> és estret (↔ wide)."},ca:"El seu cabell no és arrissat. És llis.",ex:"<b>Curly</b> (arrissat) ↔ <b>straight</b> (llis)."},
    {f:"The street isn't wide. It's ___.",ok:"narrow",no:["thin","short"],per:{thin:"<b>Thin</b> és prim (per al cos, ↔ fat).",short:"<b>Short</b> és curt o baix."},ca:"El carrer no és ample. És estret.",ex:"<b>Wide</b> (ample) ↔ <b>narrow</b> (estret)."},
    {f:"Her hair isn't dark. It's ___.",r:["light"],ca:"El seu cabell no és fosc. És clar.",pista:"Clar: comença per «li…».",ex:"<b>Dark</b> (fosc) ↔ <b>light</b> (clar)."},
    {f:"The opposite of fat is ___.",r:["thin"],ca:"El contrari de gras és prim.",pista:"Prim: quatre lletres, comença per «th…».",ex:"<b>Fat</b> (gras) ↔ <b>thin</b> (prim)."},
    {f:"The opposite of young is ___.",r:["old"],ca:"El contrari de jove és vell o gran.",pista:"Tres lletres, comença per «o…».",ex:"<b>Young</b> (jove) ↔ <b>old</b> (vell, gran)."},
    {f:"The opposite of beautiful is ___.",ok:"ugly",no:["old","small"],per:{old:"<b>Old</b> és el contrari de <i>young</i>.",small:"<b>Small</b> és el contrari de <i>big</i>."},ca:"El contrari de bonic és lleig.",ex:"<b>Beautiful</b> (bonic) ↔ <b>ugly</b> (lleig)."},
    {f:"He is very ___. Everybody likes his smile.",ok:"good-looking",no:["narrow","ugly"],per:{narrow:"<b>Narrow</b> vol dir estret.",ugly:"<b>Ugly</b> vol dir lleig."},ca:"És molt guapo. A tothom li agrada el seu somriure.",ex:"<b>Good-looking</b> = guapo, de bon veure."},
    {f:"Match opposites: big ↔ ___, wide ↔ ___, curly ↔ ___.",ok:["small","narrow","straight"],no:["short","thin","light"],ca:"Relaciona contraris: gran ↔ petit, ample ↔ estret, arrissat ↔ llis.",ex:"Aprèn-los per parelles com els mitjons: <b>big↔small, wide↔narrow, curly↔straight</b>."},
    {mots:"A tall woman is wearing a mask",no:["talls"],ca:"Una dona alta porta una màscara.",ex:"L'adjectiu va davant del nom i mai porta plural: <b>a tall woman</b>."}
   ],
   final:"Aprèn els adjectius en PARELLES com els mitjons — i recorda els dos contraris de short (tall i long)!"},

  {id:"fr-adj2",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🦸",titol:"Adjectives 2: personality",sub:"Com és per dins i les tres parelles amagades",col:"#d1fae5",
   enunciat:"🦸 Completa les frases amb l'adjectiu de personalitat adequat",
   items:[
    {f:"Maren isn't afraid of danger. She is very ___.",ok:"brave",no:["weak","shy"],per:{weak:"<b>Weak</b> vol dir feble.",shy:"<b>Shy</b> vol dir tímid."},ca:"La Maren no té por del perill. És molt valenta.",ex:"Del resum: la Maren de <i>The Nightmare Thief</i> és força <b>brave</b> (valenta)."},
    {f:"He always tells jokes and makes everyone laugh. He's ___.",ok:"funny",no:["fun-loving","honest"],per:{"fun-loving":"<b>Fun-loving</b> és a qui li agrada passar-s'ho bé; qui et fa riure és <b>funny</b>.",honest:"<b>Honest</b> vol dir sincer."},ca:"Sempre explica acudits i fa riure tothom. És divertit (fa riure).",ex:"Compte! <b>Funny</b> = fa riure · <b>fun-loving</b> = li agrada divertir-se."},
    {f:"She loves parties and having a good time. She's ___.",ok:"fun-loving",no:["funny","lazy"],per:{funny:"<b>Funny</b> vol dir que fa riure; a qui li agrada passar-s'ho bé és <b>fun-loving</b>.",lazy:"<b>Lazy</b> vol dir gandul."},ca:"Li encanten les festes i passar-s'ho bé. Li agrada divertir-se.",ex:"<b>Fun-loving</b> = que li agrada passar-s'ho bé."},
    {f:"He never gets angry and is always calm. He's ___.",ok:"easy-going",no:["athletic","clever"],per:{athletic:"<b>Athletic</b> vol dir esportista.",clever:"<b>Clever</b> vol dir llest, intel·ligent."},ca:"Mai s'enfada i sempre està tranquil. És tranquil (de bon tracte).",ex:"<b>Easy-going</b> = tranquil, que no s'enfada."},
    {f:"She always studies and works a lot. She's ___.",ok:"hard-working",no:["lazy","weak"],per:{lazy:"<b>Lazy</b> és just el contrari: gandul.",weak:"<b>Weak</b> vol dir feble."},ca:"Sempre estudia i treballa molt. És treballadora.",ex:"<b>Hard-working</b> (treballador) ↔ <b>lazy</b> (gandul)."},
    {f:"The opposite of shy is ___.",ok:"outgoing",no:["honest","creative"],per:{honest:"<b>Honest</b> vol dir sincer.",creative:"<b>Creative</b> vol dir creatiu."},ca:"El contrari de tímid és extravertit.",ex:"Parella amagada: <b>outgoing</b> (extravertit) ↔ <b>shy</b> (tímid)."},
    {f:"The opposite of strong is ___.",r:["weak"],ca:"El contrari de fort és feble.",pista:"Feble: quatre lletres, comença per «we…».",ex:"Parella amagada: <b>strong</b> (fort) ↔ <b>weak</b> (feble)."},
    {f:"The opposite of hard-working is ___.",r:["lazy"],ca:"El contrari de treballador és gandul.",pista:"Gandul: quatre lletres, comença per «la…».",ex:"Parella amagada: <b>hard-working</b> ↔ <b>lazy</b>."},
    {f:"He always tells the truth. He is ___.",ok:"honest",no:["generous","confident"],per:{generous:"<b>Generous</b> és generós (comparteix i regala).",confident:"<b>Confident</b> és segur de si mateix."},ca:"Sempre diu la veritat. És sincer.",ex:"<b>Honest</b> = sincer, honest."},
    {f:"She invents great stories and paints very well. She is ___.",ok:"creative",no:["athletic","lazy"],per:{athletic:"<b>Athletic</b> és esportista.",lazy:"<b>Lazy</b> és gandul."},ca:"Inventa grans històries i pinta molt bé. És creativa.",ex:"<b>Creative</b> = creatiu."},
    {f:"She is sure about her abilities. She is ___.",ok:"confident",no:["shy","kind"],per:{shy:"<b>Shy</b> és tímid, el contrari de tenir seguretat.",kind:"<b>Kind</b> és bondadós, amable."},ca:"Està segura de les seves capacitats. És segura de si mateixa.",ex:"<b>Confident</b> = segur de si mateix."},
    {f:"The three hidden pairs: hard-working ↔ ___, outgoing ↔ ___, strong ↔ ___.",ok:["lazy","shy","weak"],no:["kind","nice","clever"],ca:"Les tres parelles amagades: treballador ↔ gandul, extravertit ↔ tímid, fort ↔ feble.",ex:"Les 3 parelles amagades de la llista 2: <b>hard-working↔lazy · outgoing↔shy · strong↔weak</b>."}
   ],
   final:"Recorda les 3 parelles amagades (hard-working↔lazy, outgoing↔shy, strong↔weak) i no confonguis funny amb fun-loving!"},

  {id:"fr-genres",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🎬",titol:"Genres & Information card",sub:"Els 17 gèneres, els traïdors i els 5 camps",col:"#f3e8ff",
   enunciat:"🎬 Completa sobre gèneres de pel·lícules i llibres i l'Information card",
   items:[
    {f:"A scary story is a ___ film.",ok:"horror",no:["comedy","romance"],per:{comedy:"<b>Comedy</b> fa riure, no fa por.",romance:"<b>Romance</b> és una història d'amor."},ca:"Una història que fa por és una pel·lícula de terror.",ex:"<b>Horror</b> = de terror (compte: NO vol dir «horrorós» ni «dolent»!)."},
    {f:"A story about cowboys in the American West is a ___.",ok:"western",no:["crime","fantasy"],per:{crime:"<b>Crime</b> és policíac, de crims.",fantasy:"<b>Fantasy</b> és de fantasia i màgia."},ca:"Una història de vaquers a l'Oest americà és un western.",ex:"Un dels gèneres traïdors: <b>western</b> = de l'oest, de vaquers."},
    {f:"A film made with drawings or computer images is an ___ film.",ok:"animated",no:["action","documentary"],per:{action:"<b>Action</b> és d'acció.",documentary:"<b>Documentary</b> és un documental sobre temes reals."},ca:"Una pel·lícula feta amb dibuixos o imatges d'ordinador és una pel·lícula d'animació.",ex:"<b>Animated</b> = d'animació."},
    {f:"The story of a real person's life (like <i>Steve Jobs</i>) is a ___.",ok:"biography",no:["mystery","drama"],per:{mystery:"<b>Mystery</b> és de misteri.",drama:"<b>Drama</b> és una història dramàtica."},ca:"La història de la vida d'una persona real és una biografia.",ex:"Exemple del llibre: <i>Steve Jobs</i> (Walter Isaacson) → <b>biography</b>."},
    {f:"A story about the future, space or robots is ___.",ok:"science-fiction",no:["poetry","western"],per:{poetry:"<b>Poetry</b> és poesia.",western:"<b>Western</b> és de vaquers."},ca:"Una història sobre el futur, l'espai o robots és ciència-ficció.",ex:"<b>Science-fiction</b> = ciència-ficció (futur, espai, robots)."},
    {f:"A story about detectives and police solving a case is ___.",r:["crime"],ca:"Una història de detectius i policia resolent un cas és policíaca.",pista:"Gènere traïdor: «policíac, de crims». Comença per «cr…».",ex:"<b>Crime</b> = policíac, de crims."},
    {f:"<i>The Nightmare Thief</i> by Nicole Lesperance is a ___ book.",r:["fantasy"],ca:"«The Nightmare Thief» de Nicole Lesperance és un llibre de fantasia.",pista:"Fantasia: comença per «fa…».",ex:"Exemple del llibre (pàg. 39): <i>The Nightmare Thief</i> → <b>fantasy</b>."},
    {f:"<i>Iron Man</i> is a ___.",r:["comic"],ca:"«Iron Man» és un còmic.",pista:"Còmic en anglès (sense accent): comença per «co…».",ex:"Exemple del llibre (pàg. 39): <i>Iron Man</i> → <b>comic</b>."},
    {f:"A love story is a ___.",ok:"romance",no:["musical","horror"],per:{musical:"<b>Musical</b> és una història on canten.",horror:"<b>Horror</b> és de terror."},ca:"Una història d'amor és una pel·lícula o llibre romàntic.",ex:"<b>Romance</b> = romàntic."},
    {f:"On an information card, Nicole Lesperance is the ___ of <i>The Nightmare Thief</i>.",ok:"Writer",no:["Genre","Title"],per:{Genre:"<b>Genre</b> és el gènere (fantasy).",Title:"<b>Title</b> és el títol (The Nightmare Thief)."},ca:"En una fitxa de llibre, Nicole Lesperance és l'escriptora de «The Nightmare Thief».",ex:"Els 5 camps de l'<b>information card</b>: Title, <b>Writer</b>, Genre, Main character/s, About."},
    {f:"On an information card, Maren Partridge is the ___.",ok:"Main character",no:["Writer","About"],per:{Writer:"La <b>Writer</b> és Nicole Lesperance.",About:"<b>About</b> explica de què va la història."},ca:"En una fitxa de llibre, Maren Partridge és la protagonista.",ex:"<b>Main character/s</b> = el protagonista de la història (Maren Partridge)."},
    {f:"Match the tricky genres: de terror → ___, policíac → ___, de l'oest → ___.",ok:["horror","crime","western"],no:["comedy","drama","poetry"],ca:"Relaciona els gèneres traïdors: de terror, policíac, de l'oest.",ex:"Els gèneres traïdors: <b>horror</b> = terror · <b>crime</b> = policíac · <b>western</b> = de l'oest."}
   ],
   final:"Quatre gèneres traïdors: horror = terror, crime = policíac, romance = romàntic, western = de l'oest."},

  {id:"fr-exam",grup:"✍️ Frases amb buits",tipus:"frases",ic:"🎯",titol:"Reading & Speaking skills",sub:"Avisos curts, descriure fotos i demanar aclariments",col:"#e0e7ff",
   enunciat:"🎯 Practica les expressions clau de Reading i Speaking per a l'examen",
   items:[
    {f:"«Length: ___ 500 words» means the same as «over 499 words».",ok:"at least",no:["every day","right now"],per:{"every day":"<b>Every day</b> vol dir cada dia.","right now":"<b>Right now</b> vol dir ara mateix."},ca:"«Extensió: com a mínim 500 paraules» vol dir el mateix que «més de 499 paraules».",ex:"Truc de Reading: <b>at least 500 words</b> = 500 o més = <b>over 499 words</b>."},
    {f:"Theatre Café notice: «Please do not take drinks ___ the café.»",ok:"out of",no:["at least","about"],per:{"at least":"<b>At least</b> vol dir com a mínim.",about:"<b>About</b> vol dir sobre / de què va."},ca:"Rètol del Theatre Café: «Si us plau, no traieu les begudes fora del cafè.»",ex:"Del Reading pàg. 48: les begudes no poden sortir del cafè (<b>out of</b>)."},
    {f:"___ some women and they're dancing.",ok:"This picture shows",no:["Could you repeat","At least"],per:{"Could you repeat":"Això serveix per demanar un aclariment, no per començar una foto.","At least":"<b>At least</b> vol dir com a mínim."},ca:"Aquesta foto mostra unes dones i estan ballant.",ex:"Primer el MARC: <b>This picture shows…</b> / In this picture, we can see…"},
    {f:"In this picture, we can see some people. They ___ beautiful costumes.",ok:"are wearing",no:["wear","wearing"],per:{wear:"Per descriure una foto sempre fem servir Present Continuous: <b>are wearing</b>!",wearing:"No et deixis el <i>to be</i>: they <b>are</b> wearing."},ca:"En aquesta foto podem veure gent. Porten disfresses precioses.",ex:"Compte! Al descriure una foto, sempre Present Continuous (<b>are wearing</b>)."},
    {f:"They are dancing ___ the street.",ok:"in",no:["at least","from"],per:{"at least":"<b>At least</b> vol dir com a mínim.",from:"<b>From</b> vol dir des de."},ca:"Estan ballant al carrer.",ex:"Pas 3 de descriure una foto (ON): They are dancing <b>in</b> the street."},
    {f:"Could you ___ that, please? I didn't hear you.",r:["repeat"],ca:"Podries repetir això, si us plau? No t'he sentit.",pista:"Repetir en anglès: comença per «re…».",ex:"Per demanar aclariments (pàg. 39): <b>Could you repeat that, please?</b>"},
    {f:"Could you ___ that, please? How do you write your surname?",r:["spell"],ca:"Podries lletrejar això, si us plau? Com s'escriu el teu cognom?",pista:"Escriure lletra per lletra: comença per «sp…».",ex:"<b>Could you spell that, please?</b> = demanar que t'escriguin lletra per lletra."},
    {f:"Could you say that ___, please?",r:["again"],ca:"Podries tornar-ho a dir, si us plau?",pista:"Una altra vegada: comença per «ag…».",ex:"<b>Could you say that again?</b> = una altra fórmula per demanar aclariments."},
    {f:"Right now I'm ___ the Sitges Film Festival!",ok:"at",no:["on","out"],per:{on:"Per dir que ets en un festival o lloc concret: <b>at</b> the festival.",out:"<b>Out</b> vol dir fora."},ca:"Ara mateix sóc al Festival de Cinema de Sitges!",ex:"Del missatge de la Júlia i la pregunta 13 de l'examen: <b>Right now I'm at…</b>"},
    {f:"A short text in a public place (like the Theatre Café sign) is a ___.",ok:"notice",no:["genre","distractor"],per:{genre:"<b>Genre</b> és el gènere d'un llibre o pel·li.",distractor:"<b>Distractor</b> és l'opció falsa que intenta enganyar-te al reading."},ca:"Un text curt en un lloc públic és un rètol o avís.",ex:"Vocabulari d'examen: <b>notice</b> = rètol o avís curt en un lloc públic."},
    {mots:"Could you spell that, please?",no:["spelling"],ca:"Podries lletrejar això, si us plau?",ex:"Després de <b>Could you</b> el verb va en forma base: <b>spell</b>."},
    {mots:"This picture shows some women",no:["show"],ca:"Aquesta foto mostra unes dones.",ex:"Frase general (MARC) per començar a descriure una foto: <b>This picture shows…</b>"}
   ],
   final:"Reading: mateixa idea, paraules diferents. Speaking: primer el MARC, després el ZOOM en Continuous!"},

  {id:"ing-regles",grup:"🔴 Present Continuous",tipus:"classifica",ic:"🔤",titol:"Les 4 famílies del -ing",sub:"A quina regla pertany cada verb?",col:"#ffe4e6",
   enunciat:"🔤 Classifica cada verb segons la seva regla d'escriptura en -ing",
   instr:"Toca un verb i després la caixa de la regla que li correspon.",
   caixes:[["norm","+ing (normal o -y)"],["e","Treu la -e"],["ie","ie → y"],["dobla","Dobla consonant"]],
   items:[["wear","norm"],["listen","norm"],["copy","norm"],["study","norm"],["write","e"],["dance","e"],["make","e"],["take","e"],["lie","ie"],["die","ie"],["stop","dobla"],["sit","dobla"],["swim","dobla"]],
   final:"La Y es queda, la E se'n va, IE es fa Y, i la consonant curta es dobla."},

  {id:"simple-cont",grup:"⏱️ Simple o Continuous?",tipus:"classifica",ic:"⏱️",titol:"Simple, Continuous o Stative?",sub:"Pistes i frases dels dos presents",col:"#e0f2fe",
   enunciat:"⏱️ Classifica cada pista o frase al grup que li toca",
   instr:"Toca una targeta i després tria si és Present Simple, Present Continuous o Stative verb.",
   caixes:[["s","🔁 Present Simple (rutina)"],["c","🔴 Present Continuous (ara)"],["st","❤️ Stative verb (sense -ing)"]],
   items:[["often","s"],["usually","s"],["every day","s"],["on Mondays","s"],["They often read biographies.","s"],["right now","c"],["at the moment","c"],["this week","c"],["Look! / Listen!","c"],["She is reading a story.","c"],["I understand the book now.","st"],["She loves this story.","st"],["Lyra wants to find her friend.","st"],["Does Ms Malo know?","st"]],
   final:"Mira el rellotge: ARA → Continuous · SEMPRE → Simple · COR o CAP → Stative (sense -ing)."},

  {id:"passos-preg",grup:"⏱️ Simple o Continuous?",tipus:"ordena",ic:"❓",titol:"Com fer una pregunta",sub:"Els 4 passos de l'esquema",col:"#ede9fe",
   enunciat:"❓ Ordena els 4 passos per fer preguntes amb els dos presents",
   instr:"Toca els passos en ordre, <b>del primer a l'últim</b>.",
   items:[
    ["1. Mira la pista de temps","at the moment? right now? often? usually?","#fef3c7"],
    ["2. Tria l'ajudant","Ara → am/is/are · Sempre (o stative) → do/does","#e0f2fe"],
    ["3. Posa'l davant del subjecte","Is Isabella…? / Where do Maren and her family…?","#ede9fe"],
    ["4. Posa el verb al seu lloc","Amb -ing si és ara · Sense res (ni -s!) si és sempre","#dcfce7"]
   ],
   final:"Pregunta en Continuous: comença pel TO BE. Pregunta en Simple: crida DO o DOES."},

  {id:"err-grammar",grup:"⏱️ Simple o Continuous?",tipus:"error",ic:"🔍",titol:"Troba l'error de gramàtica",sub:"6 trampes típiques de l'examen",col:"#fee2e2",
   enunciat:"🔍 Troba la línia amb error a la llibreta del company",
   exercicis:[
    {id:"err-tobe",nom:"en Pau",
     enun:"Descriu en Present Continuous què fa la Marta ara mateix.",
     linies:[
      "1. Look! Marta is in the living room.",
      "2. She reading a fantasy book right now.",
      "3. Her cat is sleeping on the sofa.",
      "4. They are having a quiet afternoon."
     ],
     mal:1,
     per:[
      "Al Present Continuous calen les dues peces (to be + -ing): falta «is» → She is reading",
      "«Read» ha de doblar la d: «readding»",
      "Amb «right now» cal posar Present Simple: «She reads»"
     ],
     t:"tria",q:"Com s'escriu correctament la línia 2?",
     op:["She reading a fantasy book right now.","She is reading a fantasy book right now.","She reads a fantasy book right now."],r:1,
     pista:"Dues peces com un Lego: TO BE + -ING.",
     pistaR:"Amb «she» cal «is» davant de «reading».",
     llibreta:[
      "1. Look! Marta is in the living room.",
      "2. She <b>is reading</b> a fantasy book right now.",
      "3. Her cat is sleeping on the sofa.",
      "4. They are having a quiet afternoon."
     ],ok:[1]},
    {id:"err-lie",nom:"la Clara",
     enun:"Escriu la forma -ing dels verbs: copy, write, stop i lie.",
     linies:[
      "1. copy → copying (la y es queda)",
      "2. write → writing (treus la e muda)",
      "3. stop → stopping (síl·laba curta, dobla la p)",
      "4. lie → lieing (només afegeixes -ing)"
     ],
     mal:3,
     per:[
      "Els verbs acabats en -ie canvien ie per y abans de -ing: lie → lying",
      "«copy» hauria de perdre la y: «coping»",
      "«write» ha de doblar la t: «writting»"
     ],
     t:"tria",q:"Quina és la forma -ing correcta de <b>lie</b>?",
     op:["lieing","lying","liing"],r:1,
     pista:"Recorda el truc: IE es fa Y.",
     pistaR:"lie → lying (com die → dying).",
     llibreta:[
      "1. copy → copying (la y es queda)",
      "2. write → writing (una sola t, sense e)",
      "3. stop → stopping (dobla la p)",
      "4. lie → <b>lying</b> (ie → y + -ing)"
     ],ok:[3]},
    {id:"err-doesnt",nom:"en Biel",
     enun:"Passa a negativa en Present Simple: «He plays hockey on Saturdays.»",
     linies:[
      "1. «On Saturdays» és una rutina, per tant toca Present Simple.",
      "2. Amb «he», l'ajudant negatiu és «doesn't».",
      "3. Frase negativa: He doesn't plays hockey on Saturdays.",
      "4. Resposta curta negativa: No, he doesn't."
     ],
     mal:2,
     per:[
      "A la negativa la -s salta a «doesn't», i el verb queda sense -s: «He doesn't play»",
      "Amb «he» s'ha de fer servir «don't»",
      "«On Saturdays» demana Present Continuous"
     ],
     t:"tria",q:"Quina negativa és correcta?",
     op:["He doesn't plays hockey on Saturdays.","He don't play hockey on Saturdays.","He doesn't play hockey on Saturdays."],r:2,
     pista:"Mira si hi ha una -s de més al verb principal.",
     pistaR:"La S només va a l'afirmativa; amb doesn't, el verb va pelat: play.",
     llibreta:[
      "1. «On Saturdays» és una rutina → Present Simple.",
      "2. Amb «he», l'ajudant negatiu és «doesn't».",
      "3. Frase negativa: He <b>doesn't play</b> hockey on Saturdays.",
      "4. Resposta curta negativa: No, he doesn't."
     ],ok:[2]},
    {id:"err-stative",nom:"la Júlia",
     enun:"Completa amb el temps adequat: «I ___ (understand) the book now.»",
     linies:[
      "1. La frase porta la paraula pista «now».",
      "2. Com que diu «now», poso Present Continuous.",
      "3. I am understanding the book now.",
      "4. El subjecte és «I»."
     ],
     mal:2,
     per:[
      "«Understand» és un stative verb (del cap) i no va en -ing encara que digui «now»",
      "Falta doblar la d: «understandding»",
      "Amb «I» s'ha de posar «is understanding»"
     ],
     t:"tria",q:"Com s'escriu correctament la frase?",
     op:["I am understanding the book now.","I understand the book now.","I understanding the book now."],r:1,
     pista:"Mira quin verb és: és una acció física o un pensament del cap?",
     pistaR:"Els verbs del cor i del cap (know, understand, love, like, prefer, want) mai fan -ing.",
     llibreta:[
      "1. La frase porta «now», però primer miro el verb.",
      "2. «Understand» és un <b>stative verb</b> (del cap) → sense -ing.",
      "3. Correcta: <b>I understand the book now.</b>"
     ],ok:[1,2]},
    {id:"err-doesq",nom:"en Marc",
     enun:"Fes la pregunta i la resposta curta per a «Ms Malo knows about Maren's secret.»",
     linies:[
      "1. «Know» és un stative verb, així que la pregunta va en Present Simple.",
      "2. Amb «Ms Malo» (she), cridem l'ajudant «Does».",
      "3. Does Ms Malo knows about Maren's secret?",
      "4. Yes, she does."
     ],
     mal:2,
     per:[
      "A la pregunta amb «Does», el verb perd la -s: «Does Ms Malo know…?»",
      "Hauria de començar amb «Is Ms Malo knowing…?»",
      "La resposta curta hauria de ser «Yes, she knows.»"
     ],
     t:"tria",q:"Quina pregunta està ben formada?",
     op:["Does Ms Malo knows about Maren's secret?","Is Ms Malo knowing about Maren's secret?","Does Ms Malo know about Maren's secret?"],r:2,
     pista:"Mira la -s del verb «know» darrere de «Does».",
     pistaR:"La S ja ha saltat a «Does», així que «know» va sense -s.",
     llibreta:[
      "1. «Know» és stative → Present Simple.",
      "2. Amb «she» cridem «Does» davant del subjecte.",
      "3. <b>Does Ms Malo know about Maren's secret?</b>",
      "4. Yes, she does."
     ],ok:[2]},
    {id:"err-photo",nom:"la Laia",
     enun:"Descriu una foto del Carnaval de Venècia.",
     linies:[
      "1. This picture shows some people at the Venice Carnival.",
      "2. They dance in the street and wear beautiful costumes.",
      "3. A tall woman is sitting near some gondolas.",
      "4. Everybody looks very friendly."
     ],
     mal:1,
     per:[
      "Per descriure què fan les persones en una foto s'ha d'usar Present Continuous: «They are dancing… and wearing»",
      "No es pot començar amb «This picture shows…»",
      "«Sitting» s'ha d'escriure amb una sola t: «siting»"
     ],
     t:"tria",q:"Com descrius bé què estan fent a la foto?",
     op:["They dance in the street and wear beautiful costumes.","They are dancing in the street and they are wearing beautiful costumes.","They dancing in the street and wearing costumes."],r:1,
     pista:"A les fotos expliquem què està passant en aquell instant!",
     pistaR:"Al descriure una foto, accions en Present Continuous: are dancing / are wearing.",
     llibreta:[
      "1. This picture shows some people at the Venice Carnival.",
      "2. <b>They are dancing in the street and they are wearing beautiful costumes.</b>",
      "3. A tall woman is sitting near some gondolas.",
      "4. Everybody looks very friendly."
     ],ok:[1]}
   ],
   final:"Si ja caçes aquests 6 errors a la primera, esquivaràs les trampes preferides de l'examen!"},

  {id:"contraris1",grup:"🎭 Vocabulary",tipus:"parelles",ic:"↔️",titol:"Opposites (per fora)",sub:"Les parelles d'Adjectives 1",col:"#ffedd5",
   enunciat:"↔️ Uneix cada adjectiu d'aspecte amb el seu contrari",
   instr:"Toca un adjectiu a l'esquerra i després el seu contrari a la dreta.",
   pars:[["tall","short"],["fat","thin"],["curly","straight"],["dark","light"],["young","old"],["beautiful","ugly"],["wide","narrow"]],
   final:"Aprèn els adjectius en PARELLES, com els mitjons! I vigila: short també és el contrari de long."},

  {id:"personalitat",grup:"🎭 Vocabulary",tipus:"parelles",ic:"🦸",titol:"Com és per dins?",sub:"Adjectives 2: significats i parelles amagades",col:"#d1fae5",
   enunciat:"🦸 Uneix cada adjectiu de personalitat amb el seu significat",
   instr:"Toca un adjectiu anglès a l'esquerra i la seva traducció a la dreta.",
   pars:[["hard-working","treballador (↔ lazy)"],["outgoing","extravertit (↔ shy)"],["strong","fort (↔ weak)"],["funny","que fa riure"],["fun-loving","li agrada divertir-se"],["easy-going","tranquil, que no s'enfada"],["brave","valent"]],
   final:"Tres parelles amagades: hard-working↔lazy, outgoing↔shy, strong↔weak. I funny ≠ fun-loving!"},

  {id:"generes-traidors",grup:"🎭 Vocabulary",tipus:"parelles",ic:"🎬",titol:"Gèneres traïdors i claus",sub:"Els gèneres que no s'assemblen al català",col:"#f3e8ff",
   enunciat:"🎬 Uneix cada gènere amb el tipus d'història",
   instr:"Toca un gènere a l'esquerra i la seva descripció a la dreta.",
   pars:[["horror","de terror (fa por)"],["crime","policíac, de crims"],["western","de l'oest, de vaquers"],["animated","d'animació (dibuixos)"],["biography","vida d'una persona real"],["science-fiction","futur, espai o robots"],["romance","romàntic, d'amor"]],
   final:"Quatre gèneres traïdors: horror = terror, crime = policíac, romance = romàntic, western = de l'oest."},

  {id:"passos-reading",grup:"🎯 Exam skills",tipus:"ordena",ic:"📄",titol:"Passos del Reading",sub:"Com resoldre avisos i missatges curts",col:"#e0e7ff",
   enunciat:"📄 Ordena els 4 passos per fer un Reading d'avisos curts",
   instr:"Toca els passos en ordre, <b>del primer a l'últim</b>.",
   items:[
    ["1. Llegeix el text","Pregunta't qui l'escriu i per a què","#e0f2fe"],
    ["2. Llegeix A, B i C","Totes tres opcions, sense pressa","#fef3c7"],
    ["3. Descarta les falses","Fora les que diuen coses que el text NO diu (encara que copiïn paraules)","#fee2e2"],
    ["4. Tria la bona","La que diu la mateixa idea amb altres paraules (at least 500 = over 499)","#dcfce7"]
   ],
   final:"Mateixa idea, paraules diferents — i ull amb els distractors que canvien dies o hores!"},

  {id:"passos-speaking",grup:"🎯 Exam skills",tipus:"ordena",ic:"📸",titol:"Descriure una foto",sub:"Primer el MARC, després el ZOOM",col:"#fce7f3",
   enunciat:"📸 Ordena els 4 passos per descriure una foto en anglès",
   instr:"Toca els blocs en ordre, <b>del primer a l'últim</b>.",
   items:[
    ["1. MARC (frase general)","This picture shows… / In this picture, we can see…","#e0f2fe"],
    ["2. QUÈ FAN","They are dancing. (sempre Present Continuous!)","#dcfce7"],
    ["3. ON ho fan","They are dancing in the street.","#ffedd5"],
    ["4. QUÈ PORTEN","They are wearing beautiful costumes.","#f3e8ff"]
   ],
   final:"Primer el MARC (This picture shows…), després el ZOOM (qui, què fa, on, què porta)."}
 ]
};

const T=[
 {id:"forma",frases:"fr-forma",ic:"🧱",col:"#be123c",titol:"1 · Com es forma el Present Continuous",font:"Resum sec. 1 · Llibre pàg. 34",
  idea:"Present Continuous = am / is / are + verb acabat en -ing.",
  pts:[
   "El <b>Present Continuous</b> va sempre en dues peces: primer el verb <b>to be</b> (<b>am, is, are</b>) i després el verb principal amb la cua <b>-ing</b>.",
   "<b>Affirmative (+)</b>: <b>I am wearing</b> (<i>I'm wearing</i>) · <b>He / She / It is wearing</b> (<i>he's wearing</i>) · <b>We / You / They are wearing</b> (<i>we're wearing</i>).",
   "<b>Negative (−)</b>: <b>I am not wearing</b> (<i>I'm not wearing</i>) · <b>He / She / It isn't wearing</b> · <b>We / You / They aren't wearing</b>.",
   "<b>Interrogative (?)</b>: <b>Am I wearing…?</b> · <b>Is he / she / it wearing…?</b> · <b>Are we / you / they wearing…?</b>",
   "<b>Amb partícula</b> (<i>what, where, why…</i>): partícula + <b>am/is/are</b> + subjecte + <b>verb-ing</b> → <b>What is he doing this week?</b>",
   "<b>Short answers</b> (respostes curtes, sense repetir el verb): <b>Yes, I am. / No, I'm not.</b> · <b>Yes, he is. / No, he isn't.</b> · <b>Yes, they are. / No, they aren't.</b>",
   "Exemples del llibre: <b>I am wearing a beautiful costume right now.</b> · <b>Mike isn't looking for a costume at the moment.</b> · <b>Are they watching the show now?</b>"
  ],
  truc:"Dues peces, com un Lego: TO BE + -ING. Si en falta una, la torre cau.",
  compte:"A la resposta curta no hi va el verb amb -ing: «Yes, I am.» (no «Yes, I am wearing»). I mai et deixis el to be: «She reading» ✗ → «She is reading» ✓.",
  fc:[
   ["Com es forma el Present Continuous?","am / is / are + verb-ing"],
   ["Quina és la negativa de «He is wearing a mask»?","He isn't wearing a mask. (He is not wearing)"],
   ["Com passes a pregunta «They are watching the show»?","Are they watching the show?"],
   ["Resposta curta negativa a «Is Mike looking for a costume?»","No, he isn't."],
   ["Com es fa una pregunta amb partícula (What / Where)?","partícula + am/is/are + subjecte + verb-ing (What is he doing?)"],
   ["Està bé dir «Yes, I am wearing» com a resposta curta?","No! Sense -ing: Yes, I am."]
  ],
  q:[
   ["Quines dues peces formen el Present Continuous?",["do / does + verb","am / is / are + verb-ing","have / has + verb"],1,"El Present Continuous són dues peces com un Lego: to be (am/is/are) + verb-ing."],
   ["Quina frase està ben escrita en Present Continuous?",["She reading a book now.","She is reading a book now.","She are reading a book now."],1,"No et deixis el to be, i amb she és is: She is reading."],
   ["Passa a negativa: <b>They are watching the show.</b>",["They don't watching the show.","They isn't watching the show.","They aren't watching the show."],2,"Amb they, la negativa del Continuous és aren't + verb-ing."],
   ["Respon amb resposta curta negativa: <b>Is Mike looking for a costume?</b>",["No, he isn't.","No, he isn't looking.","No, he doesn't."],0,"A la short answer NO s'hi posa el verb en -ing i es repeteix el to be: No, he isn't."],
   ["Quina resposta curta afirmativa és correcta a <b>Are you reading?</b>",["Yes, I am reading.","Yes, I do.","Yes, I am."],2,"Short answer = resposta curta, sense repetir el verb: Yes, I am."],
   ["Quin és l'ordre correcte d'una pregunta amb partícula en Continuous?",["What he is doing this week?","What is he doing this week?","What does he doing this week?"],1,"Partícula + am/is/are + subjecte + verb-ing: What is he doing this week?"],
   ["Completa: <b>Mike ___ looking for a costume at the moment.</b>",["doesn't","aren't","isn't"],2,"Mike (he) en negativa de Present Continuous: isn't looking."],
   ["Completa: <b>___ they watching the show now?</b>",["Are","Do","Is"],0,"They + watching (-ing) → pregunta amb Are."],
   ["Quina és la forma contreta correcta de <b>I am not wearing</b>?",["I amn't wearing","I'm not wearing","I isn't wearing"],1,"La forma contreta d'I am not és I'm not wearing."],
   ["Què vol dir <b>short answer</b>?",["Una pregunta que no porta partícula interrogativa","Una resposta llarga que repeteix tot el verb amb -ing","Una resposta curta sense repetir el verb"],2,"Short answer = resposta curta, sense repetir el verb (Yes, I am. / No, he isn't.)."]
  ]},

 {id:"spelling",frases:"fr-spelling",ic:"✍️",col:"#d97706",titol:"2 · Spelling rules i pronunciació del -ing",font:"Resum sec. 2 · Llibre pàg. 34-35",
  idea:"La majoria de verbs només afegeixen -ing, però n'hi ha uns quants que canvien una mica abans.",
  pts:[
   "<b>La majoria (+ ing)</b>: afegeixes la cua i prou → <b>wear → wearing</b> · <b>listen → listening</b> · <b>play → playing</b>.",
   "<b>Acaba en -y (la y es queda)</b>: no canvies res, només + -ing → <b>copy → copying</b> · <b>study → studying</b>.",
   "<b>Acaba en -e muda (treu la e)</b>: la e desapareix abans de -ing → <b>write → writing</b> · <b>dance → dancing</b> · <b>make → making</b> · <b>take → taking</b>.",
   "<b>Acaba en -ie (ie → y)</b>: les dues lletres es converteixen en y → <b>lie → lying</b> · <b>die → dying</b>.",
   "<b>Consonant + vocal + consonant (síl·laba curta)</b>: dobles l'última consonant + -ing → <b>stop → stopping</b> · <b>sit → sitting</b> · <b>swim → swimming</b>.",
   "Quatre «caps de família» del llibre per recordar totes les regles: <b>copy, stop, write, lie</b>.",
   "<b>Pronunciació /ŋ/</b> (pàg. 35): el final <b>-ing</b> sona nasal, com el final de la paraula catalana «sang». La g gairebé no se sent (<b>wearing, dancing, listening</b>)."
  ],
  truc:"La Y es queda, la E se'n va, IE es fa Y, i la consonant curta es dobla.",
  compte:"lie → lying (no «lieing»). write → writing, amb una sola t (no «writting»).",
  fc:[
   ["Quina és la forma -ing de copy i study?","copying · studying (la y es queda)"],
   ["Quina és la forma -ing de write, dance i make?","writing · dancing · making (treus la e muda)"],
   ["Quina és la forma -ing de lie i die?","lying · dying (ie → y)"],
   ["Quina és la forma -ing de stop, sit i swim?","stopping · sitting · swimming (dobla consonant)"],
   ["Quin error típic cal evitar amb write?","Escriure «writting» amb dues t: és writing (una sola t)."],
   ["Com es pronuncia el final -ing?","/ŋ/, so nasal com el final de «sang» (la g gairebé no se sent)."]
  ],
  q:[
   ["Quina és la forma -ing correcta de <b>lie</b>?",["lieing","lying","liing"],1,"Acabat en -ie: ie es converteix en y → lying."],
   ["Quina és la forma -ing correcta de <b>write</b>?",["writing","writeing","writting"],0,"Write perd la e muda i manté una sola t: writing."],
   ["Quina és la forma -ing correcta de <b>copy</b>?",["coping","copiing","copying"],2,"Quan acaba en -y, la y es queda i s'hi afegeix -ing: copying."],
   ["Quina és la forma -ing correcta de <b>stop</b>?",["stoping","stopping","stopeing"],1,"Síl·laba curta (consonant-vocal-consonant): dobla la p → stopping."],
   ["Quina és la forma -ing correcta de <b>make</b>?",["makeing","makking","making"],2,"Acabat en -e muda: treus la e → making."],
   ["Quina és la forma -ing correcta de <b>sit</b>?",["sitting","siting","siteing"],0,"Síl·laba curta (c-v-c): dobla la t → sitting."],
   ["Quina és la forma -ing correcta de <b>dance</b>?",["danceing","dancing","danccing"],1,"Dance acaba en -e muda: la treus → dancing."],
   ["Quina és la forma -ing correcta de <b>swim</b>?",["swiming","swimeing","swimming"],2,"Síl·laba curta (c-v-c): dobla la m → swimming."],
   ["Quina llista té TOTES tres formes -ing ben escrites?",["copying, writting, lying","copying, writing, lying","copiing, writing, lieing"],1,"copy → copying (y es queda), write → writing (una t), lie → lying (ie→y)."],
   ["Com sona el final <b>-ing</b> (/ŋ/) a <b>wearing, dancing, listening</b>?",["Amb una g molt forta marcada al final","Com una j castellana ben marcada","Nasal, com el final de «sang»"],2,"El so /ŋ/ és nasal com el final de «sang», i la g gairebé no se sent."]
  ]},

 {id:"usos",frases:"fr-forma",ic:"📸",col:"#e11d48",titol:"3 · Per a què serveix el Present Continuous",font:"Resum sec. 3 · Llibre pàg. 34-35 i apunts",
  idea:"Fem servir el Present Continuous per a coses que estan passant ara mateix o aquests dies.",
  pts:[
   "<b>1. Accions que passen ara mateix</b> (mentre parles): <b>A woman in a white mask is sitting near some gondolas at the Venice Carnival right now.</b> · <b>I am wearing a beautiful costume right now.</b>",
   "<b>2. Coses temporals, d'aquests dies</b> (que duren poc, no de sempre): <b>What is he doing this week?</b>",
   "<b>3. Descriure una foto</b> (expliques què fa cada persona): <b>This picture shows some women and they're dancing.</b>",
   "<b>Key words</b> (paraules pista) del llibre: <b>now</b> (ara) · <b>right now</b> (ara mateix) · <b>at the moment</b> (en aquest moment) · <b>this week</b> (aquesta setmana).",
   "<b>Afegit dels apunts de l'institut</b>: <b>Look!</b> (mira!) i <b>Listen!</b> (escolta!) també avisen que una acció passa davant teu ara mateix.",
   "Exemple dels apunts: <b>Listen! Biel is playing the guitar in the music classroom right now.</b>"
  ],
  truc:"Si en català hi pots posar «ara mateix» i té sentit, és Continuous (però vigila els verbs del cor i del cap!).",
  compte:"No facis servir Present Simple quan veus Look! o Listen! (ni per descriure què fa algú en una foto).",
  fc:[
   ["Els tres usos del Present Continuous?","Ara mateix · coses temporals (aquests dies) · descriure una foto."],
   ["Quatre key words del llibre per al Continuous?","now · right now · at the moment · this week"],
   ["Quines dues key words afegeixen els apunts del profe?","Look! i Listen!"],
   ["Què vol dir que una acció és «temporal»?","Que dura poc, només uns dies (com «this week»)."],
   ["Tradueix: «Ara mateix estic llegint un còmic.»","I am reading a comic right now. (I'm reading a comic right now.)"],
   ["Quin temps verbal fas servir per descriure què fa la gent en una foto?","Present Continuous (This picture shows some women and they're dancing.)."]
  ],
  q:[
   ["Quin d'aquests NO és un ús del Present Continuous?",["Accions que passen ara mateix","Rutines que fas cada dissabte","Coses temporals d'aquesta setmana"],1,"Les rutines de cada dissabte van en Present Simple, no en Continuous."],
   ["<b>Listen!</b> Biel ___ the guitar in the music classroom right now.",["plays","play","is playing"],2,"Listen! i right now avisen que passa ara mateix → Present Continuous: is playing."],
   ["<b>Look!</b> The children ___ to the music.",["are dancing","dance","dances"],0,"Look! indica una acció en directe → are dancing."],
   ["Quina d'aquestes paraules pista indica una acció <b>temporal</b> (d'aquests dies)?",["on Mondays","this week","always"],1,"This week indica una situació temporal → Present Continuous."],
   ["Quines dues pistes surten als apunts de l'institut per al Present Continuous?",["often i usually","always i every day","Look! i Listen!"],2,"Look! i Listen! criden l'atenció sobre una cosa que està passant davant teu."],
   ["Quina traducció és correcta per a «Ara mateix estic llegint un còmic»?",["I read a comic right now.","I am reading a comic right now.","I reading a comic right now."],1,"Ara mateix → Present Continuous amb les dues peces: I am reading."],
   ["Què són les <b>key words</b>?",["Paraules pista que t'avisen de quin temps toca","Les respostes curtes que no porten cap verb al final","Els adjectius que descriuen la personalitat d'una persona"],0,"Key words = paraules pista (now, at the moment, often, usually…)."],
   ["Quina frase descriu bé una foto del Carnaval?",["This picture shows some women and they dance.","This picture shows some women and they're dancing.","This picture shows some women and they dancing."],1,"Per descriure què fan a la foto, Present Continuous complet: they're dancing."],
   ["«What is he doing <b>this week</b>?» Quin ús del Continuous és?",["Una rutina que es repeteix sempre cada setmana","Un stative verb de sentiment o pensament","Una acció temporal d'aquests dies"],2,"This week expressa una cosa temporal, no de sempre."],
   ["Si en català pots afegir «ara mateix» a una acció física i té sentit, quin temps toca?",["Present Continuous","Present Simple habitual","No es pot usar cap present"],0,"Si passa ara mateix (i no és un stative verb), toca Present Continuous."]
  ]},

 {id:"simple",frases:"fr-simple",ic:"🔁",col:"#15803d",titol:"4 · El Present Simple: el present de sempre",font:"Resum sec. 4 · Llibre pàg. 38 i apunts",
  idea:"El Present Simple serveix per a rutines, hàbits i coses que són veritat sempre.",
  pts:[
   "El <b>Present Simple</b> explica el teu horari habitual: rutines, hàbits i coses que passen sovint o sempre (<b>I play hockey on Saturdays.</b>).",
   "<b>Affirmative (+)</b>: <b>I / You / We / They play</b> · <b>He / She / It plays</b> (afegeix <b>-s</b>!).",
   "<b>Negative (−)</b>: <b>I / You / We / They don't play</b> · <b>He / She / It doesn't play</b> (sense -s al verb!).",
   "<b>Interrogative (?)</b>: <b>Do I / you / we / they play?</b> · <b>Does he / she / it play?</b> (sense -s al verb!).",
   "<b>Short answers</b>: <b>Yes, I do. / No, I don't.</b> · <b>Yes, she does. / No, she doesn't.</b>",
   "Exemple del llibre: <b>They often read biographies.</b> (<i>Sovint llegeixen biografies.</i>)",
   "<b>Key words</b> del llibre: <b>often</b> (sovint) · <b>usually</b> (normalment). Dels apunts: <b>always</b> (sempre) · <b>every day</b> (cada dia) · <b>on Mondays</b> (els dilluns)."
  ],
  truc:"He, she, it: la S a la cua (she reads). A la negativa i a la pregunta, la S salta a DOES (Does she read?).",
  compte:"Amb he/she/it, la -s només va a l'afirmativa. «He doesn't plays» ✗ → «He doesn't play» ✓.",
  fc:[
   ["Per a què serveix el Present Simple?","Per a rutines, hàbits i coses que són veritat sempre."],
   ["Quins són els ajudants del Present Simple?","do / does (i don't / doesn't a la negativa)."],
   ["Passa a negativa: «Maren works in a dream shop.»","Maren doesn't work in a dream shop."],
   ["Passa a pregunta: «Maren works in a dream shop.»","Does Maren work in a dream shop?"],
   ["Quatre key words del Present Simple?","often · usually · always · every day (i on Mondays)"],
   ["On va la -s amb he/she/it en Present Simple?","Només a l'afirmativa (plays). A negativa i pregunta salta a does/doesn't!"]
  ],
  q:[
   ["Maren usually ___ in her family's dream shop.",["work","works","working"],1,"Usually = Present Simple; Maren (she) porta -s a l'afirmativa: works."],
   ["Quina negativa és correcta per a <b>He plays hockey</b>?",["He doesn't plays hockey.","He don't play hockey.","He doesn't play hockey."],2,"Amb he, la negativa és doesn't i el verb queda sense -s: doesn't play."],
   ["My friends and I often ___ books after school.",["discuss","discusses","discussing"],0,"My friends and I = we → en Present Simple va sense -s: discuss."],
   ["Passa a pregunta: <b>Maren works in a dream shop.</b>",["Does Maren works in a dream shop?","Does Maren work in a dream shop?","Do Maren work in a dream shop?"],1,"Amb she la pregunta és amb Does i el verb perd la -s: Does Maren work…?"],
   ["Respon amb resposta curta negativa: <b>Does she play hockey?</b>",["No, she don't.","No, she isn't.","No, she doesn't."],2,"La pregunta comença per Does → No, she doesn't."],
   ["Quina d'aquestes és una key word del Present Simple?",["usually","at the moment","right now"],0,"Often, usually, always, every day i on Mondays són pistes del Simple."],
   ["We usually ___ TV at Grandma's house.",["doesn't watch","don't watch","aren't watching"],1,"Usually = Present Simple; amb we la negativa és don't watch."],
   ["She always ___ on Sundays.",["cooks","cook","is cooking"],0,"Always + on Sundays = rutina → Present Simple; amb she porta -s: cooks."],
   ["Quina frase té un error de tercera persona?",["She reads every day.","He doesn't plays football.","Does he play on Mondays?"],1,"«He doesn't plays» és incorrecta: la -s ja és a doesn't, el verb va sense -s."],
   ["Per a què serveixen <b>do</b> i <b>does</b> al Present Simple?",["Per fer negatives i preguntes","Per formar l'afirmativa de tots els verbs","Per descriure fotos del Carnaval"],0,"Do / does són els ajudants del Present Simple per a negatives i preguntes."]
  ]},

 {id:"tria",frases:"fr-tria",ic:"⏱️",col:"#0284c7",titol:"5 · Simple o Continuous? Saber triar",font:"Resum sec. 5 · Llibre pàg. 38",
  idea:"Simple = ho faig sovint o sempre. Continuous = ho estic fent ara.",
  pts:[
   "La mateixa acció pot anar en un temps o en l'altre segons <b>quan</b> passa: llegir sovint és <b>Simple</b>, llegir ara mateix és <b>Continuous</b>.",
   "<b>Present Simple</b>: <i>quan</i> → sovint, sempre (rutina) · <i>forma</i> → verb (+s), don't/doesn't, do/does · <i>pistes</i> → <b>often, usually, always, every day</b>.",
   "<b>Present Continuous</b>: <i>quan</i> → ara, aquests dies · <i>forma</i> → am/is/are + verb-ing · <i>pistes</i> → <b>now, right now, at the moment, this week, Look!, Listen!</b>",
   "Exemples del llibre: <b>They often read biographies.</b> (Simple) ↔ <b>She is reading a science-fiction story at the moment.</b> (Continuous).",
   "<b>Tots dos temps junts</b> (llibre, ex. 10): <b>Most people put this item on their floor, but the street boy and the princess are travelling on it at the moment.</b>",
   "Altre exemple del llibre: <b>People don't usually communicate with birds, but this bird is special.</b>",
   "Comprova: <b>Look! The dog is eating my homework.</b> (ara) ↔ <b>My mum reads the newspaper every morning.</b> (rutina)."
  ],
  truc:"Continuous = EN DIRECTE (ara). Simple = la RUTINA (sempre, sovint).",
  compte:"Llegeix tota la frase abans de conjugar: en un mateix text (com el de diumenge a l'examen!) s'alternen frases de rutina i frases d'ara mateix.",
  fc:[
   ["Present Simple = ? / Present Continuous = ?","Simple = la RUTINA (sempre, sovint) · Continuous = EN DIRECTE (ara)."],
   ["Look! The dog (eats / is eating) my homework.","is eating (Look! = ara mateix)."],
   ["My mum (reads / is reading) the newspaper every morning.","reads (every morning = rutina; she → -s)."],
   ["Quina forma fa servir el Present Simple vs el Continuous?","Simple: verb (+s) / don't-doesn't / do-does · Continuous: am/is/are + -ing."],
   ["Completa: «My grandmother ___ (make) pancakes right now. She always ___ (cook) on Sundays.»","is making · cooks"],
   ["Quin temps va amb «at the moment» i quin amb «often»?","at the moment → Continuous · often → Simple."]
  ],
  q:[
   ["<b>Look!</b> The dog ___ my homework.",["eats","is eating","eat"],1,"Look! vol dir en directe (ara) → Present Continuous: is eating."],
   ["My mum ___ the newspaper <b>every morning</b>.",["is reading","read","reads"],2,"Every morning = rutina → Present Simple; my mum (she) → reads."],
   ["My grandmother ___ pancakes in the kitchen <b>right now</b>.",["is making","makes","is makeing"],0,"Right now = ara mateix → Present Continuous; make perd la e → is making."],
   ["My brother ___ her <b>at the moment</b> — he is playing video games!",["doesn't help","isn't helping","not helping"],1,"At the moment = ara → Present Continuous negatiu: isn't helping."],
   ["<b>Most people</b> ___ this item on their floor, <b>but</b> they ___ on it at the moment.",["are putting / travel","put / are travelling","puts / travelling"],1,"Hàbit general → put (Simple); at the moment → are travelling (Continuous)."],
   ["<b>Every year</b> my family ___ to the Sitges Film Festival in October.",["is coming","come","comes"],2,"Every year = rutina → Present Simple; my family (singular) → comes."],
   ["<b>Right now</b> Pau ___ a horror film.",["watches","is watching","watching"],1,"Right now → Present Continuous: is watching."],
   ["Quina parella de pistes és <b>una de Simple i una de Continuous</b>?",["often i usually","now i at the moment","usually i right now"],2,"Usually és de Present Simple (rutina) i right now és de Present Continuous (ara)."],
   ["She ___ a science-fiction story <b>at the moment</b>.",["is reading","reads","reading"],0,"At the moment → Present Continuous: is reading."],
   ["«I usually wear a mask, but this week I'm wearing a hat.» Què porta <b>aquesta setmana</b>?",["Una màscara","Un barret","Res"],1,"This week + am wearing expressa el que passa ara/aquests dies: un barret."]
  ]},

 {id:"stative",frases:"fr-stative",ic:"❤️",col:"#9333ea",titol:"6 · Stative verbs: els verbs que no es mouen",font:"Resum sec. 6 · Llibre pàg. 38",
  idea:"Els verbs de sentiments i pensaments (stative verbs) normalment no van en Continuous, encara que parlis d'ara.",
  pts:[
   "Estimar, saber o entendre no són accions que facis amb el cos: són <b>estats</b>, coses que «estan» dins teu. Per això l'anglès no els posa en <b>-ing</b>.",
   "<b>COR (sentiments)</b>: <b>love</b> (estimar, encantar) · <b>like</b> (agradar) · <b>prefer</b> (preferir). Exemples: <b>She loves this story.</b> · <b>Maren doesn't like Ms Malo.</b>",
   "<b>CAP (pensaments)</b>: <b>know</b> (saber, conèixer) · <b>understand</b> (entendre). Exemple: <b>I understand the book now.</b>",
   "<b>DESIG</b>: <b>want</b> (voler). Exemple: <b>Lyra wants to find her friend.</b>",
   "<b>La trampa preferida dels exàmens</b>: posar <b>now</b> davant d'un stative verb. Encara que digui <i>now</i>, el verb continua en <b>Present Simple</b>!",
   "Sabies que…? L'eslògan «I'm lovin' it» (2003) trenca la regla expressament per cridar l'atenció; a l'examen, <b>love</b> va sempre sense -ing."
  ],
  truc:"Els verbs del COR i del CAP (love, like, prefer, want · know, understand) no fan -ing: estan quiets.",
  compte:"«I am understanding» ✗ → «I understand» ✓, encara que digui now. «I am knowing the answer» ✗ → «I know the answer» ✓. «I'm wanting a pizza» ✗ → «I want a pizza» ✓.",
  fc:[
   ["Què és un stative verb?","Un verb de sentiment, pensament o desig que no va amb -ing."],
   ["Els tres stative verbs del COR del tema?","love · like · prefer"],
   ["Els dos stative verbs del CAP del tema?","know · understand"],
   ["Quin stative verb expressa un desig?","want (Lyra wants to find her friend.)"],
   ["Corregeix: «I am understanding the book now.»","I understand the book now."],
   ["Corregeix: «She is knowing the answer.»","She knows the answer."]
  ],
  q:[
   ["Quina frase és correcta?",["I am understanding the book now.","I understand the book now.","I understanding the book now."],1,"Understand és un stative verb (del cap): no va en -ing ni amb now."],
   ["Quin grup conté NOMÉS <b>stative verbs</b> del tema?",["love, know, want","dance, like, read","sit, prefer, write"],0,"Love (cor), know (cap) i want (desig) són stative verbs."],
   ["Completa: <b>I ___ Sundays at Grandma's house.</b>",["am loving","love","loving"],1,"Love és stative verb: mai «am loving» a l'examen!"],
   ["Completa: <b>Lyra ___ to find her friend.</b>",["is wanting","want","wants"],2,"Want és stative verb → Present Simple; amb Lyra (she) → wants."],
   ["Completa: <b>Maren ___ Ms Malo.</b>",["isn't liking","doesn't like","don't like"],1,"Like és stative verb → Present Simple negatiu amb she: doesn't like."],
   ["Corregeix: <b>She is knowing the answer.</b>",["She knows the answer.","She know the answer.","She does knowing the answer."],0,"Know és stative verb (del cap) → Present Simple: She knows."],
   ["Per què «I'm wanting a pizza» és incorrecta?",["Perquè falta escriure la paraula pista now al final","Perquè want és un stative verb i no va en -ing","Perquè pizza és un nom plural que no porta article"],1,"Voler alguna cosa (want) és un estat: I want a pizza."],
   ["Troba l'<b>stative verb</b> en aquesta frase de la Júlia: «I'm sitting here and I prefer comedies.»",["sitting","here","prefer"],2,"Prefer és un verb del cor (stative); sit és una acció que sí va en -ing."],
   ["<b>True or False?</b> «I am understanding the book now.» és anglès correcte.",["True, perquè porta la pista now al final","False (understand és stative verb)","True, perquè té el verb to be i el -ing"],1,"És falsa! Understand és stative verb: correcta = I understand the book now."],
   ["A l'examen, si veus <b>now</b> i el verb <b>know</b>, què fas?",["Poses Present Continuous perquè sempre mana el now","Poses Present Simple perquè know és stative","Deixes el verb en infinitiu amb to davant"],1,"Sempre mana l'stative verb: know va en Present Simple encara que hi hagi now."]
  ]},

 {id:"preguntes",frases:"fr-preguntes",ic:"❓",col:"#4f46e5",titol:"7 · Fer preguntes amb els dos presents",font:"Resum sec. 7 · Llibre pàg. 39",
  idea:"Continuous: am/is/are va davant del subjecte. Simple: do/does va davant del subjecte.",
  pts:[
   "<b>Fórmula Continuous</b>: (partícula) + <b>am / is / are</b> + subjecte + <b>verb-ing</b> … ?",
   "<b>Fórmula Simple</b>: (partícula) + <b>do / does</b> + subjecte + <b>verb</b> (sense -s!) … ?",
   "<b>Els 4 passos</b>: 1) Mira la pista (<i>at the moment? often?</i>) → 2) Ara → <b>am/is/are</b> · Sempre (o stative) → <b>do/does</b> → 3) Posa'l davant del subjecte → 4) Verb amb -ing (ara) o sense res (sempre).",
   "Ex. 13 (blog de la Isabella): <b>What is Isabella reading at the moment?</b> → <i>She's reading The Nightmare Thief.</i>",
   "<b>Where do Maren and her family work?</b> → <i>They work in a dream shop in Rockpool Bay.</i>",
   "<b>Are Maren and her sister working together right now?</b> → <i>No, they aren't.</i>",
   "<b>Does Ms Malo know about Maren's secret?</b> → <i>Yes, she does.</i> (<b>know</b> és stative → <b>does</b>!) · <b>How does Maren feel about Ms Malo?</b> → <i>She doesn't like her.</i>"
  ],
  truc:"Pregunta en Continuous: comença pel TO BE. Pregunta en Simple: crida DO o DOES.",
  compte:"«Does she reads?» ✗ → «Does she read?» ✓. I no t'oblidis de l'auxiliar: «How many films Júlia's family usually see?» ✗ → falta does!",
  fc:[
   ["Ordre d'una pregunta en Present Continuous?","(partícula) + am / is / are + subjecte + verb-ing … ?"],
   ["Ordre d'una pregunta en Present Simple?","(partícula) + do / does + subjecte + verb … ?"],
   ["Fes la pregunta: what / Isabella / read / at the moment","What is Isabella reading at the moment?"],
   ["Fes la pregunta: where / Maren and her family / work","Where do Maren and her family work?"],
   ["Fes la pregunta: Ms Malo / know / about Maren's secret","Does Ms Malo know about Maren's secret?"],
   ["Fes la pregunta: how many films / Júlia's family / usually / see","How many films does Júlia's family usually see?"]
  ],
  q:[
   ["Fes la pregunta: <b>what / Isabella / read / at the moment</b>",["What does Isabella read at the moment?","What is Isabella reading at the moment?","What Isabella is reading at the moment?"],1,"At the moment → Continuous: What + is + Isabella + reading?"],
   ["Fes la pregunta: <b>where / Maren and her family / work</b>",["Where do Maren and her family work?","Where does Maren and her family work?","Where are Maren and her family working?"],0,"Rutina + plural (they) → Where do Maren and her family work?"],
   ["Fes la pregunta: <b>Maren and her sister / work together / right now</b>",["Do Maren and her sister work together right now?","Is Maren and her sister working together right now?","Are Maren and her sister working together right now?"],2,"Right now + plural (they) → Are Maren and her sister working together right now?"],
   ["Fes la pregunta: <b>Ms Malo / know / about Maren's secret</b>",["Is Ms Malo knowing about Maren's secret?","Does Ms Malo know about Maren's secret?","Does Ms Malo knows about Maren's secret?"],1,"Know és stative → Does + subjecte + verb sense -s: Does Ms Malo know…?"],
   ["Fes la pregunta: <b>how / Maren / feel / about Ms Malo</b>",["How does Maren feel about Ms Malo?","How does Maren feels about Ms Malo?","How do Maren feel about Ms Malo?"],0,"Amb she → does + verb sense -s (feel)."],
   ["Fes la pregunta: <b>what / Pau / watch / right now</b>",["What does Pau watch right now?","What is Pau watching right now?","What Pau watching right now?"],1,"Right now → Continuous: What is Pau watching right now?"],
   ["Fes la pregunta: <b>how many films / Júlia's family / usually / see</b>",["How many films Júlia's family usually see?","How many films is Júlia's family usually seeing?","How many films does Júlia's family usually see?"],2,"Usually = rutina; no t'oblidis de l'auxiliar does!"],
   ["Quina pregunta és correcta?",["Does she reads comics?","Does she read comics?","Is she read comics?"],1,"Darrere de Does, el verb perd la -s: Does she read…?"],
   ["Fes la pregunta: <b>where / your dad / work</b>",["Where does your dad work?","Where do your dad work?","Where is your dad work?"],0,"Your dad (he) + rutina → Where does your dad work?"],
   ["Quin és el PRIMER pas per fer una pregunta amb els dos presents?",["Afegir sempre -ing a tots els verbs de la frase","Mirar la pista de temps (at the moment? often?)","Posar sempre l'ajudant do davant del subjecte"],1,"Primer mira la pista de temps (i si el verb és stative) per triar am/is/are o do/does."]
  ]},

 {id:"adj1",frases:"fr-adj1",ic:"🧑",col:"#ea580c",titol:"8 · Adjectives 1: com és per fora",font:"Resum sec. 8 · Llibre pàg. 50",
  idea:"Aquests adjectius descriuen l'aspecte: alçada, cos, cabell, edat i mida.",
  pts:[
   "<b>L'alçada</b>: <b>tall</b> (alt) · <b>short</b> (baix) · <b>medium height</b> (d'alçada mitjana).",
   "<b>El cos</b>: <b>fat</b> (gras) · <b>thin</b> (prim).",
   "<b>El cabell</b>: <b>curly</b> (arrissat) · <b>straight</b> (llis) · <b>long</b> (llarg) · <b>short</b> (curt) · <b>dark</b> (fosc) · <b>light</b> (clar).",
   "<b>L'edat</b>: <b>young</b> (jove) · <b>old</b> (vell, gran).",
   "<b>L'aspecte</b>: <b>beautiful</b> (bonic, preciós) · <b>good-looking</b> (guapo, de bon veure) · <b>ugly</b> (lleig).",
   "<b>La mida i la forma</b>: <b>big</b> (gran) · <b>small</b> (petit) · <b>wide</b> (ample) · <b>narrow</b> (estret).",
   "<b>9 parelles de contraris</b> (Learning to Learn, pàg. 50): <b>tall ↔ short</b>, <b>fat ↔ thin</b>, <b>curly ↔ straight</b>, <b>long ↔ short</b>, <b>dark ↔ light</b>, <b>young ↔ old</b>, <b>beautiful ↔ ugly</b>, <b>big ↔ small</b>, <b>wide ↔ narrow</b>."
  ],
  truc:"Aprèn els adjectius en PARELLES, com els mitjons: tall ↔ short, fat ↔ thin, curly ↔ straight.",
  compte:"short té dos contraris: tall (per a l'alçada: «baix») i long (per al cabell: «curt»). No confonguis short amb thin!",
  fc:[
   ["Quins dos contraris té short?","tall (alçada: baix) i long (cabell: curt)."],
   ["Contrari de fat i de narrow?","thin (prim) · wide (ample)"],
   ["Contrari de curly i de dark?","straight (llis) · light (clar)"],
   ["Contrari de young i de ugly?","old (vell, gran) · beautiful (bonic)"],
   ["Què vol dir medium height?","D'alçada mitjana (ni alt ni baix)."],
   ["Què vol dir good-looking?","Guapo, de bon veure."]
  ],
  q:[
   ["Quin és el contrari de <b>tall</b>?",["thin","short","small"],1,"Tall (alt) ↔ short (baix). No confonguis short amb thin (prim)!"],
   ["Quin és el contrari de <b>fat</b>?",["thin","short","narrow"],0,"Fat (gras) ↔ thin (prim)."],
   ["Quin és el contrari de <b>curly</b>?",["light","short","straight"],2,"Curly (arrissat) ↔ straight (llis)."],
   ["Quin és el contrari de <b>narrow</b>?",["wide","big","long"],0,"Narrow (estret) ↔ wide (ample)."],
   ["Quin és el contrari de <b>dark</b>?",["straight","light","young"],1,"Dark (fosc) ↔ light (clar)."],
   ["Quin és el contrari de <b>young</b>?",["ugly","old","small"],1,"Young (jove) ↔ old (vell, gran)."],
   ["Quin és el contrari de <b>ugly</b>?",["beautiful","thin","light"],0,"Ugly (lleig) ↔ beautiful (bonic, preciós)."],
   ["<b>Short</b> té dos contraris. Quins són?",["thin i small","narrow i young","tall i long"],2,"Tall ↔ short (alçada: baix) i long ↔ short (cabell: curt)."],
   ["Què vol dir <b>medium height</b>?",["d'alçada mitjana","de cabell clar","d'edat mitjana"],0,"Medium height = d'alçada mitjana."],
   ["Quin grup d'adjectius descriu només el <b>cabell</b>?",["tall, fat, young","curly, straight, dark","wide, narrow, ugly"],1,"Curly (arrissat), straight (llis) i dark (fosc) descriuen el cabell."]
  ]},

 {id:"adj2",frases:"fr-adj2",ic:"🦸",col:"#059669",titol:"9 · Adjectives 2: com és per dins",font:"Resum sec. 9 · Llibre pàg. 50",
  idea:"Aquests adjectius descriuen la personalitat i les capacitats d'una persona.",
  pts:[
   "<b>adventurous</b> (aventurer) · <b>athletic</b> (atlètic, esportista) · <b>brave</b> (valent) · <b>clever</b> (llest, intel·ligent) · <b>confident</b> (segur de si mateix) · <b>creative</b> (creatiu).",
   "<b>easy-going</b> (tranquil, que no s'enfada) · <b>friendly</b> (simpàtic, amable) · <b>fun-loving</b> (que li agrada passar-s'ho bé) · <b>funny</b> (divertit, que fa riure) · <b>generous</b> (generós).",
   "<b>hard-working</b> (treballador) · <b>honest</b> (sincer, honest) · <b>kind</b> (bondadós, amable) · <b>lazy</b> (gandul) · <b>nice</b> (agradable, simpàtic).",
   "<b>outgoing</b> (extravertit, sociable) · <b>shy</b> (tímid) · <b>strong</b> (fort) · <b>weak</b> (feble).",
   "<b>Les 3 parelles amagades</b> de la llista 2: <b>hard-working ↔ lazy</b> · <b>outgoing ↔ shy</b> · <b>strong ↔ weak</b>.",
   "Són ideals per descriure personatges: la Maren de <i>The Nightmare Thief</i>, per exemple, és força <b>brave</b>."
  ],
  truc:"Tres parelles amagades a la llista 2: hard-working ↔ lazy, outgoing ↔ shy, strong ↔ weak.",
  compte:"funny és algú que et fa riure; fun-loving és algú a qui li agrada divertir-se. No són el mateix!",
  fc:[
   ["Contrari de shy?","outgoing (extravertit, sociable)"],
   ["Contrari de hard-working?","lazy (gandul)"],
   ["Contrari de strong?","weak (feble)"],
   ["Diferència entre funny i fun-loving?","funny = fa riure · fun-loving = li agrada passar-s'ho bé."],
   ["Què vol dir easy-going?","Tranquil, que no s'enfada."],
   ["Com es diu «valent», «llest» i «segur de si mateix»?","brave · clever · confident"]
  ],
  q:[
   ["Quin és el contrari de <b>shy</b>?",["lazy","outgoing","weak"],1,"Shy (tímid) ↔ outgoing (extravertit, sociable)."],
   ["Quin és el contrari de <b>hard-working</b>?",["lazy","shy","easy-going"],0,"Hard-working (treballador) ↔ lazy (gandul)."],
   ["Quin és el contrari de <b>strong</b>?",["lazy","shy","weak"],2,"Strong (fort) ↔ weak (feble)."],
   ["Quina diferència hi ha entre <b>funny</b> i <b>fun-loving</b>?",["Volen dir exactament el mateix i es poden intercanviar sempre","funny és que fa riure; fun-loving és a qui li agrada divertir-se","funny vol dir molt treballador; fun-loving vol dir que no fa res mai"],1,"Funny = que fa riure (explica acudits); fun-loving = a qui li agrada passar-s'ho bé."],
   ["Què vol dir <b>easy-going</b>?",["tranquil, que no s'enfada","molt esportista i competitiu","que arriba sempre tard a classe"],0,"Easy-going = tranquil, que no s'enfada."],
   ["Què vol dir <b>confident</b>?",["que està molt confós","molt tímid i reservat","segur de si mateix"],2,"Confident = segur de si mateix."],
   ["Com es diu «bondadós, amable» en anglès?",["kind","clever","brave"],0,"Kind = bondadós, amable (clever = llest, brave = valent)."],
   ["Com es diu «sincer» en anglès?",["generous","honest","nice"],1,"Honest = sincer, honest."],
   ["La Maren no té por d'ajudar la seva germana. Quin adjectiu la descriu?",["brave","lazy","weak"],0,"Brave = valent."],
   ["Quines són les tres parelles de contraris amagades a Adjectives 2?",["brave↔clever, kind↔nice, funny↔honest","hard-working↔lazy, outgoing↔shy, strong↔weak","tall↔short, fat↔thin, curly↔straight"],1,"A la llista 2 hi ha 3 parelles amagades: hard-working↔lazy, outgoing↔shy, strong↔weak."]
  ]},

 {id:"genres",frases:"fr-genres",ic:"🎬",col:"#7c3aed",titol:"10 · Film and book genres & Information card",font:"Resum sec. 10 · Llibre pàg. 39 i 50",
  idea:"Els genres són els tipus de pel·lícules i de llibres (de terror, de ciència-ficció, biografies…).",
  pts:[
   "<b>Els que regalen</b> (s'assemblen al català): <b>action</b> (d'acció) · <b>adventure</b> (d'aventures) · <b>biography</b> (biografia) · <b>comedy</b> (comèdia) · <b>comic</b> (còmic) · <b>documentary</b> (documental) · <b>drama</b> (drama) · <b>fantasy</b> (fantasia) · <b>musical</b> (musical) · <b>mystery</b> (de misteri) · <b>poetry</b> (poesia) · <b>science-fiction</b> (ciència-ficció).",
   "<b>Els traïdors</b> (no s'assemblen gens): <b>horror</b> (de terror) · <b>crime</b> (policíac, de crims) · <b>romance</b> (romàntic) · <b>western</b> (de l'oest, de vaquers) · <b>animated</b> (d'animació).",
   "<b>Exemples reals del llibre (pàg. 39)</b>: <i>The Nightmare Thief</i> → <b>fantasy</b> · <i>Steve Jobs</i> (de Walter Isaacson) → <b>biography</b> · <i>Iron Man</i> → <b>comic</b>.",
   "<b>Information card</b> (exercici 16 i Project Skills 2, pàg. 39): la fitxa d'un llibre té <b>cinc camps</b>: <b>Title</b> (títol) · <b>Writer</b> (escriptor/a) · <b>Genre</b> (gènere) · <b>Main character/s</b> (protagonista/es) · <b>About</b> (de què va).",
   "Exemple d'information card: Title: <b>The Nightmare Thief</b> · Writer: <b>Nicole Lesperance</b> · Genre: <b>fantasy</b> · Main character/s: <b>Maren Partridge</b> · About: <i>a family dream shop in Rockpool Bay</i>.",
   "Sabies que…? <b>bookworm</b> (literalment «cuc de llibres») vol dir «rata de biblioteca» (pàg. 38)."
  ],
  truc:"Quatre gèneres traïdors: horror = terror, crime = policíac, romance = romàntic, western = de l'oest.",
  compte:"horror vol dir «de terror» (a scary story), NO vol dir «horrorós» ni «dolent»!",
  fc:[
   ["Com es diu «de terror» i «policíac» en anglès?","horror · crime"],
   ["Què és un western i què és animated?","western = de vaquers (American West) · animated = d'animació (dibuixos)"],
   ["Quin gènere és «The Nightmare Thief», «Steve Jobs» i «Iron Man»?","fantasy · biography · comic"],
   ["Quins són els 5 camps d'una information card?","Title · Writer · Genre · Main character/s · About"],
   ["Què vol dir main character?","El protagonista de la història (ex.: Maren Partridge)."],
   ["Quin gènere és «a story about the future, space or robots»?","science-fiction"]
  ],
  q:[
   ["Què vol dir <b>horror</b> com a gènere?",["Una pel·lícula dolenta o horrorosa","Una pel·lícula o llibre de terror","Una història policíaca"],1,"Horror = de terror (a scary story), no «horrorós»."],
   ["Quin gènere és <b>a story about cowboys in the American West</b>?",["western","crime","adventure"],0,"Western = de l'oest, de vaquers."],
   ["Quin gènere és <b>a film made with drawings or computer images</b>?",["comic","documentary","animated"],2,"Animated = d'animació (feta amb dibuixos o ordinador)."],
   ["Quin gènere és <b>the story of a real person's life</b>?",["biography","drama","poetry"],0,"Biography = biografia, la història de la vida d'una persona real (com Steve Jobs)."],
   ["Quin gènere és <b>a story about the future, space or robots</b>?",["fantasy","science-fiction","mystery"],1,"Science-fiction = ciència-ficció (futur, espai, robots)."],
   ["Com es diu el gènere <b>policíac / de crims</b> en anglès?",["horror","crime","action"],1,"Crime = policíac, de crims."],
   ["Segons el llibre (pàg. 39), quin gènere és <b>The Nightmare Thief</b>?",["biography","comic","fantasy"],2,"The Nightmare Thief (de Nicole Lesperance) és fantasy."],
   ["Quins són els <b>cinc camps</b> d'una information card?",["Title, Writer, Genre, Main character/s, About","Name, Age, Height, Hair, Eyes","Date, Time, Place, Price, Notice"],0,"La fitxa d'un llibre té 5 camps: Title, Writer, Genre, Main character/s i About."],
   ["A la fitxa de <i>The Nightmare Thief</i>, què va al camp <b>Main character/s</b>?",["Nicole Lesperance","Maren Partridge","Rockpool Bay"],1,"Maren Partridge és la protagonista; Nicole Lesperance és la Writer."],
   ["Segons el llibre, quin gènere és <b>Iron Man</b>?",["comic","western","poetry"],0,"A la pàg. 39 del llibre: Iron Man → comic."]
  ]},

 {id:"reading",frases:"fr-exam",ic:"📄",col:"#0369a1",titol:"11 · Reading: avisos i missatges curts",font:"Resum sec. 11 · Llibre pàg. 48",
  idea:"L'opció correcta diu el mateix que el text, però amb altres paraules.",
  pts:[
   "<b>Definicions</b>: <b>reading</b> (exercici de llegir i triar A, B o C) · <b>notice</b> (rètol o avís curt en un lloc públic) · <b>distractor</b> (opció falsa que s'assembla a la bona per enganyar-te) · <b>at least</b> (com a mínim).",
   "<b>Els 4 passos</b>: 1) Llegeix el text (qui l'escriu i per a què?) → 2) Llegeix A, B i C sense pressa → 3) Descarta les que diuen coses que el text NO diu → 4) Tria la que diu la mateixa idea amb altres paraules.",
   "<b>Rètol (Theatre Café)</b>: «Leave five minutes to find your seat. Please do not take drinks out of the café.» → Resposta C: <i>should go to their seats five minutes before the play begins</i> (les begudes no poden sortir del cafè).",
   "<b>Concurs (Story-Writing Competition)</b>: «Length: <b>at least 500 words</b> … Closing date: 11th March» → Resposta C: <i>Finish your stories of <b>over 499 words</b> by 11th March</i>.",
   "<b>E-mail (Headteacher)</b>: hi surten dos dies (<b>Wednesday</b> i <b>Thursday</b>) i un distractor els canvia de lloc. Llegeix amb lupa dies, hores i llocs!",
   "<b>6 tipus de textos</b> de la pàg. 48: rètol (<i>notice</i>), e-mail, web d'un concurs, nota de la mare, missatge d'un amic i anunci de venda (com «Perfect size for 10-12-year-olds»)."
  ],
  truc:"Mateixa idea, paraules diferents: «at least 500 words» = «over 499 words».",
  compte:"Una opció que copia paraules del text no és per força la bona! Les opcions falses sovint barregen dies, hores o llocs.",
  fc:[
   ["Què vol dir «at least 500 words»?","Com a mínim 500 paraules = 500 o més = «over 499 words»."],
   ["Què és un notice?","Un rètol o avís curt en un lloc públic (ex.: Theatre Café)."],
   ["Què és un distractor?","Una opció falsa que s'assembla a la bona per enganyar-te (ex.: canvia dimecres per dijous)."],
   ["Quin és el truc d'or del Reading?","L'opció correcta diu la mateixa idea amb altres paraules."],
   ["Què vol dir «Please do not take drinks out of the café»?","Que les begudes no poden sortir de la cafeteria."],
   ["Què vol dir «Perfect size for 10-12-year-olds»?","Mida perfecta per a nens i nenes de 10 a 12 anys."]
  ],
  q:[
   ["Què vol dir <b>at least 500 words</b> en un concurs d'escriptura?",["Menys de 500 paraules com a màxim en tot el relat","Exactament 499 paraules sense passar-se'n ni una","Com a mínim 500 paraules (over 499 words)"],2,"At least 500 = 500 o més, és a dir, over 499 words."],
   ["Què és un <b>notice</b>?",["Un rètol o avís curt en un lloc públic","Una resposta curta feta amb el Present Simple","Un llibre sobre la vida real d'una persona famosa"],0,"Notice = rètol o avís curt (com el cartell del Theatre Café)."],
   ["Què és un <b>distractor</b> en un exercici de Reading?",["El títol principal del text que explica qui escriu el missatge","Una opció falsa que s'assembla a la bona per enganyar-te","La traducció literal al català de les paraules difícils"],1,"Els distractors sovint copien paraules del text o canvien dies de lloc per fer-te caure."],
   ["Al rètol del Theatre Café: «Please do not take drinks out of the café.» Què significa?",["Pots portar les begudes al seient del teatre","No pots treure les begudes fora del cafè","No venen begudes al cafè"],1,"Do not take drinks out of the café = les begudes no poden sortir del cafè."],
   ["Al rètol del Theatre Café: «Leave five minutes to find your seat.» Què vol dir?",["Ves al teu seient cinc minuts abans que comenci l'obra","Has de marxar del teatre cinc minuts abans que s'acabi tot","T'has de quedar dins el cafè cinc minuts més després del timbre"],0,"Leave five minutes = reserva 5 minuts per trobar el seient abans que comenci."],
   ["Com reconeixes sovint l'opció CORRECTA en un Reading?",["És sempre la que copia més paraules literals exactes del text","Diu la mateixa idea que el text amb altres paraules","És sempre la primera opció de totes tres (la lletra A)"],1,"L'opció correcta sol parafrasejar: mateixa idea, paraules diferents."],
   ["A l'e-mail del director (Headteacher) surten Wednesday i Thursday. Quina trampa fa el distractor?",["No esmenta cap dia","Canvia els dos dies de lloc","Tradueix els dies al francès"],1,"Cal llegir amb lupa dies, hores i llocs perquè els distractors els barregen."],
   ["En un anunci de venda: «Perfect size for 10-12-year-olds.» Per a qui serveix?",["Per a grups de 10 o 12 persones adultes","Per a nois i noies de 10 a 12 anys","Només es ven de les 10 a les 12 del matí"],1,"10-12-year-olds vol dir nens/es de 10 a 12 anys."],
   ["Al missatge de la Júlia: «At the moment I'm sitting in a café near the beach.» On és la Júlia ara?",["Al cinema mirant una pel·lícula de terror amb en Pau","En una cafeteria prop de la platja","A casa seva llegint el diari del matí"],1,"Sitges Film Festival: ara mateix seu en una cafeteria prop de la platja."],
   ["Al missatge de la Júlia: «Every year my family comes here in October.» Amb quina freqüència hi van?",["Tots els caps de setmana de l'octubre","Un cop a l'any, a l'octubre","Només hi han anat aquest any per primer cop"],1,"Every year (in October) = cada any a l'octubre."]
  ]},

 {id:"speaking",frases:"fr-exam",ic:"📸",col:"#0f766e",titol:"12 · Speaking: descriure fotos i aclariments",font:"Resum sec. 12 · Llibre pàg. 35 i 39",
  idea:"Per descriure una foto, comença amb una frase general i després explica què fa cadascú amb el Present Continuous.",
  pts:[
   "<b>Pas 1 · MARC (frase general)</b>: <b>This picture shows…</b> · <b>In this picture, we can see…</b> · <b>This is a picture of…</b>",
   "<b>Pas 2 · QUÈ FAN</b> (Present Continuous): <b>They are dancing.</b> (<i>what the people are doing</i>).",
   "<b>Pas 3 · ON</b>: <b>They are dancing in the street.</b> (<i>where they are doing it</i>).",
   "<b>Pas 4 · QUÈ PORTEN</b>: <b>They are wearing beautiful costumes.</b> (<i>what costumes they are wearing</i>).",
   "<b>Exemple del llibre (pàg. 35)</b>: <b>This picture shows some women and they're dancing.</b> Carnivals del tema: Goa (India), Rio de Janeiro (Brazil), Nice (France) i Venice (Italy).",
   "<b>Per demanar aclariments (clarification, pàg. 39)</b>: <b>Could you repeat that, please?</b> (repetir) · <b>Could you say that again?</b> (tornar-ho a dir) · <b>Could you spell that, please?</b> (lletrejar).",
   "<b>Truc global del tema</b>: mira el rellotge. ARA → <b>am/is/are + -ing</b> · SEMPRE → <b>verb sol (+s)</b> · COR o CAP → <b>sense -ing</b>."
  ],
  truc:"Primer el MARC (This picture shows…), després el ZOOM (qui, què fa, on, què porta).",
  compte:"Al descriure una foto, sempre Continuous: «They dance» ✗ → «They are dancing» ✓. I no comencis directament pel detall: primer la frase general.",
  fc:[
   ["Tres maneres de començar a descriure una foto (el MARC)?","This picture shows… · In this picture, we can see… · This is a picture of…"],
   ["Quins 3 detalls dones després del MARC (el ZOOM)?","Què fan (Continuous) · On ho fan · Què porten."],
   ["Com demanes que et repeteixin una cosa en anglès?","Could you repeat that, please? / Could you say that again?"],
   ["Com demanes a algú que t'escrigui lletra per lletra una paraula?","Could you spell that, please?"],
   ["Quin temps verbal fas servir per explicar què fan les persones d'una foto?","Present Continuous (They are dancing / wearing)."],
   ["Quin és el truc global de tot el Module 2?","Mira el rellotge: ARA → am/is/are + -ing · SEMPRE → verb sol · COR/CAP → sense -ing."]
  ],
  q:[
   ["Com has de començar sempre a descriure una foto?",["Directament explicant un detall petit com el color d'una sabata","Amb una frase general (el MARC): This picture shows…","Amb una pregunta en Present Simple sobre qui va fer la foto"],1,"Primer el MARC (frase general), després el ZOOM (qui, què fa, on, què porta)."],
   ["Quina d'aquestes frases serveix per començar a descriure una foto?",["In this picture, we can see…","Could you spell that, please?","At least 500 words."],0,"This picture shows… / In this picture, we can see… / This is a picture of…"],
   ["Quina frase descriu correctament una acció en una foto?",["Some women dance in the street.","Some women are dancing in the street.","Some women dancing in the street."],1,"Al descriure una foto fem servir Present Continuous complet: are dancing."],
   ["Com demanes a un company que et lletregi una paraula?",["Could you repeat that, please?","Could you spell that, please?","Could you say that again?"],1,"Spell = lletrejar (escriure lletra per lletra): Could you spell that, please?"],
   ["Què vol dir <b>Could you say that again?</b>",["Pots repetir-ho?","Pots descriure la foto?","Pots lletrejar-ho?"],0,"Could you say that again? / Could you repeat that, please? = demanar que ho repeteixin."],
   ["Quin és l'ordre recomanat per descriure una foto?",["QUÈ PORTEN → ON HO FAN → QUÈ FAN → MARC","MARC → QUÈ FAN → ON → QUÈ PORTEN","ON HO FAN → QUÈ PORTEN → QUÈ FAN → MARC"],1,"Primer el MARC general i després el ZOOM: què fan, on i què porten."],
   ["Què vol dir <b>clarification</b>?",["Descriure el cabell clar o els ulls clars d'una persona","Demanar que et repeteixin o lletregin una paraula","Fer una frase en negativa amb l'ajudant doesn't"],1,"Clarification = aclariment (Could you repeat / say that again / spell that, please?)."],
   ["Quina frase descriu què porten les persones a la foto?",["They wearing beautiful costumes.","They wear beautiful costumes.","They are wearing beautiful costumes."],2,"Present Continuous complet: They are wearing beautiful costumes."],
   ["Al truc global del tema («mira el rellotge»), què fas amb els verbs del COR o del CAP?",["Els poses sempre en -ing quan hi ha la pista now","Els poses sense -ing, encara que sigui ara","No es poden usar en cap dels dos temps del present"],1,"COR o CAP (love, like, prefer, want, know, understand) → sense -ing, encara que sigui ara."],
   ["Per escriure sobre un festival a l'examen (ex. 13), què has d'incloure a més del Continuous i adjectius?",["Una frase en Present Simple amb una rutina teva","Una llista de deu gèneres de pel·lícules en català","Cap frase general d'inici per anar directe al gra"],0,"A l'ex. 13 de l'examen cal: frase general + 3 accions Continuous + 3 adjectius + 1 rutina en Simple."]
  ]}
];

const OB=[
 {t:"1 · Forma del Present Continuous",
  q:"Passa a <b>negativa</b> i a <b>pregunta</b> la frase: <b>They are watching the show.</b> Després respon amb una <b>resposta curta negativa</b> a: <b>Is Mike looking for a costume?</b>",
  p:["They aren't watching the show","Are they watching the show?","No, he isn't"],
  m:"Negativa: They aren't watching the show. Pregunta: Are they watching the show? Resposta curta negativa: No, he isn't. (Mai «No, he isn't looking».)"},

 {t:"2 · Spelling rules del -ing",
  q:"Escriu la forma <b>-ing</b> d'aquests verbs: <b>make, sit, copy, lie, dance, stop, write</b>. Explica breument per què canvien <i>lie</i> i <i>write</i>.",
  p:["making","sitting","copying","lying","dancing","stopping","writing"],
  m:"make → making (treus la e) · sit → sitting (dobla la t) · copy → copying (la y es queda) · lie → lying (ie es converteix en y, no lieing) · dance → dancing · stop → stopping (dobla la p) · write → writing (treus la e, una sola t)."},

 {t:"3 · Usos del Present Continuous",
  q:"Tradueix a l'anglès: <b>«Ara mateix estic llegint un còmic.»</b> Després escriu <b>quatre key words</b> del Present Continuous (incloent-hi almenys una dels apunts del profe).",
  p:["I am reading a comic right now","now","at the moment","Look","Listen"],
  m:"I am reading a comic right now (o I'm reading a comic right now). Key words: now, right now, at the moment, this week, i dels apunts: Look! i Listen!"},

 {t:"4 · Present Simple",
  q:"Passa a <b>negativa</b> i a <b>pregunta</b> la frase: <b>Maren works in a dream shop.</b> Després escriu la <b>resposta curta afirmativa</b>.",
  p:["Maren doesn't work in a dream shop","Does Maren work in a dream shop?","Yes, she does"],
  m:"Negativa: Maren doesn't work in a dream shop. Pregunta: Does Maren work in a dream shop? Resposta curta: Yes, she does. Recorda: la -s salta a does/doesn't i el verb queda sense -s."},

 {t:"5 · Examen ex. 9 · Sunday morning",
  q:"Completa el text de l'examen amb el <b>Present Simple</b> o el <b>Present Continuous</b>:<br>It's Sunday morning. My grandmother (1) ___ (make) pancakes in the kitchen right now. She always (2) ___ (cook) on Sundays. My brother (3) ___ (not help) her at the moment – he (4) ___ (play) video games! I (5) ___ (love) Sundays at Grandma's house. We usually (6) ___ (not watch) TV there.",
  p:["is making","cooks","isn't helping","is playing","love","don't watch"],
  m:"(1) is making (right now; make perd la e) · (2) cooks (always; she → -s) · (3) isn't helping (at the moment) · (4) is playing (està passant ara) · (5) love (stative verb, mai am loving) · (6) don't watch (usually; we)."},

 {t:"6 · Caça l'error (stative verbs i formes)",
  q:"Cada frase té un error típic de l'examen. Escriu totes quatre frases <b>correctament</b>:<br>1) I am understanding the book now.<br>2) He doesn't plays hockey.<br>3) She reading a story right now.<br>4) Does she reads biographies?",
  p:["I understand the book now","He doesn't play hockey","She is reading a story right now","Does she read biographies?"],
  m:"1) I understand the book now (understand és stative). 2) He doesn't play hockey (sense -s darrere de doesn't). 3) She is reading a story right now (falta to be). 4) Does she read biographies? (sense -s darrere de Does)."},

 {t:"7 · Exercici 13 · Fer preguntes",
  q:"Escriu les quatre preguntes amb les paraules (Present Simple o Present Continuous):<br>1) what / Isabella / read / at the moment<br>2) where / Maren and her family / work<br>3) Maren and her sister / work together / right now<br>4) Ms Malo / know / about Maren's secret",
  p:["What is Isabella reading at the moment?","Where do Maren and her family work?","Are Maren and her sister working together right now?","Does Ms Malo know about Maren's secret?"],
  m:"1) What is Isabella reading at the moment? 2) Where do Maren and her family work? 3) Are Maren and her sister working together right now? 4) Does Ms Malo know about Maren's secret? (know és stative → Does)."},

 {t:"8 · Examen ex. 10 · Júlia's message (Reading)",
  q:"Llegeix el missatge de la Júlia: <i>«I'm writing this message from the Sitges Film Festival! Right now my brother Pau is watching a horror film, but I'm not with him. I don't like horror films – I prefer comedies! At the moment I'm sitting in a café near the beach. Every year my family comes here in October. We usually see three or four films. Do you want to come with us next year?»</i><br>Respon en anglès:<br>a) Where is Júlia sitting right now?<br>b) What kind of films does Júlia prefer?<br>c) How often does Júlia's family go to the festival?<br>d) Copy one <b>stative verb</b> from the text.",
  p:["in a café near the beach","comedies","Every year","like","prefer","want"],
  m:"a) She's sitting in a café near the beach. b) She prefers comedies. c) Every year (in October). d) Qualsevol d'aquests stative verbs: like, prefer o want."},

 {t:"9 · Examen ex. 11 · Questions about Júlia's message",
  q:"Escriu dues preguntes sobre el missatge de la Júlia (Sitges Film Festival) i respon-les en anglès:<br>a) what / Pau / watch / right now<br>b) how many films / Júlia's family / usually / see",
  p:["What is Pau watching right now?","He's watching a horror film","How many films does Júlia's family usually see?","three or four films"],
  m:"a) Question: What is Pau watching right now? Answer: He's watching a horror film. b) Question: How many films does Júlia's family usually see? Answer: They usually see three or four films."},

 {t:"10 · Adjectives 1 i 2 · Contraris i diferència",
  q:"Escriu el <b>contrari</b> de: <b>tall, fat, curly, narrow, shy, hard-working, strong</b>. Després explica en una frase la diferència entre <b>funny</b> i <b>fun-loving</b>.",
  p:["short","thin","straight","wide","outgoing","lazy","weak","fa riure","divertir-se"],
  m:"tall ↔ short · fat ↔ thin · curly ↔ straight · narrow ↔ wide · shy ↔ outgoing · hard-working ↔ lazy · strong ↔ weak. Funny és algú que fa riure; fun-loving és algú a qui li agrada passar-s'ho bé i divertir-se."},

 {t:"11 · Genres & Information card",
  q:"Tradueix els quatre gèneres traïdors (<b>horror, crime, romance, western</b>) i escriu els <b>cinc camps</b> d'una <i>information card</i> amb l'exemple de <b>The Nightmare Thief</b>.",
  p:["terror","policíac","romàntic","oest","Title","Writer","Genre","Main character","About"],
  m:"Els quatre gèneres traïdors són: horror vol dir de terror, crime vol dir policíac, romance vol dir romàntic i western vol dir de l'oest. Una information card té cinc camps: Title és The Nightmare Thief, Writer és Nicole Lesperance, Genre és fantasy, Main character és Maren Partridge i About explica que la història passa en una botiga de somnis a Rockpool Bay."},

 {t:"12 · Reading & Speaking · Aclariments",
  q:"En un Reading, què vol dir <b>«at least 500 words»</b> i com pot aparèixer escrit a l'opció bona? Després escriu en anglès <b>dues frases per demanar aclariments</b> (una per repetir i una per lletrejar).",
  p:["500","over 499 words","Could you repeat that","Could you spell that"],
  m:"«At least 500 words» vol dir com a mínim 500 paraules, i a l'opció bona surt com «over 499 words» (mateixa idea, paraules diferents). Aclariments: Could you repeat that, please? (o Could you say that again?) i Could you spell that, please?"},

 {t:"13 · Examen ex. 12 · Explica els dos presents i stative verbs",
  q:"Explica quan fem servir el <b>Present Simple</b> i quan el <b>Present Continuous</b>. Per a cadascun, escriu <b>dues key words</b> i <b>una frase d'exemple</b> en anglès. Després explica què és un <b>stative verb</b> i posa'n un exemple.",
  p:["rutines","often","usually","ara","now","at the moment","stative","love","know","sense -ing"],
  m:"El Present Simple el fem servir per a rutines i hàbits (pistes: often, usually; exemple: I usually play hockey on Saturdays). El Present Continuous és per al que passa ara mateix o aquests dies (pistes: now, at the moment; exemple: I am writing my English test now). Els stative verbs són verbs de sentiments o pensaments (com love, like, prefer, want, know, understand) que no van en -ing encara que parlis d'ara: I know the answer."},

 {t:"14 · Examen ex. 13 · Writing: a costume festival",
  q:"Imagina't que ara mateix ets en un festival de disfresses (com el Carnaval de Venècia). Escriu <b>5 o 6 frases en anglès</b> que incloguin:<br>• Una frase general d'inici (<i>This picture shows… / Right now I'm at…</i>)<br>• Què estan fent <b>tres persones</b> (Present Continuous)<br>• Almenys <b>tres adjectius</b> del tema<br>• <b>Una rutina</b> que fas normalment als festivals (Present Simple)",
  p:["Right now I'm at","This picture shows","is wearing","are dancing","is sitting","usually"],
  m:"Right now I'm at the Venice Carnival. A tall woman is wearing a beautiful mask. Two young boys are dancing near the gondolas. An old man is sitting on a bench and he is eating an ice cream. He looks very friendly. I usually wear a funny costume at festivals."}
];

// 👾 Boss del món: El Rellotge Boig (sprite 16×16 propi + melodia pròpia)
ASSIG.boss={
 nom:"El Rellotge Boig",
 fx:"espiral",
 ic:"⏱️",
 tret:"llapis",
 atac:"embat",
 mort:"goma",
 rotul:"TIME MASTER!",
 em:["⏱️","📚","✨","🏆"],
 pix:[
  "....KKKKKKKK....",
  "...KYYYYYYYYK...",
  "..KYKKKKKKKKYK..",
  "....KKMMMMKK....",
  "..KKMMMMMMMMKK..",
  ".KMMWWWWWWWWMMK.",
  "KMMWWKWWWWKWWMMK",
  "KMMWWKWWWWKWWMMK",
  "KMMWWWWKKWWWWMMK",
  "KMMWWWWKRRWWWMMK",
  "KMMWWWKWWWRWWMMK",
  "KMMWWWWWWWWWWMMK",
  ".KMMWWKKKKWWMMK.",
  "..KKMMMMMMMMKK..",
  "...KMMK..KMMK...",
  "..KKKK....KKKK.."
 ],
 bpm:136,
 timbre:"metall",
 notes:"G4:1 C5:2 E5:1 G5:2 E5:1 F5:1 D5:2 B4:1 G4:1 C5:3 _:1 G4:1 C5:1 E5:1 G5:1 A5:2 G5:1 F5:1 E5:1 D5:1 C5:3"
};
