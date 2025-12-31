import { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import ConverterCard from "../../components/Convert/ConverterCard";
import AutoConvertCard from "../../components/Convert/AutoConvertCard";
import RateAlertsCard from "../../components/Convert/RateAlertsCard";
import MidMarketBox from "../../components/Convert/MidMarketBox";
import FeeCalculator from "../../components/Convert/FeeCalculator";
import RateHistory from "../../components/Convert/RateHistory";
import Toast from "../../components/common/Toast";
import styles from "./ConvertPage.module.css";

import {
  getRate,
  lockRate,
  convertWithLock,
} from "../../api/exchange.api";

const ConvertPage = () => {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rate, setRate] = useState(0);
  const fee = 4;
  const [lockId, setLockId] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    fetchRate();
  }, [from, to]);

  const fetchRate = async () => {
    const data = await getRate(from, to);
    setRate(data.rate);

  };

  const handleLock = async () => {
    console.log(from,to,rate,amount);
    const res = await lockRate(from, to, rate,amount);
    setLockId(res.lockId);
    setToastMessage("Rate locked for 30 minutes")
    setTimeout(() => setToastMessage(""), 2000);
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
            amount={amount}
            setAmount={setAmount}
            from={from}
            to={to}
            setFrom={setFrom}
            setTo={setTo}
            rate={rate}
            fee={fee}
            onConvert={handleConvert}
            onLock={handleLock}
          />

          {/* <RateHistory /> */}
        </div>

        <div className={styles.right}>
          {/* <AutoConvertCard />
          <RateAlertsCard /> */}
          <MidMarketBox />
          <FeeCalculator
            amount={amount}
            rate={rate}
            fee={fee}
            to={to}
            receive={(rate*amount).toFixed(2)}
          />
        </div>
      </div>
    </DashboardLayout>
    {toastMessage && <Toast message={toastMessage} />}
    </>
  );
};

export default ConvertPage;
