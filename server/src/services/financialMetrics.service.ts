export const buildFinancialMetrics = async (userId: number) => {
  // ⚠️ Replace with real queries
  return {
    income: {
      monthly: 85000,
      stability: "stable",
    },
    expenses: {
      monthly: 62000,
      essentialRatio: 0.68,
    },
    savings: {
      monthly: 23000,
      savingsRate: 0.27,
    },
    budgets: {
      total: 6,
      exceeded: 2,
    },
    investments: {
      monthlyContribution: 15000,
      portfolioValue: 550000,
      diversificationScore: 0.7,
    },
    debt: {
      monthlyEMI: 18000,
      debtToIncome: 0.21,
    },
  };
};
