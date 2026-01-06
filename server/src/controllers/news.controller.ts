import { Request, Response } from "express";
import { finnhubClient } from "../services/finnhub.service";

/**
 * GET /api/news/headlines
 * Returns finance-related headlines
 */
export const getFinancialHeadlines = async (
  req: Request,
  res: Response
) => {
  try {
    const { category = "general" } = req.query;

    const response = await finnhubClient.get("/news", {
      params: { category },
    });

    const formattedNews = response.data.map((item: any) => ({
      id: item.id,
      headline: item.headline,
      description: item.summary,
      image: item.image,
      source: item.source,
      datetime: item.datetime, // unix timestamp
      publishedAt: new Date(item.datetime * 1000),
      url: item.url, // 🔗 detailed article link
    }));

    res.status(200).json({
      success: true,
      count: formattedNews.length,
      data: formattedNews,
    });
  } catch (error: any) {
    console.error("Finnhub news error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch financial news",
    });
  }
};

/**
 * GET /api/news/stock/:symbol
 * Returns stock-specific news (e.g., AAPL, TSLA)
 */
export const getStockNews = async (
  req: Request,
  res: Response
) => {
  try {
    const { symbol } = req.params;

    if (!symbol) {
      res.status(400).json({ message: "Stock symbol is required" });
      return;
    }

    const today = new Date();
    const from = new Date();
    from.setDate(today.getDate() - 7);

    const response = await finnhubClient.get(
      "/company-news",
      {
        params: {
          symbol: symbol.toUpperCase(),
          from: from.toISOString().split("T")[0],
          to: today.toISOString().split("T")[0],
        },
      }
    );

    const formattedNews = response.data.map((item: any) => ({
      headline: item.headline,
      description: item.summary,
      image: item.image,
      source: item.source,
      publishedAt: new Date(item.datetime * 1000),
      url: item.url,
    }));

    res.status(200).json({
      success: true,
      symbol: symbol.toUpperCase(),
      data: formattedNews,
    });
  } catch (error: any) {
    console.error("Stock news error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch stock news",
    });
  }
};
