import { useState } from "react";
import { addStock } from "../../api/investments.api";
import styles from "./AddStockModal.module.css";

export default function AddStockModal({ onClose, onAdded }) {
  const [form, setForm] = useState({
    name: "",
    symbol: "",
    exchange: "NASDAQ",
    currency: "USD",
    quantity: "",
    buyPrice: "",
    buyDate: "",
  });

  const submit = async () => {
    
    if (
      !form.name ||
      !form.symbol ||
      !form.quantity ||
      !form.buyPrice ||
      !form.buyDate
    ) {
      alert("Please fill all required fields");
      return;
    }

    const payload = {
      ...form,
      symbol: form.symbol.toUpperCase(),
      quantity: Number(form.quantity),
      buyPrice: Number(form.buyPrice),
      buyDate: new Date(form.buyDate).toISOString(),
    };

    const stock = await addStock(payload);
    onAdded(stock);
    onClose();
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>Add Stock</h3>

        <input
          type="text"
          placeholder="Company Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Stock Symbol (e.g. AAPL)"
          value={form.symbol}
          onChange={(e) => setForm({ ...form, symbol: e.target.value })}
        />

        <select
          value={form.exchange}
          onChange={(e) => setForm({ ...form, exchange: e.target.value })}
        >
          <option value="NASDAQ">NASDAQ</option>
          <option value="NYSE">NYSE</option>
          <option value="NSE">NSE</option>
        </select>

        <select
          value={form.currency}
          onChange={(e) => setForm({ ...form, currency: e.target.value })}
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
        </select>

        <input
          type="number"
          step="any"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        <input
          type="number"
          step="any"
          placeholder="Buy Price"
          value={form.buyPrice}
          onChange={(e) => setForm({ ...form, buyPrice: e.target.value })}
        />

        <input
          type="date"
          value={form.buyDate}
          onChange={(e) => setForm({ ...form, buyDate: e.target.value })}
        />

        <div className={styles.actions}>
          <button className={styles.primary} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.secondary} onClick={submit}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
;