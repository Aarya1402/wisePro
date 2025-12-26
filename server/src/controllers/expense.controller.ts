import { Request, Response } from "express";

import { plaidClient } from "../config/plaid";
import { normalizeExpense } from "../utils/normalizeExpense";
import {prisma} from "../config/prisma";
type AuthRequest = Request & {
  user: { userId: number };
  accessToken: string;
};

export const getExpenses = async (
  req: Request,
  res: Response
): Promise<void> => {
  const authReq = req as AuthRequest;
  const item = await prisma.plaidItem.findFirst({
        where: { userId: authReq.user.userId },
      });
  
      if (!item) {
        res.status(404).json({ message: "No bank linked" });
        return;
      }
    
  const response = await plaidClient.transactionsSync({
    access_token: item.accessToken
  });

  const transactions = response.data.added;

  const expenses = transactions
    .filter((tx) => tx.amount > 0 && !tx.pending)
    .map(normalizeExpense);

  res.json({ expenses });
};

export const createManualExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  const authReq = req as AuthRequest;

  const { amount, name, date, category } = req.body as {
    amount: number;
    name: string;
    date: string;
    category: string;
  };
  const item = await prisma.plaidItem.findFirst({
      where: { userId: authReq.user.userId },
    });

    if (!item) {
      res.status(404).json({ message: "No bank linked" });
      return;
    }
  await plaidClient.sandboxTransactionsCreate({
    access_token: item.accessToken,
    transactions: [
      {
        amount,
        date_transacted:date,
        date_posted:date,
        description: name
      },
    ],
  });

  res.json({ message: "Expense created (sandbox)" });
};
