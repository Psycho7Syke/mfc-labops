import { Zap, Activity } from "lucide-react";
import { StatusBadge } from "../common/StatusBadge";

import "../../styles/monitoring/CellCard.css"

export function CellCard({ cell, onSelect, isSelected }) {
  const power = cell.voltage * cell.current;

  return (
    <button
      className={`cell-card ${isSelected ? "cell-card-selected" : ""}`}
      onClick={() => onSelect(cell)}
    >
      <div className="cell-card-header">
        <h3>{cell.id}</h3>
        <StatusBadge status={cell.status} />
      </div>

      <div className="cell-card-metrics">
        <div className="cell-card-metric">
          <Zap size={16} />
          <div>
            <span>Voltage</span>
            <strong>{cell.voltage.toFixed(2)} V</strong>
          </div>
        </div>

        <div className="cell-card-metric">
          <Activity size={16} />
          <div>
            <span>Current</span>
            <strong>{cell.current} µA</strong>
          </div>
        </div>
      </div>

      <div className="cell-card-power">
        <span>Power</span>
        <strong>{power.toFixed(2)} µW</strong>
      </div>
    </button>
  );
}

