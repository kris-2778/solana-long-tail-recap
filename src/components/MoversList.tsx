import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Mover } from '../lib/types';
import { formatPct, formatPrice, formatUsd } from '../lib/types';

interface MoversListProps {
  movers: Mover[];
}

function Row({ m }: { m: Mover }) {
  const up = m.change24h >= 0;
  return (
    <div className="border-t border-[#1c1f26] py-2.5 text-sm">
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="shrink-0 font-bold">{m.symbol.toUpperCase()}</span>
          <span className="truncate text-xs text-[#8b909a]">{m.name}</span>
        </div>
        <span className={`shrink-0 font-bold whitespace-nowrap ${up ? 'text-[#14f195]' : 'text-[#ff5c5c]'}`}>
          {up ? '▲' : '▼'} {formatPct(m.change24h)}
        </span>
      </div>
      <div className="mt-0.5 flex items-baseline justify-between gap-2 text-xs text-[#9aa0aa]">
        <span className="truncate">Vol {formatUsd(m.volume24h)}</span>
        <span className="shrink-0 text-sm text-[#e8eaed]">{formatPrice(m.price)}</span>
      </div>
    </div>
  );
}

/**
 * Top gainers / losers + a Recharts bar chart (inline SVG, so it exports
 * cleanly with html-to-image — no canvas, no external images).
 */
export default function MoversList({ movers }: MoversListProps) {
  const sorted = [...movers].sort((a, b) => b.change24h - a.change24h);
  const gainers = sorted.slice(0, 5);
  const losers = sorted.slice(-5).reverse();
  const chartData = gainers.map((m) => ({
    name: m.symbol.toUpperCase(),
    change: Number(m.change24h.toFixed(1)),
  }));

  return (
    <section className="rounded-2xl border border-[#23262d] bg-[#101318] p-5">
      <h2 className="text-sm font-bold tracking-[0.18em] text-[#8b909a]">BIGGEST MOVERS · 24H</h2>

      <div className="mt-3 h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 12, bottom: 0, left: 0 }}>
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={48}
              tick={{ fill: '#c9ced6', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(v) => [`${v}%`, '24h change']}
              contentStyle={{ background: '#1c1f26', border: '1px solid #2e323b', borderRadius: 8, color: '#e8eaed' }}
            />
            <Bar dataKey="change" radius={[0, 4, 4, 0]}>
              {chartData.map((d) => (
                <Cell key={d.name} fill={d.change >= 0 ? '#14f195' : '#ff5c5c'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-1 text-xs font-bold tracking-widest text-[#14f195]">TOP GAINERS</h3>
          {gainers.map((m) => (
            <Row key={m.id} m={m} />
          ))}
        </div>
        <div>
          <h3 className="mb-1 text-xs font-bold tracking-widest text-[#ff5c5c]">TOP LOSERS</h3>
          {losers.map((m) => (
            <Row key={m.id} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
