import { StatusBadge } from "../common/StatusBadge";
import { recentExperiments } from "../../data/dashboardData";
import "../../styles/dashboard/RecentExperiments.css";
import "../../styles/experiments/ExperimentTable.css";


export function RecentExperiments() {
  return (
    <section className="dashboard-section">
      <div className="dashboard-section-header">
        <h3>Recent Experiments</h3>
        <span>Latest activity</span>
      </div>

      <div className="experiment-table-wrapper">
        <table className="experiment-table">
          <thead>
            <tr>
              <th>Experiment ID</th>
              <th>Experiment Name</th>
              <th>Start Date</th>
              <th>Cells</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentExperiments.map((experiment) => (
              <tr key={experiment.id}>
                <td>{experiment.id}</td>
                <td>{experiment.name}</td>
                <td>{experiment.date}</td>
                <td>{experiment.cells}</td>
                <td>
                  <StatusBadge status={experiment.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

