import { useEffect, useState } from 'react';

import {
  fetchFilteredTransactions,
  fetchTransactions,
} from '../../api/plaid.api';
import { PAGE_SIZE } from '../../constants/pageSize';
import Spinner from '../Spinner/Spinner';
import TransactionDetailsModal from './TransactionDetailsModal';
import TransactionRow from './TransactionRow';
import styles from './TransactionsList.module.css';

const TransactionsList = ({
  currency,
  rates,
  // eslint-disable-next-line no-unused-vars
  searchInput,
  searchQuery,
  status,
  category,
  minAmount,
  maxAmount,
  page,
  // eslint-disable-next-line no-unused-vars
  onPageChange,
  onTransactionsChange,
}) => {
  const [transactions, setTransactions] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  // Load transactions when filters or page change
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        // If there's a search query or any filters, use filtered endpoint
        if (
          searchQuery ||
          status !== 'all' ||
          category ||
          minAmount !== undefined ||
          maxAmount !== undefined
        ) {
          const res = await fetchFilteredTransactions({
            startDate: '2025-10-01',
            endDate: '2026-01-04',
            page,
            pageSize: PAGE_SIZE,
            search: searchQuery,
            category,
            minAmount,
            maxAmount,
            status: status !== 'all' ? status : undefined,
          });

          setTransactions(res.transactions);
          setTotal(res.meta.total);
        } else {
          // No filters, use regular endpoint
          const plaidData = await fetchTransactions(
            '2025-10-01',
            '2026-01-04',
            page,
            PAGE_SIZE
          );

          setTransactions(plaidData.transactions);
          setTotal(plaidData.meta.total);
        }
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
        setTransactions([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page, searchQuery, status, category, minAmount, maxAmount]);

  // Notify parent when transactions change (for pagination total)
  useEffect(() => {
    if (onTransactionsChange && !loading) {
      onTransactionsChange({ transactions, total });
    }
  }, [transactions, total, loading, onTransactionsChange]);

  return (
    <>
      <div className={styles.listContainer}>
        {loading ? (
          <div className={styles.loadingContainer}>
            <Spinner />
          </div>
        ) : (
          <div className={styles.list}>
            {transactions.map((tx, index) => (
              <TransactionRow
                key={`${tx.transaction_id}-${index}`}
                transaction={tx}
                onClick={() => setSelected(tx)}
                selectedCurrency={currency}
                rates={rates}
              />
            ))}
          </div>
        )}
      </div>

      {selected && (
        <TransactionDetailsModal
          transaction={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
};

export default TransactionsList;
