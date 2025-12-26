import { Request, Response, NextFunction } from 'express';
import { prisma } from "../config/prisma";


async function getTotalBalance(userId: number) {
  // Fetch the user's accounts and sum the balances
  const accounts = await prisma.plaidAccount.findMany({
    where: { plaidItem: { userId } },
    select: {
      transactions: {
        where: { pending: false },
        select: { amount:true }
      }
    }
  });

  const totalBalance = accounts.reduce((sum, account) => {
    const accountBalance = account.transactions.reduce((accountSum, transaction) => {
      return accountSum + transaction.amount;
    }, 0);
    return sum + accountBalance;
  }, 0);

  return totalBalance;
}

async function getTotalBalanceByCurrency(userId: number) {
  const currencies = ['USD', 'GBP', 'EUR'];

  const balances = await Promise.all(currencies.map(async (currency) => {
    const accounts = await prisma.plaidAccount.findMany({
      where: { plaidItem: { userId } },
      select: {
        transactions: {
          where: { pending: false, currency: currency },
          select: { amount:true }
        }
      }
    });

    const totalBalanceForCurrency = accounts.reduce((sum, account) => {
      const accountBalance = account.transactions.reduce((accountSum, transaction) => {
        return accountSum + transaction.amount;
      }, 0);
      return sum + accountBalance;
    }, 0);

    return { currency, totalBalance: totalBalanceForCurrency };
  }));

  return balances;
}

async function getMoneyStats(userId: number) {
  const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const endOfMonth = new Date();

  const transactions = await prisma.plaidTransaction.findMany({
    where: {
      account: { plaidItem: { userId } },
      date: { gte: startOfMonth, lte: endOfMonth },
    },
    select: {
      amount:true,
      category:true,
      transactionId: true,
    },
  });

  let moneySent = 0;
  let moneyReceived = 0;
  let totalTransactions = transactions.length;

  transactions.forEach((transaction) => {
    if (transaction.amount < 0) {
      moneySent += Math.abs(transaction.amount); // Negative amounts represent money sent
    } else {
      moneyReceived += transaction.amount;
    }
  });

  return [
    { label: 'Money Sent', value: moneySent },
    { label: 'Money Received', value: moneyReceived },
    { label: 'Total Transactions', value: totalTransactions }
  ];
}

async function getLatestTransactions(userId: number) {
  const transactions = await prisma.plaidTransaction.findMany({
    where: {
      account: { plaidItem: { userId } },
    },
    orderBy: {
      date: 'desc',
    },
    take: 5,
    select: {
      name:true,
      date:true,
      amount:true,
      currency:true,
    }
  });

  const latestTransactions = transactions.map((transaction) => ({
    name: transaction.name,
    date: transaction.date,
    amount: transaction.amount,
    type: transaction.amount < 0 ? 'Debit' : 'Credit', // Negative amount means debit
  }));

  return latestTransactions;
}


export async function getDashboardData(userId: number) {
  const totalBalance = await getTotalBalance(userId);
  const totalBalanceByCurrency = await getTotalBalanceByCurrency(userId);
  const moneyStats = await getMoneyStats(userId);
  const recentTransactions = await getLatestTransactions(userId);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true },
  });

  return {
    user,
    totalBalance,
    totalBalanceByCurrency,
    moneyStats,
    recentTransactions,
  };
}
