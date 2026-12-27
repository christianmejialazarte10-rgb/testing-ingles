import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const p = path.join(__dirname, "questions.json");
const qs = JSON.parse(fs.readFileSync(p, "utf8"));

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function normalize(s) { return s.replace(/\s+/g, ' ').trim(); }
function ensurePeriod(s) {
  s = normalize(s);
  if (/[.!?]$/.test(s)) return s;
  return s + '.';
}

function buildGrammarEn(q, correctText) {
  if (q.prompt.includes('___')) {
    let en = q.prompt.replace('___', correctText);
    // If prompt starts with ___, capitalize the inserted word too
    if (q.prompt.startsWith('___')) {
      en = cap(correctText) + q.prompt.slice(3);
    } else {
      en = q.prompt.replace('___', correctText);
    }
    // Capitalize first letter of whole sentence
    en = cap(en.trim());
    return ensurePeriod(en);
  }
  return ensurePeriod(q.prompt);
}

// Manual Spanish translations for all grammar prompts by id.
// Each value is the full natural Spanish sentence for the CORRECT answer.
const es = {
  g001: "Tomo café por la mañana.",
  g002: "Ella va a la escuela todos los días.",
  g003: "A ellos no les gusta la comida picante.",
  g004: "Él no juega fútbol los domingos.",
  g005: "¿Te gusta la pizza?",
  g006: "¿Ella habla inglés?",
  g007: "¿Dónde vives?",
  g008: "¿Dónde trabaja él?",
  g009: "Yo soy estudiante.",
  g010: "Este es mi hermano. Él es muy alto.",
  g011: "María es mi amiga. Ella es de México.",
  g012: "Hoy estamos felices.",
  g013: "El gato es pequeño. Está durmiendo.",
  g014: "No entiendo. ¿Puedes repetir?",
  g015: "Mis padres viven en una casa grande.",
  g016: "¿Ella lee libros todas las noches?",
  g017: "A mí no me gustan las cebollas.",
  g018: "¿Ellos tienen un carro?",
  g019: "Él desayuna a las 7 a. m.",
  g020: "Somos de Colombia.",
  g021: "Eres muy amable.",
  g022: "Es un día soleado.",
  g023: "¿Cómo te llamas?",
  g024: "Tengo dos hermanas. Sus nombres son Ana y Luz.",
  g025: "Este es mi libro.",
  g026: "Ella ve televisión todas las tardes.",
  g027: "¿Hablas inglés?",
  g028: "Él no come carne.",
  g029: "¿Quién es tu profesor?",
  g030: "¿Ellos viven cerca de aquí?",
  g031: "Te llamaré mañana.",
  g032: "Ella llegará tarde. El tráfico está malo.",
  g033: "¿Me ayudarás?",
  g034: "No iré a la fiesta.",
  g035: "¿Vendrás con nosotros?",
  g036: "¿Puedes mirar esta foto?",
  g037: "Por favor, mira el tablero.",
  g038: "Ella puede correr muy rápido.",
  g039: "Iremos a la playa el próximo sábado.",
  g040: "Él no quiere azúcar.",
  g041: "Hoy va a llover. Lleva un paraguas.",
  g042: "¿Dónde está el banco más cercano?",
  g043: "Normalmente me despierto a las 6:00.",
  g044: "A mi hermano le gustan los videojuegos.",
  g045: "¿Cómo vas al trabajo? En autobús.",
  g046: "Los niños juegan en el parque todos los días.",
  g047: "Ella no habla francés, pero habla español.",
  g048: "Te veré luego.",
  g049: "¿A ella le gusta el café? No, ella prefiere el té.",
  g050: "Hay un libro sobre la mesa.",
  g051: "Hay dos sillas en la habitación.",
  g052: "Tengo un teléfono nuevo.",
  g053: "Ella tiene un perro.",
  g054: "No tenemos tiempo hoy.",
  g055: "¿Quién es ese hombre? Es mi tío.",
  g056: "Hago mi tarea en la tarde.",
  g057: "Él hace su tarea todos los días.",
  g058: "¿A qué hora abre la tienda?",
  g059: "Ellos comprarán un carro nuevo el próximo año.",
  g060: "No sé la respuesta.",
  g061: "¿Quieres probártelo?",
  g062: "La tienda abre a las 9 a. m.",
  g063: "Ella va al centro comercial los sábados.",
  g064: "No tengo mis llaves. No las puedo encontrar.",
  g065: "¿Él necesita una bolsa?",
  g066: "Ellos están pagando en efectivo.",
  g067: "Ella está buscando un vestido.",
  g068: "Estoy buscando la camisa azul.",
  g069: "Vamos a comprarlo.",
  g070: "A él no le gusta este color.",
  g071: "¿Cuál es el precio?",
  g072: "¿Cuánto cuesta esta camisa?",
  g073: "¿Cuánto cuestan estos zapatos?",
  g074: "Me gustaría comprar un suéter.",
  g075: "¿Puedo pagar con tarjeta de crédito?",
  g076: "Ella necesita una talla pequeña.",
  g077: "Ellos quieren el recibo.",
  g078: "Los zapatos son demasiado caros.",
  g079: "Esta chaqueta está en oferta.",
  g080: "Me lo probaré.",
  g081: "¿Tienen esto en una talla más grande?",
  g082: "Este es más barato que aquel.",
  g083: "Ella es la primera cliente de hoy.",
  g084: "No me gusta este color.",
  g085: "¿Tienen uno más grande?",
  g086: "Él no trabaja aquí.",
  g087: "¿Dónde están los probadores?",
  g088: "El cajero es muy amable.",
  g089: "Quisiera devolver esto, por favor.",
  g090: "Ella volverá mañana.",
  g091: "Necesitaremos un recibo para la devolución.",
  g092: "¿Puedo ayudarle?",
  g093: "Puedes pagar en el mostrador.",
  g094: "Él está buscando un regalo.",
  g095: "Ellos no aceptan devoluciones sin recibo.",
  g096: "¿Cuánto cuesta esto?",
  g097: "Quiero comprar el rojo.",
  g098: "Ella prefiere el vestido verde.",
  g099: "No necesitamos ayuda ahora mismo.",
  g100: "No me queda bien.",
  g101: "¿Ves el letrero de oferta?",
  g102: "Ella no tiene suficiente dinero.",
  g103: "Buscaré la opción más barata.",
  g104: "¿Qué estás buscando?",
  g105: "Los pantalones están demasiado largos.",
  g106: "Esta camisa me queda bien.",
  g107: "¿Tienen esto en negro?",
  g108: "Ella pagará la cuenta.",
  g109: "Voy a la tienda ahora.",
  g110: "Ellos no quieren hacer fila.",
  g111: "¿Él paga en efectivo o con tarjeta?",
  g112: "El vestido se ve hermoso.",
  g113: "No puedo ver la etiqueta del precio.",
  g114: "Nos encontraremos en el centro comercial.",
  g115: "¿Hay un descuento hoy?",
  g116: "¿Hay bolsas?",
  g117: "Por favor, dame el recibo.",
  g118: "Ella quiere devolver los zapatos.",
  g119: "No estoy seguro de la talla.",
  g120: "Es una buena oferta.",
  g121: "A mi amigo no le gustan las tiendas llenas de gente.",
  g122: "¿Quieres una bolsa?",
  g123: "Ella revisa el precio en la etiqueta.",
  g124: "Estamos en la caja ahora.",
  g125: "Usaré este cupón.",
  g126: "¿Puede ella devolver este artículo?",
  g127: "El gerente no está aquí hoy.",
  g128: "Puedes buscar un mejor precio en línea.",
  g129: "Ellos van de compras todos los fines de semana.",
  g130: "Él no sabe dónde está la caja.",
  g131: "¿Cuál es tu talla? ¿Mediana o grande?",
  g132: "No me gustan estos pantalones. Son incómodos.",
  g133: "La tienda cerrará a las 8 p. m.",
  g134: "¿Puedes decirme dónde están los zapatos?",
  g135: "Ella comprará el vestido porque está en oferta."
};

