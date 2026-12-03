import { useState } from 'react'
import {
  NavLink, Routes, Route, Navigate,
  useLocation, useMatch, useNavigate, useParams,
} from 'react-router-dom'
import { useAuth } from '../../context/authContext'
import SedesView from './SedesView'
import SedeDetail from './SedeDetail'
import ClasesAdminView from './ClasesAdminView'
import RegistrarUsuarioView from './RegistrarUsuariosView'
import UsuariosView from './UsuariosView'
import UsuarioDetail from './UsuarioDetail'
import './admin-dashboard.css'

const EMPTY_LIST = []

const MENU = [
  { icono: 'bi-speedometer2',        texto: 'Dashboard',         ruta: '/admin', end: true },
  { icono: 'bi-geo-alt-fill',        texto: 'Sedes',             ruta: '/admin/sedes' },
  { icono: 'bi-calendar-check-fill', texto: 'Clases',            ruta: '/admin/clases' },
  { icono: 'bi-people-fill',         texto: 'Usuarios',          ruta: '/admin/usuarios' },
  { icono: 'bi-person-plus-fill',    texto: 'Registrar usuario', ruta: '/admin/registrar' },
  { icono: 'bi-gear-fill',           texto: 'Configuración',     ruta: '/admin/configuracion' },
]

/* ════════════════════════════════════════════════════════════
   Dashboard (resumen)
   ════════════════════════════════════════════════════════════ */
function DashboardView({ nombre, sedes = EMPTY_LIST, clases = EMPTY_LIST, basePath }) {
  const navigate = useNavigate()
  const totalClasesAsignadas = sedes.reduce(
    (acc, sede) => acc + (sede.id_clases_asignadas?.length ?? 0),
    0,
  )

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '64rem' }}>
        <div className="mb-4">
          <h2 className="fs-2 mb-1">Bienvenido, {nombre ?? 'Administrador'}</h2>
          <p className="text-body-secondary mb-0">
            Gestiona tus sedes y clases de entrenamiento asignadas.
          </p>
        </div>

        <p className="gl-label mb-3">Tus sedes asignadas</p>
        {sedes.length === 0 ? (
          <div className="card p-4 mb-5 text-center text-body-secondary">
            No hay sedes asignadas todavía.
          </div>
        ) : (
        <div className="row g-4 mb-5">
          {sedes.map((sede) => {
            const total = sede.id_clases_asignadas?.length ?? 0
            return (
              <div className="col-12 col-md-6" key={sede.id_sede}>
                <button
                  type="button"
                  className="gl-sede-card card w-full flex flex-col items-stretch text-left overflow-hidden"
                  onClick={() => navigate(`${basePath}/sedes/${sede.id_sede}`)}
                >
                  <div className="gl-sede-img">
                    {sede.imagen_url && <img src={sede.imagen_url} alt={sede.nombre} />}
                    <div className="gl-sede-img-overlay"></div>
                    {sede.especialidad && (
                      <span className="badge rounded-pill bg-primary position-absolute top-0 start-0 m-3">
                        {sede.especialidad}
                      </span>
                    )}
                    <div className="position-absolute bottom-0 start-0 end-0 p-3">
                      <h3 className="text-lg text-foreground font-semibold mb-0">{sede.nombre}</h3>
                      <p className="small mb-0" style={{ color: 'rgba(255,255,255,.7)' }}>
                        {sede.direccion}
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between px-3 py-3">
                    <span className="small text-body-secondary d-flex align-items-center gap-1">
                      <i className="bi bi-calendar-check-fill text-primary"></i>
                      {total} clase{total !== 1 ? 's' : ''} asignada{total !== 1 ? 's' : ''}
                    </span>
                    <i className="bi bi-chevron-right small text-body-secondary gl-sede-chevron"></i>
                  </div>
                </button>
              </div>
            )
          })}
        </div>
        )}

        <p className="gl-label mb-3">Resumen</p>
        <div className="row g-3">
          <div className="col-6 col-md-4">
            <div className="card p-3 h-100">
              <p className="gl-label mb-1">Sedes</p>
              <p className="fs-2 fw-semibold mb-0">{sedes.length}</p>
              <p className="small text-body-secondary mb-0 mt-1">Asignadas a ti</p>
            </div>
          </div>
          <div className="col-6 col-md-4">
            <div className="card p-3 h-100">
              <p className="gl-label mb-1">Clases</p>
              <p className="fs-2 fw-semibold mb-0">{clases.length}</p>
              <p className="small text-body-secondary mb-0 mt-1">Creadas en total</p>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card p-3 h-100">
              <p className="gl-label mb-1">Clases activas</p>
              <p className="fs-2 fw-semibold mb-0">{totalClasesAsignadas}</p>
              <p className="small text-body-secondary mb-0 mt-1">En todas tus sedes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   Auxiliares de ruta
   ════════════════════════════════════════════════════════════ */
