/** Renewal weapon-vs-armor element table from db/re/attr_fix.yml. Values are %. */

export const WEAPON_ELEMENTS = [
  'Neutral',
  'Water',
  'Earth',
  'Fire',
  'Wind',
  'Poison',
  'Holy',
  'Dark',
  'Ghost',
  'Undead'
] as const;

export type WeaponElement = (typeof WEAPON_ELEMENTS)[number];

export const ELEMENT_LABELS: Record<WeaponElement, string> = {
  Neutral: 'Neutral',
  Water: 'Agua',
  Earth: 'Tierra',
  Fire: 'Fuego',
  Wind: 'Viento',
  Poison: 'Veneno',
  Holy: 'Sagrado',
  Dark: 'Sombra',
  Ghost: 'Fantasma',
  Undead: 'No-muerto'
};

const ATTR: Record<number, Record<WeaponElement, Record<WeaponElement, number>>> = {
  1: {
    Neutral: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 100, Holy: 100, Dark: 100, Ghost: 90, Undead: 100 },
    Water: { Neutral: 100, Water: 25, Earth: 100, Fire: 150, Wind: 90, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Earth: { Neutral: 100, Water: 100, Earth: 25, Fire: 90, Wind: 150, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Fire: { Neutral: 100, Water: 90, Earth: 150, Fire: 25, Wind: 100, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 125 },
    Wind: { Neutral: 100, Water: 150, Earth: 90, Fire: 100, Wind: 25, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Poison: { Neutral: 100, Water: 150, Earth: 150, Fire: 150, Wind: 150, Poison: 0, Holy: 75, Dark: 75, Ghost: 75, Undead: 75 },
    Holy: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 75, Holy: 0, Dark: 125, Ghost: 100, Undead: 125 },
    Dark: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 75, Holy: 125, Dark: 0, Ghost: 100, Undead: 0 },
    Ghost: { Neutral: 90, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 75, Holy: 90, Dark: 90, Ghost: 125, Undead: 100 },
    Undead: { Neutral: 100, Water: 100, Earth: 100, Fire: 90, Wind: 100, Poison: 75, Holy: 125, Dark: 0, Ghost: 100, Undead: 0 }
  },
  2: {
    Neutral: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 100, Holy: 100, Dark: 100, Ghost: 70, Undead: 100 },
    Water: { Neutral: 100, Water: 0, Earth: 100, Fire: 175, Wind: 80, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Earth: { Neutral: 100, Water: 100, Earth: 0, Fire: 80, Wind: 175, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Fire: { Neutral: 100, Water: 80, Earth: 175, Fire: 0, Wind: 100, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 150 },
    Wind: { Neutral: 100, Water: 175, Earth: 80, Fire: 100, Wind: 0, Poison: 150, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Poison: { Neutral: 100, Water: 150, Earth: 150, Fire: 150, Wind: 150, Poison: 0, Holy: 75, Dark: 75, Ghost: 75, Undead: 50 },
    Holy: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 75, Holy: 0, Dark: 150, Ghost: 100, Undead: 150 },
    Dark: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 75, Holy: 150, Dark: 0, Ghost: 100, Undead: 0 },
    Ghost: { Neutral: 70, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 75, Holy: 80, Dark: 80, Ghost: 150, Undead: 125 },
    Undead: { Neutral: 100, Water: 100, Earth: 100, Fire: 80, Wind: 100, Poison: 50, Holy: 150, Dark: 0, Ghost: 125, Undead: 0 }
  },
  3: {
    Neutral: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 100, Holy: 100, Dark: 100, Ghost: 50, Undead: 100 },
    Water: { Neutral: 100, Water: 0, Earth: 100, Fire: 200, Wind: 70, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Earth: { Neutral: 100, Water: 100, Earth: 0, Fire: 70, Wind: 200, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Fire: { Neutral: 100, Water: 70, Earth: 200, Fire: 0, Wind: 100, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 175 },
    Wind: { Neutral: 100, Water: 200, Earth: 70, Fire: 100, Wind: 0, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Poison: { Neutral: 100, Water: 125, Earth: 125, Fire: 125, Wind: 125, Poison: 0, Holy: 50, Dark: 50, Ghost: 50, Undead: 25 },
    Holy: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 50, Holy: 0, Dark: 175, Ghost: 100, Undead: 175 },
    Dark: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 50, Holy: 175, Dark: 0, Ghost: 100, Undead: 0 },
    Ghost: { Neutral: 50, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 50, Holy: 70, Dark: 70, Ghost: 175, Undead: 150 },
    Undead: { Neutral: 100, Water: 100, Earth: 100, Fire: 70, Wind: 100, Poison: 25, Holy: 175, Dark: 0, Ghost: 150, Undead: 0 }
  },
  4: {
    Neutral: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 100, Holy: 100, Dark: 100, Ghost: 0, Undead: 100 },
    Water: { Neutral: 100, Water: 0, Earth: 100, Fire: 200, Wind: 60, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Earth: { Neutral: 100, Water: 100, Earth: 0, Fire: 60, Wind: 200, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Fire: { Neutral: 100, Water: 60, Earth: 200, Fire: 0, Wind: 100, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 200 },
    Wind: { Neutral: 100, Water: 200, Earth: 60, Fire: 100, Wind: 0, Poison: 125, Holy: 100, Dark: 100, Ghost: 100, Undead: 100 },
    Poison: { Neutral: 100, Water: 125, Earth: 125, Fire: 125, Wind: 125, Poison: 0, Holy: 50, Dark: 50, Ghost: 50, Undead: 0 },
    Holy: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 50, Holy: 0, Dark: 200, Ghost: 100, Undead: 200 },
    Dark: { Neutral: 100, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 50, Holy: 200, Dark: 0, Ghost: 100, Undead: 0 },
    Ghost: { Neutral: 0, Water: 100, Earth: 100, Fire: 100, Wind: 100, Poison: 50, Holy: 60, Dark: 60, Ghost: 200, Undead: 175 },
    Undead: { Neutral: 100, Water: 100, Earth: 100, Fire: 60, Wind: 100, Poison: 0, Holy: 200, Dark: 0, Ghost: 175, Undead: 0 }
  }
};

