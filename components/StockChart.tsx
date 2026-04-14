"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { MARKET_SERIES } from "@/lib/mock-data";


export default function StockChart({ stock, series }: { stock: string; series?: { time: string; price: number }[] }) {
  const data = series && series.length > 0 ? series : MARKET_SERIES[stock] ?? [];
  const first = data[0]?.price ?? 0;
  const latest = data[data.length - 1]?.price ?? 0;
  const trendUp = latest >= first;
  // USD to INR conversion (fixed rate)
  const usdToInr = 83;
  const latestINR = Math.round(latest * usdToInr);

  return (
    <section className="rounded-[2.2rem] border border-white/10 bg-slate-950/70 p-6 shadow-[0_20px_80px_rgba(2,6,23,0.35)] md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">{stock} trend</h2>
          <p className="text-sm text-slate-400">Synthetic intraday market replay</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-white">Rs. {latestINR.toLocaleString("en-IN")}</p>
          <p className={trendUp ? "text-emerald-300" : "text-rose-300"}>
            {trendUp ? "Uptrend" : "Pullback"} vs open
          </p>
        </div>
      </div>

      <div className="mt-6 h-[320px] rounded-[1.7rem] border border-white/8 bg-[linear-gradient(180deg,rgba(15,23,42,0.35),rgba(15,23,42,0.12))] px-3 pb-2 pt-4 md:px-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 14, right: 18, left: 18, bottom: 18 }}
          >
            <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.08)" />
            <XAxis
              dataKey="time"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              tickMargin={14}
              padding={{ left: 26, right: 20 }}
              minTickGap={24}
            />
            <YAxis
              stroke="#94a3b8"
              domain={["dataMin - 5", "dataMax + 5"]}
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              width={46}
            />
            <Tooltip
              cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }}
              contentStyle={{
                backgroundColor: "#020617",
                borderColor: "rgba(255,255,255,0.12)",
                borderRadius: "16px",
                boxShadow: "0 14px 40px rgba(2, 6, 23, 0.45)",
              }}
            />
            <Line
              dataKey="price"
              stroke={trendUp ? "#34d399" : "#fb7185"}
              strokeWidth={4}
              dot={{
                r: 4,
                strokeWidth: 3,
                fill: "#f8fafc",
              }}
              activeDot={{
                r: 6,
                strokeWidth: 3,
              }}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
