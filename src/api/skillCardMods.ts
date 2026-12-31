import type { ItemDetail } from './client';
import {
  addBonus,
  emptyMods,
  mergeMods,
  type CartCannonMods,
} from './cartCannonDamage';

export type CardModGroup =
  | 'skill'
  | 'ranged'
  | 'race'
  | 'size'
  | 'element'
  | 'class'
  | 'atk'
  | 'ignoreDef';

export interface ParsedCard {
  id: number;
  name: string;
  group: CardModGroup;
  summary: string;
  conditional: boolean;
  mods: CartCannonMods;
}

const RACE_MAP: Record<string, string> = {
  RC_Formless: 'Formless',
  RC_Undead: 'Undead',
  RC_Brute: 'Brute',
  RC_Plant: 'Plant',
  RC_Insect: 'Insect',
  RC_Fish: 'Fish',
  RC_Demon: 'Demon',
  RC_DemiHuman: 'DemiHuman',
  RC_Angel: 'Angel',
  RC_Dragon: 'Dragon',
  RC_Player_Human: 'Player_Human',
  RC_Player_Doram: 'Player_Doram',
  RC_All: 'All',
  RC_Boss: 'Boss',
  RC_NonBoss: 'NonBoss',
  RC_NonDemiHuman: 'NonDemiHuman',
  Race_Formless: 'Formless',
  Race_Undead: 'Undead',
  Race_Brute: 'Brute',
  Race_Plant: 'Plant',
  Race_Insect: 'Insect',
  Race_Fish: 'Fish',
  Race_Demon: 'Demon',
  Race_Demihuman: 'DemiHuman',
  Race_Angel: 'Angel',
  Race_Dragon: 'Dragon',
  Race_All: 'All',
};

const SIZE_MAP: Record<string, string> = {
  Size_Small: 'Small',
  Size_Medium: 'Medium',
  Size_Large: 'Large',
  Size_All: 'All',
  SZ_SMALL: 'Small',
  SZ_MEDIUM: 'Medium',
  SZ_BIG: 'Large',
  SZ_ALL: 'All',
};

const ELEMENT_MAP: Record<string, string> = {
  Ele_Neutral: 'Neutral',
  Ele_Water: 'Water',
  Ele_Earth: 'Earth',
  Ele_Fire: 'Fire',
  Ele_Wind: 'Wind',
  Ele_Poison: 'Poison',
  Ele_Holy: 'Holy',
  Ele_Dark: 'Dark',
  Ele_Ghost: 'Ghost',
  Ele_Undead: 'Undead',
  Ele_All: 'All',
};

const CLASS_MAP: Record<string, string> = {
  Class_Normal: 'Normal',
  Class_Boss: 'Boss',
  Class_Guardian: 'Guardian',
  Class_Battlefield: 'Battlefield',
  Class_Event: 'Event',
  Class_All: 'All',
  CLASS_NORMAL: 'Normal',
  CLASS_BOSS: 'Boss',
  CLASS_GUARDIAN: 'Guardian',
  CLASS_BATTLEFIELD: 'Battlefield',
  CLASS_EVENT: 'Event',
  CLASS_ALL: 'All',
};

function stripComments(script: string): string {
  return script.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\/\/.*$/gm, ' ');
}

function parseNumber(raw: string): number | null {
  const value = Number(raw.trim());
  return Number.isFinite(value) ? value : null;
}

function groupFor(mods: CartCannonMods): CardModGroup | null {
  if (mods.skillAtk) return 'skill';
  if (mods.longAtkRate) return 'ranged';
  if (Object.keys(mods.race).length) return 'race';
  if (Object.keys(mods.size).length) return 'size';
  if (Object.keys(mods.element).length) return 'element';
  if (Object.keys(mods.mobClass).length) return 'class';
  if (mods.atkRate) return 'atk';
  if (Object.keys(mods.ignoreDefRace).length) return 'ignoreDef';
  return null;
}

