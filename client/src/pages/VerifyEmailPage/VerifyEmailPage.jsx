import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import OtpVerificationCard from '../../components/OtpVerificationCard/OtpVerificationCard';
import { apiClient } from '../../lib/axios';
import styles from './VerifyEmailPage.module.css';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState('loading'); // loading | mfa | error
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [otpError, setOtpError] = useState('');

  const userId = searchParams.get('user');
  const hasVerifiedRef = useRef(false);

  useEffect(() => {
    if (!userId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('error');
      setError('Invalid verification link.');
      return;
    }

    // Prevent double-calling in React StrictMode (effects run twice in dev)
    if (hasVerifiedRef.current) {
      return;
    }
    hasVerifiedRef.current = true;

    const verifyEmail = async () => {
      try {
        const response = await apiClient.get('/api/auth/verify-email', {
          params: { user: userId },
          validateStatus: () => true,
        });
        const result = response.data;

        if (response.status < 200 || response.status >= 300) {
          setStatus('error');
          setError(result.message || 'Email verification failed.');
          return;
        }

        if (result.mfaRequired) {
          setEmail(result.email);
          setStatus('mfa');
        } else if (result.token) {
          localStorage.setItem('token', result.token);
          navigate('/dashboard', { replace: true });
        } else {
          setStatus('error');
          setError('Unexpected server response.');
        }
      } catch (err) {
        setStatus('error');
        setError('Something went wrong. Please try again.', err);
      }
    };

    verifyEmail();
  }, [userId, navigate]);

  const handleVerifyOtp = async (otp) => {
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
    } catch (err) {
      setOtpError('Something went wrong. Please try again.', err);
    }
  };

  if (status === 'loading') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h3>Verifying your email...</h3>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h3>Verification failed</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3>Email verified</h3>
        <p>
          We have sent a One-Time Password (OTP) to <strong>{email}</strong>.
          <br />
          Please enter it below to complete your login.
        </p>

        <OtpVerificationCard onVerify={handleVerifyOtp} error={otpError} />
      </div>
    </div>
  );
};

export default VerifyEmailPage;
