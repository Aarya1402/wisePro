import { useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import CurrencyConverterCard from "../../components/Convert/CurrencyConverterCard";
import AutoConvertCard from "../../components/Convert/AutoConvertCard";
import RateAlertsCard from "../../components/Convert/RateAlertsCard";
import MidMarketInfo from "../../components/Convert/MidMarketInfo";
import FeeCalculator from "../../components/Convert/FeeCalculator";
import RateHistoryPlaceholder from "../../components/Convert/RateHistoryPlaceholder";
import styles from "./ConvertPage.module.css";

const ConvertPage = () => {
  return (
    <DashboardLayout header="Convert Currency">
      <div className={styles.layout}>
        <div className={styles.left}>
          <CurrencyConverterCard />
          <RateHistoryPlaceholder />
        </div>

        <div className={styles.right}>
          <AutoConvertCard />
          <RateAlertsCard />
          <MidMarketInfo />
          <FeeCalculator />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ConvertPage;
