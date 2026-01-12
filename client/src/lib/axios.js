import axios from "axios";
import { BASIC_URL } from "../config/api";

// Shared Axios instance with base URL and JSON headers
export const apiClient = axios.create({
  baseURL: BASIC_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Inject Authorization header when token is available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


