import "../../styles/monitoring/SelectedCellDetails.css"

export function SelectedCellDetails({ cell }) {
  const power = cell.voltage * cell.current;

  return (
    <section className="monitoring-selected-cell">
      <div className="monitoring-selected-cell-header">
        <h3>Selected Cell: {cell.id}</h3>
        <span>{cell.status}</span>
      </div>

      <div className="monitoring-selected-cell-metrics">
        <div>
          <span>Voltage</span>
          <strong>{cell.voltage.toFixed(2)} V</strong>
        </div>

        <div>
          <span>Current</span>
          <strong>{cell.current} µA</strong>
        </div>

        <div>
          <span>Signed Power</span>
          <strong>{power.toFixed(2)} µW</strong>
        </div>
      </div>
    </section>
  );
}

