import styles from "../../pages/FinancialHealthPage/FinancialHealthPage.module.css";

export default function InsightsList({ insights }) {
  return (
    <div className={styles.card}>
      

      <ul className={styles.list}>
        {insights && insights.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
