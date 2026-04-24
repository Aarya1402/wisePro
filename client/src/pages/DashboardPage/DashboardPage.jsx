import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import DashboardLayout from '../../components/common/DashboardLayout';
import BalancesSection from '../../components/Dashboard/Overview/BalancesSection';
import WelcomeHeader from '../../components/Dashboard/Overview/WelcomeHeader';
import StatsSection from '../../components/Dashboard/Stats/StatsSection';
import RecentTransactions from '../../components/Dashboard/Transactions/RecentTransactions';
import Spinner from '../../components/Spinner/Spinner';
import { apiClient } from '../../lib/axios';
import styles from './DashboardPage.module.css';

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const contentRef = useRef(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/api/dashboard');
      setData(res.data);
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
      navigate('/dashboard');
      fetchDashboard();
    };

    window.addEventListener('dashboard:refresh', handler);
    return () => {
      window.removeEventListener('dashboard:refresh', handler);
    };
  }, [navigate]);

  useGSAP(() => {
    if (!loading && data) {
      gsap.from('.animate-section', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      });
    }
  }, [loading, data]);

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
      <div ref={contentRef}>
        <div className="animate-section">
          <WelcomeHeader user={data?.user} />
        </div>

        {isEmptyDashboard ? (
          <div className={`${styles.emptyState} animate-section`}>
            <h2>Link accounts to get the dashboard</h2>
            <p>
              Connect your bank accounts to view balances, transactions, and
              insights.
            </p>
          </div>
        ) : (
          <>
            <div className="animate-section">
              <BalancesSection
                balancesByCurrency={data.totalBalanceByCurrency}
                totalBalance={data.totalBalance ?? 0}
              />
            </div>

            <div className="animate-section">
              <StatsSection
                stats={data.moneyStats ?? { income: 0, expense: 0, savings: 0 }}
              />
            </div>

            <div className="animate-section">
              <RecentTransactions
                transactions={data.recentTransactions ?? []}
              />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
