import styles from "./BudgetsOverview.module.css";

const BudgetsOverview = () => {
  return (
    <div className={styles.card}>
      <div className={styles.stats}>
        <div>
          <span>Total Saved</span>
          <strong>$1,250</strong>
        </div>
        <div>
          <span>Total Budget</span>
          <strong>$2,400</strong>
        </div>
        <div>
          <span>Progress</span>
          <strong>52%</strong>
        </div>
      </div>

      <div className={styles.progress}>
        <div className={styles.fill} style={{ width: "52%" }} />
      </div>
    </div>
  );
};

export default BudgetsOverview;
