import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const getUserTransactions = async (req: Request, res: Response) => {
  if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
  // Extract userId from JWT token payload
  const userId = req.user.userId;

  try {
    const transactions = await prisma.plaidTransaction.findMany({
      where: {
        account: {
          plaidItem: {
            userId,
          },
        },
      },
      orderBy: { date: "desc" },
    });

    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
};
