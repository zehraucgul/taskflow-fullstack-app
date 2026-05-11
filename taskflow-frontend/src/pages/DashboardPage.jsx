import { useTasks } from "../context/TaskContext";

function DashboardPage() {
    const { tasks } = useTasks();

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(
        (task) => task.status === "COMPLETED"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "IN_PROGRESS"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "PENDING"
    ).length;

    const cards = [
        {
            title: "Total Tasks",
            value: totalTasks,
            color: "bg-blue-500",
        },
        {
            title: "Completed",
            value: completedTasks,
            color: "bg-green-500",
        },
        {
            title: "In Progress",
            value: inProgressTasks,
            color: "bg-yellow-500",
        },
        {
            title: "Pending",
            value: pendingTasks,
            color: "bg-red-500",
        },
    ];

    return (
        <div>
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-gray-800">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Welcome to TaskFlow management system.
                </p>
            </div>

            <div className="grid grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
                    >
                        <div
                            className={`w-14 h-14 rounded-xl ${card.color} mb-5`}
                        ></div>

                        <h3 className="text-gray-500 text-lg">
                            {card.title}
                        </h3>

                        <p className="text-4xl font-bold mt-3 text-gray-800">
                            {card.value}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DashboardPage;