import { getStockData } from "@/lib/alpaca";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get("symbol") || "TSLA";

  const data = await getStockData(symbol);

  return Response.json(data);
}