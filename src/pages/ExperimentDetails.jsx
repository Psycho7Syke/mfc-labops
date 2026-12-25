import { useParams, useNavigate } from "react-router-dom";
import { useExperiments } from "../hooks/useExperiments";
import { PageHeader } from "../components/common/PageHeader";
import { Button } from "../components/common/Button";
import { StatusBadge } from "../components/common/StatusBadge";

import "../styles/experiments/ExperimentDetails.css";

export function ExperimentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { experiments } = useExperiments();

  const experiment = experiments.find((item) => item.id === id);

  if (!experiment) {
    return (
      <div className="experiment-details">
        <PageHeader
          title="Experiment not found"
          description={`No experiment was found with ID ${id}.`}
        >
          <Button
            text="Back to Experiments"
            onClick={() => navigate("/experiments")}
          />
        </PageHeader>
      </div>
    );
  }

  return (
    <div className="experiment-details">
      <PageHeader
        title={experiment.name}
        description={`Experiment ID: ${experiment.id}`}
      >
        <Button
          text="Back to Experiments"
          variant="secondary"
          onClick={() => navigate("/experiments")}
        />
      </PageHeader>

      <section className="experiment-details-card">
        <h3>Experiment Information</h3>

        <div className="experiment-details-grid">
          <div>
            <span>Experiment ID</span>
            <strong>{experiment.id}</strong>
          </div>
          <div>
            <span>Substrate</span>
            <strong>{experiment.substrate}</strong>
          </div>
          <div>
            <span>Number of Cells</span>
            <strong>{experiment.cells}</strong>
          </div>
          <div>
            <span>Start Date</span>
            <strong>{experiment.startDate}</strong>
          </div>
          <div>
            <span>Status</span>
            <StatusBadge status={experiment.status} />
          </div>
        </div>

        <div className="experiment-details-description">
          <span>Description</span>
          <p>{experiment.description || "No description provided."}</p>
        </div>
      </section>
    </div>
  );
}
