import axios from "axios";

const API_URL = "http://localhost:4000/api";

const axiosClient = axios.create({
    baseURL: API_URL, 
    //se antepone automaticamente a cada ruta relativa ej: /auth/login
    headers: {
        "Content-Type": "application/json", //le avisamos al backend que mandamos el json
    }
});

axiosClient.interceptors.request.use((config) => {
    //lo agregamos al header en el formato que espera el Backend
    //Authorization: Beader <token>
    const token = localStorage.getItem("token");
if (token)  {
    // lo agregamos al header en el formato que espera el backend:
    //Authorization: Beader <token>
    config.headers.Authorization = "Bearer " + token;

    }
    return config;
});

export default axiosClient;