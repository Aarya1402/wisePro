import styles from "../../pages/FinancialHealthPage/FinancialHealthPage.module.css";

export default function RecommendationsList({ recommendations }) {
  return (
    <div className={styles.card}>
      <h3>Recommendations</h3>

      <ul className={styles.list}>
        {recommendations.map((r, idx) => (
          <li key={idx}>{r}</li>
        ))}
      </ul>
    </div>
  );
}
