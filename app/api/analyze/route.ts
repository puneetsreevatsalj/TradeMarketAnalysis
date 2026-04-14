import { logAction } from "@/lib/logger";
import { parseIntent } from "@/lib/parser";
import { validatePolicy } from "@/lib/policy";
import { executeTrade } from "@/lib/trader";
import type { AnalysisResponse } from "@/lib/types";

export async function POST(req: Request) {
  const { input = "" } = (await req.json()) as { input?: string };
  const intent = parseIntent(input);
  const validation = validatePolicy(intent);

  if (!validation.valid) {
    const payload: AnalysisResponse = {
      status: "BLOCKED",
      reason: validation.reason,
      intent,
      confidence: 42,
      risk: "High",
      ai: "The request was blocked because it did not pass trading policy validation.",
    };

    logAction(intent, "BLOCKED", validation.reason ?? "Unknown reason");
    return Response.json(payload);
  }

  const result = executeTrade(intent);
  const payload: AnalysisResponse = {
    status: "SUCCESS",
    result,
    intent,
    confidence: 86,
    risk: intent.quantity && intent.quantity > 40 ? "Moderate" : "Low",
    ai: `Policy checks passed. ${result.stockName} remains tradable within current simulator guardrails.`,
  };

  logAction(intent, "SUCCESS", result.summary);
  return Response.json(payload);
}
