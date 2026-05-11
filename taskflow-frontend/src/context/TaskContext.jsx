import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    getTasks,
    createTask,
    deleteTaskApi,
    updateTaskStatusApi,
} from "../api/taskApi";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState([]);

    // Backend'den görevleri çek
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
        } catch (error) {
            console.error("Görevler alınamadı:", error);
        }
    };

    // Yeni görev oluştur
    const addTask = async (newTask) => {
        try {
            const createdTask = await createTask({
                ...newTask,
                status: "PENDING",
            });

            setTasks((prevTasks) => [createdTask, ...prevTasks]);
        } catch (error) {
            console.error("Görev oluşturulamadı:", error);
        }
    };

    // Status güncelle
    const updateTaskStatus = async (taskId, newStatus) => {
        try {
            const updatedTask = await updateTaskStatusApi(
                taskId,
                newStatus
            );

            setTasks((prevTasks) =>
                prevTasks.map((task) =>
                    task.id === taskId ? updatedTask : task
                )
            );
        } catch (error) {
            console.error("Status güncellenemedi:", error);
        }
    };

    // Görev sil
    const deleteTask = async (taskId) => {
        try {
            await deleteTaskApi(taskId);

            setTasks((prevTasks) =>
                prevTasks.filter((task) => task.id !== taskId)
            );
        } catch (error) {
            console.error("Görev silinemedi:", error);
        }
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                updateTaskStatus,
                deleteTask,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}