import styles from './BudgetsOverview.module.css';

const BudgetsOverview = ({ overview }) => {
  return (
    <div className={styles.card}>
      <div className={styles.stats}>
        <div>
          <span>Total Saved</span>
          <strong>{overview?.totalSpent}</strong>
        </div>
        <div>
          <span>Total Budget</span>
          <strong>{overview?.totalLimit}</strong>
        </div>
        <div>
          <span>Progress</span>
          <strong>{overview?.progress}%</strong>
        </div>
      </div>

      <div className={styles.progress}>
        <div
          className={styles.fill}
          style={{ width: `${overview?.progress}%`, maxWidth: '100%' }}
        />
      </div>
    </div>
  );
};

export default BudgetsOverview;
