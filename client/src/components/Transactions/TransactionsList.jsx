import { useState } from "react";
import TransactionRow from "./TransactionRow";
import TransactionDetailsModal from "./TransactionDetailsModal";
import styles from "./TransactionsList.module.css";

const TransactionsList = ({ transactions, currency,rates }) => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className={styles.list}>
        {transactions.map((tx, index) => (
          <TransactionRow
            key={`${tx.transaction_id}-${index}`}
            transaction={tx}
            onClick={() => setSelected(tx)}
            selectedCurrency={currency}
            rates={rates}
          />
        ))}

      </div>

      {selected && (
        <TransactionDetailsModal
          transaction={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
};

export default TransactionsList;
