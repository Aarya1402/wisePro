export const fetchLatestStockPrice = async (symbol: string) => {
  const apiKey = process.env.FMP_API_KEY;
  const url = `https://financialmodelingprep.com/stable/quote-short?symbol=${symbol}&apikey=${apiKey}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch stock price");
  }

  const data = await response.json();
  // data[0].price contains the latest price
  return data[0]?.price ?? null;
};
