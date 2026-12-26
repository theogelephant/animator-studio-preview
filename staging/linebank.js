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
        { t: p("One room at a time", "Un cuarto a la vez"), b: [p("We tape the edges in straight lines.", "Ponemos cinta en los bordes en línea recta."), p("Rollers on the walls, brushes on the trim.", "Rodillo en las paredes, brocha en las molduras."), p("Tape comes off and furniture goes back.", "Quitamos la cinta y devolvemos los muebles.")] }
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
    /* steakhouses and parrillas: three short beats that go over the falling steak film (meat, fire, table) */
    steakhouse: {
      head: [p("Cooked over live fire", "Hecho a fuego vivo"), p("Good meat, a hot grill", "Buena carne, parrilla caliente"), p("Dinner starts at the grill", "La cena empieza en la parrilla")],
      story: [
        { t: p("From the grill to your table", "De la parrilla a su mesa"), b: [p("Salt, and a little patience.", "Sal y un poco de paciencia."), p("Then it meets the fire.", "Luego conoce el fuego."), p("Carved and brought to your table.", "Cortada y servida en su mesa.")] },
        { t: p("A night by the fire", "Una noche junto al fuego"), b: [p("A thick cut and coarse salt.", "Un corte grueso y sal gruesa."), p("High flames, then steady embers.", "Llamas altas, luego brasa pareja."), p("It rests, we slice, you sit.", "Reposa, la cortamos, usted se sienta.")] },
        { t: p("How the night goes", "Así va la noche"), b: [p("The grill gets hot before we open.", "La parrilla se calienta antes de abrir."), p("Your steak goes on when you order.", "Su corte entra cuando usted lo pide."), p("It comes to your table hot.", "Llega caliente a su mesa.")] }
      ],
      steps: [
        [p("Pick a night", "Escoja una noche"), p("Tell us the time and how many people.", "Díganos la hora y cuántas personas."), p("Pick your cut", "Escoja su corte"), p("Say how you like it cooked.", "Diga el término que le gusta."), p("Sit down", "Siéntese"), p("The grill is already hot.", "La parrilla ya está caliente.")]
      ],
      contact: [p("Save your table", "Aparte su mesa"), p("Reserve your table", "Reserve su mesa")]
    },
    /* roofers: three short beats that go over the storm film (the loose shingle at night, the bare wood at dawn, the finished roof at sunrise). No promises, no storm or insurance claims */
    roofing: {
      head: [p("New roofs and repairs", "Techos nuevos y reparaciones"), p("A roof over the rainy season", "Un techo para la temporada de lluvia"), p("From the old roof to the new one", "Del techo viejo al nuevo")],
      story: [
        { t: p("How a new roof happens", "Cómo se hace un techo"), b: [p("It starts with one loose shingle.", "Empieza con una teja suelta."), p("The old roof comes off, down to the wood.", "Quitamos el techo viejo, hasta la madera."), p("Good morning, new roof.", "Buenos días, techo nuevo.")] },
        { t: p("One roof, step by step", "Un techo, paso a paso"), b: [p("The wind finds the old shingles first.", "El viento encuentra las tejas viejas."), p("First we look at the wood below.", "Primero, a mirar la madera."), p("Morning, and a new roof.", "Amanece, con techo nuevo.")] },
        { t: p("From the first call to the ridge", "De la primera llamada a la cumbrera"), b: [p("You hear it before you see it.", "Se oye antes de verse."), p("Old shingles off, bare wood out.", "Fuera las tejas viejas, queda la madera."), p("Then the sun comes up on it.", "Y le sale el sol encima.")] }
      ],
      steps: [
        [p("Call or text", "Llame o escriba"), p("Tell us what you see, inside or out.", "Díganos qué ve, por dentro o por fuera."), p("We go up and look", "Subimos a mirar"), p("You get photos and a written price.", "Recibe fotos y un precio por escrito."), p("You pick the color", "Usted escoge el color"), p("Then we agree on a day to start.", "Después acordamos el día para empezar.")],
        [p("Send a photo", "Mande una foto"), p("A stain on the ceiling is enough.", "Con una mancha en el techo basta."), p("We measure the roof", "Medimos el techo"), p("The price comes in writing.", "El precio va por escrito."), p("We install the roof", "Ponemos el techo nuevo"), p("Wood, underlayment, then the shingles.", "Madera, membrana y después las tejas.")]
      ],
      contact: [p("Tell us about your roof", "Cuéntenos de su techo"), p("Ask us to look at it", "Pídanos que lo miremos")]
    },
    bakery: {
      head: [p("Fresh bread, warm from the oven", "Pan fresco, recién salido del horno"), p("Pastries for the morning, cakes for the party", "Pastelitos para la mañana, cakes para la fiesta"), p("Stop in for bread and coffee", "Pase por pan y café")],
      story: [
        { t: p("From the oven to the counter", "Del horno al mostrador"), b: [p("The dough rests and rises.", "La masa reposa y sube."), p("Trays go into the oven.", "Las bandejas entran al horno."), p("Warm bread reaches the counter.", "El pan caliente llega al mostrador.")] },
        { t: p("A morning at the bakery", "Una mañana en la panadería"), b: [p("Pastelitos come out golden.", "Los pastelitos salen dorados."), p("Coffee is ready at the counter.", "El café está listo en el mostrador."), p("You pick a box to take home.", "Usted escoge una caja para llevar.")] }
      ],
      steps: [
        [p("Pick your order", "Escoja su pedido"), p("Bread, pastries or a cake.", "Pan, pastelitos o un cake."), p("Call or text", "Llame o escriba"), p("Tell us the day you need it.", "Díganos el día que lo necesita."), p("Pick it up", "Recójalo"), p("It is boxed and ready.", "Está en su caja y listo.")]
      ],
      contact: [p("Order your cake", "Encargue su cake"), p("Call to order", "Llame para encargar")]
    },
    handbags: {
      head: [p("A bag for every day", "Un bolso para todos los días"), p("Leather bags in the color you want", "Bolsos de piel en el color que busca"), p("See every side of it", "Véalo por todos lados")],
      story: [
        { t: p("Hold it first", "Primero téngalo en la mano"), b: [p("Feel the leather.", "Sienta la piel."), p("Open it and see what fits.", "Ábralo y vea qué le cabe."), p("Try it on your shoulder.", "Pruébelo en el hombro.")] },
        { t: p("One bag, four colors", "Un bolso, cuatro colores"), b: [p("Start with the shape.", "Empiece por la forma."), p("Then pick the leather.", "Después escoja la piel."), p("Take home the one you love.", "Llévese el que no deja de mirar.")] }
      ],
      steps: [
        [p("Pick the bag", "Escoja el bolso"), p("Add the ones you like to your order.", "Agregue los que le gusten."), p("Send the text", "Mande el texto"), p("We tell you which colors we have.", "Le decimos qué colores tenemos."), p("Come by", "Pase por la tienda"), p("See it in your hand before you pay.", "Véalo en su mano antes de pagar.")]
      ],
      contact: [p("Ask about a bag", "Pregunte por un bolso"), p("Call the shop", "Llame a la tienda")]
    },
    "t-shirts": {
      head: [p("Your idea, printed on a shirt", "Su idea, impresa en una camiseta"), p("Shirts for teams, crews and brands", "Camisetas para equipos, negocios y marcas"), p("Pick a shirt, pick a color, wear it", "Escoja la camiseta, el color y póngasela")],
      story: [
        { t: p("From the sketch to the shirt", "Del dibujo a la camiseta"), b: [p("Send us the idea or the logo.", "Mándenos la idea o el logo."), p("We show you how it looks on the shirt.", "Le enseñamos cómo queda en la camiseta."), p("You say yes and we print.", "Usted dice que sí y la imprimimos.")] },
        { t: p("One color at a time", "Un color a la vez"), b: [p("The shirt goes flat on the press.", "La camiseta va estirada en la prensa."), p("Each ink goes on by itself.", "Cada tinta va por separado."), p("It dries, gets folded and is yours.", "Se seca, se dobla y es suya.")] }
      ],
      steps: [
        [p("Pick the shirt", "Escoja la camiseta"), p("Color, sizes and how many.", "Color, tallas y cuántas."), p("Send the design", "Mande el diseño"), p("A logo, a photo or just an idea.", "Un logo, una foto o solo una idea."), p("Say yes, then we print", "Dé el sí y la imprimimos"), p("You see it before we start.", "La ve antes de empezar.")]
      ],
      contact: [p("Start your order", "Empiece su pedido"), p("Call to order", "Llame para ordenar")]
    },
    _any: {
      head: [p("Service you can count on, close to home", "Un servicio cerca de casa"), p("Call us and we take care of it", "Llámenos y nos encargamos")],
      story: [{ t: p("How the job goes", "Cómo es el trabajo"), b: [p("We look at the job and give you a price.", "Vemos el trabajo y le damos un precio."), p("We do the work on the day we agree.", "Hacemos el trabajo el día acordado."), p("We clean up and check it with you.", "Limpiamos y lo revisamos con usted.")] }],
      steps: [[p("Call or text", "Llame o escriba"), p("Tell us what you need.", "Díganos lo que necesita."), p("Get a price", "Reciba un precio"), p("Clear and in writing.", "Claro y por escrito."), p("We do the work", "Hacemos el trabajo"), p("On the day you pick.", "El día que usted elija.")]],
      contact: [p("Get your free estimate", "Pida su presupuesto gratis")]
    }
  };
  var ALIAS = { "auto detailing": "pressure washing", pool: "pressure washing", "tree service": "landscaping", fencing: "landscaping", tile: "remodeling", barber: "salon" };
  /* the words the checker blocks as claims, plus the broken bits small brains write */
  var CLAIM = /\b(best|the finest|finest|top[- ]notch|#1|number one|perfect\w*|perfecci|expert\w*|certif\w*|licensed|insured|spotless|impecabl\w*|premium|high[- ]quality|alta calidad|hand[- ]?made|by hand|a mano|hech[ao]s? en casa|caser[ao]s?|homemade|authentic\w*|aut[eé]ntic\w*|secret|secret[ao]|family recipe|receta(s)? (de la )?familia|generation\w*|generaci\w*|tradition\w*|tradici\w*|guarantee\w*|garantiz\w*|same[- ]day|24\/7|eco[- ]friendly|ecol[oó]gic\w*|magic|magia|la mejor|el mejor|los mejores|las mejores|famous|famos[ao]s?|hand[- ]kneaded|amasad[ao]s? a mano|kneaded by hand|from scratch|desde cero)\b|\b\d{1,2}\s?(am|a\.m\.)\b|\b(\d+|one|two|three|a few|an?|uno|una|dos|tres|pocas|pocos)\s+(or\s+\w+\s+|o\s+\w+\s+)?(hours?|days?|minutes?|weeks?|horas?|d[ií]as?|minutos?|semanas?)\b/i;

  /* sample price ranges and units per service (same list as the PC prompt), checked Dec 24 */
  function r(re, lo, hi, en, es) { return { re: re, lo: lo, hi: hi, unit: en ? p(en, es) : null }; }
  var PR = {
    "pressure washing": [r(/driveway|entrada/i, 150, 250), r(/house|casa/i, 250, 450), r(/roof|techo/i, 350, 600), r(/patio|deck|terraza/i, 150, 300), r(/fence|cerca/i, 150, 300)],
    landscaping: [r(/mow|corte/i, 40, 80, "per visit", "por visita"), r(/sod|c[eé]sped/i, 1.5, 3, "per sq ft", "por pie cuadrado"), r(/hedge|seto/i, 75, 200), r(/mulch|mantillo|flower|cantero/i, 150, 400), r(/irrigat|riego/i, 95, 250)],
    remodeling: [r(/bath|ba[nñ]o/i, 8000, 18000), r(/kitchen|cocina/i, 15000, 45000), r(/cabinet|gabinete/i, 4000, 12000), r(/counter|encimera/i, 2500, 6000), r(/tile|floor|piso|losa/i, 6, 14, "per sq ft", "por pie cuadrado")],
    salon: [r(/gel/i, 35, 50), r(/pedi/i, 45, 65), r(/acryl|acr[ií]l/i, 55, 80), r(/art|dise[nñ]o/i, 10, 25), r(/dip|inmersi/i, 45, 60)],
    cleaning: [r(/deep|profunda/i, 220, 350), r(/move|mudanza/i, 250, 400), r(/office|oficina/i, 150, 300), r(/kitchen|bath|cocina|ba[nñ]o/i, 90, 150), r(/regular|standard|weekly|semanal/i, 120, 180)],
    roofing: [r(/repair|leak|reparaci|goter|fuga/i, 350, 900, "per repair", "por reparación"), r(/gutter|canal/i, 8, 16, "per linear ft", "por pie lineal"), r(/inspec/i, 100, 250, "per visit", "por visita"), r(/skylight|claraboya|tragaluz/i, 1200, 2800, "each", "cada uno"), r(/metal/i, 10, 18, "per sq ft", "por pie cuadrado"), r(/tile roof|tejas? de (barro|concreto|cemento)/i, 12, 22, "per sq ft", "por pie cuadrado"), r(/flat|plano/i, 6, 12, "per sq ft", "por pie cuadrado"), r(/roof|shingle|techo|teja/i, 5, 9, "per sq ft", "por pie cuadrado")],
    restaurant: [r(/./, 5, 70)],
    painting: [r(/interior/i, 2, 4, "per sq ft", "por pie cuadrado"), r(/exterior/i, 3000, 7000, "per house", "por casa"), r(/cabinet|gabinete/i, 1800, 4000), r(/drywall/i, 150, 400), r(/wash|lavado|prep/i, 200, 400)]
  };
  var UNIT = { roofing: p("per job", "por trabajo"), remodeling: p("per project", "por proyecto"), salon: p("per service", "por servicio"), cleaning: p("per visit", "por visita"), "pressure washing": p("per job", "por trabajo"), landscaping: p("per job", "por trabajo"), painting: p("per job", "por trabajo"), restaurant: p("per plate", "por plato"), bakery: p("each", "cada uno") };
  function num(v) { var m = /([0-9][0-9,]*(\.[0-9]+)?)/.exec(String(v || "")); return m ? parseFloat(m[1].replace(/,/g, "")) : NaN; }
  function money(n) { return "$" + (n % 1 ? n.toFixed(2) : String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")); }
  function fixPrices(fill, key) {
    var list = PR[key], n = 0, nm = function (o) { return ((o && o.name && (o.name.en || "")) + " " + (o && o.name && (o.name.es || ""))).toLowerCase(); };
    if (list && fill.sample !== false) (fill.prices || []).forEach(function (pr) {
      var t = nm(pr), hit = null; list.forEach(function (x) { if (!hit && x.re.test(t)) hit = x; });
      var v0 = num(pr.price); if (v0 > 0) pr.price = money(v0); /* "from $15" -> "$15", the design adds the from word in both languages */
      if (!hit) return; var v = num(pr.price);
      if (!(v >= hit.lo && v <= hit.hi)) { pr.price = money(hit.lo); n++; }
      pr.unit = hit.unit || UNIT[key] || p("per job", "por trabajo");
      pr.from = true;
      /* the name may not carry another unit ("Interior (per room)" next to "per sq ft") */
      if (pr.name && typeof pr.name === "object") ["en", "es"].forEach(function (l) { var a = String(pr.name[l] || ""), b = a.replace(/\s*\((per|por)\s[^)]*\)/i, "").replace(/\s+(per|por)\s+[\wáéíóúñ]+(\s+[\wáéíóúñ]+)?\s*$/i, "").trim(); if (b && b !== a) { pr.name[l] = b; n++; } });
      if (key === "painting" && /room|wall|sq|habitaci|cuarto|pared|\bpor\b|\bper\b/i.test(nm(pr))) { pr.name = /exterior/i.test(t) ? p("Exterior painting", "Pintura exterior") : /interior/i.test(t) ? p("Interior painting", "Pintura interior") : pr.name; n++; }
    });
    if (list && fill.sample !== false && Array.isArray(fill.prices)) { var seen = {}; fill.prices = fill.prices.filter(function (pr) { var k = nm(pr || {}); if (k.length > 1 && seen[k]) return false; seen[k] = 1; return true; }); }
    /* food: a dish priced in the menu and again in the price list shows one price */
    (fill.services || []).forEach(function (s) {
      if (!s || !s.price) return; var sv = num(s.price); if (sv > 0) s.price = money(sv); var t = nm(s);
      (fill.prices || []).forEach(function (pr) { var u = nm(pr); if (u && t && (u.indexOf(t.split(" ")[0]) >= 0) && pr.price !== s.price) { pr.price = s.price; n++; } });
    });
    return n;
  }

  /* Claude, Dec 24, 2026: what makes two samples of one trade look alike is settled here, not by the model
     (run 7: all 9 copied the example's theme, fonts and variant). Samples only; a real client's look stays. */
  var PAL = {
    "pressure washing": ["#2e86c1", "#17a2b8", "#1f6f8b", "#3fb3d3"], landscaping: ["#4f8a3a", "#7aa83b", "#2f6b4f", "#c08a2d"],
    remodeling: ["#b0844f", "#3d5a6c", "#8c5e3c", "#5a6b4e"], salon: ["#c76b7e", "#a85a8a", "#d08a6f", "#7a4e8c"],
    roofing: ["#ffc23d", "#f08a3c", "#e2683c", "#6fb1d6"], cleaning: ["#2fa39a", "#4a90c2", "#7ab648", "#e0822f"], painting: ["#bf4e2a", "#2f6fb0", "#d9a21b", "#3f8f6b", "#8e3b6e"],
    restaurant: ["#b8462e", "#c9802b", "#7a2e2e", "#3e6b48"], bakery: ["#d98aa0", "#c98a4b", "#e0b04f", "#8a5a3c"]
  };
  var FONTS_ALL = ["editorial", "classic", "warm", "modern"];
  var NAME_WORD = ["Alondra", "Ceiba", "Marea", "Brisa Sur", "Palmar", "Arrecife", "Mangle", "Cayo Luz", "Guayacán", "Colibrí", "Caracol", "Bahía Norte", "Jagüey", "Ámbar", "Sabal", "Corales", "Mamey", "Carey", "Garza", "Flamboyán", "Malecón", "Cenote", "Anón", "Ola Verde", "Manatí", "Sargazo", "Bucare", "Cocuyo", "Orquídea"];
  var NAME_TRADE = { "pressure washing": p("Pressure Wash", "Lavado a Presión"), landscaping: p("Landscaping", "Jardinería"), remodeling: p("Remodeling", "Remodelaciones"), salon: p("Nail Studio", "Salón de Uñas"), cleaning: p("Cleaning", "Limpieza"), painting: p("Painting", "Pintura"), restaurant: p("Kitchen", "Cocina"), steakhouse: p("Steakhouse", "Parrilla"), bakery: p("Bakery", "Panadería"), roofing: p("Roofing", "Techos"), "t-shirts": p("Tees", "Camisetas"), handbags: p("Handbags", "Bolsos") };
  /* Claude, Dec 24, 2026: a color or a business name Seba typed always wins over the variety below
     ("con color azul" came back purple). The newest message that names one wins, and in it the first color. English or Spanish, or a #hex. */
  var ASK_COLORS = [["#1f3a5f", "navy|dark blue|azul marino|azul oscuro"], ["#4fa3d1", "sky blue|light blue|celeste|azul claro"], ["#2563b0", "blue|azul|azules"], ["#1f8a8a", "teal|turquoise|turquesa"], ["#2f7d4f", "green|verde|verdes"], ["#b3272d", "red|rojo|roja|rojos"], ["#7a1f33", "burgundy|maroon|wine red|vino tinto|guinda"], ["#d9622b", "orange|naranja|anaranjado"], ["#d9a21b", "yellow|gold|golden|amarillo|amarilla|dorado|dorada"], ["#6d4a9c", "purple|violet|morado|morada|violeta"], ["#c9507f", "pink|rosado|rosada|rosa"], ["#7a5236", "brown|marron|cafe"], ["#24272c", "black|negro|negra"], ["#6b7280", "gray|grey|gris"]];
  function askedColor(said, key) {
    if (Array.isArray(said)) { for (var q = 0; q < said.length; q++) { var one = askedColor(said[q], key); if (one) return one; } return ""; }
    var t = " " + String(said || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/orange county|santa rosa|golden (beach|gate|glades)|\b(in|en|de) naranja\b|black friday|cafe(teria)? (cubano|con leche|shop)|coffee|\bun cafe\b|(instead of|en vez de|en lugar de|\bnot|\bno) (the |el )?(color )?[a-z]+|\b(from|del?) [a-z]+ (?=(to|a|al) )/g, " "), best = 1e9, hex = "";
    var food = key === "restaurant" || key === "bakery" || key === "coffee";  /* red sauce, green chile: there the word color has to be near */
    ASK_COLORS.forEach(function (c) {
      var re = new RegExp("(?:^|[^a-z])(" + c[1] + ")(?![a-z])", "g"), m;
      while ((m = re.exec(t))) { if (food && !/colou?r|theme|look|tema|tono/.test(t.slice(Math.max(0, m.index - 40), m.index + 40))) continue; if (m.index < best) { best = m.index; hex = c[0]; } }
    });
    var h = t.match(/#[0-9a-f]{6}\b/g); return h ? h[0] : hex;
  }
  function askedName(said, name) {
    name = String(name || "").trim(); said = Array.isArray(said) ? said.join("\n") : String(said || ""); if (name.length < 3) return false;
    if (/[A-ZÁÉÍÓÚÑ]/.test(name) && said.indexOf(name) >= 0) return true;
    var i = said.toLowerCase().indexOf(name.toLowerCase()); return i > 0 && /(called|named|name is|name:|llamad[oa]|se llama|nombre|nombre es)\s*["“']?\s*$/i.test(said.slice(0, i));
  }
  function fixLook(fill, key, seed, lang, said) {
    if (fill.sample === false) return 0;
    var L = fill.look = fill.look && typeof fill.look === "object" ? fill.look : {}, pal = PAL[key];
    if (pal) { L.accent = pal[seed % pal.length]; if (L.scene && L.scene !== "none") L.color = pal[(seed >>> 3) % pal.length]; }
    L.theme = (seed >>> 5) % 2 ? "charcoal" : "plaster";
    L.fonts = FONTS_ALL[(seed >>> 7) % FONTS_ALL.length];
    L.variant = (seed >>> 9) % 3;
    var ac = askedColor(said, key); if (ac) L.accent = L.color = ac;
    return 1;
  }
  function fixName(fill, key, lang, said) {
    var B = fill.business = fill.business || {}, nt = NAME_TRADE[key];
    if (fill.sample === false || !nt || askedName(said, B.name)) return 0;
    /* stable: a name already made here is kept, so edits and re-sends keep the same business */
    if (NAME_WORD.some(function (x) { return String(B.name || "").indexOf(x) >= 0; })) return 0;
    var w = NAME_WORD[hash(String(B.name || "") + String(B.city || "") + key) % NAME_WORD.length];
    var old = String(B.name || "").trim();
    B.name = lang === "es" ? nt.es + " " + w : w + " " + nt.en;
    /* the old name can also stand in the headline or a line of text: one page never shows two names */
    if (old.length > 3) ["hero", "services", "prices", "story", "contact", "gallery"].forEach(function (k) { if (fill[k]) fill[k] = (function sw(v) { if (typeof v === "string") return /^https?:/.test(v) ? v : v.split(old).join(B.name); if (Array.isArray(v)) return v.map(sw); if (v && typeof v === "object") { Object.keys(v).forEach(function (q) { v[q] = sw(v[q]); }); } return v; })(fill[k]); });
    if (B.email) B.email = "hola@" + w.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "") + String(B.city || "").toLowerCase().normalize("NFD").replace(/[^a-z]/g, "").slice(0, 6) + ".com";
    return 1;
  }
  function hash(s) { var h = 2166136261; s = String(s || ""); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 13; h = Math.imul(h, 2246822507) >>> 0; return (h ^ (h >>> 16)) >>> 0; }
  function pick(list, seed, k) { return list[(seed + (k || 0)) % list.length]; }
  var ES_FN = /\b(el|la|los|las|con|para|por|tu|su|sus|una|del|y|en|que|o)\b/gi, EN_FN = /\b(the|and|with|for|your|our|to|of|a|an|in|on|or|is|we)\b/gi;
  function spanishEn(t) { var e = (String(t).match(EN_FN) || []).length, s = (String(t).match(ES_FN) || []).length; return s >= 2 && e === 0; }
  /* a line that stops on a joining word ("Starting at", "Desde") is cut off */
  function cut(t) { return /\b(at|for|from|to|of|with|and|de|desde|a|en|con|y|por|para)\s*[.:,]?\s*$/i.test(String(t || "").trim()); }
  function bad(t) { return !!t && typeof t === "object" && (CLAIM.test(t.en || "") || CLAIM.test(t.es || "") || !t.en || !t.es || spanishEn(t.en) || cut(t.en) || cut(t.es)); }
  /* roofers (Claude, Dec 24, 2026): a roof site may not promise what a roof will survive or how long it lasts. A line that does is swapped for a plain one about the same job */
  var ROOF_NO = /protect\w*|proteg\w*|protec\w*|defen[sc]\w*|resist\w*|withstand\w*|durab\w*|longevity|long[- ]?last\w*|duradero\w*|larga vida|trusted|de confianza|specialist\w*|especialista\w*|hurricane\w*|hurac[aá]n\w*|heavy[- ]duty|storms? (don|won|can)|(stop|handle|survive|beat)s? (heavy )?storms?|warrant\w*|insur\w*|aseguran?za|licen\w*|\byears?\b|\ba[nñ]os\b|\b24\b|\bfast\b|quick\w*|r[aá]pid\w*|same[- ]day|emergenc\w*|weather[- ]?(proof|resist\w*)|waterproof\w*|impermeabil\w*/i;
  var ROOF_TXT = [
    [/leak|repair|goter|reparaci|filtraci/i, p("We find where the water gets in and close it.", "Buscamos por dónde entra el agua y lo cerramos.")],
    [/gutter|canal/i, p("Measured and hung along your roof line.", "Medidas y puestas a lo largo de su techo.")],
    [/inspec|check|revisi/i, p("We go up, take photos and tell you what we see.", "Subimos, tomamos fotos y le decimos qué vemos.")],
    [/skylight|claraboya|tragaluz/i, p("Set into the roof and sealed around the edge.", "Se monta en el techo y se sella el borde.")],
    [/metal/i, p("Long panels with few seams.", "Paneles largos con pocas uniones.")],
    [/flat|plano/i, p("For patios, additions and small buildings.", "Para patios, ampliaciones y edificios pequeños.")],
    [/roof|shingle|techo|teja/i, p("Old roof off, wood checked, new shingles on.", "Quitamos el viejo, revisamos la madera y ponemos tejas nuevas.")]
  ];
  /* each line has to speak about what the film shows at that moment, in both languages ("el tronco" for the wood deck went wrong) */
  var ROOF_SEE = [[/wind|rain|storm|night|dark|shingle|sky|roof/i, /viento|lluvia|tormenta|noche|teja|cielo|techo/i], [/wood|deck|board|plywood|old roof|bare/i, /madera|tabla|techo viejo|plywood/i], [/morning|sun|dawn|light|new|day|roof/i, /ma[nñ]ana|sol\b|amanec|luz|nuev|d[ií]as?\b|techo/i]];
  var roofSaid = "";
  /* what Seba typed himself is his to say */
  function roofNo(t) { var m = ROOF_NO.exec(t || ""); return !!m && roofSaid.indexOf(m[0].toLowerCase()) < 0; }
  /* the brain sometimes writes one language in both places */
  function twin(t) { return !!t && typeof t === "object" && String(t.en || "").trim().toLowerCase() === String(t.es || "").trim().toLowerCase(); }
  /* names in the order of PR.roofing */
  var ROOF_NAME = [p("Leak repair", "Reparación de goteras"), p("Gutters", "Canaletas"), p("Roof inspection", "Inspección de techo"), p("Skylights", "Tragaluces"), p("Metal roof", "Techo de metal"), p("Tile roof", "Techo de tejas de barro"), p("Flat roof", "Techo plano"), p("Shingle roof", "Techo de tejas")];
  function roofBad(t) { return !t || twin(t) || typeof t !== "object" || bad(t) || roofNo(t.en) || roofNo(t.es); }
  function roofer(fill, beats, said) {
    roofSaid = (Array.isArray(said) ? said.join(" ") : String(said || "")).toLowerCase();
    var n = 0, H = fill.hero || {}, city = (fill.business || {}).city || "", nm = function (o) { return ((o.name || {}).en || "") + " " + ((o.name || {}).es || ""); };
    var hit = function (o) { for (var i = 0, l = PR.roofing; i < l.length; i++) if (l[i].re.test(nm(o))) return i; return -1; };
    /* the words over the film are the Animator's own when he wrote three good short ones */
    var w = function (x) { return String(x || "").trim().split(/\s+/).length; };
    if (beats.length === 3 && beats.every(function (b) { return !roofBad(b) && w(b.en) > 1 && w(b.en) < 10 && w(b.es) < 11 && b.en.length < 46 && b.es.length < 50; }) && ROOF_SEE.every(function (r, i) { return r[0].test(beats[i].en) && r[1].test(beats[i].es); })) fill.story.beats = beats.map(function (b) { var e = function (x) { x = String(x).trim(); return /[.!?\u2026]$/.test(x) ? x : x + "."; }; return p(e(b.en), e(b.es)); });
    if (H.headline && roofBad(H.headline)) { H.headline = B.roofing.head[0]; n++; }
    if (H.kicker && roofBad(H.kicker)) { H.kicker = city ? p("Roofers in " + city, "Techeros en " + city) : p("Roofers", "Techeros"); n++; }
    if (H.sub && roofBad(H.sub)) { H.sub = p("Tell us what you need. We go up, look, and send you a written price.", "Díganos qué necesita. Subimos, miramos y le mandamos un precio por escrito."); n++; }
    /* one job, one line: a price row for a job that is already in the services gives its price to it */
    var used = {}, S = (fill.services || []).filter(function (s) { return s && s.name; }), P = (fill.prices || []).filter(function (s) { return s && s.name; });
    S.forEach(function (s) {
      if (typeof s.name === "string" || twin(s.name)) { if (typeof s.name === "string") s.name = p(s.name, s.name); var j = hit(s); if (j >= 0 && !/^metal$/i.test(s.name.en)) { s.name = ROOF_NAME[j]; n++; } }
      var i = hit(s), x = PR.roofing[i], t = ROOF_TXT.filter(function (r) { return r[0].test(nm(s)); })[0];
      if (roofBad(s.text) || /^(ask us about|ask for the|preg[uú]nt)/i.test(s.text.en)) { s.text = t ? t[1] : p("Ask us and we go up and look.", "Pregúntenos y subimos a mirar."); n++; }
      if (i < 0 || fill.sample === false) return; var row = P.filter(function (q) { return hit(q) === i; })[0], v = num((row || s).price);
      if (used[i]) { delete s.price; return; } used[i] = 1; if (!row && !s.price) return;
      s.price = money(v >= x.lo && v <= x.hi ? v : x.lo); s.unit = x.unit; s.from = true; n++;
    });
    if (fill.sample !== false) fill.prices = P.filter(function (q) { var i = hit(q); return i < 0 || !used[i]; });
    fill.prices && fill.prices.forEach(function (q) { var j = hit(q); if (j >= 0 && twin(q.name)) q.name = ROOF_NAME[j]; if (q.note && (roofBad(q.note) || /^(ask for the|pregunte)/i.test(q.note.en))) delete q.note; });
    return n;
  }
  function apply(fill, key, said) {
    if (!fill || typeof fill !== "object") return 0;
    var n = 0;
    var steak = key === "restaurant" && root.AnimatorStories && root.AnimatorStories["ember-drop"] && root.AnimatorStories["ember-drop"].fits(fill);
    n += fixName(fill, steak ? "steakhouse" : key, fill.lang_default, said);
    var bank = (steak && B.steakhouse) || B[key] || B[ALIAS[key]] || B._any, seed = hash((fill.business || {}).name);
    n += fixLook(fill, key, seed, fill.lang_default, said);
    /* generic parts: always from the bank, varied by the business name */
    var st = pick(bank.story, seed, 0);
    fill.story = fill.story && typeof fill.story === "object" ? fill.story : {};
    var own = (fill.story.beats || []).map(function (b) { return b && (b.title || b.text) ? b.text || b.title : b; });
    fill.story.title = st.t; fill.story.beats = st.b.slice(); n += 4;
    var sp = pick(bank.steps, seed, 1);
    fill.process = [{ title: sp[0], text: sp[1] }, { title: sp[2], text: sp[3] }, { title: sp[4], text: sp[5] }]; n += 3;
    if (fill.contact && typeof fill.contact === "object") { fill.contact.title = pick(bank.contact, seed, 0); n++; }
    /* the model's own lines stay unless they make a claim */
    var H = fill.hero = fill.hero || {};
    var hn = String((fill.business || {}).name || "").toLowerCase(), solo = H.headline && typeof H.headline === "object" && [H.headline.en, H.headline.es].some(function (x) { return hn && String(x || "").toLowerCase().replace(/[.!\s]+$/, "") === hn; }); /* the name alone is not a headline */
    if (!H.headline || solo || bad(H.headline)) { H.headline = pick(bank.head, seed, 0); n++; }
    var city = (fill.business || {}).city || "";
    if (H.kicker && bad(H.kicker)) { H.kicker = city ? p("In " + city, "En " + city) : p("Close to home", "Cerca de casa"); n++; }
    if (H.sub && bad(H.sub)) { H.sub = /restaurant|bakery|food|cafe|dessert|pizza|taco|steak|cake|panad|comida/i.test(String(key || "") + " " + String((fill.business || {}).trade || "")) ? p("Call to order or save a table.", "Llame para pedir o guardar su mesa.") : p("Call or text and we give you a price.", "Llame o escriba y le damos un precio."); n++; }
    (fill.services || []).forEach(function (s) {
      if (s && s.text && bad(s.text)) { var nm = s.name || {}; s.text = p("Ask us about " + String(nm.en || "this service").toLowerCase() + ".", "Pregúntenos por " + String(nm.es || "este servicio").toLowerCase() + "."); n++; }
    });
    (fill.prices || []).forEach(function (pr) { if (pr && pr.note && bad(pr.note)) { pr.note = p("Ask for the details.", "Pregunte por los detalles."); n++; } });
    n += fixPrices(fill, key);
    if (key === "roofing") n += roofer(fill, own, said);
    return n;
  }
  root.AnimatorLines = { apply: apply, askedColor: askedColor, askedName: askedName, bank: B, claim: CLAIM };
})(typeof window !== "undefined" ? window : this);
