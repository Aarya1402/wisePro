import { apiClient } from '../lib/axios';

export const getRate = async (from, to) => {
  const { data } = await apiClient.get('/api/exchange/rate', {
    params: { from, to },
  });
  return data;
};

export const lockRate = async (from, to, rate, amount) => {
  const { data } = await apiClient.post('/api/exchange/lock', {
    from,
    to,
    rate,
    amount,
  });
  return data;
};

export const convertWithLock = async ({ lockId }) => {
  try {
    const { data } = await apiClient.post('/api/exchange/convert', { lockId });
    return data;
  } catch (error) {
    const message = error.response?.data?.message || 'Unknown error';
    throw new Error(`Failed to lock rate: ${message}`);
  }
};
