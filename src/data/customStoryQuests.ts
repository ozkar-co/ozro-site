export interface StoryQuestNpc {
  id: string;
  name: string;
  role: string;
  cutin?: string;
}

/** Lore quest entry: presentación, no guía. */
export interface CustomStoryQuest {
  id: string;
  title: string;
  summary: string;
  lore: string[];
  result: string;
  npcs: StoryQuestNpc[];
  /** Custom NPC id where the quest starts. */
  startNpcId?: string;
  /** Custom NPC ids shown with their sprite and coordinates. */
  suspectIds?: string[];
}

export const customStoryQuests: CustomStoryQuest[] = [
  {
    id: 'rastreadores',
    title: 'Rastreadores de Midgard',
    summary:
      'Una cazadora fuera del radar y un mercader de trofeos. Confianza a cuentagotas, deudas que se pagan… y luego, contratos.',
    lore: [
      'Liora limpia rutas y granjas de alimañas por contrato. Cobra porque le conviene, no porque el reino lo pida. Tras una rencilla con gremios e insignias, trabaja lejos de los tablones oficiales: un día en Prontera, otro en Payon; el puesto se mueve.',
      'A su sombra viaja Othman. Él mide a quien se acerca, cuenta a medias lo de la rencilla y cobra favores antes de que ella abra la mano. Quien insiste demasiado pronto solo oye silencio… o una deuda: materiales de ruta, sin mapa ni promesa de gloria.',
      'Cuando las cuentas con el mercader quedan en cero, Liora empieza a hablar de trabajo de verdad. No hay himnos: hay cupos, zonas y una paga que duele mirar. Othman, por su parte, cambia esa plata por trofeos de campaña —sombreros y rarezas— cuanto más arriesgas, más raro puede salir el montón.',
    ],
    result:
      'Contratos de caza con Liora (zeny, experiencia y a veces Monedas de Plata) y canje de trofeos con Othman. Rotan juntos por siete ciudades, un puesto activo por día.',
    npcs: [
      {
        id: 'liora',
        name: 'Liora',
        role: 'Cazadora de plagas',
        cutin: '/assets/npcs/cutins/ozro_liora.webp',
      },
      {
        id: 'othman',
        name: 'Othman',
        role: 'Mercader de trofeos',
        cutin: '/assets/npcs/cutins/ozro_othman.webp',
      },
    ],
  },
  {
    id: 'volundr',
    title: 'Forja de Volundr',
    summary:
      'El pulso de un herrero legendario, el ascua de un diablillo y el taller de un alquimista.',
    lore: [
      'Volundr —príncipe de los herreros para algunos, cautivo de un rey mezquino para todos— fue encadenado en una isla y obligado a forjar maravillas. Pagó esa afrenta con ingenio cruel y, al final, se hizo alas de metal y pluma para huir de su cárcel.',
      'Sigrid lo vio trabajar una sola noche. No heredó su rencor: heredó el pulso. Para que ese pulso vuelva a encender una Bendición del Herrero hace falta un fuego que solo Logeson, amigo del volcán, confía a quien demuestra conocer la historia… y un taller que Kael apenas usa, en la isla frente a Alberta.',
      'Tres caminos se cruzan: la forja de Geffen, el magma de Thor y el naufragio. Quien los recorre no sigue un mapa de encargos; sigue la voluntad de Volundr.',
    ],
    result:
      'Cuando la cadena se completa, Sigrid forja Bendiciones del Herrero a cambio de Monedas de Bronce.',
    npcs: [
      {
        id: 'sigrid',
        name: 'Sigrid',
        role: 'Forjadora de Geffen',
        cutin: '/assets/npcs/cutins/ozro_sigrid.webp',
      },
      {
        id: 'logi',
        name: 'Logeson',
        role: 'Diablillo del Volcán de Thor',
        cutin: '/assets/npcs/cutins/ozro_logi.webp',
      },
      {
        id: 'kael',
        name: 'Kael',
        role: 'Alquimista del naufragio',
        cutin: '/assets/npcs/cutins/ozro_kael.webp',
      },
    ],
  },
  {
    id: 'maleta-lorenz',
    title: 'La maleta de Lorenz',
    summary:
      'Un viajero sin equipaje, maletas ajenas en tres terminales y un cerrajero que no atiende a cualquiera.',
    lore: [
      'Lorenz vive entre aeronaves. Pierde la maleta con la misma naturalidad con la que otros pierden el hilo de una conversación, y nunca sabe en qué vuelo se le quedó.',
      'En Einbroch, Juno y Lighthalzen el hall y las salas se llenan de equipaje de nadie. Casi todo es ajeno. Casi.',
      'Cuando la maleta vuelve a sus manos, Lorenz no habla de hazañas: habla de un depósito que las terminales guardan para quien tiene llave. Lo importante, dice, no se pierde: espera en destino.',
      'Si esa llave se extravía, Renato sigue en Lighthalzen. Distingue a sus clientes, y no abre el cajón por una cara nueva.',
    ],
    result:
      'Acceso al almacenamiento de los aeropuertos de Einbroch, Juno y Lighthalzen, aparte del depósito de Kafra. Renato prepara más llaves para clientes distinguidos.',
    npcs: [
      {
        id: 'lorenz',
        name: 'Lorenz',
        role: 'Viajero de las aeronaves',
        cutin: '/assets/npcs/cutins/ozro_lorenz.webp',
      },
      {
        id: 'renato',
        name: 'Renato',
        role: 'Cerrajero de Lighthalzen',
        cutin: '/assets/npcs/cutins/ozro_cerrajero.webp',
      },
    ],
  },
  {
    id: 'pastel-fresas',
    title: 'Pastel de fresas de Payon',
    summary:
      'Una arquera de Payon, un horno frío y un pastel de fresas que tiene que verse desde el palacio.',
    lore: [
      'En la aldea de arqueros, Mirei no habla de blancos ni de viento: habla de fresas. Quiere un pastel tan grande que el olor cruce Payon. Las del mercado le saben tibias; ella las quiere de bosque, de las que sueltan Spore, Boa y esos Yoyo de los campos de Prontera.',
      'El trato es simple y pesado: caza, mil frutas, una caja de azúcar del puerto de Alberta y un sombrero tejido entre tanda y tanda. Si las fresas no alcanzan, deja caer una pista: cerca de la aldea de los monjes hay un macaco que cambia frutas por frutas, y a veces se pone generoso.',
    ],
    result:
      'Strawberry Hat, una sola vez. El pastel, según Mirei, ya puede ir al horno.',
    npcs: [
      {
        id: 'mirei',
        name: 'Mirei',
        role: 'Arquera de Payon',
        cutin: '/assets/npcs/cutins/ozro_mirei.webp',
      },
    ],
  },
  {
    id: 'crimson-marcus',
    title: 'El caso de las armas Crimson',
    summary:
      'Armas de aura roja, crímenes en varias ciudades y un herrero desaparecido al que todos culpan.',
    lore: [
      'Las armas Crimson aparecen una y otra vez en manos de criminales. Los guardias de las ciudades hablan del caso en voz baja, y la oficina de investigación de Alberta busca a quien quiera ayudar.',
      'Todos señalan a Marcus, el herrero que las forjó. Nadie lo ha visto desde que empezaron los crímenes, y su ausencia solo alimenta los rumores.',
      'Quien siga el rastro tendrá que escuchar a sospechosos, preguntar a los guardias y encontrar a Marcus antes de entregar sus pruebas.',
    ],
    result:
      'Servicios para armas Crimson: romperlas para obtener Fragmentos Carmesí, cambiar su elemento y encantarlas. Disponible desde nivel 70.',
    startNpcId: 'breno',
    suspectIds: [
      'rashid',
      'nadia',
      'gareth',
      'elora',
      'anselmo',
      'clara',
      'vico',
      'lira',
      'orwen',
      'selene',
      'bruno',
      'hilda',
    ],
    npcs: [
      {
        id: 'breno',
        name: 'Oficial Breno',
        role: 'Investigador de Alberta',
        cutin: '/assets/npcs/cutins/prt_soldier.webp',
      },
      {
        id: 'marcus',
        name: 'Marcus',
        role: 'Herrero de las Crimson',
        cutin: '/assets/npcs/cutins/ozro_marcus.webp',
      },
      {
        id: 'aldric-crimson',
        name: 'Aldric',
        role: 'Mago de Geffen',
      },
      {
        id: 'tobias',
        name: 'Tobias',
        role: 'Aprendiz de Aldric',
      },
    ],
  },
  {
    id: 'limonada-comodo',
    title: 'Azúcar para la limonada',
    summary:
      'Calor en Comodo, limones de sobra y ni un grano de azúcar para la limonada.',
    lore: [
      'En Comodo todos buscan algo fresco, y Lorenzo jura que su limonada es la mejor de la costa. El problema es que se quedó sin azúcar.',
      'La buena la trae Bartolomeo, un marinero que acaba de desembarcar en Alberta tras semanas en alta mar. La consigue en islas lejanas y solo la vende por cajas.',
    ],
    result:
      'Lorenzo prepara Limonada con tus limones y botellas. Cada caja de azúcar alcanza para 1.000 limonadas.',
    npcs: [
      {
        id: 'lorenzo',
        name: 'Lorenzo',
        role: 'Vendedor de limonada',
        cutin: '/assets/npcs/cutins/ozro_lorenzo.webp',
      },
      {
        id: 'bartolomeo',
        name: 'Bartolomeo',
        role: 'Marinero del azúcar',
        cutin: '/assets/npcs/cutins/ozro_bartolomeo.webp',
      },
    ],
  },
  {
    id: 'custodio-ramas',
    title: 'Prueba del Custodio de ramas',
    summary:
      'Bajo Niflheim, raíces de Yggdrasil. Un custodio que no sella sangre para cualquiera.',
    lore: [
      'En Niflheim el suelo no es solo tumba. El Custodio de ramas dice que hasta aquí llegan raíces de Yggdrasil, y que de ellas caen astillas y ramas. Aunque estén muertas, todavía guardan algo del poder del árbol del mundo.',
      'Una Dead Branch llama a una criatura cualquiera. La Bloody Branch lleva un contrato escrito en sangre sobre la corteza, y llama a algo más fuerte. El Custodio no la prepara para quien no haya demostrado que puede enfrentar lo que despierte.',
      'La prueba son tres Almas de MVP. Con ellas, el poder que lo sostiene entre vivos y muertos, y la fuerza de Hel, alcanza para sellar. Después pide ramas, sangre de monstruos y una moneda. La moneda no entra en el hechizo: es la cuota de su servicio.',
    ],
    result:
      'Tras la prueba, el Custodio puede sellar Bloody Branch. Si el sello prende, la rama queda en tus manos. Si falla, los materiales se pierden.',
    npcs: [
      {
        id: 'custodio-ramas',
        name: 'Custodio de ramas',
        role: 'Sellador de Bloody Branch',
      },
    ],
    startNpcId: 'custodio-ramas',
  },
];

export function getStoryQuest(id: string): CustomStoryQuest | undefined {
  return customStoryQuests.find((quest) => quest.id === id);
}
