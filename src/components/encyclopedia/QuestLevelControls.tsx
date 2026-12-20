import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { baseExpTracks } from '../../data/playerExpTables';
import {
  DEFAULT_BASE_TRACK_ID,
  formatQuestPercent,
  questLevelPercent,
  readStoredLevel,
  readStoredTrackId,
  resolveBaseTrack,
  writeStoredLevel,
  writeStoredTrackId,
} from '../../utils/questLevelPercent';

export function useQuestPlayerLevel() {
  const [level, setLevelState] = useState(() => readStoredLevel(99));
  const [trackId, setTrackIdState] = useState(() =>
    readStoredTrackId(DEFAULT_BASE_TRACK_ID),
  );

  const track = useMemo(() => resolveBaseTrack(trackId), [trackId]);

  const setLevel = useCallback((next: number) => {
    const clamped = Math.min(
      Math.max(1, Math.floor(next) || 1),
      200,
    );
    setLevelState(clamped);
    writeStoredLevel(clamped);
  }, []);

  const setTrackId = useCallback((next: string) => {
    setTrackIdState(next);
    writeStoredTrackId(next);
    const resolved = resolveBaseTrack(next);
    setLevelState((prev) => {
      const clamped = Math.min(prev, resolved.maxLevel);
      writeStoredLevel(clamped);
      return clamped;
    });
  }, []);

  const percentFor = useCallback(
    (
      expReward: number,
      minLevel: number,
      maxLevel?: number | null,
    ): number | null =>
      questLevelPercent({
        expReward,
        level,
        minLevel,
        maxLevel,
        track,
      }),
    [level, track],
  );

  const formatPercent = formatQuestPercent;

  return {
    level,
    setLevel,
    trackId,
    setTrackId,
    track,
    percentFor,
    formatPercent,
  };
}

type QuestLevelControlsProps = {
  level: number;
  onLevelChange: (level: number) => void;
  trackId: string;
  onTrackChange: (trackId: string) => void;
  /** Extra controls rendered after the level/track fields (e.g. city filter). */
  children?: ReactNode;
  note?: string;
};

const QuestLevelControls = ({
  level,
  onLevelChange,
  trackId,
  onTrackChange,
  children,
  note = 'El % es aproximado según la tabla de Base EXP del servidor (barra del nivel seleccionado). Fuera de rango: N/A.',
}: QuestLevelControlsProps) => {
  const track = resolveBaseTrack(trackId);
  const [draft, setDraft] = useState(String(level));

  useEffect(() => {
    setDraft(String(level));
  }, [level]);

  const commitDraft = (raw: string) => {
    const parsed = Number(raw);
    if (!raw.trim() || !Number.isFinite(parsed)) {
      setDraft(String(level));
      return;
    }
    onLevelChange(parsed);
  };

  return (
    <div className="quest-level-controls">
      <div className="bounty-selectors">
        <label className="bounty-select-label">
          Tu nivel:
          <input
            className="bounty-select bounty-level-input"
            type="number"
            min={1}
            max={track.maxLevel}
            value={draft}
            onChange={(event) => {
              const raw = event.target.value;
              setDraft(raw);
              const parsed = Number(raw);
              if (raw.trim() && Number.isFinite(parsed) && parsed >= 1) {
                onLevelChange(parsed);
              }
            }}
            onBlur={(event) => commitDraft(event.currentTarget.value)}
            onWheel={(event) => event.currentTarget.blur()}
          />
        </label>
        <label className="bounty-select-label">
          Clase:
          <select
            className="bounty-select"
            value={trackId}
            onChange={(event) => onTrackChange(event.target.value)}
          >
            {baseExpTracks.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label} (máx. {entry.maxLevel})
              </option>
            ))}
          </select>
        </label>
        {children}
      </div>
      {note ? <p className="bounty-note quest-level-note">{note}</p> : null}
    </div>
  );
};

export default QuestLevelControls;
