import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
    };
};

export const getUsers = async () => {
    const response = await axios.get(API_URL, {
        headers: getAuthHeaders(),
    });

    return response.data;
};