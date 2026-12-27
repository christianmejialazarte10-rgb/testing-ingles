import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(__dirname, "questions.json");
const q = (id, level, type, prompt, options, correctOptionId, explanationEs, context) => ({
  id, level, type, prompt, ...(context ? { context } : {}), options, correctOptionId, explanationEs
});
const opt = (id, text, translationEs) => ({ id, text, translationEs });
const Q = [];

// 1-60 core grammar
Q.push(
  q("g001","basic","grammar","I ___ coffee in the morning.",[opt("a","drink","bebo/tomo"),opt("b","drinks","bebe/toma"),opt("c","drinking","bebiendo"),opt("d","to drink","beber")],"a","Con 'I' en presente simple usamos la forma base: 'I drink coffee'."),
  q("g002","basic","grammar","She ___ to school every day.",[opt("a","go","ir"),opt("b","goes","va"),opt("c","going","yendo"),opt("d","to go","ir")],"b","Con 'she/he/it' en presente simple añadimos -s/-es: 'She goes...'."),
  q("g003","basic","grammar","They ___ like spicy food.",[opt("a","don't","no (auxiliar negativo)"),opt("b","doesn't","no (auxiliar, 3ra persona)"),opt("c","not does","(forma incorrecta)"),opt("d","isn't","no es/está")],"a","Con 'they' usamos 'do not / don't': 'They don't like...'. 'not does' no es inglés estándar; lo correcto para he/she/it es 'doesn't / does not'."),
  q("g004","basic","grammar","He ___ play soccer on Sundays.",[opt("a","don't","no (auxiliar)"),opt("b","doesn't","no (auxiliar, 3ra persona)"),opt("c","not does","(forma incorrecta)"),opt("d","aren't","no son/están")],"b","Con 'he' usamos 'doesn't': 'He doesn't play...'. 'not does' es incorrecto en inglés estándar; se dice 'doesn't' o 'does not'."),
  q("g005","basic","grammar","___ you like pizza?",[opt("a","Do","(auxiliar para pregunta)"),opt("b","Does","(auxiliar, 3ra persona)"),opt("c","Are","eres/están"),opt("d","Is","es/está")],"a","Para preguntas en presente simple con 'you' usamos 'Do': 'Do you like pizza?'."),
  q("g006","basic","grammar","___ she speak English?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar, 3ra persona)"),opt("c","Is","es/está"),opt("d","Can","puede")],"b","Con 'she' en preguntas de presente simple usamos 'Does': 'Does she speak English?'."),
  q("g007","basic","grammar","Where ___ you live?",[opt("a","do","(auxiliar)"),opt("b","does","(auxiliar, 3ra persona)"),opt("c","are","eres/están"),opt("d","is","es/está")],"a","'Where do you live?' usa 'do' con 'you' para preguntar en presente simple."),
  q("g008","basic","grammar","Where ___ he work?",[opt("a","do","(auxiliar)"),opt("b","does","(auxiliar, 3ra persona)"),opt("c","is","es/está"),opt("d","are","es/están")],"b","Con 'he' la pregunta correcta es 'Where does he work?'."),
  q("g009","basic","grammar","___ am a student.",[opt("a","I","yo"),opt("b","You","tú/usted"),opt("c","He","él"),opt("d","They","ellos")],"a","El pronombre correcto con 'am' es 'I': 'I am a student'."),
  q("g010","basic","grammar","This is my brother. ___ is very tall.",[opt("a","He","él"),opt("b","She","ella"),opt("c","It","eso"),opt("d","They","ellos")],"a","Para un hermano (masculino, singular) usamos 'He'."),
  q("g011","basic","grammar","Maria is my friend. ___ is from Mexico.",[opt("a","He","él"),opt("b","She","ella"),opt("c","We","nosotros"),opt("d","They","ellos")],"b","Para Maria (femenino, singular) usamos 'She'."),
  q("g012","basic","grammar","We ___ happy today.",[opt("a","am","soy/estoy"),opt("b","is","es/está"),opt("c","are","somos/estamos"),opt("d","be","ser/estar")],"c","Con 'we' se usa 'are': 'We are happy today'."),
  q("g013","basic","grammar","The cat is small. ___ is sleeping.",[opt("a","He","él"),opt("b","She","ella"),opt("c","It","eso/ello"),opt("d","They","ellos")],"c","Para un animal u objeto usamos 'It'."),
  q("g014","basic","grammar","I ___ understand. Can you repeat?",[opt("a","don't","no (auxiliar)"),opt("b","doesn't","no (3ra persona)"),opt("c","not","no"),opt("d","am not","no soy/estoy")],"a","La forma negativa correcta es 'I don't understand'."),
  q("g015","basic","grammar","My parents ___ in a big house.",[opt("a","live","viven"),opt("b","lives","vive"),opt("c","living","viviendo"),opt("d","to live","vivir")],"a","Con 'they' (my parents) usamos la forma base: 'live'."),
  q("g016","basic","grammar","___ she read books every night?",[opt("a","Does","(auxiliar, 3ra persona)"),opt("b","Do","(auxiliar)"),opt("c","Is","es/está"),opt("d","Will","(futuro)")],"a","Para hábitos con 'she' usamos 'Does she read...?'. Después de 'does' el verbo va en forma base."),
  q("g017","basic","grammar","I ___ not like onions.",[opt("a","do","(auxiliar)"),opt("b","does","(auxiliar)"),opt("c","am","soy/estoy"),opt("d","will","(futuro)")],"a","Negación en presente simple con 'I': 'I do not / don't like...'."),
  q("g018","basic","grammar","___ they have a car?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar, 3ra persona)"),opt("c","Are","son/están"),opt("d","Have","tener")],"a","Con 'they' la pregunta es 'Do they have a car?'."),
  q("g019","basic","grammar","He ___ breakfast at 7 a.m.",[opt("a","eat","comer"),opt("b","eats","come"),opt("c","eating","comiendo"),opt("d","to eat","comer")],"b","Tercera persona singular: 'He eats breakfast...'."),
  q("g020","basic","grammar","We ___ from Colombia.",[opt("a","is","es/está"),opt("b","am","soy/estoy"),opt("c","are","somos/estamos"),opt("d","be","ser/estar")],"c","'We are from Colombia'."),
  q("g021","basic","grammar","You ___ very kind.",[opt("a","is","es/está"),opt("b","are","eres/estás"),opt("c","am","soy/estoy"),opt("d","be","ser/estar")],"b","Con 'you' usamos 'are'."),
  q("g022","basic","grammar","It ___ a sunny day.",[opt("a","am","soy/estoy"),opt("b","are","son/están"),opt("c","is","es/está"),opt("d","be","ser/estar")],"c","Con 'it' usamos 'is'."),
  q("g023","basic","grammar","___ is your name?",[opt("a","What","Qué/Cuál"),opt("b","Where","Dónde"),opt("c","Who","Quién"),opt("d","How","Cómo")],"a","Para preguntar el nombre: 'What is your name?'."),
  q("g024","basic","grammar","I have two sisters. ___ names are Ana and Luz.",[opt("a","Their","sus (de ellos)"),opt("b","Our","nuestro"),opt("c","Your","tu/su"),opt("d","His","su (de él)")],"a","Para 'they' (mis hermanas) el posesivo es 'Their'."),
  q("g025","basic","grammar","This is ___ book.",[opt("a","my","mi"),opt("b","I","yo"),opt("c","me","me/mí"),opt("d","mine","mío (sin sustantivo)")],"a","Antes de un sustantivo usamos el adjetivo posesivo 'my': 'my book'."),
  q("g026","basic","grammar","She ___ TV every evening.",[opt("a","watch","ver"),opt("b","watches","ve"),opt("c","watching","viendo"),opt("d","to watch","ver")],"b","Tercera persona singular: 'She watches TV...'."),
  q("g027","basic","grammar","Do you ___ English?",[opt("a","speak","hablar"),opt("b","speaks","habla"),opt("c","speaking","hablando"),opt("d","spoke","habló")],"a","Después de 'Do' el verbo va en forma base: 'Do you speak English?'."),
  q("g028","basic","grammar","He doesn't ___ meat.",[opt("a","eat","comer"),opt("b","eats","come"),opt("c","eating","comiendo"),opt("d","ate","comió")],"a","Después de 'doesn't' el verbo va en forma base: 'doesn't eat'."),
  q("g029","basic","grammar","___ is your teacher?",[opt("a","Who","Quién"),opt("b","What","Qué"),opt("c","Where","Dónde"),opt("d","Which","Cuál")],"a","Para preguntar por una persona: 'Who is your teacher?'."),
  q("g030","basic","grammar","___ they live near here?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar, 3ra persona)"),opt("c","Are","son/están"),opt("d","Is","es/está")],"a","Pregunta de hábito con 'they': 'Do they live near here?'."),
  q("g031","basic","grammar","I ___ call you tomorrow.",[opt("a","will","(futuro) / llamaré"),opt("b","do","(auxiliar)"),opt("c","am","soy/estoy"),opt("d","does","(auxiliar)")],"a","'Will' expresa una decisión o promesa futura: 'I will call you tomorrow'."),
  q("g032","basic","grammar","She ___ be late. The traffic is bad.",[opt("a","will","(futuro) / estará"),opt("b","does","(auxiliar)"),opt("c","do","(auxiliar)"),opt("d","is","es/está")],"a","Usamos 'will' para una predicción: 'She will be late'."),
  q("g033","basic","grammar","Will you ___ me?",[opt("a","help","ayudar"),opt("b","helps","ayuda"),opt("c","helping","ayudando"),opt("d","to help","ayudar")],"a","Después de 'will' el verbo va en forma base: 'Will you help me?'."),
  q("g034","basic","grammar","I ___ not go to the party.",[opt("a","will","(futuro)"),opt("b","do","(auxiliar)"),opt("c","am","soy/estoy"),opt("d","does","(auxiliar)")],"a","Negación futura: 'I will not (won't) go...'."),
  q("g035","basic","grammar","___ you come with us?",[opt("a","Will","(futuro)"),opt("b","Do","(auxiliar presente)"),opt("c","Does","(auxiliar)"),opt("d","Are","eres/están")],"a","Pregunta de invitación/plan futuro: 'Will you come with us?'."),
  q("g036","basic","grammar","Can you ___ at this picture?",[opt("a","look","mirar"),opt("b","looks","mira"),opt("c","looking","mirando"),opt("d","to look","mirar")],"a","Después de 'can' usamos la forma base: 'look at this picture'."),
  q("g037","basic","grammar","Please ___ at the board.",[opt("a","look","mira"),opt("b","looks","mira"),opt("c","looking","mirando"),opt("d","looked","miró")],"a","Imperativo: 'Please look at the board'."),
  q("g038","basic","grammar","She can ___ very fast.",[opt("a","run","correr"),opt("b","runs","corre"),opt("c","running","corriendo"),opt("d","to run","correr")],"a","Después de 'can' el verbo va en forma base: 'run'."),
  q("g039","basic","grammar","We ___ go to the beach next Saturday.",[opt("a","will","(futuro) / iremos"),opt("b","does","(auxiliar)"),opt("c","did","(pasado)"),opt("d","are not","no somos/estamos")],"a","Para un plan futuro se puede usar 'will go': 'We will go...'."),
  q("g040","basic","grammar","He ___ want any sugar.",[opt("a","doesn't","no (3ra persona)"),opt("b","don't","no (auxiliar)"),opt("c","not does","(forma incorrecta)"),opt("d","isn't","no es/está")],"a","'He doesn't want...' es correcto. 'not does' no es inglés estándar; se usa 'doesn't / does not'."),
  q("g041","basic","grammar","It ___ rain today. Take an umbrella.",[opt("a","will","(futuro) / lloverá"),opt("b","does","(auxiliar)"),opt("c","do","(auxiliar)"),opt("d","has","tiene")],"a","Predicción: 'It will rain today'."),
  q("g042","basic","grammar","___ is the nearest bank?",[opt("a","Where","Dónde"),opt("b","Who","Quién"),opt("c","What","Qué"),opt("d","When","Cuándo")],"a","Para preguntar por un lugar: 'Where is the nearest bank?'."),
  q("g043","basic","grammar","I usually ___ up at 6:00.",[opt("a","wake","despertar"),opt("b","wakes","despierta"),opt("c","waking","despertando"),opt("d","woke","despertó")],"a","Con 'I' en presente simple: 'I wake up...'."),
  q("g044","basic","grammar","My brother ___ video games.",[opt("a","likes","le gusta/gusta"),opt("b","like","gustar"),opt("c","liking","gustando"),opt("d","to like","gustar")],"a","Tercera persona singular: 'My brother likes...'."),
  q("g045","basic","grammar","___ do you go to work? By bus.",[opt("a","How","Cómo"),opt("b","Where","Dónde"),opt("c","When","Cuándo"),opt("d","Who","Quién")],"a","Para preguntar por el modo/transporte: 'How do you go to work?'."),
  q("g046","basic","grammar","The children ___ in the park every day.",[opt("a","play","juegan"),opt("b","plays","juega"),opt("c","playing","jugando"),opt("d","to play","jugar")],"a","Hábito con 'they': 'The children play in the park'."),
  q("g047","basic","grammar","She ___ speak French, but she speaks Spanish.",[opt("a","doesn't","no (3ra persona)"),opt("b","don't","no"),opt("c","not does","(forma incorrecta)"),opt("d","isn't","no es/está")],"a","Negación con 'she': 'She doesn't speak French'. 'not does' es incorrecto; usa 'doesn't'."),
  q("g048","basic","grammar","I will ___ you later.",[opt("a","see","ver"),opt("b","sees","ve"),opt("c","saw","vio"),opt("d","seeing","viendo")],"a","Después de 'will' va la forma base: 'see'."),
  q("g049","basic","grammar","___ she like coffee? No, she prefers tea.",[opt("a","Does","(auxiliar, 3ra persona)"),opt("b","Do","(auxiliar)"),opt("c","Is","es/está"),opt("d","Will","(futuro)")],"a","Pregunta en presente simple con 'she': 'Does she like coffee?'."),
  q("g050","basic","grammar","There ___ a book on the table.",[opt("a","is","hay (singular)"),opt("b","are","hay (plural)"),opt("c","am","soy/estoy"),opt("d","be","ser/estar")],"a","Singular: 'There is a book...'."),
  q("g051","basic","grammar","There ___ two chairs in the room.",[opt("a","are","hay (plural)"),opt("b","is","hay (singular)"),opt("c","am","soy/estoy"),opt("d","be","ser/estar")],"a","Plural: 'There are two chairs...'."),
  q("g052","basic","grammar","I ___ a new phone.",[opt("a","have","tengo"),opt("b","has","tiene"),opt("c","having","teniendo"),opt("d","to have","tener")],"a","Con 'I': 'I have a new phone'."),
  q("g053","basic","grammar","She ___ a dog.",[opt("a","has","tiene"),opt("b","have","tener"),opt("c","haves","(incorrecto)"),opt("d","having","teniendo")],"a","Con 'she': 'She has a dog'."),
  q("g054","basic","grammar","We don't ___ time today.",[opt("a","have","tener"),opt("b","has","tiene"),opt("c","had","tuvo"),opt("d","having","teniendo")],"a","Después de 'don't' va forma base: 'don't have'."),
  q("g055","basic","grammar","___ is that man? He is my uncle.",[opt("a","Who","Quién"),opt("b","Where","Dónde"),opt("c","How","Cómo"),opt("d","What","Qué")],"a","Pregunta por identidad de persona: 'Who is that man?'."),
  q("g056","basic","grammar","I ___ my homework in the afternoon.",[opt("a","do","hago"),opt("b","does","hace"),opt("c","doing","haciendo"),opt("d","did","hizo")],"a","Con 'I' en presente simple: 'I do my homework...'."),
  q("g057","basic","grammar","He ___ his homework every day.",[opt("a","does","hace"),opt("b","do","hacer"),opt("c","doing","haciendo"),opt("d","don't","no")],"a","Con 'he': 'He does his homework...'."),
  q("g058","basic","grammar","When ___ the store open?",[opt("a","does","(auxiliar, 3ra persona)"),opt("b","do","(auxiliar)"),opt("c","is","es/está"),opt("d","are","son/están")],"a","'The store' es tercera persona singular: 'When does the store open?'."),
  q("g059","basic","grammar","They will ___ a new car next year.",[opt("a","buy","comprar"),opt("b","buys","compra"),opt("c","bought","compró"),opt("d","buying","comprando")],"a","Después de 'will' va forma base: 'will buy'."),
  q("g060","basic","grammar","I ___ know the answer.",[opt("a","don't","no (auxiliar)"),opt("b","doesn't","no (3ra persona)"),opt("c","am not","no soy/estoy"),opt("d","not does","(forma incorrecta)")],"a","'I don't know...' es correcto. 'not does' no es inglés estándar.")
);

