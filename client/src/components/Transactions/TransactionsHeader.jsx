import styles from "./TransactionsHeader.module.css";

const TransactionsHeader = () => {
  return (
    <div className={styles.header}>
      <h1>Transactions</h1>
      <p>View and manage all your money transfers</p>
    </div>
  );
};

export default TransactionsHeader;
