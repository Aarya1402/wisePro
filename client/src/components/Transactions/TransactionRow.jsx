import React from "react";
import styles from "./TransactionRow.module.css";
import { formatCurrency } from "../../utils/formatCurrency";
const TransactionRow = ({ transaction, onClick }) => {
  const isDebit = transaction.amount > 0;

  return (
    <div className={styles.row} onClick={onClick}>
      <div>
        <div className={styles.name}>{transaction.name}</div>
        <div className={styles.date}>
          {new Date(transaction.date).toLocaleDateString()}
        </div>
      </div>

      <div className={styles.right}>
        <div className={isDebit ? styles.debit : styles.credit}>
          {isDebit ? "-" : "+"}
           {formatCurrency(Math.abs(transaction.amount),transaction.currency)}
        </div>

        <div
          className={
            transaction.pending
              ? styles.failed
              : styles.completed
          }
        >
          {transaction.pending ? "Pending" : "Completed"}
        </div>
      </div>
    </div>
  );
};

export default TransactionRow;