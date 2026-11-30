/**
 * World map overlay + access depth from ozro_* tables.
 * Hitboxes: ozro_worldviews / ozro_worldview_maps / ozro_worldview_dungeons
 * Access: MIN(hop_count) from curated Kafra hubs via ozro_map_distances
 */
import { query } from '../../services/mariadb.js';
import { OZRO_PREFIX, parseJsonColumn, T } from './gameDb.js';

export const WORLDVIEWS = `${OZRO_PREFIX}worldviews`;
export const WORLDVIEW_MAPS = `${OZRO_PREFIX}worldview_maps`;
export const WORLDVIEW_DUNGEONS = `${OZRO_PREFIX}worldview_dungeons`;
export const MAP_ROUTES = `${OZRO_PREFIX}map_routes`;

/** Same 15 Kafra hubs historically used by access.json. */
export const WORLD_ACCESS_HUBS = [
    'alberta',
    'aldebaran',
    'cmd_fild07',
    'comodo',
    'einbroch',
    'geffen',
    'izlude',
    'lighthalzen',
    'morocc',
    'payon',
    'prontera',
    'rachel',
    'umbala',
    'veins',
    'yuno'
];

function accessLabel(depth) {
    if (depth === null || depth === undefined) return 'NPC/Quest';
    if (depth === 0) return 'Hub';
    if (depth === 1) return 'Acceso directo';
    if (depth === 2) return '2 saltos';
    if (depth === 3) return '3 saltos';
    return '4+ saltos';
}

function imageUrl(asset) {
    if (!asset) return null;
    return `/assets/world/images/${asset}`;
}

export async function getWorldview() {
    const [worldRows, mapRows, dungeonRows] = await Promise.all([
        query(
            `SELECT world_id, name, table_name, dungeon_table, image_asset,
                    image_width, image_height, available, sort_order,
                    schema_version, generated_at, source
             FROM \`${WORLDVIEWS}\`
             ORDER BY sort_order ASC, world_id ASC`
        ),
        query(
            `SELECT world_id, map_id, region, msg_id, x1, y1, x2, y2,
                    level_text, display_name, available
             FROM \`${WORLDVIEW_MAPS}\`
             ORDER BY world_id ASC, region ASC, map_id ASC`
        ),
        query(
            `SELECT world_id, dungeon_marker_id, msg_id, x1, y1, x2, y2,
                    level_text, display_name
             FROM \`${WORLDVIEW_DUNGEONS}\`
             ORDER BY world_id ASC, dungeon_marker_id ASC`
        )
    ]);

    const mapsByWorld = new Map();
    for (const row of mapRows) {
        if (!mapsByWorld.has(row.world_id)) mapsByWorld.set(row.world_id, []);
        mapsByWorld.get(row.world_id).push({
            region: Number(row.region) || 0,
            map: row.map_id,
            msg: row.msg_id || '',
            x1: Number(row.x1) || 0,
            y1: Number(row.y1) || 0,
            x2: Number(row.x2) || 0,
            y2: Number(row.y2) || 0,
            level: row.level_text || '',
            name: row.display_name || row.map_id,
            available: Boolean(row.available)
        });
    }

    const dungeonsByWorld = new Map();
    for (const row of dungeonRows) {
        if (!dungeonsByWorld.has(row.world_id)) dungeonsByWorld.set(row.world_id, []);
        dungeonsByWorld.get(row.world_id).push({
            id: Number(row.dungeon_marker_id),
            msg: row.msg_id || '',
            x1: Number(row.x1) || 0,
            y1: Number(row.y1) || 0,
            x2: Number(row.x2) || 0,
            y2: Number(row.y2) || 0,
            level: row.level_text || '',
            name: row.display_name || ''
        });
    }

    const worlds = worldRows.map((row) => ({
        id: row.world_id,
        name: row.name || row.world_id,
        table: row.table_name || null,
        dungeonTable: row.dungeon_table || null,
        image: imageUrl(row.image_asset),
        imageWidth: row.image_width == null ? null : Number(row.image_width),
        imageHeight: row.image_height == null ? null : Number(row.image_height),
        available: Boolean(row.available),
        maps: mapsByWorld.get(row.world_id) || [],
        dungeons: dungeonsByWorld.get(row.world_id) || []
    }));

    const generatedAt = worldRows[0]?.generated_at || null;
    const schemaVersion = worldRows[0]?.schema_version != null
        ? Number(worldRows[0].schema_version)
        : 1;
    const source = parseJsonColumn(worldRows[0]?.source, {});

    return {
        schemaVersion,
        generatedAt,
        source,
        worlds
    };
}

