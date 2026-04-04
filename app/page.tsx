"use client";
import { useState } from "react";
import StockChart from "@/components/StockChart";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [selectedStock, setSelectedStock] = useState("TSLA");
  const [portfolio, setPortfolio] = useState<any[]>([]);

  const handleSubmit = async () => {
    const res = await fetch("/api/analyze", {
      method: "POST",
      body: JSON.stringify({ input }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* NAVBAR */}
      <div className="w-full p-4 flex justify-between items-center border-b border-gray-800 bg-black/40 backdrop-blur-xl">
        <h1 className="text-2xl font-bold text-green-400 tracking-wide">
          🛡️ SentinelTrade AI
        </h1>
        <p className="text-sm text-gray-400">AI Safe Trading System</p>
      </div>

      {/* MAIN CONTAINER */}
      <div className="p-6 max-w-4xl mx-auto">

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl space-y-6">

          {/* TITLE */}
          <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            🛡️ SentinelTrade AI
          </h1>

          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-3 gap-4 text-center mb-6">
            <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
              <p className="text-xs text-gray-400">Trades</p>
              <p className="text-xl font-extrabold text-green-400">
                {portfolio.length}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
              <p className="text-xs text-gray-400">Stock</p>
              <p className="text-lg font-bold">{selectedStock}</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
              <p className="text-xs text-gray-400">Status</p>
              <p className={`text-lg font-bold ${
                result?.status === "SUCCESS"
                  ? "text-green-400"
                  : "text-red-400"
              }`}>
                {result?.status || "Idle"}
              </p>
            </div>
          </div>

          {/* INPUT SECTION */}
          <div className="space-y-6">

            {/* STOCK SELECT */}
            <div className="relative">
              <select
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
                className="w-full p-3 rounded-xl bg-black/60 border border-gray-700 text-white focus:ring-2 focus:ring-blue-400 appearance-none"
              >
                <option value="TSLA">Tesla (TSLA)</option>
                <option value="AAPL">Apple (AAPL)</option>
                <option value="GOOGL">Google (GOOGL)</option>
                <option value="AMZN">Amazon (AMZN)</option>
                <option value="MSFT">Microsoft (MSFT)</option>
                <option value="NVDA">Nvidia (NVDA)</option>
              </select>

              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                ▼
              </div>
            </div>

            {/* INPUT */}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Buy 5 Tesla"
              className="w-full p-3 rounded-xl bg-black/60 border border-gray-700 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400"
            />

            {/* BUY / SELL */}
            <div className="flex gap-4">
              <button className="flex-1 bg-green-500 hover:bg-green-600 transition transform hover:scale-105 p-3 rounded-xl font-semibold shadow-lg">
                Buy
              </button>

              <button className="flex-1 bg-red-500 hover:bg-red-600 transition transform hover:scale-105 p-3 rounded-xl font-semibold shadow-lg">
                Sell
              </button>
            </div>

            {/* ANALYZE */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 hover:scale-105 transition transform p-3 rounded-xl font-bold shadow-xl"
            >
              🚀 Analyze Trade
            </button>
          </div>

          {/* RESULT */}
          {result && (
  <div className="bg-gradient-to-br from-black/60 to-gray-900 border border-gray-700 rounded-2xl p-5 space-y-4 shadow-xl">

    <h2 className="text-lg font-bold text-blue-400 text-center">
      🤖 AI Decision Engine
    </h2>

    <div className="flex justify-between items-center">
      <p className="text-sm text-gray-400">Status</p>
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
        result.status === "SUCCESS"
          ? "bg-green-500/20 text-green-400"
          : "bg-red-500/20 text-red-400"
      }`}>
        {result.status}
      </span>
    </div>

    <div className="flex justify-between items-center">
      <p className="text-sm text-gray-400">AI Decision</p>
      <span className="text-sm font-medium">
        {result.status === "SUCCESS"
          ? "✅ Trade Approved"
          : "❌ Trade Blocked"}
      </span>
    </div>

    {result.reason && (
      <div className="bg-black/40 p-3 rounded-lg border border-gray-700">
        <p className="text-xs text-gray-400">Reason</p>
        <p className="text-green-300 text-sm mt-1">
          {result.reason}
        </p>
      </div>
    )}

    <div className="bg-black/30 p-3 rounded-lg border border-gray-800">
      <p className="text-xs text-gray-400 mb-1">Parsed Intent</p>
      <pre className="text-xs text-gray-300">
        {JSON.stringify(result.intent, null, 2)}
      </pre>
    </div>

  </div>
)}

          {/* CHART */}
          {result?.intent?.stock && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-center">
                📈 Market Analysis
              </h2>
              <StockChart stock={result.intent.stock} />
            </div>
          )}

          {/* INSIGHTS */}
          {result?.intent?.stock && (
            <div className="bg-black/40 rounded-xl border border-gray-700 p-4 space-y-2">
              <h2 className="text-lg font-bold text-center">
                📊 Market Insights
              </h2>

              <ul className="text-sm text-gray-300 space-y-1">
                <li>• High volatility during opening hours</li>
                <li>• Tech stocks trending upward recently</li>
                <li>• Consider diversification</li>
              </ul>
            </div>
          )}

          {/* PORTFOLIO */}
          {portfolio.length > 0 && (
            <div className="bg-black/40 rounded-xl p-4 space-y-3">
              <h2 className="text-lg font-bold text-center">
                💼 Portfolio
              </h2>

              <p className="text-center text-sm text-gray-400">
                Total Trades: {portfolio.length}
              </p>

              <ul className="text-sm space-y-1">
                {portfolio.map((p, i) => (
                  <li key={i}>
                    {p.type} {p.qty} shares of {p.stock}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* FOOTER */}
          {result && (
            <div className="text-center space-y-2">
              <p className="text-xs text-gray-400">
                Powered by AI-driven intent validation
              </p>

              <p className="text-sm font-semibold">
                ⚠️ Risk Level:{" "}
                <span className="text-yellow-400">
                  {result?.intent?.quantity > 5 ? "High" : "Moderate"}
                </span>
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}