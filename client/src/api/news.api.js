import { apiClient } from '../lib/axios';

/**
 * Fetch financial news headlines
 */
export const fetchHeadlines = async () => {
  const { data } = await apiClient.get('/api/news/headlines');
  return data;
};

/**
 * Fetch stock-specific news (optional use later)
 */
export const fetchStockNews = async (symbol) => {
  const { data } = await apiClient.get(`/api/news/stock/${symbol}`);
  return data;
};
