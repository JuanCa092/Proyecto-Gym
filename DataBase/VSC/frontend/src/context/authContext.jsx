import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { iniciarSesion } from "../api/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children, demoUser = null }) {
    
    const [usuario, setUsuario] = useState(demoUser);

    const [cargando, setCargando] = useState(!demoUser);

    
    useEffect(() => {
        if (demoUser) return;

        const usuarioGuardado = localStorage.getItem('usuario');
        const tokenGuardado = localStorage.getItem('token');
    
    
        if (usuarioGuardado && tokenGuardado) {
            setUsuario(JSON.parse(usuarioGuardado));
        }

        setCargando(false);
    }, [demoUser]);

    async function login(email, password) {
        
        const { token, usuario: UsuarioRecibido } = await iniciarSesion(email, password);
        
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', JSON.stringify (UsuarioRecibido))

        setUsuario(UsuarioRecibido)
    }

    function logout() {
        if (!demoUser) {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
        }
        setUsuario(demoUser);
    }

const value = useMemo(() => ({
    usuario,
    cargando,
    estaAutenticado: !!usuario,
    login,
    logout,}),
    [usuario, cargando, login, logout]
);

        return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    //lee el valor actual del contexto (usuario, cargando, login, logout)
    const contexto = useContext(AuthContext);
    //si alguien usa useAuth fuera de <AuthProvider> contexto seria null:
    ///avisamos con un error claro en vez de fallar mas adelante en forma confusa
    if (!contexto) {
        throw new Error('useAuth debe usarse dentro de <AuthProvider>');
    }
    return contexto;
}