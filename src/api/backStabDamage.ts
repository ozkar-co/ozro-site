/** Back Stab renewal damage, matching rAthena battle.cpp / backstab.cpp. */

import {
  ELEMENT_LABELS,
  WEAPON_ELEMENTS,
  elementMultiplier,
  type WeaponElement,
} from './elementDamage';
import {
  emptyMods,
  normalizeMob,
  refineAtk,
  renewalStatusAtk,
  type CartCannonMods,
  type DamageRoll,
  type NormalizedMob,
} from './cartCannonDamage';

export const BACK_STAB_MAX_LV = 10;
export const BACK_STAB_MAX_BASE_LEVEL = 175;
export const BACK_STAB_MAX_STAT = 130;

export type BackStabWeapon = 'dagger' | 'bow' | 'other';

export const BACK_STAB_WEAPONS: Array<{ id: BackStabWeapon; label: string }> = [
  { id: 'dagger', label: 'Daga' },
  { id: 'bow', label: 'Arco' },
  { id: 'other', label: 'Otra' },
];

export interface BackStabInput {
  skillLv: number;
  baseLevel: number;
  str: number;
  dex: number;
  luk: number;
  weaponAtk: number;
  weaponLevel: number;
  refine: number;
  extraAtk: number;
  weaponElement: WeaponElement;
  weaponType: BackStabWeapon;
  patk: number;
  shortAtkRate: number;
  mods: CartCannonMods;
}

export interface BackStabDamage {
  min: number;
  avg: number;
  max: number;
  perHitMin: number;
  perHitMax: number;
  hits: number;
  oneshot: boolean;
  castsMin: number;
  castsAvg: number;
  plant: boolean;
  skillRatio: number;
  bestElement: WeaponElement;
  bestElementLabel: string;
  usedElement: WeaponElement;
  usedElementLabel: string;
}

function iDiv(value: number, divisor: number): number {
  return Math.trunc(value / divisor);
}

function applyCardfix(damage: number, cardfix: number): number {
  return damage - iDiv(damage * (1000 - Math.max(0, cardfix)), 1000);
}

function renewalAttrFix(
  damage: number,
  attack: WeaponElement,
  defense: WeaponElement,
  level: number
): number {
  const ratio = elementMultiplier(attack, defense, level);
  if (ratio === 0) return 0;
  return damage - iDiv(damage * (100 - ratio), 100);
}

function bonusFor(map: Record<string, number>, key: string, allKey: string): number {
  return (map[key] || 0) + (map[allKey] || 0);
}

function raceBonus(mods: CartCannonMods, mob: NormalizedMob): number {
  let value = bonusFor(mods.race, mob.race, 'All');
  for (const group of mob.raceGroups) value += mods.race[group] || 0;
  return value;
}

function applyAttackerCardfix(damage: number, mods: CartCannonMods, mob: NormalizedMob): number {
  if (damage === 0) return 0;
  let cardfix = 1000;
  cardfix = iDiv(cardfix * (100 + raceBonus(mods, mob)), 100);
  cardfix = iDiv(cardfix * (100 + bonusFor(mods.element, mob.element, 'All')), 100);
  cardfix = iDiv(cardfix * (100 + bonusFor(mods.size, mob.size, 'All')), 100);
  cardfix = iDiv(cardfix * (100 + bonusFor(mods.mobClass, mob.mobClass, 'All')), 100);
  return applyCardfix(damage, cardfix);
}

export function backStabSkillRatio(skillLv: number): number {
  const lv = Math.max(1, Math.min(BACK_STAB_MAX_LV, Math.trunc(skillLv)));
  return 300 + 40 * lv;
}

export function backStabHits(weaponType: BackStabWeapon): number {
  return weaponType === 'dagger' ? 2 : 1;
}

function resolvedAttackParts(input: BackStabInput): {
  statusAtk: number;
  weaponAtkMin: number;
  weaponAtkMax: number;
  equipAtk: number;
} {
  const itemAtk = Math.max(0, input.weaponAtk);
  const watk = itemAtk + refineAtk(input.weaponLevel, input.refine);
  const variance = itemAtk > 0 ? (5 * itemAtk * Math.max(1, input.weaponLevel)) / 100 : 0;
  const weaponStat = input.weaponType === 'bow' ? input.dex : input.str;
  const statBonus = (itemAtk * Math.max(0, weaponStat)) / 200;
  return {
    statusAtk: renewalStatusAtk(input.baseLevel, input.str, input.dex, input.luk),
    weaponAtkMin: Math.max(0, Math.trunc(watk - variance + statBonus)),
    weaponAtkMax: Math.max(0, Math.trunc(watk + variance + statBonus)),
    equipAtk: Math.max(0, input.extraAtk),
  };
}

