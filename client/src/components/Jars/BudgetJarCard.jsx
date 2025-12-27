import styles from "./BudgetJarCard.module.css";

const BudgetJarCard = ({ name, saved, goal, month, color, onEdit }) => {
  const progress = Math.min((saved / goal) * 100, 100);

  const isWarning = progress >= 80 && progress < 100;
  const isOver = progress >= 100;

  return (
    <div
      className={`${styles.card} ${
        isWarning ? styles.warning : ""
      } ${isOver ? styles.over : ""}`}
      style={{ borderTopColor: color }}
    >
      <div className={styles.top}>
        <div>
          <h3>{name}</h3>
          <span className={styles.month}>{month}</span>
          <p>
            ${saved.toFixed(2)} / ${goal.toFixed(2)}
          </p>
        </div>

        {isWarning && <span className={styles.badge}>⚠ Near Limit</span>}
        {isOver && <span className={styles.badgeOver}>Over Budget</span>}
      </div>

      <div className={styles.progressRow}>
        <span>Progress</span>
        <span>{progress.toFixed(1)}%</span>
      </div>

      <div className={styles.progressBar}>
        <div
          className={`${styles.fill} ${
            isWarning ? styles.warnFill : ""
          } ${isOver ? styles.overFill : ""}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className={`${styles.remaining} ${isOver ? styles.overText : ""}`}>
        ${Math.max(goal - saved, 0).toFixed(0)} left
      </p>

      <button className={styles.addBtn} onClick={onEdit}>
        Edit
      </button>
    </div>
  );
};

export default BudgetJarCard;
