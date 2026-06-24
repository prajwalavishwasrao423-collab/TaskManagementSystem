import API from "../api/axios";

export const getTasks = async () => {
    const response = await API.get("tasks/");
    return response.data;
};

export const createTask = async (task) => {
    const response = await API.post("tasks/", task);
    return response.data;
};

export const updateTask = async (id, task) => {
    const response = await API.put(`tasks/${id}/`, task);
    return response.data;
};

export const deleteTask = async (id) => {
    return API.delete(`tasks/${id}/`);
};