
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { currentReadings } from "../../../data/dashboardData";

import '../../../styles/dashboard/Charts.css';

export function CurrentChart() {
  return (
    <div className="dashboard-chart">
      <h3 className="dashboard-chart-title">Current Trend</h3>
      <p className="dashboard-chart-description">
        Total stack current over time
      </p>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={currentReadings}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis unit=" µA" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="current"
            stroke="#27966b"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

