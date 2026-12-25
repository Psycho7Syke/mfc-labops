import { AnalyticsHeader } from "../components/analytics/AnalyticsHeader";
import { AnalyticsMetrics } from "../components/analytics/AnalyticsMetrics";
import { ExperimentComparisonChart } from "../components/analytics/ExperimentComparisonChart";
import { PerformanceTrendChart } from "../components/analytics/PerformanceTrendChart";

import "../styles/analytics/Analytics.css";

export function Analytics() {
  return (
    <div className="analytics">
      <AnalyticsHeader />
      <AnalyticsMetrics />
      <ExperimentComparisonChart />
      <PerformanceTrendChart />
    </div>
  );
}

