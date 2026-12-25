import { VoltageChart } from "./Chart/VoltageChart";
import { CurrentChart } from "./Chart/CurrentChart";
import '../../styles/dashboard/DashboardCharts.css';


export function DashboardCharts() {
  return (
    <div className="dashboard-charts">
      <VoltageChart />
      <CurrentChart />
    </div>
  );
}

