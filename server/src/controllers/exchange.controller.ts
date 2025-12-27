import { Request, Response } from "express";
import axios from "axios";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../types/AuthRequest.type";

/**
 * GET /api/exchange/rate
 * Fetch live exchange rate
 */
export const getExchangeRate = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { from, to } = req.query as { from?: string; to?: string };

  if (!from || !to) {
    res.status(400).json({ message: "from and to currencies are required" });
    return;
  }
  console.log(`Fetching exchange rate from ${from} to ${to}`);

  try {
    const response = await axios.get(
      `https://v6.exchangerate-api.com/v6/6978c50bb2b6ba5fbb2f542e/pair/${from}/${to}`,
      
    );

    const rate = response.data.conversion_rate;

    res.json({
      from,
      to,
      rate,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Exchange rate error:", error);
    res.status(500).json({ message: "Failed to fetch exchange rate" });
  }
};

/**
 * POST /api/exchange/lock
 * Lock exchange rate
 */
export const lockExchangeRate = async (
  req: Request,
  res: Response
): Promise<void> => {
  const authReq = req as AuthRequest;
  const { from, to, rate, amount } = req.body;

  if (!from || !to || !rate || !amount) {
    res.status(400).json({ message: "Invalid request body" });
    return;
  }

  // Lock valid for 30 minutes
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  const lockedRate = await prisma.lockedExchangeRate.create({
    data: {
      userId: authReq.user.userId,
      from,
      to,
      rate,
      amount,
      expiresAt,
    },
  });

  res.status(201).json({
    lockId: lockedRate.id,
    rate: lockedRate.rate,
    expiresAt: lockedRate.expiresAt,
  });
};

/**
 * POST /api/exchange/convert
 * Convert using locked rate
 */
export const convertWithLockedRate = async (
  req: Request,
  res: Response
): Promise<void> => {
  const authReq = req as AuthRequest;
  const { lockId } = req.body;

  if (!lockId) {
    res.status(400).json({ message: "lockId is required" });
    return;
  }

  const lock = await prisma.lockedExchangeRate.findFirst({
    where: {
      id: lockId,
      userId: authReq.user.userId,
    },
  });

  if (!lock) {
    res.status(404).json({ message: "Locked rate not found" });
    return;
  }

  if (new Date() > lock.expiresAt) {
    res.status(400).json({ message: "Locked rate has expired" });
    return;
  }

  const convertedAmount = Number(
    (lock.amount * lock.rate).toFixed(2)
  );

  res.json({
    from: lock.from,
    to: lock.to,
    rate: lock.rate,
    amount: lock.amount,
    convertedAmount,
    lockedAt: lock.createdAt,
    expiresAt: lock.expiresAt,
  });
};
