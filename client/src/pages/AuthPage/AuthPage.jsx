import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import AuthCard from '../../components/AuthCard/AuthCard';
import EmailSentCard from '../../components/EmailSentCard/EmailSentCard';
import OtpVerificationCard from '../../components/OtpVerificationCard/OtpVerificationCard';
import { apiClient } from '../../lib/axios';
import styles from './AuthPage.module.css';

const AuthPage = () => {
  const [step, setStep] = useState('login');
  const [email, setEmail] = useState('');
  const [otpError, setOtpError] = useState('');
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(containerRef.current.children, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  // Called from SignupForm
  const handleSignupSuccess = (userEmail) => {
    setEmail(userEmail);
    setStep('emailSent');
  };

  const handleLoginSuccess = (token) => {
    localStorage.setItem('token', token);
    navigate('/dashboard', { replace: true });
  };

  const handleLoginMfaRequired = (userEmail) => {
    setEmail(userEmail);
    setStep('otp');
  };

  const handleOtpVerify = async (otp) => {
    try {
      setOtpError('');

      const response = await apiClient.post(
        '/api/auth/verify-mfa',
        { email, otp },
        { validateStatus: () => true }
      );

      const result = response.data;

      if (response.status < 200 || response.status >= 300) {
        setOtpError(result.message || 'Invalid or expired OTP');
        return;
      }

      if (result.token) {
        localStorage.setItem('token', result.token);
        navigate('/dashboard', { replace: true });
      }
    } catch (_error) {
      setOtpError('Something went wrong. Please try again.', _error);
    }
  };

  return (
    <div className={styles.container} ref={containerRef}>
      {(step === 'login' || step === 'signup') && (
        <AuthCard
          onSignupSuccess={handleSignupSuccess}
          onLoginSuccess={handleLoginSuccess}
          onLoginMfaRequired={handleLoginMfaRequired}
        />
      )}

      {step === 'emailSent' && <EmailSentCard email={email} />}
      {step === 'otp' && (
        <OtpVerificationCard onVerify={handleOtpVerify} error={otpError} />
      )}
    </div>
  );
};

export default AuthPage;
