import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';

export default function AdminSidebar({ abierto, menuItems }) {
  const navigate = useNavigate();
  const { usuario, cerrarSesion } = useAuth();

  const handleLogout = () => {
    cerrarSesion();
    navigate('/');
  };

  return (
    <aside className={`gl-admin-sidebar ${abierto ? 'is-open' : 'is-closed'}`}>
      <div className="gl-admin-sidebar-inner d-flex flex-column h-100">
        <div className="gl-admin-sidebar-header d-flex align-items-center gap-2 p-3">
          <span className="gl-admin-logo">
            <i className="bi bi-lightning-charge-fill"></i>
          </span>
          <span className="fs-5 fw-semibold">GymLocator</span>
        </div>

        <nav className="flex-grow-1 p-2 d-flex flex-column gap-1" aria-label="Navegación de administración">
          {menuItems.map((item) => (
            <NavLink key={item.ruta} to={item.ruta} end={item.end} className="gl-admin-link">
              <i className={`bi ${item.icono}`}></i>
              <span>{item.texto}</span>
            </NavLink>
          ))}
        </nav>

        <div className="gl-admin-sidebar-footer p-3">
          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="gl-admin-avatar">
              <i className="bi bi-person-fill"></i>
            </span>
            <div className="flex-grow-1 gl-min-w-0">
              <p className="small text-truncate mb-1">
                {`${usuario?.nombre || 'Usuario'} ${usuario?.apellido || ''}`.trim()}
              </p>
              <p className="text-truncate mb-1 gl-admin-muted small">{usuario?.email}</p>
              <span className="badge gym-location-badge">{usuario?.rol || 'SIN_ROL'}</span>
            </div>
          </div>
          <div className="d-grid gap-2">
            {(usuario?.rol === 'ADMIN' || usuario?.rol === 'ENCARGADO_TI') && (
              <>
                <Link to="/" className="btn btn-sm gl-admin-btn"><i className="bi bi-house me-2"></i>Vista Cliente</Link>
                <Link to="/admin" className="btn btn-sm gl-admin-btn"><i className="bi bi-grid me-2"></i>Panel TIC / Admin</Link>
              </>
            )}
            {usuario?.rol === 'ADMIN' && (
              <>
                <Link to="/entrenador" className="btn btn-sm gl-admin-btn"><i className="bi bi-lightning me-2"></i>Panel Entrenador</Link>
              </>
            )}
            <button type="button" className="btn btn-sm gl-admin-btn" onClick={() => navigate('/')}>
              <i className="bi bi-house-door me-2"></i>Vista de cliente
            </button>
            <button type="button" className="btn btn-sm gl-admin-btn" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-2"></i>Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
