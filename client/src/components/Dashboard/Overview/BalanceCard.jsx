import styles from "./BalanceCard.module.css";
import WalletIcon from '../../../icons/WalletIcon';
const BalanceCard = ({ data }) => {
  return (
    <div className={styles.card}>
      <div className={styles.amount}>
        {data.totalBalance.toFixed(2)}
      </div>
      <div className={styles.currency}>
        {data.currency}
      </div>
      <div className={styles.icon}>
    <WalletIcon />
  </div>
    </div>
  );
};

export default BalanceCard;
