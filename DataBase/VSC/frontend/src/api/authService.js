/**
 * Concreta las llamadas a las api relacionadas con autenticación
 * los componentes (por ejejmplo loginpage) no lo llamana axios
 * directamente llaman a estas funciones que son más fáciles de leer
 * y de utilizar 
 */

// Instancia de Axios ya configurada con la URL del backend y el token
import axiosClient from "./axiosClient";

// El backend responde con { token, usuario } o Axios lanza un error.
export async function iniciarSesion(email, password) {
    const { data } = await axiosClient.post("/auth/login", { email, password });
    return data;
}

// Devuelve los datos del usuario asociado al token guardado.
export async function obtenerPerfil() {
    const { data } = await axiosClient.get("/auth/perfil");
    return data;
}