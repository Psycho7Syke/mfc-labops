
import { useState } from "react";
import { Button } from "../common/Button";
import "../../styles/experiments/AddExperimentModal.css"

export function AddExperimentModal({ onClose, onAdd, experiment }) {
    const [formData, setFormData] = useState({
        name: experiment?.name || "",
        substrate: experiment?.substrate || "",
        cells: experiment?.cells || "",
        startDate: experiment?.startDate || "",
        status: experiment?.status || "Running",
        description: experiment?.description || ""
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        onAdd({
            ...formData,
            cells: Number(formData.cells)
        });

        onClose();
    }

    return (
        <div className="experiment-modal-overlay">
            <div className="experiment-modal">
                <div className="experiment-modal-header">
                    <h2>{experiment ? "Edit Experiment" : "Add Experiment"}</h2>
                    <button type="button" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="experiment-form-group">
                        <label>Experiment Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter experiment name"
                            required
                        />
                    </div>

                    <div className="experiment-form-group">
                        <label>Substrate</label>
                        <input
                            name="substrate"
                            value={formData.substrate}
                            onChange={handleChange}
                            placeholder="e.g. Onion Waste"
                            required
                        />
                    </div>

                    <div className="experiment-form-row">
                        <div className="experiment-form-group">
                            <label>Number of Cells</label>
                            <input
                                type="number"
                                name="cells"
                                value={formData.cells}
                                onChange={handleChange}
                                min="1"
                                required
                            />
                        </div>

                        <div className="experiment-form-group">
                            <label>Start Date</label>
                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="experiment-form-group">
                        <label>Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Running">Running</option>
                            <option value="Paused">Paused</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    <div className="experiment-form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the experiment"
                            rows="3"
                        />
                    </div>

                    <div className="experiment-form-actions">
                        <Button
                            text="Cancel"
                            variant="secondary"
                            onClick={onClose}
                        />
                        <Button
                            text={experiment ? "Update Experiment" : "Save Experiment"}
                            type="submit"
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}

