import styles from './BankDetailsBox.module.css';

const BankDetailsBox = ({ account }) => {
  return (
    <div className={styles.box}>
      <strong>Types</strong>
      <p>
        Type
        <br />
        {account.type}
      </p>
      <p>
        Subtype
        <br />
        {account.subtype}
      </p>
    </div>
  );
};

export default BankDetailsBox;
