"use client";

import { startTransition, useState } from "react";

import DashboardCards from "@/components/DashboardCards";
import InsightsPanel from "@/components/InsightsPanel";
import Loader from "@/components/Loader";
import MovingCarousel from "@/components/MovingCarousel";
import PortfolioPanel from "@/components/PortfolioPanel";
import ResultPanel from "@/components/ResultPanel";

import StockChart from "@/components/StockChart";
import TradePanel from "@/components/TradePanel";
import { SAMPLE_HOLDINGS, STOCK_PROFILES, MARKET_SERIES } from "@/lib/mock-data";
import type { AnalysisResponse, TradeAction } from "@/lib/types";

// Generate a random walk price series for a stock, optionally following a previous trend
function generateRandomSeries(
  baseSeries: { time: string; price: number }[],
  trend: "up" | "down" | null = null
): { time: string; price: number }[] {
  const volatility = Math.random() * 2 + 1.5; // 1.5% to 3.5% per step
  let lastPrice = baseSeries[0]?.price ?? 100;
  const upBias = trend === "up" ? 0.15 : trend === "down" ? -0.15 : 0;
  return baseSeries.map((point: { time: string; price: number }, idx: number) => {
    if (idx === 0) return { ...point };
    // Bias the random walk to follow previous trend
    const change = (Math.random() - 0.45 + upBias) * volatility;
    lastPrice = Math.max(1, lastPrice + change);
    return { time: point.time, price: Math.round(lastPrice * 100) / 100 };
  });
}

// Compute trend direction from a price series
function getTrend(series: { price: number }[]): "up" | "down" {
  if (!series.length) return "up";
  return series[series.length - 1].price >= series[0].price ? "up" : "down";
}

// Compute confidence and risk based on trend strength
function getConfidenceAndRisk(series: { price: number }[]): { confidence: number; risk: "Low" | "High" | "Moderate" } {
  if (!series.length) return { confidence: 50, risk: "Moderate" };
  const first = series[0].price;
  const last = series[series.length - 1].price;
  const pct = first ? (last - first) / first : 0;
  if (pct > 0.04) return { confidence: 95, risk: "Low" };
  if (pct > 0.015) return { confidence: 85, risk: "Low" };
  if (pct > -0.015) return { confidence: 70, risk: "Moderate" };
  if (pct > -0.04) return { confidence: 60, risk: "High" };
  return { confidence: 50, risk: "High" };
}

const STOCK_IMAGES: Record<string, string> = {
  TSLA: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80",
  AAPL: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
  NVDA: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  MSFT: "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&w=1200&q=80",
  AMZN: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=80",
  GOOGL: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=1200&q=80",
};

const HERO_CARDS = STOCK_PROFILES.map((stock, index) => ({
  id: index + 1,
  title: `${stock.name} (${stock.symbol})`,
  subtitle: stock.thesis,
  image: STOCK_IMAGES[stock.symbol],
}));

const DEMO_STEPS = [
  {
    id: "01",
    title: "Type a trade naturally",
    body: "Start with a simple instruction like 'Buy 8 TSLA' and let the parser turn it into structured intent.",
  },
  {
    id: "02",
    title: "Screen policy risk",
    body: "Guardrails inspect symbol support, quantity, and execution constraints before anything is approved.",
  },
  {
    id: "03",
    title: "Read the decision",
    body: "The dashboard explains confidence, risk, market context, and portfolio relevance in one place.",
  },
];

