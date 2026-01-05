import Pagination from "@mui/material/Pagination";
import TransactionsToolbar from "./TransactionsToolbar";
import TransactionsList from "./TransactionsList";
import styles from "./TransactionsContainer.module.css";
import CurrencyTabs from "../Accounts/CurrencyTabs";
import { useEffect, useState,useRef} from "react";
import { getRate } from "../../api/exchange.api";

const PAGE_SIZE = 10;

const TransactionsContainer = ({
  transactions,
  page,
  total,
  onPageChange,
  onSearchInputChange,
  searchInput,
  status,
  onStatusChange,
  onSearchSubmit
}) => {
  const [currency, setCurrency] = useState("USD");
  const [rates, setRates] = useState({});
  const rateCacheRef = useRef({});

  useEffect(() => {
    const fetchRates = async () => {
      const uniqueCurrencies = [
        ...new Set(transactions.map(tx => tx.currency))
      ];

      for (const from of uniqueCurrencies) {
        if (from === currency) continue;

        const key = `${from}->${currency}`;

        // ✅ hard stop duplicate calls
        if (rateCacheRef.current[key]) continue;

        try {
          const { rate } = await getRate(from, currency);

          rateCacheRef.current[key] = rate; // cache
          setRates(prev => ({
            ...prev,
            [key]: rate,
          }));
        } catch (err) {
          console.error("Rate fetch failed:", from, currency);
        }
      }
    };

    if (transactions.length) {
      fetchRates();
    }
  }, [transactions, currency]);

  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <div className={styles.container}>
      <h3>All Transactions</h3>
      <p>Your complete transaction history</p>

      <CurrencyTabs value={currency} onChange={setCurrency} />

      <TransactionsToolbar
        onSearchInputChange={onSearchInputChange}
        searchInput = {searchInput}
        status={status}
        onStatusChange={onStatusChange}
        onSearchSubmit={onSearchSubmit}
      />

      <TransactionsList
        transactions={transactions}
        currency={currency}
        rates={rates}
      />

      {!transactions.length && <h3>No Transactions Available</h3>}

      {total > PAGE_SIZE && (
        <div className={styles.pagination}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            shape="rounded"
          />
        </div>
      )}
    </div>
  );
};

export default TransactionsContainer;
