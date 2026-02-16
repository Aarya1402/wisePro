import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { plaidClient } from "../config/plaid";
import { AuthRequest } from "../types/AuthRequest.type";
import { sendBudgetAlertEmail } from "../services/sendBudgetAlertMail.service";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const setBudget = async (req: Request, res: Response): Promise<void> => {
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
  res: Response,
): Promise<void> => {
  const authReq = req as AuthRequest;
  const month = req.query.month as string;

  if (!month) {
    res.status(400).json({ message: "Month is required" });
    return;
  }
  console.log(authReq.user);
  const budgets = await prisma.budget.findMany({
    where: {
      userId: authReq.user.userId,
      month,
    },
  });

  const item = await prisma.plaidItem.findFirst({
    where: { userId: authReq.user.userId },
  });
  const user = await prisma.user.findFirst({
    where: { id: authReq.user.userId },
  });
  if (!item) {
    res.status(404).json({ message: "No bank linked" });
    return;
  }

  const response = await plaidClient.transactionsSync({
    access_token: item.accessToken,
  });

  const transactions = response.data.added;

  const expenses = transactions.filter((tx) => tx.amount > 0 && !tx.pending);

  const summary: Record<
    string,
    { id: number; limit: number; spent: number; percent: number }
  > = {};

  let totalSpent = 0;
  let totalLimit = 0;

  for (const b of budgets) {
    const spent = expenses
      .filter((tx) => tx.personal_finance_category?.primary === b.category)
      .reduce((sum, tx) => sum + tx.amount, 0);
    const percent = b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0;
    totalSpent += spent;
    totalLimit += b.limit;
    if (
      user?.emailNotifications &&
      percent >= 80 &&
      percent < 100 &&
      !b.notified80
    ) {
      console.log(authReq.user.email);
      await sendBudgetAlertEmail(
        authReq.user.email,
        b.category,
        percent,
        spent,
        b.limit,
      );

      await prisma.budget.update({
        where: { id: b.id },
        data: { notified80: true },
      });
      await delay(1200);
    }

    if (user?.emailNotifications && percent >= 100 && !b.notified100) {
      await sendBudgetAlertEmail(
        authReq.user.email,
        b.category,
        percent,
        spent,
        b.limit,
      );

      await prisma.budget.update({
        where: { id: b.id },
        data: { notified100: true },
      });
      await delay(1200);
    }
    summary[b.category] = {
      id: b.id,
      limit: b.limit,
      spent,
      percent: Math.round((spent / b.limit) * 100),
    };
  }

  const overview = {
    totalSpent: Number(totalSpent.toFixed(2)),
    totalLimit,
    progress: totalLimit > 0 ? Math.round((totalSpent / totalLimit) * 100) : 0,
  };

  res.json({
    overview,
    jars: summary,
  });
};

export const updateBudget = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const authReq = req as AuthRequest;

  // Get the category, month, and limit from the body
  const { category, month, limit } = req.body as {
    category?: string;
    month?: string;
    limit: number;
  };
  const { id } = req.params;

  // Check if the budget exists
  const existingBudget = await prisma.budget.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!existingBudget) {
    res
      .status(404)
      .json({ message: "Budget not found for this category and month." });
    return;
  }

  // Prepare the update data by filtering out undefined properties
  const updateData: { limit?: number } = {};
  if (limit !== undefined) {
    updateData.limit = limit; // Only include limit if it's provided
  }

  // Update the budget if any data is provided
  const updatedBudget = await prisma.budget.update({
    where: {
      id: Number(id),
    },
    data: updateData,
  });

  res.json(updatedBudget);
};
