import type { Holding, StockProfile } from "@/lib/types";

export const STOCK_PROFILES: StockProfile[] = [
  {
    symbol: "TSLA",
    name: "Tesla",
    sector: "Consumer Discretionary",
    thesis: "Momentum stock with wide intraday ranges and strong retail attention.",
  },
  {
    symbol: "AAPL",
    name: "Apple",
    sector: "Technology",
    thesis: "Large-cap anchor name with steadier price action and resilient cash flows.",
  },
  {
    symbol: "NVDA",
    name: "NVIDIA",
    sector: "Technology",
    thesis: "AI infrastructure leader with fast-moving sentiment and sharp trend continuation.",
  },
  {
    symbol: "MSFT",
    name: "Microsoft",
    sector: "Technology",
    thesis: "Defensive mega-cap with durable cloud exposure and balanced trend behavior.",
  },
  {
    symbol: "AMZN",
    name: "Amazon",
    sector: "Consumer Discretionary",
    thesis: "Retail and cloud blend with medium volatility and earnings-driven breakout potential.",
  },
  {
    symbol: "GOOGL",
    name: "Alphabet",
    sector: "Communication Services",
    thesis: "Quality compounder with improving AI catalyst narrative and stable participation.",
  },
];

export const MARKET_SERIES: Record<string, { time: string; price: number }[]> = {
  TSLA: [
    { time: "09:30", price: 236 },
    { time: "10:30", price: 241 },
    { time: "11:30", price: 239 },
    { time: "12:30", price: 244 },
    { time: "13:30", price: 247 },
    { time: "14:30", price: 245 },
  ],
  AAPL: [
    { time: "09:30", price: 191 },
    { time: "10:30", price: 192 },
    { time: "11:30", price: 193 },
    { time: "12:30", price: 192 },
    { time: "13:30", price: 194 },
    { time: "14:30", price: 195 },
  ],
  NVDA: [
    { time: "09:30", price: 918 },
    { time: "10:30", price: 925 },
    { time: "11:30", price: 932 },
    { time: "12:30", price: 928 },
    { time: "13:30", price: 940 },
    { time: "14:30", price: 948 },
  ],
  MSFT: [
    { time: "09:30", price: 421 },
    { time: "10:30", price: 423 },
    { time: "11:30", price: 422 },
    { time: "12:30", price: 425 },
    { time: "13:30", price: 427 },
    { time: "14:30", price: 426 },
  ],
  AMZN: [
    { time: "09:30", price: 182 },
    { time: "10:30", price: 183 },
    { time: "11:30", price: 184 },
    { time: "12:30", price: 183 },
    { time: "13:30", price: 186 },
    { time: "14:30", price: 187 },
  ],
  GOOGL: [
    { time: "09:30", price: 161 },
    { time: "10:30", price: 160 },
    { time: "11:30", price: 162 },
    { time: "12:30", price: 163 },
    { time: "13:30", price: 164 },
    { time: "14:30", price: 165 },
  ],
};

export const SAMPLE_HOLDINGS: Holding[] = [
  { symbol: "NVDA", name: "NVIDIA", shares: 24, price: 948, change: 2.8, sector: "Technology" },
  { symbol: "MSFT", name: "Microsoft", shares: 18, price: 426, change: 1.1, sector: "Technology" },
  { symbol: "AAPL", name: "Apple", shares: 35, price: 195, change: 0.8, sector: "Technology" },
  { symbol: "TSLA", name: "Tesla", shares: 12, price: 245, change: -1.5, sector: "Consumer Discretionary" },
];

export const ANALYTICS_SUMMARY = [
  { label: "Win Rate", value: "74.2%", tone: "emerald" },
  { label: "Protected Trades", value: "128", tone: "sky" },
  { label: "Avg Risk Score", value: "31/100", tone: "amber" },
  { label: "Slippage Alerts", value: "6", tone: "rose" },
];

export const SECTOR_STRENGTH = [
  { name: "Technology", value: 78 },
  { name: "Consumer", value: 65 },
  { name: "Energy", value: 41 },
  { name: "Financials", value: 58 },
];

export const PLATFORM_NOTES = [
  "Intent parsing checks action, quantity, and supported symbols before execution.",
  "Policy guardrails block oversized orders and unsupported tickers.",
  "Dashboard insights combine directional trend with scenario-based AI commentary.",
];
