import styles from "../../pages/FinancialHealthPage/FinancialHealthPage.module.css";

export default function ScoreCard({
  score,
  summary,
  lastUpdated,
  onRecalculate,
  loading,
}) {
  return (
    <div className={styles.card}>
      <h2>Financial Health Score</h2>

      <div className={styles.scoreCircle}>{score}</div>

      <p className={styles.summary}>{summary}</p>

      <p className={styles.muted}>
        Last updated: {new Date(lastUpdated).toLocaleString()}
      </p>

      <button
        className={styles.primaryBtn}
        onClick={onRecalculate}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Recalculate Score"}
      </button>
    </div>
  );
}
