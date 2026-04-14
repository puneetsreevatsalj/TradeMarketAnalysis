import { MARKET_SERIES, SAMPLE_HOLDINGS } from "@/lib/mock-data";
import type { AnalysisResponse } from "@/lib/types";

type DashboardCardsProps = {
  selectedStock: string;
  result: AnalysisResponse | null;
  analyzedCount: number;
};

export default function DashboardCards({
  selectedStock,
  result,
  analyzedCount,
}: DashboardCardsProps) {
  // Convert all values to INR (Rs.)
  const usdToInr = 83;
  const portfolioValue = SAMPLE_HOLDINGS.reduce(
    (sum, holding) => sum + holding.shares * holding.price * usdToInr,
    0
  );
  const latestPrice =
    Math.round((MARKET_SERIES[selectedStock]?.[MARKET_SERIES[selectedStock].length - 1]?.price ?? 0) * usdToInr);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <article className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5 shadow-[0_16px_50px_rgba(2,6,23,0.18)]">
        <p className="text-sm text-slate-400">Portfolio value</p>
        <p className="mt-2 text-3xl font-semibold text-white drop-shadow-sm">
          Rs. {Math.round(portfolioValue).toLocaleString("en-IN")}
        </p>
        <p className="mt-3 text-sm text-emerald-300">Live portfolio context for every screened trade</p>
      </article>

      <article className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5 shadow-[0_16px_50px_rgba(2,6,23,0.18)]">
        <p className="text-sm text-slate-400">Focused symbol</p>
        <p className="mt-2 text-3xl font-semibold text-cyan-300 drop-shadow-sm">{selectedStock}</p>
        <p className="mt-1 text-sm text-slate-400">Last mock price: <span className="font-semibold text-cyan-200">Rs. {latestPrice.toLocaleString("en-IN")}</span></p>
      </article>

      <article className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5 shadow-[0_16px_50px_rgba(2,6,23,0.18)]">
        <p className="text-sm text-slate-400">Session state</p>
        <p className="mt-2 text-3xl font-semibold text-white drop-shadow-sm">{result?.status ?? "READY"}</p>
        <p className="mt-1 text-sm text-slate-400">{analyzedCount} trade requests analyzed</p>
      </article>
    </div>
  );
}
