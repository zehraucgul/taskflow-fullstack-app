import axios from "axios";

const API_URL = "http://localhost:8080/api/tasks";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
    };
};

export const getTasks = async () => {
    const response = await axios.get(API_URL, {
        headers: getAuthHeaders(),
    });

    return response.data;
};

export const createTask = async (task) => {
    const response = await axios.post(API_URL, task, {
        headers: getAuthHeaders(),
    });

    return response.data;
};

export const deleteTaskApi = async (id) => {
    await axios.delete(`${API_URL}/${id}`, {
        headers: getAuthHeaders(),
    });
};

export const updateTaskStatusApi = async (id, status) => {
    const response = await axios.patch(
        `${API_URL}/${id}/status?status=${status}`,
        null,
        {
            headers: getAuthHeaders(),
        }
    );

    return response.data;
};