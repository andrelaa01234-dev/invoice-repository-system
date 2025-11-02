// src/api/axiosClient.ts
import axios from "axios";
import { LocalStorageService } from "../utils/localStorage";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

// Create a pre-configured Axios instance
const axiosClient = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically inject token in every request
axiosClient.interceptors.request.use(
  (config) => {
    const token = LocalStorageService.getItem<string>("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle global response errors
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Something went wrong";
    console.error("❌ API Error:", message);
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
