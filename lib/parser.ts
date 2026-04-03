export function parseIntent(input: string) {
  const words = input.toLowerCase().split(" ");

  // ACTION
  let action: string | null = null;
  if (words.includes("buy")) action = "BUY";
  else if (words.includes("sell")) action = "SELL";

  // QUANTITY
  const quantityWord = words.find((w) => !isNaN(Number(w)));
  const quantity = quantityWord ? Number(quantityWord) : null;

  // STOCK MAP (SMART PARSING)
  const STOCK_MAP: any = {
    tesla: "TSLA",
    tsla: "TSLA",
    apple: "AAPL",
    aapl: "AAPL",
    google: "GOOGL",
    googl: "GOOGL",
    amazon: "AMZN",
    amzn: "AMZN",
    microsoft: "MSFT",
    msft: "MSFT",
    nvidia: "NVDA",
    nvda: "NVDA",
    meta: "META",
  };

  let stock: string | null = null;

  for (const word of words) {
    if (STOCK_MAP[word]) {
      stock = STOCK_MAP[word];
    }
  }

  return {
    action,
    stock,
    quantity,
  };
}