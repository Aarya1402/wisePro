import { useState } from 'react';

import Button from '../Button/Button';
import OtpInput from '../OtpInput/OtpInput';
import styles from './OtpVerificationCard.module.css';

const OtpVerificationCard = ({ onVerify, error }) => {
  const [otp, setOtp] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length === 6 && onVerify) {
      onVerify(otp);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Enter OTP</h3>
      <p>Please enter the 6-digit OTP sent to your email.</p>

      <OtpInput value={otp} onChange={setOtp} />

      {error && <p className={styles.error}>{error}</p>}

      <Button text="Verify OTP" onClick={handleSubmit} />
    </form>
  );
};

export default OtpVerificationCard;
