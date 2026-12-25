import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { PageHeader } from "../components/common/PageHeader";
import { Button } from "../components/common/Button";
import { ExperimentList } from "../components/experiments/ExperimentList";
import { AddExperimentModal } from "../components/experiments/AddExperimentModal";
import { useExperiments } from "../hooks/useExperiments";

import "../styles/experiments/Experiments.css";

export function Experiments() {
  const { experiments, addExperiment, updateExperiment, deleteExperiment } =
    useExperiments();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [editingExperiment, setEditingExperiment] = useState(null);
  const location = useLocation();
  const [showModal, setShowModal] = useState(
    Boolean(location.state?.openAddExperiment)
  );
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.openAddExperiment) {
      navigate("/experiments", { replace: true, state: null });
    }
  }, [location.state, navigate]);

  function handleDeleteExperiment(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this experiment?"
    );

    if (confirmed) deleteExperiment(id);
  }

  const filteredExperiments = experiments.filter((experiment) => {
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      experiment.name.toLowerCase().includes(search) ||
      experiment.id.toLowerCase().includes(search);
    const matchesStatus =
      selectedStatus === "All" || experiment.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  function handleSaveExperiment(experimentData) {
    if (editingExperiment) {
      updateExperiment(editingExperiment.id, experimentData);
      setEditingExperiment(null);
    } else {
      addExperiment(experimentData);
    }
  }

  return (
    <div className="experiments">
      <PageHeader
        title="Experiments"
        description="Create, manage and monitor your MFC experiments."
      >
        <Button text="Add Experiment" onClick={() => setShowModal(true)} />
      </PageHeader>

      <ExperimentList
        experiments={filteredExperiments}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        onEdit={setEditingExperiment}
        onDelete={handleDeleteExperiment}
      />

      {(showModal || editingExperiment) && (
        <AddExperimentModal
          experiment={editingExperiment}
          onClose={() => {
            setShowModal(false);
            setEditingExperiment(null);
          }}
          onAdd={handleSaveExperiment}
        />
      )}
    </div>
  );
}
