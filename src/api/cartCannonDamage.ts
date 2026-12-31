/** Cart Cannon renewal damage, matching rAthena battle.cpp / status.cpp. */

import {
  ELEMENT_LABELS,
  elementMultiplier,
  normalizeElement,
  type WeaponElement,
} from './elementDamage';
import type { MobDetail } from './client';

export const CART_CANNON_MAX_LV = 5;
export const CART_REMODELING_MIN = 2;
export const CART_REMODELING_MAX = 5;
export const GENETIC_MAX_BASE_LEVEL = 175;
export const GENETIC_MAX_STAT = 130;

export type StatInputMode = 'final' | 'base';
export type WeaponStatKind = 'ranged' | 'melee';
export type DamageRoll = 'min' | 'avg' | 'max';

export interface Cannonball {
  id: number;
  name: string;
  element: WeaponElement;
  attack: number;
}

export const CANNONBALLS: Cannonball[] = [
  { id: 18000, name: 'Cannon Ball', element: 'Neutral', attack: 100 },
  { id: 18004, name: 'Iron Cannon Ball', element: 'Neutral', attack: 250 },
  { id: 18008, name: 'Fire Cannon Ball', element: 'Fire', attack: 120 },
  { id: 18005, name: 'Ice Cannon Ball', element: 'Water', attack: 120 },
  { id: 18007, name: 'Stone Cannon Ball', element: 'Earth', attack: 120 },
  { id: 18006, name: 'Lightning Cannon Ball', element: 'Wind', attack: 120 },
  { id: 18009, name: 'Poison Cannon Ball', element: 'Poison', attack: 120 },
  { id: 18001, name: 'Holy Cannon Ball', element: 'Holy', attack: 120 },
  { id: 18002, name: 'Dark Cannon Ball', element: 'Dark', attack: 120 },
  { id: 18003, name: 'Soul Cannon Ball', element: 'Ghost', attack: 120 },
];

const REFINE_ATK: Record<number, number[]> = {
  1: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 48, 51, 54, 57, 60],
  2: [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 80, 85, 90, 95, 100],
  3: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 112, 119, 126, 133, 140],
  4: [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91, 98, 105, 160, 170, 180, 190, 200],
};

export interface CartCannonMods {
  race: Record<string, number>;
  size: Record<string, number>;
  element: Record<string, number>;
  mobClass: Record<string, number>;
  ignoreDefRace: Record<string, number>;
  longAtkRate: number;
  atkRate: number;
  skillAtk: number;
}

export const EMPTY_MODS: CartCannonMods = {
  race: {},
  size: {},
  element: {},
  mobClass: {},
  ignoreDefRace: {},
  longAtkRate: 0,
  atkRate: 0,
  skillAtk: 0,
};

export interface CartCannonInput {
  skillLv: number;
  remodelingLv: number;
  baseLevel: number;
  intStat: number;
  patk: number;
  mode: StatInputMode;
  statusAtk: number;
  weaponSideAtk: number;
  str: number;
  dex: number;
  luk: number;
  weaponKind: WeaponStatKind;
  weaponAtk: number;
  weaponLevel: number;
  refine: number;
  extraWeaponAtk: number;
  extraEquipAtk: number;
  cannonballId: number;
  mods: CartCannonMods;
}

export interface DamageAgainstMob {
  min: number;
  avg: number;
  max: number;
  oneshot: boolean;
  hitsMin: number;
  hitsAvg: number;
  plant: boolean;
  bestBall: Cannonball;
  bestElementLabel: string;
  usedBall: Cannonball;
  usedElementLabel: string;
}

const RACE_ALIASES: Record<string, string> = {
  formless: 'Formless',
  undead: 'Undead',
  brute: 'Brute',
  plant: 'Plant',
  insect: 'Insect',
  fish: 'Fish',
  demon: 'Demon',
  demihuman: 'DemiHuman',
  demi_human: 'DemiHuman',
  angel: 'Angel',
  dragon: 'Dragon',
  player_human: 'Player_Human',
  player_doram: 'Player_Doram',
};

const SIZE_ALIASES: Record<string, string> = {
  small: 'Small',
  medium: 'Medium',
  large: 'Large',
  big: 'Large',
};

