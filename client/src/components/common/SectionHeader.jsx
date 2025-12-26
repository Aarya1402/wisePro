import styles from "./SectionHeader.module.css";

const SectionHeader = ({ title, subtitle }) => {
  return (
    <div className={styles.header}>
      <div className={styles.title}>{title}</div>
      {subtitle && (
        <div className={styles.subtitle}>{subtitle}</div>
      )}
    </div>
  );
};

export default SectionHeader;
