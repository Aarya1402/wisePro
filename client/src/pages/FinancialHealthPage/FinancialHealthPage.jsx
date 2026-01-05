import { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import Spinner from "../../components/Spinner/Spinner";
import {
  getFinancialScore,
  recalculateFinancialScore,
} from "../../api/aiScore.api";

import ScoreCard from "../../components/FinancialHealth/ScoreCard";
import ScoreBreakdown from "../../components/FinancialHealth/ScoreBreakdown";
import InsightsList from "../../components/FinancialHealth/InsightsList";
import RecommendationsList from "../../components/FinancialHealth/RecommendationsList";

import styles from "./FinancialHealthPage.module.css";

export default function FinancialHealthPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recalculating, setRecalculating] = useState(false);

  const loadScore = async () => {
    try {
      setLoading(true);
      const res = await getFinancialScore();
      console.log(res);
      setData(res);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadScore();
  }, []);

  const handleRecalculate = async () => {
    try {
      setRecalculating(true);
      const res = await recalculateFinancialScore();
      console.log("hey");
      setData(res);
    } finally {
      setRecalculating(false);
    }
  };

  if (loading) return <Spinner />;

  if (!data) {
    return (
      <DashboardLayout header="AI Financial Health">
        <div className={styles.empty}>
          <h3>No financial data available</h3>
          <p>Link accounts and add budgets to generate your AI score.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout header="AI Financial Health">
      <div className={styles.container}>
        <ScoreCard
          score={data.score}
          summary={data.summary}
          lastUpdated={data.generatedAt}
          onRecalculate={handleRecalculate}
          loading={recalculating}
        />

        <ScoreBreakdown breakdown={data.aiResponse.factorBreakdown} />
        <h3>Your strengths</h3>
        <InsightsList insights={data.strengths} />
<h3>Your weaknesses</h3>
        <InsightsList insights={data.weaknesses} />

        <RecommendationsList recommendations={data.recommendations} />
      </div>
    </DashboardLayout>
  );
}
