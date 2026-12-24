/* Checked bilingual lines per trade (Claude, Dec 24, 2026).
 * Small brains write broken Spanish and invented claims. The app keeps the
 * model's business-specific lines (name, headline, services) and takes the
 * generic ones from here: the story beats, the 3 steps, the contact title,
 * and a replacement for any line that makes a claim. Several variants per
 * trade, picked by the business name, so two sites of one trade differ.
 * Every line: plain, no claims (no best, perfect, expert, spotless, premium,
 * handmade, authentic, guaranteed, same day), natural Latin American Spanish.
 * window.AnimatorLines.apply(fill, tradeKey) -> number of lines replaced
 */
(function (root) {
  "use strict";
  function p(en, es) { return { en: en, es: es }; }
  var B = {
    "pressure washing": {
      head: [p("Clean concrete, bright siding", "Concreto limpio, paredes claras"), p("Wash off the grime, see the color again", "Quite la suciedad y vuelva a ver el color"), p("Driveways, roofs and patios, washed", "Entradas, techos y patios, lavados")],
      story: [
        { t: p("From stained to clean", "De manchado a limpio"), b: [p("We look at the surface and pick the pressure.", "Revisamos la superficie y elegimos la presión."), p("We wash in straight passes, edge to edge.", "Lavamos en pasadas rectas, de borde a borde."), p("We rinse and leave the area ready to use.", "Enjuagamos y dejamos el área lista para usar.")] },
        { t: p("One driveway, one afternoon", "Una entrada, una tarde"), b: [p("We sweep loose dirt and protect your plants.", "Barremos la tierra suelta y cuidamos sus plantas."), p("Soap goes on, then the washer lifts the stains.", "Aplicamos jabón y la máquina levanta las manchas."), p("A final rinse and the concrete dries clean.", "Un último enjuague y el concreto se seca limpio.")] }
      ],
      steps: [
        [p("Send a photo", "Mande una foto"), p("Tell us the area and we give you a price.", "Díganos el área y le damos un precio."), p("We wash", "Lavamos"), p("We clean with the right pressure for each surface.", "Limpiamos con la presión correcta para cada superficie."), p("You check it", "Usted lo revisa"), p("We walk the area with you before we leave.", "Revisamos el área con usted antes de irnos.")],
        [p("Quick quote", "Precio rápido"), p("Call or text and we set a day.", "Llame o escriba y fijamos un día."), p("Wash day", "Día de lavado"), p("We protect windows and plants, then wash.", "Protegemos ventanas y plantas, y luego lavamos."), p("Rinse and done", "Enjuague y listo"), p("We rinse everything and pick up our hoses.", "Enjuagamos todo y recogemos las mangueras.")]
      ],
      contact: [p("Get a price for your wash", "Pida el precio de su lavado"), p("Book your wash day", "Reserve su día de lavado")]
    },
    landscaping: {
      head: [p("A yard you want to spend time in", "Un patio donde da gusto estar"), p("Lawns cut, beds planted, yards cared for", "Césped cortado, canteros sembrados, patios cuidados"), p("Green, neat and ready for the weekend", "Verde, ordenado y listo para el fin de semana")],
      story: [
        { t: p("From bare yard to garden", "De patio vacío a jardín"), b: [p("We walk the yard and sketch the plan.", "Recorremos el patio y dibujamos el plan."), p("We prepare the soil and lay the sod.", "Preparamos la tierra y ponemos el césped."), p("Plants, mulch and a clean edge finish it.", "Plantas, mantillo y un borde limpio lo terminan.")] },
        { t: p("A season of care", "Una temporada de cuidado"), b: [p("We mow in clean rows every visit.", "Cortamos en filas parejas en cada visita."), p("We trim hedges and pull weeds from the beds.", "Podamos setos y sacamos la maleza de los canteros."), p("We blow the paths clean before we go.", "Limpiamos los caminos antes de irnos.")] }
      ],
      steps: [
        [p("Free visit", "Visita gratis"), p("We see the yard and listen to what you want.", "Vemos el patio y escuchamos lo que quiere."), p("The plan", "El plan"), p("You get a simple plan and a price.", "Recibe un plan sencillo y un precio."), p("Planting day", "Día de siembra"), p("We plant, water and clean up.", "Sembramos, regamos y limpiamos.")],
        [p("Tell us your yard", "Cuéntenos de su patio"), p("Size, sun and what you want to see.", "Tamaño, sol y lo que quiere ver."), p("We start", "Empezamos"), p("Our crew comes on the day you pick.", "Nuestro equipo llega el día que usted elija."), p("Regular visits", "Visitas regulares"), p("Weekly or every two weeks, as you prefer.", "Cada semana o cada dos semanas, como prefiera.")]
      ],
      contact: [p("Ask for your free yard visit", "Pida su visita gratis"), p("Let's plan your yard", "Planeemos su patio")]
    },
    remodeling: {
      head: [p("A new kitchen or bath, built around you", "Una cocina o baño nuevo, hecho para usted"), p("Kitchens and baths, start to finish", "Cocinas y baños, de principio a fin"), p("The room you have, rebuilt the way you want", "El cuarto que tiene, rehecho como usted quiere")],
      story: [
        { t: p("From drawing to finished room", "Del dibujo al cuarto terminado"), b: [p("We measure and draw the new layout.", "Medimos y dibujamos la nueva distribución."), p("Old cabinets and tile come out.", "Sacamos los gabinetes y las losas viejas."), p("New pieces go in and we clean up.", "Instalamos las piezas nuevas y limpiamos.")] },
        { t: p("One room at a time", "Un cuarto a la vez"), b: [p("You pick the finishes with us.", "Usted elige los acabados con nosotros."), p("We protect the rest of the house while we work.", "Protegemos el resto de la casa mientras trabajamos."), p("We walk the room with you at the end.", "Revisamos el cuarto con usted al final.")] }
      ],
      steps: [
        [p("Visit and measure", "Visita y medidas"), p("We see the space and talk about ideas.", "Vemos el espacio y hablamos de ideas."), p("Design and price", "Diseño y precio"), p("You get a drawing and a written price.", "Recibe un dibujo y un precio por escrito."), p("We build", "Construimos"), p("We work on the agreed dates.", "Trabajamos en las fechas acordadas.")],
        [p("Tell us the room", "Cuéntenos del cuarto"), p("Kitchen, bath or both.", "Cocina, baño o los dos."), p("Pick the finishes", "Elija los acabados"), p("Cabinets, counters and tile, with samples.", "Gabinetes, encimeras y losas, con muestras."), p("Final walk", "Revisión final"), p("We check every detail with you.", "Revisamos cada detalle con usted.")]
      ],
      contact: [p("Get your free estimate", "Pida su presupuesto gratis"), p("Tell us about your room", "Cuéntenos de su cuarto")]
    },
    salon: {
      head: [p("Nails done your way", "Uñas a tu manera"), p("Color, shape and care for your hands", "Color, forma y cuidado para tus manos"), p("Pick a color, sit back, relax", "Escoge un color, siéntate y relájate")],
      story: [
        { t: p("From plain to polished", "De sencillas a pintadas"), b: [p("We shape and clean each nail.", "Damos forma y limpiamos cada uña."), p("Base, color and a top coat.", "Base, color y capa final."), p("A quick dry and you are ready.", "Un secado rápido y lista.")] },
        { t: p("Your visit, step by step", "Tu visita, paso a paso"), b: [p("You choose the color and the shape.", "Escoges el color y la forma."), p("We take care of cuticles and hands.", "Cuidamos cutículas y manos."), p("We paint and seal the color.", "Pintamos y sellamos el color.")] }
      ],
      steps: [
        [p("Book a time", "Reserva una hora"), p("Call or text and pick your day.", "Llama o escribe y escoge tu día."), p("Choose your look", "Escoge tu estilo"), p("Color, length and shape.", "Color, largo y forma."), p("Relax", "Relájate"), p("We do the rest.", "Nosotras hacemos el resto.")],
        [p("Pick a service", "Escoge un servicio"), p("Manicure, pedicure or a full set.", "Manicura, pedicura o un juego completo."), p("Pick a color", "Escoge un color"), p("Try a tone before we start.", "Prueba un tono antes de empezar."), p("Enjoy", "Disfruta"), p("Leave with fresh nails.", "Sal con las uñas recién hechas.")]
      ],
      contact: [p("Book your appointment", "Reserva tu cita"), p("Save your spot", "Aparta tu lugar")]
    },
    cleaning: {
      head: [p("Come home to a clean house", "Llegue a una casa limpia"), p("Your home cleaned, your weekend free", "Su casa limpia, su fin de semana libre"), p("House cleaning on your schedule", "Limpieza de casa a su horario")],
      story: [
        { t: p("From messy to clean", "De desordenado a limpio"), b: [p("We start with the kitchen and the bathrooms.", "Empezamos por la cocina y los baños."), p("We dust, wipe and vacuum every room.", "Sacudimos, limpiamos y aspiramos cada cuarto."), p("Floors are mopped last, and we lock up.", "Trapeamos los pisos al final y cerramos.")] },
        { t: p("One visit, every room", "Una visita, todos los cuartos"), b: [p("Counters and sinks get scrubbed.", "Restregamos encimeras y lavamanos."), p("Beds are made and trash goes out.", "Tendemos las camas y sacamos la basura."), p("You walk into a fresh home.", "Usted entra a una casa fresca.")] }
      ],
      steps: [
        [p("Tell us your home", "Cuéntenos de su casa"), p("Rooms, baths and how often.", "Cuartos, baños y cada cuánto."), p("We clean", "Limpiamos"), p("Our team brings the supplies.", "Nuestro equipo trae los productos."), p("You check it", "Usted lo revisa"), p("Tell us anything you want done different.", "Díganos si quiere algo diferente.")],
        [p("Pick a day", "Escoja un día"), p("Weekly, every two weeks or once.", "Semanal, cada dos semanas o una vez."), p("Cleaning day", "Día de limpieza"), p("We follow the same list in every room.", "Seguimos la misma lista en cada cuarto."), p("Done", "Listo"), p("We send a text when we finish.", "Le mandamos un texto al terminar.")]
      ],
      contact: [p("Get a price for your home", "Pida el precio para su casa"), p("Book your first cleaning", "Reserve su primera limpieza")]
    },
    painting: {
      head: [p("Fresh paint for every room", "Pintura nueva para cada cuarto"), p("Walls, trim and cabinets, painted clean", "Paredes, molduras y gabinetes bien pintados"), p("Pick the color, we do the painting", "Usted elige el color, nosotros pintamos")],
      story: [
        { t: p("From worn walls to fresh color", "De paredes gastadas a color nuevo"), b: [p("We cover floors and furniture.", "Cubrimos pisos y muebles."), p("We patch, sand and apply primer.", "Resanamos, lijamos y aplicamos primer."), p("Two coats of color and we clean up.", "Dos manos de color y limpiamos.")] },
        { t: p("One room, one day", "Un cuarto, un día"), b: [p("We tape the edges in straight lines.", "Ponemos cinta en los bordes en línea recta."), p("Rollers on the walls, brushes on the trim.", "Rodillo en las paredes, brocha en las molduras."), p("Tape comes off and furniture goes back.", "Quitamos la cinta y devolvemos los muebles.")] }
      ],
      steps: [
        [p("Free estimate", "Presupuesto gratis"), p("We see the rooms and help with colors.", "Vemos los cuartos y le ayudamos con los colores."), p("Prep", "Preparación"), p("We cover, patch and prime.", "Cubrimos, resanamos y aplicamos primer."), p("Paint", "Pintura"), p("Clean lines, two coats.", "Líneas limpias, dos manos.")],
        [p("Pick your colors", "Elija sus colores"), p("Bring samples or ask us.", "Traiga muestras o pregúntenos."), p("Paint days", "Días de pintura"), p("We work room by room.", "Trabajamos cuarto por cuarto."), p("Walk-through", "Revisión"), p("We touch up anything you point out.", "Retocamos lo que usted nos señale.")]
      ],
      contact: [p("Get your free estimate", "Pida su presupuesto gratis"), p("Tell us which rooms", "Díganos qué cuartos")]
    },
    restaurant: {
      head: [p("Good food, a table waiting", "Buena comida, una mesa esperando"), p("Come hungry, stay for dessert", "Venga con hambre y quédese al postre"), p("Dinner with family and friends", "Una cena con familia y amigos")],
      story: [
        { t: p("From the kitchen to your table", "De la cocina a su mesa"), b: [p("The grill gets hot before we open.", "La parrilla se calienta antes de abrir."), p("Each plate is cooked when you order.", "Cada plato se cocina cuando usted lo pide."), p("It comes to your table hot.", "Llega a su mesa caliente.")] },
        { t: p("An evening here", "Una noche aquí"), b: [p("You sit down and we bring the menu.", "Se sienta y le traemos el menú."), p("Dishes come out one by one.", "Los platos salen uno por uno."), p("Coffee and dessert to finish.", "Café y postre para terminar.")] }
      ],
      steps: [
        [p("Pick a day", "Escoja un día"), p("Tell us the time and how many people.", "Díganos la hora y cuántas personas."), p("We save your table", "Le guardamos la mesa"), p("We send a text to confirm.", "Le mandamos un texto para confirmar."), p("Enjoy", "Disfrute"), p("We take care of the rest.", "Nosotros nos encargamos del resto.")],
        [p("Call or text", "Llame o escriba"), p("Reserve or order to go.", "Reserve o pida para llevar."), p("We cook", "Cocinamos"), p("Your order starts when you call.", "Su pedido empieza cuando usted llama."), p("Pick up or sit down", "Recoja o siéntese"), p("Eat here or take it home.", "Coma aquí o lléveselo a casa.")]
      ],
      contact: [p("Reserve your table", "Reserve su mesa"), p("Call to order", "Llame para pedir")]
    },
    _any: {
      head: [p("Service you can count on, close to home", "Un servicio cerca de casa"), p("Call us and we take care of it", "Llámenos y nos encargamos")],
      story: [{ t: p("How the job goes", "Cómo es el trabajo"), b: [p("We look at the job and give you a price.", "Vemos el trabajo y le damos un precio."), p("We do the work on the day we agree.", "Hacemos el trabajo el día acordado."), p("We clean up and check it with you.", "Limpiamos y lo revisamos con usted.")] }],
      steps: [[p("Call or text", "Llame o escriba"), p("Tell us what you need.", "Díganos lo que necesita."), p("Get a price", "Reciba un precio"), p("Clear and in writing.", "Claro y por escrito."), p("We do the work", "Hacemos el trabajo"), p("On the day you pick.", "El día que usted elija.")]],
      contact: [p("Get your free estimate", "Pida su presupuesto gratis")]
    }
  };
  var ALIAS = { "auto detailing": "pressure washing", pool: "pressure washing", "tree service": "landscaping", fencing: "landscaping", roofing: "remodeling", tile: "remodeling", barber: "salon", bakery: "restaurant" };
  /* the words the checker blocks as claims, plus the broken bits small brains write */
  var CLAIM = /\b(best|the finest|finest|top[- ]notch|#1|number one|perfect\w*|perfecci|expert\w*|certif\w*|licensed|insured|spotless|impecabl\w*|premium|high[- ]quality|alta calidad|hand[- ]?made|by hand|a mano|hech[ao]s? en casa|caser[ao]s?|homemade|authentic\w*|aut[eé]ntic\w*|secret|secret[ao]|family recipe|receta(s)? (de la )?familia|generation\w*|generaci\w*|tradition\w*|tradici\w*|guarantee\w*|garantiz\w*|same[- ]day|24\/7|eco[- ]friendly|ecol[oó]gic\w*|magic|magia|la mejor|el mejor|los mejores|las mejores)\b|\b(\d+|one|two|three|a few|an?|uno|una|dos|tres|pocas|pocos)\s+(or\s+\w+\s+|o\s+\w+\s+)?(hours?|days?|minutes?|weeks?|horas?|d[ií]as?|minutos?|semanas?)\b/i;

  /* sample price ranges and units per service (same list as the PC prompt), checked Dec 24 */
  function r(re, lo, hi, en, es) { return { re: re, lo: lo, hi: hi, unit: en ? p(en, es) : null }; }
  var PR = {
    "pressure washing": [r(/driveway|entrada/i, 150, 250), r(/house|casa/i, 250, 450), r(/roof|techo/i, 350, 600), r(/patio|deck|terraza/i, 150, 300), r(/fence|cerca/i, 150, 300)],
    landscaping: [r(/mow|corte/i, 40, 80, "per visit", "por visita"), r(/sod|c[eé]sped/i, 1.5, 3, "per sq ft", "por pie cuadrado"), r(/hedge|seto/i, 75, 200), r(/mulch|mantillo|flower|cantero/i, 150, 400), r(/irrigat|riego/i, 95, 250)],
    remodeling: [r(/bath|ba[nñ]o/i, 8000, 18000), r(/kitchen|cocina/i, 15000, 45000), r(/cabinet|gabinete/i, 4000, 12000), r(/counter|encimera/i, 2500, 6000), r(/tile|floor|piso|losa/i, 6, 14, "per sq ft", "por pie cuadrado")],
    salon: [r(/gel/i, 35, 50), r(/pedi/i, 45, 65), r(/acryl|acr[ií]l/i, 55, 80), r(/art|dise[nñ]o/i, 10, 25), r(/dip|inmersi/i, 45, 60)],
    cleaning: [r(/deep|profunda/i, 220, 350), r(/move|mudanza/i, 250, 400), r(/office|oficina/i, 150, 300), r(/kitchen|bath|cocina|ba[nñ]o/i, 90, 150), r(/regular|standard|weekly|semanal/i, 120, 180)],
    painting: [r(/interior/i, 2, 4, "per sq ft", "por pie cuadrado"), r(/exterior/i, 3000, 7000, "per house", "por casa"), r(/cabinet|gabinete/i, 1800, 4000), r(/drywall/i, 150, 400), r(/wash|lavado|prep/i, 200, 400)]
  };
  var UNIT = { remodeling: p("per project", "por proyecto"), salon: p("per service", "por servicio"), cleaning: p("per visit", "por visita"), "pressure washing": p("per job", "por trabajo"), landscaping: p("per job", "por trabajo"), painting: p("per job", "por trabajo") };
  function num(v) { var m = /([0-9][0-9,]*(\.[0-9]+)?)/.exec(String(v || "")); return m ? parseFloat(m[1].replace(/,/g, "")) : NaN; }
  function money(n) { return "$" + (n % 1 ? n.toFixed(2) : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")); }
  function fixPrices(fill, key) {
    var list = PR[key], n = 0, nm = function (o) { return ((o && o.name && (o.name.en || "")) + " " + (o && o.name && (o.name.es || ""))).toLowerCase(); };
    if (list && fill.sample !== false) (fill.prices || []).forEach(function (pr) {
      var t = nm(pr), hit = null; list.forEach(function (x) { if (!hit && x.re.test(t)) hit = x; });
      if (!hit) return; var v = num(pr.price);
      if (!(v >= hit.lo && v <= hit.hi)) { pr.price = money(hit.lo); n++; }
      pr.unit = hit.unit || UNIT[key] || p("per job", "por trabajo");
      pr.from = true;
    });
    /* food: a dish priced in the menu and again in the price list shows one price */
    (fill.services || []).forEach(function (s) {
      if (!s || !s.price) return; var t = nm(s);
      (fill.prices || []).forEach(function (pr) { var u = nm(pr); if (u && t && (u.indexOf(t.split(" ")[0]) >= 0) && pr.price !== s.price) { pr.price = s.price; n++; } });
    });
    return n;
  }
  function hash(s) { var h = 0; s = String(s || ""); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function pick(list, seed, k) { return list[(seed + (k || 0)) % list.length]; }
  function bad(t) { return !!t && typeof t === "object" && (CLAIM.test(t.en || "") || CLAIM.test(t.es || "") || !t.en || !t.es); }
  function apply(fill, key) {
    if (!fill || typeof fill !== "object") return 0;
    var bank = B[key] || B[ALIAS[key]] || B._any, seed = hash((fill.business || {}).name), n = 0;
    /* generic parts: always from the bank, varied by the business name */
    var st = pick(bank.story, seed, 0);
    fill.story = fill.story && typeof fill.story === "object" ? fill.story : {};
    fill.story.title = st.t; fill.story.beats = st.b.slice(); n += 4;
    var sp = pick(bank.steps, seed, 1);
    fill.process = [{ title: sp[0], text: sp[1] }, { title: sp[2], text: sp[3] }, { title: sp[4], text: sp[5] }]; n += 3;
    if (fill.contact && typeof fill.contact === "object") { fill.contact.title = pick(bank.contact, seed, 0); n++; }
    /* the model's own lines stay unless they make a claim */
    var H = fill.hero = fill.hero || {};
    if (!H.headline || bad(H.headline)) { H.headline = pick(bank.head, seed, 0); n++; }
    var city = (fill.business || {}).city || "";
    if (H.kicker && bad(H.kicker)) { H.kicker = city ? p("In " + city, "En " + city) : p("Close to home", "Cerca de casa"); n++; }
    if (H.sub && bad(H.sub)) { H.sub = p("Call or text and we give you a price.", "Llame o escriba y le damos un precio."); n++; }
    (fill.services || []).forEach(function (s) {
      if (s && s.text && bad(s.text)) { var nm = s.name || {}; s.text = p("Ask us about " + String(nm.en || "this service").toLowerCase() + ".", "Pregúntenos por " + String(nm.es || "este servicio").toLowerCase() + "."); n++; }
    });
    (fill.prices || []).forEach(function (pr) { if (pr && pr.note && bad(pr.note)) { pr.note = p("Ask for the details.", "Pregunte por los detalles."); n++; } });
    n += fixPrices(fill, key);
    return n;
  }
  root.AnimatorLines = { apply: apply, bank: B, claim: CLAIM };
})(typeof window !== "undefined" ? window : this);
