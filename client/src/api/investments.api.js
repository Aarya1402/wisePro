import { apiClient } from "../lib/axios";

export const addStock = async (payload) => {
  const { data } = await apiClient.post("/api/investments/addstock", payload);
  return data;
};

export const refreshStockPrice = async (id) => {
  const { data } = await apiClient.post(
    `/api/investments/getstockprice/${id}`
  );
  return data;
};

export const refreshAllStocks = async () => {
  const { data } = await apiClient.patch(
    "/api/investments/stocks/refresh-all"
  );
  return data;
};

export const getStockHistory = async (id) => {
  const { data } = await apiClient.get(
    `/api/investments/getstockhistory/${id}`
  );
  return data;
};

export const fetchInvestmentSuggestions = async () => {
  try {
    const { data } = await apiClient.get("/api/investments/suggestion");
    return data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error("Unauthorized");
    }
    const message = error.response?.data?.message;
    throw new Error(message || "Failed to fetch investment suggestions");
  }
};

