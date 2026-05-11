import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function CreateTaskPage() {
    const { addTask } = useTasks();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "",
        dueDate: "",
        assignedTo: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = () => {
        addTask(formData);

        alert("Görev oluşturuldu!");

        setFormData({
            title: "",
            description: "",
            priority: "",
            dueDate: "",
            assignedTo: "",
        });
    };

    return (
        <div>
            <h1 style={{ fontSize: "32px", marginBottom: "30px" }}>
                Create Task
            </h1>

            <form
                style={{
                    background: "white",
                    padding: "25px",
                    borderRadius: "12px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    maxWidth: "600px",
                }}
            >
                <input
                    name="title"
                    placeholder="Task title"
                    value={formData.title}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <textarea
                    name="description"
                    placeholder="Task description"
                    rows="5"
                    value={formData.description}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    style={inputStyle}
                >
                    <option value="">Select priority</option>
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                </select>

                <input
                    name="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <input
                    name="assignedTo"
                    placeholder="Assigned employee"
                    value={formData.assignedTo}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <button
                    type="button"
                    onClick={handleSubmit}
                    style={{
                        padding: "12px",
                        background: "#111827",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Create Task
                </button>
            </form>
        </div>
    );
}

const inputStyle = {
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "16px",
};

export default CreateTaskPage;