export async function getWorldAccess() {
    const hubs = [...WORLD_ACCESS_HUBS];
    const placeholders = hubs.map(() => '?').join(', ');

    const distanceRows = await query(
        `SELECT d.to_map_id AS map_id,
                MIN(d.hop_count) AS depth
         FROM \`${T.MAP_DISTANCES}\` d
         WHERE d.from_map_id IN (${placeholders})
         GROUP BY d.to_map_id`,
        hubs
    );

    const depthByMap = new Map();
    for (const hub of hubs) depthByMap.set(hub, 0);
    for (const row of distanceRows) {
        const mapId = row.map_id;
        const depth = row.depth == null ? null : Number(row.depth);
        if (!mapId || depth == null || Number.isNaN(depth)) continue;
        const prev = depthByMap.get(mapId);
        if (prev == null || depth < prev) depthByMap.set(mapId, depth);
    }

    const wvMaps = await query(`SELECT DISTINCT map_id FROM \`${WORLDVIEW_MAPS}\``);
    for (const row of wvMaps) {
        if (!depthByMap.has(row.map_id)) depthByMap.set(row.map_id, null);
    }

    const maps = {};
    for (const [mapId, depth] of [...depthByMap.entries()].sort((a, b) =>
        a[0].localeCompare(b[0])
    )) {
        maps[mapId] = {
            depth,
            label: accessLabel(depth),
            path: []
        };
    }

    const reachable = Object.values(maps).filter((m) => m.depth != null).length;
    return {
        schemaVersion: 2,
        generatedAt: new Date().toISOString(),
        source: ['ozro_map_distances', 'ozro_worldview_maps'],
        hubs,
        maps,
        counts: {
            maps: Object.keys(maps).length,
            hubs: hubs.length,
            reachable,
            unknown: Object.keys(maps).length - reachable
        }
    };
}

/** Path from best hub to map (for tooltip detail). */
export async function getWorldAccessPath(mapId) {
    if (!mapId) return null;
    if (WORLD_ACCESS_HUBS.includes(mapId)) {
        return { map: mapId, depth: 0, label: accessLabel(0), fromHub: mapId, path: [] };
    }

    const hubs = [...WORLD_ACCESS_HUBS];
    const placeholders = hubs.map(() => '?').join(', ');
    const best = await query(
        `SELECT from_map_id AS from_hub, hop_count AS depth
         FROM \`${T.MAP_DISTANCES}\`
         WHERE to_map_id = ? AND from_map_id IN (${placeholders})
         ORDER BY hop_count ASC, from_map_id ASC
         LIMIT 1`,
        [mapId, ...hubs]
    );

    if (!best.length) {
        return { map: mapId, depth: null, label: accessLabel(null), fromHub: null, path: [] };
    }

    const fromHub = best[0].from_hub;
    const depth = Number(best[0].depth);
    const routeRows = await query(
        `SELECT connection_ids FROM \`${MAP_ROUTES}\`
         WHERE from_map_id = ? AND to_map_id = ?
         LIMIT 1`,
        [fromHub, mapId]
    );

    const connectionIds = parseJsonColumn(routeRows[0]?.connection_ids, []) || [];
    let path = [];
    if (connectionIds.length) {
        const ph = connectionIds.map(() => '?').join(', ');
        const connRows = await query(
            `SELECT connection_id, connection_type, source_map_id, destination_map_id,
                    label, warp_name, npc_id
             FROM \`${T.MAP_CONNECTIONS}\`
             WHERE connection_id IN (${ph})`,
            connectionIds
        );
        const byId = new Map(connRows.map((row) => [row.connection_id, row]));
        path = connectionIds.map((cid) => {
            const conn = byId.get(cid);
            if (!conn) return null;
            return {
                kind: conn.connection_type || 'warp',
                from: conn.source_map_id,
                to: conn.destination_map_id,
                name: conn.label || conn.warp_name || conn.npc_id || ''
            };
        }).filter(Boolean);
    }

    return {
        map: mapId,
        depth,
        label: accessLabel(depth),
        fromHub,
        path
    };
}

export async function getWorldviewMapNames() {
    const rows = await query(
        `SELECT map_id, display_name
         FROM \`${WORLDVIEW_MAPS}\`
         WHERE display_name IS NOT NULL AND display_name != ''`
    );
    const map = new Map();
    for (const row of rows) {
        if (!map.has(row.map_id)) map.set(row.map_id, row.display_name);
    }
    return map;
}
