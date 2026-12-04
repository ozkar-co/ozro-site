import { API_BASE_URL } from './client';

export interface ItemSearchResult {
  id: number;
  name: string;
  nameAegis: string;
  type: string;
  slots: number;
  refineable: boolean;
  priceBuy: number;
  priceSell: number;
}

export interface ItemSearchResponse {
  total: number;
  page: number;
  limit: number;
  results: ItemSearchResult[];
}

export interface MarketSimulation {
  schemaVersion: number;
  tasable: boolean;
  item: {
    itemId: number;
    name: string;
    nameAegis: string | null;
    type: string | null;
    slots: number;
  };
  reason?: string;
  appraisal?: {
    zeny: number;
  };
  sellTime?: {
    hours: number;
    bucket: string;
    bucketLabel: string;
    label: string;
  };
  inputs?: {
    pricingHours: number | null;
    scarcityFactor: number | null;
    pricingRouteKind: string | null;
    specialtyTier: string | null;
  };
  model?: {
    price: string;
    sellTime: string;
    constants: Record<string, number>;
  };
  explain?: {
    summary: string;
    price: string | null;
    sellTime: string | null;
  };
}

export interface MarketRawItem {
  item: Record<string, unknown>;
  tags?: unknown[];
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || body.hint || `API error ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export function searchItems(params: {
  q?: string;
  type?: string;
  limit?: number;
  page?: number;
} = {}): Promise<ItemSearchResponse> {
  const search = new URLSearchParams();
  if (params.q) search.set('q', params.q);
  if (params.type) search.set('type', params.type);
  if (params.limit) search.set('limit', String(params.limit));
  if (params.page) search.set('page', String(params.page));
  const query = search.toString();
  return fetchJson<ItemSearchResponse>(`/items${query ? `?${query}` : ''}`);
}

export function simulateMarket(itemId: number): Promise<MarketSimulation> {
  const search = new URLSearchParams();
  search.set('itemId', String(itemId));
  return fetchJson<MarketSimulation>(`/market/simulate?${search.toString()}`);
}

export function pickRandomTasableItem(): Promise<ItemSearchResult> {
  return fetchJson<ItemSearchResult>('/market/random');
}