// Reading answers as full natural sentences (EN + ES)
const reading = {
  r001: { en: "Emma is looking for a blue jacket.", es: "Emma está buscando una chaqueta azul." },
  r002: { en: "The jacket costs $45 before the discount.", es: "La chaqueta cuesta 45 dólares antes del descuento." },
  r003: { en: "There is a 20% discount today.", es: "Hoy hay un descuento del 20 por ciento." },
  r004: { en: "Emma also buys a white T-shirt.", es: "Emma también compra una camiseta blanca." },
  r005: { en: "Emma pays with a credit card.", es: "Emma paga con tarjeta de crédito." },
  r006: { en: "Carlos wants to buy shoes.", es: "Carlos quiere comprar zapatos." },
  r007: { en: "Carlos wears size 42.", es: "Carlos usa la talla 42." },
  r008: { en: "The store has sizes 41 and 43.", es: "La tienda tiene las tallas 41 y 43." },
  r009: { en: "The size 43 shoes are a little big but comfortable.", es: "Los zapatos de la talla 43 son un poco grandes pero cómodos." },
  r010: { en: "The new delivery will arrive on Monday.", es: "La nueva entrega llegará el lunes." },
  r011: { en: "Lisa is at the supermarket.", es: "Lisa está en el supermercado." },
  r012: { en: "The apples cost $5.", es: "Las manzanas cuestan 5 dólares." },
  r013: { en: "The total is $10.", es: "El total es de 10 dólares." },
  r014: { en: "Lisa forgot her wallet.", es: "A Lisa se le olvidó su billetera." },
  r015: { en: "Lisa will come back in 20 minutes.", es: "Lisa volverá en 20 minutos." },
  r016: { en: "Tom buys a sweater.", es: "Tom compra un suéter." },
  r017: { en: "The sweater has a small hole.", es: "El suéter tiene un hueco pequeño." },
  r018: { en: "Tom takes back the sweater and the receipt.", es: "Tom lleva de vuelta el suéter y el recibo." },
  r019: { en: "The salesperson offers a refund or an exchange.", es: "El vendedor le ofrece un reembolso o un cambio." },
  r020: { en: "Tom chooses an exchange.", es: "Tom elige un cambio." },
  r021: { en: "Sara is shopping at a mall.", es: "Sara está de compras en un centro comercial." },
  r022: { en: "The offer is buy one, get one 50% off.", es: "La oferta es compra uno y lleva el segundo con un 50 % de descuento." },
  r023: { en: "One pair of jeans costs $40.", es: "Un par de jeans cuesta 40 dólares." },
  r024: { en: "Size medium fits Sara well.", es: "La talla mediana le queda bien a Sara." },
  r025: { en: "Sara pays $60 in total.", es: "Sara paga 60 dólares en total." },
  r026: { en: "Daniel is buying a gift for his sister.", es: "Daniel está comprando un regalo para su hermana." },
  r027: { en: "The scarf costs $25.", es: "La bufanda cuesta 25 dólares." },
  r028: { en: "Daniel doesn't buy the perfume because it is too expensive.", es: "Daniel no compra el perfume porque es demasiado caro." },
  r029: { en: "Daniel asks for a gift bag.", es: "Daniel pide una bolsa de regalo." },
  r030: { en: "The cashier gives Daniel a free gift bag and a receipt.", es: "El cajero le da a Daniel una bolsa de regalo gratis y un recibo." }
};

