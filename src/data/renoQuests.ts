export interface RenoReward {
  id: number;
  name: string;
}

export interface RenoPool {
  id: string;
  title: string;
  cost: string;
  hats: RenoReward[];
  others: RenoReward[];
}

export const renoNpc = {
  name: 'Reno',
  location: 'Inside of Morocc Eden Group (moc_para01 41, 169)',
};

export const renoPools: RenoPool[] = [
  {
    id: 'rough',
    title: 'Cristales en bruto',
    cost: '300 Rough Energy Crystal',
    hats: [
      { id: 18760, name: 'Modified Magician Hat' },
      { id: 18761, name: 'Modified Magician Hat' },
      { id: 18762, name: 'Modified Kitsune Mask' },
      { id: 18763, name: 'Modified Joker Jester' },
      { id: 18764, name: 'Modified Bunny Band' },
      { id: 18769, name: 'Modified Munak Hat' },
      { id: 18770, name: 'Modified Bongun Hat' },
      { id: 18771, name: 'Modified Opera Phantom Mask' },
    ],
    others: [],
  },
  {
    id: 'purified',
    title: 'Cristales purificados',
    cost: '600 Purified Energy Crystal',
    hats: [
      { id: 18772, name: 'Modified Binoculars' },
      { id: 18773, name: 'Modified Fin Helm' },
      { id: 18774, name: 'Modified Assassin Mask' },
      { id: 18775, name: 'Modified Welding Mask' },
      { id: 18776, name: "Modified Angel's Kiss" },
    ],
    others: [
      { id: 2956, name: 'Modified Safety Ring' },
      { id: 15068, name: 'Modified Angelic Protection' },
      { id: 2183, name: 'Modified Angelic Guard' },
      { id: 20710, name: "Modified Angel's Cardigan" },
      { id: 22015, name: "Modified Angel's Reincarnation" },
    ],
  },
  {
    id: 'high',
    title: 'Cristales de alta energía',
    cost: '900 High Energy Crystal',
    hats: [
      { id: 18765, name: 'Modified Corsair' },
      { id: 18766, name: 'Modified Helm of Angel' },
      { id: 18768, name: 'Modified Bone Helm' },
    ],
    others: [
      { id: 22014, name: 'Enhanced Variant Shoes' },
      { id: 2957, name: 'Modified Ring of Flame Lord' },
      { id: 2958, name: 'Modified Ring of Resonance' },
    ],
  },
];
