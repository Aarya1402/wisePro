import { useState, useMemo } from "react";
import Pagination from "@mui/material/Pagination";
import TransactionsToolbar from "./TransactionsToolbar";
import TransactionsList from "./TransactionsList";
import styles from "./TransactionsContainer.module.css";

const PAGE_SIZE = 50;

const TransactionsContainer = ({
  transactions,
  page,
  total,
  onPageChange,
}) => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return transactions.filter(tx => {
      const matchesQuery =
        tx.name.toLowerCase().includes(query.toLowerCase());

      const matchesStatus =
        status === "all" ||
        (status === "completed" && !tx.pending) ||
        (status === "pending" && tx.pending);

      return matchesQuery && matchesStatus;
    });
  }, [transactions, query, status]);

  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <div className={styles.container}>
      <h3>All Transactions</h3>
      <p>Your complete transaction history</p>

      <TransactionsToolbar
        query={query}
        onQueryChange={setQuery}
        status={status}
        onStatusChange={setStatus}
      />

      <TransactionsList transactions={filtered} />

      {pageCount > 1 && (
        <div className={styles.pagination}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            shape="rounded"
            className="pagination-component" 
          />
        </div>
      )}
    </div>
  );
};

export default TransactionsContainer;
