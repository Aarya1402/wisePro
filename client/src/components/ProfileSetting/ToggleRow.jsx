import styles from "./rows.module.css";

export default function ToggleRow({ label, defaultChecked }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>

      <label className={styles.switch}>
        <input type="checkbox" defaultChecked={defaultChecked} />
        <span className={styles.slider} />
      </label>
    </div>
  );
}
