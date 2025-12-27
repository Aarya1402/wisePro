import { useState } from "react";
import { convertCurrency, lockRate } from "../../api/exchange.api";
import Toast from "../common/Toast";
import styles from "./CurrencyConverterCard.module.css";

const currencies = ["USD", "EUR", "GBP"];

const CurrencyConverterCard = () => {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [amount, setAmount] = useState(1000);
  const [result, setResult] = useState(null);
  const [rate, setRate] = useState(null);
  const [fee, setFee] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const handleConvert = async () => {
    const data = await convertCurrency({ from, to});

    setResult(data.rate*amount);
    setRate(data.rate);
    setFee(data.fee);
  };

  const handleLock = async () => {
    await lockRate({ from, to });
    setToastMessage("Rate locked for 30 min");

    setTimeout(() => {
      setToastMessage("");
    }, 2000);
  };


  return (
    <>
      <div className={styles.card}>
        <h3>Currency Converter</h3>

        <label className={styles.label}>You send</label>
        <div className={styles.row}>
          <input type="number" value={amount} onChange={(e) => setAmount(+e.target.value)} />
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            {currencies.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <label>Recipient gets</label>
        <div className={styles.row}>
          <input value={result ?? ""} disabled />
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {currencies.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {rate && (
          <div className={styles.summary}>
            <p>Exchange rate: 1 {from} = {rate} {to}</p>
            <p>Fee: {fee} {from}</p>
            <p><strong>Total: {amount + fee} {from}</strong></p>
          </div>
        )}

        <div className={styles.actions}>
          <button className={styles.primary} onClick={handleConvert}>
            Convert Now
          </button>
          <button className={styles.button} onClick={handleLock}>🔒 Lock Rate</button>
        </div>

      </div>
      {toastMessage && <Toast message={toastMessage} />}
    </>
  );
};

export default CurrencyConverterCard;
