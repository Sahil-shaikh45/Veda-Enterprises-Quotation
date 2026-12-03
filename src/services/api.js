import axios from 'axios';

/**
 * Centralized Axios API instance for VEDA ENTERPRISES
 * Ready for future Spring Boot backend (VITE_API_URL=http://localhost:8081/api)
 */
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Request Interceptor (e.g. for Auth tokens if needed)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('veda_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor for centralized error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If backend is not running or network error, let service layer fallback to localStorage seamlessly
    return Promise.reject(error);
  }
);

export default api;
