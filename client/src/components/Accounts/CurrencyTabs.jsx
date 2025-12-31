import styles from "./CurrencyTabs.module.css";

const currencies = ["USD", "EUR", "GBP","INR"];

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