export function emptyMods(): CartCannonMods {
  return {
    race: {},
    size: {},
    element: {},
    mobClass: {},
    ignoreDefRace: {},
    longAtkRate: 0,
    atkRate: 0,
    skillAtk: 0,
  };
}

export function addBonus(target: Record<string, number>, key: string, value: number): void {
  if (!key || !Number.isFinite(value) || value === 0) return;
  target[key] = (target[key] || 0) + value;
}

export function mergeMods(base: CartCannonMods, extra: CartCannonMods): CartCannonMods {
  const out = emptyMods();
  const mergeMap = (dst: Record<string, number>, src: Record<string, number>) => {
    for (const [key, value] of Object.entries(src)) addBonus(dst, key, value);
  };
  mergeMap(out.race, base.race);
  mergeMap(out.race, extra.race);
  mergeMap(out.size, base.size);
  mergeMap(out.size, extra.size);
  mergeMap(out.element, base.element);
  mergeMap(out.element, extra.element);
  mergeMap(out.mobClass, base.mobClass);
  mergeMap(out.mobClass, extra.mobClass);
  mergeMap(out.ignoreDefRace, base.ignoreDefRace);
  mergeMap(out.ignoreDefRace, extra.ignoreDefRace);
  out.longAtkRate = base.longAtkRate + extra.longAtkRate;
  out.atkRate = base.atkRate + extra.atkRate;
  out.skillAtk = base.skillAtk + extra.skillAtk;
  return out;
}

export function cannonballById(id: number): Cannonball {
  return CANNONBALLS.find((ball) => ball.id === id) ?? CANNONBALLS[0];
}

export function cannonballByElement(element: WeaponElement): Cannonball {
  if (element === 'Neutral') return CANNONBALLS[1];
  return CANNONBALLS.find((ball) => ball.element === element) ?? CANNONBALLS[0];
}

function iDiv(value: number, divisor: number): number {
  return Math.trunc(value / divisor);
}

function applyCardfix(damage: number, cardfix: number): number {
  return damage - iDiv(damage * (1000 - Math.max(0, cardfix)), 1000);
}

function attrFix(damage: number, attack: WeaponElement, defense: WeaponElement, level: number): number {
  return iDiv(damage * elementMultiplier(attack, defense, level), 100);
}

export function cartCannonSkillRatio(skillLv: number, remodelingLv: number, intStat: number, baseLevel: number): number {
  const remodeling = Math.min(CART_REMODELING_MAX, Math.max(0, remodelingLv));
  const divisor = Math.max(1, 6 - remodeling);
  let skillratio = 100;
  skillratio += -100 + (250 + 20 * remodeling) * skillLv + iDiv(2 * intStat, divisor);
  if (baseLevel > 99) {
    skillratio = iDiv(skillratio * baseLevel, 100);
  }
  return skillratio;
}

export function refineAtk(weaponLevel: number, refine: number): number {
  const table = REFINE_ATK[weaponLevel] ?? REFINE_ATK[1];
  const index = Math.max(0, Math.min(20, Math.trunc(refine)));
  return table[index] ?? 0;
}

export function renewalStatusAtk(
  baseLevel: number,
  str: number,
  dex: number,
  luk: number,
  weaponKind: WeaponStatKind
): number {
  const primary = weaponKind === 'ranged' ? dex : str;
  const secondary = weaponKind === 'ranged' ? str : dex;
  return iDiv(primary * 10 + iDiv(secondary * 10, 5) + iDiv(luk * 10, 3) + iDiv(baseLevel * 10, 4), 10);
}

function bonusFor(map: Record<string, number>, key: string, allKey: string): number {
  return (map[key] || 0) + (map[allKey] || 0);
}

function raceBonus(mods: CartCannonMods, mob: NormalizedMob): number {
  let value = bonusFor(mods.race, mob.race, 'All');
  for (const group of mob.raceGroups) {
    value += mods.race[group] || 0;
  }
  return value;
}

