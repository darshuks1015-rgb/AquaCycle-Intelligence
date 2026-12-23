import demoAdapter from "./demo";
import axios from "axios";

const api = axios.create({
    baseURL: "/api",
    ...(import.meta.env.MODE === "demo" ? {adapter:demoAdapter} : {}),
});

export default api;