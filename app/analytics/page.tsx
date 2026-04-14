import { ANALYTICS_SUMMARY, MARKET_SERIES, SECTOR_STRENGTH } from "@/lib/mock-data";

const toneClasses: Record<string, string> = {
  emerald: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20",
  sky: "text-sky-300 bg-sky-400/10 border-sky-400/20",
  amber: "text-amber-300 bg-amber-400/10 border-amber-400/20",
  rose: "text-rose-300 bg-rose-400/10 border-rose-400/20",
};

export default function AnalyticsPage() {
  const intradaySpread = Object.entries(MARKET_SERIES).map(([symbol, points]) => {
    const prices = points.map((point) => point.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const spread = (((max - min) / min) * 100).toFixed(1);

    return { symbol, spread };
  });

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Analytics</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Risk-aware dashboard telemetry</h1>
        <p className="mt-3 max-w-3xl text-slate-300">
          This page takes the extra analytics route from the source repository and turns it into a
          tighter operating view with deterministic metrics and consistent mock data.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {ANALYTICS_SUMMARY.map((item) => (
          <article
            key={item.label}
            className={`rounded-[1.25rem] border p-5 ${toneClasses[item.tone]}`}
          >
            <p className="text-sm">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold">{item.value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
          <h2 className="text-2xl font-semibold text-white">Sector strength</h2>
          <div className="mt-6 space-y-4">
            {SECTOR_STRENGTH.map((sector) => (
              <div key={sector.name}>
                <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                  <span>{sector.name}</span>
                  <span>{sector.value}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/8">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                    style={{ width: `${sector.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
          <h2 className="text-2xl font-semibold text-white">Intraday spread</h2>
          <div className="mt-6 space-y-3">
            {intradaySpread.map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
              >
                <span className="font-medium text-white">{item.symbol}</span>
                <span className="text-cyan-300">{item.spread}%</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
