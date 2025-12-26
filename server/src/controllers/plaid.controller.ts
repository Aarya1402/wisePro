import { Request, Response } from "express";
import { plaidClient } from "../config/plaid";
import { prisma } from "../config/prisma";
import { Products, CountryCode } from "plaid";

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
export const getTransactions = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const userId = req.user.userId;
  console.log("getTransactions - userId:", userId);
  const { startDate, endDate } = req.query;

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
    });

    res.json(txResponse.data.transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
};

export const createTransaction = async (req: Request, res: Response) => {};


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

