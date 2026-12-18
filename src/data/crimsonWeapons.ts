/** Crimson (Scarlet_*) weapons and mob droppers from db/re/mob_db.yml.
 * Rate is rAthena drop rate (out of 10_000). RandomOptionGroup Group_5 on drop.
 * Regenerated manually from rathena item_db_equip + mob_db.
 */

export interface CrimsonWeaponDrop {
  mobId: number;
  name: string;
  /** Mob base level. */
  level: number | null;
  /** Drop rate out of 10_000. */
  rate: number;
}

export interface CrimsonWeapon {
  itemId: number;
  aegis: string;
  name: string;
  subtype: string;
  typeLabel: string;
  drops: CrimsonWeaponDrop[];
}

export const crimsonWeapons: CrimsonWeapon[] = [
  {
    itemId: 28705,
    aegis: "Scarlet_Dagger",
    name: "Crimson Dagger",
    subtype: "Dagger",
    typeLabel: "Daga",
    drops: [
      { mobId: 1154, name: "Pasana", level: 79, rate: 50 },
      { mobId: 2719, name: "Swift Pasana", level: 79, rate: 250 },
      { mobId: 2655, name: "Elusive Sleeper", level: 81, rate: 250 },
      { mobId: 1386, name: "Sleeper", level: 81, rate: 50 },
      { mobId: 2656, name: "Swift Sleeper", level: 81, rate: 250 },
      { mobId: 1619, name: "Porcellio", level: 85, rate: 50 },
      { mobId: 2700, name: "Solid Porcellio", level: 85, rate: 250 },
      { mobId: 2199, name: "Siorava", level: 87, rate: 50 },
      { mobId: 1106, name: "Desert Wolf", level: 103, rate: 50 },
      { mobId: 1204, name: "Ogretooth", level: 114, rate: 50 },
      { mobId: 1203, name: "Mysteltainn", level: 130, rate: 50 },
      { mobId: 2659, name: "Furious Skeleton General", level: 139, rate: 250 },
      { mobId: 1290, name: "Skeleton General", level: 139, rate: 50 },
      { mobId: 2658, name: "Skeleton General Ringlea", level: 139, rate: 250 },
    ],
  },
  {
    itemId: 13454,
    aegis: "Scarlet_Saber",
    name: "Crimson Saber",
    subtype: "1hSword",
    typeLabel: "Espada 1H",
    drops: [
      { mobId: 1154, name: "Pasana", level: 79, rate: 50 },
      { mobId: 2719, name: "Swift Pasana", level: 79, rate: 250 },
      { mobId: 1205, name: "Executioner", level: 101, rate: 50 },
      { mobId: 1204, name: "Ogretooth", level: 114, rate: 50 },
      { mobId: 1203, name: "Mysteltainn", level: 130, rate: 50 },
    ],
  },
  {
    itemId: 21015,
    aegis: "Scarlet_Twohand_Sword",
    name: "Crimson Two-Handed Sword",
    subtype: "2hSword",
    typeLabel: "Espada 2H",
    drops: [
      { mobId: 2639, name: "Furious Tamruan", level: 73, rate: 250 },
      { mobId: 1584, name: "Tamruan", level: 73, rate: 50 },
      { mobId: 1302, name: "Dark Illusion", level: 96, rate: 50 },
      { mobId: 1702, name: "Baroness of Retribution", level: 121, rate: 50 },
      { mobId: 2685, name: "Elusive Baroness of Retr", level: 121, rate: 250 },
      { mobId: 2684, name: "Furious Baroness of Retr", level: 121, rate: 250 },
      { mobId: 2686, name: "Swift Baroness of Retrib", level: 121, rate: 250 },
      { mobId: 1219, name: "Abysmal Knight", level: 122, rate: 50 },
      { mobId: 1203, name: "Mysteltainn", level: 130, rate: 50 },
      { mobId: 1829, name: "Sword Guardian", level: 133, rate: 50 },
      { mobId: 1658, name: "Egnigem Cenia", level: 141, rate: 500 },
    ],
  },
  {
    itemId: 1443,
    aegis: "Scarlet_Spear",
    name: "Crimson Spear",
    subtype: "1hSpear",
    typeLabel: "Lanza 1H",
    drops: [
      { mobId: 1215, name: "Stem Worm", level: 84, rate: 50 },
      { mobId: 2641, name: "Swift Stem Worm", level: 84, rate: 250 },
      { mobId: 1993, name: "Naga", level: 117, rate: 50 },
    ],
  },
  {
    itemId: 1498,
    aegis: "Scarlet_Lance",
    name: "Crimson Lance",
    subtype: "2hSpear",
    typeLabel: "Lanza 2H",
    drops: [
      { mobId: 1320, name: "Owl Duke", level: 92, rate: 50 },
      { mobId: 2721, name: "Owl Duke Ringleader", level: 92, rate: 250 },
      { mobId: 1030, name: "Anacondaq", level: 100, rate: 50 },
      { mobId: 2904, name: "Furious Anacondaq", level: 100, rate: 250 },
      { mobId: 1259, name: "Gryphon", level: 105, rate: 250 },
    ],
  },
  {
    itemId: 28106,
    aegis: "Scarlet_Twohand_Axe",
    name: "Crimson Two-Handed Axe",
    subtype: "2hAxe",
    typeLabel: "Hacha 2H",
    drops: [
      { mobId: 1135, name: "Kobold", level: 101, rate: 50 },
      { mobId: 2767, name: "Furious Majoruros", level: 107, rate: 250 },
      { mobId: 1310, name: "Majoruros", level: 107, rate: 50 },
      { mobId: 2353, name: "Minorous (Nightmare)", level: 121, rate: 50 },
    ],
  },
  {
    itemId: 16040,
    aegis: "Scarlet_Mace",
    name: "Crimson Mace",
    subtype: "Mace",
    typeLabel: "Maza",
    drops: [
      { mobId: 2778, name: "Elusive Jing Guai", level: 80, rate: 250 },
      { mobId: 1517, name: "Jing Guai", level: 80, rate: 50 },
      { mobId: 1155, name: "Petite", level: 86, rate: 50 },
      { mobId: 2715, name: "Solid Petite", level: 86, rate: 250 },
      { mobId: 2714, name: "Swift Petite", level: 86, rate: 250 },
      { mobId: 1143, name: "Marionette", level: 90, rate: 50 },
      { mobId: 2761, name: "Marionette Ringleader", level: 90, rate: 250 },
      { mobId: 2647, name: "Solid Solider", level: 92, rate: 250 },
      { mobId: 1316, name: "Solider", level: 92, rate: 50 },
      { mobId: 1296, name: "Kobold Leader", level: 112, rate: 50 },
      { mobId: 1301, name: "Am Mut", level: 141, rate: 50 },
    ],
  },
  {
    itemId: 1680,
    aegis: "Scarlet_Rod",
    name: "Crimson Rod",
    subtype: "Staff",
    typeLabel: "Báculo 1H",
    drops: [
      { mobId: 1102, name: "Bathory", level: 86, rate: 50 },
      { mobId: 2885, name: "Furious Bathory", level: 86, rate: 250 },
      { mobId: 2692, name: "Laurell Weinder Ringlead", level: 133, rate: 250 },
    ],
  },
  {
    itemId: 2025,
    aegis: "Scarlet_Staff",
    name: "Crimson Two-Handed Staff",
    subtype: "2hStaff",
    typeLabel: "Báculo 2H",
    drops: [
      { mobId: 1320, name: "Owl Duke", level: 92, rate: 50 },
      { mobId: 2721, name: "Owl Duke Ringleader", level: 92, rate: 250 },
      { mobId: 1303, name: "Giant Hornet", level: 120, rate: 50 },
      { mobId: 2821, name: "Giant Hornet Ringleader", level: 120, rate: 250 },
    ],
  },
  {
    itemId: 28604,
    aegis: "Scarlet_Bible",
    name: "Crimson Bible",
    subtype: "Book",
    typeLabel: "Libro",
    drops: [
      { mobId: 2838, name: "Elusive Evil Druid", level: 80, rate: 50 },
      { mobId: 1117, name: "Evil Druid", level: 80, rate: 50 },
    ],
  },
  {
    itemId: 18130,
    aegis: "Scarlet_Bow",
    name: "Crimson Bow",
    subtype: "Bow",
    typeLabel: "Arco",
    drops: [
      { mobId: 1295, name: "Owl Baron", level: 120, rate: 50 },
      { mobId: 1830, name: "Bow Guardian", level: 132, rate: 50 },
    ],
  },
  {
    itemId: 28007,
    aegis: "Scarlet_Katar",
    name: "Crimson Katar",
    subtype: "Katar",
    typeLabel: "Katar",
    drops: [
      { mobId: 2792, name: "Furious Injustice", level: 95, rate: 250 },
      { mobId: 1257, name: "Injustice", level: 95, rate: 50 },
    ],
  },
  {
    itemId: 1839,
    aegis: "Scarlet_Knuckle",
    name: "Crimson Knuckles",
    subtype: "Knuckle",
    typeLabel: "Nudillos",
    drops: [
      { mobId: 2072, name: "Jaguar", level: 71, rate: 50 },
      { mobId: 1631, name: "Green Maiden", level: 82, rate: 50 },
      { mobId: 1408, name: "Bloody Butterfly", level: 94, rate: 50 },
      { mobId: 2883, name: "Swift Bloody Butterfly", level: 94, rate: 250 },
      { mobId: 1736, name: "Aliot", level: 112, rate: 50 },
    ],
  },
  {
    itemId: 1939,
    aegis: "Scarlet_Viollin",
    name: "Crimson Violin",
    subtype: "Musical",
    typeLabel: "Instrumento",
    drops: [
      { mobId: 1404, name: "Miyabi Doll", level: 85, rate: 50 },
      { mobId: 2746, name: "Miyabi Doll Ringleader", level: 85, rate: 250 },
      { mobId: 2617, name: "Elusive Evil Nymph", level: 97, rate: 250 },
      { mobId: 1416, name: "Evil Nymph", level: 97, rate: 50 },
      { mobId: 2621, name: "Elusive Violy", level: 118, rate: 250 },
      { mobId: 2623, name: "Solid Violy", level: 118, rate: 250 },
      { mobId: 2622, name: "Swift Violy", level: 118, rate: 250 },
      { mobId: 1390, name: "Violy", level: 118, rate: 50 },
      { mobId: 2650, name: "Elusive Lady Solace", level: 123, rate: 250 },
      { mobId: 1703, name: "Lady Solace", level: 123, rate: 50 },
    ],
  },
  {
    itemId: 1995,
    aegis: "Scarlet_Wire",
    name: "Crimson Whip",
    subtype: "Whip",
    typeLabel: "Látigo",
    drops: [
      { mobId: 1413, name: "Hermit Plant", level: 90, rate: 50 },
      { mobId: 2617, name: "Elusive Evil Nymph", level: 97, rate: 250 },
      { mobId: 1416, name: "Evil Nymph", level: 97, rate: 50 },
    ],
  },
  {
    itemId: 13127,
    aegis: "Scarlet_Revolver",
    name: "Crimson Revolver",
    subtype: "Revolver",
    typeLabel: "Revólver",
    drops: [
      { mobId: 1613, name: "Metaling", level: 81, rate: 50 },
      { mobId: 2756, name: "Metaling Ringleader", level: 81, rate: 250 },
      { mobId: 2755, name: "Solid Metaling", level: 81, rate: 250 },
      { mobId: 1628, name: "Holden", level: 85, rate: 50 },
      { mobId: 2745, name: "Solid Holden", level: 85, rate: 250 },
    ],
  },
  {
    itemId: 13327,
    aegis: "Scarlet_Huuma",
    name: "Crimson Huuma Shuriken",
    subtype: "Huuma",
    typeLabel: "Huuma",
    drops: [
      { mobId: 1405, name: "Tengu", level: 98, rate: 50 },
    ],
  },
];

export const crimsonWeaponTypes = Array.from(
  new Map(crimsonWeapons.map((w) => [w.subtype, w.typeLabel])).entries(),
).map(([subtype, typeLabel]) => ({ subtype, typeLabel }));

