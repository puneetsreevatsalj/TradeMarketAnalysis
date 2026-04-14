import { PLATFORM_NOTES, STOCK_PROFILES } from "@/lib/mock-data";

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-8 shadow-2xl shadow-black/20 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">About SentinelTrade AI</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-white md:text-5xl">
          A safer, more explainable trading workspace for simulation-first decision making.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
          This product combines natural-language trade intake, guardrail-based approval logic,
          and portfolio-aware visual analytics in a single dashboard. The goal is not blind
          automation. The goal is disciplined review before capital is put at risk.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {PLATFORM_NOTES.map((note) => (
          <article
            key={note}
            className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-6 text-slate-300"
          >
            {note}
          </article>
        ))}
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Coverage</p>
            <h2 className="text-3xl font-semibold text-white">Tracked market universe</h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-slate-400">
            The imported repository introduced more screens; this rebuilt version also consolidates
            the watchlist into one shared data model so the experience stays consistent across pages.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {STOCK_PROFILES.map((stock) => (
            <article
              key={stock.symbol}
              className="rounded-[1.25rem] border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-white">
                  {stock.name} <span className="text-cyan-300">({stock.symbol})</span>
                </h3>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  {stock.sector}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{stock.thesis}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
