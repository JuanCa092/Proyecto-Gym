<<<<<<< HEAD
import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { iniciarSesion } from "../api/authService";
=======
import { createContext, useCallback, useContext, useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import { useGymData } from './GymDataContext';
>>>>>>> 91e818deba04f2d5dc51508bbd700db716661172

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const gym = useGymData();
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem('gymlocator_usuario');
    return guardado ? JSON.parse(guardado) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('gymlocator_token'));
  const [cargandoSesion, setCargandoSesion] = useState(true);

  const cerrarSesion = useCallback(() => {
    localStorage.removeItem('gymlocator_token');
    localStorage.removeItem('gymlocator_usuario');
    setToken(null);
    setUsuario(null);
  }, []);

  const actualizarPerfilActivo = useCallback((cambios) => {
    if (!usuario) return;
    const usuarioActualizado = { ...usuario, ...cambios };
    setUsuario(usuarioActualizado);
    localStorage.setItem('gymlocator_usuario', JSON.stringify(usuarioActualizado));
  }, [usuario]);

  useEffect(() => {
    const validarSesion = async () => {
      if (!token) {
        setCargandoSesion(false);
        return;
      }
      try {
        if (token.startsWith('mock-token-')) {
          const mockUsuario = gym.usuarios.find((item) => item.email === usuario?.email);
          if (mockUsuario) {
            setUsuario(mockUsuario);
            localStorage.setItem('gymlocator_usuario', JSON.stringify(mockUsuario));
          } else {
            cerrarSesion();
          }
          return;
        }
        const { data } = await axiosClient.get('/auth/perfil');
        if (data.ok) {
          setUsuario(data.usuario);
          localStorage.setItem('gymlocator_usuario', JSON.stringify(data.usuario));
        }
      } catch {
        // Si el servidor reinició o el token expiró, limpiamos sesión
        cerrarSesion();
      } finally {
        setCargandoSesion(false);
      }
    };

    validarSesion();
  }, [cerrarSesion, token]);

  const iniciarSesion = async (email, password) => {
    const emailNormalizado = email.trim().toLowerCase();
    const usuarioMock = gym.usuarios.find((item) => item.email?.toLowerCase() === emailNormalizado);
    if (usuarioMock?.password && usuarioMock.password === password) {
      if (usuarioMock.estado === 0) {
        throw { response: { data: { codigo: 'CUENTA_INACTIVA', mensaje: 'Tu cuenta se encuentra desactivada.' } } };
      }
      if (usuarioMock.bloqueado === 1) {
        throw { response: { data: { codigo: 'CUENTA_BLOQUEADA', mensaje: 'Tu cuenta se encuentra bloqueada.' } } };
      }
      const data = {
        ok: true,
        token: `mock-token-${usuarioMock.id_usuario}`,
        redirectTo: usuarioMock.rol === 'ADMIN' || usuarioMock.rol === 'ENCARGADO_TI'
          ? usuarioMock.rol === 'ENCARGADO_TI' ? '/tic' : '/admin'
          : usuarioMock.rol === 'ENTRENADOR'
            ? '/entrenador'
            : '/',
        usuario: usuarioMock,
      };
      localStorage.setItem('gymlocator_token', data.token);
      localStorage.setItem('gymlocator_usuario', JSON.stringify(data.usuario));
      setToken(data.token);
      setUsuario(data.usuario);
      return data;
    }
    const { data } = await axiosClient.post('/auth/login', { email, password });

    if (data.ok) {
      localStorage.setItem('gymlocator_token', data.token);
      localStorage.setItem('gymlocator_usuario', JSON.stringify(data.usuario));
      setToken(data.token);
      setUsuario(data.usuario);
    }

    return data; // Contiene { ok, mensaje, token, redirectTo, usuario }
  };

  const obtenerRutaInicioPorRol = (rol = usuario?.rol) => {
    switch (rol) {
      case 'ADMIN':
        return '/admin';
      case 'ENCARGADO_TI':
        return '/tic';
      case 'ENTRENADOR':
        return '/entrenador';
      default:
        return '/';
    }
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        token,
        isAuthenticated: Boolean(token && usuario),
        cargandoSesion,
        iniciarSesion,
        cerrarSesion,
        actualizarPerfilActivo,
        obtenerRutaInicioPorRol,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider');
  }
  return context;
};