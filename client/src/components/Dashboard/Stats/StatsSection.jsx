import StatCard from "./StatCard";
import styles from "./StatsSection.module.css";
const StatsSection = ({ stats }) => (
  <div className={styles.stats}>
    {stats.map(stat => (
      <StatCard key={stat.label} {...stat} />
    ))}
    
  </div>
);
export default StatsSection;