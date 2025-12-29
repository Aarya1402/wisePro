import { BASIC_URL } from "../config/api";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const getRate = async (from, to) => {
  const res = await fetch(
    `${BASIC_URL}/api/exchange/rate?from=${from}&to=${to}`,
    { headers: authHeaders() }
  );
  if (!res.ok) throw new Error("Failed to fetch rate");
  return res.json();
};

export const lockRate = async (from,to,rate,amount) => {

  const res = await fetch(`${BASIC_URL}/api/exchange/lock`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ from, to, rate, amount }),
  });
  if (!res.ok) throw new Error("Failed to lock rate");
  return res.json();
};

export const convertWithLock = async ({ lockId }) => {
  const res = await fetch(`${BASIC_URL}/api/exchange/convert`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ lockId }),
  });
  if (!res.ok) {
    const errorResponse = await res.json();  // Capture the response body
    throw new Error(`Failed to lock rate: ${errorResponse.message || "Unknown error"}`);
  }
  return res.json();
};
