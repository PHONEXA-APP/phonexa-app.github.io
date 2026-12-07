import axios from 'axios';
import { getToken } from './tokenStorage';

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://backend-phonexa.onrender.com',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Adjunta el token (si existe) a cada petición
httpClient.interceptors.request.use(config => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default httpClient;
