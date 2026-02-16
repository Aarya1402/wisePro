import DashboardLayout from '../../components/common/DashboardLayout';
import TransactionsContainer from '../../components/Transactions/TransactionsContainer';

const TransactionsPage = () => {
  return (
    <DashboardLayout header="Transactions">
      <TransactionsContainer />
    </DashboardLayout>
  );
};

export default TransactionsPage;
