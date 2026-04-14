import type { Holding } from "@/lib/types";

export default function PortfolioPanel({ portfolio }: { portfolio: Holding[] }) {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.86),rgba(15,23,42,0.74))] p-6 shadow-[0_20px_80px_rgba(2,6,23,0.28)]">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Top holdings</h2>
        <span className="text-sm text-slate-400">{portfolio.length} positions</span>
      </div>

      <div className="mt-5 space-y-3">
        {portfolio.map((holding) => (
          <div
            key={holding.symbol}
            className="flex items-center justify-between rounded-[1.4rem] border border-white/10 bg-white/5 px-4 py-3"
          >
            <div>
              <p className="font-medium text-white">{holding.symbol}</p>
              <p className="text-sm text-slate-400">
                {holding.shares} shares · {holding.name}
              </p>
            </div>
            <div className="text-right">
              <p className="text-white">Rs. {Math.round(holding.shares * holding.price * 83).toLocaleString("en-IN")}</p>
              <p className={holding.change >= 0 ? "text-emerald-300" : "text-rose-300"}>
                {holding.change >= 0 ? "+" : ""}
                {holding.change}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
