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

export const fetchTransactions = async (startDate, endDate) => {
  const params = new URLSearchParams({
    startDate,
    endDate,
  });

  const res = await fetch(
    `${BASIC_URL}/api/plaid/transactions?${params.toString()}`,
    {
      headers: authHeaders(),
    }
  );
  // console.log("Fetch Transactions Response:", res);

  if (res.status === 401) throw new Error("Unauthorized");
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch transactions");
  }
  return res.json();
};

export const fetchAccounts = async () => {
  const res = await fetch(`${BASIC_URL}/api/plaid/accounts`, {
    headers: authHeaders(),
  });

  if (res.status === 401) throw new Error("Unauthorized");
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch accounts");
  }
  return res.json();
};

export const getTransactionsByAccountId = async (accountId) => {
  // backend route: GET /api/transactions/:accountId
  console.log("Fetching transactions for account ID:", accountId);
  const res = await fetch(`${BASIC_URL}/api/transactions/${accountId}`, {
    headers: authHeaders(),
  });

  if (res.status === 401) throw new Error("Unauthorized");
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch transactions for account");
  }
  return res.json();
}