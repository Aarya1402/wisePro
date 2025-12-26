import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const getAccount= async (req: Request, res: Response) => {
  if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
  // Extract userId from JWT token payload
  const userId = req.user.userId;

  try {
    const accounts = await prisma.plaidAccount.findMany({
      where: {
        plaidItem: {
          userId,
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(accounts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch accounts" });
  }
};
