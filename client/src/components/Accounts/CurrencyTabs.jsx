import styles from "./CurrencyTabs.module.css";
import { currencies } from "../../constants/currencies";

const CurrencyTabs = ({ value, onChange }) => {
  return (
    <div className={styles.tabs}>
      {currencies.map((c) => (
        <button
          key={c}
          className={`${styles.tab} ${
            value === c ? styles.active : ""
          }`}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
};

export default CurrencyTabs;
