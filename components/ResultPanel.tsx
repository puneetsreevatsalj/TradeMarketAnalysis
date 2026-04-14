import type { AnalysisResponse } from "@/lib/types";

export default function ResultPanel({ result }: { result: AnalysisResponse | null }) {
  if (!result) return null;

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.86),rgba(15,23,42,0.74))] p-6 shadow-[0_20px_80px_rgba(2,6,23,0.28)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-white">AI decision summary</h2>
        <div className="flex flex-wrap items-center gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            result.status === "SUCCESS"
              ? "bg-emerald-400/10 text-emerald-300"
              : "bg-rose-400/10 text-rose-300"
          }`}
        >
          {result.status}
        </span>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
          Confidence {Math.round(result.confidence)}%
        </span>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
          Risk {result.risk}
        </span>
        </div>
      </div>

      <p className="mt-4 text-base leading-7 text-slate-200">{result.ai}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-slate-400">Parsed intent</p>
          <p className="mt-2 text-slate-200">
            {result.intent.action ?? "Unknown"} {result.intent.quantity ?? 0} {result.intent.stock ?? "N/A"}
          </p>
        </div>
        <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-slate-400">Execution summary</p>
          <p className="mt-2 text-slate-200">
            {(() => {
              const summary = result.result?.summary ?? result.reason ?? "Awaiting a valid request.";
              // Replace $amount with Rs. amount (USD to INR conversion)
              const usdToInr = 83;
              return summary.replace(/\$(\d+(?:\.\d+)?)/g, (_, usd) => {
                const inr = Math.round(parseFloat(usd) * usdToInr).toLocaleString("en-IN");
                return `Rs. ${inr}`;
              });
            })()}
          </p>
        </div>
      </div>
    </section>
  );
}
