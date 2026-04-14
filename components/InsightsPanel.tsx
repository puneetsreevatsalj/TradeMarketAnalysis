
import { STOCK_PROFILES } from "@/lib/mock-data";

export default function InsightsPanel({ stock, series }: { stock: string; series?: { time: string; price: number }[] }) {
  const data = series && series.length > 0 ? series : [];
  const first = data[0]?.price ?? 0;
  const last = data[data.length - 1]?.price ?? 0;
  const direction = last > first ? "Bullish bias" : last < first ? "Bearish bias" : "Sideways";
  const move = first ? (((last - first) / first) * 100).toFixed(1) : "0.0";
  const thesis =
    STOCK_PROFILES.find((item) => item.symbol === stock)?.thesis ??
    "Monitor liquidity and confirm trend before execution.";

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.86),rgba(15,23,42,0.74))] p-6 shadow-[0_20px_80px_rgba(2,6,23,0.28)]">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Market insights</h2>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
          {stock}
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-slate-400">Direction</p>
          <p className="mt-2 text-lg font-medium text-white">{direction}</p>
        </div>
        <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-slate-400">Session move</p>
          <p className="mt-2 text-lg font-medium text-emerald-300">{move}%</p>
        </div>
        <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-slate-400">Analyst note</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">{thesis}</p>
        </div>
      </div>
    </section>
  );
}
