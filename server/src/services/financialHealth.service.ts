import { prisma } from "../config/prisma";
import { Prisma } from "@prisma/client";
import { buildFinancialMetrics } from "./financialMetrics.service";
import { generateFinancialHealthAI } from "./gemini.service";
import { validateFinancialHealthAI } from "../ai/financialHealthValidator.validator";

export const generateAndSaveFinancialHealth = async (
  userId: number
) => {
  const metrics = await buildFinancialMetrics(userId);
  const aiRaw = await generateFinancialHealthAI(metrics);
  const ai = validateFinancialHealthAI(aiRaw);
  const aiJson = JSON.parse(JSON.stringify(ai)) as Prisma.InputJsonValue;
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  return prisma.financialHealthScore.upsert({
    where: { userId },
    update: {
      score: ai.score,
      status: ai.status,
      savingsScore: ai.factorBreakdown.savings,
      expensesScore: ai.factorBreakdown.expenses,
      budgetsScore: ai.factorBreakdown.budgets,
      investmentsScore: ai.factorBreakdown.investments,
      debtScore: ai.factorBreakdown.debt,
      summary: ai.summary,
      strengths: ai.strengths,
      weaknesses: ai.weaknesses,
      recommendations: ai.recommendations,
      aiResponse: aiJson,
      generatedAt: new Date(),
      expiresAt,
    },
    create: {
      userId,
      score: ai.score,
      status: ai.status,
      savingsScore: ai.factorBreakdown.savings,
      expensesScore: ai.factorBreakdown.expenses,
      budgetsScore: ai.factorBreakdown.budgets,
      investmentsScore: ai.factorBreakdown.investments,
      debtScore: ai.factorBreakdown.debt,
      summary: ai.summary,
      strengths: ai.strengths,
      weaknesses: ai.weaknesses,
      recommendations: ai.recommendations,
      aiResponse: aiJson,
      expiresAt,
    },
  });
};
