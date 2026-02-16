import styles from './AccountDetailsCard.module.css';
import AccountField from './AccountField';
import BankDetailsBox from './BankDetailsBox';

const AccountDetailsCard = ({ account }) => {
  if (!account) return null;

  return (
    <div className={styles.card}>
      <h3>{account.name} Account</h3>
      <p className={styles.sub}>
        Use these details to receive {account.balances.iso_currency_code}{' '}
        payments via SEPA
      </p>

      <AccountField
        label="Account Name"
        value={account.official_name || account.name}
      />
      <AccountField label="IBAN" value="BE68 5390 0754 7034" copy />
      <AccountField label="BIC/SWIFT" value="TRWIBEB1XXX" copy />
      <AccountField label="Current Balance" value={account.balances.current} />
      <BankDetailsBox account={account} />
    </div>
  );
};

export default AccountDetailsCard;
