"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function getAISuggestion(data: any[]) {
  if (!data || data.length < 2) return "🧠 Analyzing market...";

  const last = data[data.length - 1]?.price;
  const prev = data[data.length - 2]?.price;

  if (last > prev) return "📈 Uptrend — Good time to BUY";
  if (last < prev) return "📉 Downtrend — Consider WAITING";
  return "⚖️ Stable Market — HOLD";
}

export default function StockChart({ stock }: { stock: string }) {

  const dataMap: any = {
    TSLA: [
      { time: "9AM", price: 350 },
      { time: "10AM", price: 360 },
      { time: "11AM", price: 355 },
      { time: "12PM", price: 370 },
    ],
    AAPL: [
      { time: "9AM", price: 180 },
      { time: "10AM", price: 185 },
      { time: "11AM", price: 182 },
      { time: "12PM", price: 188 },
    ],
  };

  const data = dataMap[stock] || [];

  // 🔥 TREND LOGIC (Step 5.2)
  const latest = data?.[data.length - 1]?.price || 0;
  const previous = data?.[data.length - 2]?.price || 0;
  const trend = latest > previous ? "UP" : "DOWN";

  return (
    <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-black/60 to-gray-900 border border-gray-700 shadow-[0_0_30px_rgba(34,197,94,0.2)] space-y-4">

      {/* 🔥 STEP 5.3 — TREND HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-yellow-400">
          📊 Live Market Trend
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            trend === "UP"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {trend === "UP" ? "📈 Bullish" : "📉 Bearish"}
        </span>
      </div>

      {/* STOCK TITLE */}
      <h2 className="text-center text-xl font-bold">
        {stock} Market Data
      </h2>

      {/* CURRENT PRICE */}
      <p className="text-center text-green-400 text-lg font-semibold">
        💰 Current Price: ${latest || "--"}
      </p>

      {/* 🔥 STEP 5.4 — AI SUGGESTION PANEL */}
      <div className="p-3 rounded-xl bg-black/40 border border-gray-700 text-center">
        <p className="text-sm text-gray-400">AI Suggestion</p>

        <p className="text-lg font-semibold mt-1">
          {getAISuggestion(data)}
        </p>
      </div>

      {/* 📈 CHART */}
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#00ff00"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 STEP 5.5 — EXTRA INSIGHT */}
      <div className="p-3 rounded-xl bg-black/30 border border-gray-800 text-center">
        <p className="text-xs text-gray-400">
          Market Insight
        </p>

        <p className="text-sm text-gray-300 mt-1">
          {trend === "UP"
            ? "Momentum is strong — potential breakout zone"
            : "Market shows weakness — wait for confirmation"}
        </p>
      </div>

    </div>
  );
}