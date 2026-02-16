import { formatCurrency } from '../../../utils/formatCurrency';
import SectionHeader from '../../common/SectionHeader';
import BalanceCard from './BalanceCard';
import styles from './BalancesSection.module.css';

const BalancesSection = ({ balancesByCurrency, totalBalance }) => (
  <div className={styles.container}>
    <SectionHeader
      title="Your Balances"
      subtitle={`Total Balance: ${formatCurrency(totalBalance, 'USD')}`}
    />
    <div className={styles.cards}>
      {balancesByCurrency.map((b) => (
        <BalanceCard key={b.currency} data={b} />
      ))}
    </div>
  </div>
);
export default BalancesSection;
