import styles from './news.module.css';

export default function NewsSkeleton() {
  return (
    <div className={`${styles.card} ${styles.skeleton}`}>
      <div className={styles.imagePlaceholder} />
      <div className={styles.line} />
      <div className={styles.lineShort} />
    </div>
  );
}
