import { apiClient } from '../lib/axios';

const handleError = (error, fallback = 'Request failed') => {
  if (error.response) {
    if (error.response.status === 401) throw new Error('Unauthorized');
    const message = error.response.data?.message;
    throw new Error(message || fallback);
  }
  throw new Error(fallback);
};

export const createLinkToken = async () => {
  try {
    const { data } = await apiClient.post('/api/plaid/create-link-token');
    return data;
  } catch (error) {
    handleError(error, 'Failed to create link token');
  }
};

export const exchangePublicToken = async (publicToken) => {
  try {
    const { data } = await apiClient.post('/api/plaid/exchange-token', {
      public_token: publicToken,
    });
    return data;
  } catch (error) {
    handleError(error, 'Failed to exchange token');
  }
};

export const fetchTransactions = async (
  startDate,
  endDate,
  page = 1,
  pageSize = 10
) => {
  const params = {
    startDate,
    endDate,
    page,
    pageSize,
  };

  try {
    const { data } = await apiClient.get('/api/plaid/transactions', {
      params,
    });
    return data;
  } catch (error) {
    handleError(error, 'Failed to fetch transactions');
  }
};

export const fetchAccounts = async () => {
  try {
    const { data } = await apiClient.get('/api/plaid/accounts');
    return data;
  } catch (error) {
    handleError(error, 'Failed to fetch accounts');
  }
};

export const getTransactionsByAccountId = async (accountId) => {
  // backend route: GET /api/transactions/:accountId
  try {
    const { data } = await apiClient.get(`/api/transactions/${accountId}`);
    return data;
  } catch (error) {
    handleError(error, 'Failed to fetch transactions for account');
  }
};

export const fetchFilteredTransactions = async ({
  startDate,
  endDate,
  page = 1,
  pageSize = 10,
  search,
  minAmount,
  maxAmount,
  category,
  status,
}) => {
  const params = {
    startDate,
    endDate,
    page,
    pageSize,
  };

  if (search) params.search = search;
  if (minAmount !== undefined) params.minAmount = minAmount;
  if (maxAmount !== undefined) params.maxAmount = maxAmount;
  if (category) params.category = category;
  if (status) params.status = status;

  try {
    const { data } = await apiClient.get('/api/plaid/transaction/filter', {
      params,
    });
    return data;
  } catch (error) {
    handleError(error, 'Failed to fetch filtered transactions');
  }
};