function SedeDetailRoute({
  sedes = EMPTY_LIST,
  clases = EMPTY_LIST,
  onGuardar = null,
  onAsignarClase = null,
  onQuitarClase = null,
  basePath,
}) {
  const { idSede } = useParams()
  const navigate = useNavigate()
  const sede = sedes.find((s) => String(s.id_sede) === idSede)

  if (!sede) return <Navigate to={`${basePath}/sedes`} replace />

  return (
    <SedeDetail
      adminMode
      sede={sede}
      clases={clases}
      onVolver={() => navigate(`${basePath}/sedes`)}
      onGuardar={onGuardar ? (cambios) => onGuardar(sede.id_sede, cambios) : null}
      onAsignarClase={onAsignarClase ? (idClase) => onAsignarClase(sede.id_sede, idClase) : null}
      onQuitarClase={onQuitarClase ? (idClase) => onQuitarClase(sede.id_sede, idClase) : null}
    />
  )
}

function UsuarioDetailRoute({ usuarios = EMPTY_LIST, basePath }) {
  const { idUsuario } = useParams()
  const navigate = useNavigate()
  const usuario = usuarios.find((item) => String(item.id_usuario) === idUsuario)

  if (!usuario) return <Navigate to={`${basePath}/usuarios`} replace />
  return <UsuarioDetail usuario={usuario} onVolver={() => navigate(`${basePath}/usuarios`)} />
}

