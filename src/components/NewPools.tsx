import type { Pool } from '../lib/types';
import { formatPct, formatPrice, formatUsd } from '../lib/types';

interface NewPoolsProps {
  pools: Pool[];
}

function ageLabel(iso?: string): string {
  if (!iso) return '—';
  const ms = Date.now() - new Date(iso).getTime();
  const h = Math.floor(ms / 3_600_000);
  if (h < 1) return `${Math.max(1, Math.floor(ms / 60_000))}m ago`;
  if (h < 48) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

/** Notable new DEX pools on Solana, from CoinGecko onchain data. */
export default function NewPools({ pools }: NewPoolsProps) {
  return (
    <section className="rounded-2xl border border-[#23262d] bg-[#101318] p-5">
      <h2 className="text-sm font-bold tracking-[0.18em] text-[#8b909a]">
        NOTABLE NEW POOLS · SOLANA DEX
      </h2>
      <div className="mt-2">
        {pools.length === 0 && (
          <p className="border-t border-[#1c1f26] py-3 text-xs text-[#9aa0aa]">
            Onchain pool data needs a CoinGecko API key (the public demo ships
            keyless) — SOL price and movers above are live. Add a key locally
            to enable new/trending pools.
          </p>
        )}
        {pools.map((p) => {
          const up = p.change24h >= 0;
          return (
            <div key={p.name + p.dex} className="border-t border-[#1c1f26] py-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-sm font-bold">{p.pair}</span>
                  <span className="shrink-0 rounded-full bg-[#23262d] px-2 py-0.5 text-[11px] text-[#c9ced6]">
                    {p.dex}
                  </span>
                  {p.poolSource && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        p.poolSource === 'new'
                          ? 'bg-[#14f195]/15 text-[#14f195]'
                          : 'bg-[#19a3e0]/15 text-[#19a3e0]'
                      }`}
                    >
                      {p.poolSource === 'new' ? 'NEW' : 'TRENDING'}
                    </span>
                  )}
                </div>
                <span className={`shrink-0 text-sm font-bold ${up ? 'text-[#14f195]' : 'text-[#ff5c5c]'}`}>
                  {up ? '▲' : '▼'} {formatPct(p.change24h)}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-[#9aa0aa]">
                <span>Price {formatPrice(p.priceUsd)}</span>
                <span>Vol 24h {formatUsd(p.volume24h)}</span>
                <span>Liquidity {p.liquidityUsd > 0 ? formatUsd(p.liquidityUsd) : '—'}</span>
                <span>{p.txns24h.toLocaleString()} txns</span>
                <span>Created {ageLabel(p.createdAt)}</span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-[#8b909a]">
        Source: CoinGecko onchain — newest Solana pools passing a minimum-activity bar
        (24h volume ≥ $10,000 or liquidity ≥ $50,000), topped up with trending pools,
        labelled TRENDING. The TOP NEW-POOL VOL figure only counts pools labelled NEW.
      </p>
    </section>
  );
}
