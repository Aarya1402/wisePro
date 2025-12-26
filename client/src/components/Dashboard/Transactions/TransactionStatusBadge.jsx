import styles from "./TransactionStatusBadge.module.css";

const TransactionStatusBadge = ({ status }) => {
  const statusClass =
    status === "completed" ? styles.completed : styles.pending;

  return (
    <span className={`${styles.badge} ${statusClass}`}>
      {status}
    </span>
  );
};

export default TransactionStatusBadge;
