export interface FarmingDrop {
  id: number;
  name: string;
  nameAegis: string | null;
  type: 'normal' | 'mvp';
  chancePercent: number;
  sell: number;
  valueSource: string | null;
  expected: number;
  expectedBase: number;
  /** Hours usadas para tasar (farm/box resuelto) */
  pricingHours?: number | null;
  /** Costo de reposición lineal R = H × Zh */
  replacementZeny?: number | null;
  /** Escasez estructural S */
  scarcityFactor?: number | null;
  /** Estimado pawn P = min(cap, scale×log1p(H)×S^α) */
  marketEstimate?: number | null;
  priceScale?: number | null;
  priceScarcityAlpha?: number | null;
  priceCap?: number | null;
}

export interface FarmingSpawnMap {
  map: string;
  mapName?: string;
  amount: number;
  points: number;
  boss: boolean;
  instance: boolean;
  respawnMs: number | null;
  respawnMaxMs: number | null;
  accessDepth: number | null;
  accessHops?: number | null;
  accessFriction?: number | null;
  accessLabel: string;
  accessReachable?: boolean;
  accessChannel?: string | null;
  questGated?: boolean;
  farmDifficultyTier?: string | null;
  farmDifficultyPercentile?: number | null;
}

export interface FarmingMob {
  id: number;
  name: string;
  nameAegis: string;
  level: number;
  hp: number;
  hpStatus?: string | null;
  baseExp: number;
  jobExp: number;
  mvpExp: number;
  class: string | null;
  isMvp: boolean;
  isBoss: boolean;
  fixedDrop: boolean;
  combatThreat: number | null;
  specialtyTier: string | null;
  specialtyIndex: number | null;
  farmerPoolShare: number | null;
  killsPerHour: number | null;
  killsPerHourByTier?: Record<string, number> | null;
  oneshotDmgProxy: number | null;
  zenyPerKill: number;
  zenyPerKillBase: number;
  zenyPerKillNormal: number;
  zenyPerKillMvp: number;
  zenyPerHour: number | null;
  zenyPerHourBase: number | null;
  /** @deprecated alias of zenyPerKill */
  mzw: number;
  mzwBase: number;
  mzwNormal: number;
  mzwMvp: number;
  zenyPerHp: number;
  zenyPerHpBase: number;
  penaltyRate: number;
  dropCount: number;
  drops: FarmingDrop[];
  spawnMaps: FarmingSpawnMap[];
  spawnMapCount: number;
  spawnAmount: number;
  hasWorldSpawn: boolean;
  accessDepth: number | null;
  accessHops: number | null;
  accessFriction: number | null;
  accessLabel: string;
  accessReachable: boolean;
  accessChannel: string | null;
}

export interface FarmingMapMob {
  id: number;
  name: string;
  nameAegis: string;
  level: number;
  hp: number;
  amount: number;
  points: number;
  isMvp: boolean;
  isBoss: boolean;
  combatThreat: number | null;
  specialtyTier: string | null;
  zenyPerKill: number;
  zenyPerHour: number | null;
  killsPerHour: number | null;
  mzw: number;
  mzwBase: number;
  zenyPerHp: number;
  zenyPerHpBase: number;
}

export interface FarmingMap {
  map: string;
  mapName: string;
  accessDepth: number | null;
  accessHops: number | null;
  accessFriction: number | null;
  accessReachable: boolean;
  accessChannel: string | null;
  questGated: boolean;
  accessLabel: string;
  farmDifficultyTier: string | null;
  farmDifficultyPercentile: number | null;
  specialtyTier: string | null;
  specialtyIndex: number | null;
  combatThreatMax: number | null;
  oneshotDmgProxy: number | null;
  clearKillsPerHour: number | null;
  spawnEncountersPerHour: number | null;
  spawnDensity: number | null;
  farmerPoolShare: number | null;
  totalAmount: number;
  minRespawnMs: number | null;
  maxRespawnMs: number | null;
  mobCount: number;
  farmPackMobCount: number;
  minMobLevel: number;
  maxMobLevel: number;
  weightedZenyPerKill: number;
  zenyPerHour: number | null;
  /** @deprecated alias — prefers zenyPerHour */
  weightedMzw: number;
  weightedZenyPerHp: number;
  maxMzw: number;
  mobs: FarmingMapMob[];
}

export interface FarmingMeta {
  total: number;
  page: number;
  limit: number;
  valueSource: string;
  playerLevel: number | null;
  penaltyApplied: boolean;
}

export interface FarmingMobsResponse extends FarmingMeta {
  results: FarmingMob[];
}

export interface FarmingMapsResponse extends FarmingMeta {
  results: FarmingMap[];
}

export type FarmingParams = Record<string, string | number | boolean | undefined | null>;

function buildQuery(params: FarmingParams): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value));
    }
  }
  const query = search.toString();
  return query ? `?${query}` : '';
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`/api/farming${path}`);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Error de farmeo (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export function fetchFarmingMobs(params: FarmingParams = {}): Promise<FarmingMobsResponse> {
  return fetchJson(`/mobs${buildQuery(params)}`);
}

export function fetchFarmingMob(id: number | string, params: FarmingParams = {}): Promise<FarmingMob> {
  return fetchJson(`/mobs/${id}${buildQuery(params)}`);
}

export function fetchFarmingMaps(params: FarmingParams = {}): Promise<FarmingMapsResponse> {
  return fetchJson(`/maps${buildQuery(params)}`);
}

export function fetchFarmingMap(map: string, params: FarmingParams = {}): Promise<FarmingMap> {
  return fetchJson(`/maps/${encodeURIComponent(map)}${buildQuery(params)}`);
}
