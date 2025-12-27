import { BASIC_URL } from "../config/api";

const authHeaders = () => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const createBudget = async ({ category, month, limit }) => {
  const res = await fetch(`${BASIC_URL}/api/budgets`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      category,
      month,
      limit,
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to create budget");
  }

  return res.json();
};

export const fetchBudgetSummary = async (month) => {
  console.log("Fetching budget summary for month:", month,authHeaders());
  const res = await fetch(
    `${BASIC_URL}/api/budgets/summary?month=${month}`,
    {
      method: "GET",
      headers: authHeaders(),
    }
  );

  if (res.status === 401) {
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch budget summary");
  }

  return res.json();
};
export const updateBudget = async ({ id, saved, limit }) => {
  console.log("Updating budget:", { id, saved, limit });
  const res = await fetch(`${BASIC_URL}/api/budgets/${id}`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({
      saved,
      limit,
    }),
  });

  if (res.status === 401) throw new Error("Unauthorized");

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to update budget");
  }

  return res.json();
};
