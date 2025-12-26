import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { plaidClient } from "../config/plaid";

type AuthRequest = Request & {
  user: { userId: number };
  accessToken: string;
};

export const setBudget = async (
  req: Request,
  res: Response
): Promise<void> => {
  const authReq = req as AuthRequest;

  const { category, month, limit } = req.body as {
    category: string;
    month: string;
    limit: number;
  };

  const budget = await prisma.budget.upsert({
    where: {
      userId_category_month: {
        userId: authReq.user.userId,
        category,
        month,
      },
    },
    update: { limit },
    create: {
      userId: authReq.user.userId,
      category,
      month,
      limit,
    },
  });

  res.json(budget);
};

export const getBudgetSummary = async (
  req: Request,
  res: Response
): Promise<void> => {
  const authReq = req as AuthRequest;
  const month = req.query.month as string;

  const budgets = await prisma.budget.findMany({
    where: { userId: authReq.user.userId, month },
  });
  const item = await prisma.plaidItem.findFirst({
      where: { userId: authReq.user.userId },
    });

    if (!item) {
      res.status(404).json({ message: "No bank linked" });
      return;
    }
  const response = await plaidClient.transactionsSync({
    access_token: item.accessToken,
  });

  const transactions = response.data.added;

  const expenses = transactions.filter(
    (tx) => tx.amount > 0 && !tx.pending
  );

  const summary: Record<
    string,
    { limit: number; spent: number; percent: number }
  > = {};

  for (const b of budgets) {
    const spent = expenses
      .filter(
        (tx) =>
          tx.personal_finance_category?.primary === b.category
      )
      .reduce((sum, tx) => sum + tx.amount, 0);

    summary[b.category] = {
      limit: b.limit,
      spent,
      percent: Math.round((spent / b.limit) * 100),
    };
  }

  res.json(summary);
};
