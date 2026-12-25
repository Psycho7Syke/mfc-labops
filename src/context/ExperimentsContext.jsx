import { useCallback, useMemo, useState } from "react";
import { initialExperiments } from "../data/experimentsData";
import { ExperimentsContext } from "./experimentsContext";

export function ExperimentsProvider({ children }) {
  const [experiments, setExperiments] = useState(initialExperiments);

  const addExperiment = useCallback((newExperiment) => {
    setExperiments((currentExperiments) => {
      const nextId = Math.max(
        0,
        ...currentExperiments.map((experiment) =>
          Number(experiment.id.split("-")[1]) || 0
        )
      ) + 1;

      return [
        ...currentExperiments,
        {
          ...newExperiment,
          id: `EXP-${String(nextId).padStart(3, "0")}`,
        },
      ];
    });
  }, []);

  const updateExperiment = useCallback((id, updatedExperiment) => {
    setExperiments((currentExperiments) =>
      currentExperiments.map((experiment) =>
        experiment.id === id
          ? { ...updatedExperiment, id }
          : experiment
      )
    );
  }, []);

  const deleteExperiment = useCallback((id) => {
    setExperiments((currentExperiments) =>
      currentExperiments.filter((experiment) => experiment.id !== id)
    );
  }, []);

  const value = useMemo(
    () => ({ experiments, addExperiment, updateExperiment, deleteExperiment }),
    [experiments, addExperiment, updateExperiment, deleteExperiment]
  );

  return (
    <ExperimentsContext.Provider value={value}>
      {children}
    </ExperimentsContext.Provider>
  );
}

