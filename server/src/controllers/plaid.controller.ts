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
  // Extract userId from JWT token payload
  const userId = req.user.userId;

  try {
    /** 1️⃣ Exchange token */
    const tokenResponse = await plaidClient.itemPublicTokenExchange({
      public_token,
    });

    const accessToken = tokenResponse.data.access_token;
    const itemId = tokenResponse.data.item_id;

    /** 2️⃣ Save Plaid Item */
    const plaidItem = await prisma.plaidItem.create({
      data: {
        userId,
        itemId,
        accessToken,
      },
    });

    /** 3️⃣ Fetch accounts */
    const accountsResponse = await plaidClient.accountsGet({
      access_token: accessToken,
    });

    for (const acc of accountsResponse.data.accounts) {
      const account = await prisma.plaidAccount.create({
        data: {
          plaidItemId: plaidItem.id,
          accountId: acc.account_id,
          name: acc.name,
          officialName: acc.official_name,
          type: acc.type,
          subtype: acc.subtype,
          mask: acc.mask,
        },
      });

      /** 4️⃣ Fetch transactions per account */
      const txResponse = await plaidClient.transactionsGet({
        access_token: accessToken,
        start_date: "2024-01-01",
        end_date: "2025-12-31",
        options: {
          account_ids: [acc.account_id],
        },
      });

      for (const tx of txResponse.data.transactions) {
        await prisma.plaidTransaction.upsert({
          where: { transactionId: tx.transaction_id },
          update: {},
          create: {
            accountId: account.id,
            transactionId: tx.transaction_id,
            name: tx.name,
            amount: tx.amount,
            date: new Date(tx.date),
            category: tx.category?.join(", "),
            pending: tx.pending,
          },
        });
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Plaid linking failed" });
  }
};
