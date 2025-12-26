import styles from "./BudgetJarCard.module.css";

const BudgetJarCard = ({ name, saved, goal, month, color, onEdit }) => {
  const progress = Math.min((saved / goal) * 100, 100);

  return (
    <div className={styles.card} style={{ borderTopColor: color }}>
      <div className={styles.top}>
        <div>
          <h3>{name}</h3>
          <span className={styles.month}>{month}</span>
          <p>
            ${saved} / ${goal}
          </p>
        </div>

        <button className={styles.menu}>⋮</button>
      </div>

      <div className={styles.progressRow}>
        <span>Progress</span>
        <span>{progress.toFixed(1)}%</span>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.fill}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className={styles.remaining}>
        ${(goal - saved).toFixed(0)} left to reach your goal
      </p>

      <button className={styles.addBtn} onClick={onEdit}>
        + Add Money
      </button>
    </div>
  );
};

export default BudgetJarCard;
