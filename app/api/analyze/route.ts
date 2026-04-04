import { parseIntent } from "@/lib/parser";
import { validatePolicy } from "@/lib/policy";
import { executeTrade } from "@/lib/trader";
import { logAction } from "@/lib/logger";

export async function POST(req: Request) {
  const { input } = await req.json();

  const intent = parseIntent(input);
  const validation = validatePolicy(intent);

  if (!validation.valid) {
    logAction(intent, "BLOCKED", validation.reason || "Unknown reason");

    return Response.json({
      status: "BLOCKED",
      reason: validation.reason,
      intent,
    });
  }

  const result = executeTrade(intent);

  logAction(intent, "SUCCESS", result);

  return Response.json({
    status: "SUCCESS",
    result,
    intent,
  });
}