import styles from "./Tabs.module.css";

const Tabs = ({ activeTab, onChange }) => {
  return (
    <div className={styles.tabs}>
      <button
        className={activeTab === "login" ? styles.active : ""}
        onClick={() => onChange("login")}
      >
        Login
      </button>
      <button
        className={activeTab === "signup" ? styles.active : ""}
        onClick={() => onChange("signup")}
      >
        Sign Up
      </button>
    </div>
  );
};

export default Tabs;
