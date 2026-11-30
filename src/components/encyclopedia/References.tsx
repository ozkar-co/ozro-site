import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiClient, type MobSummary } from '../../api/client';
import {
  loadLevelPenalty,
  penaltyRate,
  type LevelPenaltyData
} from '../../api/penaltyData';
import '../../styles/References.css';

const numberFormat = new Intl.NumberFormat('es');

function formatExp(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return numberFormat.format(Math.round(value));
}

function formatDiff(difference: number): string {
  return difference > 0 ? `+${difference}` : String(difference);
}

type ChartPoint = {
  playerLevel: number;
  difference: number;
  exp: number;
  drop: number;
};

function PenaltyChart({
  points,
  currentLevel
}: {
  points: ChartPoint[];
  currentLevel: number | null;
}) {
  if (points.length < 2) return null;

  const width = 560;
  const height = 180;
  const padL = 36;
  const padR = 12;
  const padT = 14;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const minY = 0;
  const maxY = Math.max(150, ...points.map((p) => Math.max(p.exp, p.drop)));
  const minX = points[0].playerLevel;
  const maxX = points[points.length - 1].playerLevel;
  const xSpan = Math.max(1, maxX - minX);
  const ySpan = Math.max(1, maxY - minY);

  const xOf = (level: number) => padL + ((level - minX) / xSpan) * innerW;
  const yOf = (rate: number) => padT + innerH - ((rate - minY) / ySpan) * innerH;

  const toPath = (key: 'exp' | 'drop') =>
    points
      .map((point, index) => {
        const x = xOf(point.playerLevel);
        const y = yOf(point[key]);
        return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const yTicks = [0, 50, 100, Math.round(maxY)].filter(
    (value, index, list) => list.indexOf(value) === index
  );
  const current = currentLevel != null && Number.isFinite(currentLevel)
    ? points.find((p) => p.playerLevel === Math.round(currentLevel))
    : null;

  return (
    <div className="ref-chart">
      <div className="ref-chart-legend">
        <span className="ref-legend-exp">EXP %</span>
        <span className="ref-legend-drop">Drop %</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Curva de penalización EXP y Drop">
        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              className="ref-chart-grid"
              x1={padL}
              x2={width - padR}
              y1={yOf(tick)}
              y2={yOf(tick)}
            />
            <text className="ref-chart-axis" x={padL - 6} y={yOf(tick) + 3} textAnchor="end">
              {tick}
            </text>
          </g>
        ))}
        <line className="ref-chart-axis-line" x1={padL} y1={padT} x2={padL} y2={height - padB} />
        <line
          className="ref-chart-axis-line"
          x1={padL}
          y1={height - padB}
          x2={width - padR}
          y2={height - padB}
        />
        <path className="ref-chart-drop" d={toPath('drop')} fill="none" />
        <path className="ref-chart-exp" d={toPath('exp')} fill="none" />
        {current && (
          <line
            className="ref-chart-current"
            x1={xOf(current.playerLevel)}
            x2={xOf(current.playerLevel)}
            y1={padT}
            y2={height - padB}
          />
        )}
        <text className="ref-chart-axis" x={padL} y={height - 8} textAnchor="start">
          Nv {minX}
        </text>
        <text className="ref-chart-axis" x={width - padR} y={height - 8} textAnchor="end">
          Nv {maxX}
        </text>
      </svg>
    </div>
  );
}

