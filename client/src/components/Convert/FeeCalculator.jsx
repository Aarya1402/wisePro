import SideCard from "./SideCard";
import styles from "./FeeCalculator.module.css";

const FeeCalculator = ({ amount, fee, rate, receive, from, to }) => {
  return (
    <SideCard title="Fee Calculator">
      <div className={styles.container}>
        <div className={styles.row}>
          <span>Amount to convert</span>
          <span className={styles.value}>
            {amount} {from}
          </span>
        </div>

        <div className={styles.row}>
          <span>Our fee</span>
          <span className={styles.fee}>
            {fee} {from}
          </span>
        </div>

        <div className={styles.row}>
          <span>Exchange rate</span>
          <span className={styles.value}>{rate}</span>
        </div>

        <hr className={styles.divider} />

        <div className={styles.totalRow}>
          <span>You&apos;ll receive</span>
          <span>
            {receive} {to}
          </span>
        </div>
      </div>
    </SideCard>
  );
};

export default FeeCalculator;
