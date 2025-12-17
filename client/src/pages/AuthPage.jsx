import styles from "./AuthPage.module.css";
import AuthCard from "../components/AuthCard/AuthCard";

const AuthPage = () => {
  return (
    <div className={styles.container}>
      <AuthCard />
    </div>
  );
};

export default AuthPage;
