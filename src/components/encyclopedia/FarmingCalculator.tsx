import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchFarmingMaps,
  fetchFarmingMob,
  fetchFarmingMobs,
  type FarmingDrop,
  type FarmingMap,
  type FarmingMob,
  type FarmingSpawnMap
} from '../../api/farming';
import '../../styles/Farming.css';

type Mode = 'mobs' | 'maps';
type SortMode =
  | 'zenyPerKill'
  | 'combatThreat'
  | 'difficulty'
  | 'level'
  | 'hp'
  | 'name'
  | 'access'
  | 'totalAmount'
  | 'spawnAmount';

const SPECIALTIES = ['novice', 'capable', 'advanced', 'specialist'] as const;
const DIFFICULTIES = ['trivial', 'easy', 'medium', 'hard', 'extreme'] as const;

const numberFormat = new Intl.NumberFormat('es');

function formatZeny(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return `${numberFormat.format(Math.round(value))} z`;
}

function formatNumber(value: number | null | undefined, digits = 0): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return numberFormat.format(Number(value.toFixed(digits)));
}

function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

function formatThreat(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return value.toFixed(1);
}

function formatDurationSeconds(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) {
    const minutes = seconds / 60;
    return Number.isInteger(minutes) ? `${minutes}m` : `${minutes.toFixed(1)}m`;
  }
  const hours = seconds / 3600;
  return Number.isInteger(hours) ? `${hours}h` : `${hours.toFixed(1)}h`;
}

function formatRespawn(spawn: Pick<FarmingSpawnMap, 'respawnMs' | 'respawnMaxMs'>): string {
  if (spawn.respawnMs == null || !Number.isFinite(spawn.respawnMs)) return 'respawn ?';
  const minSec = spawn.respawnMs / 1000;
  const maxSec =
    spawn.respawnMaxMs != null && Number.isFinite(spawn.respawnMaxMs)
      ? spawn.respawnMaxMs / 1000
      : minSec;
  if (Math.abs(maxSec - minSec) < 0.05) return formatDurationSeconds(minSec);
  return `${formatDurationSeconds(minSec)}–${formatDurationSeconds(maxSec)}`;
}

function accessClass(hops: number | null | undefined): string {
  if (hops == null) return 'farm-access is-unknown';
  if (hops === 0) return 'farm-access is-hub';
  if (hops === 1) return 'farm-access is-close';
  if (hops === 2) return 'farm-access is-mid';
  if (hops === 3) return 'farm-access is-far';
  return 'farm-access is-deep';
}

const MOB_COLUMN_TIPS: Record<string, string> = {
  mob: 'Nombre del monstruo y su AegisName interno.',
  nv: 'Nivel del monstruo.',
  hp: 'HP efectivo del monstruo.',
  amenaza: 'Índice relativo de dificultad de combate (HP, defensa, boss, skills).',
  spec: 'Especialidad mínima sugerida para farmear este mob (novice → specialist).',
  zkill: 'Zeny esperado por kill: suma de (chance × venta NPC) de drops vendibles.',
  spawn: 'Cantidad total de spawns permanentes en mapas del mundo.',
  acceso: 'Saltos desde un hub hasta el mejor mapa donde aparece. “Sin ruta” = sin camino conocido.'
};

const MAP_COLUMN_TIPS: Record<string, string> = {
  mapa: 'Mapa del mundo y su id interno.',
  dificultad: 'Banda de dificultad del pack de farmeo del mapa (percentil de oneshot).',
  spec: 'Especialidad mínima del pack principal del mapa.',
  oneshot: 'HP del mob más duro del pack: daño orientativo para one-shot.',
  zkill: 'Zeny/kill ponderado por cantidad de spawn del pack del mapa.',
  spawn: 'Suma de amounts de spawns permanentes en el mapa.',
  acceso: 'Saltos desde un hub hasta este mapa. “Sin ruta” = sin camino conocido.'
};

