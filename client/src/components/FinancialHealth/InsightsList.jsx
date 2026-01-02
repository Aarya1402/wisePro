import styles from "../../pages/FinancialHealthPage/FinancialHealthPage.module.css";

export default function InsightsList({ insights }) {
  return (
    <div className={styles.card}>
      <h3>AI Insights</h3>

      <ul className={styles.list}>
        {insights.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
