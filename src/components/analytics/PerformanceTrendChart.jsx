import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

import { performanceTrend } from "../../data/analyticsData";

import "../../styles/analytics/Chart.css";

export function PerformanceTrendChart() {
  return (
    <div className="analytics-chart">
      <div className="analytics-chart-header">
        <h3>Performance Trend</h3>
        <span>Voltage and current variation over seven days (demo data)</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart 
          data={performanceTrend}
          margin={{ top: 20, right: 20, left: 20, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="day" 
            tick={{ fontSize: 11 }}
          />
          <YAxis 
            yAxisId="voltage"
            orientation="right"
            unit=" µA"
            tick={{ fontSize: 11 }}
          />
          <Tooltip 
             formatter={(value, name) => [
              `${value} ${name === "Voltage" ? "V" : "µA"}`,
              name
            ]}
          />
          <Legend />
          <Line
            yAxisId="voltage"
            type="monotone"
            dataKey="voltage"
            stroke="#3569a8"
            name="Voltage (V)"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
          <Line
            yAxisId="current"
            type="monotone"
            dataKey="current"
            stroke="#27966b"
            name="Current (µA)"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

