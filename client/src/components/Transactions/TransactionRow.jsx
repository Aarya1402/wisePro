import { formatCurrency } from '../../utils/formatCurrency';
import styles from './TransactionRow.module.css';

export default function TransactionRow({
  transaction,
  selectedCurrency,
  rates,
  onClick,
  // Assuming props are passed as a single object, or these are new props to be destructured
  // If these props are meant to be part of the main destructuring, the signature would change.
  // For now, adding a placeholder `props` to allow the destructuring as written in the instruction.
  // This might indicate a larger refactor is needed if `props` is not already an argument.
  ...props // This line is added to make `props` available for destructuring below
}) {
  const isDebit = transaction.amount < 0;

  let displayAmount = Math.abs(transaction.amount);
  const { onLock: _onLock, onConvert: _onConvert, lockId: _lockId } = props;
  const currency = transaction.currency || transaction.iso_currency_code;
  if (currency !== selectedCurrency) {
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
        {isDebit ? '-' : '+'}

        {displayAmount === null ? (
          <span className={styles.muted}>…</span>
        ) : (
          formatCurrency(displayAmount, selectedCurrency)
        )}
      </div>
    </div>
  );
}
