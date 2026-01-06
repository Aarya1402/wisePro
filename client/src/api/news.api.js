import { BASIC_URL } from "../config/api";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

/**
 * Fetch financial news headlines
 */
export const fetchHeadlines = async () => {
  const res = await fetch(`${BASIC_URL}/api/news/headlines`, {
    method: "GET",
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch news headlines");
  }

  return res.json();
};

/**
 * Fetch stock-specific news (optional use later)
 */
export const fetchStockNews = async (symbol) => {
  const res = await fetch(
    `${BASIC_URL}/api/news/stock/${symbol}`,
    {
      method: "GET",
      headers: authHeaders(),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch stock news");
  }

  return res.json();
};
