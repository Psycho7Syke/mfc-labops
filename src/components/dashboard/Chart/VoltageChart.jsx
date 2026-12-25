
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { voltageReadings } from "../../../data/dashboardData";

import '../../../styles/dashboard/Charts.css';

export function VoltageChart() {
  return (
    <div className="dashboard-chart">
      <h3 className="dashboard-chart-title">Voltage Trend</h3>
      <p className="dashboard-chart-description">
        Total stack voltage over time
      </p>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={voltageReadings}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis unit=" V" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="voltage"
            stroke="#eb7231"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

