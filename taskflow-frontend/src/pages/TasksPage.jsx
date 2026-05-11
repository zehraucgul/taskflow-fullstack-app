import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TasksPage() {
    const { tasks, updateTaskStatus, deleteTask } = useTasks();

    const [searchTerm, setSearchTerm] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("ALL");

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesPriority =
            priorityFilter === "ALL" || task.priority === priorityFilter;

        return matchesSearch && matchesPriority;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case "COMPLETED":
                return "bg-green-100 text-green-700";
            case "IN_PROGRESS":
                return "bg-blue-100 text-blue-700";
            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case "HIGH":
                return "text-red-500";
            case "MEDIUM":
                return "text-yellow-500";
            default:
                return "text-green-500";
        }
    };

    const handleDelete = (taskId) => {
        const confirmed = window.confirm("Bu görevi silmek istediğine emin misin?");

        if (confirmed) {
            deleteTask(taskId);
        }
    };

    return (
        <div>
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-gray-800">Tasks</h1>
                <p className="text-gray-500 mt-2">
                    Manage and track all company tasks.
                </p>
            </div>

            <div className="mb-6 flex flex-col md:flex-row gap-4">
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full md:w-96 bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="w-full md:w-52 bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="ALL">All Priorities</option>
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                </select>
            </div>

            <div className="flex flex-col gap-6">
                {filteredTasks.map((task) => (
                    <div
                        key={task.id}
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex justify-between items-start gap-6">
                            <div className="flex-1">
                                <h2 className="text-2xl font-semibold text-gray-800">
                                    {task.title}
                                </h2>

                                <p className="text-gray-500 mt-3">{task.description}</p>

                                <div className="flex gap-6 mt-5 text-sm">
                                    <span>
                                        <strong>Assigned:</strong> {task.assignedTo}
                                    </span>

                                    <span>
                                        <strong>Due:</strong> {task.dueDate}
                                    </span>

                                    <span className={`font-semibold ${getPriorityColor(task.priority)}`}>
                                        {task.priority}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-4">
                                <span
                                    className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                                        task.status
                                    )}`}
                                >
                                    {task.status}
                                </span>

                                <select
                                    value={task.status}
                                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="PENDING">PENDING</option>
                                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                                    <option value="COMPLETED">COMPLETED</option>
                                </select>

                                <button
                                    onClick={() => handleDelete(task.id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredTasks.length === 0 && (
                    <div className="bg-white rounded-2xl p-8 text-center text-gray-500 shadow-md">
                        No tasks found.
                    </div>
                )}
            </div>
        </div>
    );
}

export default TasksPage;