function EnConstruccion() {
  return (
    <div className="flex-grow-1 d-flex align-items-center justify-content-center">
      <p className="text-body-secondary mb-0">Sección en construcción</p>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   Panel de administración (estructura, barra superior, menú)
   ════════════════════════════════════════════════════════════ */
export default function AdminDashboard({
  basePath = '/admin',
  sedes = EMPTY_LIST,
  clases = EMPTY_LIST,
  usuarios = EMPTY_LIST,
  cuentasCreadas = EMPTY_LIST,
  especialidades = EMPTY_LIST,
  localidades = EMPTY_LIST,
  horarios = EMPTY_LIST,
  duraciones = EMPTY_LIST,
  niveles = EMPTY_LIST,
  entrenadores = EMPTY_LIST,
  onCrearSede = null,
  onActualizarSede = null,
  onGuardarSede = null,
  onAsignarClase = null,
  onQuitarClase = null,
  onCrearClase = null,
  onActualizarClase = null,
  onCrearCuenta = null,
}) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { usuario, logout } = useAuth()

  const [sidebarAbierto, setSidebarAbierto] = useState(true)

  /* ── Título del header según la ruta ── */
  const matchSede = useMatch(`${basePath}/sedes/:idSede`)
  const sedeActual = matchSede
    ? sedes.find((s) => String(s.id_sede) === matchSede.params.idSede)
    : null
  const ruta = pathname.replace(/\/$/, '') || '/'
  const menuItems = MENU.map((item) => ({
    ...item,
    ruta: item.ruta.replace('/admin', basePath),
  }))
  const itemActual = menuItems.find((m) => (m.end ? ruta === m.ruta : ruta.startsWith(m.ruta)))
  const titulo = sedeActual?.nombre ?? itemActual?.texto ?? 'Panel de Administración'

  const cerrarSesion = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="admin-dashboard-shell d-flex min-vh-100 w-100">
      {/* ── Menú lateral ── */}
      <aside className={`gl-admin-sidebar ${sidebarAbierto ? 'is-open' : 'is-closed'}`}>
        <div className="gl-admin-sidebar-inner d-flex flex-column h-100">
          <div className="gl-admin-sidebar-header d-flex align-items-center gap-2 p-3">
            <span className="gl-admin-logo">
              <i className="bi bi-lightning-charge-fill"></i>
            </span>
            <span className="fs-5 fw-semibold text-white">GymLocator</span>
          </div>

          <nav className="flex-grow-1 p-2 d-flex flex-column gap-1">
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
              <div className="flex-grow-1" style={{ minWidth: 0 }}>
                <p className="small text-white text-truncate mb-0">
                  {usuario ? `${usuario.nombre} ${usuario.apellido}`.trim() : 'Administrador'}
                </p>
                <p className="text-truncate mb-0 gl-admin-muted" style={{ fontSize: '0.75rem' }}>
                  {usuario?.email}
                </p>
              </div>
            </div>
            <div className="d-grid gap-2">
              <button type="button" className="btn btn-sm gl-admin-btn" onClick={() => navigate('/')}>
                <i className="bi bi-house-door me-2"></i>Vista de cliente
              </button>
              <button type="button" className="btn btn-sm gl-admin-btn" onClick={cerrarSesion}>
                <i className="bi bi-box-arrow-right me-2"></i>Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Contenido ── */}
      <div className="flex-grow-1 d-flex flex-column gl-min-w-0">
        <header className="gl-admin-topbar d-flex align-items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="btn gl-admin-menu-btn"
            onClick={() => setSidebarAbierto((o) => !o)}
            aria-label="Alternar menú"
            aria-expanded={sidebarAbierto}
          >
            <i className="bi bi-list fs-4"></i>
          </button>
          <h1 className="h3 text-white fw-semibold text-truncate mb-0">{titulo}</h1>
        </header>

        <Routes>
          <Route
            index
            element={<DashboardView nombre={usuario?.nombre} sedes={sedes} clases={clases} basePath={basePath} />}
          />
          <Route
            path="sedes"
            element={
              <SedesView
                sedes={sedes}
                especialidades={especialidades}
                localidades={localidades}
                onSelectSede={(sede) => navigate(`${basePath}/sedes/${sede.id_sede}`)}
                onCrearSede={onCrearSede}
                onActualizarSede={onActualizarSede}
              />
            }
          />
          <Route
            path="sedes/:idSede"
            element={
              <SedeDetailRoute
                sedes={sedes}
                clases={clases}
                basePath={basePath}
                onGuardar={onGuardarSede}
                onAsignarClase={onAsignarClase}
                onQuitarClase={onQuitarClase}
              />
            }
          />
          <Route
            path="clases"
            element={
              <ClasesAdminView
                clases={clases}
                especialidades={especialidades}
                horarios={horarios}
                duraciones={duraciones}
                niveles={niveles}
                entrenadores={entrenadores}
                onCrearClase={onCrearClase}
                onActualizarClase={onActualizarClase}
              />
            }
          />
          <Route
            path="usuarios/:idUsuario"
            element={<UsuarioDetailRoute usuarios={usuarios} basePath={basePath} />}
          />
          <Route
            path="usuarios"
            element={
              <UsuariosView
                usuarios={usuarios}
                onSelectUsuario={(item) => navigate(`${basePath}/usuarios/${item.id_usuario}`)}
              />
            }
          />
          <Route
            path="registrar"
            element={
              <RegistrarUsuarioView
                cuentasCreadas={cuentasCreadas}
                especialidades={especialidades}
                usuarioActual={usuario}
                onCrearCuenta={onCrearCuenta}
              />
            }
          />
          <Route path="configuracion" element={<EnConstruccion />} />
          <Route path="*" element={<Navigate to={basePath} replace />} />
        </Routes>
      </div>
    </div>
  )
}