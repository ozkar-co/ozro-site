export interface LevelPenaltyData {
  schemaVersion: number;
  source: string[];
  maxLevel: number;
  minDiff: number;
  maxDiff: number;
  fill_rule?: string;
  penalties: {
    drop: { rates: number[] };
    exp: { rates: number[] };
    mvp_exp?: { rates: number[] };
    mvp_drop?: { rates: number[] };
  };
}

let penaltyPromise: Promise<LevelPenaltyData> | null = null;

export function loadLevelPenalty(): Promise<LevelPenaltyData> {
  if (!penaltyPromise) {
    penaltyPromise = fetch('/api/penalty')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`No se pudo cargar la penalización (${response.status})`);
        }
        return response.json() as Promise<LevelPenaltyData>;
      })
      .catch((error) => {
        penaltyPromise = null;
        throw error;
      });
  }
  return penaltyPromise;
}

export function penaltyRate(
  data: LevelPenaltyData | null,
  type: 'drop' | 'exp' | 'mvp_exp' | 'mvp_drop',
  levelDifference: number
): number {
  if (!data) return 100;
  const rates = data.penalties[type]?.rates;
  if (!rates || rates.length === 0) return 100;
  const index = Math.max(0, Math.min(rates.length - 1, levelDifference - data.minDiff));
  return rates[index] ?? 100;
}
