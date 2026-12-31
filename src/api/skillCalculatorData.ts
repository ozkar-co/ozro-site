import { apiClient, type MobDetail } from './client';

async function fetchAllPages<T>(
  load: (page: number) => Promise<{ total: number; results: T[] }>
): Promise<T[]> {
  const all: T[] = [];
  let page = 1;
  let total = Infinity;
  while (all.length < total) {
    const response = await load(page);
    total = response.total;
    all.push(...response.results);
    if (response.results.length === 0) break;
    page += 1;
    if (page > 80) break;
  }
  return all;
}

export function fetchSpawnedMobs(): Promise<MobDetail[]> {
  return fetchAllPages((page) =>
    apiClient.searchMobs({ page, limit: 100, hasSpawn: 'true' })
  );
}

export function searchMobsByName(query: string): Promise<MobDetail[]> {
  return apiClient
    .searchMobs({ q: query, page: 1, limit: 20 })
    .then((response) => response.results);
}
