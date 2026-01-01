import styles from "./rows.module.css";

export default function ToggleRow({ label, defaultChecked,onUpdateUser }) {
  const handleChange = (e) => {
    const checked = e.target.checked;

    if (onUpdateUser) {
      onUpdateUser({
      emailNotifications: !defaultChecked, 
    });
    }
  };

  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>

      <label className={styles.switch}>
        <input type="checkbox" defaultChecked={defaultChecked} onChange={handleChange}/>
        <span className={styles.slider} />
      </label>
    </div>
  );
}
