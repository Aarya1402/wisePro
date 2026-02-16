import { httpClient } from "../lib/axios";

export const fetchLatestStockPrice = async (symbol: string) => {
  const apiKey = process.env.TWELVEDATA_API_KEY;
  const url = `https://api.twelvedata.com/price?symbol=${symbol}&apikey=${apiKey}`;

  const response = await httpClient.get(url);
  const data = response.data;
  // data[0].price contains the latest price
  console.log("Latest stock price response:", data.price );
  return data?.price ?? null;
};
