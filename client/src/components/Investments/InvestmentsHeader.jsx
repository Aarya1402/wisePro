import styles from "./InvestmentsHeader.module.css";

export default function InvestmentsHeader({ onAdd, onRefreshAll, onAISuggestions}) {
  return (
    <div className={styles.header}>
      <h2>My Investments</h2>
      <div className={styles.actions}>
        <button
          className={styles.primary}
          onClick={onAISuggestions}
        >
          AI suggestions
        </button>

        <button className={styles.primary} onClick={onRefreshAll}>Refresh All</button>
        <button className={styles.primary} onClick={onAdd}>
          Add Stock
        </button>
      </div>
    </div>
  );
}
