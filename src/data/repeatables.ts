export interface RepeatableCollectItem {
  id: number;
  name: string;
  count: number;
}

export interface RepeatableQuest {
  npc: string;
  /** ozro_npcs.npc_id for map deep-link focus */
  npcId: string;
  monster: string;
  map: string;
  x: number;
  y: number;
  minLevel: number;
  maxLevel: number;
  baseExp: number;
  jobExp: number;
  /** Item turn-in. Omitted when the NPC only asks for kills. */
  collect?: RepeatableCollectItem;
}

export const repeatableQuests: RepeatableQuest[] = [
  { npc: 'Halgus', npcId: 'npc_3779d9782c4391a9', monster: 'Pupa', map: 'gef_fild07', x: 321, y: 193, minLevel: 2, maxLevel: 20, baseExp: 1200, jobExp: 94, collect: { id: 915, name: 'Chrysalis', count: 25 } },
  { npc: 'Langry', npcId: 'npc_20bd151959dc787c', monster: 'Fabre', map: 'pay_fild03', x: 389, y: 76, minLevel: 2, maxLevel: 20, baseExp: 1200, jobExp: 94, collect: { id: 914, name: 'Fluff', count: 25 } },
  { npc: 'Recolector', npcId: 'npc_50a1518b9db2b322', monster: 'Mandragora', map: 'gef_fild04', x: 191, y: 54, minLevel: 5, maxLevel: 25, baseExp: 2500, jobExp: 1500, collect: { id: 905, name: 'Stem', count: 25 } },
  { npc: 'Gregor', npcId: 'npc_b327a067fc8eb414', monster: 'Peco Peco', map: 'moc_fild02', x: 74, y: 329, minLevel: 10, maxLevel: 30, baseExp: 4000, jobExp: 2000, collect: { id: 925, name: 'Bill of Birds', count: 25 } },
  { npc: 'Laertes', npcId: 'npc_27c8874427bfe9f6', monster: 'Creamy', map: 'gef_fild05', x: 251, y: 263, minLevel: 15, maxLevel: 35, baseExp: 2950, jobExp: 1125, collect: { id: 924, name: 'Powder of Butterfly', count: 25 } },
  { npc: 'Yullo', npcId: 'npc_51312da616365195', monster: 'Caramel', map: 'mjolnir_01', x: 296, y: 29, minLevel: 20, maxLevel: 40, baseExp: 5500, jobExp: 3300, collect: { id: 1027, name: 'Porcupine Quill', count: 25 } },
  { npc: 'Nutters', npcId: 'npc_fc2f49e874b0d0bf', monster: 'Coco', map: 'gef_fild02', x: 27, y: 85, minLevel: 28, maxLevel: 48, baseExp: 3600, jobExp: 3905, collect: { id: 1026, name: 'Acorn', count: 25 } },
  { npc: 'Shone', npcId: 'npc_f332e2aaba135a56', monster: 'Hode', map: 'moc_fild17', x: 208, y: 346, minLevel: 45, maxLevel: 75, baseExp: 32000, jobExp: 20000, collect: { id: 1055, name: 'Earthworm Peeling', count: 25 } },
  { npc: 'Lemly', npcId: 'npc_559c8b3ceb32fc0d', monster: 'Frilldora', map: 'moc_fild17', x: 66, y: 273, minLevel: 48, maxLevel: 68, baseExp: 30000, jobExp: 23000, collect: { id: 1012, name: 'Frill', count: 25 } },
  { npc: 'Soldado Jeremy', npcId: 'npc_60743783f02a5d06', monster: 'Golem', map: 'cmd_fild06', x: 28, y: 291, minLevel: 50, maxLevel: 70, baseExp: 28000, jobExp: 18000, collect: { id: 953, name: 'Stone Heart', count: 25 } },
  { npc: 'Lella', npcId: 'npc_7d74826c324400c3', monster: 'Leaf Cat', map: 'ayo_fild01', x: 44, y: 241, minLevel: 54, maxLevel: 74, baseExp: 25740, jobExp: 31512, collect: { id: 7198, name: 'Huge Leaf', count: 50 } },
  { npc: 'Cuir', npcId: 'npc_8176ba95d2f4699c', monster: 'Alligator', map: 'cmd_fild01', x: 362, y: 256, minLevel: 55, maxLevel: 75, baseExp: 35000, jobExp: 22000, collect: { id: 7003, name: 'Anolian Skin', count: 20 } },
  { npc: 'Investigador de Mantis', npcId: 'npc_b8657d002d241232', monster: 'Mantis', map: 'lou_fild01', x: 240, y: 354, minLevel: 55, maxLevel: 75, baseExp: 28000, jobExp: 18000 },
  { npc: 'Li', npcId: 'npc_7fab17a001ed0f70', monster: 'Dokebi', map: 'pay_dun03', x: 119, y: 70, minLevel: 58, maxLevel: 78, baseExp: 42000, jobExp: 36000, collect: { id: 1021, name: 'Dokebi Horn', count: 50 } },
  { npc: 'Lilla', npcId: 'npc_45097c3b42406295', monster: 'Dryad', map: 'um_fild01', x: 34, y: 281, minLevel: 62, maxLevel: 82, baseExp: 262485, jobExp: 141835, collect: { id: 7100, name: 'Sharp Leaf', count: 50 } },
  { npc: 'Cazador de Dragones', npcId: 'npc_e5c8a69f25e7eafa', monster: 'Zhu Po Long', map: 'lou_dun02', x: 161, y: 264, minLevel: 65, maxLevel: 85, baseExp: 151300, jobExp: 60520 },
  { npc: 'Granjero de Verduras', npcId: 'npc_436f9dbf1f911dec', monster: 'Goat', map: 'yuno_fild11', x: 353, y: 355, minLevel: 70, maxLevel: 84, baseExp: 258489, jobExp: 155155, collect: { id: 7106, name: 'Antelope Horn', count: 50 } },
  { npc: 'Investigador', npcId: 'npc_00a1af321deaa9b2', monster: 'Metaling', map: 'ein_fild06', x: 82, y: 171, minLevel: 70, maxLevel: 90, baseExp: 160000, jobExp: 100000, collect: { id: 7325, name: 'Flexible Tube', count: 25 } },
  { npc: 'Aldeano Local', npcId: 'npc_f31c8ad3fbc20807', monster: 'Demon Pungus', map: 'ein_fild04', x: 206, y: 49, minLevel: 80, maxLevel: 98, baseExp: 180000, jobExp: 110000, collect: { id: 7119, name: 'Bacillus', count: 50 } },
  { npc: 'Vigía', npcId: 'npc_542d3c897931f11b', monster: 'Siroma', map: 'ice_dun01', x: 257, y: 96, minLevel: 90, maxLevel: 102, baseExp: 200000, jobExp: 140000, collect: { id: 7561, name: 'Glacial Heart', count: 25 } },
  { npc: 'Deadman', npcId: 'npc_a95d69c18ef4b980', monster: 'Disguise', map: 'nif_fild01', x: 332, y: 327, minLevel: 95, maxLevel: 105, baseExp: 200000, jobExp: 140000 },
  { npc: 'Deadman', npcId: 'npc_a95d69c18ef4b980', monster: 'Loli Ruri', map: 'nif_fild01', x: 332, y: 327, minLevel: 100, maxLevel: 110, baseExp: 332000, jobExp: 239500 },
  { npc: 'Explorador', npcId: 'npc_3136e3bad9067441', monster: 'Ice Titan', map: 'ice_dun03', x: 149, y: 277, minLevel: 105, maxLevel: 120, baseExp: 420000, jobExp: 300000, collect: { id: 6253, name: 'Cold Ice', count: 25 } },
  { npc: 'Minero', npcId: 'npc_f26af6658551df24', monster: 'Magmaring', map: 've_fild03', x: 329, y: 110, minLevel: 105, maxLevel: 120, baseExp: 420000, jobExp: 300000, collect: { id: 7097, name: 'Burning Heart', count: 50 } },
];
