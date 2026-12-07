/**
 * Fallback / sample data — realistic Solana market days.
 *
 * Used when the CoinGecko public API is rate-limited, offline, or when the
 * user picks "demo data" in the UI. The app must never render blank.
 * Numbers are plausible snapshots (not live prices) and are labelled as
 * samples in the UI. Never present sample data as live market data.
 */

import type { Mover, Pool, RecapData } from './types';

function mover(
  id: string,
  symbol: string,
  name: string,
  price: number,
  change24h: number,
  volume24h: number,
  marketCap: number,
): Mover {
  return { id, symbol, name, price, change24h, volume24h, marketCap };
}

function pool(
  name: string,
  dex: string,
  priceUsd: number,
  change24h: number,
  volume24h: number,
  liquidityUsd: number,
  txns24h: number,
  createdAt: string,
): Pool {
  return { name, pair: name, dex, priceUsd, change24h, volume24h, liquidityUsd, txns24h, createdAt };
}

const GAINERS_BULL: Mover[] = [
  mover('jupiter', 'JUP', 'Jupiter', 1.24, 18.6, 412_000_000, 3_380_000_000),
  mover('raydium', 'RAY', 'Raydium', 3.86, 14.2, 268_000_000, 1_120_000_000),
  mover('bonk', 'BONK', 'Bonk', 0.0000321, 11.8, 890_000_000, 2_470_000_000),
  mover('jito', 'JTO', 'Jito', 2.94, 9.4, 145_000_000, 890_000_000),
  mover('pyth-network', 'PYTH', 'Pyth Network', 0.41, 7.9, 96_000_000, 1_480_000_000),
];

const LOSERS_BULL: Mover[] = [
  mover('dogwifhat', 'WIF', 'dogwifhat', 1.08, -2.1, 310_000_000, 1_080_000_000),
  mover('helium', 'HNT', 'Helium', 4.12, -1.4, 22_000_000, 760_000_000),
  mover('render-token', 'RENDER', 'Render', 6.84, -0.9, 88_000_000, 3_540_000_000),
  mover('orca', 'ORCA', 'Orca', 2.31, -0.6, 18_000_000, 150_000_000),
  mover('marinade', 'MNDE', 'Marinade', 0.14, -0.3, 6_000_000, 130_000_000),
];

const POOLS_BULL: Pool[] = [
  pool('SOL / USDC', 'Raydium', 238.4, 8.4, 486_000_000, 92_000_000, 184_200, '2026-12-01T08:12:00Z'),
  pool('JUP / SOL', 'Orca', 0.00521, 18.6, 96_000_000, 21_000_000, 61_400, '2026-12-02T14:40:00Z'),
  pool('BONK / SOL', 'Raydium', 0.000000135, 11.8, 74_000_000, 18_500_000, 88_900, '2026-12-03T09:05:00Z'),
  pool('RAY / USDC', 'Meteora', 3.86, 14.2, 41_000_000, 9_800_000, 24_300, '2026-12-04T11:22:00Z'),
  pool('WIF / SOL', 'Orca', 0.00453, -2.1, 38_000_000, 12_200_000, 19_700, '2026-12-02T18:47:00Z'),
  pool('JTO / SOL', 'Raydium', 0.0123, 9.4, 22_000_000, 6_400_000, 11_800, '2026-12-05T07:31:00Z'),
];

export const bullDay: RecapData = {
  date: '2026-12-06',
  solPrice: 238.42,
  solChange24h: 8.4,
  solVolume24h: 5_840_000_000,
  solMarketCap: 128_600_000_000,
  movers: [...GAINERS_BULL, ...LOSERS_BULL],
  pools: POOLS_BULL,
  headline: 'Solana rallies as risk appetite returns. JUP leads movers at +18.6%. SOL / USDC tops new-pool volume.',
  source: 'demo',
  fetchedAt: 0,
  sampleLabel: 'Bull day sample',
};

const GAINERS_FLAT: Mover[] = [
  mover('pyth-network', 'PYTH', 'Pyth Network', 0.38, 3.2, 54_000_000, 1_370_000_000),
  mover('jupiter', 'JUP', 'Jupiter', 1.05, 2.4, 188_000_000, 2_860_000_000),
  mover('helium', 'HNT', 'Helium', 4.02, 1.8, 14_000_000, 740_000_000),
  mover('orca', 'ORCA', 'Orca', 2.28, 1.1, 9_000_000, 148_000_000),
  mover('raydium', 'RAY', 'Raydium', 3.31, 0.9, 96_000_000, 960_000_000),
];

