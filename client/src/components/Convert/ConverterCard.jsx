import styles from "./ConverterCard.module.css";
import React from "react";
const ConverterCard = ({
  amount,
  setAmount,
  from,
  to,
  setFrom,
  setTo,
  rate,
  fee,
  onConvert,
  onLock,
}) => {
  return (
    <div className={styles.card}>
      <h3>Currency Converter</h3>
      <p className={styles.sub}>Real mid-market exchange rate · Low transparent fees</p>

      <label>You send</label>
      <div className={styles.row}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(+e.target.value)}
        />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>INR</option>
        </select>
      </div>

      <div className={styles.swap}>⇅</div>

      <label>Recipient gets</label>
      <div className={styles.row}>
        <input value={(amount * rate).toFixed(2) || 0} disabled />
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>INR</option>
        </select>
      </div>

      <div className={styles.summary}>
        <div>
          <strong>Exchange Rate</strong>
          <span>1 {from} = {rate} {to}</span>
        </div>
        <div>
          <strong>Fee</strong>
          <span>{fee|| 0} {from}</span>
        </div>
        <div>
          <strong>Total cost</strong>
          <span>{(amount + fee).toFixed(2)} {from}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.primary} onClick={onConvert}>Convert Now</button>
        <button className={styles.secondary} onClick={onLock}>Lock Rate</button>
      </div>
    </div>
  );
};

export default ConverterCard;
