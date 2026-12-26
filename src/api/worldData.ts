export interface WorldRouteStep {
  kind: string;
  from: string;
  to: string;
  name: string;
}

export interface WorldAccessEntry {
  depth: number | null;
  label: string;
  path: WorldRouteStep[];
}

export interface WorldAccess {
  schemaVersion: number;
  generatedAt: string;
  source: string[];
  hubs: string[];
  maps: Record<string, WorldAccessEntry>;
  counts: {
    maps: number;
    hubs: number;
    reachable: number;
    unknown: number;
  };
}

export interface WorldMapEntry {
  region: number;
  map: string;
  msg: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  level: string;
  name: string;
  available: boolean;
}

export interface World {
  id: string;
  name: string;
  table: string;
  dungeonTable?: string;
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  available: boolean;
  maps: WorldMapEntry[];
  dungeons?: Array<{
    id: number;
    msg: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    level: string;
    name: string;
  }>;
}

export interface Worldview {
  schemaVersion: number;
  generatedAt: string;
  source: Record<string, string>;
  worlds: World[];
}

export interface WorldAccessPathDetail {
  map: string;
  depth: number | null;
  label: string;
  fromHub: string | null;
  path: WorldRouteStep[];
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`No se pudo cargar ${url} (${response.status})`);
  }
  return response.json() as Promise<T>;
}

let worldviewPromise: Promise<Worldview> | null = null;
let worldAccessPromise: Promise<WorldAccess> | null = null;

export function loadWorldview(): Promise<Worldview> {
  if (!worldviewPromise) {
    worldviewPromise = fetchJson<Worldview>('/api/world/worldview').catch((error) => {
      worldviewPromise = null;
      throw error;
    });
  }
  return worldviewPromise;
}

export function loadWorldAccess(): Promise<WorldAccess> {
  if (!worldAccessPromise) {
    worldAccessPromise = fetchJson<WorldAccess>('/api/world/access').catch((error) => {
      worldAccessPromise = null;
      throw error;
    });
  }
  return worldAccessPromise;
}

export function loadWorldAccessPath(mapId: string): Promise<WorldAccessPathDetail> {
  return fetchJson<WorldAccessPathDetail>(`/api/world/access/${encodeURIComponent(mapId)}`);
}

export function isWorldSelectable(world: World): boolean {
  return Boolean(world.available && world.image);
}

export function findWorldForMap(worldview: Worldview, mapId: string): World | null {
  const id = mapId.trim();
  if (!id) return null;
  for (const world of worldview.worlds) {
    if (!isWorldSelectable(world)) continue;
    if (world.maps.some((map) => map.map === id && map.available !== false)) {
      return world;
    }
  }
  return null;
}

export function worldMapHref(mapId: string): string {
  const params = new URLSearchParams();
  params.set('tab', 'worldmap');
  params.set('map', mapId);
  return `/encyclopedia?${params.toString()}`;
}
