export const normalizePlaidTransactions = (plaidResponse) => {
  if (!Array.isArray(plaidResponse)) {
    console.error('Expected array of transactions, got:', plaidResponse);
    return [];
  }
  return plaidResponse.map((tx) => ({
    id: tx.transaction_id,
    name: tx.name || tx.merchant_name,
    date: tx.date,
    amount: tx.amount,
    currency: tx.iso_currency_code || 'USD',
    pending: tx.pending,
    raw: tx,
  }));
};
