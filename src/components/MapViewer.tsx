import { useEffect, useMemo, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { MapConnection, MapDetail, MapNpcPoint, MapSpawnPoint } from '../api/client';
import {
  loadMapImages,
  resolveMapImageVariant,
  type MapImageInfo
} from '../api/mapData';
import { resolveSprite, type SpriteRect } from '../api/assets';
import { PLACEHOLDER_MOB_SPRITE } from '../api/placeholders';
import { formatFilterLabel } from '../api/databaseMappers';
import { findWorldForMap, loadWorldview, worldMapHref } from '../api/worldData';
import { rankMapElements } from '../api/elementDamage';
import AtlasSprite from './AtlasSprite';
import '../styles/Maps.css';

interface MapViewerProps {
  map: MapDetail;
}

interface MobGroup {
  mobId: number;
  name: string;
  level: number | null;
  hp: number | null;
  element: string | null;
  elementLevel: number | null;
  amount: number;
  boss: boolean;
  mvp: boolean;
  respawnMin: number | null;
  respawnMax: number | null;
  respawnUnit: string | null;
  points: MapSpawnPoint[];
  sprite: SpriteRect | string | null;
}

interface HoverCoord {
  x: number;
  y: number;
  leftPct: number;
  topPct: number;
}

const RULER_STEP = 10;
const numberFormat = new Intl.NumberFormat('es');

function formatDamagePercent(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return `${numberFormat.format(rounded)}%`;
}

function formatRespawn(min: number | null, max: number | null, unit: string | null): string | null {
  if (min == null && max == null) return null;
  const u = unit && unit !== 'ms' ? ` ${unit}` : ' ms';
  if (min != null && max != null && min !== max) {
    return `${numberFormat.format(min)}–${numberFormat.format(max)}${u}`;
  }
  const value = min ?? max;
  return value != null ? `${numberFormat.format(value)}${u}` : null;
}

function parseArrival(value: string | null): { x: number; y: number } | null {
  if (!value) return null;
  const [x, y] = value.split(',').map(Number);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return { x, y };
}

function pinStyle(x: number, y: number, mapWidth: number, mapHeight: number) {
  return {
    left: `${(x / mapWidth) * 100}%`,
    top: `${(1 - y / mapHeight) * 100}%`
  };
}

/** Pointer → RO map coords (origin bottom-left). */
function hoverFromPointer(
  e: ReactMouseEvent<HTMLElement>,
  mapWidth: number,
  mapHeight: number
): HoverCoord | null {
  const rect = e.currentTarget.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
  return {
    x: Math.round(nx * mapWidth),
    y: Math.round((1 - ny) * mapHeight),
    leftPct: nx * 100,
    topPct: ny * 100
  };
}

/** Label ticks every `step` units (checker stays at RULER_STEP via CSS). */
function rulerLabels(size: number, step = 50): number[] {
  if (size <= 0) return [0];
  const ticks: number[] = [];
  for (let v = 0; v <= size; v += step) ticks.push(v);
  if (ticks[ticks.length - 1] !== size) ticks.push(size);
  return ticks;
}

const MapViewer = ({ map }: MapViewerProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const arrival = parseArrival(searchParams.get('arrive'));
  // Deep-link focus only — selection while browsing stays in local state (like mobs).
  const focusNpcId = searchParams.get('npc')?.trim() || null;
  const [imageInfo, setImageInfo] = useState<MapImageInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedMobId, setSelectedMobId] = useState<number | null>(null);
  const [selectedNpcId, setSelectedNpcId] = useState<string | null>(null);
  const [minimapOpen, setMinimapOpen] = useState(false);
  const [rulerOn, setRulerOn] = useState(false);
  const [hoverCoord, setHoverCoord] = useState<HoverCoord | null>(null);
  const [mobsOpen, setMobsOpen] = useState(true);
  const [npcsOpen, setNpcsOpen] = useState(true);
  const [mobSprites, setMobSprites] = useState<Record<number, SpriteRect | string>>({});
  const [worldHref, setWorldHref] = useState<string | null>(null);

  const spawns = map.spawns ?? [];
  const npcs = map.npcs ?? [];
  const warps = useMemo(
    () => (map.connections ?? []).filter(
      (c) => c.fromX != null && c.fromY != null && c.to
    ),
    [map.connections]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    setSelectedMobId(null);
    setSelectedNpcId(null);
    setImageInfo(null);

    const initialNpcId = focusNpcId
      && (map.npcs ?? []).some((npc) => npc.id === focusNpcId)
      ? focusNpcId
      : null;

    loadMapImages()
      .then((index) => {
        if (cancelled) return;
        const info = index.maps[map.id];
        if (!info) {
          throw new Error(`Sin imagen de mapa en assets para ${map.id}`);
        }
        setImageInfo(info);
        setMinimapOpen(false);
        if (initialNpcId) {
          setSelectedNpcId(initialNpcId);
          setNpcsOpen(true);
          setMobsOpen(false);
        } else {
          setMobsOpen(true);
          setNpcsOpen(true);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadError(error instanceof Error ? error.message : String(error));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // focusNpcId read once per map load; same-map npc switches use the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional
  }, [map.id]);

  // Deep link ?npc= while already on this map (data key unchanged → no remount).
  useEffect(() => {
    if (!focusNpcId) return;
    if (!(map.npcs ?? []).some((npc) => npc.id === focusNpcId)) return;
    setSelectedMobId(null);
    setSelectedNpcId(focusNpcId);
    setNpcsOpen(true);
    setMobsOpen(false);
    // map.npcs read from current render; identity changes must not re-fire this.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional
  }, [focusNpcId, map.id]);

  const mobGroups = useMemo<MobGroup[]>(() => {
    const grouped = new Map<number, MobGroup>();
    for (const spawn of spawns) {
      if (spawn.mobId == null) continue;
      const current = grouped.get(spawn.mobId);
      if (current) {
        current.amount += spawn.amount;
        current.points.push(spawn);
        current.boss = current.boss || spawn.boss;
        current.mvp = current.mvp || spawn.mvp;
        if (current.respawnMin == null) current.respawnMin = spawn.respawnMin;
        if (current.respawnMax == null) current.respawnMax = spawn.respawnMax;
        if (!current.respawnUnit) current.respawnUnit = spawn.respawnUnit;
      } else {
        grouped.set(spawn.mobId, {
          mobId: spawn.mobId,
          name: spawn.mobName || `Mob #${spawn.mobId}`,
          level: spawn.level,
          hp: spawn.hp,
          element: spawn.element ?? null,
          elementLevel: spawn.elementLevel ?? null,
          amount: spawn.amount,
          boss: spawn.boss,
          mvp: spawn.mvp,
          respawnMin: spawn.respawnMin,
          respawnMax: spawn.respawnMax,
          respawnUnit: spawn.respawnUnit,
          points: [spawn],
          sprite: null
        });
      }
    }
    return [...grouped.values()].sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name, 'es'));
  }, [spawns]);

  const elementRank = useMemo(
    () => rankMapElements(mobGroups),
    [mobGroups]
  );
  const bestElement = elementRank?.[0] ?? null;

  useEffect(() => {
    let cancelled = false;
    const ids = mobGroups.map((g) => g.mobId);
    if (ids.length === 0) {
      setMobSprites({});
      return;
    }
    Promise.all(
      ids.map(async (id) => {
        const sprite = await resolveSprite(id, 'mobs/sprites');
        return [id, sprite ?? PLACEHOLDER_MOB_SPRITE] as const;
      })
    ).then((entries) => {
      if (cancelled) return;
      setMobSprites(Object.fromEntries(entries));
    });
    return () => {
      cancelled = true;
    };
  }, [mobGroups]);

  useEffect(() => {
    let cancelled = false;
    setWorldHref(null);
    loadWorldview()
      .then((worldview) => {
        if (cancelled) return;
        setWorldHref(findWorldForMap(worldview, map.id) ? worldMapHref(map.id) : null);
      })
      .catch(() => {
        if (!cancelled) setWorldHref(null);
      });
    return () => {
      cancelled = true;
    };
  }, [map.id]);

  // Canvas always uses schematic when available (coordinate-accurate).
  const activeVariant = useMemo(() => {
    if (!imageInfo) return null;
    return resolveMapImageVariant(imageInfo, 'walkable');
  }, [imageInfo]);

  const minimapVariant = imageInfo?.minimap ?? null;

  const goToWarp = (warp: MapConnection) => {
    if (!warp.to) return;
    const hasArrival = warp.toX != null && warp.toY != null;
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('tab', 'maps');
      params.set('map', warp.to!);
      params.delete('q');
      params.delete('run');
      params.delete('npc');
      if (hasArrival) params.set('arrive', `${warp.toX},${warp.toY}`);
      else params.delete('arrive');
      return params;
    });
  };

  const visibleNpcs = useMemo(
    () => npcs.filter((npc) => npc.x != null && npc.y != null && !(npc.x === 0 && npc.y === 0)),
    [npcs]
  );

  const clearSelection = () => {
    setSelectedMobId(null);
    setSelectedNpcId(null);
    setMobsOpen(true);
    setNpcsOpen(true);
  };

  const selectMob = (mobId: number | null) => {
    if (mobId == null || selectedMobId === mobId) {
      clearSelection();
      return;
    }
    setSelectedNpcId(null);
    setSelectedMobId(mobId);
    setMobsOpen(true);
    setNpcsOpen(false);
  };

  const selectNpc = (npcId: string | null) => {
    if (npcId == null || selectedNpcId === npcId) {
      clearSelection();
      return;
    }
    setSelectedMobId(null);
    setSelectedNpcId(npcId);
    setNpcsOpen(true);
    setMobsOpen(false);
  };

  const listedMobs = selectedMobId != null
    ? mobGroups.filter((g) => g.mobId === selectedMobId)
    : mobGroups;
  const listedNpcs = selectedNpcId != null
    ? visibleNpcs.filter((n) => n.id === selectedNpcId)
    : visibleNpcs;
  const showMobsSection = mobGroups.length > 0 && (selectedNpcId == null);
  const showNpcsSection = visibleNpcs.length > 0 && (selectedMobId == null);

  const mapW = imageInfo?.mapWidth ?? map.width ?? 1;
  const mapH = imageInfo?.mapHeight ?? map.height ?? 1;
  const filtered = selectedMobId != null || selectedNpcId != null;
  const xTickPct = (RULER_STEP / Math.max(mapW, 1)) * 100;
  const yTickPct = (RULER_STEP / Math.max(mapH, 1)) * 100;
  const xLabels = rulerLabels(mapW);
  const yLabels = rulerLabels(mapH);

  const onCanvasPointerMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!rulerOn || !activeVariant) return;
    setHoverCoord(hoverFromPointer(e, mapW, mapH));
  };

  const onCanvasPointerLeave = () => {
    setHoverCoord(null);
  };

  if (loadError) {
    return (
      <div className="map-viewer-embed">
        <div className="maps-empty" role="alert">{loadError}</div>
      </div>
    );
  }

  return (
    <div className="map-viewer-embed">
      <div className="maps-detail-toolbar">
        <div className="maps-viewer-stats">
          {numberFormat.format(map.spawnSpecies)} especies ·{' '}
          {numberFormat.format(map.spawnAmount)} mobs ·{' '}
          {numberFormat.format(map.npcCount)} NPCs ·{' '}
          {numberFormat.format(warps.length)} warps
        </div>
        <div className="maps-toolbar-actions">
          <button
            type="button"
            className={`maps-ruler-toggle${rulerOn ? ' is-active' : ''}`}
            aria-pressed={rulerOn}
            title={rulerOn ? 'Ocultar regla y coordenadas' : 'Mostrar regla y coordenadas'}
            onClick={() => {
              setRulerOn((on) => {
                if (on) setHoverCoord(null);
                return !on;
              });
            }}
          >
            <svg className="maps-ruler-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M4 20V4h3v2h2v2H7v2h2v2H7v2h2v2H7v2h2v2H4zm6 0v-3h2v-2h2v2h2v-2h2v2h2v-2h2v5H10z"
              />
            </svg>
            <span>Regla</span>
          </button>
          {minimapVariant && (
            <button
              type="button"
              className="maps-minimap-button"
              onClick={() => setMinimapOpen(true)}
            >
              Ver minimap
            </button>
          )}
          {worldHref && (
            <Link className="maps-world-link" to={worldHref}>
              Ver en el mapa del mundo
            </Link>
          )}
        </div>
      </div>

      <div className="maps-layout">
        <div className="maps-viewer">
          <div
            className={`maps-canvas${filtered ? ' is-filtered' : ''}${rulerOn ? ' is-ruler-on' : ''}`}
            style={activeVariant ? {
              aspectRatio: `${activeVariant.variant.width} / ${activeVariant.variant.height}`,
              ['--ruler-x-tick' as string]: `${xTickPct}%`,
              ['--ruler-y-tick' as string]: `${yTickPct}%`
            } : undefined}
            onMouseMove={onCanvasPointerMove}
            onMouseLeave={onCanvasPointerLeave}
          >
            {loading && <div className="maps-canvas-missing">Cargando mapa…</div>}
            {!loading && activeVariant && (
              <img
                className="maps-canvas-image"
                src={activeVariant.variant.image}
                alt={`Mapa ${map.id} (${activeVariant.source})`}
                loading="lazy"
              />
            )}

            {rulerOn && activeVariant && (
              <>
                <div className="maps-ruler maps-ruler--x" aria-hidden="true">
                  {xLabels.map((v) => (
                    <span
                      key={`x-${v}`}
                      className="maps-ruler-label"
                      style={{ left: `${(v / mapW) * 100}%` }}
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <div className="maps-ruler maps-ruler--y" aria-hidden="true">
                  {yLabels.map((v) => (
                    <span
                      key={`y-${v}`}
                      className="maps-ruler-label"
                      style={{ bottom: `${(v / mapH) * 100}%` }}
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <div className="maps-ruler maps-ruler--origin" aria-hidden="true" title="0, 0" />
              </>
            )}

            {rulerOn && hoverCoord && (
              <div
                className="maps-coord-tooltip"
                style={{ left: `${hoverCoord.leftPct}%`, top: `${hoverCoord.topPct}%` }}
              >
                {hoverCoord.x}, {hoverCoord.y}
              </div>
            )}

            {activeVariant &&
              spawns
                .filter((spawn) => spawn.x != null && spawn.y != null && !(spawn.x === 0 && spawn.y === 0))
                .map((spawn) => {
                  const active = selectedMobId != null && spawn.mobId === selectedMobId;
                  return (
                    <button
                      type="button"
                      key={spawn.id}
                      className={[
                        'maps-pin',
                        spawn.mvp ? 'is-mvp' : '',
                        !spawn.mvp && spawn.boss ? 'is-boss' : '',
                        active ? 'is-active' : '',
                        selectedMobId != null && !active ? 'is-dimmed' : ''
                      ].filter(Boolean).join(' ')}
                      style={pinStyle(spawn.x!, spawn.y!, mapW, mapH)}
                      title={`${spawn.mobName} · ×${spawn.amount} · ${spawn.x}, ${spawn.y}`}
                      onClick={() => spawn.mobId != null && selectMob(spawn.mobId)}
                    />
                  );
                })}

            {activeVariant &&
              warps.map((warp) => (
                <button
                  type="button"
                  key={warp.id}
                  className="maps-pin is-warp"
                  style={pinStyle(warp.fromX!, warp.fromY!, mapW, mapH)}
                  title={`Warp → ${warp.to}${warp.warpName ? ` (${warp.warpName})` : ''}`}
                  onClick={() => goToWarp(warp)}
                />
              ))}

            {activeVariant && arrival && !selectedNpcId && (
              <span
                className="maps-arrival"
                style={pinStyle(arrival.x, arrival.y, mapW, mapH)}
                title={`Punto de llegada · ${arrival.x}, ${arrival.y}`}
              >
                <span className="maps-arrival-label">Llegada</span>
              </span>
            )}

            {activeVariant &&
              visibleNpcs.map((npc) => {
                const active = selectedNpcId === npc.id;
                return (
                  <button
                    type="button"
                    key={npc.id}
                    className={[
                      'maps-pin',
                      'is-npc',
                      active ? 'is-active' : '',
                      selectedNpcId != null && !active ? 'is-dimmed' : ''
                    ].filter(Boolean).join(' ')}
                    style={pinStyle(npc.x!, npc.y!, mapW, mapH)}
                    title={`${npc.name}${npc.type ? ` · ${npc.type}` : ''} · ${npc.x}, ${npc.y}`}
                    onClick={() => selectNpc(npc.id)}
                  />
                );
              })}
          </div>

          <div className="maps-legend">
            <span><i className="legend-dot" /> Mob</span>
            <span><i className="legend-dot is-boss" /> Boss</span>
            <span><i className="legend-dot is-mvp" /> MVP</span>
            <span><i className="legend-dot is-npc" /> NPC</span>
            <span><i className="legend-dot is-warp" /> Warp</span>
            {arrival && <span><i className="legend-dot is-arrival" /> Llegada</span>}
          </div>
        </div>

        <aside className="maps-sidebar">
          {(selectedMobId != null || selectedNpcId != null) && (
            <button type="button" className="maps-clear-selection" onClick={clearSelection}>
              Ver todos
            </button>
          )}

          {bestElement && elementRank && (
            <div className="maps-element-pick">
              <div className="maps-element-pick-label">Mejor elemento</div>
              <div className="maps-element-pick-best">
                <strong>{bestElement.label}</strong>
                <span>{formatDamagePercent(bestElement.percent)}</span>
              </div>
              <ol className="maps-element-rank">
                {elementRank.slice(1).map((score) => (
                  <li key={score.element}>
                    <span>{score.label}</span>
                    <span>{formatDamagePercent(score.percent)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {showMobsSection && (
            <details
              className="maps-side-section"
              open={mobsOpen}
              onToggle={(event) => setMobsOpen((event.target as HTMLDetailsElement).open)}
            >
              <summary>
                Monstruos ({selectedMobId != null ? listedMobs.length : mobGroups.length}
                {selectedMobId == null ? '' : ` / ${mobGroups.length}`})
              </summary>
              <div className="maps-entity-list">
                {listedMobs.map((group) => {
                  const respawn = formatRespawn(group.respawnMin, group.respawnMax, group.respawnUnit);
                  return (
                    <button
                      type="button"
                      key={group.mobId}
                      className={`maps-entity-card${selectedMobId === group.mobId ? ' is-selected' : ''}`}
                      onClick={() => selectMob(group.mobId)}
                    >
                      <span className="maps-entity-sprite">
                        <AtlasSprite
                          sprite={mobSprites[group.mobId] ?? PLACEHOLDER_MOB_SPRITE}
                          alt={group.name}
                          fit={{ maxWidth: 40, maxHeight: 40 }}
                        />
                      </span>
                      <span className="maps-entity-body">
                        <span className="maps-entity-title">
                          {group.name}
                          {group.mvp && <span className="map-tag map-tag-mvp">MVP</span>}
                          {!group.mvp && group.boss && <span className="map-tag map-tag-boss">Boss</span>}
                        </span>
                        <span className="maps-entity-meta">
                          {group.level != null && <span>Lv {group.level}</span>}
                          {group.hp != null && <span>HP {numberFormat.format(group.hp)}</span>}
                          <span>×{numberFormat.format(group.amount)}</span>
                          {respawn && <span>{respawn}</span>}
                        </span>
                        <Link
                          className="maps-mob-link"
                          to={`/database?tab=mobs&q=${group.mobId}&run=1`}
                          onClick={(event) => event.stopPropagation()}
                        >
                          Ver ficha
                        </Link>
                      </span>
                    </button>
                  );
                })}
              </div>
            </details>
          )}

          {showNpcsSection && (
            <details
              className="maps-side-section"
              open={npcsOpen}
              onToggle={(event) => setNpcsOpen((event.target as HTMLDetailsElement).open)}
            >
              <summary>
                NPCs ({selectedNpcId != null ? listedNpcs.length : visibleNpcs.length}
                {selectedNpcId == null ? '' : ` / ${visibleNpcs.length}`})
              </summary>
              <div className="maps-entity-list">
                {listedNpcs.map((npc: MapNpcPoint) => (
                  <button
                    type="button"
                    key={npc.id}
                    className={`maps-entity-card maps-entity-card--npc${selectedNpcId === npc.id ? ' is-selected' : ''}`}
                    onClick={() => selectNpc(npc.id)}
                  >
                    <span className="maps-entity-body">
                      <span className="maps-entity-title">{npc.name}</span>
                      <span className="maps-entity-meta">
                        {npc.type && <span>{formatFilterLabel(npc.type)}</span>}
                        <span>{npc.x}, {npc.y}</span>
                      </span>
                      <Link
                        className="maps-mob-link"
                        to={`/database?tab=npcs&q=${encodeURIComponent(npc.id)}&run=1`}
                        onClick={(event) => event.stopPropagation()}
                      >
                        Ver ficha
                      </Link>
                    </span>
                  </button>
                ))}
              </div>
            </details>
          )}

          {mobGroups.length === 0 && visibleNpcs.length === 0 && (
            <div className="maps-empty">Sin monstruos ni NPCs en este mapa.</div>
          )}
        </aside>
      </div>

      {minimapOpen && minimapVariant && (
        <div
          className="item-desc-modal-backdrop"
          role="presentation"
          onClick={() => setMinimapOpen(false)}
        >
          <div
            className="item-desc-modal maps-minimap-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Minimap ${map.id}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="item-desc-modal-head">
              <div>
                <h4>Minimap</h4>
                <p className="item-desc-modal-subtitle">{map.name} ({map.id})</p>
              </div>
              <button
                type="button"
                className="item-desc-modal-close"
                onClick={() => setMinimapOpen(false)}
              >
                Cerrar
              </button>
            </div>
            <div className="maps-minimap-modal-body">
              <img
                src={minimapVariant.image}
                alt={`Minimap ${map.id}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapViewer;
