import  { CellCard } from "./CellCard";

import "../../styles/monitoring/CellGrid.css"

export function CellGrid({ cells, selectedCell, onSelect }) {
  return (
    <div className="cell-grid">
      {cells.map((cell) => (
        <CellCard
          key={cell.id}
          cell={cell}
          onSelect={onSelect}
          isSelected={selectedCell.id === cell.id}
        />
      ))}
    </div>
  );
}

