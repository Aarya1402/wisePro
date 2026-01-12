import { apiClient } from "../lib/axios";

export const createBudget = async ({ category, month, limit }) => {
  try {
    const { data } = await apiClient.post("/api/budgets", {
      category,
      month,
      limit,
    });
    return data;
  } catch (error) {
    const message = error.response?.data?.message || "Failed to create budget";
    throw new Error(message);
  }
};

export const fetchBudgetSummary = async (month) => {
  try {
    const { data } = await apiClient.get("/api/budgets/summary", {
      params: { month },
    });
    return data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error("Unauthorized");
    }
    const message =
      error.response?.data?.message || "Failed to fetch budget summary";
    throw new Error(message);
  }
};
export const updateBudget = async ({ id, saved, limit }) => {
  try {
    const { data } = await apiClient.patch(`/api/budgets/${id}`, {
      saved,
      limit,
    });
    return data;
  } catch (error) {
    if (error.response?.status === 401) throw new Error("Unauthorized");
    const message =
      error.response?.data?.message || "Failed to update budget";
    throw new Error(message);
  }
};
