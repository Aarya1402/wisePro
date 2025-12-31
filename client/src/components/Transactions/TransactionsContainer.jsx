import { useState, useMemo, useEffect } from "react";
import Pagination from "@mui/material/Pagination";
import TransactionsToolbar from "./TransactionsToolbar";
import TransactionsList from "./TransactionsList";
import styles from "./TransactionsContainer.module.css";
import CurrencyTabs from "../Accounts/CurrencyTabs";
import {getRate} from "../../api/exchange.api"
const PAGE_SIZE = 50;

const TransactionsContainer = ({
  transactions,
  page,
  total,
  onPageChange,
}) => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [currency, setCurrency] = useState("USD");
  const [rates, setRates] = useState({});

  const filtered = useMemo(() => {
    const seen = new Set();

    return transactions.filter((tx) => {
      const matchesQuery =
        tx.name.toLowerCase().includes(query.toLowerCase());

      const matchesStatus =
        status === "all" ||
        (status === "completed" && !tx.pending) ||
        (status === "pending" && tx.pending);

      if (!matchesQuery || !matchesStatus) return false;

      // remove true duplicates per page
      const key = `${tx.transaction_id}-${tx.date}-${tx.amount}`;
      if (seen.has(key)) return false;
      seen.add(key);

      return true;
    });
  }, [transactions, query, status]);
  useEffect(() => {
    const fetchRates = async () => {
      const uniqueCurrencies = [
        ...new Set(filtered.map((tx) => tx.currency)),
      ];

      for (const from of uniqueCurrencies) {
        if (from === currency) continue;

        const key = `${from}->${currency}`;
        if (rates[key]) continue;

        try {
          const { rate } = await getRate(from, currency);
          setRates((prev) => ({
            ...prev,
            [key]: rate,
          }));
        } catch (err) {
          console.error("Rate fetch failed:", from, currency);
        }
      }
    };

    if (filtered.length) {
      fetchRates();
    }
  }, [filtered, currency]);

  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <div className={styles.container}>
      <h3>All Transactions</h3>
      <p>Your complete transaction history</p>
      <CurrencyTabs value={currency} onChange={setCurrency} />

      <TransactionsToolbar
        query={query}
        onQueryChange={setQuery}
        status={status}
        onStatusChange={setStatus}
      />

      <TransactionsList transactions={filtered} currency={currency} rates={rates} />
      {!(filtered.length > 0) && <h3>No Transactions Available</h3>}
      {filtered.length > 0 && total > PAGE_SIZE && (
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
