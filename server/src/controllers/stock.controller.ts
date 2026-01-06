import { prisma } from "../config/prisma"
import { AuthRequest } from "../types/AuthRequest.type";
import { Request, Response } from "express";
import { fetchLatestStockPrice } from "../services/latestStockPriceFetcher.service";
import { fetchStockHistory } from "../services/getStockHistory.service";
import { finnhubClient } from "../services/finnhub.service";
export function extractJson(text: string): string {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
}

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


import { genAI } from "../config/gemini";
import { get, METHODS } from "node:http";

export const generateInvestmentSuggestions = async (
  req: Request,
  res: Response
) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const userId = req.user.userId;

  try {
    /** 1️⃣ Fetch user investments */
    const investments = await prisma.stockInvestment.findMany({
      where: { userId },
      select: {
        name: true,
        symbol: true,
        exchange: true,
        currency: true,
        quantity: true,
        buyPrice: true,
        latestPrice: true,
        buyDate: true,
      },
    });

    if (!investments.length) {
      res.json({
        summary: "No investments found.",
        portfolioAnalysis: null,
        recommendations: [],
        generalGuidance: [
          "Start investing to receive personalized insights.",
        ],
        disclaimer:
          "This is AI-generated guidance and not financial advice.",
      });
      return;
    }

    /** 2️⃣ Prepare structured input for Gemini */
    const investmentSnapshot = investments.map((inv) => ({
      symbol: inv.symbol,
      exchange: inv.exchange,
      quantity: inv.quantity,
      buyPrice: inv.buyPrice,
      latestPrice: inv.latestPrice,
      currency: inv.currency,
      buyDate: inv.buyDate.toISOString().split("T")[0],
    }));


    /** 3️⃣ Gemini prompt (STRICT JSON OUTPUT) */
    const prompt = `
You are a professional financial investment advisor.

Analyze the following stock investments and return ONLY valid JSON
matching this exact schema:

{
  "summary": string,
  "portfolioAnalysis": {
    "diversification": string,
    "riskLevel": "LOW" | "MEDIUM" | "HIGH",
    "concentrationNotes": string
  },
  "recommendations": [
    {
      "symbol": string,
      "exchange": string,
      "action": "BUY_MORE" | "HOLD" | "REDUCE" | "REVIEW",
      "reasoning": string
    }
  ],
  "generalGuidance": string[]
}

User Investments:
${JSON.stringify(investmentSnapshot, null, 2)}

Rules:
- each section can content upto 3 lines
- Do not include markdown
- Do not include explanations outside JSON
- Base suggestions on long-term retail investing
- Avoid guaranteed or legal claims
`;
    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const result = await model.generateContent(prompt);
      const text = result.response.text();

      let parsed;
      try {
        const cleanText = extractJson(text);
        parsed = JSON.parse(cleanText);
      } catch (err) {
        console.error("Gemini JSON parse failed:", text);

        res.status(500).json({
          message: "AI response was not in expected format",
          raw: text,
        });
        return;
      }

      /** ✅ Optional: basic shape validation */
      if (
        !parsed.summary ||
        !parsed.portfolioAnalysis ||
        !Array.isArray(parsed.recommendations)
      ) {
        res.status(500).json({
          message: "AI response missing required fields",
          raw: parsed,
        });
        return;
      }

      /** ✅ Final structured response */
      res.json({
        ...parsed,
        disclaimer:
          "This is AI-generated guidance for informational purposes only and not financial advice.",
      });
    } catch (error) {
      console.error("Investment insights error:", error);
      res.status(500).json({
        message: "Failed to generate investment insights",
      });
    }

  } catch (error) {
    console.error("Investment insights error:", error);
    res.status(500).json({ message: "Failed to generate investment insights" });
  }
};




const ALLOWED_EXCHANGES = [
  // US
  "NASDAQ",
  "NYSE",

  // India
  "NSE",
  "BSE",
];

export const searchStocks = async (req: Request, res: Response) => {
  try {
    const query = String(req.query.q || "").trim();

    if (query.length < 2) {
      res.status(200).json({ success: true, data: [] });
      return;
    }

    const apiKey = process.env.TWELVEDATA_API_KEY;
    const url = `https://api.twelvedata.com/symbol_search?symbol=${query}&apikey=${apiKey}`;

    const response = await fetch(url,{method:"GET"});
    if (!response.ok) {
      throw new Error("Failed to fetch stock price");
    }
    const json = await response.json();

    const results = json.data.filter(
        (item: any) =>
          item.instrument_type === "Common Stock" &&
          ALLOWED_EXCHANGES.includes(item.exchange)
      )
          .slice(0, 10)
          .map((item: any) => ({
            name: item.instrument_name,
            symbol: item.symbol,
            exchange: item.exchange,
            currency: item.currency,
          })) || [];

    res.status(200).json({
      success: true,
      data: results
    });
  } catch (error: any) {
    console.error("TwelveData stock search error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to search stocks",
    });
  }
};

