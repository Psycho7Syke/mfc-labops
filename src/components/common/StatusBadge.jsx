import "../../styles/common/StatusBadge.css";

export function StatusBadge({ status }) {
  const statusClass = status.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={`status-badge status-${statusClass}`}>
      <div className="status-badge-text">{status}</div>
    </div>
  );
}

