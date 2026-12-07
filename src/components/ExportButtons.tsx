import { useState, type RefObject } from 'react';
import { toPng } from 'html-to-image';
import type { RecapData } from '../lib/types';
import { formatPct, formatPrice, formatUsd } from '../lib/types';

interface ExportButtonsProps {
  data: RecapData;
  wideRef: RefObject<HTMLDivElement | null>;
  squareRef: RefObject<HTMLDivElement | null>;
}

export function buildMarkdown(data: RecapData): string {
  const gainers = [...data.movers].sort((a, b) => b.change24h - a.change24h).slice(0, 3);
  const losers = [...data.movers].sort((a, b) => a.change24h - b.change24h).slice(0, 3);
  const pools = data.pools.slice(0, 3);
  const lines = [
    `## Solana Daily Recap — ${data.date}`,
    '',
    `**SOL ${formatPrice(data.solPrice)} (${formatPct(data.solChange24h)})** · 24h volume ${formatUsd(data.solVolume24h)} · Market cap ${formatUsd(data.solMarketCap)}`,
    '',
    data.headline,
    '',
    '### Biggest movers (24h)',
    ...gainers.map((m) => `- ${m.symbol.toUpperCase()} ${formatPrice(m.price)} (${formatPct(m.change24h)})`),
    ...losers.map((m) => `- ${m.symbol.toUpperCase()} ${formatPrice(m.price)} (${formatPct(m.change24h)})`),
    '',
    '### Notable new pools',
    ...pools.map(
      (p) => `- ${p.pair} (${p.dex}) — Vol ${formatUsd(p.volume24h)}, Liquidity ${formatUsd(p.liquidityUsd)}, ${formatPct(p.change24h)}`,
    ),
    '',
    'Data: CoinGecko API. Not financial advice.',
  ];
  return lines.join('\n');
}

/**
 * Export + copy actions.
 *
 * Export safety (per project notes): fonts are awaited via
 * document.fonts.ready before capture, pixelRatio is 2, and the poster
 * nodes are always rendered visibly — never display:none — so
 * html-to-image always has a real layout to capture.
 */
export default function ExportButtons({ data, wideRef, squareRef }: ExportButtonsProps) {
  const [busy, setBusy] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function exportPng(ref: RefObject<HTMLDivElement | null>, label: string, filename: string) {
    const node = ref.current;
    if (!node) return;
    setBusy(label);
    setError(null);
    try {
      // Wait for webfonts so text renders identically in the export.
      await document.fonts.ready;
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: false });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      a.click();
    } catch (e) {
      console.error('PNG export failed:', e);
      setError('PNG export failed — try again.');
    } finally {
      setBusy(null);
    }
  }

  async function copyMarkdown() {
    setError(null);
    const text = buildMarkdown(data);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API unavailable (permissions / insecure context) — fall back.
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const btn =
    'rounded-lg bg-[#14f195] px-4 py-2 text-sm font-bold text-[#0b0d10] transition hover:bg-[#2bffaa] disabled:opacity-50';
  const btnGhost =
    'rounded-lg border border-[#2e323b] bg-[#1c1f26] px-4 py-2 text-sm font-bold text-[#e8eaed] transition hover:border-[#14f195] disabled:opacity-50';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        className={btn}
        disabled={busy !== null}
        onClick={() => exportPng(wideRef, 'wide', `solana-recap-${data.date}-wide.png`)}
      >
        {busy === 'wide' ? 'Exporting…' : 'Export poster PNG (wide)'}
      </button>
      <button
        className={btnGhost}
        disabled={busy !== null}
        onClick={() => exportPng(squareRef, 'square', `solana-recap-${data.date}-square.png`)}
      >
        {busy === 'square' ? 'Exporting…' : 'Export poster PNG (square)'}
      </button>
      <button className={btnGhost} onClick={copyMarkdown}>
        {copied ? 'Copied ✓' : 'Copy Markdown summary'}
      </button>
      {error && <span className="text-sm text-[#ff5c5c]">{error}</span>}
    </div>
  );
}
