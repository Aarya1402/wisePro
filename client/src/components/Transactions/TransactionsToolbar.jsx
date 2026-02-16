import styles from './TransactionsToolbar.module.css';

const TransactionsToolbar = ({
  onSearchInputChange,
  searchInput,
  status,
  onStatusChange,
  onSearchSubmit,
}) => {
  return (
    <div className={styles.toolbar}>
      <input
        className={styles.search}
        placeholder="Search transactions..."
        value={searchInput}
        onChange={(e) => onSearchInputChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            onSearchSubmit();
          }
        }}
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