function summarize(mods: CartCannonMods): string {
  const parts: string[] = [];
  if (mods.skillAtk) parts.push(`Cart Cannon +${mods.skillAtk}%`);
  if (mods.longAtkRate) parts.push(`Distancia +${mods.longAtkRate}%`);
  if (mods.atkRate) parts.push(`ATK +${mods.atkRate}%`);
  for (const [key, value] of Object.entries(mods.race)) parts.push(`Raza ${key} +${value}%`);
  for (const [key, value] of Object.entries(mods.size)) parts.push(`Tamaño ${key} +${value}%`);
  for (const [key, value] of Object.entries(mods.element)) parts.push(`Elemento ${key} +${value}%`);
  for (const [key, value] of Object.entries(mods.mobClass)) parts.push(`Clase ${key} +${value}%`);
  for (const [key, value] of Object.entries(mods.ignoreDefRace)) parts.push(`Ignora DEF ${key} ${value}%`);
  return parts.join(' · ');
}

export function parseCardScript(script: string | null | undefined): CartCannonMods | null {
  if (!script) return null;
  const text = stripComments(script);
  const mods = emptyMods();
  const bonus2 = [...text.matchAll(/bonus2\s+(b\w+)\s*,\s*([^,]+)\s*,\s*([^;]+);/gi)];
  const bonus1 = [...text.matchAll(/bonus\s+(b\w+)\s*,\s*([^;]+);/gi)];

  for (const match of bonus2) {
    const kind = match[1];
    const arg = match[2].replace(/["']/g, '').trim();
    const value = parseNumber(match[3]);
    if (value == null) continue;
    if (kind === 'bAddRace' && arg === 'RC_Boss') {
      addBonus(mods.mobClass, 'Boss', value);
    } else if (kind === 'bAddRace2') {
      addBonus(mods.race, arg.replace(/^RC2_/i, ''), value);
    } else if (kind === 'bAddRace') {
      addBonus(mods.race, RACE_MAP[arg] || arg, value);
    } else if (kind === 'bAddSize') {
      addBonus(mods.size, SIZE_MAP[arg] || arg, value);
    } else if (kind === 'bAddEle') {
      addBonus(mods.element, ELEMENT_MAP[arg] || arg, value);
    } else if (kind === 'bAddClass') {
      addBonus(mods.mobClass, CLASS_MAP[arg] || arg, value);
    } else if (kind === 'bIgnoreDefRace' || kind === 'bIgnoreDefRaceRate') {
      addBonus(mods.ignoreDefRace, RACE_MAP[arg] || arg, value);
    } else if (kind === 'bSkillAtk' && arg === 'GN_CARTCANNON') {
      mods.skillAtk += value;
    }
  }

  for (const match of bonus1) {
    const kind = match[1];
    const value = parseNumber(match[2]);
    if (value == null) continue;
    if (kind === 'bLongAtkRate') mods.longAtkRate += value;
    if (kind === 'bAtkRate') mods.atkRate += value;
  }

  return groupFor(mods) ? mods : null;
}

export function parseApplicableCard(item: ItemDetail): ParsedCard | null {
  const mods = parseCardScript(item.script);
  if (!mods) return null;
  const group = groupFor(mods);
  if (!group) return null;
  return {
    id: item.id,
    name: item.name,
    group,
    summary: summarize(mods),
    conditional: /\bif\s*\(/.test(item.script || ''),
    mods,
  };
}

export function combineSelectedCards(cards: ParsedCard[], selectedIds: number[]): CartCannonMods {
  const selected = new Set(selectedIds);
  return cards
    .filter((card) => selected.has(card.id))
    .reduce((acc, card) => mergeMods(acc, card.mods), emptyMods());
}

export const CARD_GROUP_LABELS: Record<CardModGroup, string> = {
  skill: 'Cart Cannon',
  ranged: 'Daño a distancia',
  race: 'Raciales',
  size: 'Tamaño',
  element: 'Elemento',
  class: 'Clase',
  atk: 'ATK %',
  ignoreDef: 'Ignorar DEF',
};
