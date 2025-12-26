import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import {
  fetchPlaidAccounts,
  fetchPlaidTransactions,
} from "./plaid.controller";

type AuthRequest = Request & {
  user: { userId: number };
  accessToken: string;
};

export const getDashboardController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const authReq = req as AuthRequest;
    const userId = authReq.user.userId;
    
    const item = await prisma.plaidItem.findFirst({
      where: { userId },
    });

    if (!item) {
      res.status(404).json({ message: "No bank linked" });
      return;
    }
    const accessToken = item.accessToken;
    /* ======================
       1. USER
    ====================== */
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { name: true },
    });

    /* ======================
       2. PLAID DATA (REUSED)
    ====================== */
    const [accounts, transactions] = await Promise.all([
      fetchPlaidAccounts(accessToken),
      fetchPlaidTransactions(accessToken),
    ]);

    const cleanTransactions = transactions.filter(
      (tx) => !tx.pending
    );

    /* ======================
       3. TOTAL BALANCE
    ====================== */
    const totalBalance = accounts.reduce(
      (sum, acc) => sum + (acc.balances.current ?? 0),
      0
    );

    /* ======================
       4. BALANCE BY CURRENCY
    ====================== */
    const currencyMap: Record<string, number> = {};

    accounts.forEach((acc) => {
      const currency = acc.balances.iso_currency_code;
      if (!currency) return;

      currencyMap[currency] =
        (currencyMap[currency] || 0) +
        (acc.balances.current ?? 0);
    });

    const totalBalanceByCurrency = Object.entries(currencyMap).map(
      ([currency, totalBalance]) => ({
        currency,
        totalBalance,
      })
    );

    /* ======================
       5. MONEY STATS
    ====================== */
    const startOfMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    );

    let moneySent = 0;
    let moneyReceived = 0;

    cleanTransactions.forEach((tx) => {
      const txDate = new Date(tx.date);
      if (txDate < startOfMonth) return;

      if (tx.amount < 0) {
        moneySent += Math.abs(tx.amount);
      } else {
        moneyReceived += tx.amount;
      }
    });

    const moneyStats = [
      { label: "Money Sent", value: moneySent },
      { label: "Money Received", value: moneyReceived },
      { label: "Total Transactions", value: cleanTransactions.length },
    ];

    /* ======================
       6. RECENT TRANSACTIONS
    ====================== */
    const recentTransactions = cleanTransactions
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      )
      .slice(0, 5)
      .map((tx) => ({
        name: tx.name,
        date: tx.date,
        amount: tx.amount,
        type: tx.amount < 0 ? "Debit" : "Credit",
      }));

    /* ======================
       7. RESPONSE (UNCHANGED)
    ====================== */
    res.json({
      user,
      totalBalance,
      totalBalanceByCurrency,
      moneyStats,
      recentTransactions,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Failed to load dashboard" });
  }
};
