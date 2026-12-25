import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { DashboardMetrics }  from "../components/dashboard/DashboardMetrics";
import { DashboardCharts } from "../components/dashboard/DashboardCharts";
import { CellOverview } from "../components/dashboard/CellOverview";
import { RecentExperiments } from "../components/dashboard/RecentExperiments";
import "../styles/dashboard/Dashboard.css";

export function Dashboard() {
  return (
    <div className="dashboard">
      <DashboardHeader />
      <DashboardMetrics />
      <DashboardCharts />
      <CellOverview />
      <RecentExperiments />
    </div>
  );
}

