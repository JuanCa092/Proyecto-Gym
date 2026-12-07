/**
 * Se crea una istancia configuarda de axios para hablar con el Backend
 * (node/Express) en cez de escribir la url completa
 * Cada petición la dejamos configurada una sola vez aquí
 */

<<<<<<< HEAD
//Librería para hacer peticiones HTTP (GET POST)
import axios from "axios";

/**
 * url base del backend en un proyecto real, esto vendría de una variable
 * de entorno de vite (import.meta.env VITE_API_URL),
 * pero la vamos a deja fija apuntado al backend
*/
const API_URL = "http://localhost:4000/api";
//axios.create genera una instancia propia distinta del axios global
//configuración ya lista para usar en toda la aplicación

const axiosClient = axios.create({
    baseURL: API_URL, 
    //se antepone automaticamente a cada ruta relativa ej: /auth/login
    headers: {
        "Content-Type": "application/json", //le avisamos al backend que mandamos el json
    }
});

/**
 * Interceptor de peticiones se ejecuta antes de enviar cada petición
 * Aquí aprovechamos para agregar automaticamente el token JWT guardado
 * en localStortage (si existe) al heade
 * Authorization para no tener que repetirlo en cada llamada.
 */
axiosClient.interceptors.request.use((config) => {
    //lo agregamos al header en el formato que espera el Backend
    //Authorization: Beader <token>
    const token = localStorage.getItem("token");
if (token)  {
    // lo agregamos al header en el formato que espera el backend:
    //Authorization: Beader <token>
    config.headers.Authorization = "Bearer " + token;

=======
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
>>>>>>> 91e818deba04f2d5dc51508bbd700db716661172
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//Exportamos la instancia ya configurada para usarla en tofa la app
export default axiosClient;