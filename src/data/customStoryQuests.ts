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
      'Cuando las cuentas con el mercader quedan en cero, Liora empieza a hablar de trabajo de verdad. No hay himnos: hay cupos duros, zonas a la altura del cazador y una paga que duele mirar —zeny, experiencia y, a veces, algo extra que Othman sabrá cambiar por trofeos. Ella no explica calendarios: si no tiene contrato, hay que volver más tarde.',
    ],
    result:
      'Contratos difíciles con Liora (zeny alto, EXP y a veces Monedas de Plata) y canje de trofeos con Othman. Rotan por siete ciudades; entre contratos, ella tarda en ofrecer otro.',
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
      'Sigrid lo vio trabajar una sola noche. No heredó su rencor: heredó el pulso. Para que ese pulso vuelva a encender una Bendición del Herrero hace falta un fuego que solo Logi, amigo del volcán, confía a quien demuestra conocer la historia… y un taller que Kael apenas usa, en la isla frente a Alberta.',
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
        name: 'Logi',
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
];

export function getStoryQuest(id: string): CustomStoryQuest | undefined {
  return customStoryQuests.find((quest) => quest.id === id);
}
