export const fetchStockHistory = async (symbol: string) => {
  const apiKey = process.env.TWELVEDATA_API_KEY;
  const url = `https://financialmodelingprep.com/stable/historical-price-full/${symbol}?apikey=${apiKey}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch stock price");
  }

  const data = await response.json();
  return data ?? null;
};
