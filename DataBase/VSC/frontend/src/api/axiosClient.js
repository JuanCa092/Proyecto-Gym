import axios from 'axios';

/**
 * Se crea una istancia configuarda de axios para hablar con el Backend
 * (node/Express) en cez de escribir la url completa
 * Cada petición la dejamos configurada una sola vez aquí
 */

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Adjunta el token almacenado antes de enviar cada petición
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('gymlocator_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//Exportamos la instancia ya configurada para usarla en tofa la app
export default axiosClient;