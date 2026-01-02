export const validateFinancialHealthAI = (data: any) => {
  const isScore = (n: any) =>
    typeof n === "number" && n >= 0 && n <= 100;

  if (!isScore(data.score)) throw new Error("Invalid score");

  const allowed = ["Excellent", "Good", "Fair", "Needs Attention"];
  if (!allowed.includes(data.status)) throw new Error("Invalid status");

  for (const k of [
    "savings",
    "expenses",
    "budgets",
    "investments",
    "debt",
  ]) {
    if (!isScore(data.factorBreakdown?.[k])) {
      throw new Error(`Invalid factor score: ${k}`);
    }
  }

  if (
    !Array.isArray(data.strengths) ||
    !Array.isArray(data.weaknesses) ||
    !Array.isArray(data.recommendations)
  ) {
    throw new Error("Invalid insight arrays");
  }

  return data;
};
