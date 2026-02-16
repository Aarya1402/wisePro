import { useEffect, useState } from 'react';

import { convertWithLock, getRate, lockRate } from '../../api/exchange.api';
import DashboardLayout from '../../components/common/DashboardLayout';
import Toast from '../../components/common/Toast';
import AutoConvertCard from '../../components/Convert/AutoConvertCard';
import ConverterCard from '../../components/Convert/ConverterCard';
import FeeCalculator from '../../components/Convert/FeeCalculator';
import MidMarketBox from '../../components/Convert/MidMarketBox';
import RateAlertsCard from '../../components/Convert/RateAlertsCard';
import RateHistory from '../../components/Convert/RateHistory';
import styles from './ConvertPage.module.css';

const ConvertPage = () => {
  // Draft (inputs)
  const [draftAmount, setDraftAmount] = useState(1000);
  const [draftFrom, setDraftFrom] = useState('USD');
  const [draftTo, setDraftTo] = useState('INR');

  // Applied (conversion)
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');

  const [rate, setRate] = useState(0);
  const [lockId, setLockId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const fee = 4;

  // 🔹 Define before useEffect
  const fetchRate = async (from, to) => {
    const data = await getRate(from, to);
    setRate(data.rate);
  };

  // Fetch rate only when draft currency changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRate(draftFrom, draftTo);
    setLockId(null); // 🔥 invalidate old lock
  }, [draftFrom, draftTo]);

  // Apply draft → applied
  const handleConvertNow = async () => {
    setAmount(draftAmount);
    setFrom(draftFrom);
    setTo(draftTo);

    await fetchRate(draftFrom, draftTo); // 🔥 ensure rate matches applied
    setLockId(null); // 🔥 reset lock
  };

  const handleLock = async () => {
    const res = await lockRate(from, to, rate, amount);
    setLockId(res.lockId);
    setToastMessage('Rate locked for 30 minutes');
    setTimeout(() => setToastMessage(''), 2000);
  };

  const handleConvert = async () => {
    if (!lockId) return;
    await convertWithLock(lockId, amount);
  };

  return (
    <>
      <DashboardLayout header="Convert Currency">
        <div className={styles.grid}>
          <div className={styles.left}>
            <ConverterCard
              draftAmount={draftAmount}
              setDraftAmount={setDraftAmount}
              appliedAmount={amount}
              from={draftFrom}
              to={draftTo}
              setFrom={setDraftFrom}
              setTo={setDraftTo}
              rate={rate}
              fee={fee}
              onApply={handleConvertNow}
              onLock={handleLock}
              onConvert={handleConvert}
              lockId={lockId}
            />
          </div>

          <div className={styles.right}>
            <MidMarketBox />
            <FeeCalculator
              amount={amount}
              rate={rate}
              fee={fee}
              to={to}
              receive={(amount * rate).toFixed(2)}
            />
          </div>
        </div>
      </DashboardLayout>

      {toastMessage && <Toast message={toastMessage} />}
    </>
  );
};

export default ConvertPage;
