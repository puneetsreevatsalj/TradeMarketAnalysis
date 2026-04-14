import { MARKET_SERIES, STOCK_PROFILES } from "@/lib/mock-data";
import type { TradeExecution, TradeIntent } from "@/lib/types";

export function executeTrade(intent: TradeIntent): TradeExecution {
  const stockName =
    STOCK_PROFILES.find((stock) => stock.symbol === intent.stock)?.name ?? intent.stock ?? "Unknown";
  const series = intent.stock ? MARKET_SERIES[intent.stock] : undefined;
  const estimatedPrice = series?.[series.length - 1]?.price ?? 0;
  const estimatedValue = estimatedPrice * (intent.quantity ?? 0);

  return {
    stock: intent.stock ?? "UNKNOWN",
    stockName,
    quantity: intent.quantity ?? 0,
    action: intent.action ?? "BUY",
    estimatedPrice,
    estimatedValue,
    summary: `${intent.action} ${intent.quantity} shares of ${stockName} near $${estimatedPrice.toFixed(2)}.`,
  };
}
