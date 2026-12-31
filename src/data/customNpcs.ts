export interface InvocationCostGroup {
  souls: number;
  mvps: { name: string; keys: string[] }[];
}

export interface InvocationRandomCost {
  groupSouls: number;
  souls: number;
  coins: number;
}

export interface CustomNpcQuestLink {
  id: string;
  title: string;
}

export interface CustomNpcItemRef {
  id: number;
  name: string;
}

/** Loot / gacha pools shown as icon grids in the NPC modal. */
export interface CustomNpcItemGroup {
  id: string;
  title: string;
  blurb?: string;
  items: CustomNpcItemRef[];
  /** Optional color tone for a light visual grouping. */
  tone?: 'pool-1' | 'pool-2' | 'pool-3' | 'pool-4' | 'pool-5' | 'pool-6';
}

export interface CustomNpcPortrait {
  name: string;
  sprite: string;
}

export interface CustomNpc {
  id: string;
  name: string;
  role: string;
  sprite: string;
  /** Varias caras en una sola tarjeta, cuando el servicio lo dan varios NPCs. */
  portraits?: CustomNpcPortrait[];
  /** Dialogue cutin (`/assets/npcs/cutins/…`). */
  cutin?: string;
  summary: string;
  description: string[];
  services: string[];
  locations: string[];
  /** Lore quest this NPC belongs to (encyclopedia story entry). */
  quest?: CustomNpcQuestLink;
  itemGroups?: CustomNpcItemGroup[];
  invocationCosts?: InvocationCostGroup[];
  invocationRandomCosts?: InvocationRandomCost[];
  featured?: boolean;
}

export interface CustomNpcGroup {
  id: string;
  title: string;
  description: string;
  npcs: CustomNpc[];
}

/** Sprite key for the GRF atlas (numeric id or stem); resolved via resolveNpcSprite. */
const sprite = (key: string) => key;

