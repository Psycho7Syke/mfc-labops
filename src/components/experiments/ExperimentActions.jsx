
import { Pencil, Trash2 } from "lucide-react";
import "../../styles/experiments/ExperimentActions.css"

export function ExperimentActions({ onEdit, onDelete }) {
  return (
    <div className="experiment-actions">
      <button
        type="button"
        className="experiment-actions-edit"
        onClick={onEdit}
        aria-label="Edit experiment"
      >
        <Pencil size={16} />
         Edit
      </button>

      <button
        type="button"
        className="experiment-actions-delete"
        onClick={onDelete}
        aria-label="Delete experiment"
      >
        <Trash2 size={16} />
        Delete
      </button>
    </div>
  );
}

