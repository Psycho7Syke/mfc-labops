import { ExperimentFilters } from "./ExperimentFilters";
import { ExperimentTable } from "./ExperimentTable";
import "../../styles/experiments/ExperimentList.css"

export function ExperimentList({ 
  experiments,
  searchTerm,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus,
  onEdit,
  onDelete
 }) {
  return (
    <section className="experiment-list">
      <div className="experiment-list-header">
        <h3>All Experiments</h3>
        <span>{experiments.length} experiments</span>
      </div>

      <ExperimentFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
      />
      
      <ExperimentTable 
        experiments={experiments}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </section>
  );
}

