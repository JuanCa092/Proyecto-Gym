import { useState } from 'react';
import { Navigate, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { useGymData } from '../../context/GymDataContext';
import UsuariosView from './UsuariosView';
import UsuarioDetail from './UsuarioDetail';
import RegistrarUsuarioView from './RegistrarUsuariosView';
import './admin-dashboard.css';

const MENU = [
  { icono: 'bi-people-fill', texto: 'Usuarios y Roles', ruta: '/admin', end: true },
  { icono: 'bi-person-plus-fill', texto: 'Registrar Encargado TIC', ruta: '/admin/registrar-tic' },
];

function UsuarioSuperiorDetalle({ usuarios }) {
  const { idUsuario } = useParams();
  const navigate = useNavigate();
  const usuario = usuarios.find((item) => String(item.id_usuario) === String(idUsuario));
  return (
    <UsuarioDetail
      usuario={usuario}
      onVolver={() => navigate('/admin')}
    />
  );
}

export default function AdminSuperiorDashboard() {
  const gym = useGymData();
  const navigate = useNavigate();
  const [abierto, setAbierto] = useState(true);
  const usuarios = Array.isArray(gym?.usuarios) ? gym.usuarios : [];

  const onCrearTIC = (cuenta) => {
    const resultado = gym.registrarCuentaAdmin({ ...cuenta, rol: 'ENCARGADO_TI' });
    if (!resultado.ok) throw new Error(resultado.mensaje);
    return resultado.usuario;
  };

  const conteos = ['ADMIN', 'ENCARGADO_TI', 'ENTRENADOR', 'CLIENTE'].map((rol) => ({
    rol,
    total: usuarios.filter((usuario) => usuario.rol === rol).length,
  }));

  return (
    <div className="admin-dashboard-shell d-flex min-vh-100 w-100">
      <aside className={`gl-admin-sidebar ${abierto ? 'is-open' : 'is-closed'}`}>
        <div className="gl-admin-sidebar-inner d-flex flex-column h-100">
          <div className="gl-admin-sidebar-header d-flex align-items-center gap-2 p-3">
            <span className="gl-admin-logo"><i className="bi bi-shield-lock-fill"></i></span>
            <span className="fs-5 fw-semibold">Admin Superior</span>
          </div>
          <nav className="flex-grow-1 p-2 d-flex flex-column gap-1">
            {MENU.map((item) => (
              <NavLink key={item.ruta} to={item.ruta} end={item.end} className="gl-admin-link">
                <i className={`bi ${item.icono}`}></i><span>{item.texto}</span>
              </NavLink>
            ))}
          </nav>
          <div className="gl-admin-sidebar-footer p-3 d-grid gap-2">
            <button type="button" className="btn btn-sm gl-admin-btn" onClick={() => navigate('/')}>Vista Cliente</button>
            <button type="button" className="btn btn-sm gl-admin-btn" onClick={() => navigate('/tic')}>Panel TIC</button>
            <button type="button" className="btn btn-sm gl-admin-btn" onClick={() => navigate('/entrenador')}>Panel Entrenador</button>
          </div>
        </div>
      </aside>

      <div className="flex-grow-1 d-flex flex-column gl-min-w-0">
        <header className="gl-admin-topbar d-flex align-items-center gap-3 px-4 py-3">
          <button type="button" className="btn gl-admin-menu-btn" onClick={() => setAbierto((valor) => !valor)}>
            <i className="bi bi-list fs-4"></i>
          </button>
          <h1 className="h3 fw-semibold mb-0">Superadministración</h1>
        </header>
        <Routes>
          <Route
            index
            element={
              <main className="flex-grow-1 overflow-auto">
                <div className="container py-4">
                  <h2 className="mb-4">Usuarios y Roles</h2>
                  <div className="row g-3 mb-4">
                    {conteos.map((item) => (
                      <div className="col-12 col-md-6 col-lg-3" key={item.rol}>
                        <div className="card p-3 h-100">
                          <p className="fs-3 fw-semibold mb-1">{item.total}</p>
                          <p className="small text-secondary mb-0">{item.rol}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <UsuariosView
                    usuarios={usuarios}
                    onSelectUsuario={(usuario) => navigate(`/admin/usuarios/${usuario.id_usuario}`)}
                  />
                </div>
              </main>
            }
          />
          <Route
            path="usuarios/:idUsuario"
            element={<UsuarioSuperiorDetalle usuarios={usuarios} />}
          />
          <Route
            path="registrar-tic"
            element={
              <RegistrarUsuarioView
                soloTIC
                cuentasCreadas={usuarios.filter((usuario) => usuario.rol === 'ENCARGADO_TI')}
                especialidades={[]}
                usuarioActual={usuarios.find((usuario) => usuario.id_usuario === 1)}
                onCrearCuenta={onCrearTIC}
              />
            }
          />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </div>
  );
}