function ColumnTip({
  id,
  label,
  tip,
  openId,
  onToggle
}: {
  id: string;
  label: string;
  tip: string;
  openId: string | null;
  onToggle: (id: string | null) => void;
}) {
  const open = openId === id;
  return (
    <th className={`farm-th${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="farm-th-btn"
        aria-expanded={open}
        onClick={(event) => {
          event.stopPropagation();
          onToggle(open ? null : id);
        }}
      >
        {label}
      </button>
      {open && <div className="farm-th-tip">{tip}</div>}
    </th>
  );
}

function DropTable({ drops, title }: { drops: FarmingDrop[]; title?: string }) {
  return (
    <div className="farm-drops">
      {title && <div className="farm-subtitle">{title}</div>}
      <table className="farm-drop-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Tipo</th>
            <th>Drop</th>
            <th>Venta NPC</th>
            <th>Esperado</th>
          </tr>
        </thead>
        <tbody>
          {drops.map((drop, index) => (
            <tr key={`${drop.id}-${drop.type}-${index}`}>
              <td>
                <Link to={`/database?tab=items&q=${drop.id}`}>{drop.name}</Link>
              </td>
              <td>{drop.type === 'mvp' ? 'MVP' : 'Normal'}</td>
              <td>{formatPercent(drop.chancePercent)}</td>
              <td>{formatZeny(drop.sell)}</td>
              <td>{formatZeny(drop.expected)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MobDetail({ mob, onClose }: { mob: FarmingMob; onClose: () => void }) {
  return (
    <div className="farm-detail">
      <div className="farm-detail-head">
        <div>
          <h3>{mob.name}</h3>
          <p className="farm-muted">
            {mob.nameAegis} · Nv. {mob.level}
            {mob.specialtyTier ? ` · ${mob.specialtyTier}` : ''}
          </p>
        </div>
        <button type="button" className="farm-close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
      </div>

      <div className="farm-detail-metrics">
        <div>
          <span>Zeny/kill (NPC)</span>
          <strong>{formatZeny(mob.zenyPerKill)}</strong>
        </div>
        <div>
          <span>HP</span>
          <strong>{formatNumber(mob.hp)}</strong>
        </div>
        <div>
          <span>Amenaza</span>
          <strong>{formatThreat(mob.combatThreat)}</strong>
        </div>
        <div>
          <span>Spawn total</span>
          <strong>×{formatNumber(mob.spawnAmount)}</strong>
        </div>
        <div>
          <span>Mapas</span>
          <strong>{formatNumber(mob.spawnMapCount)}</strong>
        </div>
        <div>
          <span>Acceso</span>
          <strong className={accessClass(mob.accessHops)}>{mob.accessLabel}</strong>
        </div>
      </div>

      {mob.penaltyRate !== 100 && (
        <p className="farm-note">Penalización de drop aplicada: {mob.penaltyRate}%</p>
      )}

      <DropTable drops={mob.drops} title="Drops con venta NPC" />

      {mob.spawnMaps.length > 0 && (
        <>
          <div className="farm-subtitle">Spawns permanentes</div>
          <div className="farm-spawn-list">
            {mob.spawnMaps.map((spawn) => (
              <div key={spawn.map} className="farm-spawn-row">
                <Link to={`/database?tab=maps&id=${encodeURIComponent(spawn.map)}`}>
                  {spawn.mapName || spawn.map}
                </Link>
                <span>×{spawn.amount}</span>
                <span>{formatRespawn(spawn)}</span>
                <span className={accessClass(spawn.accessHops ?? spawn.accessDepth)}>
                  {spawn.accessLabel}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function FarmModal({
  open,
  onClose,
  children
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="farm-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="farm-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}

const FarmingCalculator = () => {
  const [mode, setMode] = useState<Mode>('mobs');
  const [query, setQuery] = useState('');
  const [levelMin, setLevelMin] = useState('');
  const [levelMax, setLevelMax] = useState('');
  const [hpMin, setHpMin] = useState('');
  const [hpMax, setHpMax] = useState('');
  const [minZenyPerKill, setMinZenyPerKill] = useState('');
  const [accessMax, setAccessMax] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [oneshotMax, setOneshotMax] = useState('');
  const [hideBoss, setHideBoss] = useState(true);
  const [hideUnreachable, setHideUnreachable] = useState(true);
  const [useLevelAdjust, setUseLevelAdjust] = useState(false);
  const [playerLevel, setPlayerLevel] = useState('99');
  const [sort, setSort] = useState<SortMode>('zenyPerKill');
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(30);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mobs, setMobs] = useState<FarmingMob[]>([]);
  const [maps, setMaps] = useState<FarmingMap[]>([]);
  const [selectedMob, setSelectedMob] = useState<FarmingMob | null>(null);
  const [selectedMap, setSelectedMap] = useState<FarmingMap | null>(null);
  const [mapMobDetail, setMapMobDetail] = useState<FarmingMob | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const [openColumnTip, setOpenColumnTip] = useState<string | null>(null);

  const level = useLevelAdjust && playerLevel.trim() !== '' ? Number(playerLevel) : null;

  useEffect(() => {
    setPage(0);
    setSelectedMob(null);
    setSelectedMap(null);
    setMapMobDetail(null);
    setOpenColumnTip(null);
  }, [
    mode,
    query,
    levelMin,
    levelMax,
    hpMin,
    hpMax,
    minZenyPerKill,
    accessMax,
    specialty,
    difficulty,
    oneshotMax,
    hideBoss,
    hideUnreachable,
    useLevelAdjust,
    playerLevel,
    sort
  ]);

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError(null);

      const shared = {
        q: query || undefined,
        levelMin: levelMin || undefined,
        levelMax: levelMax || undefined,
        accessMax: accessMax || undefined,
        specialty: specialty || undefined,
        page: page + 1,
        limit,
        sort,
        order: 'desc'
      };

      const request =
        mode === 'mobs'
          ? fetchFarmingMobs({
              ...shared,
              hpMin: hpMin || undefined,
              hpMax: hpMax || undefined,
              minZenyPerKill: minZenyPerKill || undefined,
              hideBoss: hideBoss ? true : undefined,
              reachableOnly: hideUnreachable ? true : undefined,
              level: level ?? undefined,
              penalty: useLevelAdjust && level !== null ? true : undefined
            })
          : fetchFarmingMaps({
              ...shared,
              difficulty: difficulty || undefined,
              oneshotMax: oneshotMax || undefined,
              reachableOnly: hideUnreachable
            });

      request
        .then((data) => {
          if (cancelled) return;
          setTotal(data.total);
          setLimit(data.limit);
          if (mode === 'mobs') {
            setMobs(data.results as FarmingMob[]);
            setMaps([]);
          } else {
            setMaps(data.results as FarmingMap[]);
            setMobs([]);
          }
        })
        .catch((loadError: unknown) => {
          if (!cancelled) {
            setError(loadError instanceof Error ? loadError.message : 'No se pudieron cargar los datos');
            setMobs([]);
            setMaps([]);
            setTotal(0);
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    mode,
    query,
    levelMin,
    levelMax,
    hpMin,
    hpMax,
    minZenyPerKill,
    accessMax,
    specialty,
    difficulty,
    oneshotMax,
    hideBoss,
    hideUnreachable,
    useLevelAdjust,
    level,
    sort,
    page,
    limit,
    retryToken
  ]);

  useEffect(() => {
    if (openColumnTip == null) return;
    const close = () => setOpenColumnTip(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [openColumnTip]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const sortOptions = useMemo<[SortMode, string][]>(() => {
    if (mode === 'mobs') {
      return [
        ['zenyPerKill', 'Zeny/kill'],
        ['combatThreat', 'Amenaza'],
        ['spawnAmount', 'Spawn'],
        ['level', 'Nivel'],
        ['hp', 'HP'],
        ['access', 'Acceso'],
        ['name', 'Nombre']
      ];
    }
    return [
      ['zenyPerKill', 'Zeny/kill'],
      ['difficulty', 'Dificultad'],
      ['combatThreat', 'Amenaza'],
      ['totalAmount', 'Spawn'],
      ['access', 'Acceso'],
      ['level', 'Nivel máx.'],
      ['name', 'Nombre']
    ];
  }, [mode]);

  const openMapMob = async (mobId: number) => {
    try {
      const data = await fetchFarmingMob(mobId, {
        level: level ?? undefined,
        penalty: useLevelAdjust && level !== null ? true : undefined
      });
      setMapMobDetail(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'No se pudo cargar el monstruo');
    }
  };

  const closeMap = () => {
    setSelectedMap(null);
    setMapMobDetail(null);
  };

  return (
    <section className="farm-panel">
      <div className="farm-intro">
        <h2>Calculadora de farmeo</h2>
        <p>
          Planifica rutas con datos directos: zeny esperado por kill (drops × venta NPC),
          cantidad de spawn, respawn y acceso. No estima zeny/hora de combate.
          {' '}
          <Link to="/encyclopedia?tab=worldmap">Ver mapa del mundo</Link>
        </p>
      </div>

      <div className="farm-controls">
        <div className="farm-controls-row">
          <div className="farm-mode">
            <button
              type="button"
              className={mode === 'mobs' ? 'active' : ''}
              onClick={() => {
                setMode('mobs');
                setSort('zenyPerKill');
              }}
            >
              Por mob
            </button>
            <button
              type="button"
              className={mode === 'maps' ? 'active' : ''}
              onClick={() => {
                setMode('maps');
                setSort('zenyPerKill');
              }}
            >
              Por mapa
            </button>
          </div>

          <label className="farm-field farm-field-search">
            <span>Buscar</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={mode === 'mobs' ? 'Mob, item o Aegis…' : 'Mapa o mob…'}
            />
          </label>

          <label className="farm-field">
            <span>Ordenar por</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
              {sortOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="farm-controls-row">
          <div className="farm-range">
            <label className="farm-field">
              <span>Nivel mín.</span>
              <input type="number" min="1" value={levelMin} onChange={(e) => setLevelMin(e.target.value)} />
            </label>
            <label className="farm-field">
              <span>Nivel máx.</span>
              <input type="number" min="1" value={levelMax} onChange={(e) => setLevelMax(e.target.value)} />
            </label>
          </div>

          {mode === 'mobs' && (
            <>
              <div className="farm-range">
                <label className="farm-field">
                  <span>HP mín.</span>
                  <input type="number" min="0" value={hpMin} onChange={(e) => setHpMin(e.target.value)} />
                </label>
                <label className="farm-field">
                  <span>HP máx.</span>
                  <input type="number" min="0" value={hpMax} onChange={(e) => setHpMax(e.target.value)} />
                </label>
              </div>
              <label className="farm-field">
                <span>Z/kill mín.</span>
                <input
                  type="number"
                  min="0"
                  value={minZenyPerKill}
                  onChange={(e) => setMinZenyPerKill(e.target.value)}
                />
              </label>
            </>
          )}

          <label className="farm-field">
            <span>Acceso máx.</span>
            <input type="number" min="0" value={accessMax} onChange={(e) => setAccessMax(e.target.value)} />
          </label>

          <label className="farm-field">
            <span>Especialidad</span>
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
              <option value="">Todas</option>
              {SPECIALTIES.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
          </label>

          {mode === 'maps' && (
            <>
              <label className="farm-field">
                <span>Dificultad</span>
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                  <option value="">Todas</option>
                  {DIFFICULTIES.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </label>
              <label className="farm-field">
                <span>Oneshot máx.</span>
                <input
                  type="number"
                  min="0"
                  value={oneshotMax}
                  onChange={(e) => setOneshotMax(e.target.value)}
                />
              </label>
            </>
          )}
        </div>

        <div className="farm-checks">
          <label className="farm-check">
            <input
              type="checkbox"
              checked={hideUnreachable}
              onChange={(e) => setHideUnreachable(e.target.checked)}
            />
            <span>Ocultar sin ruta</span>
          </label>
          {mode === 'mobs' && (
            <>
              <label className="farm-check">
                <input
                  type="checkbox"
                  checked={hideBoss}
                  onChange={(e) => setHideBoss(e.target.checked)}
                />
                <span>Ocultar bosses</span>
              </label>
              <label className="farm-check">
                <input
                  type="checkbox"
                  checked={useLevelAdjust}
                  onChange={(e) => setUseLevelAdjust(e.target.checked)}
                />
                <span>Penalizar drop por nivel</span>
              </label>
              <label className={`farm-field farm-field-player-level${useLevelAdjust ? '' : ' is-disabled'}`}>
                <span>Tu nivel</span>
                <input
                  type="number"
                  min="1"
                  value={playerLevel}
                  disabled={!useLevelAdjust}
                  onChange={(e) => setPlayerLevel(e.target.value)}
                />
              </label>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="farm-error">
          <span>{error}</span>
          <button type="button" onClick={() => setRetryToken((n) => n + 1)}>
            Reintentar
          </button>
        </div>
      )}

      {loading && <div className="farm-loading">Calculando farmeo…</div>}

      {!loading && !error && mode === 'mobs' && (
        <div className="farm-table-wrap">
          <table className="farm-table">
            <thead>
              <tr onClick={(event) => event.stopPropagation()}>
                <ColumnTip id="mob" label="Mob" tip={MOB_COLUMN_TIPS.mob} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="nv" label="Nv" tip={MOB_COLUMN_TIPS.nv} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="hp" label="HP" tip={MOB_COLUMN_TIPS.hp} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="amenaza" label="Amenaza" tip={MOB_COLUMN_TIPS.amenaza} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="spec" label="Spec" tip={MOB_COLUMN_TIPS.spec} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="zkill" label="Z/kill" tip={MOB_COLUMN_TIPS.zkill} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="spawn" label="Spawn" tip={MOB_COLUMN_TIPS.spawn} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="acceso" label="Acceso" tip={MOB_COLUMN_TIPS.acceso} openId={openColumnTip} onToggle={setOpenColumnTip} />
              </tr>
            </thead>
            <tbody>
              {mobs.map((mob) => (
                <tr key={mob.id} onClick={() => setSelectedMob(mob)}>
                  <td>
                    <strong>{mob.name}</strong>
                    <div className="farm-muted">{mob.nameAegis}</div>
                  </td>
                  <td>{mob.level}</td>
                  <td>{formatNumber(mob.hp)}</td>
                  <td>{formatThreat(mob.combatThreat)}</td>
                  <td>{mob.specialtyTier || '—'}</td>
                  <td>{formatZeny(mob.zenyPerKill)}</td>
                  <td>×{formatNumber(mob.spawnAmount)}</td>
                  <td>
                    <span className={accessClass(mob.accessHops)}>{mob.accessLabel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && mode === 'maps' && (
        <div className="farm-table-wrap">
          <table className="farm-table">
            <thead>
              <tr onClick={(event) => event.stopPropagation()}>
                <ColumnTip id="mapa" label="Mapa" tip={MAP_COLUMN_TIPS.mapa} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="dificultad" label="Dificultad" tip={MAP_COLUMN_TIPS.dificultad} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="map-spec" label="Spec" tip={MAP_COLUMN_TIPS.spec} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="oneshot" label="Oneshot" tip={MAP_COLUMN_TIPS.oneshot} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="map-zkill" label="Z/kill" tip={MAP_COLUMN_TIPS.zkill} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="map-spawn" label="Spawn" tip={MAP_COLUMN_TIPS.spawn} openId={openColumnTip} onToggle={setOpenColumnTip} />
                <ColumnTip id="map-acceso" label="Acceso" tip={MAP_COLUMN_TIPS.acceso} openId={openColumnTip} onToggle={setOpenColumnTip} />
              </tr>
            </thead>
            <tbody>
              {maps.map((map) => (
                <tr key={map.map} onClick={() => setSelectedMap(map)}>
                  <td>
                    <strong>{map.mapName}</strong>
                    <div className="farm-muted">{map.map}</div>
                  </td>
                  <td>
                    {map.farmDifficultyTier || '—'}
                    {map.farmDifficultyPercentile != null && (
                      <div className="farm-muted">p{Math.round(map.farmDifficultyPercentile)}</div>
                    )}
                  </td>
                  <td>{map.specialtyTier || '—'}</td>
                  <td>{formatNumber(map.oneshotDmgProxy)}</td>
                  <td>{formatZeny(map.weightedZenyPerKill)}</td>
                  <td>×{formatNumber(map.totalAmount)}</td>
                  <td>
                    <span className={accessClass(map.accessHops)}>{map.accessLabel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && total === 0 && (
        <p className="farm-empty">Sin resultados con esos filtros.</p>
      )}

      {totalPages > 1 && (
        <div className="farm-pagination">
          <button type="button" disabled={page <= 0} onClick={() => setPage((p) => p - 1)}>
            Anterior
          </button>
          <span>
            {page + 1} / {totalPages} · {total.toLocaleString('es')} resultados
          </span>
          <button
            type="button"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Siguiente
          </button>
        </div>
      )}

      <FarmModal open={selectedMob != null} onClose={() => setSelectedMob(null)}>
        {selectedMob && (
          <MobDetail mob={selectedMob} onClose={() => setSelectedMob(null)} />
        )}
      </FarmModal>

      <FarmModal open={selectedMap != null} onClose={closeMap}>
        {selectedMap && (
          <div className="farm-detail">
            <div className="farm-detail-head">
              <div>
                <h3>{selectedMap.mapName}</h3>
                <p className="farm-muted">
                  {selectedMap.map}
                  {selectedMap.farmDifficultyTier
                    ? ` · ${selectedMap.farmDifficultyTier}`
                    : ''}
                  {selectedMap.specialtyTier ? ` · ${selectedMap.specialtyTier}` : ''}
                </p>
              </div>
              <button type="button" className="farm-close" onClick={closeMap} aria-label="Cerrar">
                ×
              </button>
            </div>

            <div className="farm-detail-metrics">
              <div>
                <span>Zeny/kill (pack)</span>
                <strong>{formatZeny(selectedMap.weightedZenyPerKill)}</strong>
              </div>
              <div>
                <span>Spawn total</span>
                <strong>×{formatNumber(selectedMap.totalAmount)}</strong>
              </div>
              <div>
                <span>Encuentros/h</span>
                <strong>{formatNumber(selectedMap.spawnEncountersPerHour, 0)}</strong>
              </div>
              <div>
                <span>Oneshot</span>
                <strong>{formatNumber(selectedMap.oneshotDmgProxy)}</strong>
              </div>
              <div>
                <span>Amenaza máx.</span>
                <strong>{formatThreat(selectedMap.combatThreatMax)}</strong>
              </div>
              <div>
                <span>Acceso</span>
                <strong className={accessClass(selectedMap.accessHops)}>
                  {selectedMap.accessLabel}
                </strong>
              </div>
            </div>

            <div className="farm-subtitle">Mobs del mapa</div>
            <div className="farm-map-mobs">
              {selectedMap.mobs.map((mob) => (
                <button
                  key={mob.id}
                  type="button"
                  className="farm-map-mob"
                  onClick={() => openMapMob(mob.id)}
                >
                  <span>{mob.name}</span>
                  <span>Nv. {mob.level}</span>
                  <span>×{mob.amount}</span>
                  <span>{formatZeny(mob.zenyPerKill)}</span>
                </button>
              ))}
            </div>

            {mapMobDetail && (
              <div className="farm-map-mob-detail">
                <MobDetail mob={mapMobDetail} onClose={() => setMapMobDetail(null)} />
              </div>
            )}
          </div>
        )}
      </FarmModal>
    </section>
  );
};

export default FarmingCalculator;
