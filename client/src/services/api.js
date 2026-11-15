import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Interceptor tự động gắn JWT Token vào mọi Request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('classroom_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
