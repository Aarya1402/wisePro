import { BASIC_URL } from "../config/api";

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

/* ================================
   1️⃣ LIVE RATE (NO LOCK)
   ================================ */
export const fetchRate = async ({ from, to, amount }) => {
  const res = await fetch(
    `${BASIC_URL}/api/exchange/rate?from=${from}&to=${to}&amount=${amount}`,
    {
      headers: authHeaders(),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch exchange rate");
  }

  return res.json();
  // expected: { rate, convertedAmount, feePercent }
};

/* ================================
   2️⃣ LOCK RATE (30 MIN)
   ================================ */
export const lockRate = async ({ from, to }) => {
  const res = await fetch(`${BASIC_URL}/api/exchange/lock`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ from, to }),
  });

  if (!res.ok) {
    throw new Error("Failed to lock exchange rate");
  }

  return res.json();
};

/* ================================
   3️⃣ CONVERT USING LOCKED RATE
   ================================ */
export const convertWithLock = async ({ from, to, amount }) => {
  const res = await fetch(`${BASIC_URL}/api/exchange/convert`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ from, to, amount }),
  });

  if (!res.ok) {
    throw new Error("Conversion failed");
  }

  return res.json();
};
