import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../types/AuthRequest.type";
import { generateAndSaveFinancialHealth } from "../services/financialHealth.service";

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

  const saved = await generateAndSaveFinancialHealth(userId);
  res.json(saved);
};

export const recalculateFinancialHealth = async (
  req: Request,
  res: Response
) => {
  const authReq = req as AuthRequest;
  const userId = authReq.user.userId;

  const saved = await generateAndSaveFinancialHealth(userId);
  res.json(saved);
};