export const customNpcGroups: CustomNpcGroup[] = [
  {
    id: 'commerce',
    title: 'Comercio y colección',
    description:
      'Comerciantes y coleccionistas: compran chatarra, venden gemas, cambian puntos y monedas, llevan el archivo de cartas y canjean tickets en Juno.',
    npcs: [
      {
        id: 'banker',
        name: 'Banquero de Rune-Midgard',
        role: 'Banco oficial',
        sprite: sprite('109'),
        cutin: '/assets/npcs/cutins/ozro_banker.webp',
        summary:
          'Abre y consulta tu cuenta bancaria en las principales ciudades de Rune-Midgard.',
        description: [
          'El Banco de Rune-Midgard nació en la era de los héroes, cuando los gremios necesitaban un lugar seguro para guardar el botín de las cruzadas y el zeny de sus expediciones.',
          'Sus sucursales se reconocen por el sello de la cámara de comercio. Cualquier aventurero puede abrir una cuenta que lo acompaña entre personajes y ciudades.',
          'Los banqueros no preguntan por el origen del zeny: solo llevan la contabilidad, protegen el depósito y desean que el camino de vuelta sea próspero.',
        ],
        services: [
          'Abrir cuenta bancaria',
          'Depositar y retirar zeny',
          'Consultar el saldo de la cuenta',
          'Servicio disponible en las principales ciudades',
        ],
        locations: [
          'Prontera (160, 320)',
          'Izlude (135, 140)',
          'Geffen (128, 62)',
          'Payon (175, 110)',
          'Alberta (120, 60)',
          'Aldebaran (150, 119)',
          'Yuno (145, 190)',
          'Lighthalzen (170, 100)',
          'Einbroch (235, 205)',
          'Comodo (202, 150)',
          'Morocc (163, 97)',
        ],
      },
      {
        id: 'garrett',
        name: 'Garrett el Recolector',
        role: 'Recolector de Geffen',
        sprite: sprite('1_M_SIGN1'),
        cutin: '/assets/npcs/cutins/ozro_garrett.webp',
        summary:
          'Compra lo que otros tiran y ofrece contratos a quienes saben encontrar valor en lo que nadie mira.',
        description: [
          'Garrett creció entre los desechos de Geffen. Antes de que los aventureros lo conocieran, ya sabía distinguir un montón de basura de una oportunidad: una pieza oxidada, una tela raída o un fragmento que nadie miraba dos veces.',
          'Con los años convirtió ese olfato en un negocio. Recorre la ciudad con su carreta y su libreta, convencido de que nada está realmente perdido mientras alguien sepa dónde buscar.',
          'Para los aventureros, Garrett es la primera parada de la economía de OzRo. Compra lo que sobra, paga por lo que otros descartan y ofrece contratos a quienes no temen ensuciarse las manos.',
          'No pregunta de dónde salió lo que le traes. Solo mira la cantidad, sonríe y hace su oferta. Su lista cambia cada día: lo que hoy le interesa, mañana puede no importarle.',
          'Detrás de su tono socarrón hay un hombre que conoce el valor de las cosas pequeñas. En un mundo obsesionado con héroes y dragones, Garrett sigue creyendo que la basura de un hombre es el tesoro de otro.',
        ],
        services: [
          'Mesa corta de chatarra del día (2–6 ítems)',
          'Regateo ocasional que cambia el precio del día',
          'Encargo diario con tiempo límite, aparte del presupuesto de compra',
          'Presupuesto diario compartido por la cuenta',
          'Paga en zeny y monedas OzRo',
        ],
        locations: ['Geffen (143, 70)'],
        featured: true,
      },
      {
        id: 'einar',
        name: 'Einar el Carretero',
        role: 'Carretero de paso',
        sprite: sprite('85'),
        summary:
          'Aparece en Alberta alrededor de las 09:00, las 12:00, las 15:00, las 18:00 y las 00:00. Si se le perdieron monedas en el camino, puede decirte por dónde pasó.',
        description: [
          'Einar recorre Rune-Midgard con una carreta que siempre parece a punto de desarmarse. Llega a Alberta, revisa la mercancía, se queja del eje… y a veces admite que se le escaparon monedas en la ruta del día.',
          'No está todo el día en la plaza: se le ve una hora antes de cada ventana, durante media hora de “pérdidas” y una hora después lamentando lo tarde que ya es. El resto del tiempo, la carreta ya no está.',
          'Quien pregunte a tiempo puede saber cerca de qué campo pasó. Las monedas no las reclama: serán del primero que las encuentre entre los monstruos del camino.',
        ],
        services: [
          'Ventanas diarias a las 09:00, 12:00, 15:00, 18:00 y 00:00 (30 minutos)',
          'Indica el campo por el que pasó ese día',
          'Drops por kill en ese campo: Bronce 10%, Plata 2%, Oro 0.5%',
        ],
        locations: [
          'Alberta (37, 240) — solo alrededor de las ventanas',
          'Carreta rota (38, 243)',
        ],
        featured: true,
      },
      {
        id: 'sophie',
        name: 'Sophie',
        role: 'Cambista de puntos',
        sprite: sprite('4_F_KHELLY'),
        summary: 'Convierte zeny en cash points y cash points en zeny.',
        description: [
          'Sophie mantiene el puente entre el zeny del juego y los puntos de cash. La tasa es fija: 20.000 zeny por punto.',
          'Los puntos se guardan en la cuenta, así que el saldo está disponible para cualquier personaje.',
        ],
        services: [
          'Zeny → cash points',
          'Cash points → zeny',
          'Tasa fija de 20.000 zeny por punto',
        ],
        locations: ['Prontera (147, 159)', 'Geffen (97, 72)'],
      },
      {
        id: 'luca',
        name: 'Luca',
        role: 'Cambista de monedas',
        sprite: sprite('1_M_04'),
        summary:
          'En el interior de Alberta cambia monedas OzRo solo hacia abajo. El cambio de plaza es diez; él paga cinco.',
        description: [
          'Luca atiende un mostrador en el interior de Alberta. Cambia monedas OzRo, y solo en un sentido: de oro a plata, de plata a bronce, y de bronce a zeny.',
          'El cambio de plaza sería diez piezas por cada moneda. Luca paga cinco. Una Moneda de Bronce la cambia por 18.000 zeny.',
          'Puedes cambiar varias monedas en el mismo trato. No deshace el cambio.',
        ],
        services: [
          '1 Moneda de Oro → 5 Monedas de Plata',
          '1 Moneda de Plata → 5 Monedas de Bronce',
          '1 Moneda de Bronce → 18.000 zeny',
          'Varias monedas por trato, solo hacia abajo',
        ],
        locations: ['Alberta interior, alberta_in (19, 17)'],
        itemGroups: [
          {
            id: 'ozro-coins',
            title: 'Monedas OzRo',
            blurb: 'Luca baja el valor de estas monedas. No las cambia en sentido contrario.',
            items: [
              { id: 35002, name: 'Moneda de Oro OzRo' },
              { id: 35003, name: 'Moneda de Plata OzRo' },
              { id: 35004, name: 'Moneda de Bronce OzRo' },
            ],
          },
        ],
      },
      {
        id: 'card-collector',
        name: 'Card Collector',
        role: 'Archivo de cartas',
        sprite: sprite('4_F_ALCHE'),
        summary:
          'Registra tus cartas por cuenta y muestra el progreso de la colección.',
        description: [
          'La Iniciativa de Archivo Arcano documenta las cartas que vas encontrando. Al registrarlas, el progreso queda guardado en la cuenta y no se pierde al cambiar de personaje.',
          'El archivo separa las cartas por categorías, muestra el porcentaje completado, permite explorar la colección y lista las cartas que todavía faltan.',
        ],
        services: [
          'Registrar cartas del inventario',
          'Progreso general y por categoría',
          'Explorar la colección',
          'Lista de cartas faltantes',
        ],
        locations: ['Geffen (158, 40)', 'Prontera (123, 98)'],
      },
      {
        id: 'card-exchanger',
        name: 'Cambista de Cartas',
        role: 'Canje de cartas por tickets',
        sprite: sprite('4_M_SAGE_C'),
        summary:
          'En la Biblioteca de la República tasa cartas y paga Tickets de Archivo.',
        description: [
          'En un rincón de la Biblioteca de Juno, un erudito revisa cartas como quien hojea un catálogo. Acepta cualquier carta.',
          'Si traes más de 10 tipos distintos, no las revisa y te pide volver con menos.',
          'Mira un tipo de carta, murmura algo y hace una oferta en tickets. Al cerrar el trato se queda con todas las de ese tipo. A veces acepta subir un poco; si el trato se tuerce, cierra el puesto y no quiere saber nada por un rato.',
          'Los tickets no se cambian entre aventureros. Sirven para los mostradores de al lado: uno de manuales y otro de álbumes.',
        ],
        services: [
          'Acepta cualquier carta',
          'Revisa hasta 10 tipos distintos por visita',
          'Paga Tickets de Archivo según la carta',
          'Las cartas comunes rinden poco; las raras y las de jefes, más',
          'Se puede pedir un poco más, con riesgo de que se niegue a seguir',
        ],
        locations: ['Biblioteca de Juno, yuno_in04 (48, 67)'],
      },
      {
        id: 'archive-manuals',
        name: 'Archivo de Manuales',
        role: 'Canje de tickets',
        sprite: sprite('4_M_SAGE_A'),
        summary:
          'Detrás del mostrador de la biblioteca cambia Tickets de Archivo por manuales de 30 minutos.',
        description: [
          'El encargado del archivo no compra cartas: solo acepta los tickets que entrega el cambista.',
          'En el mostrador hay manuales de combate y de oficio de 30 minutos, incluido uno de novato para personajes hasta nivel 40. Los álbumes se canjean en el puesto de al lado.',
        ],
        services: [
          'Manual de Novato — 5 tickets',
          'Manual de Combate 25% — 10 tickets',
          'Manual de Combate 50% — 25 tickets',
          'Manual de Combate 100% — 63 tickets',
          'Manual de Oficio 25% — 12 tickets',
          'Manual de Oficio 50% — 30 tickets',
          'Manual de Oficio 100% — 75 tickets',
          'Caja de 10 Manuales de Combate 25% — 92 tickets',
          'Caja de 10 Manuales de Combate 50% — 230 tickets',
          'Caja de 10 Manuales de Oficio 25% — 110 tickets',
          'Caja de 10 Manuales de Oficio 50% — 276 tickets',
        ],
        locations: ['Biblioteca de Juno, yuno_in04 (34, 67)'],
        itemGroups: [
          {
            id: 'archive-shop',
            title: 'Mostrador',
            blurb: 'Manuales de 30 minutos que se canjean con Tickets de Archivo.',
            items: [
              { id: 35006, name: 'Ticket de Archivo' },
              { id: 7803, name: 'Manual de Novato' },
              { id: 14532, name: 'Manual de Combate 25%' },
              { id: 12208, name: 'Manual de Combate 50%' },
              { id: 35007, name: 'Manual de Combate 100%' },
              { id: 14606, name: 'Manual de Oficio 25%' },
              { id: 14592, name: 'Manual de Oficio 50%' },
              { id: 35008, name: 'Manual de Oficio 100%' },
              { id: 13695, name: 'Caja de Manuales de Combate 25%' },
              { id: 12900, name: 'Caja de Manuales de Combate 50%' },
              { id: 16863, name: 'Caja de Manuales de Oficio 25%' },
              { id: 13990, name: 'Caja de Manuales de Oficio 50%' },
            ],
          },
        ],
      },
      {
        id: 'archive-albums',
        name: 'Archivo de Álbumes',
        role: 'Canje de tickets',
        sprite: sprite('4_M_SAGE_A'),
        summary:
          'En el mostrador de al lado cambia Tickets de Archivo por álbumes de cartas.',
        description: [
          'Este puesto no tasa cartas: solo acepta los tickets del cambista.',
          'Hay un álbum viejo de cartas al azar, álbumes por tipo de equipo, un álbum místico y el sello dorado.',
        ],
        services: [
          'Álbum de Cartas Viejo — 50 tickets',
          'Álbumes de cartas por equipo — 75 tickets',
          'Álbum de Cartas Místico — 200 tickets',
          'Sello de Carta Dorado — 2000 tickets',
        ],
        locations: ['Biblioteca de Juno, yuno_in04 (36, 67)'],
        itemGroups: [
          {
            id: 'archive-album-shop',
            title: 'Mostrador',
            blurb: 'Álbumes que se canjean con Tickets de Archivo.',
            items: [
              { id: 35006, name: 'Ticket de Archivo' },
              { id: 616, name: 'Álbum de Cartas Viejo' },
              { id: 12690, name: 'Álbum de Cartas de Cabeza' },
              { id: 12691, name: 'Álbum de Cartas de Armadura' },
              { id: 12692, name: 'Álbum de Cartas de Escudo' },
              { id: 12693, name: 'Álbum de Cartas de Capa' },
              { id: 12694, name: 'Álbum de Cartas de Calzado' },
              { id: 12695, name: 'Álbum de Cartas de Accesorio' },
              { id: 12698, name: 'Álbum de Cartas de Arma' },
              { id: 12246, name: 'Álbum de Cartas Místico' },
              { id: 22654, name: 'Sello de Carta Dorado' },
            ],
          },
        ],
      },
      {
        id: 'card-remover',
        name: 'Vieja Anciana',
        role: 'Removedora de cartas',
        sprite: sprite('78'),
        summary:
          'Separa las cartas de un equipo. El ritual de siempre puede fallar; el seguro no.',
        description: [
          'La Vieja Anciana puede extraer las cartas de un equipo. Cobra 200.000 zeny de base más 25.000 zeny por carta, y además pide una Migaja de Estrella y una Piedra Preciosa Amarilla.',
          'El ritual de siempre puede fallar. Si falla, puede destruir el equipo, las cartas o ambos; no hay reembolsos.',
          'También ofrece un ritual seguro que no falla. Además del zeny y los materiales, pide 2 Monedas de Oro OzRo.',
        ],
        services: [
          'Remover cartas de equipo',
          'Costo base de 200.000 zeny',
          '+25.000 zeny por cada carta',
          'Requiere Migaja de Estrella y Piedra Preciosa Amarilla',
          'Ritual de siempre: riesgo de destrucción total o parcial',
          'Ritual seguro: 2 Monedas de Oro OzRo, sin fallo',
        ],
        itemGroups: [
          {
            id: 'card-remover-gold',
            title: 'Ritual seguro',
            blurb: 'Además del zeny y los materiales, el ritual que no falla pide estas monedas.',
            items: [
              { id: 35002, name: 'Moneda de Oro OzRo' },
            ],
          },
        ],
        locations: ['Prontera, interior (28, 73)'],
      },
      {
        id: 'birthstone-merchant',
        name: 'Mercader de birthstones',
        role: 'Venta de gemas y birthstones',
        sprite: sprite('99'),
        summary:
          'Cambia Monedas de Bronce OzRo por las birthstones de la Canalizadora Mística y por las gemas del joyero.',
        description: [
          'Los puestos de Morocc, las ruinas de Morocc y Lighthalzen reúnen las gemas que la Canalizadora Mística acepta como birthstones y el resto del catálogo del joyero: 1carat Diamond, Amber y Diamond Ring.',
          'La gema que pide el reset cambia según la cantidad de recanalizaciones del personaje. El pago es solo en Monedas de Bronce OzRo.',
        ],
        services: [
          'Birthstones de la Canalizadora Mística — 1 Moneda de Bronce',
          'Gemas de hasta 10.000 zeny — 1 Moneda de Bronce',
          'Amber y Diamond Ring — 5 Monedas de Bronce',
          'Pago en Monedas de Bronce OzRo',
        ],
        locations: [
          'Morocc (154, 55)',
          'Morocc (166, 54)',
          'Ruinas de Morocc, moc_ruins (110, 105)',
          'Ruinas de Morocc, moc_ruins (52, 85)',
          'Lighthalzen, lhz_in02 (105, 21)',
        ],
        itemGroups: [
          {
            id: 'birthstone-gems-1',
            title: '1 Moneda de Bronce',
            blurb: 'Birthstones y gemas del catálogo del joyero.',
            items: [
              { id: 718, name: 'Garnet' },
              { id: 719, name: 'Amethyst' },
              { id: 720, name: 'Aquamarine' },
              { id: 721, name: 'Emerald' },
              { id: 722, name: 'Pearl' },
              { id: 723, name: 'Ruby' },
              { id: 724, name: 'Cursed Ruby' },
              { id: 725, name: 'Sardonyx' },
              { id: 726, name: 'Sapphire' },
              { id: 727, name: 'Opal' },
              { id: 728, name: 'Topaz' },
              { id: 729, name: 'Zircon' },
              { id: 730, name: '1carat Diamond' },
            ],
          },
          {
            id: 'birthstone-gems-5',
            title: '5 Monedas de Bronce',
            blurb: 'Amber y Diamond Ring.',
            items: [
              { id: 1000321, name: 'Amber' },
              { id: 2613, name: 'Diamond Ring' },
            ],
          },
        ],
      },
      {
        id: 'maretta',
        name: 'Maretta',
        role: 'Aprendiz de alquimia',
        sprite: sprite('749'),
        cutin: '/assets/npcs/cutins/ozro_maretta.webp',
        summary:
          'Aprendiz del gremio de Aldebaran: prepara pociones con tus materiales mientras perfecciona su técnica.',
        description: [
          'Maretta entró al Gremio de Alquimistas de Aldebaran con más entusiasmo que pulso. Todavía no confía del todo en sus manos, así que cada mezcla es un ensayo: a veces la fórmula cuaja, a veces se echa a perder.',
          'Para ganar práctica —y un poco de fee— ofrece sus servicios al público. Tú pones hierbas, frascos y Medicine Bowl; ella pone el fuego, el nervio y la fórmula del gremio.',
          'No promete milagros. Promete intentos. Y si sale bien, te llevas Red, Yellow, White o Blue Potion.',
        ],
        services: [
          'Elaboración de Red, Yellow, White y Blue Potion',
          'Materiales del gremio + Medicine Bowl',
          'Fee bajo por intento (10z / 50z / 150z / 400z)',
          '60% de éxito por intento',
          'Hasta 50 intentos seguidos por encargo',
        ],
        locations: ['Aldebaran (133, 234)'],
      },
      {
        id: 'lorenzo',
        name: 'Lorenzo',
        role: 'Vendedor de limonada',
        sprite: sprite('4_M_CASMAN1'),
        cutin: '/assets/npcs/cutins/ozro_lorenzo.webp',
        summary:
          'En Comodo prepara Limonada con tus limones, siempre que le traigas azúcar de Alberta.',
        description: [
          'Lorenzo presume de preparar la mejor limonada de la costa, pero en Comodo no consigue buen azúcar.',
          'Si le llevas una Caja de Azúcar de Bartolomeo, empieza a preparar Limonada. Cada caja le alcanza para 1.000, y cuando se acaba pide otra.',
        ],
        services: [
          '2 Lemon + 1 Empty Bottle + 10 zeny → 1 Limonada',
          'Limonada: 25 ~ 35 SP, peso 2',
          'Hasta 100 limonadas por tanda',
          '1 Caja de Azúcar por cada 1.000 limonadas',
        ],
        locations: ['Comodo (166, 291)'],
        quest: { id: 'limonada-comodo', title: 'Azúcar para la limonada' },
        itemGroups: [
          {
            id: 'lorenzo-limonada',
            title: 'Limonada',
            items: [{ id: 35017, name: 'Limonada' }],
          },
        ],
      },
      {
        id: 'bartolomeo',
        name: 'Bartolomeo',
        role: 'Marinero del azúcar',
        sprite: sprite('4_M_SEAMAN'),
        cutin: '/assets/npcs/cutins/ozro_bartolomeo.webp',
        summary:
          'Trae azúcar de islas lejanas y la vende por cajas en el puerto de Alberta.',
        description: [
          'Bartolomeo pasa semanas en alta mar para traer azúcar de unas islas donde la caña crece más alta que un hombre.',
          'No vende al por menor: solo cajas enteras, de una en una. Lorenzo y Mirei la necesitan para sus recetas.',
        ],
        services: [
          'Caja de Azúcar por 15.000 zeny',
          'Una caja por compra',
        ],
        locations: ['Alberta (185, 81) — puerto'],
        quest: { id: 'limonada-comodo', title: 'Azúcar para la limonada' },
        itemGroups: [
          {
            id: 'bartolomeo-azucar',
            title: 'Mercancía',
            items: [{ id: 35018, name: 'Caja de Azúcar' }],
          },
        ],
      },
      {
        id: 'orc-archer',
        name: 'Orc Archer',
        role: 'Vendedor de Steel Arrow',
        sprite: sprite('1189'),
        summary:
          'Vende Steel Arrow si llevas el Orc Archer Bow equipado. Si no, gruñe.',
        description: [
          'Con el Orc Archer Bow equipado vende Steel Arrow.',
          'Si no, solo gruñe.',
        ],
        services: [
          'Venta de Steel Arrow',
        ],
        locations: ['gef_fild10 (69, 353)'],
      },
    ],
  },
  {
    id: 'rastreadores',
    title: 'Rastreadores de Midgard',
    description:
      'Una cazadora de plagas y un mercader de trofeos que trabajan fuera del radar. Cambian de ciudad cada día.',
    npcs: [
      {
        id: 'liora',
        name: 'Liora',
        role: 'Cazadora de plagas',
        sprite: sprite('ozro_liora'),
        cutin: '/assets/npcs/cutins/ozro_liora.webp',
        summary:
          'Contratos de caza por zeny, experiencia y a veces Monedas de Plata. No firma con cualquiera… ni se queda mucho tiempo en el mismo mapa.',
        description: [
          'Liora limpia rutas y granjas de alimañas por contrato. Cobra porque le conviene, no porque el reino lo pida.',
          'Quien busca medallas o himnos se equivoca de sombra: ella paga en monedas y espera resultados, no discursos.',
          'Viaja con su socio mercader. Si un día no la encuentras en una ciudad, prueba otra: el puesto se mueve.',
        ],
        services: [
          'Contratos de caza de plagas (un trabajo a la vez)',
          'Pago en zeny, EXP y a veces Monedas de Plata',
          'Puesto itinerante por las ciudades principales',
        ],
        locations: [
          'Prontera (202, 247)',
          'Izlude (137, 127)',
          'Geffen (95, 178)',
          'Payon (228, 182)',
          'Morocc (236, 150)',
          'Alberta (117, 160)',
          'Al De Baran (182, 170)',
          'Un puesto activo por día (junto a Othman)',
        ],
        quest: { id: 'rastreadores', title: 'Rastreadores de Midgard' },
        featured: true,
      },
      {
        id: 'othman',
        name: 'Othman',
        role: 'Mercader de trofeos',
        sprite: sprite('ozro_othman'),
        cutin: '/assets/npcs/cutins/ozro_othman.webp',
        summary:
          'Cambia Monedas de Plata por sombreros y rarezas de ruta. Cuanto más arriesgas, más raro puede salir el trofeo.',
        description: [
          'Othman vende lo que el camino deja… y a veces lo que la gente no quiere admitir que necesita. Trabaja a la sombra de Liora: ella caza, él limpia el rastro y las deudas.',
          'Sus “trofeos de campaña” se pagan solo con Monedas de Plata. Tú eliges cuánto arriesgar; él no promete el sombrero que imaginas, solo una tirada del montón correspondiente.',
          'Cada montón es una tirada distinta. Lo que sale de uno no sale del otro.',
        ],
        services: [
          'Gacha de sombreros a cambio de Monedas de Plata',
          'Mismo puesto itinerante que Liora',
        ],
        itemGroups: [
          {
            id: 'othman-pool-1',
            title: 'Montón de feria',
            blurb: 'Lo que se ve en ferias y caminos.',
            tone: 'pool-1',
            items: [
              { id: 5315, name: 'Observer' },
              { id: 5815, name: 'Classic Hat' },
              { id: 18716, name: 'Strawberry in Mouth' },
              { id: 5403, name: 'Fish in Mouth' },
              { id: 5871, name: 'Picky Egg Shell' },
            ],
          },
          {
            id: 'othman-pool-2',
            title: 'Montón de ruta',
            blurb: 'Piezas simples para el camino.',
            tone: 'pool-2',
            items: [
              { id: 2285, name: 'Apple of Archer' },
              { id: 5557, name: 'Wild Rose Hat' },
              { id: 18663, name: 'Sunglasses Baseball Hat' },
              { id: 18749, name: 'Majoruros Horn' },
              { id: 5478, name: 'Classic Hat' },
              { id: 18546, name: 'Sweetheart Gum of Mouth' },
              { id: 5416, name: 'Beer Hat' },
              { id: 19031, name: 'Fallen Angel Blessing' },
              { id: 5396, name: 'Jasper Crest' },
              { id: 5356, name: 'Festival Pumpkin Hat' },
              { id: 18555, name: 'Dragon General Helm' },
            ],
          },
          {
            id: 'othman-pool-3',
            title: 'Montón de oficio',
            blurb: 'Sombreros que ya pesan un poco más.',
            tone: 'pool-3',
            items: [
              { id: 5409, name: 'Purple Cowboy Hat' },
              { id: 18612, name: 'White Musang Hat' },
              { id: 18613, name: 'Black Musang Hat' },
              { id: 5210, name: 'Flapping Angel Wings' },
              { id: 5312, name: "Ayothaya King's Hat" },
              { id: 5388, name: 'Snake Head' },
              { id: 5182, name: 'Puppy Hat' },
              { id: 5359, name: "Captain's Hat" },
              { id: 5741, name: 'Eternal Egg Skin Hat' },
              { id: 5150, name: 'Joker Jester' },
              { id: 5679, name: 'Engineer Cap' },
              { id: 5222, name: 'Evolved Blue Fish' },
              { id: 5137, name: 'Alice Doll' },
              { id: 5476, name: 'Grand Peco Headdress' },
            ],
          },
          {
            id: 'othman-pool-4',
            title: 'Montón de caza',
            blurb: 'Cuando el riesgo empieza a oler a campaña.',
            tone: 'pool-4',
            items: [
              { id: 5383, name: 'Hunting Cap' },
              { id: 5447, name: 'Frog Hat' },
              { id: 18841, name: 'Small Poring Band' },
              { id: 5978, name: 'Toy Syringe' },
              { id: 18600, name: 'Cat Ear Beret' },
              { id: 18534, name: 'Fancy Phantom Mask' },
            ],
          },
          {
            id: 'othman-pool-5',
            title: 'Montón de campaña',
            blurb: 'Trofeos de una campaña seria.',
            tone: 'pool-5',
            items: [
              { id: 5527, name: 'Lunatic Hat' },
              { id: 18508, name: 'Garuda Hat' },
              { id: 5654, name: 'Red Marching Hat' },
              { id: 5503, name: 'Rabbit Magic Hat' },
              { id: 5859, name: 'World Cup Hat of Honor' },
            ],
          },
          {
            id: 'othman-pool-6',
            title: 'Montón de marcha',
            blurb: 'Casi nadie lo ve dos veces.',
            tone: 'pool-6',
            items: [
              { id: 18522, name: 'Evil Marching Hat' },
              { id: 18601, name: 'Red Pom Band' },
              { id: 5506, name: 'Blue Pajamas Hat' },
              { id: 18656, name: "Witch's Pumpkin Hat" },
              { id: 19242, name: 'Cat Headdress' },
            ],
          },
        ],
        locations: [
          'Prontera (204, 247)',
          'Izlude (137, 124)',
          'Geffen (93, 177)',
          'Payon (229, 180)',
          'Morocc (238, 148)',
          'Alberta (119, 160)',
          'Al De Baran (184, 170)',
          'Un puesto activo por día (junto a Liora)',
        ],
        quest: { id: 'rastreadores', title: 'Rastreadores de Midgard' },
        featured: true,
      },
      {
        id: 'sombrerero',
        name: 'Sombrerero',
        role: 'Comprador de sombreros',
        sprite: sprite('4_EP18_MERCHANT'),
        cutin: '/assets/npcs/cutins/ozro_sombrerero.webp',
        summary:
          'En Alberta compra sombreros a cambio de Monedas de Bronce. Si llevas varios, elige uno al azar y tú decides si se lo vendes.',
        description: [
          'El Sombrerero vive en Alberta y habla casi solo de sombreros. Si llevas alguno de los que compra, te ofrece Monedas de Bronce por uno.',
          'Cuando llevas más de uno, él elige cuál quiere. Tú solo decides si se lo vendes o te lo quedas.',
        ],
        services: [
          'Compra sombreros por Monedas de Bronce',
          'Si hay varios, ofrece uno al azar',
        ],
        locations: ['Alberta (108, 168)'],
      },
    ],
  },
  {
    id: 'volundr',
    title: 'Forja de Volundr',
    description:
      'La cadena de Sigrid, Logeson y Kael: el pulso del herrero legendario, el ascua del diablillo y el taller del alquimista.',
    npcs: [
      {
        id: 'sigrid',
        name: 'Sigrid',
        role: 'Forjadora de Geffen',
        sprite: sprite('4_F_JOB_BLACKSMITH'),
        cutin: '/assets/npcs/cutins/ozro_sigrid.webp',
        summary:
          'Heredó el pulso de Volundr. Tras ayudarla, forja Bendiciones del Herrero a cambio de Monedas de Bronce.',
        description: [
          'Sigrid trabaja en el interior de Geffen con técnicas que aprendió de Volundr en una sola noche: no el rencor del príncipe herrero, sino el pulso.',
          'Para fabricar Bendiciones del Herrero necesita un ascua digna —en manos de Logeson, en el Volcán de Thor— y un taller de alquimista decente, el de Kael en la isla frente a Alberta.',
          'Cuando la cadena está completa, Sigrid forja Bendiciones por dos Monedas de Bronce cada una y puede hablar del mineral HD, el Enriched y la historia de Volundr.',
        ],
        services: [
          'Historia de Volundr',
          'Cadena del ascua y el taller',
          'Fabricación de Bendición del Herrero (2× Moneda de Bronce)',
          'Consejo sobre mineral HD y Enriched',
        ],
        locations: ['geffen_in (99, 164) — interior de la forja'],
        quest: { id: 'volundr', title: 'Forja de Volundr' },
        featured: true,
      },
      {
        id: 'logi',
        name: 'Logeson',
        role: 'Diablillo del Volcán de Thor',
        sprite: sprite('1837'),
        cutin: '/assets/npcs/cutins/ozro_logi.webp',
        summary:
          'Amigo gruñón de Volundr. Si demuestras conocer su historia, te entrega el ascua.',
        description: [
          'Logeson ronda el Volcán de Thor entre charcos de magma. Fue amigo de Volundr y no se fía de cualquiera que llegue en su nombre.',
          'Acepta una prueba de tres preguntas sobre el herrero legendario. Si aciertas, te da el ascua; si fallas, se enfurece y hay que esperar a que se calme.',
        ],
        services: [
          'Prueba sobre Volundr',
          'Entrega del ascua',
          'Si fallas, hay que esperar una hora a que se calme',
        ],
        locations: ['thor_v01 (49, 137)'],
        quest: { id: 'volundr', title: 'Forja de Volundr' },
      },
      {
        id: 'kael',
        name: 'Kael',
        role: 'Alquimista del naufragio',
        sprite: sprite('754'),
        cutin: '/assets/npcs/cutins/ozro_kael.webp',
        summary:
          'Investiga el Barco Hundido. A cambio de muestras, cede su taller para la forja de Sigrid.',
        description: [
          'Kael trabaja en la isla del tesoro frente a Alberta, concentrado en el naufragio y en los monstruos que lo habitan.',
          'Si ya tienes el ascua de Logeson, te pide 20 Huesos de Esqueleto y 10 Mucosas Pegajosas. Con eso, su taller queda disponible para Sigrid.',
        ],
        services: [
          'Encargo de muestras del naufragio',
          'Permiso para usar su taller',
        ],
        locations: ['alb2trea (94, 107) — isla frente a Alberta'],
        quest: { id: 'volundr', title: 'Forja de Volundr' },
      },
    ],
  },
  {
    id: 'crimson',
    title: 'Armas Crimson',
    description:
      'Marcus, Aldric y Tobias trabajan las armas Crimson, cada uno a su manera. Sus servicios se abren al terminar El caso de las armas Crimson.',
    npcs: [
      {
        id: 'marcus',
        name: 'Marcus',
        role: 'Herrero de las Crimson',
        sprite: sprite('2_M_OLDBLSMITH'),
        cutin: '/assets/npcs/cutins/ozro_marcus.webp',
        summary:
          'Rompe armas Crimson y entrega Fragmentos Carmesí.',
        description: [
          'Marcus forjó las armas Crimson. Hoy preferiría verlas desaparecer, así que rompe las que le traen.',
          'Solo acepta armas sin equipar, sin refinar y sin cartas ni encantamientos. Los Fragmentos Carmesí se pueden intercambiar entre jugadores.',
        ],
        services: [
          '1 Fragmento Carmesí por arma Crimson',
          '2 Fragmentos Carmesí por Crimson Bow',
        ],
        locations: ['hu_in01 (276, 238) — casa en Hugel'],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'aldric-crimson',
        name: 'Aldric',
        role: 'Mago de Geffen',
        sprite: sprite('1_M_WIZARD'),
        summary:
          'Cambia el elemento de un arma Crimson equipada, conservando refinado y cartas.',
        description: [
          'Aldric ayudó a Marcus a crear las armas Crimson y les dio su elemento. No comparte su deseo de destruirlas.',
          'Cada elemento pide además un material propio: Neutral 10 Topaz, Agua 30 Ice Cubic, Tierra 60 Dry Sand, Fuego 50 Burning Heart, Viento 40 Harpy Talon, Sagrado 100 Mystic Horn y Sombra 100 Little Evil Horn.',
        ],
        services: [
          'Elemento común: 10 Fragmentos Carmesí, 3 Oridecon y 50.000 zeny',
          'Sagrado o Sombra: 20 Fragmentos Carmesí, 6 Oridecon y 150.000 zeny',
        ],
        locations: ['gef_tower (52, 76) — segundo piso de la torre de Geffen'],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'tobias',
        name: 'Tobias',
        role: 'Aprendiz de Aldric',
        sprite: sprite('4_M_SAGE_C'),
        summary:
          'Encanta dos espacios ocultos de un arma Crimson equipada.',
        description: [
          'Tobias estudia las armas Crimson cerca de Dead Pit y cree que todavía pueden mejorar.',
          'El encantamiento es aleatorio: un stat de +1 a +4 o Fighting Spirit, Sharp o Spell de nivel 1 a 3. Crimson Rod, Crimson Two-Handed Staff y Crimson Bible reciben encantamientos mágicos; el resto, físicos.',
          'Cambiar un encantamiento puede dejar ese espacio vacío, y entonces hay que volver a abrirlo.',
        ],
        services: [
          'Primer encantamiento (+7): 50 Fragmentos Carmesí, 15 Oridecon, 20 1carat Diamond, 3 Almas de MVP y 500.000 zeny',
          'Cambiar el primero: 25 Fragmentos Carmesí, 5 Oridecon, 5 1carat Diamond y 500.000 zeny',
          'Segundo encantamiento (+9, con el primero abierto): 100 Fragmentos Carmesí, 15 Bradium, 100 Bloody Rune, 6 Almas de MVP y 1.500.000 zeny',
          'Cambiar el segundo: 50 Fragmentos Carmesí, 5 Bradium, 20 Bloody Rune y 1.500.000 zeny',
        ],
        locations: ['mjolnir_02 (72, 348) — cerca de Dead Pit'],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
    ],
  },
  {
    id: 'crimson-investigacion',
    title: 'Investigación Crimson',
    description:
      'El investigador que lleva el caso de las armas Crimson y los guardias de ciudad que ayudan con la investigación.',
    npcs: [
      {
        id: 'breno',
        name: 'Oficial Breno',
        role: 'Investigador de Alberta',
        sprite: sprite('8W_SOLDIER'),
        cutin: '/assets/npcs/cutins/prt_soldier.webp',
        summary:
          'Lleva el caso de las armas Crimson y es el punto de partida de la quest.',
        description: [
          'El Oficial Breno investiga los crímenes cometidos con armas Crimson desde la oficina de investigación de Alberta.',
          'Recuerda lo que falta por hacer, cuenta lo que sabe de los sospechosos de Alberta y recibe las pruebas.',
        ],
        services: [
          'Inicio de la quest desde nivel 70',
          'Recordatorio de los pasos pendientes',
          'Información sobre los sospechosos de Alberta',
          'Entrega de pruebas',
        ],
        locations: [
          'alberta_in2 (21, 135) — oficina de investigación',
          'Alberta (151, 56) — entrada de la oficina',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'guardia-prontera',
        name: 'Guardia de Prontera',
        role: 'Guardia de ciudad',
        sprite: sprite('8W_SOLDIER'),
        cutin: '/assets/npcs/cutins/prt_soldier.webp',
        summary:
          'Guardia de Prontera que comenta el caso de las armas Crimson.',
        description: [
          'Vigila en Prontera y remite a la oficina de investigación de Alberta a quien pregunta por las armas Crimson.',
        ],
        services: [
          'Indica dónde empieza la quest',
          'Información sobre los sospechosos de Prontera',
        ],
        locations: [
          'Prontera (146, 233)',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'guardia-izlude',
        name: 'Guardia de Izlude',
        role: 'Guardia de ciudad',
        sprite: sprite('8W_SOLDIER'),
        cutin: '/assets/npcs/cutins/prt_soldier.webp',
        summary:
          'Guardia de Izlude que comenta el caso de las armas Crimson.',
        description: [
          'Vigila en Izlude y remite a la oficina de investigación de Alberta a quien pregunta por las armas Crimson.',
        ],
        services: [
          'Indica dónde empieza la quest',
        ],
        locations: [
          'Izlude (147, 142)',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'guardia-geffen',
        name: 'Guardia de Geffen',
        role: 'Guardia de ciudad',
        sprite: sprite('4_M_GEF_SOLDIER'),
        cutin: '/assets/npcs/cutins/gef_soldier.webp',
        summary:
          'Guardia de Geffen que comenta el caso de las armas Crimson.',
        description: [
          'Vigila en Geffen y remite a la oficina de investigación de Alberta a quien pregunta por las armas Crimson.',
        ],
        services: [
          'Indica dónde empieza la quest',
          'Información sobre los sospechosos de Geffen',
        ],
        locations: [
          'Geffen (148, 126)',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'guardia-payon',
        name: 'Guardia de Payon',
        role: 'Guardia de ciudad',
        sprite: sprite('4_M_PAY_SOLDIER'),
        cutin: '/assets/npcs/cutins/pay_soldier.webp',
        summary:
          'Guardia de Payon que comenta el caso de las armas Crimson.',
        description: [
          'Vigila en Payon y remite a la oficina de investigación de Alberta a quien pregunta por las armas Crimson.',
        ],
        services: [
          'Indica dónde empieza la quest',
          'Información sobre los sospechosos de Payon',
        ],
        locations: [
          'Payon (157, 140)',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'guardia-morocc',
        name: 'Guardia de Morocc',
        role: 'Guardia de ciudad',
        sprite: sprite('4_M_MOC_SOLDIER'),
        cutin: '/assets/npcs/cutins/moc_soldier.webp',
        summary:
          'Guardia de Morocc que comenta el caso de las armas Crimson.',
        description: [
          'Vigila en Morocc y remite a la oficina de investigación de Alberta a quien pregunta por las armas Crimson.',
        ],
        services: [
          'Indica dónde empieza la quest',
          'Información sobre los sospechosos de Morocc',
        ],
        locations: [
          'Morocc (168, 72)',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'guardia-aldebaran',
        name: 'Guardia de Aldebaran',
        role: 'Guardia de ciudad',
        sprite: sprite('8W_SOLDIER'),
        cutin: '/assets/npcs/cutins/prt_soldier.webp',
        summary:
          'Guardia de Aldebaran que comenta el caso de las armas Crimson.',
        description: [
          'Vigila en Aldebaran y remite a la oficina de investigación de Alberta a quien pregunta por las armas Crimson.',
        ],
        services: [
          'Indica dónde empieza la quest',
          'Información sobre los sospechosos de Aldebaran',
        ],
        locations: [
          'Aldebaran (133, 106)',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
    ],
  },
  {
    id: 'crimson-sospechosos',
    title: 'Sospechosos del caso Crimson',
    description:
      'Las personas que pueden aparecer como sospechosas durante la investigación de las armas Crimson.',
    npcs: [
      {
        id: 'rashid',
        name: 'Rashid',
        role: 'Asesino de Morocc',
        sprite: sprite('4_M_JOB_ASSASSIN'),
        summary:
          'Antiguo asesino del gremio que ahora trabaja por su cuenta.',
        description: [
          'Antiguo asesino del gremio que ahora trabaja por su cuenta.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Morocc (105, 84) — suroeste de la ciudad',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'nadia',
        name: 'Nadia',
        role: 'Asesina de Morocc',
        sprite: sprite('4_F_JOB_ASSASSIN'),
        summary:
          'Asesina que se aloja en la posada de Morocc.',
        description: [
          'Asesina que se aloja en la posada de Morocc.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'morocc_in (42, 102) — posada de Morocc',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'gareth',
        name: 'Gareth',
        role: 'Ex caballero de Prontera',
        sprite: sprite('4_M_JOB_KNIGHT1'),
        summary:
          'Sirvió diez años en la caballería de Prontera.',
        description: [
          'Sirvió diez años en la caballería de Prontera.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Prontera (114, 190) — cerca de la posada del oeste',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'elora',
        name: 'Elora',
        role: 'Ex caballero de Prontera',
        sprite: sprite('4_F_JOB_KNIGHT'),
        summary:
          'Antigua caballero de Prontera.',
        description: [
          'Antigua caballero de Prontera.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Prontera (261, 193) — cerca de la salida este',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'anselmo',
        name: 'Anselmo',
        role: 'Sacerdote de Payon',
        sprite: sprite('4_M_MINISTER'),
        summary:
          'Sacerdote que todavía lleva el hábito, aunque ya casi no reza.',
        description: [
          'Sacerdote que todavía lleva el hábito, aunque ya casi no reza.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Payon (125, 230) — bajo un árbol al noroeste',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'clara',
        name: 'Clara',
        role: 'Ex sacerdotisa de Payon',
        sprite: sprite('1_F_PRIEST'),
        summary:
          'Antigua sacerdotisa que ahora disfruta de otros placeres.',
        description: [
          'Antigua sacerdotisa que ahora disfruta de otros placeres.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'payon_in01 (190, 36) — cocina de la posada de Payon',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'vico',
        name: 'Vico',
        role: 'Pícaro de Aldebaran',
        sprite: sprite('4_M_ROGUE'),
        summary:
          'Pícaro que hace encargos discretos.',
        description: [
          'Pícaro que hace encargos discretos.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Aldebaran (72, 68) — cerca del Gremio de Alquimistas',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'lira',
        name: 'Lira',
        role: 'Pícara de Aldebaran',
        sprite: sprite('4_F_ROGUE'),
        summary:
          'Pícara que vende información.',
        description: [
          'Pícara que vende información.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Aldebaran (191, 75) — cerca de la tienda',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'orwen',
        name: 'Orwen',
        role: 'Mago de Geffen',
        sprite: sprite('4_M_JOB_WIZARD'),
        summary:
          'Mago que enseña a quien quiera aprender.',
        description: [
          'Mago que enseña a quien quiera aprender.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Geffen (90, 135) — cerca de la tienda de armas',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'selene',
        name: 'Selene',
        role: 'Maga de Geffen',
        sprite: sprite('2_F_MAGICMASTER'),
        summary:
          'Maga que estudia lo que otros temen.',
        description: [
          'Maga que estudia lo que otros temen.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'geffen_in (80, 56) — posada de Geffen',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'bruno',
        name: 'Bruno',
        role: 'Herrero de Alberta',
        sprite: sprite('4_M_JOB_BLACKSMITH'),
        summary:
          'Herrero que vende armas a buen precio.',
        description: [
          'Herrero que vende armas a buen precio.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'Alberta (79, 32) — callejón suroeste',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
      {
        id: 'hilda',
        name: 'Hilda',
        role: 'Herrera de Alberta',
        sprite: sprite('4_F_JOB_BLACKSMITH'),
        summary:
          'Herrera que trabaja el metal desde niña.',
        description: [
          'Herrera que trabaja el metal desde niña.',
          'En el juego aparece como Persona Sospechosa.',
        ],
        services: [
          'Entrevista durante la investigación',
        ],
        locations: [
          'alberta_in (11, 179) — posada de Alberta',
        ],
        quest: { id: 'crimson-marcus', title: 'El caso de las armas Crimson' },
      },
    ],
  },
  {
    id: 'aeropuerto',
    title: 'Aeropuertos',
    description:
      'Un viajero que nunca se queda quieto y el cerrajero de Lighthalzen. Entre los dos, el depósito de las terminales.',
    npcs: [
      {
        id: 'lorenz',
        name: 'Lorenz',
        role: 'Viajero de las aeronaves',
        sprite: sprite('ozro_lorenz'),
        cutin: '/assets/npcs/cutins/ozro_lorenz.webp',
        summary:
          'Siempre pierde la maleta. Si se la devuelves, te habla del almacenamiento de los aeropuertos.',
        description: [
          'Lorenz viaja tanto que ya no sabe en qué vuelo dejó la maleta. No se retira: un rato está en alguna aeronave, y luego desaparece para reaparecer en otro asiento o en el otro vuelo.',
          'Lo importante no lo lleva en el equipaje de mano. Lo deja en el depósito de las terminales, porque sabe que lo encontrará al llegar.',
          'Quien le devuelve la maleta oye esa costumbre por primera vez, y se lleva una de sus llaves para comprobarlo.',
        ],
        services: [
          'Encargo de la maleta perdida',
          'Explica el almacenamiento de las terminales',
          'Entrega una llave al devolverle el equipaje',
        ],
        locations: [
          'Aeronave de Einbroch (airplane)',
          'Aeronave internacional (airplane_01)',
          'Cambia de asiento y de vuelo',
        ],
        quest: { id: 'maleta-lorenz', title: 'La maleta de Lorenz' },
        featured: true,
      },
      {
        id: 'renato',
        name: 'Renato',
        role: 'Cerrajero de Lighthalzen',
        sprite: sprite('ozro_cerrajero'),
        cutin: '/assets/npcs/cutins/ozro_cerrajero.webp',
        summary:
          'Siempre está en el aeropuerto de Lighthalzen. Prepara llaves del depósito solo para clientes distinguidos.',
        description: [
          'Renato trabaja junto a los muelles de Lighthalzen, con herramientas de cerrajero y poca paciencia para los curiosos.',
          'No atiende a cualquiera: el depósito de las terminales es cosa de quien ya demostró ser de fiar, o de quien insiste hasta que él decide hacer una excepción.',
          'Si perdiste la llave de Lorenz, o necesitas otra, este es el mostrador.',
        ],
        services: [
          'Llaves del almacenamiento de aeropuerto',
          'Atiende solo a clientes distinguidos',
        ],
        locations: ['Aeropuerto de Lighthalzen (120, 43)'],
        quest: { id: 'maleta-lorenz', title: 'La maleta de Lorenz' },
      },
    ],
  },
  {
    id: 'support',
    title: 'Soporte y utilidades',
    description:
      'Servicios de curación, agua bendita, apariencia, reset, endow, soul link, artes de oficio, ranuras y warp para el día a día.',
    npcs: [
      {
        id: 'mauro',
        name: 'Mauro',
        role: 'Seminarista',
        sprite: sprite('ozro_mauro'),
        cutin: '/assets/npcs/cutins/ozro_mauro.webp',
        summary:
          'A las puertas del santuario de Prontera llena Empty Bottle con Holy Water. Lo envió el padre Vomars.',
        description: [
          'Mauro es seminarista de la iglesia. El padre Vomars lo mandó a Prontera, a las puertas del santuario, como servicio a quien vive o viaja por Rune-Midgarts.',
          'Si traes una Empty Bottle, la llena de Holy Water. La ofrenda es de 1.000 zeny por cada botella, y puede bendecir hasta cien de una sola vez.',
        ],
        services: [
          '1 Empty Bottle + 1.000 zeny → 1 Holy Water',
          'Hasta 100 botellas por trato',
        ],
        locations: ['Prontera (238, 313)'],
      },
      {
        id: 'angela',
        name: 'Angela',
        role: 'Sacerdotisa viajera',
        sprite: sprite('4_M_BRZ_JACI'),
        summary:
          'Cura y buffs en más de 30 ciudades. Es gratis para personajes de nivel bajo.',
        description: [
          'Angela viaja por Rune-Midgard compartiendo bendiciones. Por debajo de nivel 40 cura gratis y sin costo alguno.',
          'A partir de nivel 40 ofrece dos servicios: curación por 5.000 zeny, o bendición completa por 10.000 zeny con curación, Blessing e Increase Agi de nivel 10 durante 10 minutos.',
        ],
        services: [
          'Curación gratis por debajo de nivel 40',
          'Curación por 5.000 zeny',
          'Curación + Blessing + Increase Agi por 10.000 zeny',
          'Buffs de 10 minutos',
        ],
        locations: [
          'Más de 30 ciudades, entre ellas Alberta, Prontera, Geffen, Izlude, Morocc, Payon, Yuno, Rachel, Veins y Malangdo',
        ],
      },
      {
        id: 'mystic',
        name: 'Canalizadora Mística',
        role: 'Reset de stats y skills',
        sprite: sprite('4_GEFFEN_09'),
        summary:
          'Reinicia stats y habilidades por 100.000 zeny y una birthstone.',
        description: [
          'La Canalizadora reescribe la build del personaje: limpia stats, skills y estados. El costo es 100.000 zeny más una birthstone.',
          'No tiene límite de usos. La birthstone requerida va rotando según la cantidad de resets del personaje.',
        ],
        services: [
          'Reset de stats',
          'Reset de skills',
          'Limpieza de buffs y estados',
          'Costo: 100.000 zeny + birthstone',
          'Usos ilimitados',
        ],
        locations: ['Prontera (150, 186)'],
      },
      {
        id: 'ethelygard',
        name: 'Ethelgard, Sabio de los Elementos',
        role: 'Endow elemental',
        sprite: sprite('2_M_SAGE_OLD'),
        summary:
          'Imbuye el arma con fuego, viento, agua o tierra durante 30 minutos.',
        description: [
          'Ethelgard canaliza un elemento sobre el arma a cambio de 15.000 zeny y la piedra elemental correspondiente. El efecto dura 30 minutos.',
          'Usa Boody Red para fuego, Wind of Verdure para viento, Crystal Blue para agua y Green Live para tierra.',
        ],
        services: [
          'Endow de Fuego, Viento, Agua o Tierra',
          'Costo: 15.000 zeny + piedra elemental',
          'Duración: 30 minutos',
        ],
        locations: [
          'Izlude (131, 142)',
          'Prontera (159, 186)',
          'Morocc (168, 106)',
          'Geffen (125, 68)',
          'Lighthalzen (154, 109)',
          'Yuno (141, 180)',
        ],
      },
      {
        id: 'kessinger',
        name: 'Kessinger, Vinculador de Almas',
        role: 'Soul Link',
        sprite: sprite('4_M_ROTERT'),
        summary:
          'Entrega un Soul Link de 20 minutos por 20.000 zeny, según el job del personaje.',
        description: [
          'Kessinger invoca el espíritu ancestral que corresponde a la clase del personaje. El vínculo dura 20 minutos y cuesta 20.000 zeny.',
          'Sirve para clases de segunda y algunas rutas posteriores. Si no hay un espíritu asociado a tu clase, no realiza el ritual.',
        ],
        services: [
          'Soul Link según la clase',
          'Duración: 20 minutos',
          'Costo: 20.000 zeny',
        ],
        locations: [
          'Yuno (145, 185)',
          'Prontera (161, 185)',
          'Morocc (148, 106)',
          'Comodo (182, 155)',
          'Geffen (125, 72)',
        ],
      },
      {
        id: 'aldric',
        name: 'Aldric',
        role: 'Académico del Salón de Honor',
        sprite: sprite('academy_master'),
        summary:
          'En Valhalla pregunta por las artes de tu oficio. Si aciertas, te enseña las skills de quest de tu clase.',
        description: [
          'Aldric espera en el Salón de Honor, frente al teletransportador, con las artes que cada oficio recupera cuando la memoria se borra.',
          'Te hace tres preguntas sobre las skills de quest de tu camino. Si las reconoces, vuelven a tus manos. Si ya las conoces, no hay nada que despertar.',
          'Las quests oficiales de esas skills siguen en el mundo. Él está para quienes llegan a Valhalla y necesitan recordarlas.',
        ],
        services: [
          'Tres preguntas sobre las skills de quest de tu clase',
          'Si aciertas, enseña esas skills',
          'Si ya las tienes, no repite la prueba',
          'Si fallas, puedes volver a intentarlo',
        ],
        locations: ['Valhalla, valkyrie (53, 33)'],
      },
      {
        id: 'dungeon-warper',
        name: 'Cool Event & Kafra Corp',
        role: 'Dungeon Warper',
        sprite: sprite('874'),
        portraits: [
          { name: 'Cool Event', sprite: sprite('874') },
          { name: 'Kafra', sprite: sprite('116') },
        ],
        summary:
          'Servicio de teleportación a dungeons operado por Cool Event Corp y Kafra Corp.',
        description: [
          'Tras largas votaciones, Cool Event Corp y Kafra Corp se repartieron la operación del servicio de warp: cada ciudad quedó a cargo de una de las dos corporaciones.',
        ],
        services: [
          'Prontera: Monk Village, Culvert, Labyrinth Forest',
          'Morroc: Pyramid, Pyramid Basement, Sphinx',
          'Geffen: Dead Pit, Glast Heim, Geffen Dungeon',
          'Payon: Payon Cave, Anthell, Niflheim Field',
          'Alberta: Byalan Dungeon, Turtle Cave, Shrine of Gonryun, Louyang Royal Tomb',
          'Aldebaran: Clock Tower, Clock Tower Basement, Mjolnir Field',
          'Yuno: Magma, Thanatos Tower, Kiel Cottage',
          'Lighthalzen: Ice Cave, Thor Volcano',
        ],
        locations: ['8 ciudades principales'],
      },
      {
        id: 'heraldo-real',
        name: 'Heraldo Real',
        role: 'Envío a mazmorras de gremio',
        sprite: sprite('4_M_CRU'),
        summary:
          'En el castillo de Prontera envía a las mazmorras de gremio por una Moneda de Bronce, mientras la Guerra del Emperium está suspendida.',
        description: [
          'El Heraldo Real espera en el castillo de Prontera. Los estandartes de las fortalezas están quietos: Su Majestad suspendió la Guerra del Emperium para decidir, con calma, qué será de esos castillos.',
          'Hasta entonces, las mazmorras de gremio siguen abiertas. El heraldo pide una Moneda de Bronce, deja elegir la zona y el destino, y sella el viaje.',
          'En Valkyrie, Britoniah, Baldur y Luina hay tres caminos: el primer piso, el segundo y el Salón del Abismo. También abre las sendas de Arunafeltz, Schwarzwald, Gloria y Kafragaten.',
        ],
        services: [
          'Viaje a mazmorras de gremio por 1 Moneda de Bronce',
          'Valkyrie, Britoniah, Baldur y Luina: primer piso, segundo piso y Salón del Abismo',
          'Arunafeltz, Schwarzwald, Gloria y Kafragaten',
          'Explica la suspensión de la Guerra del Emperium',
        ],
        locations: ['Castillo de Prontera, prt_cas (178, 89)'],
      },
      {
        id: 'tecnicos-ranuras',
        name: 'Seiyablem, Leablem y Veablem',
        role: 'Técnicos de ranuras',
        sprite: sprite('84'),
        portraits: [
          { name: 'Seiyablem', sprite: sprite('84') },
          { name: 'Leablem', sprite: sprite('86') },
          { name: 'Veablem', sprite: sprite('85') },
        ],
        summary:
          'Los tres hermanos añaden una ranura a piezas concretas. Cada uno atiende en dos ciudades. Si el intento falla, se cobra una sola vez.',
        description: [
          'Seiyablem trabaja la lista más amplia de armas y armaduras. Atiende en Payon y en el interior de Prontera.',
          'Leablem aprendió el oficio de su hermano y trabaja una lista más corta. Atiende en Lighthalzen y Morocc.',
          'Veablem se ocupa de piezas que ellos no tocan, entre ellas Sunglasses, Orc Archer Bow, Ice Falchion y Fireblend. Atiende en Payon y en el interior de Lighthalzen.',
          'El intento pide el equipo, los materiales y la tarifa en zeny. Se cobra una sola vez. Si sale bien, la pieza queda con ranura, sin el refine ni las cartas de la original.',
          'Si el intento falla, el técnico dice que esas cosas a veces pasan. Luego el objeto se salva o se rompe. La lista de piezas está en la sección Socket enchants de la enciclopedia.',
        ],
        services: [
          'Seiyablem: ranura en armas y armaduras de su lista',
          'Leablem: ranura en la lista más corta',
          'Veablem: ranura en piezas extra',
          'Un solo cobro por intento',
          'Si falla, el equipo puede salvarse o romperse',
        ],
        locations: [
          'Seiyablem: Payon (140, 151)',
          'Seiyablem: Prontera, interior (33, 70)',
          'Leablem: Lighthalzen (96, 137)',
          'Leablem: Morocc (270, 159)',
          'Veablem: Payon (236, 199)',
          'Veablem: Lighthalzen, interior (281, 35)',
        ],
      },
    ],
  },
  {
    id: 'mvp',
    title: 'Almas y Ecos',
    description:
      'NPCs que tratan con las almas de las grandes bestias y tejen sus ecos en Sueños Tejidos.',
    npcs: [
      {
        id: 'journal',
        name: 'El Guardián de Almas',
        role: 'Guardián de Almas',
        sprite: sprite('4_M_SURA'),
        summary:
          'Recoge los fragmentos de alma que dejan las grandes bestias y los cristaliza en Almas de MVP.',
        description: [
          'Cuando una gran bestia muere, su alma se niega a abandonar el mundo. Sus fragmentos se adhieren a los cazadores que la enfrentaron: los golpes finales y las asistencias dejan marcas.',
          'El Guardián ve esas marcas. No las borra: las limpia y las cristaliza en Almas de MVP.',
          'Cada marca pesa distinto. El reclamo es repetible y no tiene tope; las Almas quedan en el inventario y se usan para invocar ecos.',
          'Si quieres volver a enfrentar a una bestia, busca a la Tejedora de Ecos. Ella sabe llamar a su eco.',
        ],
        services: [
          'Resumen de golpes finales y asistencias',
          'Lista de grandes bestias cazadas',
          'Fragmentos de alma pendientes',
          'Reclamo repetible de Almas',
          'Historial por bestia',
        ],
        locations: ['Prontera (150, 180)'],
      },
      {
        id: 'arena-summoner',
        name: 'Tejedora de Ecos',
        role: 'Tejedora de Ecos',
        sprite: sprite('840'),
        summary:
          'Teje ecos de grandes bestias en Sueños Tejidos usando Almas y objetos como catalizadores.',
        description: [
          'La Tejedora no invoca a la bestia: llama a su eco. Se sienta en trance, con su tapete ritual y su incensario, y teje un sueño con la memoria de la cacería.',
          'Las Almas son la fuente que sostiene el sueño; los objetos que pide cada bestia son los catalizadores que le dan forma.',
          'En los grupos de 3 y 5 Almas también puedes dejar que el telar elija el eco. El azar cuesta 2 Almas extra y monedas de oro, y no pide los catalizadores de la bestia.',
          'El líder paga las Almas y los objetos, o las Almas y las monedas del azar. Cada miembro de la party habla con la Tejedora para entrar. El sueño dura una hora y se puede reingresar mientras siga abierto.',
          'Si el eco cae o el tiempo termina, el telar se deshace y todos despiertan junto a la Tejedora. Las cacerías dentro del sueño no suman fragmentos al Guardián.',
        ],
        services: [
          'Invocación fija de ecos',
          'Eco al azar en los grupos de 3 y 5 Almas',
          'Costo en Almas + catalizadores, o Almas + monedas de oro en el azar',
          'Sueños Tejidos de 1 hora',
          'Reingreso sin costo mientras el sueño esté abierto',
        ],
        locations: ['Prontera (173, 152)'],
        invocationCosts: [
          {
            souls: 3,
            mvps: [
              { name: "Golden Thief Bug", keys: ["1 Gold"] },
              { name: "Phreeoni", keys: ["10 Tongue", "5 Ant Jaw"] },
              { name: "Moonlight Flower", keys: ["20 Nine Tails"] },
              { name: "Dracula", keys: ["1 3carat Diamond", "100 Wing of Red Bat"] },
              { name: "Lady Tanee", keys: ["1 Banana Hat"] },
              { name: "Orc Hero", keys: ["2 Orc Lord's Token"] },
              { name: "Mistress", keys: ["30 Royal Jelly"] },
              { name: "Maya", keys: ["30 Round Shell"] },
              { name: "Doppelganger", keys: ["5 Cursed Ruby"] },
              { name: "Orc Lord", keys: ["1 Orc Hero's Token"] },
            ],
          },
          {
            souls: 5,
            mvps: [
              { name: "Stormy Knight", keys: ["5 Old Blue Box"] },
              { name: "Baphomet", keys: ["2 Evil Horn"] },
              { name: "White Lady", keys: ["1 White Snake's Tear", "2 Black Hair"] },
              { name: "Drake", keys: ["1 Pirate Bandana", "10 Skel-Bone"] },
              { name: "Pharaoh", keys: ["2 Broken Pharaoh Emblem", "1 Mask of Tutankhamen"] },
              { name: "Eddga", keys: ["5 Tiger Skin", "2 Tiger's Footskin"] },
              { name: "RSX-0806", keys: ["2 Flashlight", "2 Cogwheel"] },
              { name: "Amon Ra", keys: ["3 Rosetta Stone Piece"] },
              { name: "Evil Snake Lord", keys: ["2 Taeguk Plate"] },
              { name: "Osiris", keys: ["10 Rotten Bandage", "1 Memento", "10 Scale Shell"] },
              { name: "Dark Lord", keys: ["10 Skull", "1 Coif"] },
              { name: "Tao Gunka", keys: ["1 Gemstone", "3 Stone Fragment"] },
              { name: "Hatii", keys: ["2 Fang of Hatii"] },
              { name: "Boitata", keys: ["1 Treasure Box", "10 Sharp Scale"] },
              { name: "Turtle General", keys: ["10 Broken Shell"] },
              { name: "Atroce", keys: ["5 Bloody Rune"] },
            ],
          },
          {
            souls: 10,
            mvps: [
              { name: "Scaraba Queen", keys: ["3 Piece of Queen's Wing"] },
              { name: "Kiel D-01", keys: ["100 Used Iron Plate"] },
              { name: "Kraken", keys: ["10 Tentacle", "1 Treasure Box"] },
            ],
          },
        ],
        invocationRandomCosts: [
          { groupSouls: 3, souls: 5, coins: 1 },
          { groupSouls: 5, souls: 7, coins: 2 },
        ],
      },
    ],
  },
  {
    id: 'juno-society',
    title: 'Sociedad de Monstruos',
    description:
      'Asistentes, examinadores y expendedoras de Schwartzvald. La sede está en Juno; el trabajo de campo se paga en experiencia y se abre con soda.',
    npcs: [
      {
        id: 'juno-assistants',
        name: 'Asistentes de la Sociedad',
        role: 'Reclutamiento y sede',
        sprite: sprite('4_M_CRU_HEAD'),
        portraits: [
          { name: 'Avery', sprite: sprite('4_M_CRU_HEAD') },
          { name: 'Alonzo', sprite: sprite('4_M_CRU_HEAD') },
        ],
        summary:
          'En las ciudades cuentan de la Sociedad. Por una soda te dejan en la sede de Juno; desde ahí Avery envía a los examinadores.',
        description: [
          'La Sociedad de Monstruos sigue el pulso de la fauna en Schwartzvald. En Prontera, Geffen, Alberta, Rachel, Einbroch, Veins y Lighthalzen hay un asistente que explica el trabajo y, a cambio de una Ultra-Low Carbonated Soda, te deja junto a Avery.',
          'Avery atiende la sede en Juno. Desde ahí organiza el viaje a los Examinadores de Mapas: 1 Blue Gemstone y 10.000 zeny, según el nivel.',
          'Los examinadores piden soda para arrancar el diario. Tres sodas extra pueden abrir otra conversación si el cupo del día ya cerró. Al terminar, el regreso a Juno es cortesía de la Sociedad.',
        ],
        services: [
          'Lore y reclutamiento en las ciudades',
          'Viaje a Juno por 1 Ultra-Low Carbonated Soda',
          'Desde Avery: viaje a examinadores por 1 Blue Gemstone + 10.000 zeny',
          'Detalle de misiones en Enciclopedia → Sociedad de Monstruos',
        ],
        locations: [
          'Juno (177, 179) — Avery',
          'Prontera (168, 125) — Alonzo',
          'Geffen (151, 68) — Kihana',
          'Alberta (124, 59) — Dunea',
          'Rachel (142, 152) — Mumuz',
          'Einbroch (246, 186) — Remain',
          'Veins (215, 122) — Eureka',
          'Lighthalzen (171, 106) — Staff',
        ],
      },
      {
        id: 'juno-examiners',
        name: 'Examinadores de Mapas',
        role: 'Caza diaria de la Sociedad',
        sprite: sprite('4_F_CHNDRESS1'),
        summary:
          'Están en campos y mazmorras midiendo poblaciones. Piden una soda, encargan 80 bajas y pagan experiencia.',
        description: [
          'Cada examinador cubre una zona. El trabajo bajo el sol deja sed: sin una Ultra-Low Carbonated Soda no hay encargo.',
          'La caza es de 80 monstruos del mapa, o de la lista que indiquen. Se puede hacer una vez al día. Si el cupo ya cerró, tres sodas pueden reabrir la conversación.',
          'La paga es experiencia de base y de oficio. Después pueden devolverte a la sede en Juno.',
        ],
        services: [
          '1 soda para aceptar la subyugación',
          '80 kills, una vez al día',
          '3 sodas para reabrir el cupo',
          'Regreso gratis a Juno',
        ],
        locations: ['Campos y mazmorras de Schwartzvald'],
      },
      {
        id: 'soda-vending',
        name: 'Expendedora Soda',
        role: 'Tienda de bebidas',
        sprite: sprite('4_vending_machine'),
        summary:
          'Máquinas junto a los asistentes. Venden la soda de la Sociedad y otras bebidas de ciudad.',
        description: [
          'Las antiguas máquinas de agua carbonatada ahora son expendedoras. Siguen despachando la soda que pide la Sociedad, y también bebidas para el camino.',
          'Hay Vita500 y Nestea para un trago corto, latas de colores con un sorbo más serio, y una bebida energética que aligera el paso un rato.',
        ],
        services: [
          'Ultra-Low Carbonated Soda — 20.000 zeny',
          'Vita500 — 1.000 zeny',
          'Nestea Lemon — 8.000 zeny',
          'Lata Verde — 10.000 zeny',
          'Lata Azul — 15.000 zeny',
          'Bebida Energetica — 25.000 zeny',
          'Red Can — 50.000 zeny',
        ],
        locations: [
          'Prontera (170, 125)',
          'Geffen (153, 70)',
          'Alberta (127, 59)',
          'Juno (177, 182)',
          'Rachel (142, 155)',
          'Einbroch (249, 186)',
          'Veins (218, 122)',
          'Lighthalzen (173, 108)',
        ],
        itemGroups: [
          {
            id: 'vending-drinks',
            title: 'Surtido',
            blurb: 'Lo que despacha la máquina. La soda de Juno sigue siendo ficha de la Sociedad.',
            items: [
              { id: 1000374, name: 'Ultra-Low Carbonated Soda' },
              { id: 565, name: 'Vita500' },
              { id: 12681, name: 'Nestea Lemon' },
              { id: 35013, name: 'Lata Verde' },
              { id: 35012, name: 'Lata Azul' },
              { id: 35014, name: 'Bebida Energetica' },
              { id: 12143, name: 'Red Can' },
            ],
          },
        ],
        featured: true,
      },
    ],
  },
  {
    id: 'ramas-vetas',
    title: 'Ramas y vetas',
    description:
      'En Niflheim, el Custodio sella Bloody Branch. En Einbech, la galería profunda se abre a ratos y el fundidor pone al fuego lo que sale de la piedra.',
    npcs: [
      {
        id: 'custodio-ramas',
        name: 'Custodio de ramas',
        role: 'Sellador de Bloody Branch',
        sprite: sprite('4_M_NFDEADMAN'),
        summary:
          'Bajo Niflheim llegan raíces de Yggdrasil. El Custodio sella Bloody Branch con sangre, si antes demuestras tu fuerza.',
        description: [
          'El Custodio de ramas espera en Niflheim. Dice que bajo la ciudad llegan raíces de Yggdrasil, y que de ellas caen astillas y ramas que todavía guardan algo del poder del árbol del mundo.',
          'Una Dead Branch llama a una criatura cualquiera. Una Bloody Branch, sellada con sangre, llama a algo más fuerte. No la prepara para cualquiera: primero pide 3 Almas de MVP, como prueba de que puedes enfrentar lo que esa rama despierte.',
          'Cuando la prueba está hecha, pide 2 Elder Branch, 50 Dead Branch, 10 Animal Gore y 1 moneda de oro. La moneda es su cuota; no hace falta para el hechizo. Si el sello prende, entrega una Bloody Branch. Si falla, los materiales se pierden y el fuego de Loge purifica la rama.',
        ],
        services: [
          'Prueba de fuerza: 3 Almas de MVP, una sola vez',
          '2 Elder Branch + 50 Dead Branch + 10 Animal Gore + 1 moneda de oro',
          '70% de éxito al sellar una Bloody Branch',
          'Si falla, se consumen los materiales',
          'Solo trabaja en Niflheim',
        ],
        locations: ['Niflheim (180, 168)'],
        quest: { id: 'custodio-ramas', title: 'Prueba del Custodio de ramas' },
        itemGroups: [
          {
            id: 'custodio-prueba',
            title: 'Prueba',
            blurb: 'Las almas que pide antes de sellar.',
            items: [{ id: 35005, name: 'Alma de MVP' }],
          },
          {
            id: 'custodio-materiales',
            title: 'Materiales',
            items: [
              { id: 7939, name: 'Elder Branch' },
              { id: 604, name: 'Dead Branch' },
              { id: 702, name: 'Animal Gore' },
              { id: 35002, name: 'moneda de oro' },
            ],
          },
          {
            id: 'custodio-resultado',
            title: 'Sello',
            items: [{ id: 12103, name: 'Bloody Branch' }],
          },
        ],
      },
      {
        id: 'capataz-mina',
        name: 'Capataz de la mina',
        role: 'Guardián de la galería',
        sprite: sprite('4_M_EINOLD'),
        cutin: '/assets/npcs/cutins/ozro_capataz.webp',
        summary:
          'En Einbech abre la galería profunda cuando las vetas despiertan. Abajo la piedra guarda lo suyo.',
        description: [
          'El Capataz vigila la mina de Einbech. Cuando la galería profunda está cerrada, no deja bajar a nadie. Cuando las vetas están abiertas, puede abrir el paso, solo o con el grupo.',
          'La galería abre a las 07:00, 13:00 y 21:00, hora del servidor, durante 45 minutos. Dentro, las vetas son sombras en la piedra. Picar lleva un rato, y un golpe lo corta. Cada veta da lo suyo una vez por visita: mineral en bruto o material de refinado.',
          'Abajo andan Mineral, Obsidian, Pitman, Stalactic Golem, Cobalt Mineral, Skeleton Miner y Bradium Golem. Atacan al verte, son más fuertes que de costumbre, y no dejan experiencia ni botín.',
        ],
        services: [
          'Entrada a la mina profunda de Einbech',
          'Abierta de 07:00 a 07:45, de 13:00 a 13:45 y de 21:00 a 21:45',
          'Instancia personal, o de grupo si hay party',
          'Vetas de Rough Oridecon, Rough Elunium y material de refinado',
        ],
        locations: ['Einbech (132, 246)'],
        itemGroups: [
          {
            id: 'capataz-vetas',
            title: 'De las vetas',
            blurb: 'Lo que la piedra suele soltar.',
            items: [
              { id: 756, name: 'Rough Oridecon' },
              { id: 757, name: 'Rough Elunium' },
              { id: 1002, name: 'Iron Ore' },
              { id: 1003, name: 'Coal' },
              { id: 1010, name: 'Phracon' },
              { id: 1011, name: 'Emveretarcon' },
              { id: 999, name: 'Steel' },
              { id: 984, name: 'Oridecon' },
              { id: 985, name: 'Elunium' },
            ],
          },
        ],
      },
      {
        id: 'fundidor-vetas',
        name: 'Fundidor de vetas',
        role: 'Fundidor de Einbech',
        sprite: sprite('4_M_EINMAN'),
        summary:
          'Fuera de la mina pone al fuego lo que sale sucio de la piedra. A veces queda metal; a veces, nada.',
        description: [
          'El Fundidor de vetas trabaja junto a la mina de Einbech. Lo que sale de la galería viene sucio, y él lo pone al fuego para ver qué queda.',
          'Funde Rough Oridecon y Rough Elunium, prepara Iron y Steel, y puede forjar HD Oridecon y HD Elunium. El fuego no siempre responde: si falla, el material se pierde.',
        ],
        services: [
          '3 Rough Oridecon → Oridecon (65%)',
          '3 Rough Elunium → Elunium (65%)',
          '1 Iron Ore + 1 Coal → Iron (75%)',
          '2 Iron + 1 Coal → Steel (70%)',
          '5 Oridecon + 3 Steel + 1 Coal → HD Oridecon (40%)',
          '5 Elunium + 3 Steel + 1 Coal → HD Elunium (40%)',
          'Si falla, se consume el material',
        ],
        locations: ['Einbech (142, 250)'],
        itemGroups: [
          {
            id: 'fundidor-metales',
            title: 'Del horno',
            items: [
              { id: 984, name: 'Oridecon' },
              { id: 985, name: 'Elunium' },
              { id: 998, name: 'Iron' },
              { id: 999, name: 'Steel' },
              { id: 6240, name: 'HD Oridecon' },
              { id: 6241, name: 'HD Elunium' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'lore',
    title: 'Lore y comunidad',
    description:
      'NPCs que registran la historia del reino, las estadísticas de los aventureros y los pequeños secretos del mundo.',
    npcs: [
      {
        id: 'kaz',
        name: 'Kaz el Cronista',
        role: 'Cronista Real',
        sprite: sprite('4_M_ZONDAOYAJI'),
        summary:
          'Guardián de la lore del reino y del registro de aventureros.',
        description: [
          'Kaz mantiene los registros del reino por decreto real. Además de contar la historia de Rune-Midgard, informa cuántos aventureros están explorando el mundo en ese momento.',
        ],
        services: [
          'Lore del reino',
          'Conteo de aventureros online',
          'Registro de aventureros',
        ],
        locations: ['Geffen (139, 72)'],
      },
      {
        id: 'ludovico',
        name: 'Ludovico el Sepulturero',
        role: 'Cronista de muertes',
        sprite: sprite('1_M_PASTOR'),
        summary:
          'Escucha los ecos de quienes caen. Puede crear bendiciones, y a veces es generoso con objetos útiles.',
        description: [
          'Ludovico escucha los ecos de quienes caen en Rune-Midgard. Puede decirte cuántas veces ha muerto tu personaje y cuántas muertes se han registrado en todo el reino.',
          'Puede crear bendiciones. También es generoso, y a veces entrega objetos útiles.',
        ],
        services: [
          'Muertes del personaje',
          'Muertes totales del reino',
          'Bendiciones',
        ],
        locations: ['Prontera (274, 352)'],
      },
      {
        id: 'macaco',
        name: 'Macaco',
        role: 'Trueque de frutas',
        sprite: sprite('YOYO'),
        summary:
          'Cambia bananas, manzanas o cacao por frutas aleatorias… si tiene ganas.',
        description: [
          'Macaco acepta Banana, Apple o Cacao. Elige una de las frutas que tengas y toma entre 1 y todas las que lleves de ese tipo. A veces se queda con todas tus frutas de golpe.',
          'Si acepta el trueque, devuelve Strawberry, Grape o Lemon en una cantidad cercana al valor de lo que se llevó. Tiene un 10% de probabilidad de rechazarte y arrojarte excremento.',
        ],
        services: [
          'Intercambio de Banana, Apple o Cacao',
          'Toma entre 1 y todas las frutas de ese tipo',
          'Recompensa de Strawberry, Grape o Lemon según el valor',
          '10% de probabilidad de rechazo',
        ],
        locations: ['prt_fild03 (203, 41)'],
      },
      {
        id: 'mirei',
        name: 'Mirei',
        role: 'Arquera de Payon',
        sprite: sprite('4_F_JOB_HUNTER'),
        cutin: '/assets/npcs/cutins/ozro_mirei.webp',
        summary:
          'Quiere un pastel de fresas tan grande que se vea desde el palacio. A cambio del sombrero pide caza, mil fresas y una caja de azúcar.',
        description: [
          'Mirei vive en la aldea de arqueros de Payon con el horno apagado y una idea fija: un pastel de fresas gigante, de las de bosque.',
          'Pide cazar Spore, Boa y Yoyo, y llevarle mil Strawberry y una Caja de Azúcar. Si faltan frutas, habla de un macaco cerca de la aldea de los monjes, en los campos de Prontera, que a veces cambia frutas por fresas. El azúcar la vende Bartolomeo en el puerto de Alberta.',
          'Cuando el encargo está cumplido, entrega un Strawberry Hat. El pastel, dice, ya puede ir al horno.',
        ],
        services: [
          'Quest: cazar 100 Spore, 100 Boa y 100 Yoyo',
          'Entregar 1000 Strawberry y 1 Caja de Azúcar',
          'Recompensa: Strawberry Hat',
        ],
        locations: ['Payon, aldea de arqueros (105, 112)'],
        quest: { id: 'pastel-fresas', title: 'Pastel de fresas de Payon' },
        itemGroups: [
          {
            id: 'mirei-hat',
            title: 'Recompensa',
            blurb: 'El sombrero que teje entre tanda y tanda.',
            items: [{ id: 18589, name: 'Strawberry Hat' }],
          },
        ],
      },
      {
        id: 'caja-madera',
        name: 'Caja de madera',
        role: 'Caja misteriosa',
        sprite: sprite('4_WOODBOX'),
        summary:
          'Una misteriosa caja de madera en Geffen. Nadie sabe lo que hace realmente.',
        description: [
          'Una misteriosa caja de madera.',
          'Poner un objeto adentro.',
        ],
        services: [
          'Nadie sabe lo que hace realmente',
        ],
        locations: ['Geffen (175, 98)'],
      },
    ],
  },
];
