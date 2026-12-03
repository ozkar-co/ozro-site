import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchFarmingMaps,
  fetchFarmingMob,
  fetchFarmingMobs,
  type FarmingDrop,
  type FarmingMap,
  type FarmingMob
} from '../../api/farming';
import '../../styles/Farming.css';

type Mode = 'mobs' | 'maps';
type SortMode =
  | 'zenyPerHour'
  | 'zenyPerKill'
  | 'combatThreat'
  | 'difficulty'
  | 'level'
  | 'hp'
  | 'name'
  | 'access'
  | 'killsPerHour'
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

function accessClass(hops: number | null | undefined): string {
  if (hops == null) return 'farm-access is-unknown';
  if (hops === 0) return 'farm-access is-hub';
  if (hops === 1) return 'farm-access is-close';
  if (hops === 2) return 'farm-access is-mid';
  if (hops === 3) return 'farm-access is-far';
  return 'farm-access is-deep';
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
            <th title="P = min(100M, scale×log1p(H)×S^α×cola(H)) — estimado pawn">Estimado</th>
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
              <td>{formatZeny(drop.marketEstimate)}</td>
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
          <span>Zeny/kill</span>
          <strong>{formatZeny(mob.zenyPerKill)}</strong>
        </div>
        <div>
          <span>Zeny/hora</span>
          <strong>{formatZeny(mob.zenyPerHour)}</strong>
        </div>
        <div>
          <span>Kills/hora</span>
          <strong>{formatNumber(mob.killsPerHour, 0)}</strong>
        </div>
        <div>
          <span>Amenaza</span>
          <strong>{formatThreat(mob.combatThreat)}</strong>
        </div>
        <div>
          <span>HP</span>
          <strong>{formatNumber(mob.hp)}</strong>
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
          <ul className="farm-spawn-list">
            {mob.spawnMaps.map((spawn) => (
              <li key={spawn.map}>
                <Link to={`/database?tab=maps&id=${encodeURIComponent(spawn.map)}`}>
                  {spawn.mapName || spawn.map}
                </Link>
                <span>×{spawn.amount}</span>
                <span className={accessClass(spawn.accessHops ?? spawn.accessDepth)}>
                  {spawn.accessLabel}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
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
  const [minZenyPerHour, setMinZenyPerHour] = useState('');
  const [minZenyPerKill, setMinZenyPerKill] = useState('');
  const [accessMax, setAccessMax] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [oneshotMax, setOneshotMax] = useState('');
  const [hideBoss, setHideBoss] = useState(true);
  const [useLevelAdjust, setUseLevelAdjust] = useState(false);
  const [playerLevel, setPlayerLevel] = useState('99');
  const [sort, setSort] = useState<SortMode>('zenyPerHour');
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

  const level = useLevelAdjust && playerLevel.trim() !== '' ? Number(playerLevel) : null;

  useEffect(() => {
    setPage(0);
    setSelectedMob(null);
    setSelectedMap(null);
    setMapMobDetail(null);
  }, [
    mode,
    query,
    levelMin,
    levelMax,
    hpMin,
    hpMax,
    minZenyPerHour,
    minZenyPerKill,
    accessMax,
    specialty,
    difficulty,
    oneshotMax,
    hideBoss,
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
        minZenyPerHour: minZenyPerHour || undefined,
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
              level: level ?? undefined,
              penalty: useLevelAdjust && level !== null ? true : undefined
            })
          : fetchFarmingMaps({
              ...shared,
              difficulty: difficulty || undefined,
              oneshotMax: oneshotMax || undefined,
              reachableOnly: true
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
    minZenyPerHour,
    minZenyPerKill,
    accessMax,
    specialty,
    difficulty,
    oneshotMax,
    hideBoss,
    useLevelAdjust,
    level,
    sort,
    page,
    limit,
    retryToken
  ]);

  useEffect(() => {
    if (!selectedMob && !selectedMap) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMob(null);
        setSelectedMap(null);
        setMapMobDetail(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedMob, selectedMap]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const sortOptions = useMemo<[SortMode, string][]>(() => {
    if (mode === 'mobs') {
      return [
        ['zenyPerHour', 'Zeny/hora'],
        ['zenyPerKill', 'Zeny/kill'],
        ['combatThreat', 'Amenaza'],
        ['killsPerHour', 'Kills/hora'],
        ['level', 'Nivel'],
        ['hp', 'HP'],
        ['access', 'Acceso'],
        ['spawnAmount', 'Spawn'],
        ['name', 'Nombre']
      ];
    }
    return [
      ['zenyPerHour', 'Zeny/hora'],
      ['zenyPerKill', 'Zeny/kill'],
      ['difficulty', 'Dificultad'],
      ['combatThreat', 'Amenaza'],
      ['access', 'Acceso'],
      ['level', 'Nivel máx.'],
      ['totalAmount', 'Spawn'],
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

  return (
    <section className="farm-panel">
      <div className="farm-intro">
        <h2>Calculadora de farmeo</h2>
        <p>
          Ranking de mobs y mapas por zeny de venta a NPC. Combina drops ×
          <code> sell_effective</code> con kills/hora y dificultad de
          <code> ozro_acq_*</code>.           El estimado pawn es
          <code> P = min(100M, scale × log1p(H) × S^α × cola(H))</code>
          (liquidez de rarezas hacia ~100M; el farmeo a NPC sigue siendo el motor de zeny).
          {' '}
          <Link to="/encyclopedia?tab=worldmap">Ver mapa del mundo</Link>
        </p>
      </div>

      <div className="farm-controls">
        <div className="farm-mode">
          <button
            type="button"
            className={mode === 'mobs' ? 'active' : ''}
            onClick={() => {
              setMode('mobs');
              setSort('zenyPerHour');
            }}
          >
            Por mob
          </button>
          <button
            type="button"
            className={mode === 'maps' ? 'active' : ''}
            onClick={() => {
              setMode('maps');
              setSort('zenyPerHour');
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
          <span>Nivel mín.</span>
          <input type="number" min="1" value={levelMin} onChange={(e) => setLevelMin(e.target.value)} />
        </label>
        <label className="farm-field">
          <span>Nivel máx.</span>
          <input type="number" min="1" value={levelMax} onChange={(e) => setLevelMax(e.target.value)} />
        </label>

        {mode === 'mobs' && (
          <>
            <label className="farm-field">
              <span>HP mín.</span>
              <input type="number" min="0" value={hpMin} onChange={(e) => setHpMin(e.target.value)} />
            </label>
            <label className="farm-field">
              <span>HP máx.</span>
              <input type="number" min="0" value={hpMax} onChange={(e) => setHpMax(e.target.value)} />
            </label>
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
          <span>Z/hora mín.</span>
          <input
            type="number"
            min="0"
            value={minZenyPerHour}
            onChange={(e) => setMinZenyPerHour(e.target.value)}
          />
        </label>

        <label className="farm-field">
          <span>Acceso máx. (saltos)</span>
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
            {useLevelAdjust && (
              <label className="farm-field">
                <span>Tu nivel</span>
                <input
                  type="number"
                  min="1"
                  value={playerLevel}
                  onChange={(e) => setPlayerLevel(e.target.value)}
                />
              </label>
            )}
          </>
        )}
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
              <tr>
                <th>Mob</th>
                <th>Nv</th>
                <th>HP</th>
                <th>Amenaza</th>
                <th>Spec</th>
                <th>Z/kill</th>
                <th>Z/hora</th>
                <th>Acceso</th>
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
                  <td>{formatZeny(mob.zenyPerHour)}</td>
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
              <tr>
                <th>Mapa</th>
                <th>Dificultad</th>
                <th>Spec</th>
                <th>Oneshot</th>
                <th>Z/kill</th>
                <th>Z/hora</th>
                <th>Acceso</th>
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
                  <td>{formatZeny(map.zenyPerHour)}</td>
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

      {selectedMob && (
        <div className="farm-modal" onClick={() => setSelectedMob(null)}>
          <div className="farm-modal-card" onClick={(event) => event.stopPropagation()}>
            <MobDetail mob={selectedMob} onClose={() => setSelectedMob(null)} />
          </div>
        </div>
      )}

      {selectedMap && (
        <div className="farm-modal" onClick={() => setSelectedMap(null)}>
          <div className="farm-modal-card" onClick={(event) => event.stopPropagation()}>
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
                <button
                  type="button"
                  className="farm-close"
                  onClick={() => setSelectedMap(null)}
                  aria-label="Cerrar"
                >
                  ×
                </button>
              </div>

              <div className="farm-detail-metrics">
                <div>
                  <span>Zeny/hora</span>
                  <strong>{formatZeny(selectedMap.zenyPerHour)}</strong>
                </div>
                <div>
                  <span>Zeny/kill (pack)</span>
                  <strong>{formatZeny(selectedMap.weightedZenyPerKill)}</strong>
                </div>
                <div>
                  <span>Clear k/h</span>
                  <strong>{formatNumber(selectedMap.clearKillsPerHour, 0)}</strong>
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
                    <span>{formatZeny(mob.zenyPerHour)}</span>
                  </button>
                ))}
              </div>

              {mapMobDetail && (
                <MobDetail mob={mapMobDetail} onClose={() => setMapMobDetail(null)} />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FarmingCalculator;
