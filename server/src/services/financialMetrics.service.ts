import { prisma } from "../config/prisma";
import { plaidClient } from "../config/plaid";

export type FinancialMetrics = Awaited<
  ReturnType<typeof buildFinancialMetricsInternal>
>;

const buildFinancialMetricsInternal = async (userId: number) => {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  /* -------------------------------
     1️⃣ TRANSACTIONS (Plaid)
  -------------------------------- */
  const item = await prisma.plaidItem.findFirst({
    where: { userId },
  });

  let income = 0;
  let expenses = 0;

  if (item) {
    const tx = await plaidClient.transactionsSync({
      access_token: item.accessToken,
    });

    const completed = tx.data.added.filter(
      (t) => !t.pending && new Date(t.date) >= monthStart
    );

    for (const t of completed) {
      if (t.amount < 0) income += Math.abs(t.amount);
      if (t.amount > 0) expenses += t.amount;
    }
  }

  /* -------------------------------
     2️⃣ BUDGETS
  -------------------------------- */
  const budgets = await prisma.budget.findMany({
    where: { userId },
  });

  const exceededBudgets = budgets.filter(
    (b) => b.notified100 === true
  ).length;

  /* -------------------------------
     3️⃣ INVESTMENTS
  -------------------------------- */
  const stocks = await prisma.stockInvestment.findMany({
    where: { userId },
  });

  const portfolioValue = stocks.reduce(
    (sum, s) =>
      sum + (s.latestPrice ?? s.buyPrice) * s.quantity,
    0
  );

  const monthlyContribution = stocks.reduce(
    (sum, s) => sum + s.buyPrice * s.quantity,
    0
  );

  const uniqueSymbols = new Set(stocks.map((s) => s.symbol));
  const diversificationScore =
    stocks.length === 0
      ? 0
      : Math.min(uniqueSymbols.size / 10, 1);

  /* -------------------------------
     4️⃣ SAVINGS
  -------------------------------- */
  const savings = income - expenses;
  const savingsRate = income > 0 ? savings / income : 0;

  /* -------------------------------
     5️⃣ DEBT (ESTIMATED)
  -------------------------------- */
  const estimatedEMI = expenses * 0.25; // safe heuristic
  const debtToIncome =
    income > 0 ? estimatedEMI / income : 0;

  /* -------------------------------
     6️⃣ FINAL METRICS
  -------------------------------- */
  return {
    income: {
      monthly: Math.round(income),
      stability:
        income > 0 && income > expenses
          ? "stable"
          : "unstable",
    },
    expenses: {
      monthly: Math.round(expenses),
      essentialRatio:
        income > 0 ? expenses / income : 1,
    },
    savings: {
      monthly: Math.round(savings),
      savingsRate: Number(savingsRate.toFixed(2)),
    },
    budgets: {
      total: budgets.length,
      exceeded: exceededBudgets,
    },
    investments: {
      monthlyContribution: Math.round(monthlyContribution),
      portfolioValue: Math.round(portfolioValue),
      diversificationScore: Number(
        diversificationScore.toFixed(2)
      ),
    },
    debt: {
      monthlyEMI: Math.round(estimatedEMI),
      debtToIncome: Number(debtToIncome.toFixed(2)),
    },
  };
};

export const buildFinancialMetrics = async (
  userId: number
): Promise<FinancialMetrics> => buildFinancialMetricsInternal(userId);
