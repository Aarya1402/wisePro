import styles from "./TransactionsList.module.css";

const TransactionsList = ({ transactions }) => {
  if (!transactions.length) {
    return <p>No transactions found.</p>;
  }

  return (
    <div className={styles.list}>
      {transactions.map(tx => (
        <div key={tx.transactionId} className={styles.item}>
          <div>
            <strong>{tx.name}</strong>
            <div className={styles.date}>
              {new Date(tx.date).toLocaleDateString()}
            </div>
          </div>
          <div
            className={tx.amount < 0 ? styles.negative : styles.positive}
          >
            ₹{tx.amount}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionsList;
