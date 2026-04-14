import { STOCK_PROFILES } from "@/lib/mock-data";

type TradePanelProps = {
  input: string;
  setInput: (value: string) => void;
  selectedStock: string;
  setSelectedStock: (value: string) => void;
  handleSubmit: () => void;
  loading: boolean;
};

export default function TradePanel({
  input,
  setInput,
  selectedStock,
  setSelectedStock,
  handleSubmit,
  loading,
}: TradePanelProps) {
  const quickPrompts = [`Buy 8 ${selectedStock}`, `Sell 5 ${selectedStock}`, "Buy 12 NVDA"];

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.86),rgba(15,23,42,0.74))] p-6 shadow-[0_20px_80px_rgba(2,6,23,0.28)]">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Trade intake</p>
        <h2 className="text-2xl font-semibold text-white">Run a guarded trade analysis</h2>
        <p className="text-sm leading-6 text-slate-300">
          Enter a natural-language order and the policy engine will parse, validate, and simulate
          the request before approval.
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        <select
          value={selectedStock}
          onChange={(event) => setSelectedStock(event.target.value)}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
        >
          {STOCK_PROFILES.map((stock) => (
            <option key={stock.symbol} value={stock.symbol}>
              {stock.name} ({stock.symbol})
            </option>
          ))}
        </select>

        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={`Example: Buy 12 ${selectedStock}`}
          rows={4}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500"
        />

        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setInput(prompt)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 hover:bg-white/10"
            >
              {prompt}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Analyzing..." : "Analyze trade"}
        </button>

        <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.04] p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Demo tip</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            For presentations, start with a valid request like <span className="text-cyan-200">Buy 8 TSLA</span>,
            then show a blocked request like <span className="text-cyan-200">Buy 120 TSLA</span> to highlight the safety layer.
          </p>
        </div>
      </div>
    </section>
  );
}