function applyAttackerCardfix(damage: number, mods: CartCannonMods, mob: NormalizedMob, ignoreElement: boolean): number {
  if (damage === 0) return 0;
  let cardfix = 1000;
  cardfix = iDiv(cardfix * (100 + raceBonus(mods, mob)), 100);
  if (!ignoreElement) {
    cardfix = iDiv(cardfix * (100 + bonusFor(mods.element, mob.element, 'All')), 100);
  }
  cardfix = iDiv(cardfix * (100 + bonusFor(mods.size, mob.size, 'All')), 100);
  cardfix = iDiv(cardfix * (100 + bonusFor(mods.mobClass, mob.mobClass, 'All')), 100);
  return applyCardfix(damage, cardfix);
}

export interface NormalizedMob {
  id: number;
  name: string;
  level: number;
  hp: number;
  baseExp: number;
  jobExp: number;
  defense: number;
  vit: number;
  element: WeaponElement;
  elementLevel: number;
  race: string;
  size: string;
  mobClass: string;
  raceGroups: string[];
  plant: boolean;
}

export function normalizeMob(mob: MobDetail): NormalizedMob | null {
  const hp = Number(mob.hp);
  const level = Number(mob.level);
  const defense = Number(mob.defense);
  if (!Number.isFinite(hp) || hp <= 0 || !Number.isFinite(level) || !Number.isFinite(defense)) {
    return null;
  }
  const element = normalizeElement(mob.element);
  const elementLevel = Number(mob.elementLevel);
  if (!element || !Number.isInteger(elementLevel) || elementLevel < 1 || elementLevel > 4) {
    return null;
  }
  const raceRaw = String(mob.race || '').trim();
  const sizeRaw = String(mob.size || '').trim();
  const race = RACE_ALIASES[raceRaw.toLowerCase()] || raceRaw;
  const size = SIZE_ALIASES[sizeRaw.toLowerCase()] || sizeRaw;
  if (!race || !size) return null;
  const vit = mob.vit == null ? 1 : Number(mob.vit);
  const ignoreRanged = Object.entries(mob.modes || {}).some(
    ([key, value]) => value && key.replace(/_/g, '').toLowerCase() === 'ignoreranged'
  );
  const plant = race === 'Plant' || ignoreRanged;
  return {
    id: mob.id,
    name: mob.name,
    level,
    hp,
    baseExp: Number(mob.baseExp) || 0,
    jobExp: Number(mob.jobExp) || 0,
    defense,
    vit: Number.isFinite(vit) ? vit : 1,
    element,
    elementLevel,
    race,
    size,
    mobClass: String(mob.class || 'Normal'),
    raceGroups: Array.isArray(mob.raceGroups) ? mob.raceGroups.map(String) : [],
    plant,
  };
}

function softDef(mob: NormalizedMob): number {
  return iDiv(mob.level + mob.vit, 2);
}

function resolvedAttackParts(input: CartCannonInput): {
  statusAtk: number;
  weaponItemAtk: number;
  weaponAtkMin: number;
  weaponAtkMax: number;
  equipAtk: number;
  dex: number;
} {
  const weaponItemAtk =
    Math.max(0, input.weaponAtk) + (input.mode === 'base' ? Math.max(0, input.extraWeaponAtk) : 0);
  const watk = weaponItemAtk + refineAtk(input.weaponLevel, input.refine);
  const baseStat = input.weaponKind === 'ranged' ? input.dex : input.str;
  const variance = (5 * weaponItemAtk * Math.max(1, input.weaponLevel)) / 100;
  const statBonus = (weaponItemAtk * Math.max(0, baseStat)) / 200;
  const weaponAtkMin = Math.max(0, Math.trunc(watk - variance + statBonus));
  const weaponAtkMax = Math.max(0, Math.trunc(watk + variance + statBonus));

  if (input.mode === 'final') {
    const displayedWeapon = Math.max(0, input.weaponSideAtk);
    const inferredEquip = Math.max(0, displayedWeapon - watk);
    return {
      statusAtk: Math.max(0, input.statusAtk),
      weaponItemAtk,
      weaponAtkMin,
      weaponAtkMax,
      equipAtk: inferredEquip + Math.max(0, input.extraEquipAtk),
      dex: Math.max(0, input.dex),
    };
  }

  return {
    statusAtk: renewalStatusAtk(input.baseLevel, input.str, input.dex, input.luk, input.weaponKind),
    weaponItemAtk,
    weaponAtkMin,
    weaponAtkMax,
    equipAtk: Math.max(0, input.extraEquipAtk),
    dex: Math.max(0, input.dex),
  };
}

