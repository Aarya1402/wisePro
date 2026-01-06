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

export const fetchTransactions = async (
  startDate,
  endDate,
  page = 1,
  pageSize = 10
) => {
  const params = new URLSearchParams({
    startDate,
    endDate,
    page: String(page),
    pageSize: String(pageSize),
  });

  const res = await fetch(
    `${BASIC_URL}/api/plaid/transactions?${params.toString()}`,
    {
      headers: authHeaders(),
    }
  );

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

export const fetchFilteredTransactions = async ({
  startDate,
  endDate,
  page = 1,
  pageSize = 10,
  search,
  minAmount,
  maxAmount,
  category,
  status
}) => {
  const params = new URLSearchParams({
    startDate,
    endDate,
    page: String(page),
    pageSize: String(pageSize),
  });

  // optional filters
  if (search) params.append("search", search);
  if (minAmount !== undefined) params.append("minAmount", String(minAmount));
  if (maxAmount !== undefined) params.append("maxAmount", String(maxAmount));
  if (category) params.append("category", category);
  if (status) params.append("status", status);


  const res = await fetch(
    `${BASIC_URL}/api/plaid/transaction/filter?${params.toString()}`,
    {
      headers: authHeaders(),
    }
  );

  if (res.status === 401) throw new Error("Unauthorized");

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Failed to fetch filtered transactions");
  }

  return res.json();
};

