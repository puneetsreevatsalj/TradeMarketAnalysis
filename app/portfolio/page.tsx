import { SAMPLE_HOLDINGS } from "@/lib/mock-data";

export default function PortfolioPage() {
  const usdToInr = 83;
  const totalValue = SAMPLE_HOLDINGS.reduce(
    (sum, holding) => sum + holding.shares * holding.price * usdToInr,
    0
  );
  const totalDayMove = SAMPLE_HOLDINGS.reduce(
    (sum, holding) => sum + holding.shares * holding.price * usdToInr * (holding.change / 100),
    0
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-[1.5rem] border border-white/10 bg-white/6 p-6">
          <p className="text-sm text-slate-400">Portfolio value</p>
          <p className="mt-2 text-3xl font-semibold text-white">
            Rs. {Math.round(totalValue).toLocaleString("en-IN")}
          </p>
        </article>
        <article className="rounded-[1.5rem] border border-white/10 bg-white/6 p-6">
          <p className="text-sm text-slate-400">Daily move</p>
          <p
            className={`mt-2 text-3xl font-semibold ${
              totalDayMove >= 0 ? "text-emerald-300" : "text-rose-300"
            }`}
          >
            {totalDayMove >= 0 ? "+" : "-"}Rs. {Math.abs(Math.round(totalDayMove)).toLocaleString("en-IN")}
          </p>
        </article>
        <article className="rounded-[1.5rem] border border-white/10 bg-white/6 p-6">
          <p className="text-sm text-slate-400">Positions</p>
          <p className="mt-2 text-3xl font-semibold text-cyan-300">{SAMPLE_HOLDINGS.length}</p>
        </article>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
        <h1 className="text-3xl font-semibold text-white">Portfolio holdings</h1>
        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10">
          <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] gap-3 bg-white/6 px-4 py-3 text-sm uppercase tracking-[0.2em] text-slate-400">
            <span>Asset</span>
            <span className="text-right">Shares</span>
            <span className="text-right">Price</span>
            <span className="text-right">Day</span>
          </div>
          {SAMPLE_HOLDINGS.map((holding) => (
            <div
              key={holding.symbol}
              className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] gap-3 border-t border-white/10 px-4 py-4"
            >
              <div>
                <p className="font-medium text-white">{holding.name}</p>
                <p className="text-sm text-slate-400">
                  {holding.symbol} · {holding.sector}
                </p>
              </div>
              <p className="text-right text-slate-200">{holding.shares}</p>
              <p className="text-right text-slate-200">Rs. {Math.round(holding.price * usdToInr).toLocaleString("en-IN")}</p>
              <p
                className={`text-right font-medium ${
                  holding.change >= 0 ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {holding.change >= 0 ? "+" : ""}
                {holding.change}%
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
