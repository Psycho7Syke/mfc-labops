import { useState } from "react";

import { MonitoringHeader } from "../components/monitoring/MonitoringHeader";
import { CellGrid } from "../components/monitoring/CellGrid";
import { CellHistoryChart } from "../components/monitoring/CellHistoryChart";
import { SelectedCellDetails } from "../components/monitoring/SelectedCellDetails";

import { initialCellData, cellHistory } from "../data/monitoringData";

import "../styles/monitoring/Monitoring.css";

export function Monitoring() {
  const [selectedCell, setSelectedCell] = useState(initialCellData[0]);

  return (
    <div className="monitoring">
      <MonitoringHeader />

      <CellGrid
        cells={initialCellData}
        selectedCell={selectedCell}
        onSelect={setSelectedCell}
      />

      <SelectedCellDetails cell={selectedCell} />

      <CellHistoryChart readings={cellHistory} />
    </div>
  );
}

