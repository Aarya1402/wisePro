import BudgetJarCard from "./BudgetJarCard";
import styles from "./BudgetJarGrid.module.css";

const BudgetJarGrid = () => {
  const month = "September 2025";

  return (
    <div className={styles.grid}>
      <BudgetJarCard
        name="Food"
        saved={320}
        goal={500}
        month={month}
        color="#3b82f6"
      />
      <BudgetJarCard
        name="Transport"
        saved={180}
        goal={300}
        month={month}
        color="#a855f7"
      />
      <BudgetJarCard
        name="Shopping"
        saved={250}
        goal={600}
        month={month}
        color="#22c55e"
      />
    </div>
  );
};

export default BudgetJarGrid;
