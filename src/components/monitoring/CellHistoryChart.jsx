
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

import "../../styles/monitoring/CellHistoryChart.css"

export function CellHistoryChart({ readings }) {
  return (
    <section className="cell-history-chart">
      <div className="cell-history-chart-header">
        <h3>Cell Performance History</h3>
        <span>Voltage and current readings</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={readings}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="time" />
          <YAxis yAxisId="voltage" unit=" V" />
          <YAxis
            yAxisId="current"
            orientation="right"
            unit=" µA"
          />

          <Tooltip />
          <Legend />

          <Line
            yAxisId="voltage"
            type="monotone"
            dataKey="voltage"
            name="Voltage"
            stroke="#3569a8"
            strokeWidth={2}
          />

          <Line
            yAxisId="current"
            type="monotone"
            dataKey="current"
            name="Current"
            stroke="#27966b"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}

