import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:10000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export default axiosInstance;