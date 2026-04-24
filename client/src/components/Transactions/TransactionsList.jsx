import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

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
  const listRef = useRef(null);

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
            endDate: '2026-03-31',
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
            '2026-03-31',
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

  useGSAP(() => {
    if (!loading && transactions.length > 0) {
      gsap.from('.transaction-row-animate', {
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
      });
    }
  }, [loading, transactions]);

  return (
    <>
      <div className={styles.listContainer} ref={listRef}>
        {loading ? (
          <div className={styles.loadingContainer}>
            <Spinner />
          </div>
        ) : (
          <div className={styles.list}>
            {transactions.map((tx, index) => (
              <div key={`${tx.transaction_id}-${index}`} className="transaction-row-animate">
                <TransactionRow
                  transaction={tx}
                  onClick={() => setSelected(tx)}
                  selectedCurrency={currency}
                  rates={rates}
                />
              </div>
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
