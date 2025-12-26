import styles from "./TopHeader.module.css";

const TopHeader = ({title}) => {
  return (
    <header className={styles.header}>
      <strong>{title}</strong>
    
    </header>
  );
};

export default TopHeader;
