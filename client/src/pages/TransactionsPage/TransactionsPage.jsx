import { useEffect, useMemo, useState } from "react";
import { fetchTransactions } from "../../api/plaid.api";
import Spinner from "../../components/Spinner/Spinner";
import DashboardLayout from "../../components/common/DashboardLayout";
import TransactionsHeader from "../../components/Transactions/TransactionsHeader";
import TransactionsContainer from "../../components/Transactions/TransactionsContainer";
import { normalizePlaidTransactions } from "../../utils/normalizeTransactions";
import styles from "./TransactionsPage.module.css"
const PAGE_SIZE = 50;

const TransactionsPage = () => {
  const [allTx, setAllTx] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const plaidData = await fetchTransactions("2024-01-01", "2024-12-31");
      const normalized = normalizePlaidTransactions(plaidData);
      // console.log("Raw Transactions Data:", plaidData);
      setAllTx(normalized);
      // console.log("Normalized Transactions:", normalized);
      setLoading(false);
    };
    load();
  }, []);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return allTx.slice(start, start + PAGE_SIZE);
  }, [allTx, page]);

  if (loading) return <Spinner />;

  return (
    <>
      {loading && <div className={styles.loaderWrapper}>
        <Spinner />
      </div>}
      {!loading &&
        <DashboardLayout header="Transactions">
          <TransactionsHeader />
          <TransactionsContainer
            transactions={paginated}
            page={page}
            total={allTx.length}
            onPageChange={setPage}
          />
        </DashboardLayout>}</>
  );
};

export default TransactionsPage;
