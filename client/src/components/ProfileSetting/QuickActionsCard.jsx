import cardStyles from './ProfileCard.module.css';
import styles from './QuickActionsCard.module.css';

export default function QuickActionsCard() {
  return (
    <div className={cardStyles.card}>
      <h3>Quick Actions</h3>

      <button className={styles.actionBtn}>Contact Support</button>
      <button className={styles.actionBtn}>Manage Alerts</button>
      <button className={styles.actionBtn}>Update Address</button>
    </div>
  );
}
