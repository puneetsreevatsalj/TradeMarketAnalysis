export type TradeAction = "BUY" | "SELL";

export type TradeIntent = {
  action: TradeAction | null;
  stock: string | null;
  quantity: number | null;
};

export type TradeValidation = {
  valid: boolean;
  reason?: string;
};

export type TradeExecution = {
  stock: string;
  stockName: string;
  quantity: number;
  action: TradeAction;
  estimatedPrice: number;
  estimatedValue: number;
  summary: string;
};

export type AnalysisResponse = {
  status: "SUCCESS" | "BLOCKED";
  intent: TradeIntent;
  ai: string;
  confidence: number;
  risk: "Low" | "Moderate" | "High";
  reason?: string;
  result?: TradeExecution;
};

export type Holding = {
  symbol: string;
  name: string;
  shares: number;
  price: number;
  change: number;
  sector: string;
};

export type StockProfile = {
  symbol: string;
  name: string;
  sector: string;
  thesis: string;
};
