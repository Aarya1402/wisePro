import DashboardLayout from "../../components/common/DashboardLayout";
import BudgetsOverview from "../../components/Jars/BudgetsOverview";
import BudgetJarGrid from "../../components/Jars/BudgetJarGrid";
import MonthSelector from "../../components/Jars/MonthSelector";
import styles from "./BudgetsPage.module.css";
import { useState } from "react";

const BudgetsPage = () => {
  const [month, setMonth] = useState("2025-09");

  return (
    <DashboardLayout header="Jars">
      <div className={styles.page}>
        <div className={styles.header}>
          <div>
            <h1>Budgets</h1>
            <p>Track and manage your monthly spending goals</p>
          </div>

          <div className={styles.actions}>
            <MonthSelector value={month} onChange={setMonth} />
            <button className={styles.createBtn}>+ Create Jar</button>
          </div>
        </div>

        <BudgetsOverview month={month} />
        <BudgetJarGrid month={month} />
      </div>
    </DashboardLayout>
  );
};

export default BudgetsPage;