function rollWeaponAtk(parts: ReturnType<typeof resolvedAttackParts>, roll: DamageRoll): number {
  if (roll === 'min') return parts.weaponAtkMin;
  if (roll === 'max') return parts.weaponAtkMax;
  return iDiv(parts.weaponAtkMin + parts.weaponAtkMax, 2);
}

function calcDamage(
  input: CartCannonInput,
  mob: NormalizedMob,
  ball: Cannonball,
  roll: DamageRoll
): number {
  if (mob.plant) return 1;

  const parts = resolvedAttackParts(input);
  const weaponAtkRaw = rollWeaponAtk(parts, roll);
  const skillratio = cartCannonSkillRatio(input.skillLv, input.remodelingLv, input.intStat, input.baseLevel);

  let statusAtk = attrFix(parts.statusAtk, 'Neutral', mob.element, mob.elementLevel) * 2;
  let weaponAtk = attrFix(weaponAtkRaw, ball.element, mob.element, mob.elementLevel);
  let equipAtk = attrFix(parts.equipAtk, ball.element, mob.element, mob.elementLevel);
  let masteryAtk = attrFix(ball.attack, ball.element, mob.element, mob.elementLevel);

  statusAtk = applyAttackerCardfix(statusAtk, input.mods, mob, true);
  weaponAtk = applyAttackerCardfix(weaponAtk, input.mods, mob, false);
  equipAtk = applyAttackerCardfix(equipAtk, input.mods, mob, false);
  masteryAtk = applyAttackerCardfix(masteryAtk, input.mods, mob, true);

  let percentAtk = 0;
  if (input.mods.atkRate) {
    percentAtk = iDiv((weaponAtk + equipAtk) * input.mods.atkRate, 100);
  }

  let damage = statusAtk + weaponAtk + equipAtk + percentAtk;
  if (input.patk) {
    damage = Math.floor(damage * (100 + input.patk) / 100);
  }
  damage += masteryAtk;
  if (input.mods.longAtkRate) {
    damage += iDiv(damage * input.mods.longAtkRate, 100);
  }
  damage = iDiv(damage * skillratio, 100);

  let def = mob.defense;
  let sdef = softDef(mob);
  const ignore = Math.min(
    100,
    bonusFor(input.mods.ignoreDefRace, mob.race, 'All')
  );
  if (ignore) {
    def -= iDiv(def * ignore, 100);
    sdef -= iDiv(sdef * ignore, 100);
  }
  damage -= def + sdef;
  if (input.mods.skillAtk) {
    damage += iDiv(damage * input.mods.skillAtk, 100);
  }
  return Math.max(1, damage);
}

function hitsToKill(hp: number, damage: number): number {
  if (damage <= 0) return Number.POSITIVE_INFINITY;
  return Math.ceil(hp / damage);
}

export function damageAgainstMob(
  input: CartCannonInput,
  mob: NormalizedMob,
  ball: Cannonball = cannonballById(input.cannonballId)
): DamageAgainstMob {
  const min = calcDamage(input, mob, ball, 'min');
  const avg = calcDamage(input, mob, ball, 'avg');
  const max = calcDamage(input, mob, ball, 'max');
  let bestBall = ball;
  let bestAvg = avg;
  for (const candidate of CANNONBALLS) {
    const candidateAvg = calcDamage(input, mob, candidate, 'avg');
    if (candidateAvg > bestAvg) {
      bestAvg = candidateAvg;
      bestBall = candidate;
    }
  }
  return {
    min,
    avg,
    max,
    oneshot: min >= mob.hp,
    hitsMin: hitsToKill(mob.hp, min),
    hitsAvg: hitsToKill(mob.hp, avg),
    plant: mob.plant,
    bestBall,
    bestElementLabel: ELEMENT_LABELS[bestBall.element],
    usedBall: ball,
    usedElementLabel: ELEMENT_LABELS[ball.element],
  };
}

export function bestCannonballAgainst(input: CartCannonInput, mob: NormalizedMob): Cannonball {
  return damageAgainstMob(input, mob).bestBall;
}
