import { useEffect, useState } from "react";
import Spinner from "../../components/Spinner/Spinner";
import DashboardLayout from "../../components/common/DashboardLayout";
import WelcomeHeader from "../../components/Dashboard/Overview/WelcomeHeader";
import BalancesSection from "../../components/Dashboard/Overview/BalancesSection";
import StatsSection from "../../components/Dashboard/Stats/StatsSection";
import QuickActions from "../../components/Dashboard/Actions/QuickActions";
import RecentTransactions from "../../components/Dashboard/Transactions/RecentTransactions";
import { BASIC_URL } from "../../config/api";
import { useNavigate } from "react-router-dom";
import styles from "./DashboardPage.module.css"

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const fetchDashboard = async () => {
    setLoading(true);
    const res = await fetch(`${BASIC_URL}/api/dashboard`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboard();

    const handler = () => {
      navigate("/dashboard");
      fetchDashboard();
    };

    // 👂 Listen for sidebar event
    window.addEventListener("dashboard:refresh", handler);

    return () => {
      window.removeEventListener("dashboard:refresh", handler);
    };
  }, []);

  if (loading) return <Spinner />;

  return (
    <>

      {loading && <div className={styles.loaderWrapper}>
        <Spinner />
      </div>}
      {!loading &&
        <DashboardLayout header="Dashboard">
          <WelcomeHeader user={data.user} />
          <BalancesSection
            balancesByCurrency={data.totalBalanceByCurrency}
            totalBalance={data.totalBalance}
          />


          <StatsSection stats={data.moneyStats} />

          <QuickActions />

          <RecentTransactions
            transactions={data.recentTransactions}
          />
        </DashboardLayout>
      }
    </>
  );
};

export default DashboardPage;
