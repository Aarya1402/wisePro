import { useEffect, useState } from 'react';

import { getStockHistory } from '../../api/investments.api';
import styles from './StockDetailsModal.module.css';
import StockHistoryChart from './StockHistoryChart';

export default function StockDetailsModal({ stock, onClose }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getStockHistory(stock.id).then(setHistory);
  }, [stock.id]);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>
          {stock.name} ({stock.symbol})
        </h3>
        <StockHistoryChart data={history} />
      </div>
    </div>
  );
}
