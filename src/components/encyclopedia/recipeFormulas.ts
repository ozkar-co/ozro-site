/**
 * Manual success calculators from
 * rathena/docs/ozro-market/historia/brief-02/recipes_variable_formulas.md
 * make_per is compared to rnd()%10000 → percent = make_per / 100.
 */

export type AnvilKind = 'none' | 'anvil' | 'oridecon' | 'golden' | 'emperium';

const ANVIL_BONUS: Record<AnvilKind, number> = {
  none: 0,
  anvil: 0,
  oridecon: 300,
  golden: 500,
  emperium: 1000
};

function clampMakePer(makePer: number): number {
  return Math.max(1, Math.floor(makePer));
}

function toPercent(makePer: number): number {
  return Math.min(100, clampMakePer(makePer) / 100);
}

export function forgeSuccessPercent(input: {
  jobLevel: number;
  dex: number;
  luk: number;
  forgeSkillLv: number;
  weaponResearchLv: number;
  orideconSkillLv: number;
  weaponLevel: number;
  elementalStone: boolean;
  starCrumbs: number;
  anvil: AnvilKind;
  isThirdClass?: boolean;
  isBaby?: boolean;
  weaponProduceRate?: number;
}): number {
  const wlv = Math.max(0, input.weaponLevel || 0);
  let makePer =
    5000
    + (input.isThirdClass ? 1400 : Math.max(0, input.jobLevel) * 20)
    + Math.max(0, input.dex) * 10
    + Math.max(0, input.luk) * 10
    + Math.max(0, input.forgeSkillLv) * 500
    + Math.max(0, input.weaponResearchLv) * 100
    + (wlv >= 3 ? Math.max(0, input.orideconSkillLv) * 100 : 0)
    - (input.elementalStone ? 2000 : 0)
    - Math.max(0, input.starCrumbs) * 1500
    - (wlv > 1 ? wlv * 1000 : 0)
    + ANVIL_BONUS[input.anvil];

  const wpRate = input.weaponProduceRate ?? 100;
  if (wpRate !== 100) {
    makePer = (makePer * wpRate) / 100;
  }
  if (input.isBaby) {
    makePer = (makePer * 50) / 100;
  }
  return toPercent(makePer);
}

type PotionModifier = { min: number; max: number; label: string };

function potionItemModifier(aegis: string | null | undefined, name: string | null | undefined): PotionModifier {
  const key = `${aegis || ''} ${name || ''}`.toLowerCase();
  if (/red_potion|yellow_potion|white_potion|\bred potion\b|\byellow potion\b|\bwhite potion\b/.test(key)) {
    return { min: 2010, max: 3000, label: 'Poción básica (+2000 + RNG)' };
  }
  if (/alcohol/.test(key)) {
    return { min: 1010, max: 2000, label: 'Alcohol (+1000 + RNG)' };
  }
  if (/bottle_of_fire|fire_bottle|acid_bottle|man_eater|plant_bottle|mini_bottle|glistening/.test(key)) {
    return { min: 10, max: 1000, label: 'Botella (+ RNG)' };
  }
  if (/yellow_slim|yellow slim/.test(key)) {
    return { min: -500, max: -10, label: 'Yellow Slim (− RNG)' };
  }
  if (/white_slim|white slim|coating/.test(key)) {
    return { min: -1000, max: -10, label: 'Slim/Coating (− RNG)' };
  }
  return { min: 0, max: 0, label: 'Sin modificador de ítem' };
}

export function pharmacySuccessRange(input: {
  learningPotionLv: number;
  pharmacyLv: number;
  jobLevel: number;
  int: number;
  dex: number;
  luk: number;
  instructLv?: number;
  resultAegis?: string | null;
  resultName?: string | null;
  isBaby?: boolean;
  potionProduceRate?: number;
}): { minPercent: number; maxPercent: number; expectedPercent: number; modifierLabel: string } {
  const base =
    Math.max(0, input.learningPotionLv) * 50
    + Math.max(0, input.pharmacyLv) * 300
    + Math.max(0, input.jobLevel) * 20
    + Math.floor(Math.max(0, input.int) / 2) * 10
    + Math.max(0, input.dex) * 10
    + Math.max(0, input.luk) * 10
    + Math.max(0, input.instructLv || 0) * 100;

  const mod = potionItemModifier(input.resultAegis, input.resultName);
  const ppRate = input.potionProduceRate ?? 100;
  const baby = input.isBaby ? 0.5 : 1;

  const apply = (makePer: number) => {
    let value = makePer;
    if (ppRate !== 100) value = (value * ppRate) / 100;
    value *= baby;
    return toPercent(value);
  };

  const minPercent = apply(base + mod.min);
  const maxPercent = apply(base + mod.max);
  const expectedPercent = apply(base + (mod.min + mod.max) / 2);
  return { minPercent, maxPercent, expectedPercent, modifierLabel: mod.label };
}

export function cookingSuccessRange(input: {
  cookingSetLevel: number;
  baseLevel: number;
  dex: number;
  luk: number;
  itemLv: number;
  materialKinds: number;
  cookMastery?: number;
  isBaby?: boolean;
}): { minPercent: number; maxPercent: number; expectedPercent: number; locked100: boolean } {
  const setLv = Math.max(11, Math.min(20, Math.floor(input.cookingSetLevel) || 11));
  if (setLv >= 15) {
    return { minPercent: 100, maxPercent: 100, expectedPercent: 100, locked100: true };
  }

  const mastery = Math.max(0, input.cookMastery || 0);
  const L = 6 + Math.floor(mastery / 80);
  const span = Math.max(1, 30 + 5 * Math.floor(mastery / 400) - L);
  const masteryMin = L;
  const masteryMax = L + span - 1;

  const fixed =
    1200 * (setLv - 10)
    + 20 * (Math.max(0, input.baseLevel) + 1)
    + 20 * (Math.max(0, input.dex) + 1)
    - 400 * (Math.max(11, input.itemLv) - 11 + 1)
    - 10 * (100 - Math.max(0, input.luk) + 1)
    - 500 * (Math.max(1, input.materialKinds) - 1);

  const baby = input.isBaby ? 0.5 : 1;
  const noiseMin = 100;
  const noiseMax = 400;

  const apply = (masteryTerm: number, noise: number) =>
    toPercent((fixed + 100 * masteryTerm - noise) * baby);

  const candidates = [
    apply(masteryMin, noiseMax),
    apply(masteryMin, noiseMin),
    apply(masteryMax, noiseMax),
    apply(masteryMax, noiseMin)
  ];
  const minPercent = Math.min(...candidates);
  const maxPercent = Math.max(...candidates);
  const expectedPercent = apply((masteryMin + masteryMax) / 2, (noiseMin + noiseMax) / 2);
  return { minPercent, maxPercent, expectedPercent, locked100: false };
}

export function formatSuccessPercent(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const clamped = Math.max(0, Math.min(100, value));
  if (clamped >= 99.95) return '100%';
  if (clamped < 0.05) return '<0,1%';
  return `${clamped.toLocaleString('es', { maximumFractionDigits: 1 })}%`;
}
