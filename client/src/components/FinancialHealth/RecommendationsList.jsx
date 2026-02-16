import styles from '../../pages/FinancialHealthPage/FinancialHealthPage.module.css';

export default function RecommendationsList({ recommendations }) {
  function formatText(text) {
    // This will replace **bold** with <b>bold</b>
    return text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
  }
  return (
    <div className={styles.card}>
      <h3>Recommendations</h3>

      <ul className={styles.list}>
        {recommendations.map((r, idx) => (
          <div className={styles.li}>
            <li key={idx} dangerouslySetInnerHTML={{ __html: formatText(r) }} />
          </div>
        ))}
      </ul>
    </div>
  );
}
