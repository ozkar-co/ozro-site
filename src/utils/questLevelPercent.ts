import {
  baseExpTracks,
  getExpTrack,
  toNextExp,
  type ExpTrack,
} from '../data/playerExpTables';

/** maxLevel 0 / null = sin tope superior (tablones abiertos). */
export function isLevelInRange(
  level: number,
  minLevel: number,
  maxLevel: number | null | undefined,
): boolean {
  if (!Number.isFinite(level) || level < 1) return false;
  if (level < minLevel) return false;
  if (maxLevel == null || maxLevel <= 0) return true;
  return level <= maxLevel;
}

export function formatLevelRange(
  minLevel: number,
  maxLevel: number | null | undefined,
): string {
  if (maxLevel == null || maxLevel <= 0) return `${minLevel}+`;
  if (minLevel === maxLevel) return `${minLevel}`;
  return `${minLevel}–${maxLevel}`;
}

/** % de la barra de nivel que cubre `expReward`. null = no aplicable. */
export function expPercentOfLevel(
  expReward: number,
  track: ExpTrack,
  level: number,
): number | null {
  if (!Number.isFinite(expReward) || expReward < 0) return null;
  if (level < 1 || level >= track.maxLevel) return null;
  const next = toNextExp(track, level);
  if (next <= 0) return null;
  return (expReward / next) * 100;
}

/**
 * % aproximado de nivel para una misión.
 * Fuera de rango → null (mostrar N/A).
 */
export function questLevelPercent(options: {
  expReward: number;
  level: number;
  minLevel: number;
  maxLevel?: number | null;
  track: ExpTrack;
}): number | null {
  const { expReward, level, minLevel, maxLevel, track } = options;
  if (!isLevelInRange(level, minLevel, maxLevel)) return null;
  return expPercentOfLevel(expReward, track, level);
}

const pctFormat = new Intl.NumberFormat('es-AR', {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
});

/** null → N/A; 0 exacto → 0%. */
export function formatQuestPercent(value: number | null): string {
  if (value == null || !Number.isFinite(value)) return 'N/A';
  if (value === 0) return '0%';
  return `${pctFormat.format(value)}%`;
}

export function formatQuestExp(value: number): string {
  return value.toLocaleString('es-AR');
}

export const DEFAULT_BASE_TRACK_ID = 'base_175';

export function resolveBaseTrack(trackId: string): ExpTrack {
  return getExpTrack('base', trackId) ?? baseExpTracks.find((t) => t.id === DEFAULT_BASE_TRACK_ID)!;
}

export const QUEST_LEVEL_STORAGE_KEY = 'ozro-quest-player-level';
export const QUEST_TRACK_STORAGE_KEY = 'ozro-quest-base-track';

export function readStoredLevel(fallback = 99): number {
  try {
    const raw = localStorage.getItem(QUEST_LEVEL_STORAGE_KEY);
    if (!raw) return fallback;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 1) return fallback;
    return Math.floor(n);
  } catch {
    return fallback;
  }
}

export function writeStoredLevel(level: number): void {
  try {
    localStorage.setItem(QUEST_LEVEL_STORAGE_KEY, String(level));
  } catch {
    /* ignore */
  }
}

export function readStoredTrackId(fallback = DEFAULT_BASE_TRACK_ID): string {
  try {
    const raw = localStorage.getItem(QUEST_TRACK_STORAGE_KEY);
    if (!raw) return fallback;
    return getExpTrack('base', raw) ? raw : fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredTrackId(trackId: string): void {
  try {
    localStorage.setItem(QUEST_TRACK_STORAGE_KEY, trackId);
  } catch {
    /* ignore */
  }
}
