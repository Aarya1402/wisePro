import { BASIC_URL } from "../config/api";

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const getFinancialScore = async () => {
  const res = await fetch(`${BASIC_URL}/api/ai/financial-score`, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error("Failed to fetch AI score");
  return res.json();
};

export const recalculateFinancialScore = async () => {
  const res = await fetch(
    `${BASIC_URL}/api/ai/financial-score/recalculate`,
    {
      method: "POST",
      headers: authHeaders(),
    }
  );

  if (!res.ok) throw new Error("Failed to recalculate score");
  return res.json();
};
