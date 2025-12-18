import { useState } from "react";
import styles from "./AuthCard.module.css";
import Tabs from "../Tabs/Tabs";
import LoginForm from "../LoginForm/LoginForm";
import SignupForm from "../SignupForm/SignupForm";

const AuthCard = ({
  onSignupSuccess,
  onLoginSuccess,
  onLoginMfaRequired,
}) => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className={styles.card}>
      <div className={styles.logo}>W</div>
      <h2>Welcome to WisePro</h2>
      <p className={styles.subtitle}>
        Sign in to manage your international transfers
      </p>

      <Tabs activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "login" ? (
        <LoginForm
          onSuccess={onLoginSuccess}
          onMfaRequired={onLoginMfaRequired}
        />
      ) : (
        <SignupForm onSignupSuccess={onSignupSuccess} />
      )}
    </div>
  );
};

export default AuthCard;

