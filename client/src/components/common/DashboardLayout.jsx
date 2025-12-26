import Sidebar from "../Layout/Sidebar";
import TopHeader from "../Layout/TopHeader";
import styles from "./DashboardLayout.module.css";

const DashboardLayout = ({ children, header}) => {
  return (
    <div className={styles.layout}>
      <div className={styles.container}>

        <div className={styles.main}>
                    <TopHeader title={header} />
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </div>

  );
};

export default DashboardLayout;
