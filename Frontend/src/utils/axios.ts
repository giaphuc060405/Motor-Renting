import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/v1",
    timeout: 10000,
});

export const setAuthToken = (token: string | null) => {
    if (token) {
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        return;
    }

    delete api.defaults.headers.common.Authorization;
};

export default api;