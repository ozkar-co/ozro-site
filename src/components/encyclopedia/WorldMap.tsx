import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { mapDetailHref } from '../../api/databaseMappers';
import {
  findWorldForMap,
  isWorldSelectable,
  loadWorldAccess,
  loadWorldview,
  type World,
  type WorldAccess,
  type WorldAccessEntry,
  type WorldMapEntry,
  type Worldview
} from '../../api/worldData';
import '../../styles/WorldMap.css';

const TOOLTIP_WIDTH = 260;

function accessClass(depth: number | null): string {
  if (depth === null) return 'world-map-area is-unknown';
  if (depth === 0) return 'world-map-area is-hub';
  if (depth === 1) return 'world-map-area is-close';
  if (depth === 2) return 'world-map-area is-mid';
  if (depth === 3) return 'world-map-area is-far';
  return 'world-map-area is-deep';
}

function accessEntry(access: WorldAccess | null, map: string): WorldAccessEntry | null {
  return access?.maps?.[map] ?? null;
}

function mapLabel(map: WorldMapEntry): string {
  return map.name || map.map;
}

interface TooltipPosition {
  x: number;
  y: number;
}

function tooltipFromPoint(x: number, y: number): TooltipPosition {
  const width = Math.min(TOOLTIP_WIDTH, window.innerWidth - 24);
  const maxHeight = Math.min(window.innerHeight * 0.5, 280);
  return {
    x: Math.min(Math.max(12, x), Math.max(12, window.innerWidth - width - 12)),
    y: Math.min(Math.max(12, y), Math.max(12, window.innerHeight - maxHeight - 12))
  };
}

