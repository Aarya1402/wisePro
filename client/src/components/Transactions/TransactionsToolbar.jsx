import styles from "./TransactionsToolbar.module.css";

const TransactionsToolbar = ({
  query,
  onQueryChange,
  status,
  onStatusChange,
}) => {
  return (
    <div className={styles.toolbar}>
      <input
        className={styles.search}
        placeholder="Search transactions..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      <select
        className={styles.filter}
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">All Status</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
    </div>
  );
};

export default TransactionsToolbar;