let missing = [];
for (const q of qs) {
  const correct = q.options.find(o => o.id === q.correctOptionId);
  if (!correct) { missing.push(q.id + ':no-correct'); continue; }

  if (q.type === 'reading') {
    const r = reading[q.id];
    if (r) {
      q.fullSentenceEn = r.en;
      q.fullSentenceEs = r.es;
    } else {
      // fallback: use correct option as sentence
      q.fullSentenceEn = ensurePeriod(correct.text);
      q.fullSentenceEs = ensurePeriod(correct.translationEs);
      missing.push(q.id + ':reading-fallback');
    }
  } else {
    q.fullSentenceEn = buildGrammarEn(q, correct.text);
    if (es[q.id]) {
      q.fullSentenceEs = es[q.id];
    } else {
      // Fallback: construct from prompt pattern (should not happen)
      q.fullSentenceEs = `[Traducción pendiente] ${q.fullSentenceEn}`;
      missing.push(q.id + ':no-es');
    }
  }
}

fs.writeFileSync(p, JSON.stringify(qs, null, 2));
console.log('total', qs.length);
console.log('with fullSentenceEn', qs.filter(q=>q.fullSentenceEn).length);
console.log('with fullSentenceEs', qs.filter(q=>q.fullSentenceEs).length);
console.log('missing', missing);
