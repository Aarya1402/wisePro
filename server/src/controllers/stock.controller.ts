import { prisma } from "../config/prisma"
import { AuthRequest } from "../types/AuthRequest.type";
import { Request, Response, NextFunction } from "express";
import { fetchLatestStockPrice } from "../services/latestStockPriceFetcher.service";
import { fetchLatestPricesBatch } from "../services/refreshAllStockPrice";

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

export const refreshAllStocks = async (
  req: Request,
  res: Response
) => {
  const authReq = req as AuthRequest;

  // 1. Fetch all user stocks
  const stocks = await prisma.stockInvestment.findMany({
    where: { userId: authReq.user.userId },
  });

  if (stocks.length === 0) {
    res.json({ message: "No stocks to refresh", data: [] });
    return;
  }

  // 2. Extract unique symbols
  const symbols = [...new Set(stocks.map((s) => s.symbol))];

  // 3. Fetch latest prices in ONE call
  const priceMap = await fetchLatestPricesBatch(symbols);

  // 4. Update stocks in DB
  const updates = stocks.map((stock) => {
    const latestPrice = priceMap[stock.symbol];
    if (!latestPrice) return null;

    return prisma.stockInvestment.update({
      where: { id: stock.id },
      data: {
        latestPrice,
        lastFetchedAt: new Date(),
      },
    });
  });

  const updatedStocks = await prisma.$transaction(
    updates.filter(Boolean) as any
  );

  res.json({
    message: "Stocks refreshed successfully",
    count: updatedStocks.length,
    data: updatedStocks,
  });
};
