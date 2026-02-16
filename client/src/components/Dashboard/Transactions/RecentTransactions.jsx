import SectionHeader from '../../common/SectionHeader';
import TransactionRow from './TransactionRow';

const RecentTransactions = ({ transactions }) => (
  <>
    <SectionHeader
      title="Recent Transactions"
      subtitle="Your latest money transfers"
    />
    {transactions.map((tx) => (
      <TransactionRow key={tx.id} transaction={tx} />
    ))}
  </>
);
export default RecentTransactions;
