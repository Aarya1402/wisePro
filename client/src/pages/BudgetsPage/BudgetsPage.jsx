import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import {
  createBudget,
  fetchBudgetSummary,
  updateBudget,
} from '../../api/budgets.api';
import DashboardLayout from '../../components/common/DashboardLayout';
import BudgetJarGrid from '../../components/Jars/BudgetJarGrid';
import BudgetsOverview from '../../components/Jars/BudgetsOverview';
import CreateJarModal from '../../components/Jars/CreateJarModal';
import EditJarModal from '../../components/Jars/EditJarModal';
import MonthSelector from '../../components/Jars/MonthSelector';
import Spinner from '../../components/Spinner/Spinner';
import styles from './BudgetsPage.module.css';

const BudgetsPage = () => {
  const [month, setMonth] = useState('2026-04');
  const [openCreate, setOpenCreate] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const [jars, setJars] = useState([]);
  const [overview, setOverview] = useState(null);
  const [editJar, setEditJar] = useState(null);
  const pageRef = useRef(null);

  const handleCreateJar = async (data) => {
    try {
      setLoading(true);

      await createBudget({
        category: data.category,
        month: data.month,
        limit: data.goal, // 🔑 map goal → limit
      });

      // refresh jars after successful save
      await fetchBudgetSummary(data.month);

      setOpenCreate(false);
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
      await fetchBudgetsForMonth(month);
    }
  };
  const fetchBudgetsForMonth = async (month) => {
    setLoading(true);
    try {
      const data = await fetchBudgetSummary(month);

      setOverview(data.overview);
      setJars(data.jars);
    } catch (err) {
      console.error(err);
      setJars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgetsForMonth(month);
  }, [month]);

  useGSAP(() => {
    if (!loading) {
      gsap.from('.animate-budget-item', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
      });
    }
  }, [loading]);

  const handleEditJar = (jar) => {
    setEditJar(jar);
  };

  const handleUpdateJar = async (updated) => {
    setLoading(true);
    try {
      await updateBudget({
        id: updated.id,
        saved: updated.saved,
        limit: updated.goal,
      });

      setEditJar(null);

      await fetchBudgetsForMonth(month);
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && (
        <div className={styles.loaderWrapper}>
          <Spinner />
        </div>
      )}
      {!loading && (
        <DashboardLayout header="Jars">
          <div className={styles.page} ref={pageRef}>
            <div className={`${styles.header} animate-budget-item`}>
              <div>
                <h1>Budgets</h1>
                <p>Track and manage your monthly spending goals</p>
              </div>

              <div className={styles.actions}>
                <MonthSelector value={month} onChange={setMonth} />
                <button
                  className={styles.createBtn}
                  onClick={() => setOpenCreate(true)}
                >
                  + Create Jar
                </button>
              </div>
            </div>

            <div className="animate-budget-item">
              <BudgetsOverview overview={overview} month={month} />
            </div>
            <div className="animate-budget-item">
              <BudgetJarGrid jars={jars} month={month} onEdit={handleEditJar} />
            </div>

            <CreateJarModal
              open={openCreate}
              onClose={() => setOpenCreate(false)}
              onCreate={handleCreateJar}
            />
            <EditJarModal
              open={!!editJar}
              jar={editJar}
              onClose={() => setEditJar(null)}
              onSave={handleUpdateJar}
            />
          </div>
        </DashboardLayout>
      )}
    </>
  );
};

export default BudgetsPage;
