export const fetchLatestPricesBatch = async (
  symbols: string[]
): Promise<Record<string, number>> => {
  if (symbols.length === 0) return {};

  const apiKey = process.env.FMP_API_KEY;
  const url = `https://financialmodelingprep.com/stable/quote-short?symbol=${symbols.join(
    ","
  )}&apikey=${apiKey}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch stock prices");
  }

  const data = await res.json();

  // Convert to map: { AAPL: 181.2, TSLA: 254.3 }
  const priceMap: Record<string, number> = {};
  for (const item of data) {
    if (item.symbol && item.price) {
      priceMap[item.symbol] = item.price;
    }
  }

  return priceMap;
};
