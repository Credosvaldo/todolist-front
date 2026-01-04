import axios from "axios";

console.log("ENV Variables:", {
  VITE_BACKEND_API_URL: import.meta.env.VITE_BACKEND_API_URL,
  ALL_ENV: import.meta.env,
});

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
