import styles from "./MonthSelector.module.css";

const MonthSelector = ({ value, onChange }) => {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="2025-09">September 2025</option>
      <option value="2025-08">August 2025</option>
      <option value="2025-07">July 2025</option>
    </select>
  );
};

export default MonthSelector;
