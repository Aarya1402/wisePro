import { useEffect, useState } from "react";
import Spinner from "../../components/Spinner/Spinner";
import DashboardLayout from "../../components/common/DashboardLayout";
import WelcomeHeader from "../../components/Dashboard/Overview/WelcomeHeader";
import BalancesSection from "../../components/Dashboard/Overview/BalancesSection";
import StatsSection from "../../components/Dashboard/Stats/StatsSection";
import RecentTransactions from "../../components/Dashboard/Transactions/RecentTransactions";
import { BASIC_URL } from "../../config/api";
import { useNavigate } from "react-router-dom";
import styles from "./DashboardPage.module.css";

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASIC_URL}/api/dashboard`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        setData(null);
        return;
      }

      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();

    const handler = () => {
      navigate("/dashboard");
      fetchDashboard();
    };

    window.addEventListener("dashboard:refresh", handler);
    return () => {
      window.removeEventListener("dashboard:refresh", handler);
    };
  }, []);

  if (loading) {
    return (
      <div className={styles.loaderWrapper}>
        <Spinner />
      </div>
    );
  }

  const isEmptyDashboard =
    !data ||
    !data.totalBalanceByCurrency ||
    Object.keys(data.totalBalanceByCurrency).length === 0 ||
    !Array.isArray(data.recentTransactions);

  return (
    <DashboardLayout header="Dashboard">
      <WelcomeHeader user={data?.user} />

      {isEmptyDashboard ? (
        <div className={styles.emptyState}>
          <h2>Link accounts to get the dashboard</h2>
          <p>
            Connect your bank accounts to view balances,
            transactions, and insights.
          </p>
        </div>
      ) : (
        <>
          <BalancesSection
            balancesByCurrency={data.totalBalanceByCurrency}
            totalBalance={data.totalBalance ?? 0}
          />

          <StatsSection
            stats={data.moneyStats ?? { income: 0, expense: 0, savings: 0 }}
          />

          <RecentTransactions
            transactions={data.recentTransactions ?? []}
          />
        </>
      )}
    </DashboardLayout>
  );
};

export default DashboardPage;
