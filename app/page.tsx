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
  const handleTrade = (type: string) => {
  const newTrade = {
    stock: selectedStock,
    qty: 5,
    type,
  };

  setPortfolio((prev) => [...prev, newTrade]);
  setInput(`${type} 5 ${selectedStock}`);
};

  const handleQuickTrade = (type: string) => {
    setInput(`${type} 5 ${selectedStock}`);
  };

  return (
    <div className="min-h-screen bg-black relative flex items-center justify-center text-white">

  {/* Background Glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 blur-3xl"></div>

  {/* ✅ HEADER GOES HERE */}
  <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center pt-20 bg-black/30 backdrop-blur-lg border-b border-gray-800">
    <h1 className="text-xl font-bold text-green-400">🛡️ SentinelTrade</h1>
    <p className="text-sm text-gray-400">AI Safe Trading System</p>
  </div>

  {/* MAIN CARD */}
  <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl ...">
        
        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
  🛡️ SentinelTrade AI
</h1>
<div className="grid grid-cols-3 gap-3 text-center mt-4">
  
  <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-3 rounded-xl shadow-md">
    <p className="text-xs text-gray-400">Trades</p>
    <p className="text-lg font-bold">{portfolio.length}</p>
  </div>

  <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-3 rounded-xl shadow-md">
    <p className="text-xs text-gray-400">Stock</p>
    <p className="text-lg font-bold">{selectedStock}</p>
  </div>

  <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-3 rounded-xl shadow-md">
    <p className="text-xs text-gray-400">Status</p>
    <p className="text-lg font-bold text-green-400">
      {result?.status || "Idle"}
    </p>
  </div>

</div>

        {/* STOCK SELECTOR */}
        <div className="relative w-full">
  <select
    value={selectedStock}
    onChange={(e) => setSelectedStock(e.target.value)}
    className="w-full p-3 pr-10 rounded-lg bg-gray-900 text-white border border-gray-600 appearance-none"
  >
    <option value="TSLA">Tesla (TSLA)</option>
    <option value="AAPL">Apple (AAPL)</option>
    <option value="GOOGL">Google (GOOGL)</option>
    <option value="AMZN">Amazon (AMZN)</option>
    <option value="MSFT">Microsoft (MSFT)</option>
    <option value="NVDA">Nvidia (NVDA)</option>
    <option value="META">Meta (META)</option>
  </select>

  {/* Custom Arrow */}
  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
    ▼
  </div>
</div>

        {/* INPUT */}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Buy 5 TSLA"
          className="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-600"
        />

        {/* QUICK BUTTONS */}
        <div className="flex gap-4 mt-2">
  <button
    onClick={() => handleTrade("BUY")}
    className="flex-1 bg-green-500 hover:bg-green-600 p-3 rounded-xl transition-all duration-200 hover:scale-105"
  >
    Buy
  </button>

  <button
    onClick={() => handleTrade("SELL")}
    className="flex-1 bg-red-500 hover:bg-red-600 p-3 rounded-xl transition-all duration-200 hover:scale-105"
  >
    Sell
  </button>
</div>

        {/* ANALYZE BUTTON */}
        <div className="flex justify-center mt-6">
  <button
    onClick={handleSubmit}
    className="px-8 py-3 rounded-xl font-semibold text-lg 
    bg-gradient-to-r from-green-400 to-blue-500 
    hover:from-green-500 hover:to-blue-600 
    transition-all duration-300 
    shadow-[0_0_20px_rgba(0,255,150,0.4)] 
    hover:scale-105"
  >
    🚀 Analyze Trade
  </button>
</div>
        {/* RESULT */}
        {result && (
          <div className="mt-4 p-4 bg-black/40 border border-gray-700 rounded-xl shadow-lg">
            
            <p className="font-bold text-lg">
              Status:{" "}
              <span
                className={
                  result.status === "APPROVED"
                    ? "text-green-400 animate-pulse"
                    : "text-red-400 animate-pulse"
                }
              >
                {result.status}
              </span>
            </p>

            <p className="mt-2 text-sm text-gray-300">
              AI Decision:{" "}
              {result.status === "SUCCESS"
                ? "Trade Approved"
                : "Trade Blocked"}
            </p>

            {result.reason && (
              <p className="text-green-300 mt-2">
                Reason: {result.reason}
              </p>
            )}

            <pre className="mt-3 text-sm">
              {JSON.stringify(result.intent, null, 2)}
            </pre>
          </div>
        )}

        {/* CHART SECTION */}
        {result?.intent?.stock && (
          <>
            <h2 className="text-xl font-bold text-center mt-4">
              📈 Market Analysis
            </h2>

            <StockChart stock={result.intent.stock} />
          </>
        )}
        {result?.intent?.stock && (
  <div className="mt-6 p-4 bg-black/40 rounded-xl border border-gray-700">
    <h2 className="text-lg font-bold text-center mb-2">
      📊 Market Insights
    </h2>

    <ul className="text-sm space-y-1 text-gray-300">
      <li>• High volatility during opening hours</li>
      <li>• Tech stocks trending upward recently</li>
      <li>• Consider diversification to reduce risk</li>
    </ul>
  </div>
)}
        {portfolio.length > 0 && (
  <div className="mt-6 p-4 bg-black/40 rounded-lg">
    <h2 className="text-lg font-bold text-center mb-2">
      💼 Portfolio
    </h2>

    <p className="text-center text-sm text-gray-400 mb-2">
      Total Trades: {portfolio.length}
    </p>

    <ul className="text-sm space-y-5">
      {portfolio.map((p, index) => (
        <li key={index}>
          {p.type} {p.qty} shares of {p.stock}
        </li>
      ))}
    </ul>
  </div>
)}

        {/* AI FOOTER */}
        {result && (
          <p className="text-xs text-gray-400 text-center mt-4">
            Powered by AI-driven intent validation and policy enforcement
          </p>
        )}
        {result && (
  <p className="text-center text-sm font-semibold mt-2">
    ⚠️ Risk Level:{" "}
    <span className="text-yellow-400">
      {result.quantity > 5 ? "High" : "Moderate"}
    </span>
  </p>
)}

      </div>
    </div>
  );
}