function rollWeaponAtk(parts: ReturnType<typeof resolvedAttackParts>, roll: DamageRoll): number {
  if (roll === 'min') return parts.weaponAtkMin;
  if (roll === 'max') return parts.weaponAtkMax;
  return iDiv(parts.weaponAtkMin + parts.weaponAtkMax, 2);
}

function applyRes(damage: number, res: number): number {
  if (damage <= 0 || res <= 0) return damage;
  const reduction = Math.trunc((res / (res + 400)) * 80 / 100 * damage);
  return damage - reduction;
}

function calcPerHit(
  input: BackStabInput,
  mob: NormalizedMob,
  element: WeaponElement,
  roll: DamageRoll
): number {
  if (mob.ignoreMelee) return 1;

  const parts = resolvedAttackParts(input);
  const weaponAtkRaw = rollWeaponAtk(parts, roll);
  const skillratio = backStabSkillRatio(input.skillLv);

  const statusAtk = renewalAttrFix(parts.statusAtk, 'Neutral', mob.element, mob.elementLevel) * 2;
  let weaponAtk = renewalAttrFix(weaponAtkRaw, element, mob.element, mob.elementLevel);
  let equipAtk = renewalAttrFix(parts.equipAtk, element, mob.element, mob.elementLevel);

  weaponAtk = applyAttackerCardfix(weaponAtk, input.mods, mob);
  equipAtk = applyAttackerCardfix(equipAtk, input.mods, mob);

  let percentAtk = 0;
  if (input.mods.atkRate) {
    percentAtk = iDiv((weaponAtk + equipAtk) * input.mods.atkRate, 100);
  }

  let damage = statusAtk + weaponAtk + equipAtk + percentAtk;
  if (input.patk) {
    damage = Math.floor((damage * (100 + input.patk)) / 100);
  }
  if (input.shortAtkRate) {
    damage += iDiv(damage * input.shortAtkRate, 100);
  }
  damage = iDiv(damage * skillratio, 100);
  damage = applyRes(damage, mob.resistance);

  let def = mob.defense;
  let sdef = iDiv(mob.level + mob.vit, 2);
  const ignore = Math.min(100, bonusFor(input.mods.ignoreDefRace, mob.race, 'All'));
  if (ignore) {
    def -= iDiv(def * ignore, 100);
    sdef -= iDiv(sdef * ignore, 100);
  }
  if (def === -400) def = -399;
  damage = iDiv(damage * (4000 + def), 4000 + 10 * def) - sdef;
  if (input.mods.skillAtk) {
    damage += iDiv(damage * input.mods.skillAtk, 100);
  }
  return Math.max(1, damage);
}

function castsToKill(hp: number, damage: number): number {
  if (damage <= 0) return Number.POSITIVE_INFINITY;
  return Math.ceil(hp / damage);
}

export function damageAgainstMob(
  input: BackStabInput,
  mob: NormalizedMob,
  element: WeaponElement = input.weaponElement
): BackStabDamage {
  const hits = backStabHits(input.weaponType);
  const perHitMin = calcPerHit(input, mob, element, 'min');
  const perHitAvg = calcPerHit(input, mob, element, 'avg');
  const perHitMax = calcPerHit(input, mob, element, 'max');
  const min = perHitMin * hits;
  const avg = perHitAvg * hits;
  const max = perHitMax * hits;

  let bestElement = element;
  let bestAvg = avg;
  for (const candidate of WEAPON_ELEMENTS) {
    const candidateAvg = calcPerHit(input, mob, candidate, 'avg') * hits;
    if (candidateAvg > bestAvg) {
      bestAvg = candidateAvg;
      bestElement = candidate;
    }
  }

  return {
    min,
    avg,
    max,
    perHitMin,
    perHitMax,
    hits,
    oneshot: min >= mob.hp,
    castsMin: castsToKill(mob.hp, min),
    castsAvg: castsToKill(mob.hp, avg),
    plant: mob.ignoreMelee,
    skillRatio: backStabSkillRatio(input.skillLv),
    bestElement,
    bestElementLabel: ELEMENT_LABELS[bestElement],
    usedElement: element,
    usedElementLabel: ELEMENT_LABELS[element],
  };
}

export { emptyMods, normalizeMob };
