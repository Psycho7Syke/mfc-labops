import "../../styles/common/MetricCard.css";

export function MetricCard({ title, value, unit, description }) {
  return (
    <div className="metric-card">
      <p className="metric-card-title">{title}</p>
      <h2 className="metric-card-value">
        {value} <span>{unit}</span>
      </h2>
      <p className="metric-card-description">{description}</p>
    </div>
  );
}

