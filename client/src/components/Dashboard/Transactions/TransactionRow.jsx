import styles from "./TransactionRow.module.css";
import { formatCurrency } from "../../../utils/formatCurrency";
const TransactionRow = ({ transaction }) => {
  const isDebit = transaction.amount < 0;

  return (
    <div className={styles.row}>
      <div>
        <div className={styles.name}>{transaction.name}</div>
        <div className={styles.date}>
          {new Date(transaction.date).toLocaleDateString()}
        </div>
      </div>

      <div
        className={`${styles.amount} ${isDebit ? styles.debit : styles.credit
          }`}
      >
        {formatCurrency(transaction.amount,transaction.currency)}
      </div>
    </div>
  );
};

export default TransactionRow;