const ELEMENT_SET = new Set<string>(WEAPON_ELEMENTS);

export interface MapElementTarget {
  amount: number;
  element: string | null | undefined;
  elementLevel: number | null | undefined;
}

export interface ElementScore {
  element: WeaponElement;
  label: string;
  percent: number;
}

export function normalizeElement(value: string | null | undefined): WeaponElement | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const key = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
  return ELEMENT_SET.has(key) ? (key as WeaponElement) : null;
}

export function elementMultiplier(
  attack: WeaponElement,
  defense: WeaponElement,
  level: number
): number {
  const table = ATTR[level]?.[attack];
  const value = table?.[defense];
  return value == null ? 100 : value;
}

/**
 * Rank weapon elements for a map.
 * Score is the spawn-weighted average damage % so scarce mobs (plants) barely move it.
 */
export function rankMapElements(targets: MapElementTarget[]): ElementScore[] | null {
  const usable: Array<{ amount: number; element: WeaponElement; level: number }> = [];
  let total = 0;

  for (const target of targets) {
    const amount = Number(target.amount);
    if (!Number.isFinite(amount) || amount <= 0) continue;
    const element = normalizeElement(target.element);
    const level = Number(target.elementLevel);
    if (!element || !Number.isInteger(level) || level < 1 || level > 4) continue;
    usable.push({ amount, element, level });
    total += amount;
  }

  if (usable.length === 0 || total <= 0) return null;

  const scores = WEAPON_ELEMENTS.map((attack) => {
    let weighted = 0;
    for (const mob of usable) {
      weighted += mob.amount * elementMultiplier(attack, mob.element, mob.level);
    }
    return {
      element: attack,
      label: ELEMENT_LABELS[attack],
      percent: weighted / total
    };
  });

  scores.sort((a, b) => {
    if (b.percent !== a.percent) return b.percent - a.percent;
    return WEAPON_ELEMENTS.indexOf(a.element) - WEAPON_ELEMENTS.indexOf(b.element);
  });

  return scores;
}
