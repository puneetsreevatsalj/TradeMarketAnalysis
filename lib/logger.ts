import type { TradeIntent } from "@/lib/types";

type TradeLog = {
  intent: TradeIntent;
  status: string;
  message: string;
  time: string;
};

const logs: TradeLog[] = [];

export function logAction(intent: TradeIntent, status: string, message: string) {
  logs.unshift({
    intent,
    status,
    message,
    time: new Date().toLocaleTimeString(),
  });
}

export function getLogs() {
  return logs;
}
