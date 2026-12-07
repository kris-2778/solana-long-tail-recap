import { useCallback, useEffect, useRef, useState } from 'react';
import RecapCard from './components/RecapCard';
import MoversList from './components/MoversList';
import NewPools from './components/NewPools';
import ExportButtons from './components/ExportButtons';
import { loadRecap, API_MODE } from './lib/coingecko';
import { formatPrice, formatPct, type RecapData } from './lib/types';

type Mode = 'live' | 'bull' | 'flat' | 'dip';

const MODE_LABELS: Record<Mode, string> = {
  live: 'Live data',
  bull: 'Sample · Bull day',
  flat: 'Sample · Flat day',
  dip: 'Sample · Dip day',
};

function sourceBadge(data: RecapData): { label: string; cls: string } {
  if (data.source === 'live') {
    return {
      label: `LIVE · updated ${new Date(data.fetchedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`,
      cls: 'bg-[#14f195]/15 text-[#14f195] border-[#14f195]/40',
    };
  }
  if (data.source === 'cache') {
    const mins = Math.max(0, Math.round((Date.now() - data.fetchedAt) / 60_000));
    return {
      label: `CACHED · ${mins} min old (12 min TTL)`,
      cls: 'bg-[#f0b90b]/15 text-[#f0b90b] border-[#f0b90b]/40',
    };
  }
  return {
    label: `DEMO SAMPLE · ${data.sampleLabel ?? 'sample day'} — not live prices`,
    cls: 'bg-[#19a3e0]/15 text-[#19a3e0] border-[#19a3e0]/40',
  };
}

export default function App() {
  const [data, setData] = useState<RecapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>('live');
  const [refreshing, setRefreshing] = useState(false);
  const wideRef = useRef<HTMLDivElement | null>(null);
  const squareRef = useRef<HTMLDivElement | null>(null);

  const load = useCallback(async (m: Mode, force = false) => {
    setLoading(true);
    try {
      const d = await loadRecap(
        m === 'live' ? { forceRefresh: force } : { demoDay: m },
      );
      setData(d);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load('live');
  }, [load]);

  async function refresh() {
    setRefreshing(true);
    try {
      await load(mode, true);
    } finally {
      setRefreshing(false);
    }
  }

  function switchMode(m: Mode) {
    setMode(m);
    void load(m);
  }

  const badge = data ? sourceBadge(data) : null;
  const up = (data?.solChange24h ?? 0) >= 0;

  return (
    <div className="min-h-screen bg-[#0b0d10] text-[#e8eaed]">
      {/* Masthead */}
      <header className="border-b border-[#23262d] bg-[#101318]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <svg width="30" height="30" viewBox="0 0 26 26" aria-hidden="true">
              <rect x="2" y="15" width="5" height="9" rx="1" fill="#9945ff" />
              <rect x="10.5" y="8" width="5" height="16" rx="1" fill="#14f195" />
              <rect x="19" y="2" width="5" height="22" rx="1" fill="#19a3e0" />
            </svg>
            <div>
              <h1 className="text-lg font-extrabold tracking-[0.12em]">SOLANA LONG TAIL</h1>
              <p className="text-[11px] tracking-[0.22em] text-[#8b909a]">DAILY MARKET RECAP GENERATOR</p>
            </div>
          </div>
          {badge && (
            <span className={`rounded-full border px-3 py-1 text-xs font-bold ${badge.cls}`}>
              {badge.label}
            </span>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(MODE_LABELS) as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                mode === m
                  ? 'border-[#14f195] bg-[#14f195]/15 text-[#14f195]'
                  : 'border-[#2e323b] bg-[#1c1f26] text-[#c9ced6] hover:border-[#14f195]'
              }`}
            >
              {MODE_LABELS[m]}
            </button>
          ))}
          <button
            onClick={refresh}
            disabled={refreshing || loading}
            className="rounded-full border border-[#2e323b] bg-[#1c1f26] px-3 py-1.5 text-xs font-bold text-[#c9ced6] transition hover:border-[#14f195] disabled:opacity-50"
          >
            {refreshing ? 'Refreshing…' : 'Refresh now'}
          </button>
          <span className="ml-auto hidden text-xs text-[#8b909a] md:inline">
            Cache: localStorage · 12 min TTL · demo fallback when the API is unreachable
          </span>
        </div>

        {loading && !data && (
          <p className="py-16 text-center text-[#8b909a]">Loading today&apos;s Solana recap…</p>
        )}

        {data && (
          <>
            {/* Headline strip */}
            <div className="mt-6 flex flex-wrap items-baseline gap-4">
              <span className="text-3xl font-extrabold">{formatPrice(data.solPrice)}</span>
              <span className={`text-xl font-bold ${up ? 'text-[#14f195]' : 'text-[#ff5c5c]'}`}>
                {formatPct(data.solChange24h)}
              </span>
              <span className="text-sm text-[#8b909a]">{data.date} · SOL / USD</span>
            </div>
            <p className="mt-2 max-w-3xl text-base font-semibold leading-snug">{data.headline}</p>

            {/* Poster previews — BOTH rendered visibly (never display:none)
                so html-to-image always has a real layout to capture. */}
            <section className="mt-6">
              <h2 className="text-sm font-bold tracking-[0.18em] text-[#8b909a]">
                POSTER PREVIEW — EXPORT-READY
              </h2>
              <div className="mt-3 flex items-start gap-6 overflow-x-auto pb-2">
                <div className="shrink-0">
                  <p className="mb-2 text-xs text-[#8b909a]">Wide · 760px</p>
                  <RecapCard ref={wideRef} data={data} variant="wide" />
                </div>
                <div className="shrink-0">
                  <p className="mb-2 text-xs text-[#8b909a]">Square · 640px (social)</p>
                  <RecapCard ref={squareRef} data={data} variant="square" />
                </div>
              </div>
              <div className="mt-4">
                <ExportButtons data={data} wideRef={wideRef} squareRef={squareRef} />
              </div>
            </section>

            {/* Data sections */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <MoversList movers={data.movers} />
              <NewPools pools={data.pools} />
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="mt-10 border-t border-[#23262d] pt-4 pb-8 text-xs leading-relaxed text-[#8b909a]">
          <p>
            Data: CoinGecko API ({API_MODE === 'pro' ? 'Pro Analyst key' : 'public demo API'}) — Solana
            ecosystem markets, SOL price, and onchain new/trending pools. Solana
            integration: all prices, movers and pools are Solana-ecosystem /
            Solana-network data; no wallet or transaction is involved.
          </p>
          <p className="mt-1">
            Caching: API responses are cached in localStorage for 12 minutes
            (data + fetchedAt + source flag). The source badge at the top shows
            LIVE / CACHED / DEMO SAMPLE so the fallback is always visible. If the
            API is rate-limited or offline, a labelled sample day is shown instead
            of a blank page.
          </p>
          <p className="mt-1">
            Built for the Long Tail × CoinGecko hackathon, Analytics track.
            Not financial advice.
          </p>
        </footer>
      </main>
    </div>
  );
}
