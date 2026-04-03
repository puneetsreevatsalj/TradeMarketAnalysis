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

  return (
    <div className="mt-6">
      <h2 className="text-lg font-bold mb-2">
  📊 {stock} Live Market Data
</h2>
      <p className="text-center text-green-400 text-lg mb-2 font-semibold">
  💰 Current Price: ${data[data.length - 1]?.price || "--"}
</p>
<p className="text-center text-yellow-400 font-semibold mb-2">
  {getAISuggestion(data)}
</p>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke="#00ff00" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}