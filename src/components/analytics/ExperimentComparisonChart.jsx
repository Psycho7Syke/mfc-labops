import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

import { experimentComparison } from "../../data/analyticsData";

import "../../styles/analytics/Chart.css";

export function ExperimentComparisonChart() {
  return (
    <div className="analytics-chart">
      <div className="analytics-chart-header">
        <h3>Experiment Power Comparison</h3>
        <span>Output power across different substrates (demo data)</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart 
          data={experimentComparison}
          margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 11 }}
            interval={0}
          />
          <YAxis
            unit = "µW"
            tick={{ fontSize: 11}}
          />
          <Tooltip 
            formatter={(value) => [`${value} µW`, "Power"]}
          />
          <Bar 
            dataKey="power"
            fill="var(--primary)"
            name="Power (µW)"
            maxBarSize={55}
            radius={[10, 10, 0, 0]}  
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

