import { BASIC_URL } from "../config/api";

const authHeaders = () => {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

export const createLinkToken = async () => {
  const res = await fetch(`${BASIC_URL}/api/plaid/create-link-token`, {
    method: "POST",
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error("Failed to create link token");
  return res.json();
};

export const exchangePublicToken = async (publicToken) => {
  const res = await fetch(`${BASIC_URL}/api/plaid/exchange-token`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ public_token: publicToken }),
  });

  if (!res.ok) throw new Error("Failed to exchange token");
  return res.json();
};

export const fetchTransactions = async () => {
  const res = await fetch(`${BASIC_URL}/api/transactions`, {
    headers: authHeaders(),
  });

  if (res.status === 401) throw new Error("Unauthorized");
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch transactions");
  }
  return res.json();
};
