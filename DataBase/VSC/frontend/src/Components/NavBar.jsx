import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const IconDumbbell = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6.5 7.5 17.5 18.5M4.8 9.2l3-3M16.2 21l3-3M3 7l4-4M17 21l4-4M8 16l-4 4M20 8l-4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export default function Navbar() {
  const { usuario, isAuthenticated, cerrarSesion } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerAbierto, setDrawerAbierto] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [fitnessAbierto, setFitnessAbierto] = useState(false);
  const fitnessRef = useRef(null);

  useEffect(() => {
    setDrawerAbierto(false);
    setMenuAbierto(false);
    setFitnessAbierto(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!fitnessAbierto) return;
    const cerrar = (event) => {
      if (fitnessRef.current && !fitnessRef.current.contains(event.target)) setFitnessAbierto(false);
    };
    document.addEventListener('mousedown', cerrar);
    return () => document.removeEventListener('mousedown', cerrar);
  }, [fitnessAbierto]);

  const cerrarSesionCompleta = () => {
    cerrarSesion();
    setMenuAbierto(false);
    navigate('/login');
  };

  const dashboardActivo = ['/admin', '/tic', '/entrenador'].some((ruta) => location.pathname.startsWith(ruta));
  const mostrarPesa = !dashboardActivo;
  if (dashboardActivo) return null;

  return (
    <>
      <nav className="gym-navbar navbar navbar-expand-lg px-3">
        <div className="container-fluid">
          <Link className="gym-navbar-brand navbar-brand d-flex align-items-center gap-2" to="/">
            <span className="gym-brand-icon"><IconDumbbell /></span>
            GymLocator
          </Link>

          <div className="ms-auto">
            {!isAuthenticated ? (
              <button type="button" className="gym-account-button" onClick={() => setDrawerAbierto(true)}>
                <IconUser />
                <span>Mi Cuenta</span>
              </button>
            ) : (
              <div className="position-relative">
                <button
                  type="button"
                  className="gym-account-button"
                  onClick={() => setMenuAbierto((actual) => !actual)}
                  aria-expanded={menuAbierto}
                >
                  <span className="gym-account-avatar"><IconUser /></span>
                  <span>{usuario?.nombre || 'Usuario'}</span>
                  <span className="gym-dropdown-chevron">{menuAbierto ? '⌃' : '⌄'}</span>
                </button>

                {menuAbierto && (
                  <div className="gym-account-dropdown">
                    <div className="gym-account-dropdown-header">
                      <strong>{usuario?.nombre} {usuario?.apellido || ''}</strong>
                      <span>{usuario?.email || ''}</span>
                    </div>
                    <button type="button" onClick={() => navigate('/perfil')}>
                      <IconUser /><span>Ver mi perfil</span>
                    </button>
                    {usuario?.rol === 'ADMIN' && (
                      <>
                        <button type="button" onClick={() => navigate('/admin')}><span className="gym-menu-symbol">▦</span><span>Panel Admin</span></button>
                        <button type="button" onClick={() => navigate('/tic')}><span className="gym-menu-symbol">⚙</span><span>Panel TIC</span></button>
                        <button type="button" onClick={() => navigate('/entrenador')}><IconDumbbell /><span>Panel Entrenador</span></button>
                      </>
                    )}
                    {usuario?.rol === 'ENCARGADO_TI' && (
                      <button type="button" onClick={() => navigate('/tic')}><span className="gym-menu-symbol">⚙</span><span>Panel TIC</span></button>
                    )}
                    {usuario?.rol === 'ENTRENADOR' && (
                      <button type="button" onClick={() => navigate('/entrenador')}><IconDumbbell /><span>Panel Entrenador</span></button>
                    )}
                    <div className="gym-account-dropdown-divider"></div>
                    <button type="button" className="gym-menu-logout" onClick={cerrarSesionCompleta}>
                      <span>↪</span><span>Cerrar sesión</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      {mostrarPesa && (
        <button
          type="button"
          className="gym-fitness-float"
          aria-label="Acceso rápido fitness"
          onClick={() => setFitnessAbierto(true)}
        >
          <IconDumbbell />
        </button>
      )}

      {!isAuthenticated && (
        <div
          className={`gym-account-backdrop ${drawerAbierto ? 'is-open' : ''}`}
          role="presentation"
          onMouseDown={() => setDrawerAbierto(false)}
        >
          <aside
            className={`gym-account-drawer ${drawerAbierto ? 'is-open' : ''}`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button type="button" className="gym-drawer-close" aria-label="Cerrar" onClick={() => setDrawerAbierto(false)}>×</button>
            <div className="gym-drawer-brand">
              <span className="gym-drawer-brand-icon"><IconDumbbell /></span>
              <strong>GymLocator</strong>
            </div>
            <div className="gym-drawer-content">
              <h2>Mi Cuenta</h2>
              <p>Accede a tu cuenta o crea una nueva</p>
              <button type="button" className="gym-drawer-login" onClick={() => navigate('/login')}>
                <IconUser /><span>Iniciar Sesión</span>
              </button>
              <button type="button" className="gym-drawer-register" onClick={() => navigate('/registro')}>
                <IconUser /><span>Registrarse</span>
              </button>
            </div>
            <div className="gym-drawer-footer">GymLocator · Bogotá, Colombia</div>
          </aside>
        </div>
      )}

      {fitnessAbierto && (
        <div ref={fitnessRef} className="gym-explore-menu">
          <h2>EXPLORAR</h2>
          <button type="button" onClick={() => { setFitnessAbierto(false); navigate('/membresias'); }}>
            <span className="gym-explore-icon">💳</span>
            <span>Membresías</span>
          </button>
          <button type="button" onClick={() => { setFitnessAbierto(false); navigate('/rutinas'); }}>
            <span className="gym-explore-icon">▥</span>
            <span>Rutinas de entrenamiento</span>
          </button>
          <button type="button" onClick={() => { setFitnessAbierto(false); navigate('/'); }}>
            <span className="gym-explore-icon">📍</span>
            <span>Ver Sedes</span>
          </button>
          <footer>GymLocator · Bogotá</footer>
        </div>
      )}
    </>
  );
}
