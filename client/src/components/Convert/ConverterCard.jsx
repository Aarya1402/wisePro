import React from 'react';

import styles from './ConverterCard.module.css';
export default function ConverterCard({
  draftAmount,
  setDraftAmount,
  appliedAmount,
  from,
  to,
  setFrom,
  setTo,
  rate,
  fee,
  onApply,
}) {
  const recipientGets = (appliedAmount * rate).toFixed(2);
  const totalCost = (appliedAmount + fee).toFixed(2);

  return (
    <div className={styles.card}>
      <h3>Currency Converter</h3>
      <p className={styles.sub}>
        Real mid-market exchange rate · Low transparent fees
      </p>

      {/* YOU SEND (DRAFT) */}
      <label>You send</label>
      <div className={styles.row}>
        <input
          type="number"
          value={draftAmount}
          onChange={(e) => setDraftAmount(+e.target.value)}
        />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>INR</option>
        </select>
      </div>

      <div className={styles.swap}>⇅</div>

      {/* RECIPIENT GETS (APPLIED ONLY) */}
      <label>Recipient gets</label>
      <div className={styles.row}>
        <input value={recipientGets} disabled />
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>INR</option>
        </select>
      </div>

      {/* SUMMARY */}
      <div className={styles.summary}>
        <div>
          <span>Exchange Rate</span>
          <strong>
            1 {from} = {rate} {to}
          </strong>
        </div>

        <div>
          <span>Fee</span>
          <strong>
            {fee} {from}
          </strong>
        </div>

        <div>
          <span>Total cost</span>
          <strong>
            {totalCost} {from}
          </strong>
        </div>
      </div>

      {/* ACTIONS */}
      <button className={styles.primary} onClick={onApply}>
        Convert Now
      </button>

      {/* <button
        className={styles.secondary}
        onClick={onLock}
        disabled={!appliedAmount}
      >
        Lock Rate
      </button>

      <button
        className={styles.primary}
        onClick={onConvert}
        disabled={!lockId}
      >
        Confirm Convert
      </button> */}
    </div>
  );
}
