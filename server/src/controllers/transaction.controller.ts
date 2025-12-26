import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { string } from "zod";

export const getUserTransactions = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  // Extract userId from JWT token payload
  const userId = req.user.userId;

  try {
    // Query to find transactions and include the account's name
    const transactions = await prisma.plaidTransaction.findMany({
      where: {
        account: {
          plaidItem: {
            userId,
          },
        },
      },
      include: {
        account: {
          select: {
            name: true,  // Include the account name
            accountId: true,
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


export const getAccountTransactions = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const accountId = parseInt(req.params.accountId, 10);
  const userId = req.user.userId;

  try {
    // Accept either internal numeric account `id` or the external `accountId` (string from Plaid)
    const rawParam = req.params.accountId;
    const isNumeric = /^\d+$/.test(rawParam);

    const whereClause = isNumeric
      ? {
          accountId: Number(rawParam),
          account: { plaidItem: { userId } },
        }
      : {
          account: { accountId: rawParam, plaidItem: { userId } },
        };

    const transactions = await prisma.plaidTransaction.findMany({
      where: whereClause,
      include: { account: { select: { id: true, name: true, accountId: true, mask: true, officialName: true } } },
      orderBy: { date: "desc" },
    });

    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch transactions for account" });
  }
};
