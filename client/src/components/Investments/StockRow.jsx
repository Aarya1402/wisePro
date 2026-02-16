import styles from './StockRow.module.css';

export default function StockRow({ stock, onClick }) {
  const pnl =
    stock.latestPrice && (stock.latestPrice - stock.buyPrice) * stock.quantity;

  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.name}>
        <strong>{stock.name}</strong>
      </div>
      <div className={styles.symbol}>
        {stock.symbol} {stock.exchange}
      </div>
      <div className={styles.details}>
        Qty: {stock.quantity} | Buy: {stock.buyPrice} $
      </div>
      {stock.latestPrice && (
        <>
          <div>Latest: {stock.latestPrice} $</div>
          <div
            className={`${styles.pl} ${pnl >= 0 ? styles.profit : styles.loss}`}
          >
            P/L: {pnl.toFixed(2)} {stock.currency}
          </div>
        </>
      )}
    </div>
  );
}
