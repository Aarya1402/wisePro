import { apiClient } from "../lib/axios";

export const getFinancialScore = async () => {
  const { data } = await apiClient.get("/api/insights/financial-health");
  return data;
};

export const recalculateFinancialScore = async () => {
  const { data } = await apiClient.post("/api/insights/recalculate");
  return data;
};
