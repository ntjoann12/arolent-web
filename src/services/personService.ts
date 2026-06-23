import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5183/api"
});

export const getPersons = async () => {
    const response = await api.get("/personas");

    return response.data;
};