export default function Home() {
  const [input, setInput] = useState("Buy 5 TSLA");
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [series, setSeries] = useState<{ time: string; price: number }[] | undefined>(undefined);
  // Cache for per-stock-action analysis and series
  const [analysisCache] = useState(() => new Map<string, { result: AnalysisResponse; series: { time: string; price: number }[] }>());
  const [loading, setLoading] = useState(false);
  // Start with TSLA, but always update to the last analyzed stock
  const [selectedStock, setSelectedStock] = useState<string>("TSLA");
  const [analyzedCount, setAnalyzedCount] = useState(0);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Parse intent from input for cache key
      const inputText = input.trim().toUpperCase();

      // Parse action and stock robustly
      let action: TradeAction = inputText.includes("SELL") ? "SELL" : "BUY";
      // Try to extract stock symbol from input, fallback to selectedStock or TSLA
      let stockMatch = inputText.match(/\b([A-Z]{2,6})\b/);
      let stock = stockMatch ? stockMatch[1] : selectedStock || "TSLA";
      // Prevent malformed input like "BUY 5 BUY"
      if (!stock || stock === "BUY" || stock === "SELL") stock = "TSLA";
      const cacheKey = `${stock}-${action}`;

      // If cached, reuse previous analysis/series
      if (analysisCache.has(cacheKey)) {
        const cached = analysisCache.get(cacheKey)!;
        startTransition(() => {
          setResult(cached.result);
          setSeries(cached.series);
          setAnalyzedCount((count) => count + 1);
          setSelectedStock(stock); // Always update to the last analyzed stock
        });
        setLoading(false);
        return;
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      let data: AnalysisResponse = await response.json();

      // Find previous trend for this stock (any action)
      let prevTrend: "up" | "down" | null = null;
      for (const [key, value] of analysisCache.entries()) {
        if (key.startsWith(stock + "-")) {
          prevTrend = getTrend(value.series);
          break;
        }
      }

      const baseSeries = MARKET_SERIES[stock] || MARKET_SERIES["TSLA"];
      const randomSeries = generateRandomSeries(baseSeries, prevTrend);
      const trend = getTrend(randomSeries);
      const { confidence, risk } = getConfidenceAndRisk(randomSeries);

      // Patch confidence/risk in analysis result (confidence as integer)
      data = {
        ...data,
        confidence,
        risk,
      };

      // Cache this analysis/series
      analysisCache.set(cacheKey, { result: data, series: randomSeries });

      startTransition(() => {
        setResult(data);
        setSeries(randomSeries);
        setAnalyzedCount((count) => count + 1);
        setSelectedStock(data.intent.stock ?? stock);
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 overflow-x-hidden px-5 py-8 md:px-6 md:py-10">
      <section className="grid gap-6 lg:grid-cols-[1.28fr_0.72fr]">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(145deg,rgba(15,23,42,0.92),rgba(15,23,42,0.82)_42%,rgba(22,101,52,0.12)_100%)] p-8 shadow-[0_30px_120px_rgba(2,6,23,0.45)] backdrop-blur-xl md:p-9">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.08),transparent_24%)]" />
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">
              Integrated Trading Workspace
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Welcome to SentinelTrade AI
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              SentinelTrade AI is your all-in-one, intelligent trading platform designed for clarity, safety, and insight. Seamlessly analyze, simulate, and manage trades with a modern, multi-page dashboard. Our platform brings together advanced trade parsing, robust risk screening, and real-time analytics—empowering you to make smarter trading decisions with confidence.
            </p>
            <ul className="mt-6 max-w-2xl space-y-3 text-base text-slate-200 list-disc list-inside">
              <li><span className="font-semibold text-cyan-200">Natural Trade Input:</span> Enter trades in plain language (e.g., <span className="font-mono text-cyan-300">Buy 8 TSLA</span>) and let our AI instantly interpret your intent.</li>
              <li><span className="font-semibold text-cyan-200">Automated Policy Screening:</span> Every order is checked for symbol validity, quantity limits, and compliance before execution—keeping your trades safe.</li>
              <li><span className="font-semibold text-cyan-200">Transparent Decision Dashboard:</span> Instantly view confidence scores, risk levels, market context, and portfolio impact for every trade—all in one place.</li>
            </ul>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {DEMO_STEPS.map((step) => (
                <article
                  key={step.id}
                  className="rounded-[1.5rem] border border-white/10 bg-slate-950/25 p-4 backdrop-blur"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">{step.id}</p>
                  <h2 className="mt-3 text-lg font-semibold text-white">{step.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{step.body}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 rounded-[2rem] border border-white/8 bg-slate-950/20 p-5 md:p-6">
              <MovingCarousel cards={HERO_CARDS} />
            </div>
          </div>
        </div>

        <TradePanel
          input={input}
          setInput={setInput}
          selectedStock={selectedStock}
          setSelectedStock={setSelectedStock}
          handleSubmit={handleSubmit}
          loading={loading}
        />
      </section>

      <DashboardCards
        selectedStock={result?.intent.stock ?? selectedStock}
        result={result}
        analyzedCount={analyzedCount}
      />

      {loading ? <Loader /> : null}

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <StockChart
          stock={result?.intent.stock ?? selectedStock}
          series={series ?? undefined}
        />
        <div className="grid gap-6">
          <ResultPanel result={result} />
          <InsightsPanel stock={result?.intent.stock ?? selectedStock} series={series ?? undefined} />
        </div>
      </section>

      <PortfolioPanel portfolio={SAMPLE_HOLDINGS} />
    </main>
  );
}
