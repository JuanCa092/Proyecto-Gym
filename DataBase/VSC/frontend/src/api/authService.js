import axiosClient from "./axiosClient";

export async function iniciarSesion(email, password) {
    const respuesta = await axiosClient.post ('/auth/login', { email, password});
    return respuesta.data;
}

export async function obtenerPerfil() {
    const respuesta = await axiosClient.get('/auth/perfil');
    return respuesta.data;
}