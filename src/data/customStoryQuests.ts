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
      'Cuando la cadena se completa, Sigrid forja Bendiciones del Herrero a cambio de Monedas de Bronce… y su retrato cambia: ya no solo cuenta la leyenda, la trabaja contigo.',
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
