export interface UpdateEntry {
  date: string;
  milestone?: boolean;
  title?: string;
  paragraphs: string[];
}

/** Changelog OzRo derivado del git log de rathena (17 ene 2026 – hoy). */
export const recentUpdates: UpdateEntry[] = [
  {
    date: '2 de enero de 2027',
    title: 'Jardín bajo Geffen',
    paragraphs: [
      'El jardín bajo la mazmorra de Geffen vuelve a estar abierto. En el tercer piso hay un portal: si llevas Nile Rose, te deja pasar. Si no, una extraña fuerza bloquea el paso.',
      'The Eye of Hellion es la quest de acceso. Al terminarla recibes Nile Rose. Durante esa quest, la cueva oculta de Geffen Field 09 sigue abriendo la cámara. Después, esa cueva sirve de atajo si llevas la rosa. En el jardín hay Wraith, Wind Ghost, Dryad, Flora y Hellion Revenant.',
    ],
  },
  {
    date: '2 de enero de 2027',
    title: 'Quests repetibles de EXP',
    paragraphs: [
      'Las quests repetibles se reubicaron junto a los mapas donde más aparecen sus monstruos. Hay encargos nuevos de Mandragora, Metaling, Siroma, Ice Titan y Magmaring. El tope de las repetibles queda en nivel 120.',
      'Casi todos los NPCs aceptan entregar ítems o cazar. Enciclopedia → Quests repetibles muestra el ítem y la cantidad que pide cada uno, el rango de nivel, la EXP y el mapa.',
      'Hay más Dokebi en el cuarto piso de la cueva de Payon, más Demon Pungus en el campo 04 de Einbroch y más Frilldora en el campo 17 de Morocc.',
    ],
  },
  {
    date: '2 de enero de 2027',
    title: 'Túnel hacia Logeson',
    paragraphs: [
      'En Veins Field 03, detrás de unos arbustos, hay un túnel estrecho hacia el Volcán de Thor. Las rocas lastiman al cruzarlo. Al salir quedas cerca de Logeson.',
    ],
  },
  {
    date: '1 de enero de 2027',
    title: 'Fragmentos Carmesí',
    paragraphs: [
      'Los Fragmentos Carmesí se pueden vender a NPCs por 5.000 zeny. Al romper armas Crimson con Marcus, cada arma tiene un 5% de chance de dar un fragmento extra.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Buying Store',
    paragraphs: [
      'Buying Store se aprende con puntos de skill. Pide Vending 1. Pueden aprenderla Merchant y Super Novice.',
      'Hugh, en el gremio de Alberta, vende Bulk Buyer Shop License a 200 zeny, hasta 50 por vez, solo a quien ya tenga la skill. Ya no la enseña ni cobra el registro. Cada vez que abras la tienda se gasta 1 licencia y 30 SP.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Call y Resurrect Homunculus',
    paragraphs: [
      'Call Homunculus vuelve a gastar 1 Seed of Life al llamar a un homúnculo que estaba en Rest. Crear uno nuevo sigue pidiendo 1 Embryo.',
      'Resurrect Homunculus pide 1 Embryo. Si el revive sale bien, se gasta; si falla, no se pierde. Cada nivel da 10% extra de chance de conservarlo, hasta 50% en nivel 5. Broncher, en el gremio de alquimistas, lo explica.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Retratos en NPCs custom',
    paragraphs: [
      'Sombrerero, Capataz de la mina, Marcus, Mirei, Lorenzo y Bartolomeo ahora muestran retrato al hablar. Los guardias del caso Crimson y el Oficial Breno usan los retratos de soldados del juego.',
      'Las fichas de Enciclopedia → NPCs personalizados y Quests personalizadas muestran esos retratos.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Efecto al tomar Limonada',
    paragraphs: [
      'Al tomar Limonada aparece el mismo efecto de recuperación de SP que al tomar un Lemon.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Más huevos en Ant Hell',
    paragraphs: [
      'En el primer piso de Ant Hell hay más nidos de Ant Egg, sobre todo al norte.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Kafras al aeropuerto',
    paragraphs: [
      'Las Kafras de Juno pueden llevarte al aeropuerto por 800 zeny.',
      'Las Kafras de Lighthalzen vuelven a guardar y a teletransportar. El destino es el aeropuerto, también por 800 zeny.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Tablón de Rachel',
    paragraphs: [
      'El tablón de Rachel 100–120 ahora cuenta Desert Wolf, y el de 120–140 cuenta Echio. Antes pedían variantes que no aparecen en esos mapas, así que la caza no avanzaba.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Mejor elemento en mapas',
    paragraphs: [
      'En Enciclopedia → Mapas, cada mapa muestra el mejor elemento contra los monstruos que aparecen ahí, y el ranking del resto.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Skills al resetear',
    paragraphs: [
      'Después de resetear habilidades, los puntos vuelven a respetar la clase en la que se ganaron. Primero hay que gastar los de primera en ese árbol, después los de segunda, y recién entonces se abre el de tercera. Los prerrequisitos siguen aplicando.',
      'La misma regla aplica si cambias de job con puntos sin gastar.',
    ],
  },
  {
    date: '31 de diciembre de 2026',
    title: 'Mina de Einbech',
    paragraphs: [
      'La galería profunda de Einbech se abre a las 07:00, 13:00 y 21:00, hora del servidor, durante 45 minutos. El Capataz de la mina deja bajar mientras las vetas están abiertas.',
      'La tarjeta de evento de la home incluye esta ventana entre los eventos recurrentes.',
    ],
  },
  {
    date: '30 de diciembre de 2026',
    title: 'Ramas en Niflheim y vetas en Einbech',
    paragraphs: [
      'En Niflheim, el Custodio de ramas sella Bloody Branch. Primero pide 3 Almas de MVP. Después, 2 Elder Branch, 50 Dead Branch, 10 Animal Gore y 1 moneda de oro.',
      'En Einbech, el Capataz abre la galería profunda a las 07:00, 13:00 y 21:00, hora del servidor, durante 45 minutos. El Fundidor de vetas refina lo que sale de la piedra y puede forjar HD Oridecon y HD Elunium. Fichas en Enciclopedia → NPCs personalizados y Quests personalizadas.',
    ],
  },
  {
    date: '29 de diciembre de 2026',
    title: 'Limonada en Comodo',
    paragraphs: [
      'Lorenzo prepara Limonada en Comodo con 2 Lemon, 1 Empty Bottle y 10 zeny. Recupera 25 ~ 35 SP y pesa 2. Para empezar pide una Caja de Azúcar, que vende Bartolomeo en el puerto de Alberta por 15.000 zeny y alcanza para 1.000 limonadas.',
      'Mirei ahora también pide una Caja de Azúcar para su pastel de fresas, y Grape Juice baja a peso 2. Fichas en Enciclopedia → NPCs personalizados y Quests personalizadas.',
    ],
  },
  {
    date: '29 de diciembre de 2026',
    title: 'El caso de las armas Crimson',
    paragraphs: [
      'Nueva quest de investigación desde nivel 70. Los guardias de las ciudades te dirán dónde empezar.',
      'Al completarla se desbloquean tres servicios para armas Crimson: romperlas a cambio de Fragmentos Carmesí, cambiar su elemento y encantarlas. Fichas en Enciclopedia → NPCs personalizados y Quests personalizadas.',
    ],
  },
  {
    date: '28 de diciembre de 2026',
    title: 'Vuelven los estilistas de ciudad',
    paragraphs: [
      'Los salones de Alberta, Prontera, Lighthalzen, Lasagna, Rachel y Juno vuelven a atender. El peinado cuesta 50.000 zeny, el color de pelo 100.000 zeny y el color de ropa pide 1 Scarlet Dyestuffs.',
      'La ventana oficial sigue con los colores de siempre. Vesper queda fuera por ahora. Rossa, en Lighthalzen, fabrica tintes si ya aprendiste la receta con Dullihan.',
    ],
  },
  {
    date: '28 de diciembre de 2026',
    title: 'Más colores en Vesper',
    paragraphs: [
      'Vesper ahora ofrece 16 colores de ropa y 16 de pelo para todos los jobs, incluidos Doram y los estilos de montura.',
      'Los peinados siguen iguales. El cambio de look continúa sin costo.',
    ],
  },
  {
    date: '28 de diciembre de 2026',
    title: 'Sombreros de Othman',
    paragraphs: [
      'Reformulamos todos los sombreros que entrega Othman.',
    ],
  },
  {
    date: '28 de diciembre de 2026',
    title: 'Tienda de cash renovada',
    paragraphs: [
      'Actualizamos, mejoramos y rebalanceamos la tienda de cash.',
    ],
  },
  {
    date: '26 de diciembre de 2026',
    title: 'Expendedoras de soda',
    paragraphs: [
      'Las máquinas de agua carbonatada ahora son expendedoras. Siguen vendiendo la Ultra-Low Carbonated Soda de la Sociedad de Monstruos a 20.000 zeny, y suman Vita500, Nestea Lemon, Lata Verde, Lata Azul, Bebida Energetica y Red Can.',
      'La Sociedad de Monstruos tiene ficha en Enciclopedia → NPCs personalizados. El detalle de examinadores sigue en su sección de caza.',
    ],
  },
  {
    date: '26 de diciembre de 2026',
    title: 'Fresas de Payon',
    paragraphs: [
      'Strawberry in Mouth ahora duplica la recuperación de Strawberry. El efecto se nota al llevarla en la boca: cada fresa cura el doble de SP.',
      'Othman puede sacar esa fresa entre los trofeos de 2 Monedas de Plata. En la aldea de arqueros de Payon, Mirei pide caza y mil fresas a cambio de un Strawberry Hat. Fichas en Enciclopedia → NPCs personalizados y Quests personalizadas.',
    ],
  },
  {
    date: '26 de diciembre de 2026',
    title: 'Búsqueda de objetos',
    paragraphs: [
      'El filtro “Ocultar sin drop natural” queda desactivado por defecto. Se puede activar desde las opciones de búsqueda.',
    ],
  },
  {
    date: '25 de diciembre de 2026',
    title: 'Mauro, seminarista en Prontera',
    paragraphs: [
      'A las puertas del santuario de Prontera, Mauro llena Empty Bottle con Holy Water. La ofrenda es de 1.000 zeny por botella, y puede bendecir hasta cien de una vez. Lo envió el padre Vomars como servicio a Rune-Midgarts.',
      'Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '25 de diciembre de 2026',
    title: 'Balance del Macaco',
    paragraphs: [
      'Macaco ahora toma entre 1 y todas las frutas del tipo que elige. A veces se lleva pocas y a veces casi todas. En algunos encuentros agarra de golpe todas tus Banana, Apple y Cacao.',
      'Si acepta el trueque, devuelve Strawberry, Grape o Lemon en una cantidad cercana al valor de lo que se llevó. Sigue habiendo un 10% de chance de que te tire excremento. Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '25 de diciembre de 2026',
    title: 'El Cambista de Cartas acepta cualquier carta',
    paragraphs: [
      'El Cambista de la Biblioteca de Juno ahora tasa cualquier carta. Las del archivo conservan su precio en tickets. Las demás que dropea algún monstruo usan la misma escala; las que no dropea nadie pagan 1 ticket.',
      'Si llevas más de 10 tipos distintos, no las revisa y te pide volver con menos. Al cerrar el trato se queda con todas las cartas del tipo elegido. Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '22 de diciembre de 2026',
    title: 'Santuario de Rachel',
    paragraphs: [
      'El templo de Rachel abre la quest del santuario con 10 donaciones. Antes pedía 10.000, un objetivo pensado para un servidor grande.',
      'Cada aporte de 50.000 zeny cuenta como 1, 100.000 como 2 y 150.000 como 3. Nemma indica cuántas faltan hasta completar la meta.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'EXP Eden según la dificultad de cada caza',
    paragraphs: [
      'Los rangos Eden que pagaban casi lo mismo por cualquier monstruo ahora varían con la dificultad. El centro de cada rango se queda cerca del pago que ya tenía: en 111–120 el centro sigue en 700.000 de EXP base. Matar Khalitzburg paga más que Naga, y Naga más que Owl Baron.',
      'El ajuste cubre 26–40, 56–70, 71–85, 86–90, 91–99, 100–110, 111–120, 121–130 y 131–140. Los rangos 11–25 y 41–55 ya variaban y se quedan igual. En 100–110 la Enciclopedia muestra la EXP base real del pedido (antes leía la EXP de job) y el nombre de cada caza coincide con el monstruo.',
      'Al entregar un pedido 100–110, la EXP de job también sale del pedido. Antes, con job level 6 o más, se pagaba la EXP de job baja. Los números nuevos están en Enciclopedia y en la calculadora de leveleo.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Calculadora de leveleo',
    paragraphs: [
      'En Enciclopedia → Calculadoras hay una calculadora de leveleo: pones tu nivel y te recomienda las 3 misiones de cada tipo que más porcentaje de tu barra de Base EXP dan en ese momento.',
      'Recorre los tablones bounty de todas las ciudades, las quests repetibles, los examinadores de la Sociedad de Monstruos y el tablón Eden de tu rango. Los valores de EXP de esas fichas ya coinciden con el ajuste suave de caza.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Ajuste suave de EXP en misiones de caza',
    paragraphs: [
      'Se corrigieron solo los huecos y picos más claros. El tablón Eden de nivel 26–40 pagaba 1.000 de EXP base en casi todas sus misiones; ahora las cazas dan 4.000, Thara Frog da 6.000, y las entregas y recolecciones del mismo rango también suben a 4.000.',
      'Pupa y Fabre pasan de 385 a 1.200 de EXP base. Demon Pungus baja de 250.266 a 151.300, al nivel de Zhu Po Long. En bounty, Marin y Grove bajan hacia el resto de su tablón, y el tablón 140–160 de Lasagna sube de 200.000 a 550.000.',
      'El resto de tablones, repetibles, Sociedad de Monstruos y rangos Eden queda igual. Los números nuevos están en Enciclopedia.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Luca, cambista de monedas en Alberta',
    paragraphs: [
      'El cambista del interior de Alberta ahora se llama Luca. Sigue cambiando monedas OzRo solo hacia abajo: 5 de plata por cada oro, 5 de bronce por cada plata, y 18.000 zeny por cada Moneda de Bronce.',
      'Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Horario de Einar el Carretero',
    paragraphs: [
      'Einar pasa por Alberta a las 09:00, 12:00, 15:00, 18:00 y 00:00, hora del servidor. Las monedas siguen cayendo durante 30 minutos en el campo del día.',
      'Se le ve una hora antes de cada ventana y una hora después. La ficha está en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Ludovico el Sepulturero',
    paragraphs: [
      'En Prontera, Ludovico puede crear bendiciones. También es generoso, y a veces entrega objetos útiles.',
      'Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Una misteriosa caja de madera',
    paragraphs: [
      'En Geffen apareció una misteriosa caja de madera. Nadie sabe lo que hace realmente.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Donato, cambista de monedas en Alberta',
    paragraphs: [
      'En el interior de Alberta, Donato cambia monedas OzRo solo hacia abajo. El cambio de plaza es diez: él da 5 de plata por cada oro y 5 de bronce por cada plata. Cada Moneda de Bronce sale a 18.000 zeny. Se pueden cambiar varias en el mismo trato.',
      'Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '20 de diciembre de 2026',
    title: 'Cash points en los tablones de bounty',
    paragraphs: [
      'Cada bounty completada paga de 1 a 10 cash points según tu nivel: 1 al inicio y 10 desde el nivel 175. Cobrar todas juntas suma esos puntos por cada misión del tablón.',
      'La tabla de Enciclopedia → Bounty Boards muestra los cash points del nivel que elijas.',
    ],
  },
  {
    date: '19 de diciembre de 2026',
    title: 'Guerra del Emperium suspendida',
    paragraphs: [
      'La Guerra del Emperium queda en pausa mientras el rey decide qué hacer con los castillos. El arranque automático de WoE FE, SE y TE ya no corre.',
      'En el castillo de Prontera, el Heraldo Real envía a las mazmorras de gremio por una Moneda de Bronce. Se elige zona y destino: primer piso, segundo piso o Salón del Abismo en Valkyrie, Britoniah, Baldur y Luina; también Arunafeltz, Schwarzwald, Gloria y Kafragaten. Ficha en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '19 de diciembre de 2026',
    title: 'Horario de Einar el Carretero',
    paragraphs: [
      'Einar pasa por Alberta a las 00:00, 09:00 y 12:00, hora del servidor. Las monedas siguen cayendo durante 30 minutos en el campo del día.',
      'Se le ve una hora antes de cada ventana y una hora después. La ficha está en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '19 de diciembre de 2026',
    title: 'Almacenamiento de aeropuerto',
    paragraphs: [
      'Lorenz viaja en las aeronaves y siempre pierde la maleta. Si se la encuentras en Einbroch, Juno o Lighthalzen y se la devuelves, te habla del depósito de las terminales y te da una llave.',
      'Ese almacenamiento es aparte del de Kafra. Renato, en el aeropuerto de Lighthalzen, prepara más llaves para clientes distinguidos. Fichas en Enciclopedia → NPCs personalizados y Misiones.',
    ],
  },
  {
    date: '18 de diciembre de 2026',
    title: 'Aldric, artes de oficio en Valhalla',
    paragraphs: [
      'En el Salón de Honor, Aldric pregunta por las artes de tu oficio. Si aciertas las tres preguntas, te enseña las skills de quest de tu clase.',
      'Si fallas, puedes volver a intentarlo. Las quests oficiales de esas skills siguen en el mundo. Ficha y ubicación en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '18 de diciembre de 2026',
    title: 'Manuales y álbumes en la Biblioteca de Juno',
    paragraphs: [
      'El Archivo de Manuales ahora vende manuales de 30 minutos: novato, combate y oficio, más cajas de 10. El manual de 300% y la caja de 100% ya no están en el mostrador.',
      'Los álbumes pasan a un segundo puesto, el Archivo de Álbumes: álbum viejo, álbumes por equipo, místico y sello dorado. Fichas y precios en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '18 de diciembre de 2026',
    title: 'Cambista de cartas en la Biblioteca de Juno',
    paragraphs: [
      'En la Biblioteca de la República hay dos puestos nuevos: el Cambista de Cartas tasa una carta del archivo y paga Tickets de Archivo; el Archivo de Manuales cambia esos tickets por manuales de combate, de oficio y Old Card Album.',
      'Solo acepta las cartas del Archivista. Los tickets quedan ligados al personaje. Fichas y ubicaciones en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '17 de diciembre de 2026',
    title: 'Warp Portal en fields',
    paragraphs: [
      'Ya se puede memorizar (/memo) la mayoría de fields como destino de Warp Portal.',
      'Siguen bloqueados los fields con MVP, los que tienen teletransporte deshabilitado y los marcados como nowarpto. En mapas noteleport tampoco se puede abrir el portal.',
    ],
  },
  {
    date: '17 de diciembre de 2026',
    title: 'Kafra Card: storage otra vez',
    paragraphs: [
      'Se corrigió un bug por el que la Kafra Card mostraba el cutin de la Kafra pero no abría el storage.',
    ],
  },
  {
    date: '11 de diciembre de 2026',
    title: 'Purga de mapas incompatibles con el cliente',
    paragraphs: [
      'Se retiraron del servidor los mapas cuyo formato de mundo el cliente 2019-06-05 no puede cargar (el mismo problema que hacía caer el cliente al entrar a ciertas zonas de episodios posteriores).',
      'Con ellos salieron warps, spawns, quests, instancias y NPCs que solo existían para ese contenido, más el Mercado Eden (paramk) y el cambio de job Spirit Handler. El objetivo es un mundo estable: todo lo que queda debe funcionar con el cliente actual.',
    ],
  },
  {
    date: '11 de diciembre de 2026',
    title: 'Rastreadores: contratos más duros',
    paragraphs: [
      'Los contratos de Liora suben de exigencia y de paga: más cupos, zeny en torno al millón, experiencia por encima de un bounty comparable y Monedas de Plata variables según lo sucio del trabajo.',
      'Entre un contrato y el siguiente hay que esperar; ella no detalla tiempos. Othman sigue canjeando plata por trofeos.',
    ],
  },
  {
    date: '10 de diciembre de 2026',
    title: 'Enciclopedia: Misiones y caza',
    paragraphs: [
      'Nueva sección Misiones y caza con Bounty Boards, quests repetibles, Sociedad de Monstruos y Grupo Eden.',
      'Grupo Eden documenta los tablones por rango (11–140) con objetivos y recompensas de EXP.',
    ],
  },
  {
    date: '10 de diciembre de 2026',
    title: 'Grupo Eden en español',
    paragraphs: [
      'Todo el Grupo Eden pasa a español: sede, misiones por rangos de nivel, tutorial y mercado Eden.',
    ],
  },
  {
    date: '10 de diciembre de 2026',
    title: 'Carteles de ciudad y dungeon en español',
    paragraphs: [
      'Los carteles de dungeon (Adventurer Boards) y los tablones informativos de ciudad pasan a español: reseñas por piso, menús y notas.',
      'Se actualizaron nombres de mazmorras y las cantidades de monstruos por spawn; se retiró la búsqueda de información de monstruos del cartel.',
    ],
  },
  {
    date: '10 de diciembre de 2026',
    title: 'Liora y Othman: rastreadores de Midgard',
    paragraphs: [
      'Nuevos NPCs itinerantes: Liora ofrece contratos de caza a cambio de zeny y Monedas de Plata; Othman canjea esas monedas por sombreros y trofeos de ruta.',
      'Rotan juntos por Prontera, Izlude, Geffen, Payon, Morocc, Alberta y Al De Baran. Detalles y listado de trofeos en Enciclopedia → NPCs personalizados.',
    ],
  },
  {
    date: '10 de diciembre de 2026',
    title: 'Próximo evento en la home',
    paragraphs: [
      'La tarjeta de estado del servidor muestra el próximo evento recurrente: Einar el Carretero, con ventanas diarias a las 15:00 y 19:00 (hora del servidor) y aviso cuando está en curso.',
    ],
  },
  {
    date: '10 de diciembre de 2026',
    title: 'Quest Forja de Volundr',
    paragraphs: [
      'Nueva quest personalizada: Forja de Volundr. Sigrid (Geffen), Logeson (Volcán de Thor) y Kael (isla frente a Alberta) abren el camino a las Bendiciones del Herrero, con cutins de diálogo.',
      'Al completar la cadena, Sigrid forja Blacksmith Blessing a cambio de dos Monedas de Bronce. La entrada de lore está en Enciclopedia → Quests personalizadas.',
    ],
  },

  {
    date: '9 de diciembre de 2026',
    title: 'Maretta: pociones por encargo en Aldebaran',
    paragraphs: [
      'Nueva auxiliar del gremio de alquimistas en Aldebaran: Maretta prepara Red, Yellow, White y Blue Potion si le llevas los materiales y un fee bajo. Incluido su cutin de diálogo.',
      'Trabaja por intentos con la misma fórmula del gremio (60% de éxito): resuelve el lote en silencio y al final muestra un solo efecto de Pharmacy según si salió más de la mitad bien.',
    ],
  },
  {
    date: '9 de diciembre de 2026',
    title: 'Balanceo de consumibles',
    paragraphs: [
      'Se ajustó el drop de algunos consumibles demasiado generosos en zonas y instancias concretas.',
    ],
  },
  {
    date: '9 de diciembre de 2026',
    title: 'Sociedad de Monstruos de Juno',
    paragraphs: [
      'Los NPCs de la Sociedad de Monstruos de Juno pasan a español.',
      'Se rediseñaron los viajes: en las ciudades solo lore y reclutamiento hacia la sede; desde Juno, teletransporte a los examinadores a cambio de 1 Blue Gemstone y 10.000 zeny; en los examinadores, 1 soda para iniciar el diario, 3 para acelerarlo, y regreso gratis a Juno.',
    ],
  },
  {
    date: '9 de diciembre de 2026',
    title: 'NPCs OzRo en español',
    paragraphs: [
      'Se tradujeron al español nombres visibles y destinos de warps de NPCs custom OzRo: tablones de recompensas, warps Kafra, archivista de cartas y títulos de quests repetibles.',
    ],
  },
  {
    date: '8 de diciembre de 2026',
    title: 'Tiendas vacías corregidas',
    paragraphs: [
      'Se solucionó un bug por el que varias tiendas (máquinas de soda, flechas y munición) abrían la ventana vacía y no dejaban comprar.',
    ],
  },
  {
    date: '5 de diciembre de 2026',
    title: 'Retratos para NPCs custom',
    paragraphs: [
      'Los NPCs personalizados empiezan a tener retrato propio: ilustración de diálogo en el juego y en la ficha de detalles de la Enciclopedia.',
      'Los primeros en estrenarlo son Garrett el Recolector y el Banquero de Rune-Midgard; el resto se irá sumando.',
    ],
  },
  {
    date: '4 de diciembre de 2026',
    title: 'Garrett: más chatarra y mejor trato',
    paragraphs: [
      'Garrett el Recolector suma 274 objetos nuevos a su catálogo de compra (cerca de 470 tipos de chatarra) y amplía los encargos posibles.',
      'Se rehizo su interacción: mesa corta del día por cuenta, regateo ocasional, presupuesto diario variable y diálogos más vivos. El encargo sigue aparte del cupo de compras.',
    ],
  },
  {
    date: '4 de diciembre de 2026',
    milestone: true,
    title: 'Simulador de mercado: modelo final de tasación',
    paragraphs: [
      'Se cierra el trabajo de meses sobre adquisición, escasez y liquidez: el Simulador de mercado de la Enciclopedia pasa a usar el modelo definitivo de tasación para cerca de 2.500 objetos con ruta fiable.',
      'Cada objeto tasable muestra una tasación media de compra y un tiempo esperado de venta (horas, días, semanas o meses), derivados del esfuerzo mínimo de obtención y de la escasez estructural del farmeo. Los objetos sin fuente fiable quedan sin tasar.',
      'La calculadora de farmeo se mantiene aparte, centrada en venta a NPC, zeny por kill/hora, acceso y dificultad para planear rutas estándar.',
    ],
  },
  {
    date: '23 de noviembre de 2026',
    title: 'Storage a 800 items',
    paragraphs: [
      'Se aumentó la capacidad del storage a 800 items.',
    ],
  },
  {
    date: '22 de noviembre de 2026',
    title: 'Cartas de monstruos normales a 50x',
    paragraphs: [
      'Cartas de monstruos normales: 50x (antes 10x). Las de jefe y de MVP siguen en 100x.',
      'En Renewal la base no es 0.01% para todas. La mayoría de las cartas de campo sale de 0.01%, un grupo chico de 0.10% y las de inicio (Poring, Drops, Lunatic, Fabre, Picky, Chonchon, Hornet, Thief Bug) de 0.20%. Con 10x, la base mayoritaria quedaba en 0.10%. A 50x pasa a 0.50%; las bases de 0.10% y 0.20% quedan en 5% y 10%.',
    ],
  },
  {
    date: '21 de noviembre de 2026',
    title: 'Cliente: archivos faltantes reconstruidos',
    paragraphs: [
      'Se inventarió el cliente activo frente al servidor y se reconstruyeron en el parche recursos que faltaban: sprites y sonidos de monstruos, NPCs nuevos y referencias de identidad necesarias para mostrarlos.',
      'El objetivo es un cliente más estable al spawnear contenido reciente, sin errores de sprite o sonido por archivos ausentes.',
    ],
  },
  {
    date: '20 de noviembre de 2026',
    title: 'Battlegrounds y PvP desactivados',
    paragraphs: [
      'Se desactivaron Battlegrounds y el PvP abierto: con tan pocos jugadores no tienen sentido como contenido fijo.',
      'El combate entre jugadores volverá más adelante en forma de eventos automáticos, no como salas permanentes.',
    ],
  },
  {
    date: '20 de noviembre de 2026',
    title: 'Más estilos para Vesper',
    paragraphs: [
      'Vesper admite más colores de ropa según las paletas reales del cliente.',
      'Se retiraron recursos de stylist que no se usaban y eran incompatibles con el cliente.',
    ],
  },

  {
    date: '19 de noviembre de 2026',
    title: 'Simulador de mercado: experimento inicial',
    paragraphs: [
      'Se empieza a experimentar con un Simulador de mercado en la Enciclopedia para estimar precio, liquidez y tiempo de venta de los objetos.',
      'Por ahora se simula solo el item base: precio inmediato, precio justo, precio paciente, probabilidad de venta en 7/30/90 días y curva precio/tiempo.',
    ],
  },
  {
    date: '18 de noviembre de 2026',
    title: 'Enciclopedia: NPCs y tasas reales del servidor',
    paragraphs: [
      'Se regeneró el inventario de NPCs desde los scripts activos: 17.757 NPCs en 777 mapas, con 160 NPCs custom de OzRo marcados con la insignia OzRo.',
      'Cada NPC de tienda o barter ahora guarda su inventario: precios, stock y objetos requeridos para intercambios, visible desde NPCs por mapa.',
      'Las fichas de monstruos aplican las tasas reales del servidor: el doble de HP para mobs normales y MVPs, y los multiplicadores de drop por tipo de monstruo y de objeto que ya usaba la base de datos.',
      'Los jefes y MVPs que invocan criaturas muestran su lista de invocaciones tanto en la ficha del monstruo como en el radar de MVPs.',
    ],
  },
  {
    date: '18 de noviembre de 2026',
    title: 'Limpieza de NPCs obsoletos y fuera de alcance',
    paragraphs: [
      'Se desactivaron NPCs e instancias de contenido posterior al episodio 17.1: Hidden Garden, Lost Farm, Twilight Garden y Water Garden, más las instancias de la Ep18 (Maze of Oz, Thor Gunsu Base, Villa of Deception, Villa of High Priest y Wolves) y el encantador de la 17.2.',
      'También se retiraron los barter de la Ep18 y los cofres de logros, cuya función ya estaba desactivada.',
      'Se desactivaron los servicios de teleport obsoletos de Kafra, Zonda y el Representante del Airship, reemplazados por los warps personalizados.',
    ],
  },
  {
    date: '18 de noviembre de 2026',
    title: 'Limpieza del menú principal del cliente',
    paragraphs: [
      'Se quitaron del menú principal los iconos de Descripción de atajos (el teclado), Battlegrounds, Tip, Cash Shop, Asistencia, Logros y REC/Repetición.',
    ],
  },
  {
    date: '18 de noviembre de 2026',
    title: 'Corregido el bloqueo al cancelar diálogos de NPC',
    paragraphs: [
      'Cancelar un menú de NPC con Esc/X ya no deja al personaje bloqueado ni obliga a reloguear.',
      'Los diálogos de selección ahora cierran y liberan el estado del NPC de inmediato.',
    ],
  },
  {
    date: '18 de noviembre de 2026',
    title: 'Banco del menú retirado y Banquero en las ciudades',
    paragraphs: [
      'Se desactivó el acceso al banco desde el menú.',
      'El servicio ahora se abre hablando con el Banquero de Rune-Midgard en las principales ciudades.',
    ],
  },
  {
    date: '17 de noviembre de 2026',
    title: 'Retirados los iconos de las cabezas de los NPCs',
    paragraphs: [
      'Se quitaron los iconos que aparecían sobre las cabezas de los NPCs para dejar el mapa más limpio.',
    ],
  },
  {
    date: '17 de noviembre de 2026',
    title: 'RoDex deshabilitado en dungeons e instancias',
    paragraphs: [
      'RoDex ya no está disponible en dungeons ni instancias. El correo sigue funcionando en ciudades y campos.',
      'Al intentar abrirlo en una zona bloqueada, el cliente muestra un mensaje genérico y no permite operar el correo.',
    ],
  },
  {
    date: '17 de noviembre de 2026',
    title: 'Navegación desactivada',
    paragraphs: [
      'Se eliminó la navegación del cliente: el botón de la ventana básica, la ventana del world map y los iconos del minimapa ya no abren ni generan rutas.',
      'Las flechas de ruta desaparecieron; la exploración vuelve a ser manual.',
    ],
  },
  {
    date: '17 de noviembre de 2026',
    title: 'Login limpio y parches empaquetados',
    paragraphs: [
      'El login quedó solo con usuario, contraseña, Save ID y el botón Login. Se ocultaron el selector de tipo de cuenta y los botones inferiores de registro.',
      'El fondo del login se corrigió para quitar el desplegable vacío que quedaba en la imagen.',
      'Los parches del cliente ahora se empaquetan en tres GRFs: UI (fondo de login), mapas y fixes (clientinfo/etcinfo). gefenia.grf queda aparte. El exe actualizado incluye navegación y login.',
    ],
  },
  {
    date: '17 de noviembre de 2026',
    title: 'Warps personalizados por ciudad',
    paragraphs: [
      'El nuevo servicio de warp reemplaza la antigua votación: cada ciudad tiene un NPC con teleport y otro que informa qué corporación quedó a cargo.',
      'Cada viaje cuesta 4.000 zeny y 1 Blue Gemstone. Los destinos incluyen dungeons y entradas de las ciudades principales.',
    ],
  },
  {
    date: '17 de noviembre de 2026',
    title: 'Endless Tower diaria',
    paragraphs: [
      'El acceso a Endless Tower pasa de semanal a diario: el cooldown de la instancia ahora es de 20 horas.',
      'El reingreso a una torre ya generada mantiene su límite de 4 horas.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Correcciones de scripts y balance',
    paragraphs: [
      'Se corrigió la cancelación de menús y selects en NPCs e instancias: al cancelar, el script se cierra correctamente.',
      'Se deshabilitaron mobs, drops y scripts no utilizados que podían romper el juego.',
      'Se ampliaron los diálogos de Garrett y del estilista.',
      'Se quitó la reducción de daño de los MVPs: ahora reciben daño completo.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Almas, ecos y Sueños Tejidos',
    paragraphs: [
      'El Guardián de Almas reemplaza al Cronista de Cacerías: lee los fragmentos que dejan las grandes bestias en los cazadores y los cristaliza en Almas de MVP.',
      'La Tejedora de Ecos abre Sueños Tejidos. El líder paga Almas y catalizadores; cada miembro de la party habla con ella para entrar.',
      'Mientras el sueño siga abierto se puede reingresar. Al caer el eco o terminar el tiempo, todos despiertan junto a la Tejedora.',
      'Las cacerías dentro del sueño no suman fragmentos al Guardián. El sistema no muestra tiers: solo los costos en Almas y los objetos.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Garrett: ofertas diarias y contratos',
    paragraphs: [
      'Garrett ahora trabaja por cuenta: cinco ofertas diarias con precio unitario y un cap total de 500.000 zeny por cuenta y por día.',
      'Además de las ofertas, se puede aceptar una misión diaria de 6 horas entre tres contratos: común, poco común y raro. El pago de la misión queda fuera del cap diario.',
      'Mientras hay una misión activa, Garrett no compra chatarra: solo informa el tiempo restante y el progreso. La misión se puede cancelar; si se cancela o falla, no habrá otra hasta el día siguiente, pero las ofertas vuelven a quedar abiertas.',
      'Si ya tienes la cantidad pedida en el inventario, Garrett cierra el contrato y paga al instante. Los ítems muy raros quedan fuera del pool normal y se reservan para eventos o misiones especiales.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Tablones de bounty reubicados',
    paragraphs: [
      'Se movieron y alinearon varios tablones de bounty para que no se superpongan con edificios, warps o caminos. Las recompensas y los rangos de nivel no cambian.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Enciclopedia reorganizada',
    paragraphs: [
      'Información ahora reúne solo las especificaciones del servidor y los sistemas personalizados. Los NPCs y las quests custom se movieron a la Enciclopedia.',
      'La Enciclopedia tiene su propio sidebar: NPCs personalizados, Quests personalizadas, Episodios y NPCs por mapa.',
      'Los NPCs custom tienen ficha con sprite, descripción, servicios y ubicaciones. Garrett el Recolector tiene una página completa; los demás están agrupados por comercio, soporte y lore.',
      'Las Quests personalizadas incluyen los Bounty Boards y la tabla de las 18 quests repetibles con nivel, mapa, monstruo y recompensas.',
      'Bounty Boards: nuevo selector por rango de nivel que muestra todos los tableros de ese rango con su ciudad, además del selector por ciudad.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Radar de MVPs',
    paragraphs: [
      'Nueva sección Radar de MVPs con los 74 MVPs del servidor: sprites, mapa, nivel, rango de respawn y estado de caza.',
      'Resumen de vivos, derrotados, probables y sin registro. Filtros por nombre, mapa, estado y nivel; orden por próximo respawn, nivel, nombre o respawn más corto.',
      'Cada MVP muestra ventana estimada y probabilidad de estar vivo cuando corresponde. El radar se actualiza automáticamente cada 30 segundos.',
      'El historial comienza con las nuevas muertes registradas en mvplog; los MVPs sin datos recientes siguen visibles con su respawn base.',
    ],
  },
  {
    date: '16 de noviembre de 2026',
    title: 'Ajuste de cartas y tasas reales de drop en la web',
    paragraphs: [
      'Cartas de monstruos normales: 10x (antes 100x). Las cartas de jefe y de MVP quedan en 100x. El resto de tasas (common 5x, healing 10x, usable 10x, equipment 15x) no cambia.',
      'La ficha de cada monstruo y de cada objeto ahora aplica los multiplicadores reales del servidor al porcentaje de drop, en lugar de mostrar la tasa base de la base de datos.',
      'Pendiente: selector de penalización de drop por diferencia de nivel en la web.',
    ],
  },
  {
    date: '15 de noviembre de 2026',
    title: 'Base de datos de spawns y mapas',
    paragraphs: [
      'Nueva base de datos de aparición de monstruos generada desde los scripts activos del servidor: 3.867 puntos de spawn en 410 mapas y 1.384 monstruos distintos.',
      'La ficha de cada monstruo muestra sus mapas de aparición, coordenadas, cantidad, tiempo de respawn y si el spawn es aleatorio, de jefe o de instancia.',
      'La ficha de cada objeto muestra qué monstruos lo dropean y el porcentaje de drop, con enlaces directos a los mapas donde aparecen esos monstruos.',
      'Nuevos filtros activos por defecto: se ocultan los monstruos sin spawn (salvo que se incluyan instancias) y los objetos sin drop natural. Se pueden desactivar desde las opciones de búsqueda.',
      'Nueva sección Mapas: selector por mapa, vista esquemática del terreno, puntos de spawn, leyenda de jefe/instancia y listado de monstruos con sus cantidades.',
      'Las vistas de mapa se generan desde el map_cache del servidor; el mapa mundial interactivo queda como siguiente fase.',
    ],
  },
  {
    date: '14 de noviembre de 2026',
    title: 'Cierre de jornada: Ep17.1 y bases para lo que viene',
    paragraphs: [
      'Cliente y protocolo: PACKETVER 20190605 (Ragexe 2019-06-05), Episodio 17.1 rev. 2019-06-05 y nivel máximo 175/60.',
      'Bounty Boards: nueva sección con selector de ciudad (13 ciudades, 32 tableros); FAKE_ANGEL y MINI_DEMON reactivados en Geffen con su EXP.',
      'Quests y mapas: Episode 17.2/18 deshabilitados; Novice Academy deshabilitada; Warlock, Mechanic y Sura desbloqueados con clones de sus mapas base (job3_war01, jupe_core, job_sword1).',
      'Enciclopedia: lista cronológica de episodios hasta 17.1 con enlaces a la wiki, base para documentar la línea principal.',
      'Encoding: NPCs normalizados a Latin-1 y limpieza de mensajes de sistema del cliente que no aplican al server.',
      'Próximo: documentar quests principales (scraping + IA + validación contra scripts), traducir NPCs al español, job master, completar assets de mapas faltantes (new_*), validar instancias y reemplazar enlaces de wiki por páginas propias.',
    ],
  },
  {
    date: '14 de noviembre de 2026',
    paragraphs: [
      'Nueva sección Enciclopedia: directorio de NPCs con mapa, coordenadas, función, quests y sprite.',
      'La página carga solo el mapa seleccionado y los sprites visibles, para mantener el sitio ligero.',
      'El sitio y la API ahora se sirven desde un único servidor en ro.ozkr.net.',
    ],
  },
  {
    date: '9 de julio de 2026',
    paragraphs: [
      'Soporte de acentos en español para los diálogos de NPCs: el servidor y los scripts custom usan codificación Western (ISO-8859-1), de modo que tildes, eñes y signos de puntuación se muestran correctamente en el cliente.',
      'Inicio del proyecto de traducción del juego al español, con la colaboración del jugador Kioto25mr. La primera fase cubre los NPCs custom activos de OzRo.',
      'Port y activacion de cuatro NPCs OzRo de la fase 1: Sabio de los Elementos, Ludovico el Sepulturero, Kessinger (Vinculador de Almas) y Garrett el Recolector.',
      'Sabio de los Elementos: imbuicion elemental al arma (Fuego, Viento, Hielo, Tierra) por 15.000 zeny y piedra; duracion aproximada de 30 minutos. Ubicaciones en Izlude, Prontera, Morocc y Geffen.',
      'Kessinger: Soul Link de pago (20.000 zeny, ~20 minutos) para jobs compatibles, incluyendo clases renewal (Genetic, Creator, etc.). Varias ciudades.',
      'Ludovico el Sepulturero (Prontera): muertes del personaje y contador global de caidas en el reino.',
      'Garrett el Recolector (Geffen): sustituye al Trasher de la era Hercules; compra dos tipos de chatarra al dia a buen precio, con limite de gasto diario. Sistema de reputacion por personaje.',
      'Correcciones: Kaz el Cronista (dialogos y ventanas de texto), endow elemental (ya no aplica Stone Curse), soul link con espiritus renewal y status correcto en rAthena.',
      'Web: pagina de informacion alineada con la configuracion del servidor (rates, drops, mecanicas); seccion de descargas con patch OzRo, Vodoo y DLLs opcionales.',
    ],
  },
  {
    date: '6 de julio de 2026',
    paragraphs: [
      'Se añadieron los documentos de diseño OzRo (visión, configuración del servidor e inventario de NPCs) como referencia interna del proyecto.',
      'La web y la API se alinearon con la configuración real del servidor en rAthena: rates, restricciones y listado de NPCs activos.',
    ],
  },
  {
    date: '20 de enero de 2026',
    paragraphs: [
      'Se activó Kaz el Cronista, con lore básico y conteo de jugadores en línea.',
      'Nuevas quests repetibles de EXP para 17 monstruos distintos.',
      'Port de Card Collector y Card Remover: archivo de cartas por cuenta y extracción de cartas de equipamiento.',
      'Skill personalizada AM_CALLHOMUN para invocar al homúnculo con requisitos de ítems.',
    ],
  },
  {
    date: '19 de enero de 2026',
    paragraphs: [
      'Sophie (Canje Puntos ↔ Zeny) y la Canalizadora Mística (reset de stats/skills con gema y zeny) quedaron operativas, con diálogos en español.',
      'Tablones de caza (Bounty Boards) en 14 ciudades y barter extendido habilitado.',
      'Macaco refinado: intercambio de bananas y cacao por frutas aleatorias, con diálogos y lógica mejorados.',
      'Stylist con menú ampliado y confirmaciones; ajustes de batalla (HP de monstruos al 200%, penalización por diferencia de nivel en EXP y drops).',
      'Comandos informativos @info y @commands para el grupo Player; autoloot de mercenario y homúnculo; sugerencias de atcommands activadas.',
      'Entrada custom de Drainliar en mob_db, plantillas de import y ajustes menores en drops y quest_db.',
    ],
  },
  {
    date: '18 de enero de 2026',
    milestone: true,
    title: 'Migración de motor: Hercules → rAthena',
    paragraphs: [
      'El servidor migra de Hercules a rAthena (Renewal ep. 14.3). Se reorganizaron los scripts custom en scripts_custom.conf y las personalizaciones en conf/import/.',
      'NPCs portados en esta fase: Healer (Blessing Priestess Angela), Stylist y Macaco, adaptados a la sintaxis y APIs de rAthena.',
      'Varios NPCs custom de la era Hercules aún no están portados y no están disponibles en el servidor: Ox Hunter (Ushi), Ox Merchant (Kuma), MVP Tracker, Crimson Weapons Enchanter, Card Trader y otros listados en el inventario de NPCs. Se irán recuperando o reformulando sobre rAthena.',
    ],
  },
];

/** Historial anterior al cambio de motor (Hercules). */
export const legacyUpdates: UpdateEntry[] = [
  {
    date: '25 de enero de 2025',
    paragraphs: [
      'Mejoras en la quest de armas Crimson: costos, diálogos y ubicación de NPCs. Corrección del bug del Trasher que cambiaba ítems tras reconectar. Balance del Macaco.',
    ],
  },
  {
    date: '22 de enero de 2025',
    paragraphs: [
      'Canalizadora Mística: reinicio de mapas y mobs de Star Gladiator. Corrección de IDs de minerales enriquecidos en Cash Shop.',
    ],
  },
  {
    date: '21 de enero de 2025',
    paragraphs: [
      'Actualización del Gambler, eliminación de tickets +11 del Refine Master y correcciones en comandos GM y Cash Shop.',
    ],
  },
  {
    date: '19 de enero de 2025',
    paragraphs: [
      'Quest de armas Crimson, mejoras en varios NPCs y límite de gasto diario de 1M zeny en el Trasher.',
    ],
  },
  {
    date: '18 de enero de 2025',
    paragraphs: [
      'NPC Trasher (compra ítems misceláneos hasta 10× su valor) y ajustes de rates de EXP y drops.',
    ],
  },
  {
    date: '13 de enero de 2025',
    paragraphs: [
      'Autoloot para todos los jugadores, ajustes en NPCs custom y configuración IP del servidor.',
    ],
  },
  {
    date: 'de 2021 a 2025',
    paragraphs: [
      'Período de inactividad del proyecto. Retomado en 2025 con nuevas mecánicas y balance sobre Hercules.',
    ],
  },
  {
    date: '22 de junio de 2021',
    paragraphs: [
      'Ajustes al sistema de apuestas y nuevo NPC Monke (apostador de consumibles).',
    ],
  },
  {
    date: '19 de junio de 2021',
    paragraphs: [
      'Mejoras en misiones de caza, nuevos sombreros, buffs de Soul Linker y +10% daño a MVP con aura verde.',
    ],
  },
  {
    date: '16 de junio de 2021',
    paragraphs: [
      'Primeros NPCs personalizados, misiones repetibles de EXP y comandos de jugador.',
    ],
  },
  {
    date: '21 de junio de 2021 — Inicio del servidor',
    paragraphs: [
      'Servidor privado offline para un grupo reducido: balance justo, sin economía inflada, cada NPC pensado para juego en familia o LAN.',
    ],
  },
];
