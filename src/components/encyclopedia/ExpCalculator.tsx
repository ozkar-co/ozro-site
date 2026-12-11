import { useMemo, useState } from 'react';
import {
  baseExpTracks,
  jobExpTracks,
  cumulativeExp,
  remainingExpToMax,
  toNextExp,
  totalExpToMax,
  type ExpTrack,
  type ExpTrackKind,
} from '../../data/playerExpTables';
import '../../styles/ExpCalculator.css';

const intFormat = new Intl.NumberFormat('es');
const pctFormat = new Intl.NumberFormat('es', {
  maximumFractionDigits: 4,
  minimumFractionDigits: 0,
});

function formatExp(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return intFormat.format(Math.round(value));
}

function formatPct(value: number | null): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return `${pctFormat.format(value)}%`;
}

function parseOptionalNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const value = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}

function trackList(kind: ExpTrackKind): ExpTrack[] {
  return kind === 'base' ? baseExpTracks : jobExpTracks;
}

const ExpCalculator = () => {
  const [kind, setKind] = useState<ExpTrackKind>('base');
  const [trackId, setTrackId] = useState(baseExpTracks[0].id);
  const [levelRaw, setLevelRaw] = useState('1');
  const [amountRaw, setAmountRaw] = useState('');
  const [pctRaw, setPctRaw] = useState('');

  const tracks = trackList(kind);
  const track = tracks.find((entry) => entry.id === trackId) ?? tracks[0];

  const switchKind = (next: ExpTrackKind) => {
    setKind(next);
    const list = trackList(next);
    setTrackId(list[0].id);
    setLevelRaw('1');
  };

  const levelParsed = Number(levelRaw);
  const levelOk =
    Number.isFinite(levelParsed) &&
    levelParsed >= 1 &&
    levelParsed <= track.maxLevel;
  const level = levelOk ? Math.floor(levelParsed) : 1;

  const amount = parseOptionalNumber(amountRaw);
  const pctInput = parseOptionalNumber(pctRaw);
  const pct =
    pctInput == null ? 0 : Math.min(100, Math.max(0, pctInput));

  const next = toNextExp(track, level);
  const barExp = level >= track.maxLevel ? 0 : (next * pct) / 100;
  const collected = cumulativeExp(track, level, barExp);
  const remaining = remainingExpToMax(track, level, barExp);
  const totalMax = totalExpToMax(track);
  const towardMaxPct = totalMax > 0 ? (collected / totalMax) * 100 : 100;
  const amountOfLevelPct =
    amount != null && next > 0 ? (amount / next) * 100 : null;

  const tableRows = useMemo(() => {
    const rows: { level: number; toNext: number; cumulative: number }[] = [];
    let running = 0;
    for (let lv = 1; lv <= track.maxLevel; lv += 1) {
      const step = lv < track.maxLevel ? (track.toNext[lv] ?? 0) : 0;
      rows.push({ level: lv, toNext: step, cumulative: running });
      running += step;
    }
    return rows;
  }, [track]);

  return (
    <div className="exp-panel">
      <section className="exp-card">
        <div className="exp-tabs" role="tablist" aria-label="Tipo de experiencia">
          <button
            type="button"
            role="tab"
            aria-selected={kind === 'base'}
            className={kind === 'base' ? 'is-active' : undefined}
            onClick={() => switchKind('base')}
          >
            Base EXP
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={kind === 'job'}
            className={kind === 'job' ? 'is-active' : undefined}
            onClick={() => switchKind('job')}
          >
            Job EXP
          </button>
        </div>

        <div className="exp-controls">
          <label className="exp-field exp-field-wide">
            <span>Tabla</span>
            <select
              value={track.id}
              onChange={(event) => {
                setTrackId(event.target.value);
                setLevelRaw('1');
              }}
            >
              {tracks.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.label} (max {entry.maxLevel})
                </option>
              ))}
            </select>
          </label>

          <label className="exp-field">
            <span>Nivel</span>
            <input
              type="number"
              min={1}
              max={track.maxLevel}
              value={levelRaw}
              onChange={(event) => setLevelRaw(event.target.value)}
            />
          </label>

          <label className="exp-field">
            <span>EXP (monto)</span>
            <input
              type="text"
              inputMode="decimal"
              placeholder="Opcional"
              value={amountRaw}
              onChange={(event) => setAmountRaw(event.target.value)}
            />
          </label>

          <label className="exp-field">
            <span>% barra</span>
            <input
              type="text"
              inputMode="decimal"
              placeholder="0"
              value={pctRaw}
              onChange={(event) => setPctRaw(event.target.value)}
            />
          </label>
        </div>

        <div className="exp-results">
          <div className="exp-stat">
            <span>Para subir</span>
            <strong>
              {level >= track.maxLevel ? 'Máximo' : formatExp(next)}
            </strong>
          </div>
          <div className="exp-stat">
            <span>Monto vs nivel</span>
            <strong>{formatPct(amountOfLevelPct)}</strong>
          </div>
          <div className="exp-stat">
            <span>Acumulado</span>
            <strong>{formatExp(collected)}</strong>
          </div>
          <div className="exp-stat">
            <span>Falta al max</span>
            <strong>{formatExp(remaining)}</strong>
          </div>
          <div className="exp-stat">
            <span>Progreso al max</span>
            <strong>{formatPct(towardMaxPct)}</strong>
          </div>
        </div>

        <div className="exp-table-wrap">
          <table className="exp-table">
            <thead>
              <tr>
                <th>Nivel</th>
                <th>A siguiente</th>
                <th>Acumulado</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row) => (
                <tr
                  key={row.level}
                  className={levelOk && row.level === level ? 'is-current' : undefined}
                >
                  <td>{row.level}</td>
                  <td>
                    {row.level >= track.maxLevel ? '—' : formatExp(row.toNext)}
                  </td>
                  <td>{formatExp(row.cumulative)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ExpCalculator;
