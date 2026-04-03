export function executeTrade(intent: any) {
  return `Executed ${intent.action} of ${intent.quantity} shares of ${intent.stock}`;
}