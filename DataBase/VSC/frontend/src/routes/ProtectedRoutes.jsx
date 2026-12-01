import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '../context/authContext.jsx';


function ProtectedRoute() {
    
    const { estaAutenticado, cargando } = useAuth();


    if (cargando) {
        return (
            <output className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" aria-hidden="true"></div>
                <span className="visually-hidden">Cargando...</span>
            </output>
        );
    }

    if (!estaAutenticado) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet/>;
}

export default ProtectedRoute;