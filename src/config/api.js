import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject({
      status: null,
      message: "Request configuration failed",
      originalError: error,
    });
  },
);

api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      const errorMessage =
        data?.message || data?.error || "Something went wrong";
      return Promise.reject({
        status,
        message: errorMessage,
        data: data || null,
      });
    }

    if (error.request) {
      return Promise.reject({
        status: null,
        message: "Network error. Please check your connection.",
        data: null,
      });
    }

    return Promise.reject({
      status: null,
      message: error.message || "Unexpected error occurred",
      data: null,
    });
  },
);

export default api;