const WorldMap = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const mapParam = searchParams.get('map')?.trim() || null;
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const dismissedMapRef = useRef<string | null>(null);
  const [worldview, setWorldview] = useState<Worldview | null>(null);
  const [access, setAccess] = useState<WorldAccess | null>(null);
  const [worldId, setWorldId] = useState('midgard');
  const [selectedMap, setSelectedMap] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const setMapParam = useCallback((mapId: string | null) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('tab', 'worldmap');
      if (mapId) params.set('map', mapId);
      else params.delete('map');
      return params;
    }, { replace: true });
  }, [setSearchParams]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadWorldview(), loadWorldAccess()])
      .then(([worlds, worldAccess]) => {
        if (cancelled) return;
        setWorldview(worlds);
        setAccess(worldAccess);
        const requested = mapParam ? findWorldForMap(worlds, mapParam) : null;
        const first = worlds.worlds.find((world) => isWorldSelectable(world));
        if (requested) setWorldId(requested.id);
        else if (first) setWorldId(first.id);
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'No se pudo cargar el mapa del mundo');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // mapParam is applied after load in the effect below; initial world pick uses the first URL value.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional
  }, []);

  const selectableWorlds = useMemo(
    () => (worldview?.worlds ?? []).filter((entry) => isWorldSelectable(entry)),
    [worldview]
  );

  const world = useMemo<World | null>(
    () => selectableWorlds.find((entry) => entry.id === worldId) ?? selectableWorlds[0] ?? null,
    [selectableWorlds, worldId]
  );

  const maps = useMemo(() => {
    if (!world) return [] as WorldMapEntry[];
    return world.maps.filter((map) => map.available !== false);
  }, [world]);

  const filteredMaps = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return [] as WorldMapEntry[];
    return maps
      .filter((map) => `${map.name} ${map.map}`.toLowerCase().includes(term))
      .slice(0, 24);
  }, [maps, search]);

  const selectedEntry = useMemo(
    () => maps.find((map) => map.map === selectedMap) ?? null,
    [maps, selectedMap]
  );
  const selectedAccess = selectedMap ? accessEntry(access, selectedMap) : null;

  const closeTooltip = useCallback((clearParam = true) => {
    dismissedMapRef.current = mapParam;
    setSelectedMap(null);
    setTooltipPosition(null);
    if (clearParam) setMapParam(null);
  }, [mapParam, setMapParam]);

  const positionTooltipNearMap = useCallback((mapId: string) => {
    const area = canvasRef.current?.querySelector<HTMLElement>(`[data-map="${CSS.escape(mapId)}"]`);
    if (!area) {
      setTooltipPosition(tooltipFromPoint(window.innerWidth / 2, 120));
      return;
    }
    const rect = area.getBoundingClientRect();
    area.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
    setTooltipPosition(tooltipFromPoint(rect.left + rect.width / 2 + 10, rect.top + rect.height / 2 + 10));
  }, []);

  const selectMap = (map: string, event?: ReactMouseEvent) => {
    if (event) {
      setTooltipPosition(tooltipFromPoint(event.clientX + 14, event.clientY + 14));
    } else {
      positionTooltipNearMap(map);
    }
    dismissedMapRef.current = null;
    setSelectedMap(map);
    setSearch('');
    setMapParam(map);
  };

  useEffect(() => {
    if (!mapParam) {
      dismissedMapRef.current = null;
      return;
    }
    if (!worldview || loading) return;
    if (dismissedMapRef.current === mapParam && !selectedMap) return;
    const targetWorld = findWorldForMap(worldview, mapParam);
    if (!targetWorld) return;
    if (worldId !== targetWorld.id) {
      setWorldId(targetWorld.id);
      return;
    }
    const entry = maps.find((map) => map.map === mapParam);
    if (!entry) return;
    if (selectedMap === mapParam && tooltipPosition) return;
    setSelectedMap(mapParam);
    requestAnimationFrame(() => positionTooltipNearMap(mapParam));
  }, [mapParam, worldview, loading, worldId, maps, selectedMap, tooltipPosition, positionTooltipNearMap]);

  useEffect(() => {
    if (!selectedMap) return;

    const handlePointer = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (
        target?.closest('.world-tooltip') ||
        target?.closest('.world-map-area') ||
        target?.closest('.world-search-results')
      ) {
        return;
      }
      closeTooltip();
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeTooltip();
      }
    };

    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [selectedMap, closeTooltip]);

  return (
    <section className="world-panel">
      <div className="world-intro">
        <h2>Mapa del mundo</h2>
        <p>
          Hitboxes y nombres desde ozro-data; accesibilidad desde los 15 hubs con
          Kafra vía distancias del grafo (warps, teleports, NPCs y airships). La
          profundidad es el número de saltos desde el hub más cercano; no incluye
          requisitos de quest.
          {' '}
          <Link to="/encyclopedia?tab=farming">Ir a la calculadora de farmeo</Link>
        </p>
      </div>

      {loading && <div className="world-loading">Cargando mapa del mundo...</div>}
      {error && <div className="world-error">{error}</div>}

      {worldview && (
        <>
          {selectableWorlds.length > 1 && (
            <div className="world-worlds">
              {selectableWorlds.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className={entry.id === world?.id ? 'active' : ''}
                  onClick={() => {
                    setWorldId(entry.id);
                    closeTooltip();
                    setSearch('');
                  }}
                >
                  {entry.name}
                </button>
              ))}
            </div>
          )}

          <div className="world-controls">
            <label className="world-field world-field-search">
              <span>Buscar mapa</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nombre o ID del mapa..."
              />
            </label>
            <div className="world-legend">
              <span><i className="world-dot is-hub" /> Hub</span>
              <span><i className="world-dot is-close" /> Directo</span>
              <span><i className="world-dot is-mid" /> 2 saltos</span>
              <span><i className="world-dot is-far" /> 3 saltos</span>
              <span><i className="world-dot is-deep" /> 4+ saltos</span>
              <span><i className="world-dot is-unknown" /> NPC/Quest</span>
            </div>
          </div>

          {filteredMaps.length > 0 && (
            <div className="world-search-results">
              {filteredMaps.map((map) => {
                const mapAccess = accessEntry(access, map.map);
                return (
                  <button key={map.map} type="button" onClick={(event) => selectMap(map.map, event)}>
                    <span>{mapLabel(map)}</span>
                    <span>{map.map}</span>
                    <span className={accessClass(mapAccess?.depth ?? null)}>
                      {mapAccess?.label ?? 'NPC/Quest'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="world-viewer">
            {!world?.image ? (
              <div className="world-empty">Este mundo no tiene imagen disponible.</div>
            ) : (
              <div
                ref={canvasRef}
                className="world-canvas"
                style={{ aspectRatio: `${world.imageWidth} / ${world.imageHeight}` }}
              >
                <img
                  className="world-canvas-image"
                  src={world.image}
                  alt={`Mapa de ${world.name}`}
                  loading="lazy"
                />
                {maps.map((map) => {
                  const info = accessEntry(access, map.map);
                  const width = world.imageWidth || 1;
                  const height = world.imageHeight || 1;
                  return (
                    <button
                      key={map.map}
                      type="button"
                      data-map={map.map}
                      className={`${accessClass(info?.depth ?? null)}${selectedMap === map.map ? ' is-selected' : ''}`}
                      style={{
                        left: `${(map.x1 / width) * 100}%`,
                        top: `${(map.y1 / height) * 100}%`,
                        width: `${((map.x2 - map.x1) / width) * 100}%`,
                        height: `${((map.y2 - map.y1) / height) * 100}%`
                      }}
                      title={`${mapLabel(map)} (${map.map}) · ${info?.label ?? 'NPC/Quest'}`}
                      aria-label={`${mapLabel(map)} (${map.map})`}
                      onClick={(event) => selectMap(map.map, event)}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {selectedEntry && tooltipPosition && (
            <div
              className="world-tooltip"
              style={{ left: tooltipPosition.x, top: tooltipPosition.y }}
            >
              <div className="world-tooltip-head">
                <div>
                  <h3>{mapLabel(selectedEntry)}</h3>
                  <p className="world-detail-id">
                    {selectedEntry.map}
                    {selectedEntry.level ? ` · Nivel ${selectedEntry.level}` : ''}
                  </p>
                </div>
                <button type="button" className="world-close" onClick={() => closeTooltip()} aria-label="Cerrar">
                  ×
                </button>
              </div>

              <p className="world-tooltip-access">
                {selectedAccess?.label ?? 'NPC/Quest'}
                {selectedAccess?.depth != null && selectedAccess.depth > 0
                  ? ` · ${selectedAccess.depth} ${selectedAccess.depth === 1 ? 'salto' : 'saltos'}`
                  : ''}
              </p>

              <Link className="world-link" to={mapDetailHref(selectedEntry.map)}>
                Ver mapa
              </Link>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default WorldMap;
