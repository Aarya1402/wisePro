import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { buildFinancialMetrics } from "../services/financialMetrics.service";
import { generateFinancialHealthAI } from "../services/gemini.service";
import { validateFinancialHealthAI } from "../ai/financialHealthValidator.validator";
import { AuthRequest } from "../types/AuthRequest.type";
export const getFinancialHealth = async (
  req: Request,
  res: Response
) => {
  const authReq = req as AuthRequest;
  const userId = authReq.user.userId;

  const cached = await prisma.financialHealthScore.findUnique({
    where: { userId },
  });

  if (cached && cached.expiresAt > new Date()) {
    res.json(cached);
    return;
  }

  const metrics = await buildFinancialMetrics(userId);
  const aiRaw = await generateFinancialHealthAI(metrics);
  const ai = validateFinancialHealthAI(aiRaw);

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const saved = await prisma.financialHealthScore.upsert({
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
      aiResponse: ai,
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
      aiResponse: ai,
      expiresAt,
    },
  });

  res.json(saved);
};
