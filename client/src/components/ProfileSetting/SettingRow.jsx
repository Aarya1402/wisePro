import styles from "./rows.module.css";

export default function SettingRow({ title, description, action }) {
  return (
    <div className={styles.settingRow}>
      <div className={styles.settingText}>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>

      <div className={styles.settingAction}>
        {action}
      </div>
    </div>
  );
}
