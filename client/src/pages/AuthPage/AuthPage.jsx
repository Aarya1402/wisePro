import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AuthPage.module.css";
import AuthCard from "../../components/AuthCard/AuthCard";
import EmailSentCard from "../../components/EmailSentCard/EmailSentCard";
import OtpVerificationCard from "../../components/OtpVerificationCard/OtpVerificationCard";
import { BASIC_URL } from "../../config/api";

const AuthPage = () => {
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  const [otpError, setOtpError] = useState("");
  const navigate = useNavigate();

  // Called from SignupForm
  const handleSignupSuccess = (userEmail) => {
    setEmail(userEmail);
    setStep("emailSent");
  };

  const handleLoginSuccess = (token) => {
    localStorage.setItem("token", token);
     navigate("/dashboard", { replace: true });
  };

  const handleLoginMfaRequired = (userEmail) => {
    setEmail(userEmail);
    setStep("otp");
  };

  const handleOtpVerify = async (otp) => {
    try {
      setOtpError("");

      const response = await fetch(`${BASIC_URL}/api/auth/verify-mfa`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
      });

      const result = await response.json();

      if (!response.ok) {
        setOtpError(result.message || "Invalid or expired OTP");
        return;
      }

      if (result.token) {
        localStorage.setItem("token", result.token);
        navigate("/dashboard", { replace: true });
      }
    } catch (error) {
      setOtpError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      { (step === "login" || step === "signup") && (
        <AuthCard
          onSignupSuccess={handleSignupSuccess}
          onLoginSuccess={handleLoginSuccess}
          onLoginMfaRequired={handleLoginMfaRequired}
        />
      )}

      {step === "emailSent" && <EmailSentCard email={email} />}
      {step === "otp" && (
        <OtpVerificationCard onVerify={handleOtpVerify} error={otpError} />
      )}
    </div>
  );
};

export default AuthPage;

