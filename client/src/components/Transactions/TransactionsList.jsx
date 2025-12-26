import { useState } from "react";
import TransactionRow from "./TransactionRow";
import TransactionDetailsModal from "./TransactionDetailsModal";
import styles from "./TransactionsList.module.css";

const TransactionsList = ({ transactions }) => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className={styles.list}>
        {transactions.map(tx => (
          <TransactionRow
            key={tx.transaction_id}
            transaction={tx}
            onClick={() => setSelected(tx)}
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
