import { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import InvestmentsHeader from "../../components/Investments/InvestmentsHeader";
import InvestmentsTable from "../../components/Investments/InvestmentsTable";
import AddStockModal from "../../components/Investments/AddStockModal";
import StockDetailsModal from "../../components/Investments/StockDetailsModal";
import { refreshAllStocks } from "../../api/investments.api";
import styles from "./InvestmentsPage.module.css";

export default function InvestmentsPage() {
  const [stocks, setStocks] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleRefreshAll = async () => {
    try {
      const res = await refreshAllStocks();
      setStocks(res);
    } catch (err) {
      console.error("Failed to refresh stocks", err);
    }
  };
  useEffect(() => {
    handleRefreshAll();
  }, [stocks]);
  return (
    <DashboardLayout header="My Investments">
      <div className={styles.page}>
        <InvestmentsHeader
          onAdd={() => setShowAdd(true)}
          onRefreshAll={handleRefreshAll}
        />

        <InvestmentsTable
          stocks={stocks}
          onSelect={setSelected}
        />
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
  );
}
