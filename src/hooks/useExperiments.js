import { useContext } from "react";
import { ExperimentsContext } from "../context/experimentsContext";

export function useExperiments() {
  const context = useContext(ExperimentsContext);

  if (!context) {
    throw new Error("useExperiments must be used within ExperimentsProvider");
  }

  return context;
}
