/**
 * Renewal hit/flee for OzRo mob cards.
 *
 * Mob HIT  = level + DEX + 150
 * Mob FLEE = level + AGI + 100
 * Hit chance = attacker HIT − target FLEE, clamped to 5–100.
 */

export const MIN_HITRATE = 5;
export const MAX_HITRATE = 100;
export const MAX_DODGE_PERCENT = 100 - MIN_HITRATE;

const SKILL_INCREASE_AGI = 29;
const SKILL_POWER_UP = 349;
const SKILL_AGI_UP = 350;
const SKILL_HALLUCINATION_WALK = 743;

export interface MobCombatSkill {
  skillId: number | null;
  skillName: string | null;
  skillLv: number | null;
}

export interface MobHitFleeInput {
  level: number | null | undefined;
  agi: number | null | undefined;
  dex: number | null | undefined;
  skills?: MobCombatSkill[] | null;
}

export interface HitRequirement {
  hit100: number;
  hit95: number;
  flee: number;
}

export interface FleeRequirement {
  flee: number;
  hit: number;
}

export interface MobHitFleeBuff {
  key: string;
  label: string;
  hit?: HitRequirement;
  fleeNeed?: FleeRequirement;
}

export interface MobHitFleeResult {
  hit: number;
  flee: number;
  hitNeed: HitRequirement;
  fleeNeed: FleeRequirement;
  buffs: MobHitFleeBuff[];
}

const SKILL_NAME_IDS: Record<string, number> = {
  AL_INCAGI: SKILL_INCREASE_AGI,
  NPC_POWERUP: SKILL_POWER_UP,
  NPC_AGIUP: SKILL_AGI_UP,
  NPC_HALLUCINATIONWALK: SKILL_HALLUCINATION_WALK
};

function finiteInt(value: number | null | undefined): number | null {
  if (value == null || !Number.isFinite(value)) return null;
  return Math.trunc(value);
}

export function mobBaseHit(level: number, dex: number): number {
  return Math.max(1, level + dex + 150);
}

export function mobBaseFlee(level: number, agi: number): number {
  return Math.max(1, level + agi + 100);
}

export function hitNeeded(targetFlee: number, successPercent: number): number {
  return targetFlee + successPercent;
}

export function fleeNeeded(attackerHit: number, dodgePercent: number): number {
  const hitrate = Math.max(MIN_HITRATE, 100 - dodgePercent);
  return Math.max(1, attackerHit - hitrate);
}

function skillIdOf(skill: MobCombatSkill): number | null {
  if (skill.skillId != null && Number.isFinite(skill.skillId)) return skill.skillId;
  const name = skill.skillName?.trim().toUpperCase();
  if (!name) return null;
  return SKILL_NAME_IDS[name] ?? null;
}

function maxSkillLevel(skills: MobCombatSkill[] | null | undefined, skillId: number): number | null {
  let maxLv: number | null = null;
  for (const skill of skills || []) {
    if (skillIdOf(skill) !== skillId) continue;
    const lv = finiteInt(skill.skillLv) ?? 1;
    if (lv <= 0) continue;
    maxLv = maxLv == null ? lv : Math.max(maxLv, lv);
  }
  return maxLv;
}

function applyFleeBuffs(
  baseFlee: number,
  increaseAgiLv: number | null,
  agiUp: boolean,
  hallucinationWalkLv: number | null
): number {
  let flee = baseFlee;
  if (increaseAgiLv != null) flee += 2 + increaseAgiLv;
  if (agiUp) flee += 50;
  if (hallucinationWalkLv != null) flee += 50 * hallucinationWalkLv;
  if (agiUp) flee += Math.trunc(flee * 100 / 100);
  return Math.max(1, flee);
}

function applyHitBuffs(baseHit: number, powerUp: boolean): number {
  let hit = baseHit;
  if (powerUp) hit += Math.trunc(hit * 100 / 100);
  return Math.max(1, hit);
}

function hitRequirement(flee: number): HitRequirement {
  return {
    hit100: hitNeeded(flee, 100),
    hit95: hitNeeded(flee, 95),
    flee
  };
}

function fleeRequirement(hit: number): FleeRequirement {
  return {
    flee: fleeNeeded(hit, MAX_DODGE_PERCENT),
    hit
  };
}

export function computeMobHitFlee(input: MobHitFleeInput): MobHitFleeResult | null {
  const level = finiteInt(input.level);
  const agi = finiteInt(input.agi);
  const dex = finiteInt(input.dex);
  if (level == null || agi == null || dex == null) return null;

  const hit = mobBaseHit(level, dex);
  const flee = mobBaseFlee(level, agi);
  const increaseAgiLv = maxSkillLevel(input.skills, SKILL_INCREASE_AGI);
  const hallucinationWalkLv = maxSkillLevel(input.skills, SKILL_HALLUCINATION_WALK);
  const hasAgiUp = maxSkillLevel(input.skills, SKILL_AGI_UP) != null;
  const hasPowerUp = maxSkillLevel(input.skills, SKILL_POWER_UP) != null;

  const buffs: MobHitFleeBuff[] = [];

  if (increaseAgiLv != null) {
    const buffedFlee = applyFleeBuffs(flee, increaseAgiLv, false, null);
    buffs.push({
      key: 'incagi',
      label: `Increase Agi ${increaseAgiLv}`,
      hit: hitRequirement(buffedFlee)
    });
  }

  if (hasAgiUp) {
    const buffedFlee = applyFleeBuffs(flee, null, true, null);
    buffs.push({
      key: 'agiup',
      label: 'AGI Up',
      hit: hitRequirement(buffedFlee)
    });
  }

  if (hallucinationWalkLv != null) {
    const buffedFlee = applyFleeBuffs(flee, null, false, hallucinationWalkLv);
    buffs.push({
      key: 'halluwalk',
      label: `Hallucination Walk ${hallucinationWalkLv}`,
      hit: hitRequirement(buffedFlee)
    });
  }

  const fleeBuffCount = [increaseAgiLv != null, hasAgiUp, hallucinationWalkLv != null]
    .filter(Boolean).length;
  if (fleeBuffCount > 1) {
    const buffedFlee = applyFleeBuffs(flee, increaseAgiLv, hasAgiUp, hallucinationWalkLv);
    buffs.push({
      key: 'flee-stack',
      label: 'buffs de flee juntos',
      hit: hitRequirement(buffedFlee)
    });
  }

  if (hasPowerUp) {
    const buffedHit = applyHitBuffs(hit, true);
    buffs.push({
      key: 'powerup',
      label: 'Power Up',
      fleeNeed: fleeRequirement(buffedHit)
    });
  }

  return {
    hit,
    flee,
    hitNeed: hitRequirement(flee),
    fleeNeed: fleeRequirement(hit),
    buffs
  };
}