const LOSERS_FLAT: Mover[] = [
  mover('bonk', 'BONK', 'Bonk', 0.0000287, -1.9, 402_000_000, 2_210_000_000),
  mover('dogwifhat', 'WIF', 'dogwifhat', 0.98, -1.5, 178_000_000, 980_000_000),
  mover('jito', 'JTO', 'Jito', 2.61, -1.2, 61_000_000, 790_000_000),
  mover('render-token', 'RENDER', 'Render', 6.41, -0.8, 52_000_000, 3_320_000_000),
  mover('marinade', 'MNDE', 'Marinade', 0.13, -0.4, 3_000_000, 120_000_000),
];

const POOLS_FLAT: Pool[] = [
  pool('SOL / USDC', 'Raydium', 214.8, 0.6, 298_000_000, 88_000_000, 121_500, '2026-12-01T08:12:00Z'),
  pool('PYTH / SOL', 'Orca', 0.00177, 3.2, 18_000_000, 5_200_000, 9_400, '2026-12-02T14:40:00Z'),
  pool('JUP / USDC', 'Meteora', 1.05, 2.4, 24_000_000, 7_900_000, 13_200, '2026-12-03T09:05:00Z'),
  pool('BONK / SOL', 'Raydium', 0.000000134, -1.9, 31_000_000, 16_800_000, 42_100, '2026-12-04T11:22:00Z'),
  pool('HNT / SOL', 'Orca', 0.0187, 1.8, 4_000_000, 1_900_000, 2_100, '2026-12-02T18:47:00Z'),
  pool('RAY / SOL', 'Raydium', 0.0154, 0.9, 12_000_000, 4_600_000, 6_800, '2026-12-05T07:31:00Z'),
];

export const flatDay: RecapData = {
  date: '2026-12-05',
  solPrice: 214.8,
  solChange24h: 0.6,
  solVolume24h: 3_120_000_000,
  solMarketCap: 115_900_000_000,
  movers: [...GAINERS_FLAT, ...LOSERS_FLAT],
  pools: POOLS_FLAT,
  headline: 'Solana flat as the market takes a breather. PYTH leads movers at +3.2%. SOL / USDC tops new-pool volume.',
  source: 'demo',
  fetchedAt: 0,
  sampleLabel: 'Flat day sample',
};

const GAINERS_DIP: Mover[] = [
  mover('helium', 'HNT', 'Helium', 3.88, 2.2, 11_000_000, 710_000_000),
  mover('pyth-network', 'PYTH', 'Pyth Network', 0.35, 1.4, 41_000_000, 1_260_000_000),
  mover('marinade', 'MNDE', 'Marinade', 0.12, 0.8, 2_000_000, 110_000_000),
  mover('orca', 'ORCA', 'Orca', 2.14, 0.5, 7_000_000, 139_000_000),
  mover('render-token', 'RENDER', 'Render', 6.02, 0.2, 44_000_000, 3_110_000_000),
];

const LOSERS_DIP: Mover[] = [
  mover('dogwifhat', 'WIF', 'dogwifhat', 0.84, -12.4, 268_000_000, 840_000_000),
  mover('bonk', 'BONK', 'Bonk', 0.0000241, -9.8, 512_000_000, 1_860_000_000),
  mover('jupiter', 'JUP', 'Jupiter', 0.92, -7.6, 244_000_000, 2_510_000_000),
  mover('raydium', 'RAY', 'Raydium', 2.98, -6.9, 128_000_000, 860_000_000),
  mover('jito', 'JTO', 'Jito', 2.42, -5.3, 78_000_000, 730_000_000),
];

const POOLS_DIP: Pool[] = [
  pool('SOL / USDC', 'Raydium', 198.6, -6.2, 512_000_000, 84_000_000, 201_800, '2026-12-01T08:12:00Z'),
  pool('WIF / SOL', 'Orca', 0.00423, -12.4, 44_000_000, 9_100_000, 28_600, '2026-12-02T14:40:00Z'),
  pool('BONK / SOL', 'Raydium', 0.000000121, -9.8, 52_000_000, 14_200_000, 61_300, '2026-12-03T09:05:00Z'),
  pool('HNT / USDC', 'Meteora', 3.88, 2.2, 6_000_000, 2_400_000, 3_900, '2026-12-04T11:22:00Z'),
  pool('JUP / SOL', 'Orca', 0.00463, -7.6, 28_000_000, 6_800_000, 15_500, '2026-12-02T18:47:00Z'),
  pool('RAY / USDC', 'Raydium', 2.98, -6.9, 19_000_000, 5_100_000, 8_700, '2026-12-05T07:31:00Z'),
];

export const dipDay: RecapData = {
  date: '2026-12-04',
  solPrice: 198.6,
  solChange24h: -6.2,
  solVolume24h: 6_900_000_000,
  solMarketCap: 107_200_000_000,
  movers: [...GAINERS_DIP, ...LOSERS_DIP],
  pools: POOLS_DIP,
  headline: 'Solana slides in a broad risk-off day. HNT leads movers at +2.2%. SOL / USDC tops new-pool volume.',
  source: 'demo',
  fetchedAt: 0,
  sampleLabel: 'Dip day sample',
};
