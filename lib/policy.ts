import type { TradeIntent, TradeValidation } from "@/lib/types";

const MAX_QUANTITY = 100;
const ALLOWED_STOCKS = ["TSLA", "AAPL", "NVDA", "MSFT", "AMZN", "GOOGL"];

export function validatePolicy(intent: TradeIntent): TradeValidation {
  if (!intent.action) {
    return { valid: false, reason: "No action specified in the request." };
  }

  if (!intent.stock || !ALLOWED_STOCKS.includes(intent.stock)) {
    return { valid: false, reason: "This stock is not supported by the simulator." };
  }

  if (!intent.quantity || intent.quantity <= 0) {
    return { valid: false, reason: "Quantity is missing or invalid." };
  }

  if (intent.quantity > MAX_QUANTITY) {
    return {
      valid: false,
      reason: `Requested quantity exceeds the ${MAX_QUANTITY}-share safety limit.`,
    };
  }

  return { valid: true };
}
