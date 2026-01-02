import { prisma } from "../config/prisma"
import { AuthRequest } from "../types/AuthRequest.type";
import { Request, Response } from "express";
import { fetchLatestStockPrice } from "../services/latestStockPriceFetcher.service";

import { fetchStockHistory } from "../services/getStockHistory.service";
const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
const TEN_MINUTES = 10 * 60 * 1000;

const shouldRefetch = (lastFetchedAt?: Date | null) => {
  if (!lastFetchedAt) return true;
  return Date.now() - new Date(lastFetchedAt).getTime() > TEN_MINUTES;
};
export const refreshStockPrice = async (req: Request, res: Response) => {
  const authReq = req as AuthRequest;
  const stockId = Number(req.params.id);
  console.log(req.params.id);
  const stock = await prisma.stockInvestment.findFirst({
    where: { id: stockId, userId: authReq.user.userId },
  });

  if (!stock) {
    res.status(404).json({ message: "Stock not found" });
    return;
  }

  try {
    if (!shouldRefetch(stock.lastFetchedAt)) {
      res.json(stock);
    }
    const latestPrice = await fetchLatestStockPrice(stock.symbol);

    const updated = await prisma.stockInvestment.update({
      where: { id: stock.id },
      data: {
        latestPrice,
        lastFetchedAt: new Date(),
      },
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch latest price" });
  }
};


export const addStock = async (req: Request, res: Response) => {
  const authReq = req as AuthRequest;
  const {
    name,
    symbol,
    exchange,
    currency,
    quantity,
    buyPrice,
    buyDate,
  } = req.body;

  const stock = await prisma.stockInvestment.create({
    data: {
      userId: authReq.user.userId,
      name,
      symbol: symbol.toUpperCase(),
      exchange,
      currency,
      quantity,
      buyPrice,
      buyDate: new Date(buyDate),
    },
  });

  res.status(201).json(stock);
};



export const refreshAllStocks = async (req: Request, res: Response) => {
  const authReq = req as AuthRequest;

  const stocks = await prisma.stockInvestment.findMany({
    where: { userId: authReq.user.userId },
  });

  if (stocks.length === 0) {
    res.json([]);
    return;
  }

  const updatedStocks = [];

  for (const stock of stocks) {
    try {
      if (!shouldRefetch(stock.lastFetchedAt)) {
        updatedStocks.push(stock);
        continue;
      }
      const latestPrice = await fetchLatestStockPrice(stock.symbol);

      if (!latestPrice) {
        updatedStocks.push(stock);
        continue;
      }

      const updated = await prisma.stockInvestment.update({
        where: { id: stock.id },
        data: {
          latestPrice,
          lastFetchedAt: new Date(),
        },
      });

      updatedStocks.push(updated);
    } catch (err) {
      console.error(`Failed to refresh ${stock.symbol}`, err);
      updatedStocks.push(stock); // keep old data
    }
    await delay(1200);
  }

  res.json(updatedStocks);
};


export const getStockHistory = async (req: Request, res: Response) => {
  const authReq = req as AuthRequest;
  const stockId = Number(req.params.id);
  console.log(req.params.id);
  const stock = await prisma.stockInvestment.findFirst({
    where: { id: stockId, userId: authReq.user.userId },
  });

  if (!stock) {
    res.status(404).json({ message: "Stock not found" });
    return;
  }
  try {
    const history = await fetchStockHistory(stock.symbol);
    res.json(history);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch history" });
  }
}