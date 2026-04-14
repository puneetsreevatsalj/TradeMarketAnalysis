import type { TradeIntent } from "@/lib/types";

const STOCK_ALIASES: Record<string, string> = {
  tesla: "TSLA",
  tsla: "TSLA",
  apple: "AAPL",
  aapl: "AAPL",
  google: "GOOGL",
  googl: "GOOGL",
  alphabet: "GOOGL",
  amazon: "AMZN",
  amzn: "AMZN",
  microsoft: "MSFT",
  msft: "MSFT",
  nvidia: "NVDA",
  nvda: "NVDA",
};

export function parseIntent(input: string): TradeIntent {
  const normalized = input.trim().toLowerCase().replace(/[,.]/g, " ");
  const words = normalized.split(/\s+/).filter(Boolean);

  let action: TradeIntent["action"] = null;
  if (words.includes("buy")) action = "BUY";
  if (words.includes("sell")) action = "SELL";

  const quantityMatch = normalized.match(/\b(\d+)\b/);
  const quantity = quantityMatch ? Number(quantityMatch[1]) : null;

  const stock = words.find((word) => STOCK_ALIASES[word]);

  return {
    action,
    stock: stock ? STOCK_ALIASES[stock] : null,
    quantity,
  };
}
