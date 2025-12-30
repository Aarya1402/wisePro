import styles from "./rows.module.css";

export default function StatusRow({ label, value, success }) {
  return (
    <div className={styles.row}>
      <span>{label}</span>
      <span className={success ? styles.success : undefined}>
        {value}
      </span>
    </div>
  );
}
