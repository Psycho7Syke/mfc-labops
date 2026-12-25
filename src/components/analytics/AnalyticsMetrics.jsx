import { MetricCard } from "../common/MetricCard";

import "../../styles/analytics/AnalyticsMetrics.css";

export function AnalyticsMetrics() {
  return (
    <div className="analytics-metrics">
      <MetricCard
        title="Experiments Analyzed"
        value="04"
        unit=""
        description="Total demo experiments"
      />
      <MetricCard
        title="Average Voltage"
        value="0.29"
        unit="V"
        description="Across all demo experiments"
      />
      <MetricCard
        title="Average Current"
        value="75.5"
        unit="µA"
        description="Across all demo experiments"
      />
      <MetricCard
        title="Average Power"
        value="21.90"
        unit="µW"
        description="Calculated from individual readings"
      />
    </div>
  );
}

