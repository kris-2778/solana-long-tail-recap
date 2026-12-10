import { forwardRef } from 'react';
import type { RecapData } from '../lib/types';
import { formatPct, formatPrice, formatUsd } from '../lib/types';

export type PosterVariant = 'wide' | 'square';

interface RecapCardProps {
  data: RecapData;
  variant?: PosterVariant;
}

/**
 * The shareable poster. Pure native DOM + inline SVG only — no external
 * fonts, no cross-origin images — so html-to-image exports it pixel-clean.
 *
 * NOTE (export safety): never render this inside display:none. For the
 * square variant we render a second, separate visible preview frame
 * (see App.tsx) instead of hiding one.
 */
const RecapCard = forwardRef<HTMLDivElement, RecapCardProps>(function RecapCard(
  { data, variant = 'wide' },
  ref,
) {
  const gainers = [...data.movers]
    .sort((a, b) => b.change24h - a.change24h)
    .slice(0, 3);
  const pools = data.pools.slice(0, 3);
  const up = data.solChange24h >= 0;
  // KPI is pure new-pool volume: a trending top-up never counts, even
  // when its volume is larger than every new pool's.
  const topPool = pools.find((p) => p.poolSource !== 'trending') ?? null;
  const dateLabel = new Date(`${data.date}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  // Numbers strip — the "in numbers" bar of a newspaper front page.
  const numbers: { value: string; label: string; tone?: string }[] = [
    { value: formatUsd(data.solVolume24h), label: 'SOL 24H VOLUME' },
    { value: formatUsd(data.solMarketCap), label: 'SOL MARKET CAP' },
    {
      value: gainers[0] ? formatPct(gainers[0].change24h) : '—',
      label: gainers[0] ? `TOP MOVER · ${gainers[0].symbol.toUpperCase()}` : 'TOP MOVER',
      tone: gainers[0] ? (gainers[0].change24h >= 0 ? '#14f195' : '#ff5c5c') : undefined,
    },
    {
      value: topPool ? formatUsd(topPool.volume24h) : '—',
      label: 'TOP NEW-POOL VOL 24H',
    },
  ];

  return (
    <div
      ref={ref}
      style={{
        width: variant === 'square' ? 640 : 760,
        background: '#0b0d10',
        color: '#e8eaed',
        fontFamily: 'system-ui, "Segoe UI", Roboto, Arial, sans-serif',
        border: '1px solid #23262d',
        borderRadius: 16,
        overflow: 'hidden',
      }}
    >
      {/* Masthead */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          borderBottom: '1px solid #23262d',
          background: '#101318',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Inline SVG mark — no external image, export-safe. */}
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <rect x="2" y="15" width="5" height="9" rx="1" fill="#9945ff" />
            <rect x="10.5" y="8" width="5" height="16" rx="1" fill="#14f195" />
            <rect x="19" y="2" width="5" height="22" rx="1" fill="#19a3e0" />
          </svg>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em' }}>
              SOLANA LONG TAIL
            </div>
            <div style={{ fontSize: 11, color: '#8b909a', letterSpacing: '0.22em' }}>
              DAILY MARKET RECAP
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right', fontSize: 12, color: '#8b909a' }}>{dateLabel}</div>
      </div>

      {/* Solana gradient rule — newspaper front-page accent. */}
      <div style={{ height: 3, background: 'linear-gradient(90deg, #9945ff 0%, #14f195 50%, #19a3e0 100%)' }} />

      {/* Hero: SOL price */}
      <div style={{ padding: '22px 24px 8px' }}>
        <div style={{ fontSize: 12, color: '#8b909a', letterSpacing: '0.18em' }}>SOL / USD · 24H</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 6 }}>
          <span style={{ fontSize: 46, fontWeight: 800, lineHeight: 1 }}>{formatPrice(data.solPrice)}</span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: up ? '#14f195' : '#ff5c5c',
            }}
          >
            {up ? '▲' : '▼'} {formatPct(data.solChange24h)}
          </span>
        </div>
        <p style={{ fontSize: 18, lineHeight: 1.45, fontWeight: 700, margin: '16px 0 4px' }}>
          {data.headline}
        </p>
      </div>

      {/* Numbers strip */}
      <div
        style={{
          display: 'flex',
          margin: '10px 24px 0',
          borderTop: '1px solid #23262d',
          borderBottom: '1px solid #23262d',
          padding: '10px 0',
        }}
      >
        {numbers.map((n, i) => (
          <div
            key={n.label}
            style={{
              flex: 1,
              textAlign: 'center',
              borderLeft: i === 0 ? 'none' : '1px solid #1c1f26',
              padding: '0 6px',
            }}
          >
            <div style={{ fontSize: 17, fontWeight: 800, color: n.tone ?? '#e8eaed', lineHeight: 1.2 }}>
              {n.value}
            </div>
            <div style={{ fontSize: 9, color: '#8b909a', letterSpacing: '0.14em', marginTop: 3 }}>
              {n.label}
            </div>
          </div>
        ))}
      </div>

      {/* Biggest movers */}
      <div style={{ padding: '10px 24px' }}>
        <div style={{ fontSize: 12, color: '#8b909a', letterSpacing: '0.18em', marginBottom: 8 }}>
          BIGGEST MOVERS · SOLANA ECOSYSTEM
        </div>
        {gainers.map((m) => (
          <div
            key={m.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '9px 0',
              borderTop: '1px solid #1c1f26',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 700 }}>{m.symbol.toUpperCase()}</span>
              <span style={{ fontSize: 12, color: '#8b909a' }}>{m.name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <span style={{ fontSize: 14 }}>{formatPrice(m.price)}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: m.change24h >= 0 ? '#14f195' : '#ff5c5c', minWidth: 64, textAlign: 'right' }}>
                {formatPct(m.change24h)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* New pools */}
      <div style={{ padding: '10px 24px 18px' }}>
        <div style={{ fontSize: 12, color: '#8b909a', letterSpacing: '0.18em', marginBottom: 8 }}>
          NOTABLE NEW POOLS
        </div>
        {pools.length === 0 && (
          <div style={{ fontSize: 13, color: '#9aa0aa', padding: '9px 0', borderTop: '1px solid #1c1f26' }}>
            Onchain pools need a CoinGecko API key — prices &amp; movers above are live.
          </div>
        )}
        {pools.map((p) => (
          <div
            key={p.name + p.dex}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '9px 0',
              borderTop: '1px solid #1c1f26',
            }}
          >
            <div>
              <span style={{ fontSize: 15, fontWeight: 700 }}>{p.pair}</span>
              <span
                style={{
                  fontSize: 11,
                  color: '#c9ced6',
                  background: '#23262d',
                  borderRadius: 999,
                  padding: '2px 8px',
                  marginLeft: 8,
                }}
              >
                {p.dex}
              </span>
              {p.poolSource && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: p.poolSource === 'new' ? '#14f195' : '#19a3e0',
                    background:
                      p.poolSource === 'new' ? 'rgba(20,241,149,0.12)' : 'rgba(25,163,224,0.12)',
                    borderRadius: 999,
                    padding: '2px 8px',
                    marginLeft: 6,
                  }}
                >
                  {p.poolSource === 'new' ? 'NEW' : 'TRENDING'}
                </span>
              )}
            </div>
            <div style={{ fontSize: 13, color: '#9aa0aa' }}>
              Vol {formatUsd(p.volume24h)} · Liq {p.liquidityUsd > 0 ? formatUsd(p.liquidityUsd) : '—'}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '12px 24px',
          borderTop: '1px solid #23262d',
          background: '#101318',
          fontSize: 11,
          color: '#8b909a',
        }}
      >
        <span>Data: CoinGecko API · Solana onchain</span>
        <span>{data.source === 'demo' ? 'Sample data' : 'Live market data'} · Not financial advice</span>
      </div>
    </div>
  );
});

export default RecapCard;
