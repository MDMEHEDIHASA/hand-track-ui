import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const trackingAPI = {
  start: () => api.post('/api/start'),
  stop: () => api.post('/api/stop'),
  setMode: (mode) => api.post('/api/mode', { mode }),
  getConfig: () => api.get('/api/config'),
  getModelInfo: () => api.get('/api/model/info'),
  healthCheck: () => api.get('/api/health')
};

export const recordingAPI = {
  start: () => api.post('/api/recording/start'),
  stop: () => api.post('/api/recording/stop')
};

export default api;