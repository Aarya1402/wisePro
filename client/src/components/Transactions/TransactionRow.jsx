import styles from "./TransactionRow.module.css";
import { formatCurrency } from "../../utils/formatCurrency";

export default function TransactionRow({
  transaction,
  selectedCurrency,
  rates,
  onClick
}) {
  const isDebit = transaction.amount < 0;

  let displayAmount = Math.abs(transaction.amount);
  if (!transaction.currency) transaction.currency = transaction.iso_currency_code;
  if (transaction.currency !== selectedCurrency) {
    const key = `${transaction.currency}->${selectedCurrency}`;
    const rate = rates[key];

    if (rate) {
      displayAmount = displayAmount * rate;
    } else {
      displayAmount = null; // rate not loaded yet
    }
  }
  return (
    <div className={styles.row} onClick={onClick}>
      <div>
        <div className={styles.name}>{transaction.name}</div>
        <div className={styles.date}>
          {new Date(transaction.date).toLocaleDateString()}
        </div>
      </div>
      <div className={isDebit ? styles.debit : styles.credit}>
        {isDebit ? "-" : "+"}

        {displayAmount === null ? (
          <span className={styles.muted}>…</span>
        ) : (
          formatCurrency(displayAmount, selectedCurrency)
        )}

      </div>

    </div>
  );
}
