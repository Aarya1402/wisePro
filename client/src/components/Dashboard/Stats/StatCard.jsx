import styles from './StatCard.module.css';

const StatCard = ({ label, value }) => {
  return (
    <div className={styles.card}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value.toFixed()}</div>
    </div>
  );
};

export default StatCard;
