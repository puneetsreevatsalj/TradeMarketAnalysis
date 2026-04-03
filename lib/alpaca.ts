export async function getStockData(symbol: string) {
  try {
    const res = await fetch(
      `https://data.alpaca.markets/v2/stocks/${symbol}/bars?timeframe=1Hour&limit=10`,
      {
        headers: {
          "APCA-API-KEY-ID": process.env.ALPACA_KEY!,
          "APCA-API-SECRET-KEY": process.env.ALPACA_SECRET!,
        },
      }
    );

    const data = await res.json();

    if (!data.bars) return [];

    return data.bars.map((bar: any, index: number) => ({
      time: `T${index}`,
      price: bar.c,
    }));
  } catch (err) {
    console.error("Alpaca error:", err);
    return [];
  }
}