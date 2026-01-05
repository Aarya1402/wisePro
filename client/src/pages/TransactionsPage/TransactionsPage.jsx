import { useEffect, useState } from "react";
import Spinner from "../../components/Spinner/Spinner";
import DashboardLayout from "../../components/common/DashboardLayout";
import TransactionsContainer from "../../components/Transactions/TransactionsContainer";
import { fetchTransactions, fetchFilteredTransactions } from "../../api/plaid.api";

const PAGE_SIZE = 10;

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // 🔍 FILTER STATE (MOVED HERE)
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("");
  const [minAmount, setMinAmount] = useState();
  const [maxAmount, setMaxAmount] = useState();


  const load = async (searchQuery) => {
    setLoading(true);
    try {
      const res = await fetchFilteredTransactions({
        startDate: "2025-10-01",
        endDate: "2026-01-04",
        page,
        pageSize: PAGE_SIZE,
        search: searchQuery,
        category,
        minAmount,
        maxAmount,
        status
      });

      setTransactions(res.transactions);
      setTotal(res.meta.total);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const plaidData = await fetchTransactions(
          "2025-10-01",
          "2026-01-04",
          page,
          PAGE_SIZE
        );

        setTransactions(plaidData.transactions);
        setTotal(plaidData.meta.total);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page]);

  if (loading) return <Spinner />;

  return (
    <DashboardLayout header="Transactions">
      <TransactionsContainer
        transactions={transactions}
        page={page}
        total={total}
        onPageChange={setPage}
        onSearchInputChange={setSearchInput}
        searchInput={searchInput}

        status={status}
        onStatusChange={setStatus}
        category={category}
        onCategoryChange={setCategory}
        onSearchSubmit={async () => {
          setPage(1);  // reset pagination
          const trimmedSearchQuery = searchInput.trim();  // store the trimmed value in a local variable
          await setSearchQuery(trimmedSearchQuery);  // update state
          load(trimmedSearchQuery);  // pass the updated query directly to load
        }}
      />
    </DashboardLayout>
  );
};

export default TransactionsPage;
