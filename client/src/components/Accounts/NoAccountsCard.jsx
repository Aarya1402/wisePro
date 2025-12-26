import styles from "./AccountDetailsCard.module.css";

const NoAccountsCard = () => {
  return (
    <div className={styles.card}>
      <h3>No accounts linked</h3>
      <p className={styles.sub}>
        You haven’t linked any bank accounts yet.
      </p>

      <div
        style={{
          height: 160,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-secondary)",
          fontSize: 14,
        }}
      >
        Link a bank account to view account details
      </div>
    </div>
  );
};

export default NoAccountsCard;
