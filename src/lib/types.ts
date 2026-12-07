/** Shared data model for the Daily Solana Market Recap Generator. */

export interface Mover {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number; // percent
  volume24h: number; // USD
  marketCap: number; // USD
}

export interface Pool {
  name: string;
  pair: string;
  dex: string;
  priceUsd: number;
  change24h: number; // percent
  volume24h: number; // USD
  liquidityUsd: number; // USD
  txns24h: number;
  createdAt?: string; // ISO date, when known
  url?: string;
  /**
   * Where this pool came from: fresh from new_pools, or topped up from
   * trending_pools. Live data always sets it; mock/sample days leave it
   * unset (rendered with no badge). Never show a trending top-up as a
   * new pool — the KPI and headline only count poolSource === 'new'.
   */
  poolSource?: 'new' | 'trending';
}

export interface RecapData {
  /** Display date, e.g. "2026-12-06" */
  date: string;
  solPrice: number;
  solChange24h: number;
  solVolume24h: number;
  solMarketCap: number;
  /** Top gainers first, then top losers (UI splits them). */
  movers: Mover[];
  pools: Pool[];
  headline: string;
  /** Where this data came from. */
  source: 'live' | 'cache' | 'demo';
  fetchedAt: number; // epoch ms
  /** Human label for a demo/sample day, e.g. "Bull day sample". */
  sampleLabel?: string;
}

export type DataSource = 'live' | 'cache' | 'demo';

export function formatUsd(n: number): string {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(2)}`;
}

export function formatPrice(n: number): string {
  if (n >= 1000) return `$${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  if (n >= 1) return `$${n.toFixed(2)}`;
  if (n >= 0.01) return `$${n.toFixed(4)}`;
  return `$${n.toFixed(6)}`;
}

export function formatPct(n: number): string {
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(1)}%`;
}
