/* Checked lines, English and Spanish side by side, for the trades that have their own story (Claude, Dec 24, 2026).
   The bigger free engines write good Spanish; the PC brain does not. So when only the PC answered the second read (designs/film.js, proof),
   he does not write here, he chooses: one line for each of the five moments, and the plain words for what the trade sells.
   story: five moments, each with lines that go with any line of the other moments. sv: [what it matches, name, texts]. steps: three each. */
(function (root) {
  "use strict";
  var S = {
    bottle: {
      names: ["Floor Four Perfume", "The Elevator Perfume", "Sunday Shirt Perfume", "Borrowed Scarf Perfume"],
      sets: [
        [["She got off on four.", "Ella se bajó en el cuatro."], ["The elevator still smells good.", "El elevador todavía huele rico."], ["The doorman wants the name.", "El portero quiere el nombre."], ["So does her ex.", "El ex también."], ["One spray. Not six.", "Una vez. No seis."]],
        [["He only came to say hi.", "Él solo vino a saludar."], ["That was Tuesday.", "Eso fue el martes."], ["The couch remembers him.", "El sofá se acuerda de él."], ["Your mother asked twice.", "Tu mamá preguntó dos veces."], ["Two sprays. Then say hi.", "Dos veces. Y saluda."]],
        [["You lent her a jacket.", "Le prestaste una chaqueta."], ["It came back smelling like this.", "Volvió oliendo así."], ["You have not washed it.", "No la has lavado."], ["It has been a month.", "Ya pasó un mes."], ["Just buy the bottle.", "Mejor compra el frasco."]],
        [["Grandpa wore this on Sundays.", "Abuelo se ponía este los domingos."], ["Only on Sundays.", "Solo los domingos."], ["Somebody found the bottle.", "Alguien encontró el frasco."], ["It was empty.", "Estaba vacío."], ["We know which one it is.", "Nosotros sabemos cuál es."]]
      ],
      price: [["Find yours", 10], ["Three samples", 18], ["Full bottle", 85], ["A gift", 95], ["Refill", 55], ["Your name on it", 15]],
      sv: [
        [/sample|discover|muestra|prueba|mini|travel|viaje/i, ["Three samples", "Tres muestras"], [["Wear each one for a whole day. Then decide.", "Usa cada una un día entero. Después decides."]]],
        [/gift|regalo|wrap|set\b/i, ["A gift", "Un regalo"], [["Tell us one thing about the person. We pick.", "Dinos una cosa de la persona. Nosotros escogemos."]]],
        [/refill|rellen/i, ["Refill", "Relleno"], [["Bring the empty bottle back. Same smell, less money.", "Trae el frasco vacío. El mismo olor, menos dinero."]]],
        [/engrav|name|letter|graba|nombre/i, ["Your name on it", "Tu nombre en el frasco"], [["Or somebody else's. We don't ask.", "O el de otra persona. No preguntamos."]]],
        [/bottle|eau|parfum|full|frasco|botella|completo/i, ["Full bottle", "Frasco completo"], [["One spray a day, it lasts about a year.", "Una vez al día, dura como un año."]]],
        [/find|consult|help|match|test|encontr|asesor|ayuda|busca/i, ["Find yours", "Encuentra el tuyo"], [["You smell three, not thirty. The $10 comes off your bottle.", "Hueles tres, no treinta. Los $10 se descuentan del frasco."]]]
      ],
      steps: [[["You smell three", "Hueles tres"], ["After four, the nose lies.", "Después de cuatro, la nariz miente."]], [["Go get a coffee", "Vete por un café"], ["It changes on your skin. Give it twenty minutes.", "Cambia en tu piel. Dale veinte minutos."]], [["Come back for one", "Vuelve por uno"], ["The one you kept smelling on your wrist.", "El que seguiste oliendo en tu muñeca."]]],
      ask: [["Who gets the bottle?", "¿Para quién es?"], ["Which floor?", "¿Qué piso?"]]
    },
    banana: {
      names: ["It Did Not Cry Tattoo", "Nine Days Of Mama Tattoo", "Nobody Starts On You Tattoo", "Goodbye Kevin Tattoo"],
      sets: [
        [["Nobody starts on you.", "Nadie empieza contigo."], ["The first one is a banana.", "La primera es una banana."], ["It did not cry.", "Ni lloró."], ["It lasted nine days.", "Duró nueve días."], ["Yours stays.", "El tuyo se queda."]],
        [["This is our first customer.", "Este es el primer cliente."], ["Hold still.", "No te muevas."], ["Very good patient.", "Se portó muy bien."], ["Then came Friday.", "Después llegó el viernes."], ["Now you.", "Ahora tú."]],
        [["He had an idea.", "Él tenía una idea."], ["Two words. For his mother.", "Dos palabras. Para su mamá."], ["She does not know yet.", "Ella no sabe todavía."], ["He did not make it to Sunday.", "No llegó al domingo."], ["You have more time.", "Tú tienes más tiempo."]],
        [["Everybody asks if it hurts.", "Todos preguntan si duele."], ["He never asked.", "Él nunca preguntó."], ["Look at him. Calm.", "Míralo. Tranquilo."], ["Nine days. Then bread.", "Nueve días. Después, pan."], ["We do not make bread with you.", "Contigo no hacemos pan."]]
      ],
      price: [["The small one", 80], ["The whole afternoon", 420], ["Goodbye, Kevin", 260], ["The same one, darker", 60], ["Letters", 120], ["Two people, same idea", 150]],
      sv: [
        [/cover|tapar|cubrir|rework|fix/i, ["Goodbye, Kevin", "Adiós, Kevin"], [["Bring the name. We bring the fish.", "Trae el nombre. Nosotros ponemos el pescado."]]],
        [/touch|refresh|retoque|color/i, ["The same one, darker", "El mismo, más oscuro"], [["The sun was there too.", "El sol también estuvo ahí."]]],
        [/letter|script|word|name|quote|letra|frase|nombre/i, ["Letters", "Letras"], [["You write it. You read it twice.", "Tú lo escribes. Lo lees dos veces."]]],
        [/couple|match|friend|pareja|amig/i, ["Two people, same idea", "Dos personas, la misma idea"], [["Sit together. Do not look at each other.", "Siéntense juntos. No se miren."]]],
        [/small|flash|fine|simple|mini|walk|peque|chiqu/i, ["The small one", "El chiquito"], [["As big as a coin. Everybody says it is the only one.", "Del tamaño de una moneda. Todos dicen que es el único."]]],
        [/custom|sleeve|large|big|session|day|portrait|black|tattoo|grande|sesi|tatua/i, ["The whole afternoon", "La tarde entera"], [["Bring something to eat. We have bananas.", "Trae algo de comer. Nosotros tenemos bananas."]]]
      ],
      steps: [[["Tell us the idea", "Cuéntanos la idea"], ["We have heard worse.", "Hemos oído peores."]], [["We draw it on paper", "Lo dibujamos en papel"], ["You read it twice. Then your cousin reads it.", "Lo lees dos veces. Después lo lee tu primo."]], [["We draw it on you", "Lo dibujamos en ti"], ["Now you know how the banana felt.", "Ya sabes lo que sintió la banana."]]],
      ask: [["What stays with you?", "¿Qué se queda contigo?"], ["Tell us the idea. All of it.", "Cuéntanos la idea. Completa."]]
    },
    sheep: {
      names: ["Fourth Sheep Mattress", "He Sleeps Here Mattress", "Zero Sheep Beds", "Three In The Morning Mattress"],
      sets: [
        [["Three in the morning.", "Tres de la mañana."], ["One sheep. Two sheep.", "Una oveja. Dos ovejas."], ["Three sheep.", "Tres ovejas."], ["The fourth one stayed.", "La cuarta se quedó."], ["Now he sleeps here.", "Ahora duerme aquí."]],
        [["You are not asleep.", "No estás durmiendo."], ["Fine. Count.", "Bueno. Cuenta."], ["That one was three.", "Esa fue la tres."], ["Excuse me. That is my side.", "Con permiso. Ese es mi lado."], ["He did not hear you.", "Ni te oyó."]],
        [["It is not the coffee.", "No es el café."], ["Here they come.", "Ahí vienen."], ["One more.", "Una más."], ["He touched the mattress. It is over.", "Tocó el colchón. Ya no hay remedio."], ["Good night to him.", "Buenas noches para él."]],
        [["Your bed is too loud.", "Tu cama hace mucho ruido."], ["One. Two. You lost count.", "Una. Dos. Perdiste la cuenta."], ["Start again.", "Empieza otra vez."], ["This one already chose.", "Esta ya escogió."], ["We have another one for you.", "Tenemos otro para ti."]]
      ],
      price: [["The one for two", 650], ["The very big one", 850], ["The kid's bed", 230], ["Goodbye to the old one", 60], ["Two pillows", 45], ["The frame", 180]],
      sv: [
        [/king|big|large|california|grande/i, ["The very big one", "El muy grande"], [["For two people and one dog who says he is small.", "Para dos personas y un perro que dice que es chiquito."]]],
        [/kid|child|twin|bunk|crib|teen|niñ/i, ["The kid's bed", "El del niño"], [["Good for sleeping. Better for jumping.", "Bueno para dormir. Mejor para brincar."]]],
        [/remov|haul|old|deliver|dispos|recycl|viejo|entrega/i, ["Goodbye to the old one", "Adiós al viejo"], [["We take it. We do not ask about the hole.", "Nos lo llevamos. No preguntamos por el hueco."]]],
        [/pillow|sheet|bedding|accessor|protector|topper|almohada|s[aá]bana/i, ["Two pillows", "Dos almohadas"], [["One of them always ends up on the floor.", "Una siempre termina en el piso."]]],
        [/frame|base|box|foundation|adjust|estructura/i, ["The frame", "La base"], [["It does not make that noise. You know which one.", "No hace ese ruido. Tú sabes cuál."]]],
        [/queen|full|mattress|foam|hybrid|spring|bed|colch/i, ["The one for two", "El de dos"], [["One moves. The other one does not find out.", "Uno se mueve. El otro ni se entera."]]]
      ],
      steps: [[["Shoes off", "Quítate los zapatos"], ["We look the other way.", "Nosotros miramos para otro lado."]], [["Lie down", "Acuéstate"], ["Ten minutes. If you snore, that is the one.", "Diez minutos. Si roncas, es ese."]], [["We bring it", "Te lo llevamos"], ["Up the stairs too. Yes, that turn.", "Por la escalera también. Sí, por esa vuelta."]]],
      ask: [["How did you sleep?", "¿Cómo dormiste?"], ["Tell us which side is yours.", "Dinos cuál es tu lado."]]
    },
    gull: {
      names: ["Just Looking Tacos", "The Bird Knows Tacos", "Not Your Taco Truck", "He Never Pays Tacos"],
      sets: [
        [["We open at eleven.", "Abrimos a las once."], ["One taco. One lime.", "Un taco. Un limón."], ["He is just looking.", "Él solo está mirando."], ["That was your taco.", "Ese era tu taco."], ["We always make two.", "Siempre hacemos dos."]],
        [["He gets here first.", "Él llega primero."], ["Do not put it there.", "No lo pongas ahí."], ["Act normal.", "Disimula."], ["We told you.", "Te lo dijimos."], ["Hold this one with two hands.", "Este agárralo con las dos manos."]],
        [["He lives on the roof.", "Él vive en el techo."], ["You only looked at your phone.", "Solo miraste el teléfono."], ["He has not eaten today. He says.", "Hoy no ha comido. Dice él."], ["Now he ate.", "Ya comió."], ["Your turn.", "Te toca a ti."]],
        [["Eleven o'clock. He is here.", "Las once. Ya está aquí."], ["This one has your name.", "Este tiene tu nombre."], ["He can read.", "Él sabe leer."], ["He took the napkin too.", "Se llevó hasta la servilleta."], ["The next one is on us.", "El otro va por nosotros."]]
      ],
      price: [["Three tacos", 13], ["Your party", 480], ["Lunch at work", 260], ["One for the bird", 4], ["Breakfast tacos", 9], ["Something cold", 3]],
      sv: [
        [/bird|extra|side|single|one taco|gull|p[aá]jaro/i, ["One for the bird", "Uno para el pájaro"], [["He never pays. Somebody has to.", "Él nunca paga. Alguien tiene que hacerlo."]]],
        [/breakfast|morning|egg|desayuno|huevo/i, ["Breakfast tacos", "Tacos de desayuno"], [["Until the eggs are gone. Then it is lunch.", "Hasta que se acaben los huevos. Después es almuerzo."]]],
        [/drink|agua|soda|jarrito|beverage|refresco|bebida/i, ["Something cold", "Algo frío"], [["You are going to need it. The red one is not joking.", "Lo vas a necesitar. La roja no está jugando."]]],
        [/office|lunch|corporate|work|oficina|almuerzo|trabajo/i, ["Lunch at work", "Almuerzo en el trabajo"], [["Your boss is going to say it was their idea.", "Tu jefe va a decir que fue idea suya."]]],
        [/cater|party|event|wedding|birthday|private|fiesta|evento/i, ["Your party", "Tu fiesta"], [["We bring the truck. You bring the cousins.", "Nosotros llevamos el camión. Tú trae a los primos."]]],
        [/taco|plate|combo|menu|truck|plato/i, ["Three tacos", "Tres tacos"], [["Nobody orders one.", "Nadie pide uno."]]]
      ],
      steps: [[["You order", "Pides"], ["Say how spicy. Be honest.", "Di qué tan picante. Sé sincero."]], [["You wait", "Esperas"], ["Five minutes. Keep one hand over the salsa.", "Cinco minutos. Tapa la salsa con la mano."]], [["You turn around", "Te volteas"], ["With the taco. Never without the taco.", "Con el taco. Nunca sin el taco."]]],
      ask: [["How many tacos?", "¿Cuántos tacos?"], ["Say one more. For the bird.", "Di uno más. Para el pájaro."]]
    },
    carlos: {
      names: ["Poor Carlos Striping", "Almost Dry Striping", "Not Here Carlos Striping", "Two Fingers Dry Striping"],
      sets: [
        [["This is Carlos.", "Este es Carlos."], ["He is watching the wet paint.", "Está cuidando la pintura fresca."], ["No. No. Not here.", "No. No. Aquí no."], ["It was almost dry.", "Ya casi estaba seca."], ["We paint it again. Carlos is fine.", "La pintamos otra vez. Carlos está bien."]],
        [["Carlos works nights.", "Carlos trabaja de noche."], ["He has one job.", "Tiene un solo trabajo."], ["Lady. The cone. The cone.", "Señora. El cono. El cono."], ["She says she did not see him.", "Dice que no lo vio."], ["Carlos wants a raise.", "Carlos quiere un aumento."]],
        [["One line. Very white.", "Una línea. Muy blanca."], ["Nobody touch it, please.", "Que nadie la toque, por favor."], ["The whole lot is empty.", "Todo el parqueo está vacío."], ["He parked on this one.", "Se paró en esta."], ["We have more paint.", "Tenemos más pintura."]],
        [["He never talks.", "Nunca habla."], ["Ten more minutes, Carlos.", "Diez minutos más, Carlos."], ["Here comes your cousin.", "Ahí viene tu primo."], ["Now we have two lines.", "Ahora tenemos dos líneas."], ["Carlos got up by himself.", "Carlos se paró solo."]]
      ],
      price: [["Paint the lines again", 550], ["A new lot", 1100], ["Arrows and letters", 160], ["Black coat", 1700], ["Fill the holes", 240], ["Numbers", 95]],
      sv: [
        [/seal|coat|black|asphalt surface|sell/i, ["Black coat", "Capa negra"], [["Two days without cars. We know, we know.", "Dos días sin carros. Ya sabemos, ya sabemos."]]],
        [/pothole|crack|hole|patch|repair|hueco|bache|grieta/i, ["Fill the holes", "Tapar los huecos"], [["The one by the entrance. Everybody knows it.", "El de la entrada. Todo el mundo lo conoce."]]],
        [/arrow|letter|stencil|symbol|sign|fire|flecha|letra/i, ["Arrows and letters", "Flechas y letras"], [["The arrow says left. Your cousin goes right.", "La flecha dice izquierda. Tu primo va a la derecha."]]],
        [/number|stall|reserv|curb|bumper|stop|n[uú]mero/i, ["Numbers", "Números"], [["Each neighbor has a number. The fight is over.", "Cada vecino tiene su número. Se acabó la pelea."]]],
        [/new|layout|design|warehouse|nuevo|dise/i, ["A new lot", "Un parqueo nuevo"], [["We draw where everybody goes. Nobody listens.", "Dibujamos dónde va cada quien. Nadie hace caso."]]],
        [/re.?strip|strip|line|paint|mark|pint|l[ií]nea/i, ["Paint the lines again", "Pintar las líneas otra vez"], [["The same lines. Now you can see them.", "Las mismas líneas. Ahora se ven."]]]
      ],
      steps: [[["Everybody moves the car", "Todos mueven el carro"], ["There is always one that stays.", "Siempre hay uno que se queda."]], [["We paint", "Pintamos"], ["At night, when nobody is shopping.", "De noche, cuando nadie está comprando."]], [["Carlos stays", "Carlos se queda"], ["He does not talk. He does not move. Usually.", "No habla. No se mueve. Casi nunca."]]],
      ask: [["How many cars fit in your lot?", "¿Cuántos carros caben en tu parqueo?"], ["Send a photo from the door.", "Manda una foto desde la puerta."]]
    },
    tale: {
      names: ["Two Limes Fishing", "By Sunday Fishing", "It Had A Name Fishing", "Next To A Lime Fishing"],
      sets: [
        [["We caught a fish.", "Cogimos un pescado."], ["On Monday it was this big.", "El lunes era así de grande."], ["On Wednesday it was this big.", "El miércoles era así de grande."], ["By Sunday it had a name.", "El domingo ya tenía nombre."], ["This is the photo.", "Esta es la foto."]],
        [["It was a nice little fish.", "Era un pescadito lindo."], ["He told his wife first.", "Primero se lo contó a la esposa."], ["Then he told his brother.", "Después se lo contó al hermano."], ["Then he told the barber.", "Después se lo contó al barbero."], ["We were there.", "Nosotros estábamos ahí."]],
        [["One fish. One lime.", "Un pescado. Un limón."], ["It jumped a little.", "Saltó un poquito."], ["It jumped over the boat.", "Saltó por encima del barco."], ["It covered the sun.", "Tapó el sol."], ["Ask for the photo.", "Pide la foto."]],
        [["He was very happy.", "Estaba muy contento."], ["It is already growing.", "Ya está creciendo."], ["It pulled the boat.", "Arrastró el barco."], ["His mother in law believed it.", "La suegra se lo creyó."], ["Sorry. We have the photo.", "Perdón. Tenemos la foto."]]
      ],
      price: [["Half a day", 550], ["The whole day", 950], ["Kids and grandpa", 420], ["At night", 600], ["Close to the bridge", 380], ["Your own boat, our guide", 300]],
      sv: [
        [/kid|famil|child|beginner|grand|niñ|familia/i, ["Kids and grandpa", "Niños y abuelo"], [["Close to the coast. Grandpa brings the stories.", "Cerca de la costa. Abuelo trae los cuentos."]]],
        [/night|sunset|shark|evening|noche|tibur/i, ["At night", "De noche"], [["The fish are awake. You, we will see.", "Los pescados están despiertos. Tú, ya veremos."]]],
        [/inshore|flats|bay|bridge|fly|bah[ií]a|puente/i, ["Close to the bridge", "Cerca del puente"], [["The water does not move. Your uncle does.", "El agua no se mueve. Tu tío sí."]]],
        [/guide only|your boat|private guide|lesson|teach|clase/i, ["Your own boat, our guide", "Tu bote, nuestro guía"], [["You drive. We say left.", "Tú manejas. Nosotros decimos izquierda."]]],
        [/full|whole|all.?day|offshore|deep|entero|completo|altura/i, ["The whole day", "El día entero"], [["Bring your own sandwich. Do not share it.", "Trae tu propio sándwich. No lo compartas."]]],
        [/half|charter|trip|fishing|medio|pesca/i, ["Half a day", "Medio día"], [["Four hours. Three of them talking.", "Cuatro horas. Tres son de conversar."]]]
      ],
      steps: [[["Be here at five", "Llega a las cinco"], ["In the morning, yes.", "De la mañana, sí."]], [["We go out", "Salimos"], ["Phone away. There is no signal, do not look for it.", "Guarda el teléfono. No hay señal, no la busques."]], [["We take the photo", "Tomamos la foto"], ["With a lime next to it. We know you.", "Con un limón al lado. Te conocemos."]]],
      ask: [["Which day do we go?", "¿Qué día salimos?"], ["Tell us how many people.", "Dinos cuántos son."]]
    },
    jaws: {
      names: ["He Says Every Day Dental", "A Little Less Dental", "Big Sticker Dental", "Only On Tuesdays Dental"],
      sets: [
        [["He has an appointment at ten.", "Tiene cita a las diez."], ["Open, please.", "Abre, por favor."], ["A little less.", "Un poquito menos."], ["Do you floss?", "¿Usas hilo dental?"], ["He says every day.", "Dice que todos los días."]],
        [["He says he is almost here.", "Dice que ya casi llega."], ["Say ah.", "Di ah."], ["That is a big ah.", "Qué ah tan grande."], ["When was the last time?", "¿Cuándo fue la última vez?"], ["He does not remember.", "No se acuerda."]],
        [["We can see you.", "Te estamos viendo."], ["Good. Now open.", "Muy bien. Ahora abre."], ["Not that much.", "No tanto."], ["Did you have candy today?", "¿Comiste caramelo hoy?"], ["He says it was his cousin.", "Dice que fue su primo."]],
        [["It is ten fifteen.", "Son las diez y cuarto."], ["There he is.", "Ahí está."], ["We only need the front.", "Solo queremos ver el frente."], ["Is that a leaf?", "¿Eso es una hoja?"], ["See you in six months.", "Nos vemos en seis meses."]]
      ],
      price: [["The cleaning", 95], ["A cavity", 160], ["Whitening", 250], ["The first visit for kids", 60], ["Braces", 2900], ["The one in the back", 280]],
      sv: [
        [/kid|child|pediatric|family|niñ/i, ["The first visit for kids", "La primera visita de los niños"], [["They can bring the dinosaur.", "Pueden traer el dinosaurio."]]],
        [/white|bright|cosmetic|veneer|blanque/i, ["Whitening", "Blanqueamiento"], [["No coffee for two days. We are sorry.", "Dos días sin café. Lo sentimos."]]],
        [/brace|align|ortho|straight|bracket|ortodon/i, ["Braces", "Brackets"], [["Pick the color. You can change your mind.", "Escoge el color. Puedes cambiar de idea."]]],
        [/extract|wisdom|root|crown|implant|saca|muela|corona|implante/i, ["The one in the back", "La de atrás"], [["You know which one.", "Tú sabes cuál."]]],
        [/fill|cavit|decay|repair|caries|empaste|relleno/i, ["A cavity", "Una caries"], [["It was the candy. It is always the candy.", "Fue el caramelo. Siempre es el caramelo."]]],
        [/clean|check|exam|hygiene|visit|limpieza|revis/i, ["The cleaning", "La limpieza"], [["Every six months. Not every six years.", "Cada seis meses. No cada seis años."]]]
      ],
      steps: [[["Come in and sit", "Entra y siéntate"], ["The chair goes back. Everybody grabs it.", "La silla se echa para atrás. Todos se agarran."]], [["We look", "Miramos"], ["Then we ask you things while your mouth is full.", "Y te preguntamos cosas con la boca llena."]], [["Pick a sticker", "Escoge una calcomanía"], ["Grown people too.", "Los grandes también."]]],
      ask: [["When was the last time?", "¿Cuándo fue la última vez?"], ["We are not mad at you.", "No estamos bravos contigo."]]
    },
    storm: {
      names: ["Not Our Chair Shutters", "Chair In The Palm Shutters", "Grandma Won Shutters", "It Did Not Turn Shutters"],
      sets: [
        [["It is going to turn.", "Eso va a coger para otro lado."], ["It did not turn.", "No cogió para otro lado."], ["Close everything.", "Cierra todo."], ["Grandma won at dominoes.", "Abuela ganó en el dominó."], ["That is not our chair.", "Esa silla no es de nosotros."]],
        [["They say that every year.", "Eso lo dicen todos los años."], ["This year they were right.", "Este año tenían razón."], ["One hand. Slowly.", "Con una mano. Despacio."], ["Nobody misses the TV.", "Nadie extraña la tele."], ["Whose chair is that?", "¿De quién es esa silla?"]],
        [["Look at that sky.", "Mira qué cielo."], ["Do not look now.", "Ahora no mires."], ["Now it is just noise.", "Ahora es puro ruido."], ["Uncle Tito is cheating.", "Tío Tito está haciendo trampa."], ["We have a new chair.", "Tenemos silla nueva."]],
        [["It is only a little wind.", "Es solo un poquito de viento."], ["That was a chair.", "Eso era una silla."], ["Now we close.", "Ahora sí cerramos."], ["Grandma did not even look.", "Abuela ni miró."], ["The chair is still up there.", "La silla sigue allá arriba."]]
      ],
      price: [["Accordion shutters", 22], ["Metal panels", 12], ["A stuck shutter", 95], ["We close them for you", 120], ["The big glass door", 480], ["One window that rolls down", 690]],
      sv: [
        [/stuck|repair|fix|track|repara|trabad|arregl/i, ["A stuck shutter", "Una contraventana trabada"], [["It was fine in 2017.", "En el 2017 servía."]]],
        [/panel|plywood|removable|paneles/i, ["Metal panels", "Paneles de metal"], [["Number them this time.", "Esta vez ponles número."]]],
        [/close|open|put up|take down|service|season|cerrar|quitar|poner/i, ["We close them for you", "Te las cerramos nosotros"], [["You stay with your mother.", "Tú quédate con tu mamá."]]],
        [/door|patio|sliding|lanai|puerta|balc/i, ["The big glass door", "La puerta grande de vidrio"], [["The one everybody looks at first.", "La que todo el mundo mira primero."]]],
        [/roll|motor|electric|enrollable/i, ["One window that rolls down", "Una ventana que baja sola"], [["One button. Grandma keeps the remote.", "Un botón. Abuela tiene el control."]]],
        [/accordion|shutter|install|bahama|colonial|acorde|contraventana|instal/i, ["Accordion shutters", "Contraventanas de acordeón"], [["One hand. The other one holds the coffee.", "Con una mano. En la otra, el café."]]]
      ],
      steps: [[["Count the windows", "Cuenta las ventanas"], ["The bathroom one too. Everybody forgets it.", "La del baño también. A todos se les olvida."]], [["We measure", "Medimos"], ["On a day with sun, please.", "Un día de sol, por favor."]], [["Try them once", "Pruébalas una vez"], ["Close, open, coffee.", "Cierra, abre, café."]]],
      ask: [["How many windows?", "¿Cuántas ventanas?"], ["Count the bathroom one too.", "Cuenta también la del baño."]]
    },
    grass: {
      names: ["Too Much Grass Septic", "Only Right There Septic", "Nine Years Septic", "Not The Fertilizer Septic"],
      sets: [
        [["What beautiful grass.", "Qué grama tan linda."], ["Only right there.", "Ahí nada más."], ["It was not the fertilizer.", "No era el abono."], ["Nobody opened it in nine years.", "Nadie lo abrió en nueve años."], ["Now the grass is boring.", "Ahora la grama es aburrida."]],
        [["You are proud of this grass.", "Esta grama te da orgullo."], ["The rest is dry.", "El resto está seco."], ["It eats very well.", "Come muy bien."], ["There was a tank here.", "Aquí había un tanque."], ["Nobody will ask about it now.", "Ya nadie te va a preguntar."]],
        [["You never watered it.", "Nunca la regaste."], ["It is a perfect rectangle.", "Es un rectángulo perfecto."], ["Grass does not do that.", "La grama no hace eso."], ["Now you know where it is.", "Ya sabes dónde está."], ["Much better. Much uglier.", "Mucho mejor. Mucho más fea."]],
        [["The neighbor takes photos of it.", "El vecino le toma fotos."], ["He never asks why.", "Nunca pregunta por qué."], ["Please step back a little.", "Échate un poquito para atrás."], ["It was very, very full.", "Estaba muy, muy lleno."], ["You can have the party.", "Ya puedes hacer la fiesta."]]
      ],
      price: [["Pump the tank", 325], ["Find the tank", 95], ["Look before you buy", 275], ["The drain field", 450], ["A new lid", 180], ["The kitchen drain at a restaurant", 240]],
      sv: [
        [/inspect|buy|sale|report|camera|inspecci|comprar/i, ["Look before you buy", "Revisar antes de comprar"], [["You looked at the kitchen. We look here.", "Tú miraste la cocina. Nosotros miramos aquí."]]],
        [/drain ?field|leach|line|field|repair|campo|drenaje|repara/i, ["The drain field", "El campo de drenaje"], [["If the grass squeaks, call.", "Si la grama hace ruido de agua, llama."]]],
        [/grease|restaurant|commercial|grasa|restaurante/i, ["The kitchen drain at a restaurant", "La trampa de grasa del restaurante"], [["Before lunch. Always before lunch.", "Antes del almuerzo. Siempre antes del almuerzo."]]],
        [/find|locat|dig|encontrar|buscar/i, ["Find the tank", "Encontrar el tanque"], [["The last owner said it was by the mango tree.", "El dueño anterior dijo que estaba por la mata de mango."]]],
        [/lid|riser|cover|install|new|tapa|instal/i, ["A new lid", "Una tapa nueva"], [["The old one is under the grill.", "La vieja está debajo de la parrilla."]]],
        [/pump|tank|septic|empty|clean|vaci|tanque|limpi/i, ["Pump the tank", "Vaciar el tanque"], [["Every three years. Not every nine.", "Cada tres años. No cada nueve."]]]
      ],
      steps: [[["Look at the grass", "Mira la grama"], ["There is one part you love. That is it.", "Hay un pedazo que te encanta. Es ese."]], [["We open the lid", "Abrimos la tapa"], ["You can stay inside. Everybody does.", "Quédate adentro. Todo el mundo lo hace."]], [["The truck leaves", "Se va el camión"], ["We do not talk about it at dinner.", "De eso no se habla en la cena."]]],
      ask: [["Where is the good grass?", "¿Dónde está la grama linda?"], ["When was the last time?", "¿Cuándo fue la última vez?"]]
    },
    family: {
      names: ["Two Hundred Photos Studio", "Somebody Blinked Photos", "That Was The Smile Studio", "Okay One More Photos"],
      sets: [
        [["Everybody smile.", "Sonrían."], ["That was the smile.", "Esa fue la sonrisa."], ["Somebody blinked.", "Alguien parpadeó."], ["Where did the other one go?", "¿Y el otro dónde está?"], ["Two hundred photos. This one.", "Doscientas fotos. Esta."]],
        [["Look over here.", "Miren para acá."], ["They are very happy.", "Están muy contentos."], ["Not that one.", "Esa no."], ["One of you left.", "Uno de ustedes se fue."], ["Nobody move. We have it.", "Nadie se mueva. Ya la tenemos."]],
        [["Say cheese.", "Digan whisky."], ["Nobody said cheese.", "Nadie dijo whisky."], ["Again. With both eyes.", "Otra vez. Con los dos ojos."], ["We can see you.", "Te estamos viendo."], ["Your mother wants this one big.", "Tu mamá quiere esta en grande."]],
        [["It only takes one second.", "Es un segundo nada más."], ["He does this at home too.", "En la casa es igual."], ["Who closed one eye?", "¿Quién cerró un ojo?"], ["He does not like photos.", "A él no le gustan las fotos."], ["Now he shows it to everybody.", "Ahora se la enseña a todo el mundo."]]
      ],
      price: [["The whole family", 250], ["A quinceañera", 600], ["A new baby", 220], ["A photo for work", 90], ["The wedding", 1200], ["Fix an old photo", 60]],
      sv: [
        [/quince|sweet|birthday|party|event|cumple|fiesta/i, ["A quinceañera", "Unos quince"], [["Fourteen cousins. One staircase.", "Catorce primos. Una escalera."]]],
        [/baby|newborn|maternity|pregnan|beb[eé]|embaraz/i, ["A new baby", "Un bebé recién nacido"], [["The baby sleeps. We whisper.", "El bebé duerme. Hablamos bajito."]]],
        [/wedding|engage|couple|boda|pareja/i, ["The wedding", "La boda"], [["Somebody cries. It is always the uncle.", "Alguien llora. Siempre es el tío."]]],
        [/head|work|business|corporate|passport|trabajo|negocio/i, ["A photo for work", "Una foto para el trabajo"], [["So you can take down the one from the wedding.", "Para que quites la de la boda."]]],
        [/print|album|restor|old|retouch|edit|frame|[aá]lbum|vieja/i, ["Fix an old photo", "Arreglar una foto vieja"], [["The one with the coffee stain.", "La que tiene la mancha de café."]]],
        [/family|portrait|kid|group|session|mini|pet|familia|retrato/i, ["The whole family", "La familia completa"], [["Even the one who does not like photos.", "Hasta el que no le gustan las fotos."]]]
      ],
      steps: [[["Pick a place", "Escoge el lugar"], ["Your yard is fine. Move the hose.", "Tu patio sirve. Quita la manguera."]], [["Come as you are", "Vengan como son"], ["Not everybody in white. Please.", "Todos de blanco no. Por favor."]], [["Pick one", "Escoge una"], ["Your mother will pick another one.", "Tu mamá va a escoger otra."]]],
      ask: [["Who never smiles?", "¿Quién nunca se ríe?"], ["How many are you?", "¿Cuántos son?"]]
    },
    phone: {
      names: ["Face Down Phone Repair", "Do Not Look Phone Repair", "Your Mother Called Phone Repair", "No More Rice Phone Repair"],
      sets: [
        [["It is still falling.", "Todavía está cayendo."], ["Face down. Of course.", "Boca abajo. Claro."], ["Maybe it is fine.", "A lo mejor no le pasó nada."], ["It is not fine.", "Sí le pasó."], ["Fixed. Your mother called.", "Listo. Te llamó tu mamá."]],
        [["You had it in your hand.", "Lo tenías en la mano."], ["Do not turn it over.", "No lo voltees."], ["Stay here. Think of the beach.", "Quédate aquí. Piensa en la playa."], ["Somebody had to look.", "Alguien tenía que mirar."], ["Fourteen calls. All from her.", "Catorce llamadas. Todas de ella."]],
        [["The case was in the mail.", "El forro venía en camino."], ["That sound was not good.", "Ese ruido no fue bueno."], ["If nobody looks, it is fine.", "Si nadie mira, está bien."], ["We looked.", "Miramos."], ["Breathe. Call your mother.", "Respira. Llama a tu mamá."]],
        [["You can still catch it.", "Todavía lo puedes agarrar."], ["You did not catch it.", "No lo agarraste."], ["Give it a minute.", "Dale un minuto."], ["Now it looks like a map.", "Ahora parece un mapa."], ["No more map. She is worried.", "Ya no hay mapa. Ella está preocupada."]]
      ],
      price: [["A new screen", 89], ["A new battery", 59], ["It does not charge", 35], ["It fell in water", 49], ["The computer is slow", 69], ["The back glass", 79]],
      sv: [
        [/back (glass|cover)|camera|housing|trasera|c[aá]mara/i, ["The back glass", "El vidrio de atrás"], [["You found out it had a back.", "Ahí supiste que tenía vidrio atrás."]]],
        [/screen|display|glass|crack|lcd|pantalla|vidrio/i, ["A new screen", "Una pantalla nueva"], [["You can stop cutting your thumb.", "Ya no te cortas el dedo."]]],
        [/batter|power|bater[ií]a/i, ["A new battery", "Una batería nueva"], [["It died at 40 percent. It was lying.", "Se apagó en 40 por ciento. Era mentira."]]],
        [/charg|port|plug|cable|carga|puerto/i, ["It does not charge", "No carga"], [["It is pocket lint. It is almost always pocket lint.", "Es pelusa del bolsillo. Casi siempre es pelusa."]]],
        [/water|liquid|wet|spill|agua|mojad/i, ["It fell in water", "Se cayó al agua"], [["You do not have to tell us which water.", "No tienes que decirnos qué agua."]]],
        [/laptop|computer|tablet|ipad|data|software|virus|slow|computadora|tableta/i, ["The computer is slow", "La computadora está lenta"], [["You have ninety tabs open. We counted.", "Tienes noventa pestañas abiertas. Las contamos."]]]
      ],
      steps: [[["Turn it over", "Voltéalo"], ["We look first. You can close your eyes.", "Nosotros miramos primero. Tú cierra los ojos."]], [["Hear the price", "Oye el precio"], ["Before we open anything.", "Antes de abrir nada."]], [["Call your mother", "Llama a tu mamá"], ["She thinks something happened.", "Ella cree que pasó algo."]]],
      ask: [["How did it land?", "¿Cómo cayó?"], ["Did you look already?", "¿Ya miraste?"]]
    },
    cactus: {
      names: ["Only Dramatic Plant Shop", "Less Water Plant Shop", "It Met You Plant Shop", "Stop Watering Plant Shop"],
      sets: [
        [["It lives in the desert.", "Vive en el desierto."], ["With no water. For years.", "Sin agua. Por años."], ["Then it met you.", "Hasta que te conoció."], ["You only wanted to help.", "Tú solo querías ayudar."], ["It is not dead. It is dramatic.", "No está muerto. Es dramático."]],
        [["It is a very strong plant.", "Es una planta muy fuerte."], ["Nothing can kill it.", "Nada la puede matar."], ["You said: watch this.", "Tú dijiste: mira esto."], ["That was the third glass.", "Ese fue el tercer vaso."], ["We leave it alone. It works.", "La dejamos tranquila. Funciona."]],
        [["Nobody waters the desert.", "Nadie riega el desierto."], ["It never complained.", "Nunca se quejó."], ["You felt sorry for it.", "A ti te dio pena."], ["That is not love. That is soup.", "Eso no es amor. Es sopa."], ["It wants to be ignored.", "Quiere que la ignoren."]],
        [["It had a quiet life.", "Tenía una vida tranquila."], ["Sun. Rocks. More sun.", "Sol. Piedras. Más sol."], ["Now it has a roommate.", "Ahora vive contigo."], ["Put the glass down.", "Suelta el vaso."], ["Look who is standing.", "Mira quién se paró."]]
      ],
      price: [["A plant you cannot kill", 28], ["Plant doctor", 20], ["New pot, new dirt", 35], ["We water while you travel", 45], ["Somebody comes to look at your house", 60], ["A plastic one", 15]],
      sv: [
        [/doctor|rescue|sick|clinic|revive|health|care|consult|advice|doctora|cuidado/i, ["Plant doctor", "Doctora de plantas"], [["Bring it in a bag. Do not cry in the car.", "Tráela en una bolsa. No llores en el carro."]]],
        [/pot|soil|dirt|maceta|tierra|trasplante/i, ["New pot, new dirt", "Maceta nueva, tierra nueva"], [["It has lived in that plastic cup since March.", "Vive en ese vasito de plástico desde marzo."]]],
        [/travel|vacation|sitting|water|riego|viaj/i, ["We water while you travel", "Regamos mientras viajas"], [["Your neighbor said yes. Your neighbor forgot.", "Tu vecino dijo que sí. A tu vecino se le olvidó."]]],
        [/style|styling|design|home|office|visit|install|casa|oficina|visita/i, ["Somebody comes to look at your house", "Alguien va a ver tu casa"], [["We tell you which corner is a cemetery.", "Te decimos qué esquina es un cementerio."]]],
        [/fake|plastic|silk|artificial|gift|plástic|regalo/i, ["A plastic one", "Una de plástico"], [["Very healthy. Nobody has to know.", "Muy sana. Nadie tiene que saber."]]],
        [/plant|cactus|succulent|starter|easy|tree|planta|suculenta/i, ["A plant you cannot kill", "Una planta que no puedes matar"], [["People have tried.", "La gente lo ha intentado."]]]
      ],
      steps: [[["Tell the truth", "Di la verdad"], ["How many did you kill? We will not write it down.", "¿Cuántas mataste? No lo vamos a anotar."]], [["Show us the window", "Enséñanos la ventana"], ["One photo at noon. That one decides, not you.", "Una foto al mediodía. Ella decide, no tú."]], [["Take it home", "Llévatela a casa"], ["Say hello. Then leave it alone.", "Salúdala. Después déjala tranquila."]]],
      ask: [["What did you do to it?", "¿Qué le hiciste?"], ["How much water did you give it?", "¿Cuánta agua le echaste?"]]
    },
    vet: {
      names: ["He Was Fine Animal Clinic", "Carrier Day Animal Clinic", "Just The Fur Animal Clinic", "Seventeen Pounds Animal Clinic"],
      sets: [
        [["He was fine.", "Él estaba bien."], ["Then he saw the carrier.", "Hasta que vio la jaula."], ["He told the whole street.", "Se lo contó a toda la cuadra."], ["She scratched his chin.", "Ella le rascó la barbilla."], ["He will never admit it.", "Nunca lo va a admitir."]],
        [["It was a good morning.", "Era una buena mañana."], ["You touched the carrier.", "Tocaste la jaula."], ["Now the neighbors know.", "Ahora lo saben los vecinos."], ["Wait. That is nice.", "Espera. Eso está rico."], ["You did not see that.", "Tú no viste nada."]],
        [["He had plans today.", "Él tenía planes hoy."], ["He knows that sound.", "Él conoce ese ruido."], ["He is singing about you.", "Está cantando de ti."], ["He forgot he was mad.", "Se le olvidó que estaba bravo."], ["Now he remembers.", "Ya se acordó."]],
        [["Look how calm.", "Mira qué tranquilo."], ["He is not going.", "Él no va."], ["He went.", "Fue."], ["He has a favorite doctor.", "Tiene una doctora favorita."], ["Do not tell anybody.", "No se lo digas a nadie."]]
      ],
      price: [["Checkup", 65], ["Vaccines", 35], ["Teeth cleaning", 320], ["Nail trim", 25], ["Blood test", 95], ["We come to your house", 120]],
      sv: [
        [/teeth|dental|tooth|diente|dentadura/i, ["Teeth cleaning", "Limpieza dental"], [["He sleeps. We go in.", "Él duerme. Nosotros entramos."]]],
        [/vaccin|shot|vacuna/i, ["Vaccines", "Vacunas"], [["One second. He will talk about it for a week.", "Un segundo. Va a hablar de eso una semana."]]],
        [/nail|claw|trim|uña/i, ["Nail trim", "Corte de uñas"], [["Two of us. One of him. It is fair.", "Dos de nosotros. Uno de él. Es justo."]]],
        [/blood|lab|test|sangre|examen de/i, ["Blood test", "Análisis de sangre"], [["He looks away. You look away too.", "Él mira para otro lado. Tú también."]]],
        [/home|house|mobile|casa|domicilio/i, ["We come to your house", "Vamos a tu casa"], [["He will be under the bed. We bring a flashlight.", "Va a estar debajo de la cama. Llevamos linterna."]]],
        [/check|exam|wellness|visit|consult|physical|puppy|kitten|chequeo|consulta/i, ["Checkup", "Chequeo"], [["Eyes, ears, teeth, belly. Then a snack.", "Ojos, orejas, dientes, barriga. Después, una galletica."]]]
      ],
      steps: [[["Leave the carrier out", "Deja la jaula afuera"], ["Three days before. Act like it is a chair.", "Tres días antes. Haz como que es una silla."]], [["Come as you are", "Ven como estés"], ["We have seen scratches. Nobody will ask.", "Ya hemos visto arañazos. Nadie va a preguntar."]], [["He goes home a hero", "Se va como un héroe"], ["Tell him he was very brave. He was not.", "Dile que fue muy valiente. No lo fue."]]],
      ask: [["Did he see the carrier?", "¿Ya vio la jaula?"], ["Is he under the bed?", "¿Está debajo de la cama?"]]
    },
    honey: {
      names: ["No Rent Bee Removal", "Forty Thousand Roommates Bee Removal", "Humming Wall Bee Removal", "Moved Out Bee Removal"],
      sets: [
        [["The wall is humming.", "La pared está zumbando."], ["The wall is also sweet.", "La pared también es dulce."], ["Forty thousand roommates.", "Cuarenta mil compañeras de cuarto."], ["They never paid rent.", "Nunca pagaron renta."], ["Now they have their own place.", "Ahora tienen su propia casa."]],
        [["The kitchen sounds different.", "La cocina suena distinto."], ["That is not syrup.", "Eso no es sirope."], ["You do not live alone.", "No vives solo."], ["She wants to know who you are.", "Ella quiere saber quién eres."], ["They like the new house better.", "Les gusta más la casa nueva."]],
        [["Who is singing in the wall?", "¿Quién canta en la pared?"], ["They made breakfast.", "Hicieron el desayuno."], ["All of them live here.", "Todas viven aquí."], ["This one is the landlord.", "Esta es la dueña."], ["We found them something bigger.", "Les buscamos algo más grande."]],
        [["It started with a hum.", "Empezó con un zumbido."], ["Do not touch the plug.", "No toques el enchufe."], ["The neighbors are home.", "Las vecinas están en casa."], ["She was here first.", "Ella llegó primero."], ["They moved. You can stay.", "Ellas se mudaron. Tú quédate."]]
      ],
      price: [["Move a hive", 450], ["Open the wall and close it", 380], ["Bees in a tree", 180], ["Wasps", 150], ["Just come listen", 60], ["Bees on the roof", 420]],
      sv: [
        [/wasp|hornet|avispa/i, ["Wasps", "Avispas"], [["Those are not bees. Those are angry.", "Esas no son abejas. Esas están bravas."]]],
        [/tree|swarm|branch|yard|árbol|arbol|enjambre|patio/i, ["Bees in a tree", "Abejas en un árbol"], [["They are only resting. Do not shake the tree.", "Solo descansan. No sacudas el árbol."]]],
        [/roof|attic|soffit|techo|ático/i, ["Bees on the roof", "Abejas en el techo"], [["They picked the best view in the house.", "Escogieron la mejor vista de la casa."]]],
        [/inspect|listen|look|visit|check|quote|inspecci|visita|revis/i, ["Just come listen", "Solo ven a escuchar"], [["One ear on the wall. Then we tell you.", "Una oreja en la pared. Después te decimos."]]],
        [/wall|repair|close|seal|clean|comb|pared|repar|sell/i, ["Open the wall and close it", "Abrir la pared y cerrarla"], [["One square. The bees made the rest.", "Un cuadrito. Lo demás lo hicieron ellas."]]],
        [/bee|hive|colony|relocat|remov|move|abeja|panal|colmena/i, ["Move a hive", "Mudar un panal"], [["The queen goes first. The rest follow.", "La reina va primero. Las demás la siguen."]]]
      ],
      steps: [[["Do not knock", "No toques la pared"], ["They can feel it. So will you.", "Ellas lo sienten. Y tú también lo vas a sentir."]], [["We listen", "Escuchamos"], ["One ear on the wall. Then a tiny camera.", "Una oreja en la pared. Después una camarita."]], [["The queen goes first", "La reina va primero"], ["In a box with a view. Everybody follows her.", "En una caja con vista. Todas la siguen."]]],
      ask: [["Is your wall humming?", "¿Tu pared está zumbando?"], ["Who lives in your wall?", "¿Quién vive en tu pared?"]]
    },
    thief: {
      names: ["No More Shrimp Can Cleaning", "Kitchen Closed Can Cleaning", "Lid Down Can Cleaning", "Nothing For Him Can Cleaning"],
      sets: [
        [["The best restaurant on the street.", "El mejor restaurante de la cuadra."], ["Open every night.", "Abierto todas las noches."], ["Chicken on Tuesdays.", "Los martes hay pollo."], ["Then we washed it.", "Después lo lavamos."], ["He wants to speak to the manager.", "Quiere hablar con el gerente."]],
        [["Table for one.", "Mesa para uno."], ["He comes every night.", "Viene todas las noches."], ["He knows the menu.", "Se sabe el menú."], ["New owners. Hot water.", "Dueños nuevos. Agua caliente."], ["He says it was better before.", "Dice que antes era mejor."]],
        [["Dinner is at two.", "La cena es a las dos."], ["He has a favorite table.", "Él tiene su mesa."], ["Shrimp again. He loves it.", "Camarones otra vez. Le encantan."], ["We cleaned the kitchen.", "Limpiamos la cocina."], ["Where is the shrimp?", "¿Dónde están los camarones?"]],
        [["You call it the trash.", "Tú le dices la basura."], ["He calls it dinner.", "Él le dice la cena."], ["Everything is included.", "Todo está incluido."], ["Until Thursday.", "Hasta el jueves."], ["He is waiting for an explanation.", "Está esperando una explicación."]]
      ],
      price: [["One can", 25], ["Every month", 35], ["After the party", 60], ["The spot under it", 45], ["The big one", 95], ["Two cans", 40]],
      sv: [
        [/month|plan|subscri|recurring|mes|mensual/i, ["Every month", "Cada mes"], [["Two cans. You forget they exist.", "Dos basureros. Se te olvida que existen."]]],
        [/dumpster|big|commercial|restaurant|contenedor|grande|negocio/i, ["The big one", "El grande"], [["Behind the restaurant. We bring courage.", "El de atrás del restaurante. Llevamos valor."]]],
        [/driveway|pad|spot|stain|area|mancha|piso/i, ["The spot under it", "La mancha de abajo"], [["You moved the can to hide it. We know.", "Moviste el basurero para taparla. Lo sabemos."]]],
        [/two|2|pair|both|dos|par\\b/i, ["Two cans", "Dos basureros"], [["The other one is not better.", "El otro no está mejor."]]],
        [/deep|party|event|heavy|fiesta|profund/i, ["After the party", "Después de la fiesta"], [["Shrimp. July. Three days. We understand.", "Camarones. Julio. Tres días. Entendemos."]]],
        [/can|bin|cart|wash|clean|single|one|basurero|lavado/i, ["One can", "Un basurero"], [["Hot water, inside and out. The lid too.", "Agua caliente, por dentro y por fuera. La tapa también."]]]
      ],
      steps: [[["The garbage truck passes", "Pasa el camión"], ["We come right after.", "Nosotros venimos después."]], [["We wash it in the truck", "Lo lavamos en el camión"], ["You can stay in the house. Please stay in the house.", "Puedes quedarte en la casa. Mejor quédate en la casa."]], [["It goes back to its place", "Vuelve a su lugar"], ["With the lid closed.", "Con la tapa cerrada."]]],
      ask: [["When did you last look inside?", "¿Cuándo miraste adentro?"], ["Who eats in your trash can?", "¿Quién come en tu basurero?"]]
    },
    fish: {
      names: ["Sorry Pancho Water Damage", "The Happy Fish Water Damage", "Dry Socks Water Damage", "Not A Pool Water Damage"],
      sets: [
        [["A pipe broke.", "Se rompió un tubo."], ["Everybody was crying.", "Todos lloraban."], ["Not everybody.", "Bueno, casi todos."], ["So this is the kitchen.", "Así que esta es la cocina."], ["Sorry, Pancho.", "Lo siento, Pancho."]],
        [["It was a small leak.", "Era una gotica."], ["It was not small.", "No era una gotica."], ["Pancho, come back.", "Pancho, regresa."], ["He always wanted a bigger place.", "Siempre quiso una casa más grande."], ["Back to the bowl.", "De vuelta a la pecera."]],
        [["Two in the morning. A noise.", "Dos de la mañana. Un ruido."], ["We lost the sofa.", "Perdimos el sofá."], ["He found the sofa.", "Él encontró el sofá."], ["We have a refrigerator?", "¿Tenemos refrigerador?"], ["It was a good Tuesday.", "Fue un buen martes."]],
        [["We left for one weekend.", "Nos fuimos un fin de semana."], ["We came back.", "Volvimos."], ["Guess who was happy.", "Adivina quién estaba feliz."], ["Four rooms. He counted.", "Cuatro cuartos. Los contó."], ["Party is over, Pancho.", "Se acabó la fiesta, Pancho."]]
      ],
      price: [["Get the water out", 250], ["Dry the walls", 480], ["Wet carpet", 180], ["Save the photos", 90], ["The ceiling stain", 160], ["The first look", 60]],
      sv: [
        [/wall|dry|fan|dehumid|air|pared|secar/i, ["Dry the walls", "Secar las paredes"], [["Three days of fans. Like sleeping at the airport.", "Tres días de ventiladores. Como dormir en el aeropuerto."]]],
        [/carpet|floor|rug|alfombra|piso/i, ["Wet carpet", "Alfombra mojada"], [["We lift it, we dry it, we put it back.", "La levantamos, la secamos y la ponemos otra vez."]]],
        [/photo|content|furnitur|belong|box|foto|mueble/i, ["Save the photos", "Salvar las fotos"], [["One by one. Your mom's wedding goes first.", "Una por una. Primero la boda de tu mamá."]]],
        [/ceiling|stain|roof|leak|techo|mancha/i, ["The ceiling stain", "La mancha del techo"], [["The one that looks like Florida.", "La que parece un mapa de Florida."]]],
        [/inspect|look|visit|check|moisture|visita|revis/i, ["The first look", "La primera visita"], [["We bring boots. You tell us where it started.", "Llevamos botas. Tú nos dices dónde empezó."]]],
        [/water|flood|pump|extract|remov|agua|inunda/i, ["Get the water out", "Sacar el agua"], [["All of it. Except the bowl.", "Toda. Menos la de la pecera."]]]
      ],
      steps: [[["Close the water", "Cierra el agua"], ["The valve is outside, by the front. Go now.", "La llave está afuera, al frente. Ve ya."]], [["Call us", "Llámanos"], ["Talk or cry. We understand both.", "Habla o llora. Entendemos las dos cosas."]], [["We dry it", "Lo secamos"], ["And the fish goes back to his bowl.", "Y el pez vuelve a su pecera."]]],
      ask: [["Can you see your shoes?", "¿Puedes ver tus zapatos?"], ["Where is the fish?", "¿Dónde está el pez?"]]
    },
    pour: {
      names: ["Six Little Cups", "Nobody Sleeps Coffee Window", "The Loud Window", "One More Colada"],
      sets: [
        [["Three in the afternoon.", "Tres de la tarde."], ["Nobody is alive.", "Nadie está vivo."], ["One colada.", "Una colada."], ["Six little cups.", "Seis vasitos."], ["I just cleaned the whole house.", "Acabo de limpiar toda la casa."]],
        [["The office, after lunch.", "La oficina, después del almuerzo."], ["Carlos is asleep.", "Carlos está dormido."], ["Somebody went to the window.", "Alguien fue a la ventanita."], ["One for Carlos.", "Uno para Carlos."], ["Carlos is now the manager.", "Carlos ya es el gerente."]],
        [["What day is it?", "¿Qué día es hoy?"], ["Nobody knows.", "Nadie sabe."], ["Wait. Coffee.", "Espera. Café."], ["A very small one.", "Uno chiquitico."], ["It is Tuesday. I love Tuesday.", "Es martes. Me encanta el martes."]],
        [["I will close my eyes. One minute.", "Cierro los ojos. Un minuto."], ["It was not one minute.", "No fue un minuto."], ["Drink this.", "Tómate esto."], ["All of it.", "Todo."], ["Who wants to move a piano?", "¿Quién quiere mover un piano?"]]
      ],
      price: [["Colada", 3], ["Cortadito", 2], ["Café con leche", 4], ["Two croquetas", 3], ["Box for the office", 28], ["Cuban toast", 3]],
      sv: [
        [/box|office|cater|dozen|event|caja|oficina|docena/i, ["Box for the office", "Caja para la oficina"], [["Twelve pastelitos leave. Nine arrive.", "Salen doce pastelitos. Llegan nueve."]]],
        [/toast|bread|sandwich|breakfast|tostada|pan\\b|desayuno/i, ["Cuban toast", "Tostada cubana"], [["Yes, you put it inside the coffee.", "Sí, se moja en el café."]]],
        [/croquet|pastel|pastr|empanad|snack|food|comida/i, ["Two croquetas", "Dos croquetas"], [["Nobody eats just one.", "Nadie se come una sola."]]],
        [/latte|leche|milk|cappuc/i, ["Café con leche", "Café con leche"], [["The one for people who sleep.", "El de la gente que duerme."]]],
        [/cortad|small|macchiat/i, ["Cortadito", "Cortadito"], [["Small. So was dynamite.", "Chiquito. La dinamita también."]]],
        [/colada|coffee|espresso|cafe|caf\\u00e9/i, ["Colada", "Colada"], [["For six people. Or for you, no questions.", "Para seis personas. O para ti, sin preguntas."]]]
      ],
      steps: [[["Come to the window", "Acércate a la ventanita"], ["You will hear it first.", "Primero la vas a oír."]], [["Say how sweet", "Di qué tan dulce"], ["All the answers are very sweet.", "Todas las respuestas son: muy dulce."]], [["Share it", "Compártela"], ["Or walk faster.", "O camina más rápido."]]],
      ask: [["Who is awake?", "¿Quién está despierto?"], ["Are you falling asleep?", "¿Te estás durmiendo?"]]
    },
    hold: {
      names: ["Not A Doorstop Training", "The Door Holder Training", "Bought In January Training", "Under The Bed Training"],
      sets: [
        [["You bought me in January.", "Me compraste en enero."], ["I hold the door.", "Yo aguanto la puerta."], ["I am very good at it.", "Soy muy bueno en esto."], ["Wait. Where are we going?", "Espera. ¿A dónde vamos?"], ["Oh. So that is my job.", "Ah. Ese era mi trabajo."]],
        [["I was forty percent off.", "Yo estaba en rebaja."], ["This is my door.", "Esta es mi puerta."], ["Nobody holds it like me.", "Nadie la aguanta como yo."], ["Hey. Put me down.", "Oye. Bájame."], ["Again? Fine. Again.", "¿Otra vez? Bueno. Otra."]],
        [["We had plans, you and me.", "Teníamos planes, tú y yo."], ["Then came the door.", "Después vino la puerta."], ["Two years. No complaints.", "Dos años. Sin quejas."], ["Who is holding the door?", "¿Quién aguanta la puerta?"], ["I missed you.", "Te extrañé."]],
        [["Day one. You smiled at me.", "Día uno. Me sonreíste."], ["Day two. The door.", "Día dos. La puerta."], ["Day four hundred. The door.", "Día cuatrocientos. La puerta."], ["Is it January already?", "¿Ya es enero?"], ["You came back.", "Volviste."]]
      ],
      price: [["One hour", 60], ["Twice a week", 420], ["Two of you", 85], ["For grandpa", 50], ["In the park", 25], ["The first look", 30]],
      sv: [
        [/senior|older|grand|mobility|abuel|mayor/i, ["For grandpa", "Para el abuelo"], [["Slow, sitting down, with music from before.", "Despacio, sentado, con música de antes."]]],
        [/group|class|camp|park|outdoor|grupo|parque/i, ["In the park", "En el parque"], [["Seven in the morning. The ducks watch.", "Siete de la mañana. Los patos miran."]]],
        [/couple|partner|two|duo|friend|pareja|dos/i, ["Two of you", "Entre dos"], [["One complains, the other counts.", "Uno se queja, el otro cuenta."]]],
        [/month|week|package|plan|program|mes|semana|paquete/i, ["Twice a week", "Dos veces por semana"], [["For a month. We ring the bell.", "Por un mes. Tocamos el timbre."]]],
        [/assess|consult|first|evaluat|trial|evalua|primera/i, ["The first look", "La primera visita"], [["You show us the dumbbell. We say nothing.", "Nos enseñas la pesa. No decimos nada."]]],
        [/session|hour|train|one|personal|sesi|hora/i, ["One hour", "Una hora"], [["Forty minutes of work. Twenty of complaining.", "Cuarenta minutos de trabajo. Veinte de quejas."]]]
      ],
      steps: [[["Show us what you have", "Enséñanos lo que tienes"], ["Under the bed. Behind the door. We know.", "Debajo de la cama. Detrás de la puerta. Ya sabemos."]], [["Start light", "Empieza liviano"], ["Lighter than that.", "Más liviano que eso."]], [["We come back", "Volvemos"], ["That is the whole trick.", "Ese es todo el truco."]]],
      ask: [["What is holding your door?", "¿Qué aguanta tu puerta?"], ["Where is your dumbbell?", "¿Dónde está tu pesa?"]]
    },
    soak: {
      names: ["Nobody Told Them Sprinklers", "Still Raining Sprinklers", "Tell The Sprinklers", "Five In The Morning Sprinklers"],
      sets: [
        [["It has been raining since noon.", "Llueve desde el mediodía."], ["And there they go.", "Y ahí van."], ["Nobody told them.", "Nadie les avisó."], ["Now they know.", "Ahora ya saben."], ["Okay. Now.", "Ahora sí."]],
        [["So much rain.", "Cuánta lluvia."], ["Oh, good. More water.", "Qué bueno. Más agua."], ["The neighbors are watching.", "Los vecinos están mirando."], ["Thank you.", "Gracias."], ["Your turn.", "Les toca."]],
        [["Five in the morning. Rain.", "Cinco de la mañana. Lluvia."], ["Right on time.", "Puntuales."], ["Every single storm.", "En cada tormenta."], ["Go back to bed.", "Vuelvan a dormir."], ["Good morning, boys.", "Buenos días, muchachos."]],
        [["It is raining.", "Está lloviendo."], ["They did not look up.", "No miraron para arriba."], ["The bill did.", "La cuenta sí."], ["Down. All of you.", "Abajo. Todos."], ["Up. All of you.", "Arriba. Todos."]]
      ],
      price: [["One that lost its head", 85], ["The box in the garage", 95], ["Somebody tells them", 180], ["A whole new yard of them", 2600], ["The small lake", 140], ["A walk behind the water", 75]],
      sv: [
        [/sensor|rain|weather|lluvia/i, ["Somebody tells them", "Alguien les avisa"], [["A small sensor. It gets wet, they stay down.", "Un sensor chiquito. Se moja, y ellos no suben."]]],
        [/timer|controller|box|program|clock|setting|cajita|reloj/i, ["The box in the garage", "La cajita del garaje"], [["Nobody knows who set it. We ask it nicely.", "Nadie sabe quién la programó. Le hablamos bonito."]]],
        [/leak|pipe|line|valve|fuga|tubo/i, ["The small lake", "El laguito"], [["We find where it starts. No fish yet.", "Buscamos dónde empieza. Todavía no tiene peces."]]],
        [/install|new|system|design|complete|nuevo|sistema/i, ["A whole new yard of them", "El patio completo"], [["Pipes, heads and a box you can read.", "Tubos, cabezas y una cajita que se entiende."]]],
        [/check|tune|inspect|visit|mainten|audit|revis/i, ["A walk behind the water", "Una vuelta detrás del agua"], [["The street, the car, the window. We write it down.", "La calle, el carro, la ventana. Lo apuntamos."]]],
        [/head|repair|broken|fix|replace|adjust|arregl|cabeza/i, ["One that lost its head", "Uno que perdió la cabeza"], [["The lawn mower found it first.", "La podadora lo encontró primero."]]]
      ],
      steps: [[["We turn on every one", "Los prendemos todos"], ["Stand back. We say it every time.", "Échate para atrás. Siempre lo decimos."]], [["We walk behind the water", "Caminamos detrás del agua"], ["The street, the car, the window. We write it down.", "La calle, el carro, la ventana. Lo apuntamos."]], [["They water the grass", "Riegan el pasto"], ["Only the grass. It takes them a minute to believe it.", "Solo el pasto. Les cuesta creerlo."]]],
      ask: [["Are yours on right now?", "¿Los tuyos están prendidos?"], ["Is it raining there?", "¿Allá está lloviendo?"]]
    },
    blur: {
      names: ["Not A Dog Eyeglasses", "That Is Not Toby Eyeglasses", "Wrong Toby Eyeglasses", "Good Morning Hydrant Eyeglasses"],
      sets: [
        [["Good morning, Toby.", "Buenos días, Toby."], ["Such a good boy.", "Qué perro tan bueno."], ["That is not Toby.", "Ese no es Toby."], ["This is Toby.", "Este es Toby."], ["He never said anything.", "Él nunca dijo nada."]],
        [["Hi, Toby.", "Hola, Toby."], ["So quiet today.", "Qué calladito hoy."], ["Oh. No.", "Ay. No."], ["Hi, Toby.", "Hola, Toby."], ["Three years of this.", "Tres años en esto."]],
        [["Toby! Good boy!", "¡Toby! ¡Qué lindo!"], ["He never moves. So calm.", "Nunca se mueve. Qué tranquilo."], ["It is a hydrant.", "Es una toma de agua."], ["Toby is over here.", "Toby está aquí."], ["He saw everything.", "Él lo vio todo."]],
        [["Morning, Toby.", "Buenas, Toby."], ["You lost weight.", "Estás más flaco."], ["That is for the firemen.", "Eso es de los bomberos."], ["Sorry, Toby.", "Perdón, Toby."], ["He is thinking about it.", "Lo está pensando."]]
      ],
      price: [["The pair for far", 129], ["The pair for the menu", 79], ["The dark ones", 149], ["The loose screw", 12], ["Read the letters", 65], ["The small ones", 89]],
      sv: [
        [/repair|fix|screw|adjust|arregl|tornill/i, ["The loose screw", "El tornillito flojo"], [["Bring it before the tape.", "Tráelos antes de ponerles cinta."]]],
        [/sun|dark|shade|sol\b/i, ["The dark ones", "Los oscuros"], [["You can wave at people. It will be the right people.", "Puedes saludar a la gente. Y va a ser la gente correcta."]]],
        [/read|near|close|menu|leer|lectura|cerca/i, ["The pair for the menu", "Los de leer el menú"], [["Your arm can rest now.", "Ya puedes descansar el brazo."]]],
        [/exam|test|check|examen/i, ["Read the letters", "Lee las letras"], [["No guessing. We know when you guess.", "Sin adivinar. Se nota cuando adivinas."]]],
        [/kid|child|ni[nñ]/i, ["The small ones", "Los chiquitos"], [["They bend. Kids bend them.", "Se doblan. Los niños los doblan."]]],
        [/glass|frame|far|distance|prescription|lens|lente|lejos|single|progress/i, ["The pair for far", "Los de ver lejos"], [["Street signs. Buses. Toby.", "Letreros. Guaguas. Toby."]]]
      ],
      steps: [[["Read the letters", "Lee las letras"], ["No guessing. We know when you guess.", "Sin adivinar. Se nota cuando adivinas."]], [["Try them on", "Pruébatelos"], ["Bring somebody honest.", "Trae a alguien sincero."]], [["Go outside", "Sal a la calle"], ["The trees have leaves. Each one.", "Los árboles tienen hojas. Una por una."]]],
      ask: [["Who got your good morning?", "¿A quién saludaste?"], ["Can you read this?", "¿Puedes leer esto?"]]
    },
    nine: {
      names: ["The Part After Piano Lessons", "Nine Notes Piano Lessons", "One More Time Piano Lessons", "Not A Shelf Piano Lessons"],
      sets: [
        [["Everybody knows this part.", "Esta parte la sabe todo el mundo."], ["One more time.", "Otra vez."], ["Nobody knows the rest.", "El resto no lo sabe nadie."], ["This is the rest.", "Este es el resto."], ["The neighbor is clapping.", "El vecino está aplaudiendo."]],
        [["You know this one.", "Esta tú la sabes."], ["Again.", "Otra vez."], ["And then?", "¿Y después?"], ["And then this.", "Y después esto."], ["You played that.", "Eso lo tocaste tú."]],
        [["Nine notes.", "Nueve notas."], ["The same nine.", "Las mismas nueve."], ["That was the dog.", "Ese fue el perro."], ["Now nobody talks.", "Ahora nadie habla."], ["Grandma is crying. Happy.", "Abuela está llorando. Feliz."]],
        [["Every party. This song.", "En cada fiesta. Esta canción."], ["Yes. We heard it.", "Sí. Ya la oímos."], ["Wait. There's more?", "Espera. ¿Hay más?"], ["There was more.", "Había más."], ["Play it again.", "Tócala otra vez."]]
      ],
      price: [["The first lesson", 40], ["Four lessons", 150], ["For grown-ups", 55], ["One song", 190], ["Two at the piano", 65], ["The little ones", 35]],
      sv: [
        [/adult|grown|senior|grande|adult/i, ["For grown-ups", "Para grandes"], [["Nobody makes you play for the aunts.", "Nadie te va a poner a tocar para las tías."]]],
        [/song|wedding|event|perform|recital|canci/i, ["One song", "Una canción"], [["For a wedding or an apology.", "Para una boda o para pedir perdón."]]],
        [/duet|group|sibling|pair|two|grup/i, ["Two at the piano", "Dos en el piano"], [["One of them always wants the high part.", "Uno de los dos siempre quiere la parte de arriba."]]],
        [/kid|child|young|little|toddler|ni[nñ]/i, ["The little ones", "Los chiquitos"], [["Half an hour. Ten minutes of it is piano.", "Media hora. Diez minutos son de piano."]]],
        [/month|pack|four|week|bundle|regular|mes/i, ["Four lessons", "Cuatro clases"], [["One a week. The dog gets used to it.", "Una por semana. El perro se acostumbra."]]],
        [/first|trial|begin|private|single|one|lesson|class|clase/i, ["The first lesson", "La primera clase"], [["Bring the nine notes. We start from there.", "Trae las nueve notas. De ahí empezamos."]]]
      ],
      steps: [[["Take the photos off", "Quita las fotos"], ["The lid opens. You forgot.", "La tapa se abre. Se te había olvidado."]], [["Play what you know", "Toca lo que sabes"], ["We know which one it is.", "Ya sabemos cuál es."]], [["Then the part after", "Después, lo que sigue"], ["Slowly. The neighbor is patient.", "Despacio. El vecino es paciente."]]],
      ask: [["Which song?", "¿Qué canción?"], ["Is that a shelf?", "¿Eso es un estante?"]]
    },
    treat: {
      names: ["Wait Wait Dog Training", "Another Cookie Dog Training", "Who Trains Who Dog Training", "Very Asleep Dog Training"],
      sets: [
        [["Wait.", "Espera."], ["I said wait.", "Te dije que esperes."], ["Who is training who?", "¿Quién entrena a quién?"], ["Okay.", "Dale."], ["He wants another one.", "Quiere otra."]],
        [["Look at me.", "Mírame."], ["Not at the cookie.", "A la galleta no."], ["He heard you.", "Él te oyó."], ["Fine. Take it.", "Está bien. Cógela."], ["That was one.", "Esa fue una."]],
        [["Stay.", "Quieto."], ["He's good at this.", "Esto le sale bien."], ["He's counting too.", "Él también está contando."], ["Now.", "Ahora."], ["What cookie?", "¿Qué galleta?"]],
        [["Ten seconds.", "Diez segundos."], ["That was four.", "Esos fueron cuatro."], ["Don't look at him.", "No lo mires."], ["Okay. Okay.", "Dale. Dale."], ["Again?", "¿Otra vez?"]]
      ],
      price: [["The first class", 75], ["Puppy month", 260], ["The leash", 180], ["The doorbell", 140], ["The couch", 120], ["The whole family", 220]],
      sv: [
        [/pupp|cachorr/i, ["Puppy month", "El mes del cachorro"], [["Four classes. Hide the shoes anyway.", "Cuatro clases. Esconde los zapatos igual."]]],
        [/leash|walk|pull|correa/i, ["The leash", "La correa"], [["So you walk him. Not the other way.", "Para que lo saques tú a él. No al revés."]]],
        [/bark|door|guest|visit|react|timbre|ladr/i, ["The doorbell", "El timbre"], [["It's the mailman. It's always the mailman.", "Es el cartero. Siempre es el cartero."]]],
        [/group|famil|class(es)? for|kids|grup/i, ["The whole family", "La familia completa"], [["Dad says no. Grandma says ham.", "Papi dice que no. Abuela dice jamón."]]],
        [/couch|furniture|manner|house|jump|chew|sof/i, ["The couch", "El sofá"], [["Whose is it? Let's find out.", "¿De quién es? Vamos a ver."]]],
        [/basic|first|private|one|obedien|session|class|train|clase/i, ["The first class", "La primera clase"], [["Mostly for you.", "Más que nada para ti."]]]
      ],
      steps: [[["We come to your house", "Vamos a tu casa"], ["He behaves great everywhere else.", "En los demás lados se porta bien."]], [["You learn first", "Aprendes tú primero"], ["He already knows. He's waiting for you.", "Él ya sabe. Te está esperando."]], [["Ten minutes a day", "Diez minutos al día"], ["And cookies. Small ones.", "Y galletas. Chiquitas."]]],
      ask: [["What did he eat this time?", "¿Qué se comió esta vez?"], ["What's his name?", "¿Cómo se llama?"]]
    },
    wobble: {
      names: ["Six Napkins Pavers", "Lean On It Pavers", "Flat Coffee Pavers", "Short Leg Pavers"],
      sets: [
        [["Don't lean on it.", "No te apoyes."], ["You leaned on it.", "Te apoyaste."], ["So that's where the napkins were.", "Ahí estaban las servilletas."], ["New patio.", "Patio nuevo."], ["Okay. Now lean on it.", "Ahora sí. Apóyate."]],
        [["It's the table.", "Es la mesa."], ["No. It's the floor.", "No. Es el piso."], ["Five napkins. One beer cap.", "Cinco servilletas. Una chapita."], ["One brick at a time.", "Ladrillo por ladrillo."], ["It was the floor.", "Era el piso."]],
        [["Hold your coffee.", "Aguanta tu café."], ["Too late.", "Muy tarde."], ["Who put these here?", "¿Quién puso esto aquí?"], ["Flat. All of it.", "Plano. Todo."], ["Now let go.", "Ahora suéltalo."]],
        [["Nobody move.", "Que nadie se mueva."], ["Somebody moved.", "Alguien se movió."], ["Four on the same leg.", "Cuatro en la misma pata."], ["Now the ground is flat.", "Ahora el piso está plano."], ["Dance if you want.", "Baila si quieres."]]
      ],
      price: [["The patio", 3800], ["The driveway", 6900], ["The little path", 1200], ["The sunken ones", 450], ["The pool deck", 5400], ["The step at the door", 380]],
      sv: [
        [/pool|deck|piscina/i, ["The pool deck", "Alrededor de la piscina"], [["For running. We know nobody walks.", "Para correr. Ya sabemos que nadie camina."]]],
        [/step|stair|entr(y|ance)|door|escal|puerta/i, ["The step at the door", "El escalón de la puerta"], [["The one that got your toe.", "El que te agarró el dedo."]]],
        [/drive|car|garage|carro/i, ["The driveway", "La entrada del carro"], [["It holds the truck and the opinions.", "Aguanta la troca y las opiniones."]]],
        [/walk|path|side|camin/i, ["The little path", "El caminito"], [["So nobody steps on the grass. They will.", "Para que nadie pise la hierba. La van a pisar."]]],
        [/repair|sunk|sink|fix|level|relay|lift|hundid|repar/i, ["The sunken ones", "Los hundidos"], [["We lift them, fix the sand and put them back.", "Los sacamos, arreglamos la arena y los ponemos otra vez."]]],
        [/patio|paver|brick|yard|install|adoqu/i, ["The patio", "El patio"], [["Flat. Bring your worst table.", "Plano. Trae tu peor mesa."]]]
      ],
      steps: [[["Take the table out", "Saca la mesa"], ["You will find things.", "Vas a encontrar cosas."]], [["We dig and fill", "Cavamos y rellenamos"], ["Rock, then sand. This is the part nobody sees.", "Piedra y después arena. Esta parte nadie la ve."]], [["Every brick by itself", "Ladrillo por ladrillo"], ["Then you bring the coffee.", "Después tú traes el café."]]],
      ask: [["Does your table wobble?", "¿Tu mesa cojea?"], ["Show us the yard.", "Enséñanos el patio."]]
    },
    drawer: {
      names: ["Nine Keys Kitchens", "That Drawer Kitchens", "Coffee Ring Kitchens", "Thirty Lids Kitchens"],
      sets: [
        [["Don't open that one.", "Esa no la abras."], ["Everybody has this drawer.", "Todos tenemos esta gaveta."], ["What does this key open?", "¿Qué abre esta llave?"], ["New kitchen.", "Cocina nueva."], ["The key is back.", "Volvió la llave."]],
        [["It sticks a little.", "Se traba un poco."], ["Look for the tape.", "Busca la cinta."], ["Whose key is this?", "¿De quién es esta llave?"], ["It doesn't stick now.", "Ya no se traba."], ["Keep it. Just in case.", "Guárdala. Por si acaso."]],
        [["Guests can't see this.", "Que no la vea la visita."], ["We know what's in there.", "Sabemos lo que hay ahí."], ["This one opens nothing.", "Esta no abre nada."], ["All of it new.", "Todo nuevo."], ["Almost all of it.", "Casi todo."]],
        [["Where are the scissors?", "¿Y las tijeras?"], ["Right there. Under everything.", "Ahí. Debajo de todo."], ["Don't throw that away.", "Eso no lo botes."], ["An empty drawer.", "Una gaveta vacía."], ["That lasted one day.", "Duró un día."]]
      ],
      price: [["The whole kitchen", 14500], ["Only the cabinets", 6800], ["The counter", 2900], ["The island", 3600], ["The sink wall", 1900], ["The pantry", 2400]],
      sv: [
        [/pantry|storage|organiz|despensa/i, ["The pantry", "La despensa"], [["You already have rice. Now you can see it.", "Ya tienes arroz. Ahora lo puedes ver."]]],
        [/sink|backsplash|tile|faucet|wall|fregadero|azulejo/i, ["The sink wall", "La pared del fregadero"], [["Where the spaghetti sauce goes.", "A donde va a dar la salsa."]]],
        [/island|isla|bar/i, ["The island", "La isla"], [["Everybody will stand there. Always.", "Todo el mundo se va a parar ahí. Siempre."]]],
        [/counter|stone|granite|quartz|marble|top|meseta/i, ["The counter", "La meseta"], [["The coffee ring goes with it.", "La marca del café se va con ella."]]],
        [/cabinet|drawer|door|refac|gabinete/i, ["Only the cabinets", "Solo los gabinetes"], [["Doors that close. Drawers that open.", "Puertas que cierran. Gavetas que abren."]]],
        [/kitchen|full|whole|complete|remodel|cocina/i, ["The whole kitchen", "La cocina completa"], [["Only the people stay the same.", "Solo la gente sigue igual."]]]
      ],
      steps: [[["Empty the drawers", "Vacía las gavetas"], ["Take your time with that one.", "Con esa tómate tu tiempo."]], [["Eat somewhere else", "Come en otro lado"], ["A few weeks. Your mother is waiting.", "Unas semanas. Tu mamá te está esperando."]], [["Put it all back", "Guarda todo otra vez"], ["You will keep the key. We know.", "Te vas a quedar con la llave. Ya sabemos."]]],
      ask: [["What's in your drawer?", "¿Qué hay en tu gaveta?"], ["Show us your kitchen.", "Enséñanos tu cocina."]]
    },
    higher: {
      names: ["A Little Higher TV Mounting", "What Cables TV Mounting", "Lower Please TV Mounting", "Now Sit Down TV Mounting"],
      sets: [
        [["A little higher.", "Un poquito más arriba."], ["More.", "Más."], ["Dad. That's the ceiling.", "Papi. Ese es el techo."], ["There. Sit down.", "Ahí. Siéntate."], ["What cables?", "¿Qué cables?"]],
        [["Left. No, my left.", "A la izquierda. No, la mía."], ["Up. Up. Up.", "Sube. Sube. Sube."], ["Can you see it?", "¿La ves?"], ["Better.", "Mejor."], ["Shh. It's starting.", "Shh. Ya empezó."]],
        [["Everybody has an opinion.", "Todos opinan."], ["Grandma has two.", "Abuela tiene dos."], ["The neighbor too.", "El vecino también."], ["One person. One height.", "Una persona. Una altura."], ["Now nobody talks.", "Ahora nadie habla."]],
        [["Hold it there.", "Aguántala ahí."], ["My arms are tired.", "Se me cansan los brazos."], ["My neck too.", "Y a mí el cuello."], ["Put your arms down.", "Baja los brazos."], ["Popcorn?", "¿Palomitas?"]]
      ],
      price: [["The living room TV", 149], ["The very big one", 249], ["Only the cables", 120], ["The one in the patio", 220], ["The bedroom TV", 139], ["The speaker too", 85]],
      sv: [
        [/cable|wire|conceal|hid|cord/i, ["Only the cables", "Solo los cables"], [["The TV was fine. The spaghetti was not.", "La tele estaba bien. El espagueti no."]]],
        [/patio|outdoor|outside|pool|terra/i, ["The one in the patio", "La del patio"], [["The neighbors will watch it too.", "Los vecinos también la van a ver."]]],
        [/sound|speaker|audio|bocina/i, ["The speaker too", "La bocina también"], [["So you can hear them cry.", "Para que oigas cómo lloran."]]],
        [/bedroom|cuarto|kitchen|cocina/i, ["The bedroom TV", "La tele del cuarto"], [["A little lower. You will be lying down.", "Un poco más baja. Vas a estar acostado."]]],
        [/large|big|oversize|75|80|85|100|gigante|fireplace|brick/i, ["The very big one", "La gigante"], [["Somebody at home still doesn't know the size.", "Alguien en la casa todavía no sabe el tamaño."]]],
        [/tv|mount|wall|living|standard|install|tele/i, ["The living room TV", "La tele de la sala"], [["Straight. We bring the level, not the opinion.", "Derechita. Llevamos el nivel, no la opinión."]]]
      ],
      steps: [[["Sit down", "Siéntate"], ["Where you always sit. We measure from there.", "Donde te sientas siempre. De ahí medimos."]], [["Say where", "Di dónde"], ["Only one person talks. You choose who.", "Habla una sola persona. Escojan quién."]], [["Turn it on", "Préndela"], ["The cables are gone. The soap opera is not.", "Ya no hay cables. La novela sí sigue."]]],
      ask: [["How high is yours?", "¿Qué tan alta está la tuya?"], ["Which wall?", "¿Cuál pared?"]]
    },
    plastic: {
      names: ["Nobody Sits Here Upholstery", "The Good Sofa Upholstery", "Grandma Said Yes Upholstery", "Plastic Off Upholstery"],
      sets: [
        [["This is the good sofa.", "Este es el sofá bueno."], ["Nobody sits here.", "Aquí no se sienta nadie."], ["Grandma said yes.", "Abuela dijo que sí."], ["Same sofa.", "El mismo sofá."], ["The dog sat first.", "El perro se sentó primero."]],
        [["For guests only.", "Es para las visitas."], ["The guests never sat.", "Las visitas nunca se sentaron."], ["Okay. Take it off.", "Bueno. Quítaselo."], ["Look at you.", "Mírate."], ["He was a guest too.", "Él también es visita."]],
        [["It makes a noise when you sit.", "Suena cuando te sientas."], ["So nobody sits.", "Por eso nadie se sienta."], ["It's hot. It's sticky. It's time.", "Da calor. Se pega. Ya es hora."], ["No more noise.", "Ya no suena."], ["Somebody noticed.", "Alguien se dio cuenta."]],
        [["Thirty years like new.", "Treinta años como nuevo."], ["We watched TV on the floor.", "Veíamos la tele en el piso."], ["Grandma, please.", "Abuela, por favor."], ["She picked the color.", "Ella escogió el color."], ["That's not grandma.", "Esa no es abuela."]]
      ],
      price: [["The good sofa", 1400], ["The armchair", 650], ["The dining chairs", 95], ["Only the cushions", 180], ["The headboard", 420], ["The little bench", 240]],
      sv: [
        [/dining|chairs|sillas|kitchen chair|comedor/i, ["The dining chairs", "Las sillas del comedor"], [["Price for each. Even the one with the gum.", "Precio por silla. Hasta la del chicle."]]],
        [/cushion|foam|pillow|coj[ií]n|espuma/i, ["Only the cushions", "Solo los cojines"], [["They went flat in 2014.", "Se aplastaron en el 2014."]]],
        [/headboard|bed|cama|cabecera/i, ["The headboard", "La cabecera"], [["Soft. For the nights you fall asleep reading.", "Blandita. Para cuando te duermes leyendo."]]],
        [/bench|ottoman|stool|banco/i, ["The little bench", "El banquito"], [["Where everybody leaves the jackets.", "Donde todos dejan las chaquetas."]]],
        [/armchair|recliner|wing|chair|butaca|sill[oó]n/i, ["The armchair", "La butaca"], [["The one nobody else can use.", "La que nadie más puede usar."]]],
        [/sofa|couch|loveseat|sectional|furniture|upholster|sof[aá]|mueble/i, ["The good sofa", "El sofá bueno"], [["New cloth on the same old wood.", "Tela nueva en la misma madera de siempre."]]]
      ],
      steps: [[["Send a photo", "Manda una foto"], ["With the plastic on. We won't tell.", "Con el plástico puesto. No decimos nada."]], [["Pick the cloth", "Escoge la tela"], ["Bring your aunt. Or don't.", "Trae a tu tía. O mejor no."]], [["We bring it back", "Lo traemos de vuelta"], ["Same sofa. Now you can sit.", "El mismo sofá. Ahora sí te sientas."]]],
      ask: [["Does yours still have the plastic?", "¿El tuyo todavía tiene el plástico?"], ["Which one is the good sofa?", "¿Cuál es el sofá bueno?"]]
    },
    blot: {
      names: ["Butterfly Stain Garage Floors", "It Was The Truck Garage Floors", "Sleeps Outside Garage Floors", "Two Dogs Kissing Garage Floors"],
      sets: [
        [["What do you see?", "¿Qué ves?"], ["A butterfly?", "¿Una mariposa?"], ["It was the truck.", "Fue la camioneta."], ["Don't step on it.", "No lo pises."], ["The truck sleeps outside.", "La camioneta duerme afuera."]],
        [["Look at it. Take your time.", "Mírala. Con calma."], ["A bat, maybe.", "Un murciélago, quizás."], ["Your husband says it was there before.", "Tu marido dice que ya estaba."], ["It was not.", "No estaba."], ["Now you see yourself.", "Ahora te ves tú."]],
        [["Tell us what you see.", "Dinos qué ves."], ["Interesting.", "Interesante."], ["And your father?", "¿Y tu papá?"], ["Let it out.", "Déjalo salir."], ["Same time next week?", "¿Nos vemos el jueves?"]],
        [["It's been there for years.", "Lleva años ahí."], ["It has wings now.", "Ya le salieron alas."], ["It has a name, right?", "Ya tiene nombre, ¿verdad?"], ["Say goodbye.", "Despídete."], ["Shoes off. In the garage.", "Sin zapatos. En el garaje."]]
      ],
      price: [["One car", 1900], ["Two cars", 2900], ["The patio", 2200], ["Only the crack", 350], ["The laundry room", 780], ["The porch", 980]],
      sv: [
        [/crack|repair|patch|prep|grieta|repar/i, ["Only the crack", "Solo la grieta"], [["It was small when you bought the house.", "Era chiquita cuando compraste la casa."]]],
        [/laundry|basement|room|kitchen|cuarto/i, ["The laundry room", "El cuarto de lavar"], [["The washer can leak. You won't care.", "Que se bote la lavadora. No te va a importar."]]],
        [/porch|entr|steps|walk|portal/i, ["The porch", "El portal"], [["The chairs will slide a little. Fun.", "Las sillas van a patinar un poquito."]]],
        [/patio|pool|outdoor|deck|lanai/i, ["The patio", "El patio"], [["With grip. For wet feet that run.", "Con agarre. Para pies mojados que corren."]]],
        [/two|double|2|dos|big|full|metallic/i, ["Two cars", "Dos carros"], [["Both of them can come back in.", "Los dos pueden volver a entrar."]]],
        [/one|single|1|garage|epoxy|floor|coat|flake|carro|piso/i, ["One car", "Un carro"], [["And the bikes, the paint cans, the treadmill.", "Y las bicis, las latas de pintura, la caminadora."]]]
      ],
      steps: [[["Tell us what you see", "Dinos qué ves"], ["Send the photo of the stain. We've heard everything.", "Manda la foto de la mancha. Hemos oído de todo."]], [["We scrape it and pour", "Raspamos y echamos"], ["Everything comes out of the garage. Yes, that too.", "Sale todo del garaje. Sí, eso también."]], [["You wait outside", "Esperas afuera"], ["A few days with no shoes and no truck on it.", "Unos días sin zapatos y sin camioneta."]]],
      ask: [["What do you see in yours?", "¿Qué ves en la tuya?"], ["How long has it been there?", "¿Cuánto lleva ahí?"]]
    },
    screw: {
      names: ["One Left Over Furniture Assembly", "Part C Furniture Assembly", "Page Forty-Six Furniture Assembly", "Zero Left Over Furniture Assembly"],
      sets: [
        [["Easy. One hour.", "Fácil. Una hora."], ["One left over.", "Sobró uno."], ["It's fine.", "No pasa nada."], ["It was not fine.", "Sí pasó."], ["Now, zero left over.", "Ahora no sobró nada."]],
        [["Who needs instructions?", "¿Quién lee instrucciones?"], ["Where does this go?", "¿Y esto dónde va?"], ["Nobody will notice.", "Nadie se va a dar cuenta."], ["Everybody noticed.", "Se dieron cuenta todos."], ["Now it stands.", "Ahora sí se para."]],
        [["You said Saturday morning.", "Dijiste el sábado temprano."], ["Extra, right?", "De repuesto, ¿no?"], ["Put the plant on it.", "Ponle la mata."], ["Poor plant.", "Pobre mata."], ["The plant forgave you.", "La mata te perdonó."]],
        [["Six boards. How hard is it?", "Seis tablas. ¿Qué tan difícil es?"], ["Huh.", "Ay."], ["Looks good to me.", "Yo lo veo bien."], ["Don't tell anybody.", "No le digas a nadie."], ["We won't say a word.", "No diremos nada."]]
      ],
      price: [["The bookcase", 85], ["The bed", 140], ["The big closet", 260], ["The crib", 120], ["The desk", 95], ["The swing set", 390]],
      sv: [
        [/crib|baby|nursery|cuna/i, ["The crib", "La cuna"], [["Before the baby. Not the same night.", "Antes del bebé. No esa misma noche."]]],
        [/bed|bunk|cama/i, ["The bed", "La cama"], [["You sleep in it tonight, not beside it.", "Esta noche duermes en ella, no al lado."]]],
        [/closet|wardrobe|dresser|cl[o\u00f3]set/i, ["The big closet", "El clóset grande"], [["Four doors, 212 pieces, one marriage saved.", "Cuatro puertas, 212 piezas, un matrimonio salvado."]]],
        [/swing|play|outdoor|trampoline|columpio/i, ["The swing set", "El columpio"], [["They are looking at you from the window.", "Te están mirando por la ventana."]]],
        [/desk|table|office|chair|mesa|escritorio/i, ["The desk", "El escritorio"], [["The drawers open. All of them.", "Las gavetas abren. Todas."]]],
        [/book|shel(f|ves)|furniture|cabinet|tv|librero|repisa/i, ["The bookcase", "El librero"], [["Straight. It stays that way.", "Derechito. Y así se queda."]]]
      ],
      steps: [[["Send a photo of the box", "Mandas una foto de la caja"], ["Open or closed. Crying or not.", "Abierta o cerrada. Llorando o no."]], [["We count the pieces", "Contamos las piezas"], ["Before, not after.", "Antes, no después."]], [["You put the plant on it", "Tú le pones la planta"], ["That part is yours.", "Esa parte es tuya."]]],
      ask: [["How many are left over?", "¿Cuántos te sobraron?"], ["Did you read page one?", "¿Leíste la primera página?"]]
    },
    bunny: {
      names: ["Roommate Pelusa House Cleaning", "Pelusa House Cleaning", "Company At Five House Cleaning", "She Moved Out House Cleaning"],
      sets: [
        [["Something lives under the couch.", "Algo vive debajo del sofá."], ["It's been growing.", "Ha estado creciendo."], ["Her name is Pelusa.", "Se llama Pelusa."], ["She moved out.", "Se mudó."], ["Upstairs.", "Para arriba."]],
        [["Nice house. Don't look down.", "Linda casa. No mires abajo."], ["She heard you.", "Ya te oyó."], ["You gave her a name.", "Le pusiste nombre."], ["Where is she?", "¿Dónde está?"], ["She wanted a view.", "Quería mejor vista."]],
        [["You cleaned. Almost everywhere.", "Limpiaste. Casi todo."], ["Almost.", "Casi."], ["Six years. No rent.", "Seis años. Sin pagar renta."], ["We had a talk with her.", "Hablamos con ella."], ["Now she pays rent.", "Ahora paga renta."]],
        [["When did you last move the couch?", "¿Cuándo moviste el sofá?"], ["That long.", "Tanto."], ["Meet your roommate.", "Conoce a tu compañera."], ["Good as empty.", "Ni una pelusa."], ["Almost none.", "Bueno, una."]]
      ],
      price: [["The regular one", 140], ["The deep one", 290], ["Moving out", 340], ["Company at five", 180], ["Only the kitchen", 95], ["The windows inside", 120]],
      sv: [
        [/mov(e|ing)|empty|mudanza/i, ["Moving out", "La mudanza"], [["So empty it echoes. So clean it echoes.", "Tan vacía que hace eco. Y limpia."]]],
        [/kitchen|oven|fridge|cocina/i, ["Only the kitchen", "Solo la cocina"], [["The oven too. We won't tell.", "El horno también. No diremos nada."]]],
        [/window|glass|ventana/i, ["The windows inside", "Las ventanas por dentro"], [["That hand print is not from this year.", "Esa manito no es de este año."]]],
        [/party|guest|company|event|one.?time|visita/i, ["Company at five", "Visita a las cinco"], [["The bathroom, the kitchen, and that chair with clothes.", "El baño, la cocina y la silla de la ropa."]]],
        [/deep|big|profunda/i, ["The deep one", "La profunda"], [["Behind the fridge too. Be strong.", "Detrás del refrigerador también. Sé fuerte."]]],
        [/week|regular|standard|basic|month|clean|limp/i, ["The regular one", "La de siempre"], [["Every week or every two. The couch included.", "Cada semana o cada dos. Con sofá y todo."]]]
      ],
      steps: [[["You send a photo", "Mandas una foto"], ["Don't clean before we come. Everybody does it.", "No limpies antes de que lleguemos. Todos lo hacen."]], [["We move the couch", "Movemos el sofá"], ["Yes, really. Look the other way if you want.", "Sí, de verdad. Si quieres, no mires."]], [["You come home", "Llegas a la casa"], ["Shoes off. You'll see why.", "Sin zapatos. Ya verás por qué."]]],
      ask: [["What lives under yours?", "¿Qué vive debajo del tuyo?"], ["When did you last move the couch?", "¿Cuándo moviste el sofá?"]]
    },
    duck: {
      names: ["The Duck Stays Bathrooms", "Still Pink Bathrooms", "One Tile Fell Bathrooms", "You Touched It Bathrooms"],
      sets: [
        [["All pink. Everything.", "Todo rosado. Todo."], ["One fell.", "Se cayó uno."], ["Don't touch it.", "No lo toques."], ["You touched it.", "Lo tocaste."], ["The duck stays.", "El pato se queda."]],
        [["Pink was the style.", "El rosado estaba de moda."], ["That one was loose.", "Ese ya estaba flojo."], ["Leave it alone.", "Déjalo quieto."], ["Well. Now we have to.", "Bueno. Ahora sí toca."], ["Same duck. New bathroom.", "El mismo pato. Otro baño."]],
        [["Grandma picked this color.", "Este color lo escogió tu abuela."], ["Did you hear that?", "¿Oíste eso?"], ["Just tape it.", "Ponle cinta."], ["The tape didn't work.", "La cinta no aguantó."], ["Even she likes this one.", "Este le gusta hasta a ella."]],
        [["The duck has seen everything.", "El pato lo ha visto todo."], ["Almost everything.", "Casi todo."], ["Nobody move.", "Que nadie se mueva."], ["Somebody moved.", "Alguien se movió."], ["He likes the green.", "Le gusta el verde."]]
      ],
      price: [["The whole bathroom", 9800], ["The shower", 4200], ["The tile", 2600], ["The vanity", 1450], ["The tub", 3100], ["The floor", 1900]],
      sv: [
        [/shower|glass|door|ducha/i, ["The shower", "La ducha"], [["Goodbye to the curtain that hugs you.", "Adiós a la cortina que te abraza."]]],
        [/tub|bathtub|tina|ba[n\u00f1]era/i, ["The tub", "La tina"], [["Deep enough for you and the duck.", "Honda, para ti y para el pato."]]],
        [/floor|piso/i, ["The floor", "El piso"], [["One that isn't cold. Or a little less cold.", "Uno que no esté frío. O un poquito menos."]]],
        [/vanity|sink|cabinet|mirror|lavamanos/i, ["The vanity", "El lavamanos"], [["Two sinks. It saves marriages.", "Dos lavamanos. Salva matrimonios."]]],
        [/tile|wall|grout|azulejo/i, ["The tile", "Los azulejos"], [["Pink, if you still want pink.", "Rosados, si los quieres rosados."]]],
        [/bath|full|whole|remodel|renovat|complete|ba[n\u00f1]o/i, ["The whole bathroom", "El baño completo"], [["Everything goes. Almost everything.", "Todo se va. Casi todo."]]]
      ],
      steps: [[["You send a photo of the bathroom", "Mandas una foto del baño"], ["Don't clean it first. We've seen worse.", "No lo limpies. Hemos visto peores."]], [["We take it all down", "Lo tumbamos todo"], ["Everything out, and the dust stays in there.", "Sale todo, y el polvo se queda ahí adentro."]], [["We put it back up", "Lo volvemos a armar"], ["You pick the color. The duck watches.", "Tú escoges el color. El pato vigila."]]],
      ask: [["What color is yours?", "¿De qué color es el tuyo?"], ["Is there a duck?", "¿Hay pato?"]]
    },
    dent: {
      names: ["What Cart Dent Repair", "Loose Cart Dent Repair", "Parked Far Away Dent Repair", "Nobody Hit It Dent Repair"],
      sets: [
        [["You parked far away. On purpose.", "Parqueaste lejos. A propósito."], ["Then, the wind.", "Y sopló el viento."], ["No, no, no.", "No, no, no."], ["There were 200 empty spots.", "Había 200 puestos vacíos."], ["What cart?", "¿Qué carrito?"]],
        [["Way back there. Nobody around.", "Allá atrás. Sin nadie cerca."], ["Somebody didn't put it back.", "Alguien no lo devolvió."], ["It's coming.", "Ahí viene."], ["It had one job.", "Con tanto espacio."], ["Find it. We'll wait.", "Búscalo. Te esperamos."]],
        [["New car. Day three.", "Carro nuevo. Tercer día."], ["Who left that there?", "¿Quién dejó eso ahí?"], ["Turn. Turn. Turn!", "Dobla. Dobla. ¡Dobla!"], ["It didn't turn.", "No dobló."], ["Day four. Same car.", "Cuarto día. El mismo carro."]],
        [["You walked five minutes for this spot.", "Caminaste cinco minutos por ese puesto."], ["Five minutes for nothing.", "Cinco minutos para nada."], ["Please, no.", "Por favor, no."], ["It didn't even say sorry.", "Ni perdón pidió."], ["What dent?", "¿Qué golpe?"]]
      ],
      price: [["The little one", 120], ["The big one", 280], ["The bumper", 340], ["The scratch", 160], ["The hail", 890], ["The mirror", 190]],
      sv: [
        [/bumper|parachoque|defensa/i, ["The bumper", "El bumper"], [["The pole was there the whole time.", "El poste siempre estuvo ahí."]]],
        [/scratch|paint|touch|buff|ray[o\u00f3]n|pintura/i, ["The scratch", "El rayón"], [["If your nail gets stuck in it, call us.", "Si se te traba la uña, llámanos."]]],
        [/hail|storm|granizo/i, ["The hail", "El granizo"], [["Forty little ones. We count them with you.", "Cuarenta chiquitos. Los contamos contigo."]]],
        [/mirror|light|espejo/i, ["The mirror", "El espejo"], [["The garage was smaller than you thought.", "El garaje era más chiquito de lo que pensabas."]]],
        [/big|large|deep|collision|panel|fender|grande/i, ["The big one", "El grande"], [["The one you turn so the other side faces the house.", "El que te hace parquear del otro lado."]]],
        [/dent|ding|small|little|door|golpe/i, ["The little one", "El chiquito"], [["A door, a cart, a ball. No paint.", "Una puerta, un carrito, una pelota. Sin pintar."]]]
      ],
      steps: [[["You send a photo of the dent", "Mandas una foto del golpe"], ["Get close. It's okay to cry a little.", "De cerca. Puedes llorar un poquito."]], [["We push it from behind", "Lo empujamos por detrás"], ["Slowly, with a light over it.", "Despacio, con una luz encima."]], [["You look for it", "Tú lo buscas"], ["Take your time. It isn't there.", "Con calma. Ya no está."]]],
      ask: [["Who hit it?", "¿Quién te lo dio?"], ["Where did you park?", "¿Dónde parqueaste?"]]
    },
    rocky: {
      names: ["It Was Rocky Cameras", "Nobody Again Cameras", "Who Ate It Cameras", "Ask The Dog Cameras"],
      sets: [
        [["Two in the morning.", "Las dos de la mañana."], ["Nobody.", "Nadie."], ["Nobody, again.", "Nadie, otra vez."], ["Hi, Rocky.", "Hola, Rocky."], ["He says it was Dad.", "Dice que fue papá."]],
        [["It was a whole pie.", "El pastel estaba entero."], ["Was.", "Estaba."], ["Who's hungry at this hour?", "¿Quién tiene hambre a esta hora?"], ["Rocky. Look at me.", "Rocky. Mírame."], ["He won't look at us.", "No nos quiere mirar."]],
        [["Everybody is asleep.", "Todos están dormidos."], ["Almost everybody.", "Casi todos."], ["He's on a diet, too.", "Y eso que está a dieta."], ["Smile, Rocky.", "Sonríe, Rocky."], ["Breakfast? He's full.", "¿Desayuno? Ya comió."]],
        [["The pie is for tomorrow.", "El pastel es para mañana."], ["It must be the wind.", "Debe ser el viento."], ["The wind is hungry.", "El viento tiene hambre."], ["That's not the wind.", "Ese no es el viento."], ["Now you know.", "Ahora ya sabes."]]
      ],
      price: [["Two cameras", 290], ["Four cameras", 520], ["The doorbell", 140], ["The old ones", 95], ["The garage", 160], ["The store", 890]],
      sv: [
        [/door ?bell|intercom|timbre/i, ["The doorbell", "El timbre"], [["See who it is, then pretend you're out.", "Mira quién es, y hazte el que no estás."]]],
        [/old|repair|fix|service|maint|check|upgrade|password|viej|arregl/i, ["The old ones", "Las viejas"], [["You have cameras and nobody remembers the password.", "Tienes cámaras y nadie se acuerda de la clave."]]],
        [/four|4|full|whole|complete|system|package|cuatro/i, ["Four cameras", "Cuatro cámaras"], [["Every corner. Rocky knows them all.", "Cada esquina. Rocky se las sabe todas."]]],
        [/garage|driveway|yard|back|patio|garaje|gate/i, ["The garage", "El garaje"], [["Where the tools walk away.", "Donde las herramientas se van solas."]]],
        [/store|business|office|commercial|shop|negocio|tienda/i, ["The store", "La tienda"], [["The register, the door, the back room.", "La caja, la puerta, el cuarto de atrás."]]],
        [/camera|two|2|install|home|house|c[a\u00e1]mara|casa/i, ["Two cameras", "Dos cámaras"], [["The front door and the kitchen. You know why.", "La puerta y la cocina. Tú sabes por qué."]]]
      ],
      steps: [[["You tell us what goes missing", "Nos dices qué se pierde"], ["Packages. Tools. Pie.", "Paquetes. Herramientas. Pastel."]], [["We put them up", "Las ponemos"], ["Cables hidden, holes closed.", "Cables escondidos, huecos tapados."]], [["You see it on your phone", "Lo ves en tu teléfono"], ["We stay until your mom can open it too.", "Nos quedamos hasta que tu mamá también la sepa abrir."]]],
      ask: [["What goes missing at your house?", "¿Qué se pierde en tu casa?"], ["Who ate it?", "¿Quién se lo comió?"]]
    },
    jan: {
      names: ["Still Up In July Lights", "Tomorrow For Sure Lights", "Same Knot Lights", "See You In January Lights"],
      sets: [
        [["They come down tomorrow.", "Mañana las quito."], ["It's February.", "Ya es febrero."], ["It's July.", "Ya es julio."], ["See? Ready.", "¿Ves? Ya están puestas."], ["We come back in January.", "Nosotros volvemos en enero."]],
        [["This weekend, for sure.", "Este fin de semana, seguro."], ["It was cold.", "Hacía frío."], ["It was hot.", "Hacía calor."], ["It was the plan.", "Ese era el plan."], ["We do take them down.", "Nosotros sí las quitamos."]],
        [["The ladder is at my cousin's.", "La escalera la tiene mi primo."], ["He's bringing it.", "Ya la trae."], ["He's on his way.", "Viene en camino."], ["He came. For dinner.", "Vino. A cenar."], ["We bring the ladder.", "Nosotros llevamos la escalera."]],
        [["Leave them one more day.", "Déjalas un día más."], ["For Valentine's.", "Por San Valentín."], ["For the Fourth.", "Por el 4 de julio."], ["For Christmas.", "Por Navidad."], ["In January, we knock.", "En enero tocamos la puerta."]]
      ],
      price: [["The roof", 390], ["The palm tree", 180], ["The take down", 120], ["The rescue", 95], ["The front yard", 240], ["The whole street", 1900]],
      sv: [
        [/take ?down|remov|storage|store|january|quit/i, ["The take down", "La quitada"], [["In January. This January.", "En enero. En este enero."]]],
        [/tree|palm|wrap|bush|palma|[a\u00e1]rbol/i, ["The palm tree", "La palma"], [["Wrapped to the top. Yes, the top.", "Forrada hasta arriba. Sí, hasta arriba."]]],
        [/repair|fix|rescue|bulb|replace|check|arregl/i, ["The rescue", "El rescate"], [["Half of them are out. We find which half.", "La mitad no prende. Buscamos cuál mitad."]]],
        [/yard|path|walk|ground|driveway|garden|patio/i, ["The front yard", "El frente"], [["The path, the bushes, the mailbox.", "El caminito, las matas, el buzón."]]],
        [/street|block|commercial|store|office|hoa|cuadra/i, ["The whole street", "La cuadra entera"], [["Get the neighbors to agree. We do the rest.", "Pon de acuerdo a los vecinos. Lo demás lo hacemos nosotros."]]],
        [/roof|house|install|hang|light|home|techo|casa/i, ["The roof", "El techo"], [["The whole edge, straight.", "Todo el borde, derechito."]]]
      ],
      steps: [[["You send a photo of the house", "Mandas una foto de la casa"], ["From the street. Cars and all.", "Desde la calle. Con carros y todo."]], [["We put them up", "Las ponemos"], ["With clips, no nails.", "Con ganchos, sin clavos."]], [["We come back in January", "Volvemos en enero"], ["We take them down and label the box.", "Las quitamos y le ponemos nombre a la caja."]]],
      ask: [["Are last year's still up?", "¿Siguen puestas las del año pasado?"], ["Who has the ladder?", "¿Quién tiene la escalera?"]]
    },
    sunny: {
      names: ["The Cat Knew Solar", "Leave It On Solar", "August Bill Solar", "Same Sun Solar"],
      sets: [
        [["The cat knew first.", "La gata lo supo primero."], ["It comes in every day.", "Entra todos los días."], ["She never got a bill.", "A ella nunca le llegó un recibo."], ["Then it leaves.", "Después se va."], ["Not anymore.", "Ya no."]],
        [["She works from home.", "Ella trabaja desde la casa."], ["Nine in the morning.", "Nueve de la mañana."], ["Do not move her.", "No la muevas."], ["Six in the afternoon.", "Seis de la tarde."], ["Overtime.", "Horas extra."]],
        [["Nobody told her.", "Nadie le dijo nada."], ["She picked that spot.", "Ella escogió ese puesto."], ["She was right.", "Tenía razón."], ["Now what?", "¿Y ahora?"], ["We kept some.", "Guardamos un poco."]],
        [["Look at her.", "Mírala."], ["All day like that.", "Así todo el día."], ["You pay. She doesn't.", "Tú pagas. Ella no."], ["Lights out.", "Se fue la luz."], ["Not here.", "Aquí no."]]
      ],
      price: [["The roof", 9800], ["The battery", 7500], ["The car plug", 650], ["The wash", 150], ["The check up", 120]],
      sv: [
        [/batter|storage|backup|night|bater/i, ["The battery", "La batería"], [["For the night, and for when the light goes.", "Para la noche, y para cuando se va la luz."]]],
        [/car|ev\b|charg|plug|enchufe|carro/i, ["The car plug", "El enchufe del carro"], [["Your car eats at home.", "Tu carro come en casa."]]],
        [/wash|clean|lava|limpi/i, ["The wash", "La lavada"], [["Pollen, dust, birds.", "Polen, polvo, pájaros."]]],
        [/check|repair|inspect|mainten|service|fix|revis/i, ["The check up", "La revisión"], [["We go up so you don't.", "Subimos nosotros para que no subas tú."]]],
        [/panel|solar|roof|install|home|house|system|techo/i, ["The roof", "El techo"], [["The panels, up there, working.", "Los paneles, allá arriba, trabajando."]]]
      ],
      steps: [[["You send the light bill", "Mandas el recibo de la luz"], ["The ugly one. August.", "El feo. El de agosto."]], [["We go up and look", "Subimos a mirar"], ["Sometimes it's a tree, and we tell you.", "A veces es un árbol, y te lo decimos."]], [["We plug in the sun", "Conectamos el sol"], ["The cat doesn't notice.", "La gata ni se entera."]]],
      ask: [["How much was August?", "¿Cuánto llegó en agosto?"], ["Who leaves the lights on?", "¿Quién deja las luces prendidas?"]]
    },
    petals: {
      names: ["Calm Down Flowers", "Today Is The Day Flowers", "He Forgot Flowers", "Act Surprised Flowers"],
      sets: [
        [["Today is the day.", "Hoy es el día."], ["He remembered.", "Se acordó."], ["He forgot.", "Se le olvidó."], ["Of course.", "Claro."], ["Say you remembered.", "Di que te acordaste."]],
        [["It's the 14th.", "Hoy es 14."], ["He knows.", "Él sabe."], ["He has no idea.", "No tiene ni idea."], ["No idea.", "Ni idea."], ["We open at seven.", "Abrimos a las siete."]],
        [["She said “nothing.”", "Ella dijo “nada”."], ["It's nothing.", "No es nada."], ["It's something.", "Es algo."], ["It was something.", "Era algo."], ["Bring all of these.", "Lleva todas estas."]],
        [["Ask the flower.", "Pregúntale a la flor."], ["He's coming.", "Ya viene."], ["He's at the store.", "Está en la tienda."], ["Which store?", "¿Cuál tienda?"], ["This one.", "Esta."]]
      ],
      price: [["The dozen", 65], ["The small one", 35], ["The table", 55], ["The every Friday", 120], ["The wedding", 650], ["The plant", 30]],
      sv: [
        [/wedding|bride|event|boda|novia/i, ["The wedding", "La boda"], [["The tables, the door, the cake.", "Las mesas, la entrada, el pastel."]]],
        [/friday|week|month|subscri|semana|viernes/i, ["The every Friday", "El de cada viernes"], [["You don't have to remember. We do.", "No tienes que acordarte. Nosotros sí."]]],
        [/table|center|arrange|mesa|centro/i, ["The table", "La mesa"], [["Tall enough to hide your brother in law.", "Alto, para tapar al cuñado."]]],
        [/plant|orchid|pot|planta|orqu/i, ["The plant", "La mata"], [["For people who say no flowers.", "Para el que dice que flores no."]]],
        [/small|single|mini|little|chiqui/i, ["The small one", "El chiquito"], [["For no reason. Those work too.", "Sin motivo. Esos también valen."]]],
        [/dozen|rose|bouquet|deliver|ramo|docena|rosa/i, ["The dozen", "La docena"], [["Roses. You know why.", "Rosas. Tú sabes por qué."]]]
      ],
      steps: [[["You tell us what happened", "Nos cuentas qué pasó"], ["All of it. We need the size.", "Todo. Hay que saber el tamaño."]], [["We make it", "Lo armamos"], ["You write the card. We fix it.", "Tú escribes la tarjeta. Nosotros la arreglamos."]], [["You walk in like nothing", "Entras como si nada"], ["Tag off. Always tag off.", "Sin el precio. Siempre sin el precio."]]],
      ask: [["What did you do?", "¿Qué hiciste?"], ["When is it? Today?", "¿Cuándo es? ¿Hoy?"]]
    },
    peek: {
      names: ["Act Normal Blinds", "Just One Second Blinds", "They Saw Us Blinds", "Wave Back Blinds"],
      sets: [
        [["Just one second.", "Un segundito nada más."], ["Nothing. A window.", "Nada. Una ventana."], ["They're looking too.", "También están mirando."], ["Act normal.", "Actúa normal."], ["Now only you can see.", "Ahora solo ves tú."]],
        [["I'm not nosy.", "Yo no soy chismoso."], ["I heard a car.", "Oí un carro."], ["They heard it too.", "Ellos también lo oyeron."], ["Nobody saw anything.", "Nadie vio nada."], ["Look all you want.", "Mira todo lo que quieras."]],
        [["Is it them?", "¿Son ellos?"], ["The curtain moved.", "Algo se movió."], ["Hi, neighbor.", "Hola, vecino."], ["Get down.", "Agáchate."], ["They can't see you.", "No te pueden ver."]],
        [["Who parked there?", "¿Quién se parqueó ahí?"], ["Not their car.", "Ese carro no es de ellos."], ["They know I know.", "Saben que yo sé."], ["Turn off the light.", "Apaga la luz."], ["Leave it on.", "Déjala prendida."]]
      ],
      price: [["The blinds", 65], ["The roller shade", 85], ["The blackout", 110], ["The repair", 45], ["The shutters", 280], ["The motor", 190]],
      sv: [
        [/repair|fix|slat|cord|arregl|repar/i, ["The repair", "El arreglo"], [["Bent slats, tired cords, cats.", "Tablillas dobladas, cuerdas cansadas, gatos."]]],
        [/black ?out|dark|bedroom|sleep|oscur/i, ["The blackout", "La oscura"], [["It's noon. You won't know.", "Es mediodía. Ni te enteras."]]],
        [/shutter|plantation/i, ["The shutters", "Las contraventanas"], [["Wood, white, for years.", "De madera, blancas, para años."]]],
        [/motor|remote|smart|automat|electr/i, ["The motor", "El motor"], [["From the couch, with one button.", "Desde el sofá, con un botón."]]],
        [/roller|shade|solar|roman|enrollable|cortina/i, ["The roller shade", "La cortina enrollable"], [["Up, down, that's it.", "Sube, baja y ya."]]],
        [/blind|install|measur|wood|vertical|persiana/i, ["The blinds", "Las persianas"], [["One window, measured and hung.", "Una ventana, medida y puesta."]]]
      ],
      steps: [[["You count the windows", "Cuentas las ventanas"], ["The bathroom one too.", "La del baño también."]], [["We measure", "Medimos"], ["You pick a color. Wood, white, or \"whatever.\"", "Escoges color. Madera, blanco o \"el que sea\"."]], [["We hang them", "Las ponemos"], ["Then you wave at the neighbor.", "Después saludas al vecino."]]],
      ask: [["How many windows?", "¿Cuántas ventanas?"], ["Which one does the neighbor see?", "¿Cuál ve el vecino?"]]
    },
    tow: {
      names: ["Not My Cousin Towing", "You Pick The Music Towing", "He's Not Coming Towing", "Around The Corner Towing"],
      sets: [
        [["It never does this.", "Nunca me hace esto."], ["My cousin's coming.", "Ya viene mi primo."], ["He's not coming.", "No viene."], ["That's us.", "Esos somos nosotros."], ["You pick the music.", "Tú pones la música."]],
        [["It made a little noise.", "Hizo un ruidito."], ["Turn it off. Turn it on.", "Apágalo. Préndelo."], ["Nice stars, though.", "Bonitas estrellas, eso sí."], ["Somebody's coming.", "Viene alguien."], ["Get in. There's AC.", "Súbete. Hay aire."]],
        [["It just needs a minute.", "Solo necesita un minuto."], ["Let it rest.", "Déjalo descansar."], ["It's resting.", "Está descansando."], ["Hi. You called?", "Hola. ¿Llamaste?"], ["It can rest up there.", "Que descanse allá arriba."]],
        [["We were almost there.", "Ya casi llegábamos."], ["Don't call your mom.", "No llames a tu mamá."], ["She called you.", "Ella te llamó."], ["Tell her it's us.", "Dile que somos nosotros."], ["Tell her you're coming.", "Dile que ya vas."]]
      ],
      price: [["The tow", 95], ["The battery", 60], ["The flat", 65], ["The keys", 70], ["The ditch", 180], ["The long one", 220]],
      sv: [
        [/batter|jump|start|bater/i, ["The battery", "La batería"], [["You left the light on. It happens.", "Dejaste la luz prendida. Pasa."]]],
        [/tire|flat|wheel|goma|llanta/i, ["The flat", "La goma"], [["Your spare, if it has air.", "La de repuesto, si tiene aire."]]],
        [/lock|key|llave/i, ["The keys", "Las llaves"], [["You're looking at them right now.", "Las estás viendo ahora mismo."]]],
        [/winch|ditch|stuck|mud|recover|zanja/i, ["The ditch", "La zanja"], [["You don't have to tell us how.", "No tienes que contarnos cómo."]]],
        [/long|distance|mile|lejos/i, ["The long one", "El viaje largo"], [["Orlando, Tampa. Bring snacks.", "Orlando, Tampa. Trae algo de comer."]]],
        [/tow|flatbed|haul|truck|gr[uú]a|remol/i, ["The tow", "La grúa"], [["On the truck, all four wheels up.", "Arriba del camión, con las cuatro ruedas."]]]
      ],
      steps: [[["You send where you are", "Mandas dónde estás"], ["A pin. Not \"by the big tree.\"", "Un pin. No \"por el árbol grande\"."]], [["We tell you how long", "Te decimos cuánto falta"], ["The real number.", "El número de verdad."]], [["You ride up front", "Tú vas adelante"], ["You pick the music.", "Tú pones la música."]]],
      ask: [["Where are you?", "¿Dónde estás?"], ["Is your cousin coming?", "¿Tu primo viene?"]]
    },
    weld: {
      names: ["Don't Look Welding", "Try To Break It Welding", "Still Hot Welding", "It Was Fine Welding"],
      sets: [
        [["It still opens.", "Todavía abre."], ["Don't look.", "No mires."], ["I said don't look.", "Que no mires."], ["Okay. Now.", "Ya. Ahora sí."], ["Try to break it.", "Trata de romperla."]],
        [["It's been like that since March.", "Está así desde marzo."], ["Close your eyes.", "Cierra los ojos."], ["You're looking.", "Estás mirando."], ["Don't touch it yet.", "No la toques todavía."], ["Go ahead. Pull.", "Dale. Jala."]],
        [["The wind did that.", "Eso fue el viento."], ["Look at the wall.", "Mira la pared."], ["The wall, I said.", "Dije que la pared."], ["See? Orange.", "¿Ves? Naranja."], ["The wind can try again.", "Que el viento pruebe otra vez."]],
        [["Your cousin leaned on it.", "Tu primo se recostó."], ["Turn around, please.", "Voltéate, por favor."], ["Everybody looks. Every time.", "Todos miran. Siempre."], ["Give it five minutes.", "Dale cinco minutos."], ["Bring your cousin.", "Trae a tu primo."]]
      ],
      price: [["The gate", 120], ["The railing", 140], ["The trailer", 160], ["The grill", 90], ["The stairs", 260], ["A new gate", 850]],
      sv: [
        [/trailer|hitch|boat|truck|remolque/i, ["The trailer", "El remolque"], [["Before the ramp, not on it.", "Antes de la rampa, no en la rampa."]]],
        [/new|custom|build|design|fabricat|nueva/i, ["A new gate", "Una reja nueva"], [["Draw it on a napkin. We've seen worse.", "Dibújala en una servilleta. Hemos visto peores."]]],
        [/stair|step|escalera/i, ["The stairs", "La escalera"], [["We start with the step everybody skips.", "Empezamos por el escalón que todos se saltan."]]],
        [/rail|balcon|handrail|pasamano|baranda/i, ["The railing", "El pasamanos"], [["Lean on it. That's the test.", "Recuéstate. Esa es la prueba."]]],
        [/grill|smoker|bbq|barbecue|furniture|bed|parrilla/i, ["The grill", "La parrilla"], [["We test it with you. Bring meat.", "La probamos contigo. Trae carne."]]],
        [/gate|fence|repair|weld|iron|metal|door|reja|port[oó]n|sold/i, ["The gate", "La reja"], [["What broke off, back where it was.", "Lo que se partió, otra vez en su sitio."]]]
      ],
      steps: [[["You send a photo", "Mandas una foto"], ["The broken part and the whole thing.", "De lo partido y de todo completo."]], [["We come to you", "Vamos a tu casa"], ["The machine is in the truck.", "La máquina va en la camioneta."]], [["You try to break it", "Tratas de romperlo"], ["Go ahead. Then you pay.", "Dale. Después pagas."]]],
      ask: [["What broke?", "¿Qué se partió?"], ["Who leaned on it?", "¿Quién se recostó?"]]
    },
    hole: {
      names: ["Let Them Look Screens", "She Found It Screens", "One Mosquito Screens", "Just One Hole Screens"],
      sets: [
        [["Shh. Listen.", "Shh. Oye."], ["One hole. Just one.", "Un hueco. Uno solo."], ["3 a.m. In your ear.", "Las 3. En tu oreja."], ["Light on. Gone.", "Prendes la luz. Nada."], ["Let them look.", "Que miren."]],
        [["Nice night.", "Qué rica noche."], ["She found it.", "Ya lo encontró."], ["She picked you.", "Te escogió a ti."], ["Where did she go?", "¿Dónde se metió?"], ["Now she can't.", "Ahora no puede."]],
        [["Hear that?", "¿Oíste eso?"], ["It's a tiny hole.", "Es un huequito."], ["You clap. You miss.", "Aplaudes. Fallas."], ["She was right here.", "Estaba aquí mismo."], ["Good night, ladies.", "Buenas noches, señoras."]],
        [["Finally, windows open.", "Por fin, ventanas abiertas."], ["The tape fell off.", "Se cayó el tape."], ["Again? Really?", "¿Otra vez? ¿En serio?"], ["Don't hit the wall.", "No le pegues a la pared."], ["No more tape.", "Se acabó el tape."]]
      ],
      price: [["One window", 35], ["The sliding door", 95], ["The cat one", 65], ["The front door", 120], ["The pool cage", 180], ["The whole patio", 950]],
      sv: [
        [/pet|cat|dog|tough|heavy|gato|perro|mascota/i, ["The cat one", "La de gatos"], [["Thicker. He'll test it.", "Más gruesa. Él la va a probar."]]],
        [/pool|cage|panel|piscina/i, ["The pool cage", "La jaula de la piscina"], [["Panel by panel. Yes, the high ones.", "Panel por panel. Sí, los de arriba también."]]],
        [/slid|corrediza/i, ["The sliding door", "La puerta corrediza"], [["The one everybody walks into.", "Esa con la que todos chocan."]]],
        [/patio|porch|enclos|lanai|room|terraza|portal/i, ["The whole patio", "El patio completo"], [["Every panel, and the door.", "Todos los paneles, y la puerta."]]],
        [/door|puerta/i, ["The front door", "La puerta de entrada"], [["It closes by itself. Softly.", "Se cierra sola. Suavecito."]]],
        [/window|screen|frame|hole|repair|mesh|ventana|malla|marco|hueco/i, ["One window", "Una ventana"], [["New screen, same frame.", "Malla nueva, el mismo marco."]]]
      ],
      steps: [[["You send the hole", "Mandas el hueco"], ["One photo. Put your hand next to it.", "Una foto. Pon la mano al lado."]], [["We cut it there", "La cortamos ahí"], ["In your driveway, to the size of your frame.", "En tu entrada, a la medida de tu marco."]], [["Open the window", "Abre la ventana"], ["That's the whole idea.", "De eso se trata."]]],
      ask: [["Where's the hole?", "¿Dónde está el hueco?"], ["Who do they bite at your house?", "¿A quién pican en tu casa?"]]
    },
    stain: {
      names: ["Nobody Saw That Carpet Cleaning", "Move The Plant Carpet Cleaning", "Not The Dog Carpet Cleaning", "It Was Dad Carpet Cleaning"],
      sets: [
        [["White rug. Two kids.", "Alfombra blanca. Dos niños."], ["Nobody saw that.", "Nadie vio eso."], ["Perfect. A plant.", "Perfecto. Una mata."], ["It's growing.", "Está creciendo."], ["All gone. Leave the plant, it looks nice.", "Ya no hay nada. Deja la mata, se ve linda."]],
        [["Mom said no wine in here.", "Mamá dijo que aquí vino no."], ["Oh no.", "Ay, no."], ["Who bought a plant?", "¿Quién compró una mata?"], ["She's going to see it.", "Lo va a ver."], ["She only asked about the plant.", "Solo preguntó por la mata."]],
        [["We just bought it.", "La acabamos de comprar."], ["It wasn't me.", "Yo no fui."], ["Problem solved.", "Problema resuelto."], ["Get a bigger plant.", "Busca una mata más grande."], ["Or you call us.", "O nos llamas."]],
        [["Nobody sits there. Ever.", "Ahí no se sienta nadie. Nunca."], ["It was the dog.", "Fue el perro."], ["The dog bought a plant?", "¿El perro compró una mata?"], ["Okay. It was Dad.", "Bueno. Fue papá."], ["He says thank you.", "Él da las gracias."]]
      ],
      price: [["The stain", 55], ["One room", 75], ["The rug", 85], ["The sofa", 110], ["The mattress", 80], ["The stairs", 60]],
      sv: [
        [/stain|spot|spill|wine|pet|odor|mancha|orina/i, ["The stain", "La mancha"], [["Tell us what it was. The truth.", "Dinos qué fue. La verdad."]]],
        [/sofa|couch|upholster|furniture|chair|mueble|tapic/i, ["The sofa", "El sofá"], [["What's under the cushions is yours.", "Lo que salga de los cojines es tuyo."]]],
        [/mattress|bed|colch/i, ["The mattress", "El colchón"], [["Sleep at your sister's that night.", "Esa noche duerme en casa de tu hermana."]]],
        [/stair|step|escalera/i, ["The stairs", "La escalera"], [["Every step. We count them.", "Escalón por escalón. Los contamos."]]],
        [/rug|area|oriental|tapete/i, ["The rug", "La alfombra"], [["Both sides. The other side is worse.", "Por los dos lados. El otro está peor."]]],
        [/room|carpet|deep|steam|clean|house|cuarto|alfombra/i, ["One room", "Un cuarto"], [["Toys off the floor, please.", "Recojan los juguetes, por favor."]]]
      ],
      steps: [[["You tell us what it was", "Nos dices qué fue"], ["Wine, coffee, the dog. We don't judge.", "Vino, café, el perro. No juzgamos."]], [["We wash it", "La lavamos"], ["Hot water, two passes, then two more.", "Agua caliente, dos pasadas y otras dos."]], [["It dries", "Se seca"], ["A few hours. Walk around it.", "Unas horas. Pasen por el lado."]]],
      ask: [["What fell, and when?", "¿Qué se cayó, y cuándo?"], ["What's under the plant?", "¿Qué hay debajo de la mata?"]]
    },
    tries: {
      names: ["Fourteen Tries Driving School", "Nobody Looking Driving School", "Other Left Driving School", "Almost Parked Driving School"],
      sets: [
        [["A bus fits there.", "Ahí cabe una guagua."], ["Almost.", "Casi."], ["It's okay. Nobody's looking.", "Tranquilo. Nadie está mirando."], ["You're in!", "¡Entró!"], ["Okay. Everybody was looking.", "Bueno. Estaban mirando todos."]],
        [["Plenty of room.", "Hay espacio de sobra."], ["That's one way.", "Es una forma."], ["We have all day.", "Tenemos todo el día."], ["Don't touch anything.", "No toques nada."], ["They're proud of you.", "Están orgullosos de ti."]],
        [["Easy one first.", "Primero uno fácil."], ["Out. Again.", "Sal. Otra vez."], ["I had dinner plans.", "Yo tenía una cena."], ["Leave it there!", "¡Déjalo ahí!"], ["Tomorrow, the Palmetto.", "Mañana, el Palmetto."]],
        [["Slowly. Mirror first.", "Despacio. Primero el espejo."], ["The other left.", "La otra izquierda."], ["Is it dark already?", "¿Ya es de noche?"], ["There!", "¡Ahí!"], ["Your mom will ask how it went.", "Tu mamá va a preguntar cómo te fue."]]
      ],
      price: [["One class", 55], ["Parking", 45], ["The Palmetto", 75], ["Test day", 120], ["Ten classes", 480], ["In the rain", 60]],
      sv: [
        [/test|exam|road test|dmv/i, ["Test day", "El día del examen"], [["You use our car. Breathe.", "Usas nuestro carro. Respira."]]],
        [/park|parque|estacion/i, ["Parking", "Parquear"], [["We bring the cones.", "Nosotros llevamos los conos."]]],
        [/highway|freeway|expressway|palmetto|autopista|defensive/i, ["The Palmetto", "El Palmetto"], [["At eleven. Not at five.", "A las once. A las cinco no."]]],
        [/ten|package|pack|full|course|paquete|diez/i, ["Ten classes", "Diez clases"], [["By the sixth one we're friends.", "Para la sexta ya somos amigos."]]],
        [/rain|night|lluvia|noche/i, ["In the rain", "Con lluvia"], [["It's Miami. You'll need it.", "Es Miami. Te va a hacer falta."]]],
        [/class|lesson|hour|clase|beginner|teen|adult|behind/i, ["One class", "Una clase"], [["One hour. The radio stays off.", "Una hora. Con la radio apagada."]]]
      ],
      steps: [[["An empty lot", "Un parqueo vacío"], ["Nothing to hit. We checked.", "No hay a qué darle. Ya miramos."]], [["Your street", "Tu calle"], ["Ten miles an hour. Wave at people.", "A diez millas. Saluda a la gente."]], [["The Palmetto", "El Palmetto"], ["Now they honk at everybody, not only you.", "Ahí le pitan a todos, no solo a ti."]]],
      ask: [["Who is learning, you or your kid?", "¿Quién va a aprender, tú o tu hijo?"], ["Did you ever drive before?", "¿Has manejado alguna vez?"]]
    },
    pinata: {
      names: ["More Chairs Party Rentals", "The Cousins Too Party Rentals", "Grandma Next Party Rentals", "Your Turn Tito Party Rentals"],
      sets: [
        [["Everybody gets a turn.", "A todos les toca."], ["Uncle Tito tried.", "Tío Tito probó."], ["Now Grandma.", "Ahora abuela."], ["Grandma!", "¡Abuela!"], ["We bring the chairs. She brings the arm.", "Nosotros ponemos las sillas. Ella, el brazo."]],
        [["Smallest goes first.", "El más chiquito primero."], ["Tito, you're forty.", "Tito, tienes cuarenta."], ["Give her room.", "Denle espacio."], ["Run!", "¡Corran!"], ["Tomorrow we come for the chairs.", "Mañana venimos por las sillas."]],
        [["No peeking.", "Sin mirar."], ["You were close, Tito.", "Casi, Tito."], ["Grandma wants a turn.", "Abuela quiere probar."], ["Oh.", "Ay."], ["Nobody makes her mad again.", "Que nadie la haga enojar."]],
        [["Three hits each.", "Tres palos cada uno."], ["The tree is fine.", "El árbol está bien."], ["Hold her purse.", "Aguántale la cartera."], ["One was enough.", "Con uno bastó."], ["Check your shoes for candy.", "Mira si tienes caramelos en el zapato."]]
      ],
      price: [["Tables and chairs", 95], ["The bounce house", 180], ["The tent", 220], ["The piñata", 55], ["Ten more chairs", 20], ["The cooler", 25]],
      sv: [
        [/bounce|inflat|castle|slide|inflab|casita/i, ["The bounce house", "La casita inflable"], [["Shoes off. You too, uncle.", "Sin zapatos. Tú también, tío."]]],
        [/tent|canopy|carpa|toldo/i, ["The tent", "La carpa"], [["It rains at three. Always.", "Llueve a las tres. Siempre."]]],
        [/pi[ñn]ata/i, ["The piñata", "La piñata"], [["Full. We only ate two.", "Llena. Solo nos comimos dos."]]],
        [/cooler|ice|hielera|nevera/i, ["The cooler", "La nevera"], [["Ice included. It melts by five.", "Con hielo. A las cinco ya es agua."]]],
        [/extra|more|ten |más|diez/i, ["Ten more chairs", "Diez sillas más"], [["Your cousin invited people.", "Tu primo invitó gente."]]],
        [/table|chair|mesa|silla|linen/i, ["Tables and chairs", "Mesas y sillas"], [["Thirty people. So, fifty.", "Treinta personas. O sea, cincuenta."]]]
      ],
      steps: [[["You tell us how many", "Nos dices cuántos"], ["We bring a few more.", "Llevamos unas cuantas más."]], [["We set it up", "Lo montamos"], ["Before the first cousin gets there.", "Antes de que llegue el primer primo."]], [["We pick it up", "Lo recogemos"], ["The candy in the grass is yours.", "Los caramelos del patio son tuyos."]]],
      ask: [["Who is turning how many?", "¿Quién cumple cuántos?"], ["How many are really coming?", "¿Cuántos vienen de verdad?"]]
    },
    nails: {
      names: ["Red Again Nails", "Okay Red Nails", "No Wait Nails", "One More Color Nails"],
      sets: [
        [["Red, please.", "Rojo, por favor."], ["No. Pink.", "No. Rosado."], ["What about green?", "¿Y verde?"], ["Okay, all of them.", "Bueno, todos."], ["Red. We knew.", "Rojo. Ya sabíamos."]],
        [["The usual?", "¿Lo de siempre?"], ["My sister wears pink.", "Mi hermana usa rosado."], ["Green is for brave people.", "El verde es para valientes."], ["Don't look at us.", "A nosotras no nos mires."], ["The usual.", "Lo de siempre."]],
        [["I know what I want.", "Ya sé lo que quiero."], ["Wait.", "Espera."], ["Wait, wait.", "Espera, espera."], ["Now we're all confused.", "Ya nos confundimos todas."], ["See you in two weeks.", "Nos vemos en dos semanas."]],
        [["Quick. Just red.", "Rápido. Rojo y ya."], ["Or that one.", "O ese."], ["Is this too much?", "¿Es mucho?"], ["Never too much.", "Nunca es mucho."], ["Fine. Just red.", "Bueno. Rojo y ya."]]
      ],
      price: [["Hands", 25], ["The gel", 42], ["The feet", 45], ["The full set", 60], ["The old ones, off", 15], ["Two with a drawing", 12]],
      sv: [
        [/remov|off|soak|quitar|retir/i, ["The old ones, off", "Quitar las de antes"], [["Slowly. Don't pull.", "Con calma. No jales."]]],
        [/art|design|draw|dise/i, ["Two with a drawing", "Dos con dibujo"], [["Bring the picture.", "Trae la foto."]]],
        [/ped|feet|foot|toe|pies/i, ["The feet", "Los pies"], [["Sandals are all year here.", "Aquí se anda en sandalias todo el año."]]],
        [/gel|shellac|dip/i, ["The gel", "El gel"], [["For people who wash dishes.", "Para la que lava platos."]]],
        [/full|acrylic|set|extension|fill|acr[ií]l/i, ["The full set", "Acrílicas"], [["Good luck with the soda can.", "Suerte con la lata de refresco."]]],
        [/mani|hand|polish|classic|manos|u[ñn]as|nail/i, ["Hands", "Manos"], [["File, cuticles, two coats.", "Limar, cutícula, dos capas."]]]
      ],
      steps: [[["You pick a color", "Escoges un color"], ["Take your time. Really.", "Con calma. En serio."]], [["You change your mind", "Cambias de idea"], ["We already had the red out.", "Ya teníamos el rojo afuera."]], [["You sit still", "Te quedas quieta"], ["Ten minutes. No phone.", "Diez minutos. Sin teléfono."]]],
      ask: [["What color this time?", "¿Qué color esta vez?"], ["Red, right?", "Rojo, ¿verdad?"]]
    },
    rainy: {
      names: ["Paper Boat Gutters", "Red Boat Gutters", "All Aboard Gutters", "Little Boat Gutters"],
      sets: [
        [["All aboard.", "Todos a bordo."], ["Traffic.", "Tráfico."], ["This is not a fountain.", "Esto no es una fuente."], ["Wait for it.", "Espera."], ["There you go.", "Ahí está."]],
        [["Captain, it's raining.", "Capitán, está lloviendo."], ["Who planted this?", "¿Quién sembró esto?"], ["Now it rains twice.", "Ahora llueve dos veces."], ["Hold your breath.", "Aguanta la respiración."], ["Land.", "Tierra."]],
        [["A good day to sail.", "Buen día para navegar."], ["We hit something.", "Chocamos con algo."], ["You didn't order a waterfall.", "Tú no pediste una cascada."], ["He is in the pipe.", "Está en el tubo."], ["He made it.", "Llegó."]],
        [["Bye, roof.", "Chao, techo."], ["Leaves. Again.", "Hojas. Otra vez."], ["And there goes the porch.", "Y ahí se mojó el portal."], ["Three, two, one.", "Tres, dos, uno."], ["Hello, yard.", "Hola, patio."]]
      ],
      price: [["The cleanout", 149], ["The pipe", 75], ["The new ones", 690], ["The guards", 320], ["The crooked one", 110]],
      sv: [
        [/guard|screen|mesh|cover|rejilla/i, ["The guards", "Las rejillas"], [["Water in, leaves out.", "Entra el agua, las hojas no."]]],
        [/pipe|downspout|spout|clog|unclog|bajante/i, ["The pipe", "El bajante"], [["Something is stuck in there.", "Algo hay atorado ahí."]]],
        [/new|install|replace|nuev/i, ["The new ones", "Las nuevas"], [["One side of the house.", "Un lado de la casa."]]],
        [/repair|fix|leak|sag|hang|crooked|loose|repar/i, ["The crooked one", "La torcida"], [["It's hanging by one screw.", "Está colgando de un tornillo."]]],
        [/clean|leaves|flush|wash|limpi|gutter/i, ["The cleanout", "La limpieza"], [["To the very last leaf.", "Hasta la última hoja."]]]
      ],
      steps: [[["You stay down", "Tú te quedas abajo"], ["We brought the ladder.", "La escalera la traemos nosotros."]], [["We take it all out", "Sacamos todo"], ["Leaves, mud, one tennis ball.", "Hojas, tierra, una pelota de tenis."]], [["We run the water", "Echamos agua"], ["If a boat gets through, we're done.", "Si pasa un barquito, terminamos."]]],
      ask: [["What is growing up there?", "¿Qué está creciendo allá arriba?"], ["When did you last look up?", "¿Cuándo miraste para arriba?"]]
    },
    patch: {
      names: ["Nice Calendar Drywall", "Nothing Happened Drywall", "Shh Drywall", "Two Kittens Drywall"],
      sets: [
        [["Nice calendar.", "Bonito calendario."], ["It's from 2019.", "Es del 2019."], ["Nobody played ball in here.", "Aquí nadie jugó pelota."], ["Shh. Nothing happened.", "Shh. Aquí no pasó nada."], ["The cats can stay.", "Los gatos se quedan."]],
        [["You really like cats.", "Te gustan mucho los gatos."], ["It has been March for years.", "Lleva años en marzo."], ["Hello, baseball.", "Hola, pelota."], ["We never saw a thing.", "Nosotros no vimos nada."], ["Now it's just a calendar.", "Ahora sí es solo un calendario."]],
        [["Don't touch the calendar.", "No toques el calendario."], ["Mom hung it there in 2019.", "Mami lo colgó ahí en 2019."], ["Mom knew.", "Mami sabía."], ["We won't tell her.", "No le vamos a decir."], ["Happy new year, cats.", "Feliz año, gatos."]],
        [["Cute. Why so low?", "Qué lindo. ¿Por qué tan abajo?"], ["And why 2019?", "¿Y por qué 2019?"], ["Ah. That's why.", "Ah. Por eso."], ["Give us two days.", "Danos dos días."], ["Hang it wherever you want.", "Cuélgalo donde quieras."]]
      ],
      price: [["The hole", 165], ["The doorknob", 95], ["The crack", 120], ["The ceiling stain", 240], ["The popcorn ceiling", 420], ["The whole wall", 380]],
      sv: [
        [/popcorn|texture/i, ["The popcorn ceiling", "El techo de palomitas"], [["One room at a time.", "Un cuarto a la vez."]]],
        [/ceiling|water|stain|leak|techo|mancha/i, ["The ceiling stain", "La mancha del techo"], [["First the leak. Then us.", "Primero la gotera. Después nosotros."]]],
        [/knob|door|dent|corner|manija|puerta/i, ["The doorknob", "La manija"], [["It hit the same spot for years.", "Le pegó al mismo punto por años."]]],
        [/crack|tape|seam|grieta/i, ["The crack", "La grieta"], [["We open it, tape it, close it.", "La abrimos, le ponemos cinta y la cerramos."]]],
        [/whole|full|room|install|hang|new|wall panel|cuarto|completa/i, ["The whole wall", "La pared completa"], [["When it's more hole than wall.", "Cuando hay más hueco que pared."]]],
        [/hole|patch|repair|wall|hueco|pared/i, ["The hole", "El hueco"], [["The one behind the calendar.", "El de atrás del calendario."]]]
      ],
      steps: [[["You take it down", "Lo descuelgas"], ["The calendar, the photo, the plant.", "El calendario, la foto, la mata."]], [["We close it", "Lo cerramos"], ["Thin coats. They need to dry.", "Capas finas. Tienen que secar."]], [["You look for it", "Lo buscas"], ["With a flashlight, if you want.", "Con linterna, si quieres."]]],
      ask: [["What are you hiding?", "¿Qué estás tapando?"], ["What's behind the calendar?", "¿Qué hay detrás del calendario?"]]
    },
    tint: {
      names: ["Fried Egg Tint", "Two O'Clock Tint", "Parked In July Tint", "One Egg Tint"],
      sets: [
        [["July. Two o'clock. Parked.", "Julio. Las dos. Parqueado."], ["We left an egg.", "Dejamos un huevo."], ["Lunch is ready.", "Ya está el almuerzo."], ["Okay. Now the window.", "Bueno. Ahora el vidrio."], ["Next time, use the kitchen.", "La próxima, en la cocina."]],
        [["You parked in the sun.", "Te parqueaste al sol."], ["This is not your breakfast yet.", "Todavía no es tu desayuno."], ["Now it is.", "Ahora sí."], ["Down it comes.", "Ahí va bajando."], ["The car stays cold. Eat.", "El carro se queda fresco. Come."]],
        [["There was no shade.", "No había sombra."], ["Don't touch it. Watch.", "No lo toques. Mira."], ["No stove. No joke.", "Sin estufa. En serio."], ["We brought the shade.", "Trajimos la sombra."], ["Now sit down slowly.", "Ahora siéntate con calma."]],
        [["You said five minutes.", "Dijiste cinco minutos."], ["The egg believed you.", "El huevo te creyó."], ["Do you want salt?", "¿Le pones sal?"], ["That's enough sun.", "Ya basta de sol."], ["Take your time now.", "Ahora sí, tómate tu tiempo."]]
      ],
      price: [["The whole car", 229], ["The front two", 99], ["The strip on top", 45], ["The old purple one, off", 90], ["The back", 130], ["The truck", 289]],
      sv: [
        [/remov|old|purple|strip off|quitar|viej/i, ["The old purple one, off", "El viejo morado, afuera"], [["We scrape. You look away.", "Nosotros raspamos. Tú no mires."]]],
        [/strip|visor|brow|windshield|franja|parabrisas/i, ["The strip on top", "La franja de arriba"], [["For the drive home at six.", "Para manejar a casa a las seis."]]],
        [/front|adelante|delanter/i, ["The front two", "Los dos de adelante"], [["So they match the back.", "Para que combinen con los de atrás."]]],
        [/truck|van|suv|camion/i, ["The truck", "La camioneta"], [["More glass, more shade.", "Más vidrio, más sombra."]]],
        [/back|rear|atr[aá]s|trasero/i, ["The back", "Los de atrás"], [["Where the kids and the dog go.", "Donde van los niños y el perro."]]],
        [/car|full|whole|complete|sedan|coupe|window|all|carro|complet/i, ["The whole car", "El carro completo"], [["All the windows, one afternoon.", "Todos los vidrios, una tarde."]]]
      ],
      steps: [[["You pick how dark", "Escoges qué tan oscuro"], ["We hold it up to your window first.", "Primero te lo ponemos en el vidrio."]], [["We work in the shade", "Trabajamos en la sombra"], ["You sit in the shade too.", "Tú también siéntate en la sombra."]], [["You touch the seat", "Tocas el asiento"], ["Go ahead. In shorts.", "Dale. En shorts."]]],
      ask: [["Where do you park?", "¿Dónde te parqueas?"], ["Is there an egg?", "¿Hay un huevo?"]]
    },
    ring: {
      names: ["It Was Fine Phone Repair", "Mami Is Waiting Phone Repair", "Face Down Phone Repair", "Fourteen Times Phone Repair"],
      sets: [
        [["It fell. It's fine.", "Se cayó. Está bien."], ["It's not fine.", "No está bien."], ["And Mami is calling.", "Y está llamando Mami."], ["Fourteen times.", "Catorce veces."], ["There. Call your mother.", "Listo. Llama a tu mamá."]],
        [["Don't turn it over yet.", "No lo voltees todavía."], ["Okay. Now breathe.", "Bueno. Ahora respira."], ["Of course it's Mami.", "Claro que es Mami."], ["She's not going to stop.", "No va a parar."], ["Answer her. Please.", "Contéstale. Por favor."]],
        [["Maybe it landed well.", "A lo mejor cayó bien."], ["It did not land well.", "No cayó bien."], ["Mami, one second.", "Mami, un segundo."], ["She doesn't believe you.", "No te cree."], ["Now tell her everything.", "Ahora cuéntale todo."]],
        [["It was only this high.", "Fue de aquí nada más."], ["Oh.", "Ay."], ["Not now, Mami.", "Ahora no, Mami."], ["Yes now, Mami.", "Ahora sí, Mami."], ["Go ahead. Pick up.", "Dale. Contesta."]]
      ],
      price: [["The screen", 79], ["The battery", 45], ["Where you charge it", 55], ["It got wet", 39], ["The back glass", 69], ["The camera", 59], ["The speaker", 45], ["A look inside", 15]],
      sv: [
        [/back|rear|trasera/i, ["The back glass", "El vidrio de atrás"], [["The part nobody sees until it cuts you.", "El que nadie ve hasta que te corta."]]],
        [/screen|display|glass|lcd|pantalla/i, ["The screen", "La pantalla"], [["Yes, even that one.", "Sí, hasta esa."]]],
        [/batter|bater/i, ["The battery", "La batería"], [["So it lasts past lunch.", "Para que llegue a la tarde."]]],
        [/charg|port|carga|puerto/i, ["Where you charge it", "Donde lo cargas"], [["No more holding the cable like that.", "Ya no hay que aguantar el cable."]]],
        [/water|wet|liquid|agua|moj/i, ["It got wet", "Se mojó"], [["Take it out of the rice.", "Sácalo del arroz."]]],
        [/camera|lens|c[aá]mara/i, ["The camera", "La cámara"], [["For the photos she keeps asking for.", "Para las fotos que ella te pide."]]],
        [/speaker|sound|mic|audio|bocina|sonido/i, ["The speaker", "La bocina"], [["So you can't say you didn't hear.", "Para que no digas que no oíste."]]],
        [/diagnos|check|look|inspect|software|tune|revis/i, ["A look inside", "Una mirada"], [["We open it and tell you the truth.", "Lo abrimos y te decimos la verdad."]]]
      ],
      steps: [[["You show us", "Nos enseñas"], ["Don't be embarrassed.", "Sin pena."]], [["We say the price", "Decimos el precio"], ["Then you decide.", "Y tú decides."]], [["It rings", "Suena"], ["We both know who it is.", "Ya sabemos quién es."]]],
      ask: [["What happened to it?", "¿Qué le pasó?"], ["Who is calling you?", "¿Quién te llama?"]]
    },
    button: {
      names: ["One More Plate Tailor", "The Last Button Tailor", "Two Fingers More", "Come Hungry Tailor"],
      sets: [
        [["It fit in November.", "En noviembre me servía."], ["Then came Nochebuena.", "Y llegó Nochebuena."], ["Don't breathe.", "No respires."], ["Too late.", "Muy tarde."], ["Two fingers more. Now eat.", "Dos dedos más. Ahora come."]],
        [["This is my good shirt.", "Esta es mi camisa buena."], ["This is after the lechón.", "Esto es después del lechón."], ["Nobody say anything funny.", "Que nadie diga un chiste."], ["Who laughed?", "¿Quién se rió?"], ["Now you can laugh.", "Ahora sí te puedes reír."]],
        [["Same shirt as last year.", "La misma camisa del año pasado."], ["Same dinner. Twice.", "La misma cena. Dos veces."], ["Hold on, little one.", "Aguanta, chiquito."], ["He tried.", "Hizo lo que pudo."], ["Now sit down and eat.", "Ahora siéntate y come."]],
        [["Mom ironed it for tonight.", "Mami la planchó para hoy."], ["Then Mom cooked.", "Después mami cocinó."], ["Stand up slowly.", "Párate despacito."], ["Check the flan.", "Busca en el flan."], ["There's room for flan now.", "Ahora hay espacio para el flan."]]
      ],
      price: [["The button", 5], ["The hem", 15], ["The waist", 22], ["The sleeves", 24], ["The zipper", 20], ["The jacket", 45], ["The dress", 120], ["The tear", 12]],
      sv: [
        [/button|bot[oó]n/i, ["The button", "El botón"], [["Sewn on so it stays this time.", "Cosido para que esta vez se quede."]]],
        [/dress|gown|bridal|wedding|quince|vestido|novia/i, ["The dress", "El vestido"], [["Bride, quinceañera, godmother.", "Novia, quinceañera, madrina."]]],
        [/zip|cierre|z[ií]per/i, ["The zipper", "El zíper"], [["No more pliers.", "Ya no más pinzas."]]],
        [/sleeve|manga/i, ["The sleeves", "Las mangas"], [["So we can see your hands.", "Para que se te vean las manos."]]],
        [/jacket|suit|blazer|coat|saco|traje/i, ["The jacket", "El saco"], [["Even if it was Grandpa's.", "Aunque sea del abuelo."]]],
        [/hem|pants|trouser|jean|length|short|ruedo|dobladillo|pantal/i, ["The hem", "El ruedo"], [["Bring the shoes.", "Trae los zapatos."]]],
        [/tear|rip|hole|patch|mend|repair|hueco|remiend/i, ["The tear", "El roto"], [["We won't ask about the fence.", "No preguntamos por la cerca."]]],
        [/waist|side|seam|take in|let out|bigger|resiz|taper|alter|cintura/i, ["The waist", "La cintura"], [["In or out. We don't ask.", "Más o menos. No preguntamos."]]]
      ],
      steps: [[["You put it on", "Te la pones"], ["There's a mirror and a curtain.", "Hay un espejo y una cortina."]], [["We pin it", "Ponemos alfileres"], ["Don't move for one minute.", "No te muevas un minuto."]], [["You wear it out", "Te la llevas puesta"], ["Sit down in it first. We want to see.", "Siéntate primero. Queremos ver."]]],
      ask: [["What doesn't fit?", "¿Qué no te sirve?"], ["Who gained, you or the shirt?", "¿Quién cambió, tú o la camisa?"]]
    },
    wet: {
      names: ["Not Yet Dry Concrete", "Nobody Touch It Concrete", "Pancho Was Here Concrete", "One Small Hand Concrete"],
      sets: [
        [["Fresh concrete. Nobody touch it.", "Concreto fresco. Que nadie lo toque."], ["Pancho.", "Pancho."], ["Sofía. On the bike.", "Sofía. En la bici."], ["Okay. Again.", "Bueno. Otra vez."], ["Those can stay.", "Esas se quedan."]],
        [["It needs one day. Just one.", "Necesita un día. Uno solo."], ["Hi, Pancho.", "Hola, Pancho."], ["And Sofía behind him.", "Y Sofía atrás."], ["From the top.", "Desde el principio."], ["Leave that one alone.", "Esa no la toques."]],
        [["Do not step here. Please.", "No pisen aquí. Por favor."], ["Thank you, Pancho.", "Gracias, Pancho."], ["Sofía, the other way!", "¡Sofía, por el otro lado!"], ["We have all day.", "Tenemos todo el día."], ["This is the good part.", "Esta es la parte buena."]],
        [["We went to get water.", "Fuimos a buscar agua."], ["Pancho came to see it.", "Pancho vino a verlo."], ["Then Sofía found her bike.", "Después Sofía encontró su bici."], ["One more time.", "Una vez más."], ["She asked first. It stays.", "Ella pidió permiso. Se queda."]]
      ],
      price: [["The front path", 1450], ["The driveway", 5900], ["The patio", 3200], ["The sidewalk", 1900], ["The steps", 890], ["The slab", 2400], ["The crack", 190], ["The old one, gone", 1100]],
      sv: [
        [/driveway|entrada|carro/i, ["The driveway", "La entrada del carro"], [["Two cars, one bike, one dog.", "Dos carros, una bici, un perro."]]],
        [/patio|backyard/i, ["The patio", "El patio"], [["The table stops moving.", "La mesa deja de bailar."]]],
        [/sidewalk|acera|banqueta/i, ["The sidewalk", "La acera"], [["The one the tree lifted.", "La que levantó el árbol."]]],
        [/path|walkway|walk\b|camin/i, ["The front path", "El caminito"], [["From the door to the street.", "De la puerta a la calle."]]],
        [/step|stair|escal/i, ["The steps", "Los escalones"], [["All the same height, finally.", "Todos del mismo alto, por fin."]]],
        [/crack|repair|resurfac|patch|fix|grieta/i, ["The crack", "La grieta"], [["Before it has leaves.", "Antes de que tenga hojas."]]],
        [/slab|shed|foundation|pad|placa/i, ["The slab", "La placa"], [["For the shed, the AC, the grill.", "Para el cuartito, el aire, la parrilla."]]],
        [/demol|remov|tear|break|old|haul|viej/i, ["The old one, gone", "El viejo, afuera"], [["We break it, we load it, we sweep.", "Lo rompemos, lo cargamos, barremos."]]]
      ],
      steps: [[["We measure", "Medimos"], ["And we say the price right there.", "Y te decimos el precio ahí mismo."]], [["We pour", "Echamos"], ["Early, before the sun.", "Temprano, antes del sol."]], [["Nobody touches it", "Nadie lo toca"], ["We know. Somebody will.", "Ya sabemos. Alguien lo va a tocar."]]],
      ask: [["What are we pouring?", "¿Qué vamos a echar?"], ["Is there a dog?", "¿Hay perro?"]]
    },
    mimi: {
      names: ["Hold On Mimi Window Cleaning", "Hello Pigeon Window Cleaning", "Half a View Window Cleaning", "Not Cloudy Window Cleaning"],
      sets: [
        [["Mimi thinks it's cloudy.", "Mimi cree que está nublado."], ["She hasn't seen a bird since June.", "No ve un pájaro desde junio."], ["Hold on, Mimi.", "Espérate, Mimi."], ["It was the window.", "Era la ventana."], ["The pigeon was there the whole time.", "La paloma siempre estuvo ahí."]],
        [["Cloudy again, says Lola.", "Otra vez nublado, dice Lola."], ["Four months and not one bird.", "Cuatro meses y ni un pájaro."], ["One second, Lola.", "Un segundo, Lola."], ["That was never the sky.", "Eso nunca fue el cielo."], ["Lola, this is Carlos.", "Lola, te presento a Carlos."]],
        [["Canela gave up on the weather.", "Canela ya no cree en el clima."], ["The last bird was in spring.", "El último pájaro fue en primavera."], ["Look now.", "Mira ahora."], ["Oh. There's a beach.", "Mira. Hay una playa."], ["He waited for you, Canela.", "Él te esperó, Canela."]],
        [["It's a grey day for Nube.", "Hoy está gris para Nube."], ["It's been grey since Easter.", "Está gris desde Semana Santa."], ["Don't move, Nube.", "No te muevas, Nube."], ["It's eighty degrees and sunny.", "Hace sol y treinta grados."], ["Somebody has been staring at you.", "Alguien te estaba mirando."]]
      ],
      price: [["Inside and outside", 159], ["The sliding doors", 79], ["Screens and tracks", 59], ["The high ones", 219], ["The storefront", 69], ["The skylight", 89], ["Mirrors", 49]],
      sv: [
        [/inside|both|whole|house|home|full|interior|dentro/i, ["Inside and outside", "Por dentro y por fuera"], [["One side is only half a view.", "Un solo lado es media vista."]]],
        [/sliding|door|patio|balcony|corrediz/i, ["The sliding doors", "Las puertas corredizas"], [["People will walk into them. Sorry.", "La gente va a chocar con ellas. Perdón."]]],
        [/screen|track|sill|malla|riel/i, ["Screens and tracks", "Mallas y rieles"], [["There's a beach in there.", "Ahí adentro hay una playa."]]],
        [/high|second|floor|tall|story|alta/i, ["The high ones", "Las altas"], [["You stay down there. We go up.", "Tú quédate abajo. Nosotros subimos."]]],
        [/store|shop|commercial|office|tienda|vitrina/i, ["The storefront", "La vitrina"], [["So they see the cake, not the hands.", "Para que vean el pastel y no las manos."]]],
        [/skylight|roof|claraboya/i, ["The skylight", "La claraboya"], [["You forgot you had one.", "Se te olvidó que tenías una."]]],
        [/mirror|shower|glass|espejo/i, ["Mirrors", "Espejos"], [["You look better already.", "Ya te ves mejor."]]]
      ],
      steps: [[["Count them", "Cuéntalas"], ["The bathroom one too.", "La del baño también."]], [["We say the price", "Te decimos el precio"], ["For all of them, before we start.", "Por todas, antes de empezar."]], [["Look outside", "Mira para afuera"], ["Hello, neighbor.", "Hola, vecino."]]],
      ask: [["How many windows?", "¿Cuántas ventanas?"], ["When did you last see outside?", "¿Cuándo viste para afuera por última vez?"]]
    },
    dads: {
      names: ["Before Five Junk Removal", "What Chair Junk Removal", "Still Good Hauling", "Yes That Too Junk Removal"],
      sets: [
        [["Dad says it's still good.", "Papá dice que todavía está bueno."], ["He gets home at five.", "Él llega a las cinco."], ["Okay. Quick.", "Bueno. Rápido."], ["Oh. The remote.", "Mira. El control."], ["It's five. What chair?", "Las cinco. ¿Qué sillón?"]],
        [["He found it in 1994.", "Lo encontró en 1994."], ["He's back at five.", "Vuelve a las cinco."], ["Now. Go, go.", "Ahora. Dale, dale."], ["So that's where it was.", "Así que ahí estaba."], ["Hi, Dad. What chair?", "Hola, papá. ¿Qué sillón?"]],
        [["Nobody touches Dad's chair.", "El sillón de papá no se toca."], ["Dad comes home at five.", "Papá llega a las cinco."], ["We touched it.", "Lo tocamos."], ["Look. The remote.", "Mira. El control."], ["Five o'clock. Act normal.", "Las cinco. Actúa normal."]],
        [["It only needs a pillow, he says.", "Nada más le falta un cojín, dice él."], ["It's twenty to five.", "Son veinte para las cinco."], ["One pull.", "Un jalón."], ["Hello, remote.", "Hola, control."], ["It's five. We were never here.", "Las cinco. Nosotros nunca vinimos."]]
      ],
      price: [["One piece", 79], ["Half a truck", 249], ["A full truck", 449], ["The garage", 349], ["The mattress", 89], ["The old fridge", 99], ["The yard", 189], ["The whole house", 899]],
      sv: [
        [/one|single|piece|item|chair|sofa|couch|furniture|mueble|sill[oó]n/i, ["One piece", "Una sola cosa"], [["The chair. We know it's the chair.", "El sillón. Sabemos que es el sillón."]]],
        [/half|quarter|small load|medio/i, ["Half a truck", "Medio camión"], [["The room where nobody goes in.", "El cuarto donde nadie entra."]]],
        [/full|truck|load|cami[oó]n/i, ["A full truck", "Un camión lleno"], [["Everything you said you'd fix.", "Todo lo que ibas a arreglar."]]],
        [/garage|attic|garaje/i, ["The garage", "El garaje"], [["Yes, a car fits in there.", "Sí, ahí cabe un carro."]]],
        [/mattress|bed|colch[oó]n/i, ["The mattress", "El colchón"], [["The one behind the door.", "El que está detrás de la puerta."]]],
        [/fridge|refrigerat|appliance|washer|nevera/i, ["The old fridge", "La nevera vieja"], [["Empty it first. Please.", "Vacíala antes. Por favor."]]],
        [/yard|outdoor|brush|branch|debris|patio/i, ["The yard", "El patio"], [["The grill, the pool toys, the other grill.", "La parrilla, los juguetes de la piscina, la otra parrilla."]]],
        [/house|estate|whole|move[- ]?out|casa/i, ["The whole house", "La casa entera"], [["Slowly. The photos stay with you.", "Con calma. Las fotos se quedan contigo."]]]
      ],
      steps: [[["Send a photo", "Manda una foto"], ["From the door is fine. We don't scare easily.", "Desde la puerta está bien. No nos asustamos."]], [["We say the price", "Te decimos el precio"], ["It goes by how much truck it fills.", "Depende de cuánto camión llena."]], [["You point", "Tú señalas"], ["We carry. That's the whole job.", "Nosotros cargamos. Eso es todo."]]],
      ask: [["What has to go?", "¿Qué hay que sacar?"], ["Is it the chair?", "¿Es el sillón?"]]
    },
    sock: {
      names: ["One Red Sock Laundry", "The Other Sock Laundry", "Sunday Line Laundry", "White Again Laundry"],
      sets: [
        [["Sunday. Everything white.", "Domingo. Todo blanco."], ["Grandma's was white too.", "Lo de abuela también era blanco."], ["The towel. Oh no.", "La toalla. Ay, no."], ["There he is.", "Ahí está."], ["White again. And we found the other one.", "Todo blanco otra vez. Y apareció la otra."]],
        [["The baby's clothes. Nice and white.", "La ropita del bebé. Blanquita."], ["That's a little pink.", "Eso está un poco rosado."], ["Who did this?", "¿Quién hizo esto?"], ["You.", "Tú."], ["Next time he washes alone.", "La próxima se lava solo."]],
        [["You washed it all together.", "Lo lavaste todo junto."], ["Grandma won't like this.", "A abuela no le va a gustar."], ["Dad's towel is pink now.", "La toalla de papá ahora es rosada."], ["One sock. Just one.", "Una media. Una sola."], ["Bring us the bag next Sunday.", "El otro domingo, tráenos la bolsa."]],
        [["Look how white.", "Mira qué blanco."], ["Hm. Was that pink before?", "Mm. ¿Eso era rosado antes?"], ["Okay. That one was white.", "Bueno. Esa era blanca."], ["Of course it was you.", "Claro que fuiste tú."], ["All white. Both socks home.", "Todo blanco. Las dos medias en casa."]]
      ],
      price: [["A full bag", 28], ["Comforters", 22], ["Five shirts", 20], ["Pickup and delivery", 10], ["Sheets and towels", 18], ["Stains", 12], ["Two bags", 49], ["Curtains", 35]],
      sv: [
        [/pick ?up|deliver|recog|entrega/i, ["Pickup and delivery", "Recogida y entrega"], [["Leave the bag at the door.", "Deja la bolsa en la puerta."]]],
        [/comforter|blanket|bedding|edred|duvet/i, ["Comforters", "Edredones"], [["The one that doesn't fit in your machine.", "El que no cabe en tu lavadora."]]],
        [/shirt|iron|press|camisa|planch/i, ["Five shirts", "Cinco camisas"], [["Washed and ironed, on hangers.", "Lavadas y planchadas, en percha."]]],
        [/sheet|towel|s[a\u00e1]bana|toalla/i, ["Sheets and towels", "Sábanas y toallas"], [["Even the fitted one, folded.", "Hasta la de elástico, doblada."]]],
        [/stain|spot|mancha/i, ["Stains", "Manchas"], [["Tell us what it was. We don't judge.", "Dinos qué fue. No juzgamos."]]],
        [/curtain|cortina/i, ["Curtains", "Cortinas"], [["You'll see the room is brighter than you thought.", "Vas a ver que el cuarto tenía más luz."]]],
        [/two|dos|big|famil/i, ["Two bags", "Dos bolsas"], [["Kids, or guests. We understand.", "Hijos, o visita. Entendemos."]]],
        [/bag|fold|wash|laundr|bolsa|load|pound/i, ["A full bag", "Una bolsa llena"], [["Washed, dried and folded. All of it.", "Lavada, seca y doblada. Toda."]]]
      ],
      steps: [[["Leave us the bag", "Déjanos la bolsa"], ["Don't sort it. We like doing it.", "No la separes. A nosotros nos gusta."]], [["We check for socks", "Revisamos las medias"], ["One by one. You know why.", "Una por una. Ya sabes por qué."]], [["It comes back folded", "Vuelve doblada"], ["Even the fitted sheet.", "Hasta la sábana de elástico."]]],
      ask: [["How many bags?", "¿Cuántas bolsas?"], ["What color did it come out?", "¿De qué color salió?"]]
    },
    crook: {
      names: ["Aunt Carmen Handyman", "One Screw Handyman", "That Drawer Handyman", "Since March Handyman"],
      sets: [
        [["Aunt Carmen was a little crooked.", "Tía Carmen estaba un poco torcida."], ["He said: give me a minute.", "Él dijo: dame un minuto."], ["Now she's worse.", "Ahora está peor."], ["Now she's straight. The house isn't.", "Ahora está derecha. La casa no."], ["Both straight. It was one screw.", "Las dos derechas. Era un tornillo."]],
        [["Grandma Rosa, a little tilted.", "Abuela Rosa, un poco inclinada."], ["Don't call anybody, he said.", "No llames a nadie, dijo él."], ["Oh. That's not better.", "Ay. Eso no es mejor."], ["She's perfect. The living room, no.", "Ella quedó perfecta. La sala, no."], ["We came. Four minutes.", "Vinimos. Cuatro minutos."]],
        [["Aunt Lola, crooked since March.", "Tía Lola, torcida desde marzo."], ["I got it, he said.", "Yo me encargo, dijo él."], ["He did not get it.", "No se encargó."], ["Aunt Lola is fine. The sofa left.", "Tía Lola está bien. El sofá se fue."], ["One screw. That was all.", "Un tornillo. Eso era todo."]],
        [["Look at Aunt Elena. Closer.", "Mira a tía Elena. Más cerca."], ["He has a hammer now.", "Ahora él tiene un martillo."], ["Other way, honey.", "Para el otro lado, mi amor."], ["Perfect. Now fix the house.", "Perfecto. Ahora arregla la casa."], ["Next time, call first.", "La próxima, llama primero."]]
      ],
      price: [["The whole list", 249], ["TV on the wall", 119], ["Furniture", 89], ["Doors", 79], ["Shelves", 69], ["Pictures and mirrors", 59], ["Holes in the wall", 85], ["The small stuff", 65]],
      sv: [
        [/list|half|day|lista|hour|hora/i, ["The whole list", "La lista completa"], [["Half a day. You read it, we cross it out.", "Medio día. Tú la lees, nosotros tachamos."]]],
        [/\btv\b|tele/i, ["TV on the wall", "Televisor en la pared"], [["Straight, and nobody sees the cables.", "Derecho, y sin cables a la vista."]]],
        [/furnit|assembl|mueble|arma/i, ["Furniture", "Muebles"], [["Put together with all the screws.", "Armados con todos los tornillos."]]],
        [/door|puerta|lock|hinge/i, ["Doors", "Puertas"], [["The one that squeaks and the one that won't close.", "La que chilla y la que no cierra."]]],
        [/shel(f|ves)|repisa/i, ["Shelves", "Repisas"], [["Level. We put a marble on it.", "A nivel. Le ponemos una bolita encima."]]],
        [/picture|mirror|art|hang|cuadro|espejo/i, ["Pictures and mirrors", "Cuadros y espejos"], [["One hole each. Not seven.", "Un hueco cada uno. No siete."]]],
        [/hole|wall|drywall|patch|paint|hueco|pared/i, ["Holes in the wall", "Huecos en la pared"], [["The other six. Closed and painted.", "Los otros seis. Tapados y pintados."]]],
        [/fan|light|faucet|small|odd|repair|fix|drawer/i, ["The small stuff", "Las cosas chiquitas"], [["The drawer, the handle, the thing that wobbles.", "La gaveta, la manija, eso que baila."]]]
      ],
      steps: [[["Send us the list", "Mándanos la lista"], ["A photo of the paper is fine.", "Una foto del papel sirve."]], [["We say the price", "Te decimos el precio"], ["For the list, not for the hour.", "Por la lista, no por la hora."]], [["You cross it out", "Tú vas tachando"], ["That part is the best one.", "Esa es la mejor parte."]]],
      ask: [["What's on the list?", "¿Qué hay en la lista?"], ["What's first on the list?", "¿Qué es lo primero de la lista?"]]
    },
    groom: {
      names: ["Hold Still Dog Grooming", "Good Side Dog Grooming", "Who Is That Dog Grooming", "Handsome Boy Dog Grooming"],
      sets: [
        [["This is what Coco sees.", "Esto es lo que ve Coco."], ["Hold still, handsome.", "Quieto, guapo."], ["Something's out there.", "Ahí hay algo."], ["Who's that guy?", "¿Y ese quién es?"], ["Oh. It's me.", "Ah. Soy yo."]],
        [["Hi. I'm Bruno.", "Hola. Soy Bruno."], ["Somebody has scissors.", "Alguien tiene una tijera."], ["Was that always there?", "¿Eso siempre estuvo ahí?"], ["He looks nice.", "Ese se ve bien."], ["Wait. He blinks when I blink.", "Espera. Parpadea cuando yo parpadeo."]],
        [["Max, since August.", "Max, desde agosto."], ["One little snip.", "Un cortecito."], ["Light. Finally.", "Luz. Por fin."], ["Is that a dog?", "¿Eso es un perro?"], ["That's one good looking dog.", "Qué perro más guapo."]],
        [["Luna can't see you.", "Luna no te ve."], ["Almost there, pretty.", "Ya casi, linda."], ["There's a wall. Good to know.", "Hay una pared. Bueno saberlo."], ["And who is she?", "¿Y ella quién es?"], ["I like her.", "Me cae bien."]]
      ],
      price: [["Bath and brush", 45], ["Full haircut", 75], ["Face and paws", 30], ["Nails", 18], ["First haircut", 50], ["De-shedding", 60], ["Ears", 15], ["Knots", 25]],
      sv: [
        [/pupp|cachorr/i, ["First haircut", "Primer corte"], [["Slow, with breaks. He decides when we go on.", "Despacio y con pausas. Él decide cuándo seguimos."]]],
        [/shed|muda/i, ["De-shedding", "Quitar pelo muerto"], [["We take out another dog's worth of hair.", "Le sacamos pelo como para otro perro."]]],
        [/knot|mat(ted|s)|nudo/i, ["Knots", "Nudos"], [["We don't pull. It grows back.", "No halamos. Vuelve a crecer."]]],
        [/face|paw|cara|pata/i, ["Face and paws", "Cara y patas"], [["So he sees you, and you see him.", "Para que él te vea y tú lo veas."]]],
        [/nail|u[\u00f1n]a/i, ["Nails", "Uñas"], [["Your floor will thank you.", "El piso te lo va a agradecer."]]],
        [/\bears?\b|oreja|o[i\u00ed]do/i, ["Ears", "Orejas"], [["He heard you all along. Now he has no excuse.", "Siempre te oyó. Ahora no tiene excusa."]]],
        [/cut|trim|groom|corte|full/i, ["Full haircut", "Corte completo"], [["Bath, cut, ears and nails. And his good side.", "Baño, corte, orejas y uñas. Y su mejor ángulo."]]],
        [/bath|wash|brush|ba\u00f1o/i, ["Bath and brush", "Baño y cepillo"], [["He leaves smelling good. Until he finds the grass.", "Sale oliendo rico. Hasta que encuentra la hierba."]]]
      ],
      steps: [[["Send us his photo", "Mándanos su foto"], ["The one where he looks terrible.", "Esa donde sale horrible."]], [["Tell us how he is", "Cuéntanos cómo es"], ["If he bites, we'd like to know.", "Si muerde, nos gustaría saberlo."]], [["Come get him", "Ven a buscarlo"], ["Try not to say wow. He'll get ideas.", "Trata de no decir wow. Se lo va a creer."]]],
      ask: [["What's his name?", "¿Cómo se llama?"], ["Who is it today?", "\u00bfA qui\u00e9n traes hoy?"]]
    },
    lock: {
      names: ["Ask the Cat Locksmith", "Wrong Side Locksmith", "Back Door Locksmith", "Under the Mat Locksmith"],
      sets: [
        [["You only took the trash out.", "Solo sacaste la basura."], ["The door closed by itself.", "La puerta se cerró sola."], ["She has the keys.", "Las llaves las tiene ella."], ["She's thinking about it.", "Lo está pensando."], ["She never opened. We did.", "Ella nunca abrió. Nosotros sí."]],
        [["It was one minute.", "Era un minuto."], ["Then you heard the click.", "Y sonó el clic."], ["Somebody's home.", "Hay alguien en casa."], ["She won't get up.", "No se piensa parar."], ["You're in. She didn't notice.", "Ya entraste. Ella ni se enteró."]],
        [["You went to get the mail.", "Fuiste a buscar el correo."], ["The wind did the rest.", "El viento hizo lo demás."], ["There they are.", "Ahí están."], ["Don't ask her.", "A ella no le pidas nada."], ["Open. No thanks to her.", "Abierta. Y no fue gracias a ella."]],
        [["In your socks.", "En medias."], ["And the door went click.", "Y la puerta hizo clic."], ["She saw the whole thing.", "Ella lo vio todo."], ["She's not telling.", "No piensa decir nada."], ["Come in. It's your couch too.", "Entra. El sofá también es tuyo."]]
      ],
      price: [["Locked out", 79], ["Rekey", 89], ["New lock", 129], ["Car opened", 85], ["Key copies", 8], ["Lost all the keys", 149], ["Mailbox lock", 65], ["Smart lock", 119]],
      sv: [
        [/car|auto|vehicle|carro/i, ["Car opened", "Abrir el carro"], [["Yes, we see the keys on the seat too.", "Sí, nosotros también vemos las llaves en el asiento."]]],
        [/mail|buz[oó]n/i, ["Mailbox lock", "Cerradura del buzón"], [["The bills will find you again.", "Las cuentas te van a volver a encontrar."]]],
        [/smart|keypad|digital|inteligente/i, ["Smart lock", "Cerradura con código"], [["A code. You can't leave it on the couch.", "Un código. Ese no se queda en el sofá."]]],
        [/re-?key|combinaci[oó]n/i, ["Rekey", "Cambio de combinación"], [["Same lock, new key. The old ones stop working.", "La misma cerradura, otra llave. Las viejas dejan de abrir."]]],
        [/lost|perd/i, ["Lost all the keys", "Perdí todas las llaves"], [["The lock tells us what key it wants.", "La cerradura nos dice qué llave quiere."]]],
        [/cop(y|ies|ia)|duplic|cut|spare/i, ["Key copies", "Copias de llaves"], [["Make two. One is for the neighbor you like.", "Haz dos. Una es para el vecino que te cae bien."]]],
        [/out|open|afuera|abrir/i, ["Locked out", "Me quedé afuera"], [["You're outside. The keys aren't.", "Tú estás afuera. Las llaves no."]]],
        [/lock|deadbolt|install|cerradura/i, ["New lock", "Cerradura nueva"], [["We put it in and it closes without a push.", "La ponemos y cierra sin empujar."]]]
      ],
      steps: [[["Send us the door", "Mándanos la puerta"], ["A photo of the lock is enough.", "Con una foto de la cerradura basta."]], [["We say the price", "Te decimos el precio"], ["Before we get in the truck.", "Antes de montarnos en la camioneta."]], [["You go in first", "Tú entras primero"], ["The cat will act like nothing happened.", "La gata va a hacer como si nada."]]],
      ask: [["Which door is it?", "¿Qué puerta es?"], ["Where did the keys stay?", "¿Dónde quedaron las llaves?"]]
    },
    fridge: {
      names: ["Two A.M. Appliance Repair", "Last Strawberry Appliance Repair", "Cold Milk Appliance Repair", "The Other Sock Appliance Repair"],
      sets: [
        [["Two in the morning.", "Las dos de la mañana."], ["Just one.", "Solo una."], ["Okay. One more.", "Bueno. Otra más."], ["And then the light didn't come on.", "Y entonces no prendió la luz."], ["Cold again. We can't explain the strawberries.", "Otra vez frío. Lo de las fresas no tiene explicación."]],
        [["Everybody's asleep.", "Todos duermen."], ["Nobody counted them.", "Nadie las contó."], ["Somebody counted them.", "Alguien las contó."], ["It picked tonight to stop.", "Escogió esta noche para pararse."], ["It's cold. And it wasn't us.", "Ya enfría. Y no fuimos nosotros."]],
        [["The note is new.", "La nota es nueva."], ["It didn't say how many.", "No decía cuántas."], ["Now it's underlined.", "Ahora está subrayado."], ["Nobody drew this part.", "Esto no lo dibujó nadie."], ["Fixed. The note can stay.", "Arreglada. La nota se queda."]],
        [["You weren't hungry.", "No tenías hambre."], ["You just came to look.", "Solo viniste a mirar."], ["You came to look again.", "Viniste a mirar otra vez."], ["Now there's nothing to see.", "Ahora no se ve nada."], ["Light's back. Who ate them?", "Volvió la luz. ¿Quién se las comió?"]]
      ],
      price: [["Fridge", 149], ["Washer", 129], ["Dryer", 119], ["Oven and stove", 139], ["Dishwasher", 129], ["Freezer", 149], ["Ice maker", 115], ["Garbage disposal", 95]],
      sv: [
        [/ice|hielo/i, ["Ice maker", "Máquina de hielo"], [["No ice, or ice all over the kitchen.", "No hace hielo, o lo tira por toda la cocina."]]],
        [/freezer|congelador/i, ["Freezer", "Congelador"], [["If there's a mountain of ice in there, call us.", "Si adentro hay una montaña de hielo, llámanos."]]],
        [/fridge|refrig|nevera/i, ["Fridge", "Nevera"], [["Not cold, too cold, or making a lake on the floor.", "No enfría, se congela o hace un lago en el piso."]]],
        [/dish|lavaplato|lavavajilla/i, ["Dishwasher", "Lavaplatos"], [["It hums, it stinks, or the glasses come out white.", "Zumba, huele mal o los vasos salen blancos."]]],
        [/dry|secadora/i, ["Dryer", "Secadora"], [["Two rounds and still wet. Usually it's the vent.", "Dos vueltas y sigue mojada. Casi siempre es el ducto."]]],
        [/wash|laundry|lavadora/i, ["Washer", "Lavadora"], [["It walks, it leaks, or it won't let go of the clothes.", "Camina, bota agua o no suelta la ropa."]]],
        [/dispos|triturador/i, ["Garbage disposal", "Triturador"], [["First we get the spoon out.", "Primero sacamos la cuchara."]]],
        [/oven|stove|range|cook|microwave|horno|estufa|cocina/i, ["Oven and stove", "Horno y estufa"], [["We test it with our own thermometer.", "Lo probamos con nuestro termómetro."]]]
      ],
      steps: [[["Tell us what it does", "Cuéntanos qué hace"], ["Or what it stopped doing. A video helps.", "O qué dejó de hacer. Un video ayuda."]], [["We say the price", "Te decimos el precio"], ["Before we take out one screw.", "Antes de sacar un tornillo."]], [["You try it yourself", "Tú la pruebas"], ["We wait until it's cold, hot or spinning.", "Nos quedamos hasta que enfríe, caliente o gire."]]],
      ask: [["What broke?", "¿Qué se dañó?"], ["What stopped working?", "¿Qué dejó de funcionar?"]]
    },
    hose: {
      names: ["Somebody's Driveway", "First Color Pressure Washing", "Under the Green Pressure Washing", "Two Little Hands Pressure Washing"],
      sets: [
        [["It wasn't always this color.", "No siempre fue de este color."], ["There goes 2019.", "Ahí se va el 2019."], ["Wait. What's that?", "Espera. ¿Qué es eso?"], ["Sofi. Five years old.", "Sofi. Cinco años."], ["She's driving now. Leave her a spot.", "Ya maneja. Déjale parqueo."]],
        [["You stopped noticing.", "Dejaste de verla."], ["That's one year. Keep going.", "Eso es un año. Sigue."], ["Turn it off a second.", "Apágala un segundo."], ["We forgot about this.", "Se nos había olvidado."], ["Same driveway. All of it.", "La misma entrada. Completa."]],
        [["Twelve summers. No water.", "Doce veranos. Ni una gota."], ["It was white. Who knew.", "Era blanca. Quién lo diría."], ["Easy. Go slow here.", "Suave. Aquí despacio."], ["The cement was still wet.", "El cemento estaba fresco."], ["Hands stay. Dirt goes.", "Las manos se quedan. La mugre se va."]],
        [["It got dark one rain at a time.", "Se fue oscureciendo, lluvia a lluvia."], ["Goodbye, old tires.", "Adiós, gomas viejas."], ["There's something here.", "Aquí hay algo."], ["And the dog helped.", "Y el perro ayudó."], ["Call her. She has to see this.", "Llámala. Tiene que ver esto."]]
      ],
      price: [["Driveway", 149], ["Roof", 349], ["Patio and pool deck", 179], ["House walls", 229], ["Fence", 139], ["Sidewalk", 79], ["Gutters", 119]],
      sv: [
        [/roof|techo|teja/i, ["Roof", "Techo"], [["Soft water, slow. The tiles stay where they are.", "Agua suave y despacio. Las tejas se quedan en su sitio."]]],
        [/patio|pool|deck|piscina|terraza|paver|adoqu/i, ["Patio and pool deck", "Patio y borde de piscina"], [["The green part comes off. So does the slippery part.", "Se va lo verde. Y lo que resbala, también."]]],
        [/fence|cerca|valla/i, ["Fence", "Cerca"], [["Both sides, if the neighbor says yes.", "Por los dos lados, si el vecino dice que sí."]]],
        [/gutter|canal/i, ["Gutters", "Canales"], [["There's a small garden up there. We take it down.", "Allá arriba hay un jardincito. Lo bajamos."]]],
        [/sidewalk|walkway|acera|banqueta/i, ["Sidewalk", "Acera"], [["Everybody steps on it. Nobody washes it.", "Todo el mundo la pisa. Nadie la lava."]]],
        [/driveway|concrete|cement|garage|entrada|garaje/i, ["Driveway", "Entrada del carro"], [["Two cars wide, plus the piece of sidewalk in front.", "De dos carros, y el pedazo de acera de enfrente."]]],
        [/wall|house|siding|exterior|stucco|home|pared|casa|fachada|wash/i, ["House walls", "Paredes de la casa"], [["Low and gentle, so the paint stays on the wall.", "Bajito y suave, para que la pintura se quede en la pared."]]]
      ],
      steps: [[["Send a photo", "Mándanos una foto"], ["Stand at the street and take one. That's enough for a price.", "Párate en la calle y toma una. Con eso te damos el precio."]], [["We try one corner", "Probamos una esquina"], ["You look at it. Then we do the rest.", "Tú la miras. Después hacemos lo demás."]], [["Let it dry", "Déjalo secar"], ["An hour in the sun. Then park.", "Una hora de sol. Y ya puedes parquear."]]],
      ask: [["What color was it?", "¿De qué color era?"], ["What's under yours?", "¿Qué hay debajo de la tuya?"]]
    },
    dash: {
      names: ["That Noise Auto Repair", "Little Light Auto Repair", "My Cousin Said Auto Repair", "Glove Box Garage"],
      sets: [
        [["A little light came on.", "Se prendió una lucecita."], ["He put tape on it.", "Le puso cinta."], ["The car said it louder.", "El carro lo dijo más alto."], ["Then everybody talked at once.", "Y hablaron todas a la vez."], ["It was an eleven-dollar part. And you need gas.", "Era una pieza de once dólares. Y échale gasolina."]],
        [["It's probably nothing.", "Seguro no es nada."], ["There. Fixed.", "Ya. Arreglado."], ["The needle has an opinion.", "La aguja opina otra cosa."], ["Okay. We're listening.", "Está bien. Te escuchamos."], ["One small part. Now put gas in it.", "Una pieza chiquita. Ahora échale gasolina."]],
        [["Tuesday. It turned on.", "Martes. Se prendió."], ["Wednesday. He found tape.", "Miércoles. Encontró cinta."], ["Thursday. It got warm in there.", "Jueves. Empezó el calor."], ["Friday. Happy birthday.", "Viernes. Feliz cumpleaños."], ["Saturday. Eleven dollars. Get gas.", "Sábado. Once dólares. Échale gasolina."]],
        [["That light. Since when?", "Esa luz. ¿Desde cuándo?"], ["Since the tape, he says.", "Desde la cinta, dice él."], ["It tried to tell you nicely.", "Te lo quiso decir por las buenas."], ["And then it didn't.", "Y después, por las malas."], ["All fixed. Except the gas.", "Todo listo. Menos la gasolina."]]
      ],
      price: [["Read the light", 45], ["Oil change", 59], ["Brakes", 189], ["AC", 129], ["Battery", 165], ["Tires", 95], ["Suspension", 240], ["Tune-up", 175]],
      sv: [
        [/oil|aceite/i, ["Oil change", "Cambio de aceite"], [["While you drink a coffee.", "Mientras te tomas un café."]]],
        [/brake|freno/i, ["Brakes", "Frenos"], [["Front pads. We show you the old ones.", "Pastillas de adelante. Te enseñamos las viejas."]]],
        [/\bac\b|a\/c|air|cool|aire/i, ["AC", "Aire del carro"], [["Because it's August in there all year.", "Porque ahí adentro siempre es agosto."]]],
        [/batter|electric|bater|el[eé]ctric/i, ["Battery", "Batería"], [["We test yours first. Sometimes it's just a loose cable.", "Primero probamos la tuya. A veces es solo un cable flojo."]]],
        [/tire|wheel|align|goma|llanta|rueda|aline/i, ["Tires", "Gomas"], [["We tell you which one is the oldest.", "Te decimos cuál es la más vieja."]]],
        [/suspens|shock|strut|steer|amortig/i, ["Suspension", "Suspensión"], [["For cars that go boom on every bump.", "Para carros que hacen bum en cada hueco."]]],
        [/tune|spark|engine|motor|transmis|afina/i, ["Tune-up", "Afinación"], [["Plugs, filters, and a drive around the block.", "Bujías, filtros y una vuelta a la manzana."]]],
        [/light|diagnos|scan|check|inspect|luz|revis|diagn/i, ["Read the light", "Leer la luz"], [["We plug in and tell you what it says, in plain words.", "Conectamos el aparato y te decimos qué dice, sin palabras raras."]]]
      ],
      steps: [[["You do the noise", "Tú haces el ruido"], ["We don't laugh. Not much.", "No nos reímos. Casi."]], [["We look first", "Primero miramos"], ["Then we call you with one price.", "Después te llamamos con un solo precio."]], [["You see the old part", "Ves la pieza vieja"], ["It goes on the table before you pay.", "Va en la mesa antes de que pagues."]]],
      ask: [["What's the car saying?", "¿Qué dice el carro?"], ["How long has it been on?", "¿Hace cuánto está prendida?"]]
    },
    wood: {
      names: ["Second Dance Wood Floors", "Socks Only Wood Floors", "Barefoot Again Wood Floors", "Little Red Car Wood Floors"],
      sets: [
        [["This floor knows everything.", "Este piso lo sabe todo."], ["She danced until two.", "Bailó hasta las dos."], ["The little car. He's twenty now.", "El carrito. Ya tiene veinte años."], ["The couch. Nobody lifted it.", "El sofá. Nadie lo cargó."], ["Thirty years lighter. Shoes off?", "Treinta años menos. ¿Te quitas los zapatos?"]],
        [["Ask the floor.", "Pregúntale al piso."], ["The wedding was here.", "La boda fue aquí."], ["He drove it for hours.", "Lo manejaba por horas."], ["Two cousins, one couch.", "Dos primos, un sofá."], ["Good as the first day. Come in barefoot.", "Como el primer día. Entra descalzo."]],
        [["Thirty years, one floor.", "Treinta años, un solo piso."], ["Those heels hurt everybody.", "Esos tacones le dolieron a todos."], ["That was his highway.", "Esa era su autopista."], ["Somebody said it was light.", "Alguien dijo que no pesaba."], ["Same boards. Dance again.", "Las mismas tablas. A bailar otra vez."]],
        [["Look down for a second.", "Mira para abajo un segundo."], ["Your aunt, New Year's Eve.", "Tu tía, un fin de año."], ["Forty laps before dinner.", "Cuarenta vueltas antes de cenar."], ["That's how the couch came in.", "Así entró el sofá."], ["It was under there all along.", "Siempre estuvo ahí debajo."]]
      ],
      price: [["Sand and finish", 900], ["A new coat", 380], ["Board repair", 260], ["New wood floor", 2400], ["Stairs", 650], ["Color change", 480], ["Baseboards", 320]],
      sv: [
        [/stair|step|escaler|escal[oó]n/i, ["Stairs", "Escaleras"], [["One step at a time. Really.", "Un escalón a la vez. De verdad."]]],
        [/board|repair|plank|patch|tabla|repar/i, ["Board repair", "Cambiar tablas"], [["The bad ones go. The rest stay.", "Las malas se van. Las demás se quedan."]]],
        [/color|stain|tint|tono/i, ["Color change", "Cambio de color"], [["We paint three squares on your floor. You pick one.", "Pintamos tres cuadros en tu piso. Tú escoges uno."]]],
        [/coat|screen|buff|capa|barniz/i, ["A new coat", "Una capa nueva"], [["For floors that are tired, not hurt.", "Para pisos cansados, no heridos."]]],
        [/baseboard|trim|molding|moulding|z[oó]calo/i, ["Baseboards", "Zócalos"], [["The line where the wall meets the floor.", "La línea donde la pared toca el piso."]]],
        [/new|install|lay|nuevo|instal/i, ["New wood floor", "Piso nuevo de madera"], [["We leave the boards in your house a few days first.", "Primero dejamos las tablas unos días en tu casa."]]],
        [/sand|refinish|finish|floor|wood|lij|piso|madera/i, ["Sand and finish", "Lijar y barnizar"], [["One room, down to clean wood and back up.", "Un cuarto, hasta la madera limpia y de vuelta."]]]
      ],
      steps: [[["We take off our shoes", "Nos quitamos los zapatos"], ["And look at the floor from down there.", "Y miramos el piso desde allá abajo."]], [["You pick the color", "Escoges el color"], ["We paint three squares on your own floor.", "Pintamos tres cuadros en tu propio piso."]], [["We finish at the door", "Terminamos en la puerta"], ["Always. Or we'd be stuck in the corner.", "Siempre. Si no, nos quedamos en la esquina."]]],
      ask: [["What did your floor live through?", "¿Qué ha vivido tu piso?"], ["What's under your rug?", "¿Qué hay debajo de tu alfombra?"]]
    },
    ants: {
      names: ["The Last Crumb Pest Control", "Eleven Ants Pest Control", "One Ant Pest Control", "Croissant Thief Pest Control"],
      sets: [
        [["One ant. No problem.", "Una hormiga. No pasa nada."], ["It had cousins.", "Tenía familia."], ["They're taking the croissant.", "Se llevan el croissant."], ["It doesn't fit.", "No cabe."], ["We had a word with them. Breakfast?", "Hablamos con ellas. ¿Desayunas?"]],
        [["It's just one.", "Es una sola."], ["It told everybody.", "Se lo contó a todo el mundo."], ["There goes breakfast.", "Ahí va el desayuno."], ["Small door. Big croissant.", "Puerta chiquita. Croissant grande."], ["They brought it back. We asked nicely.", "Lo trajeron de vuelta. Se lo pedimos bien."]],
        [["Eleven at night. One ant.", "Las once de la noche. Una hormiga."], ["She called home.", "Llamó a su casa."], ["That was for tomorrow.", "Eso era para mañana."], ["Nobody measured the door.", "Nadie midió la puerta."], ["Good morning. Nothing's missing.", "Buenos días. No falta nada."]],
        [["You didn't see her.", "Tú no la viste."], ["She saw the croissant.", "Ella sí vio el croissant."], ["They even lift together.", "Hasta cargan juntas."], ["Now we know where they live.", "Ya sabemos dónde viven."], ["Back on the plate. Coffee?", "De vuelta en el plato. ¿Café?"]]
      ],
      price: [["Ants", 145], ["Roaches", 165], ["Mice", 225], ["Termite check", 95], ["Wasp nest", 135], ["Mosquitoes in the yard", 85], ["Bed bugs", 380], ["A visit every three months", 110]],
      sv: [
        [/roach|cucarach/i, ["Roaches", "Cucarachas"], [["Behind the fridge, under the sink, inside the wall.", "Detrás del refrigerador, debajo del fregadero, dentro de la pared."]]],
        [/mice|mouse|rat|rodent|raton|rat[oó]n|roedor/i, ["Mice", "Ratones"], [["We look for the gap, then we close it.", "Buscamos el hueco y lo cerramos."]]],
        [/termit|comej/i, ["Termite check", "Revisión de comején"], [["We tap the wood and listen.", "Tocamos la madera y escuchamos."]]],
        [/bed ?bug|chinche/i, ["Bed bugs", "Chinches"], [["The mattress, the frame and the wall behind it.", "El colchón, la cama y la pared de atrás."]]],
        [/wasp|hornet|avispa/i, ["Wasp nest", "Nido de avispas"], [["You stay inside. We go up the ladder.", "Tú te quedas adentro. Nosotros subimos la escalera."]]],
        [/mosquito|yard|patio/i, ["Mosquitoes in the yard", "Mosquitos en el patio"], [["We start with the water nobody empties.", "Empezamos por el agua que nadie bota."]]],
        [/month|quarter|plan|regular|every|mensual|visita|trimest/i, ["A visit every three months", "Una visita cada tres meses"], [["We look at the doors again before they do.", "Revisamos las puertas otra vez, antes que ellas."]]],
        [/ant|hormig|pest|bug|insect|plaga/i, ["Ants", "Hormigas"], [["We follow the line to the hole and close it.", "Seguimos la fila hasta el hueco y lo cerramos."]]]
      ],
      steps: [[["We follow the line", "Seguimos la fila"], ["Please don't wipe it. We walk it to the end.", "No la limpies. La caminamos hasta el final."]], [["We find the door", "Buscamos la puerta"], ["There's always a gap. You'll see it with your own eyes.", "Siempre hay un hueco. Lo vas a ver con tus propios ojos."]], [["We close it", "La cerramos"], ["Two weeks later we come back and look.", "A las dos semanas volvemos a mirar."]]],
      ask: [["Who's in your kitchen?", "¿Quién anda en tu cocina?"], ["What did you see last night?", "¿Qué viste anoche?"]]
    },
    pane: {
      names: ["The Still Candle", "Coffee After", "Two A.M. Windows", "Loose Coconut Windows"],
      sets: [
        [["Category 3, two in the morning.", "Categoría 3, las dos de la mañana."], ["Look at the candle.", "Mira la vela."], ["That was the neighbor's coconut.", "Ese fue el coco del vecino."], ["It cracked. It didn't open.", "Se rajó. No se abrió."], ["Six in the morning. Coffee?", "Las seis de la mañana. ¿Café?"]],
        [["Two in the morning. It has a name now.", "Las dos de la mañana. Ya tiene nombre."], ["The candle doesn't know.", "La vela no se ha enterado."], ["Somebody lost a coconut.", "Alguien perdió un coco."], ["Cracked. Closed.", "Rajada. Cerrada."], ["The coffee came out good.", "El café quedó bueno."]],
        [["Everybody else is in the bathroom.", "Los demás están metidos en el baño."], ["Here we lit a candle.", "Aquí prendimos una vela."], ["The coconut didn't come in.", "El coco no entró."], ["It left its mark, that's all.", "Dejó la marca, nada más."], ["Good morning. With sugar?", "Buenos días. ¿Con azúcar?"]],
        [["The news says stay away from windows.", "En las noticias dicen: lejos de las ventanas."], ["The candle stayed.", "La vela se quedó."], ["The coconut tried.", "El coco lo intentó."], ["It cracked. It stayed shut.", "Se rajó. Siguió cerrada."], ["It's over. Make coffee.", "Ya pasó. Haz café."]]
      ],
      price: [["Impact windows", 950], ["Sliding glass door", 3800], ["Front door", 4200], ["French doors", 4600], ["Change a cracked glass", 650], ["Bathroom window", 700]],
      sv: [
        [/slid|patio|corredi/i, ["Sliding glass door", "Puerta corrediza"], [["The big one to the patio. It gets the most wind.", "La grande del patio. La que más viento coge."]]],
        [/french|double door|doble/i, ["French doors", "Puertas francesas"], [["Two that open, and close like one.", "Dos que se abren, y cierran como una."]]],
        [/crack|repair|replace.*glass|glass.*replace|change|broken|raja|roto|cambi|repar/i, ["Change a cracked glass", "Cambiar un vidrio rajado"], [["The frame stays, the glass is new.", "El marco se queda, el vidrio es nuevo."]]],
        [/bath|small|ba[nñ]o|peque/i, ["Bathroom window", "Ventana del baño"], [["The little one everybody forgets.", "La chiquita que todo el mundo olvida."]]],
        [/door|entry|puerta|entrada/i, ["Front door", "Puerta de entrada"], [["With glass or without. It closes heavy.", "Con vidrio o sin vidrio. Cierra pesada."]]],
        [/window|impact|pane|ventana|vidrio/i, ["Impact windows", "Ventanas de impacto"], [["Per window, put in and sealed.", "Por ventana, puesta y sellada."]]]
      ],
      steps: [[["We measure", "Medimos"], ["Every window, one by one. No two are the same.", "Ventana por ventana. No hay dos iguales."]], [["We order your size", "Pedimos tu medida"], ["And we do the paperwork with the city.", "Y los papeles con la ciudad los hacemos nosotros."]], [["We install them", "Las instalamos"], ["Old one out, new one in. Then we vacuum.", "Sale la vieja, entra la nueva. Y pasamos la aspiradora."]]],
      ask: [["How many windows do you have?", "¿Cuántas ventanas tienes?"], ["Count your windows. We'll wait.", "Cuenta tus ventanas. Te esperamos."]]
    },
    chair: {
      names: ["The Usual Barbers", "Second Mirror Barbers", "Tuesday Chair Barbers"],
      sets: [
        [["Everybody here asks for the usual.", "Aquí todo el mundo pide lo de siempre."], ["Dad asked for the usual.", "Papá pedía lo de siempre."], ["Grandpa invented the usual.", "Lo de siempre lo inventó abuelo."], ["What's your usual?", "¿Y lo tuyo de siempre?"], ["No rush. Sit down.", "Sin apuro. Siéntate."]],
        [["People fall asleep in this chair.", "En esta silla la gente se duerme."], ["Dad did, every time.", "Papá, todas las veces."], ["Grandpa came just for that.", "Abuelo venía nada más que a eso."], ["Right now it's free.", "Ahora mismo está libre."], ["We'll wake you up.", "Nosotros te despertamos."]],
        [["The same cut since you were nine.", "El mismo corte desde los nueve años."], ["Dad said: short, like mine.", "Papá decía: cortico, como el mío."], ["Grandpa said nothing. He pointed.", "Abuelo no decía nada. Señalaba."], ["Today you pick.", "Hoy escoges tú."], ["Dad isn't looking.", "Papá no está mirando."]],
        [["You always say just a little.", "Siempre dices: un poquito nada más."], ["Dad said that too.", "Papá decía lo mismo."], ["Grandpa left almost bald.", "Abuelo salía casi calvo."], ["How much is a little?", "¿Cuánto es un poquito?"], ["Show us with your fingers.", "Enséñanos con los dedos."]]
      ],
      price: [["Haircut", 30], ["Fade", 35], ["Beard", 20], ["Hot towel shave", 40], ["Haircut and beard", 48], ["Kid's cut", 22], ["Line-up", 15]],
      sv: [
        [/kid|child|boy|son\b|ni[nñ]o/i, ["Kid's cut", "Corte de niño"], [["Up to twelve. The first one can cry.", "Hasta los doce. En el primero se vale llorar."]]],
        [/(cut|hair|fade|corte).*(beard|barba)|combo|full service|the works/i, ["Haircut and beard", "Corte y barba"], [["Forty-five minutes. You leave looking like the photo.", "Cuarenta y cinco minutos. Sales como en la foto."]]],
        [/shave|razor|towel|afeit|navaja|toalla/i, ["Hot towel shave", "Afeitado con toalla caliente"], [["With the razor. You can close your eyes.", "Con navaja. Puedes cerrar los ojos."]]],
        [/beard|mustache|barba|bigote/i, ["Beard", "Barba"], [["Lined up, trimmed, and a warm towel.", "Perfilada, recortada y con toalla tibia."]]],
        [/fade|taper|skin|degrad|desvan/i, ["Fade", "Degradado"], [["From skin to as long as you want it.", "De la piel hasta donde lo quieras."]]],
        [/line|edge|neck|shape|perfil|contorno|clean/i, ["Line-up", "Perfilado"], [["Forehead, sides and neck, between haircuts.", "Frente, lados y cuello, entre corte y corte."]]],
        [/cut|trim|hair|scissor|usual|corte|pelo/i, ["Haircut", "Corte"], [["Scissors or clippers, and the neck clean.", "Tijera o máquina, y el cuello limpio."]]]
      ],
      steps: [[["Walk in or text us", "Entra o escribe"], ["If there's a wait, we tell you how long.", "Si hay cola, te decimos de cuánto."]], [["Say it with a number", "Dilo con un número"], ["Or show us the photo.", "O enséñanos la foto."]], [["Look at the back", "Mírate por detrás"], ["With the second mirror, before you get up.", "Con el segundo espejo, antes de levantarte."]]],
      ask: [["The chair is free on Tuesday", "El martes la silla está libre"], ["Which day is yours?", "¿Qué día es el tuyo?"]]
    },
    move: {
      sets: [
        [["Nobody sits on Grandma's sofa.", "En el sofá de la abuelita no se sienta nadie."], ["Not even for the move.", "Ni para la mudanza."], ["So we took it for a ride.", "Así que lo sacamos a pasear."], ["It got there before lunch.", "Llegó antes del almuerzo."], ["Still, nobody sits.", "Y sigue sin sentarse nadie."]],
        [["Your cousin has a pickup.", "Tu primo tiene una camioneta."], ["He also has a bad back.", "También tiene mala la espalda."], ["We brought our own truck.", "Nosotros trajimos el camión."], ["Everything fit in one trip.", "Todo cupo en un solo viaje."], ["Your cousin brought the beer.", "Tu primo trajo la cerveza."]],
        [["It took four people to get it in.", "Hicieron falta cuatro para entrarlo."], ["That was in 1994.", "Eso fue en 1994."], ["We got it out with two.", "Nosotros lo sacamos entre dos."], ["Not one scratch.", "Ni un rayón."], ["Now, where does it go?", "Y ahora, ¿dónde lo ponemos?"]],
        [["You packed for three weeks.", "Empacaste durante tres semanas."], ["Every box says stuff.", "Todas las cajas dicen: cosas."], ["We carried all of them.", "Nosotros las cargamos todas."], ["It's all in the new place.", "Ya está todo en la casa nueva."], ["The coffee maker is in stuff.", "La cafetera está en: cosas."]]
      ],
      price: [["Apartment move", 380], ["House move", 780], ["One heavy thing", 190], ["Packing", 220], ["Office move", 950], ["To or from storage", 240]],
      sv: [
        [/office|business|commercial|oficina|negocio/i, ["Office move", "Mudanza de oficina"], [["On a weekend, so Monday starts on time.", "En fin de semana, para que el lunes empiece a su hora."]]],
        [/storage|almac|dep[oó]sito|bodega/i, ["To or from storage", "Al almacén o del almacén"], [["We load it so you can still reach the winter clothes.", "Lo acomodamos para que todavía alcances la ropa de invierno."]]],
        [/pack|box|empac|caja|wrap/i, ["Packing", "Empacar"], [["We bring the boxes and the tape.", "Llevamos las cajas y la cinta."]]],
        [/heavy|piano|safe|single|item|sofa|furniture|pesad|mueble|specialty|antique/i, ["One heavy thing", "Una sola cosa pesada"], [["The piano, the safe, Grandma's sofa.", "El piano, la caja fuerte, el sofá de la abuelita."]]],
        [/apartment|condo|studio|apart|local/i, ["Apartment move", "Mudanza de apartamento"], [["Two people and the truck, up to four hours.", "Dos personas y el camión, hasta cuatro horas."]]],
        [/house|home|famil|casa|resid|full|long|move|mudanza/i, ["House move", "Mudanza de casa"], [["Three people, and blankets on everything.", "Tres personas, y mantas en todo."]]]
      ],
      steps: [[["Show us the house by phone", "Enséñanos la casa por teléfono"], ["One short video, room by room.", "Un video corto, cuarto por cuarto."]], [["You get one price", "Te damos un solo precio"], ["In writing, before the day.", "Por escrito, antes del día."]], [["The sofa goes in first", "El sofá entra primero"], ["So you have somewhere to sit.", "Para que tengas dónde sentarte."]]],
      ask: [["Where is the sofa going?", "¿Para dónde va el sofá?"], ["Tell us the two addresses", "Danos las dos direcciones"]]
    },
    fence: {
      sets: [
        [["This is Canelo.", "Este es Canelo."], ["He had breakfast at three houses.", "Hoy desayunó en tres casas."], ["We put up a fence.", "Nosotros le pusimos una cerca."], ["Now he eats at home.", "Ahora come en su casa."], ["The neighbors miss him.", "Los vecinos lo extrañan."]],
        [["He's a very good boy.", "Es un perro muy bueno."], ["He's also very good at leaving.", "También es muy bueno para irse."], ["We closed the yard.", "Nosotros cerramos el patio."], ["He checked every board.", "Él revisó tabla por tabla."], ["He says it's fine.", "Dice que está bien."]],
        [["Bruno knows the whole street.", "Bruno conoce a toda la cuadra."], ["The mailman has his own photo of him.", "El cartero tiene una foto con él."], ["We took two days.", "Nosotros tardamos dos días."], ["Bruno stays home now.", "Ahora Bruno se queda en casa."], ["The mailman visits.", "El cartero viene de visita."]],
        [["He came home with a shoe.", "Llegó a casa con un zapato."], ["It wasn't your shoe.", "El zapato no era tuyo."], ["We built him a fence.", "Nosotros le hicimos una cerca."], ["Your street has its shoes back.", "La cuadra ya tiene sus zapatos."], ["He is looking at yours.", "Ahora está mirando los tuyos."]]
      ],
      price: [["Wood privacy fence", 2900], ["White vinyl", 3800], ["Black metal", 4200], ["Chain link", 1600], ["Gates", 420], ["Fence repair", 180]],
      sv: [
        [/repair|storm|fix|repar|torment|damage/i, ["Fence repair", "Reparación de cercas"], [["The part the storm took, matched to the rest.", "La parte que se llevó la tormenta, igual al resto."]]],
        [/gate|port[oó]n/i, ["Gates", "Portones"], [["Wide enough for the mower. It closes with one finger.", "Cabe la podadora y cierra con un dedo."]]],
        [/vinyl|vinil|pvc/i, ["White vinyl", "Vinil blanco"], [["You never paint it. The hose is enough.", "Nunca hay que pintarla. Basta con la manguera."]]],
        [/alumin|metal|iron|hierro|steel|pool|piscina/i, ["Black metal", "Metal negro"], [["You keep the view, and it goes well around a pool.", "No pierdes la vista, y va bien con una piscina."]]],
        [/chain|malla|link/i, ["Chain link", "Malla"], [["Simple, strong and up in a day or two.", "Sencilla, fuerte y lista en uno o dos días."]]],
        [/wood|privacy|cedar|pine|picket|madera|privad|fence|cerca|install/i, ["Wood privacy fence", "Cerca de madera"], [["Six feet tall, with the posts set in concrete.", "Seis pies de alto, con los postes en concreto."]]]
      ],
      steps: [[["Walk the yard with us", "Camina el patio con nosotros"], ["We measure it and you get the price that day.", "Lo medimos y ese día tienes el precio."]], [["We ask for the permit", "Nosotros pedimos el permiso"], ["You don't stand in any line.", "Tú no haces ninguna fila."]], [["Posts first, then boards", "Primero postes, después tablas"], ["We leave when the gate closes with one finger.", "Nos vamos cuando la puerta cierra con un dedo."]]],
      ask: [["How many neighbors know your dog?", "¿Cuántos vecinos conocen a tu perro?"], ["Tell us about your yard", "Cuéntanos de tu patio"]]
    },
    garage: {
      sets: [
        [["Grandpa's car is in there.", "Ahí está el carro del abuelo."], ["The door won't let it out.", "La puerta no lo deja salir."], ["He asks about it every Sunday.", "Cada domingo pregunta por él."], ["We opened it on a Saturday.", "Nosotros la abrimos un sábado."], ["Sunday, he drives.", "El domingo maneja él."]],
        [["It worked yesterday.", "Ayer funcionaba."], ["Today it got this far.", "Hoy llegó hasta aquí."], ["Your uncle hit it with a broom.", "Tu tío le dio con la escoba."], ["We changed the spring.", "Nosotros cambiamos el resorte."], ["The broom is fine too.", "La escoba también está bien."]],
        [["You leave for work at seven.", "Sales a trabajar a las siete."], ["The door had other plans.", "La puerta tenía otros planes."], ["Your boss is calling.", "Te está llamando el jefe."], ["We came before lunch.", "Nosotros llegamos antes del almuerzo."], ["Blame the traffic.", "Échale la culpa al tráfico."]],
        [["You said you'd call somebody.", "Dijiste que ibas a llamar a alguien."], ["That was in March.", "Eso fue en marzo."], ["It's December.", "Ya es diciembre."], ["We took one hour.", "Nosotros tardamos una hora."], ["March would have been nice.", "En marzo habría estado bien."]]
      ],
      price: [["Broken spring", 245], ["Door off its track", 180], ["New motor", 420], ["New door", 1450], ["Cables and rollers", 165], ["Tune-up", 95]],
      sv: [
        [/spring|resorte|emerg/i, ["Broken spring", "Resorte roto"], [["New spring, door balanced, same visit.", "Resorte nuevo y puerta balanceada, en la misma visita."]]],
        [/track|riel|crooked|stuck|jam/i, ["Door off its track", "Puerta fuera del riel"], [["We put it back and find out why it jumped.", "La ponemos en su lugar y buscamos por qué se salió."]]],
        [/opener|motor|remote|control|smart/i, ["New motor", "Motor nuevo"], [["Quiet, with battery and two remotes.", "Silencioso, con batería y dos controles."]]],
        [/cable|roller|hinge|rueda|bisagra/i, ["Cables and rollers", "Cables y ruedas"], [["The worn ones out, the quiet ones in.", "Salen las gastadas y entran las que no suenan."]]],
        [/tune|maint|mantenim|service plan|safety|inspec|adjust|lubric/i, ["Tune-up", "Mantenimiento"], [["We oil it, tighten it and test the sensors.", "La lubricamos, la apretamos y probamos los sensores."]]],
        [/new|install|replace|door|panel|nueva|puerta/i, ["New door", "Puerta nueva"], [["Rated for hurricane wind, old one hauled away.", "Para viento de huracán, y nos llevamos la vieja."]]]
      ],
      steps: [[["Leave it where it is", "Déjala donde está"], ["Send one photo from inside.", "Manda una foto desde adentro."]], [["You get the price", "Te damos el precio"], ["Before we open the toolbox.", "Antes de abrir la caja de herramientas."]], [["Up and down, ten times", "Arriba y abajo, diez veces"], ["We test it with you before we leave.", "La probamos contigo antes de irnos."]]],
      ask: [["Is your car stuck inside?", "¿Se quedó tu carro adentro?"], ["Tell us what the door does", "Cuéntanos qué hace la puerta"]]
    },
    leak: {
      sets: [
        [["It started at three in the morning.", "Empezó a las tres de la mañana."], ["You put a towel down.", "Pusiste una toalla."], ["Then the towel floated.", "Después la toalla flotaba."], ["We closed the valve.", "Nosotros cerramos la llave."], ["You can have your towel back.", "Ya puedes recoger tu toalla."]],
        [["You heard it and went back to sleep.", "Lo oíste y te volviste a dormir."], ["Your husband said, tomorrow.", "Tu esposo dijo: mañana."], ["Tomorrow came early.", "Mañana llegó temprano."], ["We came earlier.", "Nosotros llegamos antes."], ["Now go back to sleep.", "Ahora sí, vuelve a dormir."]],
        [["It was only a drip.", "Era solo una gotita."], ["Your cousin brought tape.", "Tu primo trajo cinta."], ["The tape is floating.", "La cinta está flotando."], ["We brought the part.", "Nosotros trajimos la pieza."], ["Keep the tape for the gifts.", "Guarda la cinta para los regalos."]],
        [["The family was in Orlando.", "La familia estaba en Orlando."], ["The sink stayed home.", "El fregadero se quedó en casa."], ["The neighbor called you.", "El vecino te llamó."], ["We had the key by nine.", "A las nueve ya teníamos la llave."], ["So, how was the trip?", "Entonces, ¿qué tal el viaje?"]]
      ],
      price: [["Leak repair", 145], ["Clogged drain", 120], ["Water heater", 1350], ["Faucets and toilets", 110]],
      sv: [
        [/leak|burst|fuga|gote|emerg/i, ["Leak repair", "Reparación de fugas"], [["We find it, close it and dry what we can.", "La buscamos, la cerramos y secamos lo que se pueda."]]],
        [/drain|clog|sewer|destap|desag|tap[oó]n|snake/i, ["Clogged drain", "Desagüe tapado"], [["Cable first, camera if it comes back.", "Primero el cable, y la cámara si se vuelve a tapar."]]],
        [/heater|calentador|boiler/i, ["Water heater", "Calentador de agua"], [["Old one out, new one in, hot water that night.", "Sacamos el viejo, ponemos el nuevo y esa noche hay agua caliente."]]],
        [/repip|pipe|tuber|line/i, ["New pipes", "Tuberías nuevas"], [["The old rusty ones out, one wall at a time.", "Sacamos las oxidadas, una pared a la vez."]]],
        [/shower|bath|tub|ducha|ba[ñn]/i, ["Showers and tubs", "Duchas y bañeras"], [["New valves, new heads, good pressure.", "Válvulas nuevas, regaderas nuevas, buena presión."]]],
        [/faucet|toilet|fixture|sink|install|grifo|inodoro|llave|fregadero/i, ["Faucets and toilets", "Grifos e inodoros"], [["The one that runs all night, quiet again.", "El que suena toda la noche, callado otra vez."]]]
      ],
      steps: [[["Close the water", "Cierra el agua"], ["We tell you by phone which valve it is.", "Te decimos por teléfono cuál es la llave."]], [["We find it", "La encontramos"], ["You get the price before we open anything.", "Te damos el precio antes de abrir nada."]], [["We leave it dry", "Lo dejamos seco"], ["We run the water twice and mop before we go.", "Probamos el agua dos veces y trapeamos antes de irnos."]]],
      ask: [["Is it still dripping?", "¿Sigue goteando?"], ["Tell us what's leaking", "Cuéntanos qué gotea"]]
    },
    lights: {
      sets: [
        [["It went during dinner.", "Se fue la luz en plena cena."], ["Your brother-in-law found a flashlight.", "Tu cuñado encontró una linterna."], ["We brought a real one.", "Nosotros trajimos una de verdad."], ["Kitchen. Balcony. Living room.", "Cocina. Balcón. Sala."], ["Sit down. It's still warm.", "Siéntense. Todavía está caliente."]],
        [["It went in the ninth inning.", "Se fue en la novena entrada."], ["Your cousin pushed every breaker. Twice.", "Tu primo tocó todos los breakers. Dos veces."], ["We found the problem.", "Nosotros encontramos el problema."], ["The fridge. The AC. The game.", "La nevera. El aire. El juego."], ["So, who was winning?", "Entonces, ¿quién iba ganando?"]],
        [["It went right before the cake.", "Se fue justo antes del pastel."], ["Somebody lit the candles early.", "Alguien prendió las velas antes de tiempo."], ["We knew which breaker it was.", "Nosotros sabíamos cuál breaker era."], ["One room. Then all of them.", "Un cuarto. Después todos."], ["The ice cream survived.", "El helado se salvó."]],
        [["The oven was on. Then it wasn't.", "El horno estaba prendido. Hasta que no."], ["Your husband said, don't touch anything.", "Tu esposo dijo: no toquen nada."], ["He was right. We touched it.", "Tenía razón. Lo tocamos nosotros."], ["Kitchen. Balcony. Living room.", "Cocina. Balcón. Sala."], ["Now somebody turn one off.", "Ahora que alguien apague una."]],
        [["Two in the morning. No light, no AC.", "Dos de la mañana. Sin luz y sin aire."], ["The whole house was up.", "Toda la casa estaba despierta."], ["So were we.", "Nosotros también."], ["One room. Then all of them.", "Un cuarto. Después todos."], ["Now everybody back to bed.", "Ahora todos a dormir."]]
      ],
      price: [["Lights and outlets", 149], ["Breaker panel", 1450], ["Car charger", 650], ["Finding the fault", 129]],
      sv: [
        [/panel|breaker/i, ["Breaker panel", "Panel eléctrico"], [["For the house that trips when you use the microwave.", "Para la casa que se apaga con el microondas."]]],
        [/charger|cargador|\bev\b|car/i, ["Car charger", "Cargador para carro"], [["On your garage wall, with its own line.", "En la pared del garaje, con su propia línea."]]],
        [/generator|generador|backup/i, ["Generator hookup", "Conexión de generador"], [["So the next storm is just rain.", "Para que la próxima tormenta sea solo lluvia."]]],
        [/fan|ventilador|abanico/i, ["Ceiling fans", "Ventiladores de techo"], [["Hung straight, and it doesn't wobble.", "Bien puesto, y no se tambalea."]]],
        [/find|fault|diagnos|falla|repair|repar|troubl|emerg/i, ["Finding the fault", "Buscar la falla"], [["Something keeps going off. We find out what.", "Algo se apaga a cada rato. Buscamos qué es."]]],
        [/rewir|wiring|cable/i, ["New wiring", "Cableado nuevo"], [["Old wires out, room by room.", "Sacamos los cables viejos, cuarto por cuarto."]]],
        [/light|outlet|switch|fixture|luz|luces|enchufe|l[aá]mpara|install|instal/i, ["Lights and outlets", "Luces y enchufes"], [["New ones in, dead ones fixed.", "Ponemos nuevos y arreglamos los que no sirven."]]]
      ],
      steps: [[["Tell us what happens", "Cuéntanos qué pasa"], ["What goes off, and what was running.", "Qué se apaga y qué estaba prendido."]], [["We find it", "Lo encontramos"], ["You get the price before we open the wall.", "Te damos el precio antes de abrir la pared."]], [["We label everything", "Marcamos todo"], ["Next time you know which switch it is.", "La próxima vez sabes cuál es."]]],
      ask: [["Tell us what went dark", "Cuéntanos qué se apagó"], ["What stopped working?", "¿Qué dejó de funcionar?"]]
    },
    pool: {
      story: [
        [["Nobody's been in since March.", "Nadie se mete desde marzo."], ["The kids left. The leaves didn't.", "Los hijos se fueron. Las hojas no."], ["The pump made a noise and quit.", "La bomba hizo un ruido y se paró."], ["Even the dog won't go near it.", "Ni el perro se le acerca."], ["You stopped looking out that window.", "Dejaste de mirar por esa ventana."]],
        [["Then you called.", "Entonces llamaste."], ["Then came the birthday invitations.", "Entonces llegó un cumpleaños."], ["Until your grandson asked to swim.", "Hasta que tu nieto quiso nadar."], ["Then the family said they're coming.", "Entonces la familia dijo que viene."]],
        [["Give it five days.", "Dale cinco días."], ["We need three visits.", "Necesitamos tres visitas."], ["Leave us the gate code.", "Déjanos el código de la reja."], ["Three visits. Then look.", "Tres visitas. Y después mira."]],
        [["There's the bottom.", "Ahí está el fondo."], ["You can see the drain again.", "Ya se ve el desagüe."], ["That's where your sunglasses went.", "Ahí estaban tus lentes."], ["It was blue the whole time.", "Siempre fue azul."]],
        [["Last one in makes the sandwiches.", "El último hace los sándwiches."], ["Who's bringing the towels?", "¿Quién trae las toallas?"], ["Shoes off. You first.", "Sin zapatos. Tú primero."], ["Now nobody wants to get out.", "Ahora nadie quiere salir."], ["Call them. Tell them to bring ice.", "Llámalos. Que traigan hielo."]]
      ],
      sv: [
        [/week|month|maint|semanal|mensual|manten/i, ["Weekly pool care", "Mantenimiento semanal"], [["We skim, brush, vacuum and test the water, every week.", "Sacamos hojas, cepillamos, aspiramos y medimos el agua, cada semana."], ["One visit a week. You just swim.", "Una visita por semana. Tú solo nada."]]],
        [/green|algae|rescue|turn|recover|verde|alga|rescate/i, ["Green to blue", "De verde a azul"], [["Algae out, filter clean, water clear.", "Fuera las algas, filtro limpio, agua clara."], ["For a pool nobody has touched in months.", "Para la piscina que nadie toca hace meses."]]],
        [/leak|fuga/i, ["Leak check", "Revisión de fugas"], [["We find where the water is going and show you.", "Buscamos por dónde se va el agua y te lo enseñamos."]]],
        [/pump|filter|heater|equip|bomba|filtro|calentador/i, ["Pump and filter", "Bomba y filtro"], [["We open it, clean it and tell you what it needs.", "La abrimos, la limpiamos y te decimos qué le falta."]]],
        [/tile|deck|azulejo|losa|terraza/i, ["Tile line", "Línea de azulejos"], [["We scrub the white ring off, all the way around.", "Quitamos la raya blanca, por todo el borde."]]],
        [/chem|test|qu[ií]mic|clor/i, ["Water test", "Prueba del agua"], [["Chlorine, pH and salt, written down for you.", "Cloro, pH y sal, anotados para ti."]]]
      ],
      price: [["Weekly pool care", 140], ["Green to blue", 390], ["Pump and filter", 160], ["Water test", 45]],
      steps: [[["Send a photo", "Manda una foto"], ["We tell you what it needs and what it costs.", "Te decimos qué necesita y cuánto cuesta."]], [["We clean it", "La limpiamos"], ["You don't have to be home, just leave the gate open.", "No tienes que estar, solo deja la reja abierta."]], [["You swim", "Tú nadas"], ["We text you when the water is ready.", "Te escribimos cuando el agua está lista."]]],
      ask: [["Get a price for your pool", "Pide precio para tu piscina"], ["Tell us about your pool", "Cuéntanos de tu piscina"]]
    },
    wash: {
      story: [
        [["The kids next door left you a note.", "Los niños de al lado te dejaron una nota."], ["Your brother-in-law wrote that.", "Eso lo escribió tu cuñado."], ["It's been like this since the beach.", "Está así desde la playa."], ["Somebody had to tell you.", "Alguien te lo tenía que decir."]],
        [["Give us the keys.", "Danos las llaves."], ["Go have a coffee.", "Ve a tomarte un café."], ["Leave it with us.", "Déjalo con nosotros."], ["Give us the morning.", "Danos la mañana."]],
        [["There it goes.", "Ahí se va."], ["Nobody has to know.", "Nadie se tiene que enterar."], ["That was half the beach.", "Eso era media playa."]],
        [["You forgot it was this red.", "Se te olvidó que era tan rojo."], ["This is why you bought it.", "Por esto lo compraste."], ["Like the day you drove it home.", "Como el día que lo trajiste a casa."], ["Red. It was always red.", "Rojo. Siempre fue rojo."]],
        [["Park it where they can see it.", "Parquéalo donde lo vean."], ["No more fries in the back.", "No más papitas atrás."], ["Now nobody leans on it.", "Ahora que nadie se recueste."], ["Take the long way home.", "Vete por el camino largo."]]
      ],
      sv: [
        [/ceramic|coat|cer[aá]mic/i, ["Ceramic coating", "Protección cerámica"], [["Water rolls off and the sun does less damage.", "El agua resbala y el sol hace menos daño."]]],
        [/polish|correct|scratch|swirl|compound|puli|ray/i, ["Polish", "Pulido"], [["We take out the light scratches you see in the sun.", "Quitamos los rayones finos que se ven con el sol."]]],
        [/headlight|farol|luces|faro/i, ["Headlights", "Faros"], [["Yellow and cloudy, back to clear.", "De amarillos y opacos a claros."]]],
        [/full|complet|package|paquete|and out|por fuera/i, ["Inside and out", "Por dentro y por fuera"], [["The whole car, top to bottom.", "El carro entero, de arriba a abajo."]]],
        [/inside|interior|seat|leather|dentro|asiento|cuero/i, ["Inside", "Por dentro"], [["Seats, carpets, dash and all the crumbs.", "Asientos, alfombras, tablero y todas las migas."]]],
        [/wash|foam|exterior|lavado|espuma/i, ["Wash and dry", "Lavado y secado"], [["Foam, soft mitts and a clean towel.", "Espuma, guantes suaves y toalla limpia."]]]
      ],
      price: [["Inside and out", 189], ["Inside", 120], ["Polish", 320], ["Ceramic coating", 690], ["Headlights", 80]],
      steps: [[["Text us the car", "Mándanos el carro"], ["Make, model and one honest photo.", "Marca, modelo y una foto sincera."]], [["We come to you", "Vamos a donde estés"], ["Home or work, we bring the water.", "Casa o trabajo, nosotros llevamos el agua."]], [["You get the keys back", "Te devolvemos las llaves"], ["We walk around it together before you pay.", "Lo revisamos juntos antes de que pagues."]]],
      ask: [["Book your car", "Reserva tu carro"], ["Send us the car", "Mándanos tu carro"]]
    },
    heat: {
      story: [
        [["It quit on Saturday, at midnight.", "Se dañó un sábado, a medianoche."], ["It died the day of the baby shower.", "Se murió el día del baby shower."], ["It stopped with grandma visiting.", "Se paró con la abuela de visita."], ["Two in the morning. No air.", "Dos de la mañana. Sin aire."]],
        [["The other guy said Thursday.", "El otro dijo que el jueves."], ["Your husband opened every window.", "Tu esposo abrió todas las ventanas."], ["Your cousin said he could fix it.", "Tu primo dijo que él lo arreglaba."], ["Somebody said, buy a fan.", "Alguien dijo: compra un ventilador."]],
        [["We said, on our way.", "Nosotros dijimos: vamos para allá."], ["We brought the part.", "Nosotros trajimos la pieza."], ["We picked up the phone.", "Nosotros contestamos el teléfono."]],
        [["The kids are finally asleep.", "Los niños por fin duermen."], ["The dog came back inside.", "El perro volvió a entrar."], ["Grandma put the fan down.", "La abuela soltó el abanico."], ["Nobody is sleeping on the tile.", "Ya nadie duerme en el piso."]],
        [["Who took the blanket?", "¿Quién se llevó la cobija?"], ["Now find your socks.", "Ahora busca las medias."], ["Don't touch the thermostat.", "No toques el termostato."], ["Now somebody's cold.", "Ahora alguien tiene frío."]]
      ],
      sv: [
        [/new|install|replac|nuevo|instal|cambi/i, ["New unit", "Equipo nuevo"], [["We size it for your house and take the old one away.", "Lo escogemos según tu casa y nos llevamos el viejo."]]],
        [/tune|maint|manten|check|clean.*coil/i, ["Tune up", "Mantenimiento"], [["Coils, drain and filter, before the summer does it for you.", "Serpentín, drenaje y filtro, antes de que llegue el calor."]]],
        [/duct|conducto|vent/i, ["Duct cleaning", "Limpieza de conductos"], [["Years of dust out of the air you breathe.", "Años de polvo fuera del aire que respiras."]]],
        [/thermostat|termostato|smart/i, ["Thermostat", "Termostato"], [["We put it in and show you how to use it.", "Lo instalamos y te enseñamos a usarlo."]]],
        [/emerg|repair|fix|repara|arregl|urgen/i, ["AC repair", "Reparación de aire"], [["We find what broke and give you the price first.", "Buscamos qué se dañó y te damos el precio primero."]]]
      ],
      price: [["AC repair", 119], ["Tune up", 89], ["Duct cleaning", 350], ["New unit", 4900]],
      steps: [[["You call", "Llamas"], ["Tell us what it's doing, or not doing.", "Dinos qué hace, o qué no hace."]], [["We look", "Revisamos"], ["You see the broken part and the price before we start.", "Ves la pieza dañada y el precio antes de empezar."]], [["It's cool again", "Vuelve el frío"], ["We stay until the house feels right.", "Nos quedamos hasta que la casa esté fresca."]]],
      ask: [["Book an AC visit", "Pide una visita"], ["Is it hot in there?", "¿Hace calor ahí adentro?"]]
    },
    flip: {
      story: [
        [["This floor came with the house.", "Este piso vino con la casa."], ["It was on sale in 1994.", "Estaba en especial en 1994."], ["The last owner picked it.", "Lo escogió el dueño anterior."], ["Nobody ever chose this floor.", "Este piso nadie lo escogió."]],
        [["Your grandmother had a better one.", "Tu abuela tenía uno mejor."], ["You remember the porch in Santiago.", "Te acuerdas del portal en Santiago."], ["The one in Havana was better.", "El de La Habana era mejor."], ["Think of your aunt's kitchen.", "Piensa en la cocina de tu tía."]],
        [["Cold under your feet at noon.", "Frío en los pies al mediodía."], ["Dominoes until the coffee ran out.", "Dominó hasta que se acabó el café."], ["You learned to dance on it.", "Ahí aprendiste a bailar."], ["You ran across it with no shoes.", "Corrías por él sin zapatos."]],
        [["We still know how.", "Todavía sabemos hacerlo."], ["We lay every single one.", "Las ponemos una por una."], ["We grew up on that floor.", "Nosotros crecimos en ese piso."]],
        [["Tell her to take her shoes off.", "Dile que se quite los zapatos."], ["Now sell the rug.", "Ahora vende la alfombra."], ["Call your mother. Send a photo.", "Llama a tu mamá. Mándale una foto."], ["Shoes stay at the door.", "Los zapatos se quedan en la puerta."]]
      ],
      sv: [
        [/shower|bath|ducha|ba[ñn]o/i, ["Showers", "Duchas"], [["Walls, floor and a slope that drains.", "Paredes, piso y una caída que sí drena."]]],
        [/kitchen|backsplash|cocina|wall|pared/i, ["Kitchen walls", "Paredes de cocina"], [["Behind the stove, up to the cabinets.", "Detrás de la estufa, hasta los gabinetes."]]],
        [/grout|repair|lechada|repar|restor|restaur/i, ["Grout and repairs", "Lechada y arreglos"], [["Loose tiles down, dark lines clean.", "Losas flojas pegadas, juntas limpias."]]],
        [/patio|outdoor|terraza|exterior|porch/i, ["Patios", "Terrazas"], [["Tile that doesn't slip when it rains.", "Losa que no resbala cuando llueve."]]],
        [/floor|install|lay|piso|instal|coloc|custom|tile/i, ["New floor", "Piso nuevo"], [["Old floor out, new one in, straight lines.", "Sacamos el viejo y ponemos el nuevo, bien derecho."]]]
      ],
      price: [["New floor", 1200], ["Showers", 1800], ["Kitchen walls", 650], ["Grout and repairs", 180]],
      steps: [[["We measure", "Medimos"], ["We bring samples and leave you a written price.", "Llevamos muestras y te dejamos el precio por escrito."]], [["We lay it", "Lo ponemos"], ["One room at a time, so you can live there.", "Un cuarto a la vez, para que puedas vivir ahí."]], [["You walk on it", "Lo caminas"], ["We tell you the day, and we clean up first.", "Te decimos qué día, y antes limpiamos todo."]]],
      ask: [["Get a price for your floor", "Pide precio para tu piso"], ["Show us your floor", "Enséñanos tu piso"]]
    },
    rewind: {
      story: [
        [["Forty people came last night.", "Anoche vinieron cuarenta personas."], ["Your sister turned fifty here.", "Tu hermana cumplió cincuenta aquí."], ["The cousins from Hialeah came.", "Vinieron los primos de Hialeah."], ["Somebody sang until two.", "Alguien cantó hasta las dos."]],
        [["You said, tomorrow.", "Dijiste: mañana."], ["You turned off the light.", "Apagaste la luz."], ["You went to bed.", "Te fuiste a dormir."], ["Then you closed the door.", "Entonces cerraste la puerta."]],
        [["We came at seven.", "Llegamos a las siete."], ["We came at eight.", "Llegamos a las ocho."], ["We came at nine.", "Llegamos a las nueve."]],
        [["You were still asleep.", "Tú seguías durmiendo."], ["You were out getting pastelitos.", "Tú estabas buscando pastelitos."], ["You had breakfast out.", "Tú desayunaste afuera."], ["You took the kids to the park.", "Llevaste los niños al parque."]],
        [["What party?", "¿Qué fiesta?"], ["Nothing happened here.", "Aquí no pasó nada."], ["Who, us?", "¿Quién, nosotros?"], ["It was a quiet night.", "Fue una noche tranquila."]]
      ],
      sv: [
        [/party|event|fiesta|evento/i, ["The morning after", "El día después"], [["You had the party. We do the rest.", "Tú hiciste la fiesta. Nosotros el resto."]]],
        [/move|mudanza/i, ["Move out", "Mudanza"], [["Empty house, inside every drawer.", "Casa vacía, por dentro de cada gaveta."]]],
        [/deep|profund/i, ["Deep clean", "Limpieza a fondo"], [["Behind the stove, under the bed, on top of the fridge.", "Detrás de la estufa, debajo de la cama, encima del refrigerador."]]],
        [/window|ventana|glass|vidrio/i, ["Windows", "Ventanas"], [["Glass, tracks and screens.", "Vidrio, rieles y mallas."]]],
        [/office|oficina|commerc/i, ["Offices", "Oficinas"], [["Before you open or after you close.", "Antes de abrir o después de cerrar."]]],
        [/week|month|regular|standard|home|house|semana|casa|hogar/i, ["Every two weeks", "Cada dos semanas"], [["The same crew, so you explain it once.", "El mismo equipo, así lo explicas una sola vez."]]]
      ],
      price: [["The morning after", 220], ["Every two weeks", 130], ["Deep clean", 260], ["Move out", 290]],
      steps: [[["Tell us the house", "Cuéntanos de la casa"], ["Rooms, bathrooms and pets.", "Cuartos, baños y mascotas."]], [["We come", "Vamos"], ["We bring the products and the vacuum.", "Llevamos los productos y la aspiradora."]], [["You come home", "Llegas a casa"], ["If we missed something, tell us and we come back.", "Si algo se nos pasó, dinos y volvemos."]]],
      ask: [["Get a price for your house", "Pide precio para tu casa"], ["Tell us about last night", "Cuéntanos de anoche"]]
    },
    climb: {
      story: [
        [["It was here before the house.", "Estaba aquí antes que la casa."], ["Your father planted it.", "Lo sembró tu papá."], ["The kids learned to climb on it.", "Ahí los niños aprendieron a trepar."], ["It came with the house.", "Vino con la casa."]],
        [["Then it started leaning.", "Hasta que empezó a inclinarse."], ["Then it reached the roof.", "Hasta que llegó al techo."], ["Then the last storm cracked it.", "Hasta que la última tormenta lo rajó."], ["Until a branch hit the car.", "Hasta que una rama le dio al carro."]],
        [["Your husband has a ladder. No.", "Tu esposo tiene una escalera. No."], ["Three crews came. Nobody went up.", "Vinieron tres equipos. Nadie subió."], ["The neighbor said, not me.", "El vecino dijo: yo no."], ["Everybody looked up and left.", "Todos miraron arriba y se fueron."]],
        [["We go up.", "Nosotros subimos."], ["We do. Every day.", "Nosotros sí. Todos los días."], ["We brought the ropes.", "Nosotros trajimos las cuerdas."]],
        [["Now you sleep when it storms.", "Ahora duermes cuando hay tormenta."], ["There's sun in the kitchen again.", "Volvió el sol a la cocina."], ["The kids are back outside.", "Los niños volvieron al patio."], ["Let it rain.", "Que llueva."]]
      ],
      sv: [
        [/stump|toc[oó]n|tronco/i, ["Stump grinding", "Sacar el tocón"], [["Gone below the grass, so you can plant again.", "Por debajo de la hierba, para que vuelvas a sembrar."]]],
        [/palm/i, ["Palms", "Palmas"], [["Dry fronds and seeds down before they fall.", "Bajamos pencas secas y semillas antes de que se caigan."]]],
        [/storm|debris|emerg|torment|escombro/i, ["After a storm", "Después de una tormenta"], [["We clear the driveway first, then the rest.", "Primero abrimos la entrada, después lo demás."]]],
        [/remov|cut down|tala|cort|quitar/i, ["Tree removal", "Quitar un árbol"], [["Down in pieces, with ropes, away from the house.", "En partes, con cuerdas, lejos de la casa."]]],
        [/trim|prun|poda|crown|branch|rama/i, ["Trimming", "Poda"], [["Off the roof, off the wires, still a tree.", "Lejos del techo y de los cables, y sigue siendo un árbol."]]]
      ],
      price: [["Trimming", 250], ["Tree removal", 700], ["Stump grinding", 180], ["Palms", 75]],
      steps: [[["We look up", "Miramos"], ["We come see it and tell you if it can stay.", "Vamos a verlo y te decimos si se puede quedar."]], [["We go up", "Subimos"], ["Ropes, helmets and somebody watching below.", "Cuerdas, cascos y alguien cuidando abajo."]], [["We rake", "Rastrillamos"], ["The wood leaves with us and the yard stays clean.", "La madera se va con nosotros y el patio queda limpio."]]],
      ask: [["Get a price for your tree", "Pide precio para tu árbol"], ["Send us a photo of the tree", "Mándanos una foto del árbol"]]
    },
    estate: {
      story: [
        [["From up here every yard looks fine.", "Desde aquí arriba todo jardín se ve bien."], ["From far away, what a house.", "De lejos, qué casa."], ["It looks great from the sky.", "Desde el cielo se ve preciosa."]],
        [["Then you get closer.", "Hasta que te acercas."], ["Then you open the gate.", "Hasta que abres la reja."], ["Until you try to find the path.", "Hasta que buscas el camino."]],
        [["Nobody has touched it in months.", "Nadie lo ha tocado en meses."], ["You had a baby. The grass knew.", "Tuviste un bebé. La hierba lo supo."], ["The last guy stopped coming.", "El último dejó de venir."], ["It rained all summer.", "Llovió todo el verano."]],
        [["Give us a morning.", "Danos una mañana."], ["Leave us the gate code.", "Déjanos el código de la reja."], ["We'll be done by noon.", "Al mediodía está listo."]],
        [["Now it looks like home.", "Ahora sí parece tu casa."], ["Invite them. All of them.", "Invítalos. A todos."], ["Coffee tastes better out here.", "El café sabe mejor aquí afuera."], ["The kids found the ball.", "Los niños encontraron la pelota."]]
      ],
      sv: [
        [/overgrown|clean|limp|abandon|haul/i, ["Overgrown yards", "Patios abandonados"], [["Tall grass, vines and branches, gone and hauled away.", "Hierba alta, enredaderas y ramas, cortadas y recogidas."]]],
        [/hedge|trim|prun|bush|poda|seto/i, ["Hedges", "Setos"], [["Straight on top, square on the sides.", "Derechos arriba, parejos a los lados."]]],
        [/palm/i, ["Palms", "Palmas"], [["Dry fronds down before they fall.", "Bajamos las pencas secas antes de que se caigan."]]],
        [/plant|flower|sod|mulch|design|siembr|flor|c[eé]sped nuevo|dise/i, ["Planting", "Siembra"], [["Plants that like the Florida sun.", "Plantas que aguantan el sol de Florida."]]],
        [/irrig|sprink|riego/i, ["Sprinklers", "Riego"], [["We fix the heads and set the timer.", "Arreglamos los aspersores y ponemos la hora."]]],
        [/mow|lawn|edg|c[eé]sped|grama|cort/i, ["Mowing", "Corte de hierba"], [["Cut, edged and blown clean.", "Cortada, bordeada y soplada."]]]
      ],
      price: [["Mowing", 55], ["Hedges", 120], ["Overgrown yards", 350], ["Planting", 300]],
      steps: [[["Send us the address", "Mándanos la dirección"], ["We come look and give you a price.", "Vamos a verlo y te damos precio."]], [["We cut", "Cortamos"], ["You don't have to be home.", "No tienes que estar en casa."]], [["We keep it that way", "Lo mantenemos así"], ["We come back on your day.", "Volvemos el día que te toca."]]],
      ask: [["Get a price for your yard", "Pide precio para tu jardín"], ["Show us your yard", "Enséñanos tu patio"]]
    }
  };
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function pair(a) { return { en: a[0], es: a[1] }; }
  /* the five lines of one story. Whole stories first (sets), else the line of each moment that shares most words with what he wrote; a draw goes to chance */
  function words(t) { return String(t || "").toLowerCase().match(/[a-z]{4,}/g) || []; }
  function near(x, w) { return words(x).filter(function (a) { return w.indexOf(a) >= 0; }).length + Math.random() * .9; }
  function best(a, f) { return a.map(function (x) { return [f(x), x]; }).sort(function (p, q) { return q[0] - p[0]; })[0][1]; }
  function story(k, his) {
    var T = S[k], w = words((his || []).join(" ")); if (!T) return [];
    if (T.sets) return best(T.sets, function (s) { return near(s.map(function (l) { return l[0]; }).join(" "), w); });
    return T.story.map(function (m, i) { var v = words((his || [])[i]); return best(m, function (l) { return near(l[0], v); }); });
  }
  function steps(k) { return S[k] && S[k].steps.map(function (x) { return { title: pair(x[0]), text: pair(x[1]) }; }); }
  function stock(k) {
    var T = S[k]; if (!T || !T.price) return null;
    return T.price.map(function (p) { var v = T.sv.filter(function (x) { return x[1][0] === p[0]; })[0]; if (!v) return null; return { name: pair(v[1]), text: pair(pick(v[2])), price: "$" + String(p[1]).replace(/(\d)(\d{3})$/, "$1,$2") }; }).filter(Boolean);
  }
  /* what the trade sells, the steps and the last title, in checked words. A service he invented that is not here keeps his own words */
  var KICK = { bottle: ["Perfume in", "Perfumes en"], banana: ["Tattoo shop in", "Tatuajes en"], sheep: ["Mattress store in", "Tienda de colchones en"], gull: ["Taco truck in", "Camión de tacos en"], carlos: ["Parking lot striping in", "Líneas de parqueo en"], tale: ["Fishing charters in", "Paseos de pesca en"], jaws: ["Dentist in", "Dentista en"], storm: ["Hurricane shutters in", "Contraventanas para huracanes en"], grass: ["Septic tanks in", "Tanques sépticos en"], family: ["Family photographer in", "Fotógrafo de familias en"], phone: ["Phone repair in", "Reparación de celulares en"], cactus: ["Plant shop in", "Tienda de plantas en"], vet: ["Veterinarian in", "Veterinaria en"], honey: ["Bee removal in", "Mudanza de abejas en"], thief: ["Trash can cleaning in", "Lavado de basureros en"], fish: ["Water damage in", "Daños por agua en"], pour: ["Coffee window in", "Ventanita de café en"], hold: ["Personal trainer in", "Entrenadora personal en"], soak: ["Sprinklers in", "Riego en"], blur: ["Eyeglasses in", "Lentes en"], nine: ["Piano lessons in", "Clases de piano en"], treat: ["Dog training in", "Entrenamiento de perros en"], wobble: ["Patio pavers in", "Adoquines para patios en"], drawer: ["Kitchen remodeling in", "Remodelación de cocinas en"], higher: ["TV mounting in", "Instalación de TV en"], plastic: ["Upholstery in", "Tapicería en"], blot: ["Garage floors in", "Pisos de garaje en"], screw: ["Furniture assembly in", "Armado de muebles en"], bunny: ["House cleaning in", "Limpieza de casas en"], duck: ["Bathrooms in", "Baños en"], dent: ["Dent repair in", "Sacamos golpes en"], rocky: ["Security cameras in", "Cámaras de seguridad en"], jan: ["Christmas lights in", "Luces de Navidad en"], sunny: ["Solar panels in", "Paneles solares en"], petals: ["Flower shop in", "Floristería en"], peek: ["Blinds and shades in", "Persianas y cortinas en"], tow: ["Towing in", "Grúa en"], weld: ["Welding in", "Soldadura en"], hole: ["Window and patio screens in", "Mallas para ventanas y patios en"], stain: ["Carpet cleaning in", "Limpieza de alfombras en"], tries: ["Driving school in", "Escuela de manejo en"], pinata: ["Party rentals in", "Alquiler para fiestas en"], nails: ["Nails in", "Uñas en"], rainy: ["Gutters in", "Canales de techo en"], patch: ["Drywall repair in", "Arreglo de paredes en"], tint: ["Car window tint in", "Papel ahumado para carros en"], ring: ["Phone repair in", "Reparación de teléfonos en"], button: ["Tailor in", "Sastre en"], wet: ["Concrete in", "Concreto en"], mimi: ["Window cleaning in", "Limpieza de ventanas en"], dads: ["Junk removal in", "Recogida de trastes en"], sock: ["Laundry in", "Lavandería en"], crook: ["Handyman in", "Handyman en"], groom: ["Dog grooming in", "Peluquería canina en"], lock: ["Locksmith in", "Cerrajero en"], fridge: ["Appliance repair in", "Reparación de electrodomésticos en"], hose: ["Pressure washing in", "Lavado a presión en"], dash: ["Mechanics in", "Mecánicos en"], wood: ["Wood floors in", "Pisos de madera en"], ants: ["Pest control in", "Control de plagas en"], pane: ["Impact windows in", "Ventanas de impacto en"], chair: ["Barbers in", "Barbería en"], move: ["Movers in", "Mudanzas en"], fence: ["Fences in", "Cercas en"], garage: ["Garage doors in", "Puertas de garaje en"], leak: ["Plumber in", "Plomero en"], lights: ["Electrician in", "Electricista en"], pool: ["Pool care in", "Piscinas en"], heat: ["Air conditioning in", "Aire acondicionado en"], flip: ["Tile work in", "Pisos y azulejos en"], rewind: ["House cleaning in", "Limpieza de casas en"], climb: ["Tree care in", "Cuidado de árboles en"], estate: ["Lawn and garden in", "Jardinería en"], wash: ["Car detailing in", "Detailing de carros en"] };
  function plain(F, k) {
    var T = S[k], n = 0, used = {}; if (!T) return 0; var c = (F.business || {}).city; c = String((c && c.en) || c || "").trim().replace(/,?\s*(FL|Florida)\.?$/i, ""); if (KICK[k] && /^[A-Z][\w .'-]{2,24}$/.test(c)) { F.hero = F.hero || {}; F.hero.kicker = { en: KICK[k][0] + " " + c, es: KICK[k][1] + " " + c }; n++; }
    /* "Miami Metro" is a train: a sample works in its city and nearby */
    if (F.sample === true && c && /metro/i.test(JSON.stringify((F.business || {}).area || ""))) { F.business.area = { en: c + " and nearby", es: c + " y alrededores" }; n++; }
    /* "Cuba Little": the name of a neighborhood is not translated */
    if (F.sample === true && /Cuba Little|Peque\u00f1a Habana|Hait\u00ed Little/i.test(JSON.stringify((F.business || {}).area || "")) && c) { F.business.area = { en: c + " and nearby", es: c + " y alrededores" }; n++; }
    (F.services || []).forEach(function (s) { var t = String((s.name || {}).en || s.name || ""); for (var i = 0; i < T.sv.length; i++) if (!used[i] && T.sv[i][0].test(t)) { used[i] = 1; s.name = pair(T.sv[i][1]); s.text = pair(pick(T.sv[i][2])); n += 2; return; }
      /* a sample only sells what this trade sells: a job nobody knows gives its place to the next one on the list */
      if (F.sample === true) for (i = 0; i < T.price.length; i++) { var q = T.sv.findIndex(function (v) { return v[1][0] === T.price[i][0]; }); if (q >= 0 && !used[q] && !(F.services || []).some(function (o) { return o !== s && T.sv[q][0].test(String((o.name || {}).en || o.name || "")); })) { used[q] = 1; s.name = pair(T.sv[q][1]); s.text = pair(pick(T.sv[q][2])); s.price = "$" + String(T.price[i][1]).replace(/(\d)(\d{3})$/, "$1,$2"); n += 2; return; } } });
    /* a sample always shows a price: one he forgot takes the usual one of that job, or the correction round never ends */
    if (F.sample === true) (F.services || []).forEach(function (s) { if (/\d/.test(JSON.stringify(s.price || ""))) return; var t = String((s.name || {}).en || s.name || ""), v = T.price.filter(function (p) { return p[0] === t; })[0]; if (v) { s.price = "$" + String(v[1]).replace(/(\d)(\d{3})$/, "$1,$2"); n++; } });
    /* a fence is never sold by the square foot, nor a move by the hour here: the whole job, with a from in front */
    if (k === "fence" || k === "move") (F.services || []).forEach(function (s) { var t = String((s.name || {}).en || s.name || ""), v = T.price.filter(function (p) { return p[0] === t; })[0]; if (v && /sq|ft|foot|feet|pie|hour|hr|hora|mile/i.test(JSON.stringify(s.price || ""))) { s.price = "$" + String(v[1]).replace(/(\d)(\d{3})$/, "$1,$2"); s.from = true; n++; } });
    /* the picture for "window" is a window cleaner's tool: an impact window company keeps its name in plain letters, the candle is right above it */
    if (k === "pane" && F.sample === true) F.wordmark = false;
    /* "Ask us about full bottle" says nothing: the line of that job goes in, or none */
    (F.services || []).forEach(function (s) { var x = s.text || s.note; if (!/^\s*(ask us about|contact us (for|about))\b/i.test(String((x && x.en) || x || ""))) return; var t = String((s.name || {}).en || s.name || ""), v = T.sv.filter(function (q) { return q[0].test(t); })[0]; delete s.note; s.text = v ? pair(pick(v[2])) : { en: "", es: "" }; n++; });
    /* windows and doors are sold with a from in front: the size decides */
    if (k === "pane") (F.services || []).forEach(function (s) { s.from = true; });
    /* a sample never asks more for the kid than for the grown up */
    if (k === "chair" && F.sample === true) { var by = function (n) { return (F.services || []).filter(function (s) { return ((s.name || {}).en || s.name) === n; })[0]; }, num = function (s) { return +(String(JSON.stringify(s && s.price || "")).match(/\d+/) || [0])[0]; }, kid = by("Kid's cut"), man = by("Haircut"); if (kid && man && num(kid) >= num(man)) kid.price = "$" + (num(man) > 26 ? 22 : Math.max(10, num(man) - 5)); }
    if ((F.process || []).length >= 3 || F.sample === true) { F.process = steps(k); if (F.sample === true && !F.story) F.story = {}; if (F.story) F.story.title = { en: "How it goes", es: "Cómo lo hacemos" }; n += 6; }
    /* parties are on weekends, and the questions say so */
    if (k === "pinata" && F.sample === true && F.business) F.business.hours = { en: "Mon to Sun, 8am to 7pm", es: "Lun a Dom, 8am a 7pm" };
    if (F.sample === true && !F.contact) F.contact = {}; if (F.contact) { F.contact.title = pair(pick(T.ask)); n++; } return n;
  }
  root.AnimatorSaid = { name: function (k) { return S[k] && S[k].names ? pick(S[k].names) : ""; }, has: function (k) { return !!S[k]; }, story: story, steps: steps, stock: stock, plain: plain, all: S };
})(window);
