import { BASIC_URL } from "../config/api";
const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const addStock = async (payload) => {
  const res = await fetch(`${BASIC_URL}/api/investments/addstock`, {
    method: "POST",
    headers: authHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to add stock");
  return res.json();
};

export const refreshStockPrice = async (id) => {
  const res = await fetch(
    `${BASIC_URL}/api/investments/getstockprice/${id}`,
    {
      method: "POST",
      headers: authHeaders(),
    }
  );
  if (!res.ok) throw new Error("Failed to refresh stock");
  return res.json();
};

export const refreshAllStocks = async () => {
  const res = await fetch(
    `${BASIC_URL}/api/investments/stocks/refresh-all`,
    {
      method: "PATCH",
      headers: authHeaders(),
    }
  );
  if (!res.ok) throw new Error("Failed to refresh all");
  return res.json();
};

export const getStockHistory = async (id) => {
  const res = await fetch(
    `${BASIC_URL}/api/investments/getstockhistory/${id}`,
    { headers: authHeaders() }
  );
  if (!res.ok) throw new Error("Failed to fetch history");
  return res.json();
};

export const fetchInvestmentSuggestions = async () => {
  const res = await fetch(
    `${BASIC_URL}/api/investments/suggestion`,
    {
      headers: authHeaders(),
    }
  );

  if (res.status === 401) throw new Error("Unauthorized");

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch investment suggestions");
  }

  return res.json();
};

