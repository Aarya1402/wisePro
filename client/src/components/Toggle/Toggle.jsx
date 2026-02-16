import styles from './Toggle.module.css';

const Toggle = ({ label, checked, onChange }) => {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>{label}</span>

      <label className={styles.switch}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className={styles.slider}></span>
      </label>
    </div>
  );
};

export default Toggle;
