import styles from "../../pages/FinancialHealthPage/FinancialHealthPage.module.css";
export default function ScoreBreakdown({ breakdown }) {
  console.log(breakdown);
  return (
    <div className={styles.card}>
      <h3>Score Breakdown</h3>

      {breakdown && Object.entries(breakdown).map(([key, value]) => (
        <div key={key} className={styles.breakdownRow}>
          <span>{formatLabel(key)}</span>
          <strong>{value}%</strong>
        </div>
      ))}
    </div>
  );
}

const formatLabel = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase());
