import "../../styles/experiments/ExperimentFilters.css"


export function ExperimentFilters({
  searchTerm,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus
}) {
  return (
    <div className="experiment-filters">
      <input
        type="text"
        className="experiment-filters-search"
        placeholder="Search by name or ID..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <select
        className="experiment-filters-status"
        value={selectedStatus}
        onChange={(event) => setSelectedStatus(event.target.value)}
      >
        <option value="All">All Statuses</option>
        <option value="Running">Running</option>
        <option value="Completed">Completed</option>
        <option value="Paused">Paused</option>
      </select>
    </div>
  );
}

