import styles from './SideCard.module.css';

const SideCard = ({ title, subtitle, children }) => {
  return (
    <div className={styles.card}>
      {title && <h4 className={styles.title}>{title}</h4>}
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {children}
    </div>
  );
};

export default SideCard;
