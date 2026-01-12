import Pagination from "@mui/material/Pagination";
import TransactionsToolbar from "./TransactionsToolbar";
import TransactionsList from "./TransactionsList";
import styles from "./TransactionsContainer.module.css";
import CurrencyTabs from "../Accounts/CurrencyTabs";
import { useEffect, useState, useRef } from "react";
import { getRate } from "../../api/exchange.api";
import { PAGE_SIZE } from "../../constants/pageSize";
const TransactionsContainer = () => {
  const [currency, setCurrency] = useState("USD");
  const [rates, setRates] = useState({});
  const rateCacheRef = useRef({});

  // Filter state
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("");
  const [minAmount, setMinAmount] = useState();
  const [maxAmount, setMaxAmount] = useState();

  // Pagination state
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [transactions, setTransactions] = useState([]);

  // Fetch exchange rates when transactions or currency change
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
  }, [transactions, currency, status]);

  const handleSearchSubmit = () => {
    setPage(1); // reset pagination
    const trimmedSearchQuery = searchInput.trim();
    setSearchQuery(trimmedSearchQuery);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleTransactionsChange = ({ transactions: newTransactions, total: newTotal }) => {
    setTransactions(newTransactions);
    setTotal(newTotal);
  };

  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <div className={styles.container}>
      <h3>All Transactions</h3>
      <p>Your complete transaction history</p>

      <CurrencyTabs value={currency} onChange={setCurrency} />

      <TransactionsToolbar
        onSearchInputChange={setSearchInput}
        searchInput={searchInput}
        status={status}
        onStatusChange={setStatus}
        onSearchSubmit={handleSearchSubmit}
      />

      {!transactions.length && <h3>No Transactions Available</h3>}
      <TransactionsList
        currency={currency}
        rates={rates}
        searchInput={searchInput}
        searchQuery={searchQuery}
        status={status}
        category={category}
        minAmount={minAmount}
        maxAmount={maxAmount}
        page={page}
        onPageChange={handlePageChange}
        onTransactionsChange={handleTransactionsChange}
      />


      {total > PAGE_SIZE && (
        <div className={styles.pagination}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => handlePageChange(value)}
            shape="rounded"
          />
        </div>
      )}
    </div>
  );
};

export default TransactionsContainer;
