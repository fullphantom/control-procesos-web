import api from "../api/axios";

export const getProcesses = async (params = {}) => {
    const response = await api.get("/processes/", {
        params,
    });

    return response.data;
};

export const getProcess = async (id) => {
    const response = await api.get(`/processes/${id}`);

    return response.data;
};

export const createProcess = async (data) => {
    const response = await api.post("/processes/", data);

    return response.data;
};

export const updateProcess = async (id, data) => {
    const response = await api.put(`/processes/${id}`, data);

    return response.data;
};

export const deleteProcess = async (id) => {
    const response = await api.delete(`/processes/${id}`);

    return response.data;
};