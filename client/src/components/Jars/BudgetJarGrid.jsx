import BudgetJarCard from "./BudgetJarCard";
import styles from "./BudgetJarGrid.module.css";

const BudgetJarGrid = ({ jars, month,onEdit }) => {
  // Convert object → array
  const jarEntries = jars
    ? Object.entries(jars)
    : [];

  if (jarEntries.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No budgets added for this month.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {jarEntries.map(([category, data]) => (
        <BudgetJarCard
          key={category}
          name={category.replaceAll("_", " ")}
          saved={data.spent}
          goal={data.limit}
          month={month}
          onEdit={() =>
            onEdit({
              id: data.id,
              category,
              saved: data.spent,
              goal: data.limit,
              month,
            })
          }
        />
      ))}
    </div>
  );
};

export default BudgetJarGrid;
