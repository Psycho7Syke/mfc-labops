import { MetricCard } from "../common/MetricCard";
import { dashboardMetrics } from "../../data/dashboardData";
import "../../styles/dashboard/DashboardMetrics.css";

export function DashboardMetrics() {
  return (
    <div className="dashboard-metrics">
      {dashboardMetrics.map((metric) => (
        <MetricCard
          key={metric.title}
          title={metric.title}
          value={metric.value}
          unit={metric.unit}
          description={metric.description}
        />
      ))}
    </div>
  );
}