function MobSearch({
  onSelect
}: {
  onSelect: (mob: MobSummary) => void;
}) {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<MobSummary[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = term.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      setLoading(true);
      const isId = /^\d+$/.test(trimmed);
      const request = isId
        ? apiClient.getMob(trimmed).then((mob) => ({ results: mob ? [mob] : [] }))
        : apiClient.searchMobs({ q: trimmed, limit: 8, page: 1 });

      request
        .then((data) => {
          if (!cancelled) setResults(data.results);
        })
        .catch(() => {
          if (!cancelled) setResults([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [term]);

  return (
    <div className="ref-search">
      <label className="ref-field">
        <span>Buscar monstruo</span>
        <input
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Nombre o ID…"
        />
      </label>
      {loading && <div className="ref-hint">Buscando…</div>}
      {results.length > 0 && (
        <div className="ref-search-results">
          {results.map((mob) => (
            <button
              type="button"
              key={mob.id}
              onClick={() => {
                onSelect(mob);
                setTerm('');
                setResults([]);
              }}
            >
              <strong>{mob.name}</strong>
              <span>
                #{mob.id}
                {mob.level != null ? ` · Nv ${mob.level}` : ''}
                {mob.baseExp != null ? ` · EXP ${formatExp(mob.baseExp)}` : ''}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PenaltyCalculator() {
  const [data, setData] = useState<LevelPenaltyData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [playerLevel, setPlayerLevel] = useState('99');
  const [jobLevel, setJobLevel] = useState('50');
  const [mobLevel, setMobLevel] = useState('99');
  const [selectedMob, setSelectedMob] = useState<MobSummary | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadLevelPenalty()
      .then((loaded) => {
        if (!cancelled) setData(loaded);
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'No se pudo cargar la tabla');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const player = Number(playerLevel);
  const mob = Number(mobLevel);
  const maxLevel = data?.maxLevel ?? 275;
  const playerOk = Number.isFinite(player) && player >= 1;
  const mobOk = Number.isFinite(mob) && mob >= 1;
  const difference = playerOk && mobOk ? Math.round(mob) - Math.round(player) : 0;

  const expPct = penaltyRate(data, 'exp', difference);
  const dropPct = penaltyRate(data, 'drop', difference);

  const baseExp = selectedMob?.baseExp ?? null;
  const jobExp = selectedMob?.jobExp ?? null;
  const estimatedBase =
    baseExp != null && Number.isFinite(baseExp) ? baseExp * (expPct / 100) : null;
  const estimatedJob =
    jobExp != null && Number.isFinite(jobExp) ? jobExp * (expPct / 100) : null;

  const chartPoints = useMemo(() => {
    if (!data || !mobOk) return [];
    const mobLv = Math.round(mob);
    const from = Math.max(1, mobLv - 30);
    const to = Math.min(maxLevel, mobLv + 30);
    const points: ChartPoint[] = [];
    for (let level = from; level <= to; level += 1) {
      const diff = mobLv - level;
      points.push({
        playerLevel: level,
        difference: diff,
        exp: penaltyRate(data, 'exp', diff),
        drop: penaltyRate(data, 'drop', diff)
      });
    }
    return points;
  }, [data, mob, mobOk, maxLevel]);

  const selectMob = (mobRow: MobSummary) => {
    setSelectedMob(mobRow);
    if (mobRow.level != null && Number.isFinite(mobRow.level)) {
      setMobLevel(String(mobRow.level));
    }
  };

  return (
    <section className="ref-card">
      <h3>Calculadora de penalización</h3>
      <p>
        Usa la diferencia <code>nivel del mob − nivel base</code> (renewal rAthena).
        La EXP de job del monstruo se escala con la misma tabla Exp. Los drops MVP
        no tienen entrada en la tabla y no se penalizan. Fuera del rango cargado se
        mantiene el valor del extremo.
      </p>

      {error && <div className="ref-error">{error}</div>}
      {!data && !error && <div className="ref-loading">Cargando tasas…</div>}

      {data && (
        <>
          <div className="ref-controls">
            <label className="ref-field">
              <span>Nivel base</span>
              <input
                type="number"
                min="1"
                max={maxLevel}
                value={playerLevel}
                onChange={(event) => setPlayerLevel(event.target.value)}
              />
            </label>
            <label className="ref-field">
              <span>Nivel de job (opcional)</span>
              <input
                type="number"
                min="1"
                max={maxLevel}
                value={jobLevel}
                onChange={(event) => setJobLevel(event.target.value)}
              />
            </label>
            <label className="ref-field">
              <span>Nivel del mob</span>
              <input
                type="number"
                min="1"
                max={maxLevel}
                value={mobLevel}
                onChange={(event) => {
                  setMobLevel(event.target.value);
                  setSelectedMob(null);
                }}
              />
            </label>
          </div>

          <MobSearch onSelect={selectMob} />

          {selectedMob && (
            <div className="ref-selected">
              <strong>{selectedMob.name}</strong>
              <span>
                #{selectedMob.id}
                {selectedMob.level != null ? ` · Nv ${selectedMob.level}` : ''}
              </span>
              <button type="button" onClick={() => setSelectedMob(null)}>
                Quitar
              </button>
            </div>
          )}

          <div className="ref-results">
            <div>
              <span>Diferencia</span>
              <strong>{formatDiff(difference)}</strong>
            </div>
            <div>
              <span>EXP</span>
              <strong>{expPct}%</strong>
            </div>
            <div>
              <span>Drop</span>
              <strong>{dropPct}%</strong>
            </div>
            {selectedMob && (
              <>
                <div>
                  <span>Base EXP (mob)</span>
                  <strong>{formatExp(baseExp)}</strong>
                </div>
                <div>
                  <span>Job EXP (mob)</span>
                  <strong>{formatExp(jobExp)}</strong>
                </div>
                <div>
                  <span>Base EXP estimada</span>
                  <strong>{formatExp(estimatedBase)}</strong>
                </div>
                <div>
                  <span>Job EXP estimada</span>
                  <strong>{formatExp(estimatedJob)}</strong>
                </div>
              </>
            )}
          </div>

          <PenaltyChart
            points={chartPoints}
            currentLevel={playerOk ? Math.round(player) : null}
          />

          <p className="ref-hint">
            La gráfica muestra EXP% y Drop% si subes de nivel contra este mob
            (ventana Nv {chartPoints[0]?.playerLevel ?? '—'}–{chartPoints[chartPoints.length - 1]?.playerLevel ?? '—'}).
            {jobLevel.trim() !== '' && (
              <>
                {' '}
                Tu job nv {jobLevel} no cambia la tabla; solo la EXP de job recibida
                usa el mismo %.
              </>
            )}
          </p>
        </>
      )}
    </section>
  );
}

const References = () => (
  <div className="ref-panel">
    <div className="ref-intro">
      <h2>Calculadora de penalización</h2>
      <p>
        Estima EXP y drop según la diferencia de nivel entre tu personaje y el
        monstruo. Para kills y probabilidad de drops, usa la{' '}
        <Link to="/encyclopedia?tab=drops">calculadora de drops</Link>.
      </p>
    </div>
    <PenaltyCalculator />
  </div>
);

export default References;
