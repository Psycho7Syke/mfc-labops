import { StatusBadge } from "../common/StatusBadge";
import { cellReadings } from "../../data/dashboardData";
import '../../styles/dashboard/CellOverview.css';

export function CellOverview() {
  return (
    <section className="dashboard-section">
      <div className="dashboard-section-header">
        <h3>Cell Overview</h3>
        <span>8 MFC cells</span>
      </div>

      <div className="cell-table-wrapper">
        <table className="cell-table">
          <thead>
            <tr>
              <th>Cell ID</th>
              <th>Voltage</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {cellReadings.map((cell) => (
              <tr key={cell.id}>
                <td>{cell.id}</td>
                <td className="cell-table-voltage">{cell.voltage.toFixed(2)} V</td>
                <td className="cell-table-status">
                  <StatusBadge status={cell.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

