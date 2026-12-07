import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/authContext'; 

export const ProtectedRoute = ({ children, rolesPermitidos = [] }) => {
  const { isAuthenticated, usuario, cargandoSesion, obtenerRutaInicioPorRol } = useAuth();

  if (cargandoSesion) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Verificando sesión...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Superusuario y Encargado TI tienen acceso libre al panel TIC/Admin
  if (usuario?.rol === 'ADMIN' || usuario?.rol === 'ENCARGADO_TI') {
    return children;
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to={obtenerRutaInicioPorRol(usuario.rol)} replace />;
  }

  return children;
};