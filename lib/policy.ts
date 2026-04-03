const MAX_QUANTITY = 10;
const ALLOWED_STOCKS = ["TSLA", "AAPL"];

export function validatePolicy(intent: any) {
  if (!intent.action) return { valid: false, reason: "No action specified" };

  if (!intent.stock)
    return { valid: false, reason: "Stock not allowed" };

  if (!intent.quantity)
    return { valid: false, reason: "Quantity missing" };

  if (intent.quantity > MAX_QUANTITY)
    return { valid: false, reason: "Exceeded max quantity limit" };

  if (!ALLOWED_STOCKS.includes(intent.stock))
    return { valid: false, reason: "Stock not allowed" };

  return { valid: true };
}