import { Request, Response } from "express";
import { plaidClient } from "../config/plaid";
import { prisma } from "../config/prisma";
import { Products, CountryCode } from "plaid";
import { applyTransactionFilters } from "../utils/transactionFilters";

/**
 * Create Plaid link token
 */
export const createLinkToken = async (req: Request, res: Response) => {
  try {
    console.log("createLinkToken - req.user:", req.user);
    console.log("createLinkToken - req.user type:", typeof req.user);


    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }


    // Extract userId from JWT token payload
    const userId = req.user.userId;


    console.log("createLinkToken - userId extracted:", userId);
    console.log("createLinkToken - userId type:", typeof userId);


    if (userId === undefined || userId === null || typeof userId !== 'number') {
      console.error("createLinkToken - Invalid req.user:", JSON.stringify(req.user, null, 2));
      res.status(401).json({ message: "Invalid token: userId missing or invalid" });
      return;
    }


    const response = await plaidClient.linkTokenCreate({
      user: {
        client_user_id: userId.toString(),
      },
      client_name: "Finance Manager",
      products: [Products.Transactions],
      country_codes: [CountryCode.Us],
      language: "en",
    });


    res.json({ link_token: response.data.link_token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create link token" });
  }
};
export const exchangePublicToken = async (req: Request, res: Response) => {
  const { public_token } = req.body;


  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }


  const userId = req.user.userId;


  try {
    const tokenResponse = await plaidClient.itemPublicTokenExchange({
      public_token,
    });


    const accessToken = tokenResponse.data.access_token;
    const itemId = tokenResponse.data.item_id;


    // Store only the Plaid Item
    await prisma.plaidItem.upsert({
      where: { itemId },
      update: { accessToken },
      create: {
        userId,
        itemId,
        accessToken,
      },
    });


    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Plaid linking failed" });
  }
};
export const getAccounts = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }


  const userId = req.user.userId;


  try {
    const item = await prisma.plaidItem.findFirst({
      where: { userId },
    });


    if (!item) {
      res.status(404).json({ message: "No bank linked" });
      return;
    }


    const [accountsResponse, authResponse] = await Promise.all([
      plaidClient.accountsGet({
        access_token: item.accessToken,
      }),
      plaidClient.authGet({
        access_token: item.accessToken,
      }),
    ]);


    const internationalNumbers = authResponse.data.numbers.international;
    const accountsWithAuth = accountsResponse.data.accounts.map((account) => ({
      ...account,
      iban: internationalNumbers.find((n) => n.account_id === account.account_id)?.iban,
      bic: internationalNumbers.find((n) => n.account_id === account.account_id)?.bic,
    }));
    console.log("getAccounts - accountsWithAuth:", accountsWithAuth);
    res.json(accountsWithAuth);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch accounts" });
  }
};


const normalizePlaidTransactions = (transactions: any[]) => {
  return transactions.map(tx => ({
    id: tx.transaction_id,
    name: tx.name || tx.merchant_name || "Unknown",
    date: tx.date,
    amount: tx.amount,
    currency: tx.iso_currency_code || "USD",
    pending: tx.pending,
    raw: tx, // keep full Plaid object if needed later
  }));
};


export const getTransactions = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }


  const userId = req.user.userId;


  const {
    startDate,
    endDate,
    page = "1",
    pageSize = "10",
  } = req.query;


  const pageNumber = Number(page);
  const limit = Number(pageSize);
  const offset = (pageNumber - 1) * limit;


  try {
    const item = await prisma.plaidItem.findFirst({
      where: { userId },
    });


    if (!item) {
      res.status(404).json({ message: "No bank linked" });
      return;
    }


    const txResponse = await plaidClient.transactionsGet({
      access_token: item.accessToken,
      start_date: String(startDate),
      end_date: String(endDate),
      options: {
        count: limit,
        offset,
      },
    });
    const normalizedTransactions =
      normalizePlaidTransactions(txResponse.data.transactions);


    res.json({
      transactions: normalizedTransactions,
      meta: {
        page: pageNumber,
        pageSize: limit,
        total: txResponse.data.total_transactions,
        totalPages: Math.ceil(
          txResponse.data.total_transactions / limit
        ),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
};


export const createTransaction = async (req: Request, res: Response) => { };




export const fetchPlaidAccounts = async (accessToken: string) => {
  const response = await plaidClient.accountsGet({
    access_token: accessToken,
  });


  return response.data.accounts;
};


export const fetchPlaidTransactions = async (accessToken: string) => {
  const response = await plaidClient.transactionsSync({
    access_token: accessToken,
  });

  return response.data.added;
};


export const fetchAllPlaidTransactions = async ({
  accessToken,
  startDate = "2025-10-01",
  endDate = "2026-01-04",
}: {
  accessToken: string;
  startDate: string;
  endDate: string;
}) => {
  let allTransactions: any[] = [];
  let offset = 0;
  const count = 100;


  while (true) {
    const response = await plaidClient.transactionsGet({
      access_token: accessToken,
      start_date: startDate,
      end_date: endDate,
      options: {
        count,
        offset,
      },
    });


    const { transactions, total_transactions } = response.data;


    allTransactions = allTransactions.concat(transactions);
    offset += transactions.length;


    if (offset >= total_transactions) break;
  }


  return allTransactions;
};



export const fetchByFilter = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }


  const userId = req.user.userId;


  const {
    startDate,
    endDate,
    page = "1",
    pageSize = "10",
    search,
    minAmount,
    maxAmount,
    category,
    status
  } = req.query;


  if (!startDate || !endDate) {
    res.status(400).json({ message: "startDate and endDate are required" });
    return;
  }


  const pageNumber = Math.max(1, Number(page) || 1);
  const limit = Math.min(100, Math.max(1, Number(pageSize) || 10));




  try {
    /** 1️⃣ Get Plaid item */
    const item = await prisma.plaidItem.findFirst({
      where: { userId },
    });


    if (!item) {
      res.status(404).json({ message: "No bank linked" });
      return;
    }


    let transactions = await fetchAllPlaidTransactions({
      accessToken: item.accessToken,
      startDate: String(startDate),
      endDate: String(endDate),
    });


    console.log(transactions);
    /** 3️⃣ Apply filters (separate function) */
    transactions = applyTransactionFilters(transactions, {
      search: search ? String(search) : undefined,
      minAmount: minAmount ? String(minAmount) : undefined,
      maxAmount: maxAmount ? String(maxAmount) : undefined,
      category: category ? String(category) : undefined,
    });


    /** 4️⃣ Backend pagination */
    const total = transactions.length;
    const startIndex = (pageNumber - 1) * limit;
    const paginatedTransactions = transactions.slice(
      startIndex,
      startIndex + limit
    );


    /** 5️⃣ Response */
    res.json({
      transactions: paginatedTransactions,
      meta: {
        page: pageNumber,
        pageSize: limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("fetchByFilter error:", error);
    res.status(500).json({ message: "Failed to fetch filtered transactions" });
  }
};