// 61-120 shopping/context grammar (60 items)
Q.push(
  q("g061","basic","grammar","___ you like to try this on?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar, 3ra persona)"),opt("c","Are","eres/están"),opt("d","Not does","(forma incorrecta)")],"a","Pregunta con 'you': 'Do you like to try this on?'. 'Not does' no es inglés estándar."),
  q("g062","basic","grammar","The store ___ at 9 a.m.",[opt("a","opens","abre"),opt("b","open","abrir"),opt("c","opening","abriendo"),opt("d","to open","abrir")],"a","Tercera persona singular: 'The store opens at 9 a.m.'."),
  q("g063","basic","grammar","She ___ to the mall on Saturdays.",[opt("a","goes","va"),opt("b","go","ir"),opt("c","going","yendo"),opt("d","will goes","(incorrecto)")],"a","'She goes to the mall...' (presente simple, 3ra persona)."),
  q("g064","basic","grammar","I ___ my keys. I can't find them.",[opt("a","don't have","no tengo"),opt("b","doesn't have","no tiene"),opt("c","not does have","(forma incorrecta)"),opt("d","am not have","(incorrecto)")],"a","Con 'I' usamos 'don't have'. 'not does' no es inglés estándar."),
  q("g065","basic","grammar","___ he need a bag?",[opt("a","Does","(auxiliar, 3ra persona)"),opt("b","Do","(auxiliar)"),opt("c","Is","es/está"),opt("d","Has","tiene")],"a","Pregunta con 'he': 'Does he need a bag?'."),
  q("g066","basic","grammar","They ___ paying with cash.",[opt("a","are","están"),opt("b","is","está"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Presente continuo con 'they': 'They are paying...'."),
  q("g067","basic","grammar","She ___ looking for a dress.",[opt("a","is","está"),opt("b","are","están"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Presente continuo con 'she': 'She is looking...'."),
  q("g068","basic","grammar","I am ___ for the blue shirt.",[opt("a","looking","buscando"),opt("b","look","mirar"),opt("c","looks","mira"),opt("d","looked","miró")],"a","'Am + -ing': 'I am looking for...'."),
  q("g069","basic","grammar","We ___ going to buy it.",[opt("a","are","estamos"),opt("b","is","está"),opt("c","am","estoy"),opt("d","do","(auxiliar)")],"a","'We are going to buy it'."),
  q("g070","basic","grammar","He ___ not like this color.",[opt("a","does","(auxiliar)"),opt("b","do","(auxiliar)"),opt("c","is","es/está"),opt("d","not does","(forma incorrecta)")],"a","Estructura negativa: 'He does not like...'. 'not does' no es inglés estándar."),
  q("g071","basic","grammar","___ is the price?",[opt("a","What","Cuál/Qué"),opt("b","Who","Quién"),opt("c","Where","Dónde"),opt("d","Why","Por qué")],"a","Para preguntar por precio: 'What is the price?'."),
  q("g072","basic","grammar","How much ___ this shirt?",[opt("a","is","es/cuesta"),opt("b","are","son"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Singular: 'How much is this shirt?'."),
  q("g073","basic","grammar","How much ___ these shoes?",[opt("a","are","son/cuestan"),opt("b","is","es"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Plural: 'How much are these shoes?'."),
  q("g074","basic","grammar","I would like ___ a sweater.",[opt("a","to buy","comprar"),opt("b","buy","comprar (base)"),opt("c","buying","comprando"),opt("d","buys","compra")],"a","'Would like to + verbo': 'I would like to buy...'."),
  q("g075","basic","grammar","Can I ___ with a credit card?",[opt("a","pay","pagar"),opt("b","pays","paga"),opt("c","paying","pagando"),opt("d","to pay","pagar")],"a","Después de 'can' va forma base: 'Can I pay...'."),
  q("g076","basic","grammar","She ___ a size small.",[opt("a","needs","necesita"),opt("b","need","necesitar"),opt("c","needing","necesitando"),opt("d","to need","necesitar")],"a","Tercera persona singular: 'She needs...'."),
  q("g077","basic","grammar","They ___ the receipt.",[opt("a","want","quieren"),opt("b","wants","quiere"),opt("c","wanting","queriendo"),opt("d","to want","querer")],"a","Con 'they': 'They want the receipt'."),
  q("g078","basic","grammar","The shoes ___ too expensive.",[opt("a","are","son/están"),opt("b","is","es/está"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Plural: 'The shoes are too expensive'."),
  q("g079","basic","grammar","This jacket ___ on sale.",[opt("a","is","está"),opt("b","are","están"),opt("c","do","(auxiliar)"),opt("d","have","tener")],"a","Singular: 'This jacket is on sale'."),
  q("g080","basic","grammar","I ___ try it on.",[opt("a","will","(futuro) / me lo probaré"),opt("b","does","(auxiliar)"),opt("c","am not","no soy/estoy"),opt("d","not does","(forma incorrecta)")],"a","Decisión en el momento: 'I will try it on'. 'not does' no es inglés estándar."),
  q("g081","basic","grammar","Do you have this in ___ size?",[opt("a","a larger","una más grande"),opt("b","large","grande"),opt("c","largest","la más grande"),opt("d","more large","(incorrecto)")],"a","Comparativo: 'a larger size'."),
  q("g082","basic","grammar","This is ___ than that one.",[opt("a","cheaper","más barato"),opt("b","cheap","barato"),opt("c","cheapest","el más barato"),opt("d","more cheap","(menos común/incorrecto aquí)")],"a","Comparativo de 'cheap': 'cheaper'."),
  q("g083","basic","grammar","She is the ___ customer today.",[opt("a","first","primer/primera"),opt("b","one","uno"),opt("c","once","una vez"),opt("d","secondary","secundaria")],"a","Ordinal: 'the first customer'."),
  q("g084","basic","grammar","I don't ___ this color.",[opt("a","like","gustar"),opt("b","likes","gusta"),opt("c","liking","gustando"),opt("d","liked","gustó")],"a","Después de 'don't' va forma base: 'don't like'."),
  q("g085","basic","grammar","___ you have a bigger one?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar)"),opt("c","Are","eres/están"),opt("d","Is","es/está")],"a","'Do you have a bigger one?'."),
  q("g086","basic","grammar","He ___ not work here.",[opt("a","does","(auxiliar)"),opt("b","do","(auxiliar)"),opt("c","is","es/está"),opt("d","not does","(forma incorrecta)")],"a","'He does not work here'. 'not does' no es inglés estándar; se usa 'does not/doesn't'."),
  q("g087","basic","grammar","Where ___ the fitting rooms?",[opt("a","are","están"),opt("b","is","está"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Plural: 'Where are the fitting rooms?'."),
  q("g088","basic","grammar","The cashier ___ very friendly.",[opt("a","is","es/está"),opt("b","are","son/están"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Singular: 'The cashier is very friendly'."),
  q("g089","basic","grammar","I ___ like to return this, please.",[opt("a","would","quisiera (condicional)"),opt("b","do","(auxiliar)"),opt("c","does","(auxiliar)"),opt("d","am","soy/estoy")],"a","Cortesía: 'I would like to return this...'."),
  q("g090","basic","grammar","She ___ come back tomorrow.",[opt("a","will","(futuro) / volverá"),opt("b","does","(auxiliar)"),opt("c","do","(auxiliar)"),opt("d","has","tiene")],"a","Futuro: 'She will come back tomorrow'."),
  q("g091","basic","grammar","We ___ need a receipt for the return.",[opt("a","will","(futuro) / necesitaremos"),opt("b","does","(auxiliar)"),opt("c","not does","(forma incorrecta)"),opt("d","is","es/está")],"a","'We will need a receipt...'. 'not does' no es inglés estándar."),
  q("g092","basic","grammar","___ I help you?",[opt("a","Can","Puedo/Puede"),opt("b","Do","(auxiliar)"),opt("c","Am","Soy/Estoy"),opt("d","Does","(auxiliar)")],"a","Ofrecimiento: 'Can I help you?'."),
  q("g093","basic","grammar","You ___ pay at the counter.",[opt("a","can","puedes"),opt("b","does","(auxiliar)"),opt("c","is","es/está"),opt("d","are","eres/estás")],"a","Permiso/posibilidad: 'You can pay at the counter'."),
  q("g094","basic","grammar","He ___ looking for a gift.",[opt("a","is","está"),opt("b","are","están"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","'He is looking for a gift'."),
  q("g095","basic","grammar","They ___ not accept returns without a receipt.",[opt("a","do","(auxiliar)"),opt("b","does","(auxiliar)"),opt("c","are","son/están"),opt("d","is","es/está")],"a","'They do not accept...' (do not)."),
  q("g096","basic","grammar","___ does this cost?",[opt("a","How much","Cuánto"),opt("b","How many","Cuántos"),opt("c","Where","Dónde"),opt("d","Who","Quién")],"a","Precio: 'How much does this cost?'."),
  q("g097","basic","grammar","I ___ to buy the red one.",[opt("a","want","quiero"),opt("b","wants","quiere"),opt("c","wanting","queriendo"),opt("d","to want","querer")],"a","Con 'I': 'I want to buy...'."),
  q("g098","basic","grammar","She ___ the green dress.",[opt("a","prefers","prefiere"),opt("b","prefer","preferir"),opt("c","preferring","prefiriendo"),opt("d","to prefer","preferir")],"a","Tercera persona: 'She prefers...'."),
  q("g099","basic","grammar","We ___ need help right now.",[opt("a","don't","no (auxiliar)"),opt("b","doesn't","no (3ra persona)"),opt("c","not does","(forma incorrecta)"),opt("d","isn't","no es/está")],"a","Con 'we': 'We don't need help'. 'not does' no es inglés estándar."),
  q("g100","basic","grammar","It ___ fit me.",[opt("a","doesn't","no (3ra persona)"),opt("b","don't","no"),opt("c","not does","(forma incorrecta)"),opt("d","aren't","no son/están")],"a","Con 'it': 'It doesn't fit me'. 'not does' no es inglés estándar; se usa 'doesn't'."),
  q("g101","basic","grammar","___ you see the sale sign?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar)"),opt("c","Are","eres/están"),opt("d","Is","es/está")],"a","'Do you see the sale sign?'."),
  q("g102","basic","grammar","She ___ have enough money.",[opt("a","doesn't","no (3ra persona)"),opt("b","don't","no"),opt("c","not does","(forma incorrecta)"),opt("d","aren't","no son/están")],"a","'She doesn't have enough money'. 'not does' es incorrecto; en inglés estándar se usa 'doesn't'."),
  q("g103","basic","grammar","I will ___ for the cheaper option.",[opt("a","look","buscar/mirar"),opt("b","looks","mira"),opt("c","looking","mirando"),opt("d","looked","miró")],"a","Después de 'will' va forma base: 'look'."),
  q("g104","basic","grammar","___ are you looking for?",[opt("a","What","Qué"),opt("b","Who","Quién"),opt("c","When","Cuándo"),opt("d","Why","Por qué")],"a","'What are you looking for?' = ¿Qué estás buscando?"),
  q("g105","basic","grammar","The pants ___ too long.",[opt("a","are","son/están"),opt("b","is","es/está"),opt("c","does","(auxiliar)"),opt("d","do","(auxiliar)")],"a","'Pants' se trata como plural: 'are too long'."),
  q("g106","basic","grammar","This shirt ___ me well.",[opt("a","fits","me queda bien"),opt("b","fit","quedar"),opt("c","fitting","quedando"),opt("d","to fit","quedar")],"a","Tercera persona singular: 'This shirt fits me well'."),
  q("g107","basic","grammar","Do you ___ this in black?",[opt("a","have","tener"),opt("b","has","tiene"),opt("c","having","teniendo"),opt("d","had","tuvo")],"a","Después de 'Do' va forma base: 'Do you have...'."),
  q("g108","basic","grammar","She will ___ the bill.",[opt("a","pay","pagar"),opt("b","pays","paga"),opt("c","paid","pagó"),opt("d","paying","pagando")],"a","Después de 'will' va forma base: 'pay'."),
  q("g109","basic","grammar","I ___ going to the store now.",[opt("a","am","estoy"),opt("b","is","está"),opt("c","are","están"),opt("d","do","(auxiliar)")],"a","Con 'I': 'I am going...'."),
  q("g110","basic","grammar","They ___ want to wait in line.",[opt("a","don't","no (auxiliar)"),opt("b","doesn't","no (3ra persona)"),opt("c","not does","(forma incorrecta)"),opt("d","isn't","no es/está")],"a","Con 'they': 'They don't want...'. 'not does' es incorrecto; usa 'don't'."),
  q("g111","basic","grammar","___ he pay cash or card?",[opt("a","Does","(auxiliar)"),opt("b","Do","(auxiliar)"),opt("c","Is","es/está"),opt("d","Will","(futuro)")],"a","Pregunta presente con 'he': 'Does he pay cash or card?'."),
  q("g112","basic","grammar","The dress ___ beautiful.",[opt("a","looks","se ve"),opt("b","look","verse"),opt("c","looking","viendo"),opt("d","to look","ver")],"a","Tercera persona singular: 'The dress looks beautiful'."),
  q("g113","basic","grammar","I can't ___ the price tag.",[opt("a","see","ver"),opt("b","sees","ve"),opt("c","seeing","viendo"),opt("d","saw","vio")],"a","Después de 'can't' va forma base: 'see'."),
  q("g114","basic","grammar","We will ___ at the mall.",[opt("a","meet","encontrarnos"),opt("b","meets","se encuentra"),opt("c","met","se encontró"),opt("d","meeting","encontrándose")],"a","Después de 'will': 'meet'."),
  q("g115","basic","grammar","___ there a discount today?",[opt("a","Is","Hay/Es (singular)"),opt("b","Are","Hay/Son (plural)"),opt("c","Do","(auxiliar)"),opt("d","Does","(auxiliar)")],"a","Singular: 'Is there a discount today?'."),
  q("g116","basic","grammar","___ there any bags?",[opt("a","Are","Hay (plural)"),opt("b","Is","Hay (singular)"),opt("c","Do","(auxiliar)"),opt("d","Does","(auxiliar)")],"a","Plural: 'Are there any bags?'."),
  q("g117","basic","grammar","Please ___ me the receipt.",[opt("a","give","dar/dame"),opt("b","gives","da"),opt("c","giving","dando"),opt("d","gave","dio")],"a","Imperativo: 'Please give me the receipt'."),
  q("g118","basic","grammar","She ___ to return the shoes.",[opt("a","wants","quiere"),opt("b","want","querer"),opt("c","wanting","queriendo"),opt("d","to want","querer")],"a","Tercera persona: 'She wants to return...'."),
  q("g119","basic","grammar","I ___ not sure about the size.",[opt("a","am","estoy"),opt("b","do","(auxiliar)"),opt("c","does","(auxiliar)"),opt("d","will","(futuro)")],"a","Con 'I' + adjetivo: 'I am not sure...'."),
  q("g120","basic","grammar","It ___ a good deal.",[opt("a","is","es"),opt("b","are","son"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Singular: 'It is a good deal'.")
);

// 121-135 more grammar (shopping/common)
Q.push(
  q("g121","basic","grammar","My friend ___ not like crowded stores.",[opt("a","does","(auxiliar)"),opt("b","do","(auxiliar)"),opt("c","is","es/está"),opt("d","not does","(forma incorrecta)")],"a","'My friend' es 3ra persona singular: 'does not like'. 'not does' no es inglés estándar."),
  q("g122","basic","grammar","___ you want a bag?",[opt("a","Do","(auxiliar)"),opt("b","Does","(auxiliar)"),opt("c","Are","eres/están"),opt("d","Is","es/está")],"a","'Do you want a bag?'."),
  q("g123","basic","grammar","She ___ the price on the tag.",[opt("a","checks","revisa"),opt("b","check","revisar"),opt("c","checking","revisando"),opt("d","to check","revisar")],"a","Tercera persona: 'She checks the price...'."),
  q("g124","basic","grammar","We ___ at the cashier now.",[opt("a","are","estamos"),opt("b","is","está"),opt("c","am","estoy"),opt("d","do","(auxiliar)")],"a","'We are at the cashier now'."),
  q("g125","basic","grammar","I will ___ this coupon.",[opt("a","use","usar"),opt("b","uses","usa"),opt("c","using","usando"),opt("d","used","usó")],"a","Después de 'will' va forma base: 'use'."),
  q("g126","basic","grammar","___ she return this item?",[opt("a","Can","Puede"),opt("b","Do","(auxiliar)"),opt("c","Is","Es/está"),opt("d","Are","Son/están")],"a","Pregunta de posibilidad/permiso: 'Can she return this item?'."),
  q("g127","basic","grammar","The manager ___ not here today.",[opt("a","is","está"),opt("b","are","están"),opt("c","do","(auxiliar)"),opt("d","does","(auxiliar)")],"a","Singular: 'The manager is not here today'."),
  q("g128","basic","grammar","You ___ look for a better price online.",[opt("a","can","puedes"),opt("b","does","(auxiliar)"),opt("c","is","es/está"),opt("d","not does","(forma incorrecta)")],"a","Consejo/posibilidad: 'You can look...'. 'not does' es incorrecto."),
  q("g129","basic","grammar","They ___ shopping every weekend.",[opt("a","go","van"),opt("b","goes","va"),opt("c","going","yendo"),opt("d","to go","ir")],"a","Con 'they': 'They go shopping...'."),
  q("g130","basic","grammar","He ___ know where the cashier is.",[opt("a","doesn't","no (3ra persona)"),opt("b","don't","no"),opt("c","not does","(forma incorrecta)"),opt("d","isn't","no es/está")],"a","'He doesn't know...'. 'not does' no es inglés estándar."),
  q("g131","basic","grammar","___ is your size? Medium or large?",[opt("a","What","Cuál/Qué"),opt("b","Where","Dónde"),opt("c","Who","Quién"),opt("d","When","Cuándo")],"a","Para preguntar por talla: 'What is your size?'."),
  q("g132","basic","grammar","I ___ like these pants. They are uncomfortable.",[opt("a","don't","no (auxiliar)"),opt("b","doesn't","no (3ra persona)"),opt("c","not does","(forma incorrecta)"),opt("d","am","soy/estoy")],"a","Con 'I': 'I don't like...'. 'not does' no es inglés estándar."),
  q("g133","basic","grammar","The store ___ close at 8 p.m.",[opt("a","will","(futuro) / cerrará"),opt("b","does","(auxiliar)"),opt("c","do","(auxiliar)"),opt("d","not does","(forma incorrecta)")],"a","Futuro: 'The store will close at 8 p.m.'."),
  q("g134","basic","grammar","Can you ___ me where the shoes are?",[opt("a","tell","decir"),opt("b","tells","dice"),opt("c","telling","diciendo"),opt("d","told","dijo")],"a","Después de 'can' va forma base: 'tell'."),
  q("g135","basic","grammar","She ___ buy the dress because it is on sale.",[opt("a","will","(futuro) / comprará"),opt("b","does","(auxiliar)"),opt("c","do","(auxiliar)"),opt("d","is","es/está")],"a","Decisión/futuro: 'She will buy the dress...'.")
);

const shop1 = "Emma goes to a clothing store on Saturday. She is looking for a blue jacket. The jacket costs $45, but today there is a 20% discount. She also buys a white T-shirt for $15. Emma pays at the cashier with a credit card.";
Q.push(
  q("r001","basic","reading","What is Emma looking for?",[opt("a","A blue jacket","Una chaqueta azul"),opt("b","A red dress","Un vestido rojo"),opt("c","Black shoes","Zapatos negros"),opt("d","A green hat","Un sombrero verde")],"a","El texto dice: 'She is looking for a blue jacket'.",shop1),
  q("r002","basic","reading","How much does the jacket cost before the discount?",[opt("a","$45","45 dólares"),opt("b","$15","15 dólares"),opt("c","$20","20 dólares"),opt("d","$60","60 dólares")],"a","El texto indica: 'The jacket costs $45...'.",shop1),
  q("r003","basic","reading","What discount is there today?",[opt("a","20%","20 por ciento"),opt("b","10%","10 por ciento"),opt("c","50%","50 por ciento"),opt("d","15%","15 por ciento")],"a","El texto dice: 'today there is a 20% discount'.",shop1),
  q("r004","basic","reading","What else does Emma buy?",[opt("a","A white T-shirt","Una camiseta blanca"),opt("b","Blue jeans","Jeans azules"),opt("c","A black jacket","Una chaqueta negra"),opt("d","Socks","Calcetines")],"a","El texto dice: 'She also buys a white T-shirt for $15'.",shop1),
  q("r005","basic","reading","How does Emma pay?",[opt("a","With a credit card","Con tarjeta de crédito"),opt("b","With cash","En efectivo"),opt("c","With a gift card","Con tarjeta de regalo"),opt("d","By phone","Por teléfono")],"a","El texto dice: 'Emma pays at the cashier with a credit card'.",shop1)
);

const shop2 = "Carlos goes shopping for shoes. He wears size 42, but the store only has size 41 and size 43. He tries on the size 43 shoes. They are a little big, but comfortable. The shoes cost $60. Carlos asks if there is a smaller size. The salesperson says a new delivery will arrive on Monday.";
Q.push(
  q("r006","basic","reading","What does Carlos want to buy?",[opt("a","Shoes","Zapatos"),opt("b","A jacket","Una chaqueta"),opt("c","A shirt","Una camisa"),opt("d","A hat","Un sombrero")],"a","El texto inicia: 'Carlos goes shopping for shoes'.",shop2),
  q("r007","basic","reading","What size does Carlos wear?",[opt("a","42","42"),opt("b","41","41"),opt("c","43","43"),opt("d","40","40")],"a","El texto dice: 'He wears size 42...'.",shop2),
  q("r008","basic","reading","Which sizes does the store have?",[opt("a","41 and 43","41 y 43"),opt("b","42 and 43","42 y 43"),opt("c","40 and 41","40 y 41"),opt("d","Only 42","Solo 42")],"a","El texto dice: 'the store only has size 41 and size 43'.",shop2),
  q("r009","basic","reading","How are the size 43 shoes?",[opt("a","A little big but comfortable","Un poco grandes pero cómodos"),opt("b","Too small","Demasiado pequeños"),opt("c","Perfect and cheap","Perfectos y baratos"),opt("d","Uncomfortable","Incómodos")],"a","El texto dice: 'They are a little big, but comfortable'.",shop2),
  q("r010","basic","reading","When will the new delivery arrive?",[opt("a","On Monday","El lunes"),opt("b","On Saturday","El sábado"),opt("c","On Friday","El viernes"),opt("d","Tomorrow morning","Mañana en la mañana")],"a","El vendedor dice: 'a new delivery will arrive on Monday'.",shop2)
);

const shop3 = "Lisa is at the supermarket. She buys milk for $3, bread for $2, and apples for $5. The total is $10. At the checkout, she realizes she forgot her wallet. She asks the cashier to hold her items. Lisa will come back in 20 minutes with her money.";
Q.push(
  q("r011","basic","reading","Where is Lisa?",[opt("a","At the supermarket","En el supermercado"),opt("b","At a clothing store","En una tienda de ropa"),opt("c","At the bank","En el banco"),opt("d","At home","En casa")],"a","El texto dice: 'Lisa is at the supermarket'.",shop3),
  q("r012","basic","reading","How much do the apples cost?",[opt("a","$5","5 dólares"),opt("b","$3","3 dólares"),opt("c","$2","2 dólares"),opt("d","$10","10 dólares")],"a","El texto dice: 'apples for $5'.",shop3),
  q("r013","basic","reading","What is the total?",[opt("a","$10","10 dólares"),opt("b","$8","8 dólares"),opt("c","$12","12 dólares"),opt("d","$5","5 dólares")],"a","El texto dice: 'The total is $10'.",shop3),
  q("r014","basic","reading","What did Lisa forget?",[opt("a","Her wallet","Su billetera"),opt("b","Her phone","Su teléfono"),opt("c","Her keys","Sus llaves"),opt("d","Her bag","Su bolsa")],"a","El texto dice: 'she forgot her wallet'.",shop3),
  q("r015","basic","reading","When will Lisa come back?",[opt("a","In 20 minutes","En 20 minutos"),opt("b","Tomorrow","Mañana"),opt("c","On Monday","El lunes"),opt("d","In 2 hours","En 2 horas")],"a","El texto dice: 'Lisa will come back in 20 minutes...'.",shop3)
);

const shop4 = "Tom buys a sweater for $35 at a department store. When he gets home, he sees a small hole in it. The next day, he goes back to the store with the sweater and the receipt. The salesperson apologizes and offers a refund or an exchange. Tom chooses an exchange and picks a new sweater in the same size.";
Q.push(
  q("r016","basic","reading","What does Tom buy?",[opt("a","A sweater","Un suéter"),opt("b","A jacket","Una chaqueta"),opt("c","Shoes","Zapatos"),opt("d","A T-shirt","Una camiseta")],"a","El texto dice: 'Tom buys a sweater for $35...'.",shop4),
  q("r017","basic","reading","What is the problem with the sweater?",[opt("a","It has a small hole","Tiene un hueco pequeño"),opt("b","It is the wrong color","Es el color equivocado"),opt("c","It is too expensive","Es muy caro"),opt("d","It is too small","Es muy pequeño")],"a","El texto dice: 'he sees a small hole in it'.",shop4),
  q("r018","basic","reading","What does Tom take back to the store?",[opt("a","The sweater and the receipt","El suéter y el recibo"),opt("b","Only the receipt","Solo el recibo"),opt("c","Only the sweater","Solo el suéter"),opt("d","His credit card","Su tarjeta de crédito")],"a","El texto dice: 'he goes back to the store with the sweater and the receipt'.",shop4),
  q("r019","basic","reading","What does the salesperson offer?",[opt("a","A refund or an exchange","Un reembolso o un cambio"),opt("b","A discount only","Solo un descuento"),opt("c","A free gift","Un regalo gratis"),opt("d","Nothing","Nada")],"a","El texto dice: 'offers a refund or an exchange'.",shop4),
  q("r020","basic","reading","What does Tom choose?",[opt("a","An exchange","Un cambio"),opt("b","A refund","Un reembolso"),opt("c","A discount","Un descuento"),opt("d","Nothing","Nada")],"a","El texto dice: 'Tom chooses an exchange...'.",shop4)
);

const shop5 = "Sara is shopping at a mall. She sees a sign that says 'Buy one, get one 50% off' on jeans. One pair of jeans costs $40. Sara wants two pairs. She goes to the fitting room to try them on. Size medium fits her well. At the checkout, she pays $60 in total.";
Q.push(
  q("r021","basic","reading","Where is Sara shopping?",[opt("a","At a mall","En un centro comercial"),opt("b","At a supermarket","En un supermercado"),opt("c","Online","En línea"),opt("d","At a market","En un mercado")],"a","El texto dice: 'Sara is shopping at a mall'.",shop5),
  q("r022","basic","reading","What is the offer on jeans?",[opt("a","Buy one, get one 50% off","Compra uno y lleva el segundo a 50% de descuento"),opt("b","Buy two, get one free","Compra dos y lleva uno gratis"),opt("c","30% off everything","30% de descuento en todo"),opt("d","Free delivery","Envío gratis")],"a","El letrero dice: 'Buy one, get one 50% off'.",shop5),
  q("r023","basic","reading","How much does one pair of jeans cost?",[opt("a","$40","40 dólares"),opt("b","$60","60 dólares"),opt("c","$50","50 dólares"),opt("d","$20","20 dólares")],"a","El texto dice: 'One pair of jeans costs $40'.",shop5),
  q("r024","basic","reading","What size fits Sara well?",[opt("a","Medium","Mediana"),opt("b","Small","Pequeña"),opt("c","Large","Grande"),opt("d","Extra large","Extra grande")],"a","El texto dice: 'Size medium fits her well'.",shop5),
  q("r025","basic","reading","How much does Sara pay in total?",[opt("a","$60","60 dólares"),opt("b","$80","80 dólares"),opt("c","$40","40 dólares"),opt("d","$100","100 dólares")],"a","Paga $60 en total (40 + 20 por la oferta). El texto lo confirma: 'she pays $60 in total'.",shop5)
);

const shop6 = "Daniel is buying a birthday gift for his sister. He goes to a gift shop and looks at a scarf for $25 and a perfume for $55. He thinks the perfume is too expensive. He buys the scarf and asks for a gift bag. The cashier gives him a free gift bag and a receipt.";
Q.push(
  q("r026","basic","reading","Who is Daniel buying a gift for?",[opt("a","His sister","Su hermana"),opt("b","His mother","Su madre"),opt("c","His friend","Su amigo"),opt("d","His brother","Su hermano")],"a","El texto dice: 'buying a birthday gift for his sister'.",shop6),
  q("r027","basic","reading","How much does the scarf cost?",[opt("a","$25","25 dólares"),opt("b","$55","55 dólares"),opt("c","$35","35 dólares"),opt("d","$20","20 dólares")],"a","El texto dice: 'a scarf for $25'.",shop6),
  q("r028","basic","reading","Why doesn't Daniel buy the perfume?",[opt("a","It is too expensive","Es demasiado caro"),opt("b","It is too small","Es muy pequeño"),opt("c","He doesn't like the smell","No le gusta el olor"),opt("d","It is sold out","Está agotado")],"a","El texto dice: 'He thinks the perfume is too expensive'.",shop6),
  q("r029","basic","reading","What does Daniel ask for?",[opt("a","A gift bag","Una bolsa de regalo"),opt("b","A discount","Un descuento"),opt("c","A bigger scarf","Una bufanda más grande"),opt("d","A credit card","Una tarjeta de crédito")],"a","El texto dice: 'asks for a gift bag'.",shop6),
  q("r030","basic","reading","What does the cashier give Daniel?",[opt("a","A free gift bag and a receipt","Una bolsa de regalo gratis y un recibo"),opt("b","Only a receipt","Solo un recibo"),opt("c","A discount coupon","Un cupón de descuento"),opt("d","A new scarf","Una bufanda nueva")],"a","El texto dice: 'The cashier gives him a free gift bag and a receipt'.",shop6)
);

fs.writeFileSync(new URL("./questions.json", import.meta.url), JSON.stringify(Q, null, 2));
console.log('total', Q.length, 'grammar', Q.filter(x=>x.type==='grammar').length, 'reading', Q.filter(x=>x.type==='reading').length);
console.log('unique ids', new Set(Q.map(x=>x.id)).size);
