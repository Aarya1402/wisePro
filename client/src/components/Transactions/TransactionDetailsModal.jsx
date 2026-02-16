import styles from './TransactionDetailsModal.module.css';

const TransactionDetailsModal = ({ transaction, onClose }) => {
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>{transaction.name}</h3>

        <p>
          <strong>Merchant:</strong> {transaction.name}
        </p>
        <p>
          <strong>Category:</strong>{' '}
          {transaction.raw.personal_finance_category?.primary}
        </p>
        <p>
          <strong>Date:</strong> {transaction.date}
        </p>
        <p>
          <strong>Payment Channel:</strong> {transaction.raw.payment_channel}
        </p>
        <p>
          <strong>Location:</strong>{' '}
          {transaction.raw.location?.city || 'None'}{' '}
        </p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default TransactionDetailsModal;
