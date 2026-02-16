import { useEffect, useState } from 'react';

import {
  fetchInvestmentSuggestions,
  refreshAllStocks,
} from '../../api/investments.api';
import DashboardLayout from '../../components/common/DashboardLayout';
import AddStockModal from '../../components/Investments/AddStockModal';
import InvestmentsHeader from '../../components/Investments/InvestmentsHeader';
import InvestmentSuggestionsModal from '../../components/Investments/InvestmentsSuggestionsModal';
import InvestmentsTable from '../../components/Investments/InvestmentsTable';
import StockDetailsModal from '../../components/Investments/StockDetailsModal';
import styles from './InvestmentsPage.module.css';

export default function InvestmentsPage() {
  const [stocks, setStocks] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleAISuggestions = async () => {
    setOpen(true);
    setLoading(true);
    setError(null);

    try {
      const res = await fetchInvestmentSuggestions();
      setData(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshAll = async () => {
    try {
      const res = await refreshAllStocks();
      setStocks(res);
    } catch (err) {
      console.error('Failed to refresh stocks', err);
    }
  };
  useEffect(() => {
    handleRefreshAll();
  }, []);

  if (loading) {
    return (
      <div className={styles.loaderWrapper}>
        <Spinner />
      </div>
    );
  }

  return (
    <>
      <DashboardLayout header="My Investments">
        <div className={styles.page}>
          <InvestmentsHeader
            onAdd={() => setShowAdd(true)}
            onRefreshAll={handleRefreshAll}
            onAISuggestions={handleAISuggestions}
          />

          <InvestmentsTable stocks={stocks} onSelect={setSelected} />
        </div>

        {showAdd && (
          <AddStockModal
            onClose={() => setShowAdd(false)}
            onAdded={(s) => setStocks((p) => [...p, s])}
          />
        )}

        {selected && (
          <StockDetailsModal
            stock={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </DashboardLayout>
      <InvestmentSuggestionsModal
        open={open}
        loading={loading}
        data={data}
        error={error}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
