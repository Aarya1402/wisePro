import { PlaidTransaction } from '../types/PlaidTransaction.type';

export const normalizeExpense = (tx: PlaidTransaction) => ({
  id: tx.transaction_id,
  name: tx.merchant_name || tx.name,
  amount: tx.amount,
  date: tx.date,
  category: tx.personal_finance_category?.primary || 'OTHER',
  subcategory: tx.personal_finance_category?.detailed,
  currency: tx.iso_currency_code,
  accountId: tx.account_id,
});
