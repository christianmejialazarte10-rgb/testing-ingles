import fs from "fs";
const p = new URL("./build_questions.mjs", import.meta.url);
let s = fs.readFileSync(p, "utf8");
const extra = `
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
`;
fs.writeFileSync(p, s + extra);
console.log("appended");
