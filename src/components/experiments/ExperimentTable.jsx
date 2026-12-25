import { Link } from "react-router-dom";

import { StatusBadge } from "../common/StatusBadge";
import { ExperimentActions } from "./ExperimentActions";

import "../../styles/experiments/ExperimentTable.css"

export function ExperimentTable({ experiments, onEdit, onDelete }) {
  return (
    <div className="experiment-table-wrapper">
      <table className="experiment-table">
        <thead>
          <tr>
            <th>Experiment ID</th>
            <th>Experiment Name</th>
            <th>Substrate</th>
            <th>Cells</th>
            <th>Start Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {experiments.map((experiment) => (
            <tr key={experiment.id}>
              <td>{experiment.id}</td>
              <td>
                <Link
                  to={`/experiments/${experiment.id}`}
                  className="experiment-table-link"
                >
                  {experiment.name}
                </Link>
              </td>
              <td>{experiment.substrate}</td>
              <td>{experiment.cells}</td>
              <td>{experiment.startDate}</td>
              <td><StatusBadge status={experiment.status} /></td>
              <td>
                <ExperimentActions
                  onEdit={() => onEdit(experiment)}
                  onDelete={() => onDelete(experiment.id)}
                />
              </td>
            </tr>
          ))}

          {experiments.length === 0 && (
            <tr>
              <td colSpan={7}>No experiments found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

