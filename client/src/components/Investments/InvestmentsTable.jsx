import StockRow from "./StockRow";
import styles from "./InvestmentsTable.module.css";

export default function InvestmentsTable({ stocks, onSelect }) {
  console.log(stocks);
  if (!stocks) {
    return <p>No investments added yet.</p>;
  }

  return (
    <div className={styles.table}>
      {stocks.map((s) => (
        <StockRow key={s.id} stock={s} onClick={() => onSelect(s)} />
      ))}
    </div>
  );
}
