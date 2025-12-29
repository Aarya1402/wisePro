import styles from "./BankDetailsBox.module.css";

const BankDetailsBox = ({account}) => {
  return (
    <div className={styles.box}>
      <strong>Bank Details</strong>
      <p>Bank Name<br />Wise Europe SA</p>
      <p>
        Bank Address<br />
        Rue du Trône 100, 3rd floor, Brussels, 1050, Belgium
      </p>
    </div>
  );
};

export default BankDetailsBox;
