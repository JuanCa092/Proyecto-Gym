import { useState } from 'react'
import {
  NavLink, Routes, Route, Navigate,
  useLocation, useMatch, useNavigate, useParams,
} from 'react-router-dom'
import { useAuth } from '../../context/authContext'
import SedesView from './SedesView'
import SedeDetail from './SedeDetail'
import ClasesAdminView from './ClasesAdminView'
import RegistrarUsuarioView from './RegistrarUsuarioView'
import { CLASES_INICIALES, SEDES_INICIALES } from './adminData'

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
function DashboardView({ nombre, sedes, clases }) {
  const navigate = useNavigate()
  const totalClasesAsignadas = sedes.reduce((acc, s) => acc + s.id_clases_asignadas.length, 0)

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
        <div className="row g-4 mb-5">
          {sedes.map((sede) => {
            const total = sede.id_clases_asignadas.length
            return (
              <div className="col-12 col-md-6" key={sede.id_sede}>
                <button
                  type="button"
                  className="gl-sede-card card w-100 text-start overflow-hidden"
                  onClick={() => navigate(`/admin/sedes/${sede.id_sede}`)}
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
                      <h3 className="h5 text-white fw-semibold mb-0">{sede.nombre}</h3>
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
   Usuarios
   ════════════════════════════════════════════════════════════ */
const ROLES = ['CLIENTE', 'ENTRENADOR', 'ENCARGADO_TI', 'ADMIN']

const ROL_ETIQUETA = {
  CLIENTE: 'Cliente',
  ENTRENADOR: 'Entrenador',
  ENCARGADO_TI: 'Encargado TI',
  ADMIN: 'Administrador',
}

const ROL_ICONO = {
  CLIENTE: 'bi-person-fill',
  ENTRENADOR: 'bi-lightning-charge-fill',
  ENCARGADO_TI: 'bi-gear-fill',
  ADMIN: 'bi-shield-fill',
}

/* Mock con los campos de `usuarios`. `especializacion` viene de `empleados`. */
const MOCK_USUARIOS = [
  { id_usuario: 1,  nombre: 'María',     apellido: 'García',    email: 'maria.garcia@email.com',            telefono: '+57 310 456 7890', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 2,  nombre: 'Juan',      apellido: 'Rodríguez', email: 'juan.rodriguez@email.com',          telefono: '+57 321 567 8901', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 3,  nombre: 'Sofía',     apellido: 'Martínez',  email: 'sofia.martinez@email.com',          telefono: '+57 300 678 9012', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 4,  nombre: 'Andrés',    apellido: 'López',     email: 'andres.lopez@email.com',            telefono: '+57 315 789 0123', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 5,  nombre: 'Laura',     apellido: 'Sánchez',   email: 'laura.sanchez@email.com',           telefono: '+57 312 890 1234', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 6,  nombre: 'Carlos',    apellido: 'Pérez',     email: 'carlos.perez@email.com',            telefono: '+57 317 901 2345', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 7,  nombre: 'Valentina', apellido: 'Torres',    email: 'valentina.torres@email.com',        telefono: '+57 320 012 3456', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 8,  nombre: 'Daniel',    apellido: 'Herrera',   email: 'daniel.herrera@email.com',          telefono: '+57 318 123 4567', rol: 'CLIENTE',    estado: 'activo' },
  { id_usuario: 9,  nombre: 'Carlos',    apellido: 'Mendoza',   email: 'carlos.mendoza@gymlocator.com',     telefono: '+57 310 222 3344', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Fitness General' },
  { id_usuario: 10, nombre: 'Luisa',     apellido: 'Fernández', email: 'luisa.fernandez@gymlocator.com',    telefono: '+57 315 333 4455', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Fitness General' },
  { id_usuario: 11, nombre: 'Fernando',  apellido: 'Castro',    email: 'fernando.castro@gymlocator.com',    telefono: '+57 320 444 5566', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Musculación' },
  { id_usuario: 12, nombre: 'Camilo',    apellido: 'Suárez',    email: 'camilo.suarez@gymlocator.com',      telefono: '+57 317 555 6677', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Musculación' },
  { id_usuario: 13, nombre: 'Valentina', apellido: 'Cárdenas',  email: 'valentina.cardenas@gymlocator.com', telefono: '+57 312 666 7788', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Yoga' },
  { id_usuario: 14, nombre: 'Administrador', apellido: '',      email: 'admin@gymlocator.com',              telefono: '+57 601 000 0001', rol: 'ADMIN',      estado: 'activo' },
  { id_usuario: 15, nombre: 'Laura',     apellido: 'Ospina',    email: 'laura.ospina@gymlocator.com',       telefono: '+57 601 000 0002', rol: 'ADMIN',      estado: 'activo' },
]

function UsuariosView() {
  const [usuarios] = useState(MOCK_USUARIOS)
  const [filtroRol, setFiltroRol] = useState('TODOS')

  /* Cuando el backend exponga el endpoint:
  const [usuarios, setUsuarios] = useState([])
  useEffect(() => {
    api.get('/usuarios').then((res) => setUsuarios(res.data))
  }, [])
  */

  const contar = (rol) => usuarios.filter((u) => u.rol === rol).length
  const conteos = { TODOS: usuarios.length, ...Object.fromEntries(ROLES.map((r) => [r, contar(r)])) }
  const filtrados = filtroRol === 'TODOS' ? usuarios : usuarios.filter((u) => u.rol === filtroRol)

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '72rem' }}>
        <div className="mb-4">
          <h2 className="fs-2 mb-1">Usuarios</h2>
          <p className="text-body-secondary mb-0">{usuarios.length} usuarios registrados</p>
        </div>

        <div className="row row-cols-2 row-cols-md-5 g-3 mb-4">
          {[
            { clave: 'TODOS', etiqueta: 'Total', clase: '' },
            { clave: 'CLIENTE', etiqueta: 'Clientes', clase: 'gl-rol-cliente-text' },
            { clave: 'ENTRENADOR', etiqueta: 'Entrenadores', clase: 'gl-rol-entrenador-text' },
            { clave: 'ENCARGADO_TI', etiqueta: 'Encargados TI', clase: 'gl-rol-ti-text' },
            { clave: 'ADMIN', etiqueta: 'Administradores', clase: 'gl-rol-admin-text' },
          ].map(({ clave, etiqueta, clase }) => (
            <div className="col" key={clave}>
              <div className="card p-3 h-100">
                <p className={`fs-3 fw-semibold mb-0 ${clase}`}>{conteos[clave]}</p>
                <p className="small text-body-secondary mb-0 mt-1">{etiqueta}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {['TODOS', ...ROLES].map((rol) => (
            <button
              key={rol}
              type="button"
              onClick={() => setFiltroRol(rol)}
              className={`btn btn-sm rounded-pill ${filtroRol === rol ? 'btn-brand' : 'btn-outline-secondary'}`}
            >
              {rol === 'TODOS' ? 'Todos' : ROL_ETIQUETA[rol]}
              <span className="ms-1 small opacity-75">({conteos[rol]})</span>
            </button>
          ))}
        </div>

        <div className="card overflow-hidden">
          <ul className="list-group list-group-flush">
            {filtrados.map((u) => (
              <li key={u.id_usuario} className="list-group-item gl-user-row d-flex align-items-center gap-3 px-4 py-3">
                <span className="gl-user-avatar">
                  <i className={`bi ${ROL_ICONO[u.rol]}`}></i>
                </span>

                <div className="flex-grow-1" style={{ minWidth: 0 }}>
                  <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                    <p className="small fw-medium text-truncate mb-0">
                      {`${u.nombre} ${u.apellido}`.trim()}
                    </p>
                    <span className={`badge rounded-pill border gl-rol gl-rol-${u.rol.toLowerCase()}`}>
                      {ROL_ETIQUETA[u.rol]}
                    </span>
                    {u.especializacion && (
                      <span className="small text-body-secondary d-none d-sm-inline">
                        · {u.especializacion}
                      </span>
                    )}
                  </div>
                  <div className="d-flex flex-wrap column-gap-4 row-gap-1 small text-body-secondary">
                    <span className="d-flex align-items-center gap-1">
                      <i className="bi bi-envelope"></i>{u.email}
                    </span>
                    <span className="d-none d-md-flex align-items-center gap-1">
                      <i className="bi bi-telephone"></i>{u.telefono}
                    </span>
                  </div>
                </div>

                <div className="text-end d-none d-md-block">
                  <p className="small text-body-secondary mb-0">Estado</p>
                  <p className="small text-capitalize mb-0">{u.estado}</p>
                </div>
              </li>
            ))}
          </ul>

          {filtrados.length === 0 && (
            <div className="py-5 text-center">
              <i className="bi bi-person-check fs-2 text-body-tertiary"></i>
              <p className="small text-body-secondary mt-2 mb-0">No hay usuarios con este filtro</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════
   Auxiliares de ruta
   ════════════════════════════════════════════════════════════ */
function SedeDetailRoute({ sedes, clases, onGuardar, onAsignarClase, onQuitarClase }) {
  const { idSede } = useParams()
  const navigate = useNavigate()
  const sede = sedes.find((s) => String(s.id_sede) === idSede)

  if (!sede) return <Navigate to="/admin/sedes" replace />

  return (
    <SedeDetail
      adminMode
      sede={sede}
      clases={clases}
      onVolver={() => navigate('/admin/sedes')}
      onGuardar={(cambios) => onGuardar(sede.id_sede, cambios)}
      onAsignarClase={(idClase) => onAsignarClase(sede.id_sede, idClase)}
      onQuitarClase={(idClase) => onQuitarClase(sede.id_sede, idClase)}
    />
  )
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
export default function AdminDashboard() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { usuario, logout } = useAuth()

  const [sidebarAbierto, setSidebarAbierto] = useState(false)

  /* ── Estado global (mock; luego vendrá de la API) ── */
  const [clases, setClases] = useState(CLASES_INICIALES)
  const [sedes, setSedes] = useState(SEDES_INICIALES)
  const [cuentasCreadas, setCuentasCreadas] = useState([])

  /* ── Sedes ── */
  const guardarInfoSede = (idSede, cambios) =>
    setSedes((prev) => prev.map((s) => (s.id_sede === idSede ? { ...s, ...cambios } : s)))

  const asignarClase = (idSede, idClase) =>
    setSedes((prev) =>
      prev.map((s) =>
        s.id_sede === idSede
          ? { ...s, id_clases_asignadas: [...s.id_clases_asignadas, idClase] }
          : s,
      ),
    )

  const quitarClase = (idSede, idClase) =>
    setSedes((prev) =>
      prev.map((s) =>
        s.id_sede === idSede
          ? { ...s, id_clases_asignadas: s.id_clases_asignadas.filter((id) => id !== idClase) }
          : s,
      ),
    )

  const crearSede = (sede) => setSedes((prev) => [...prev, sede])

  const actualizarSede = (sede) =>
    setSedes((prev) =>
      prev.map((s) =>
        s.id_sede === sede.id_sede ? { ...sede, id_clases_asignadas: s.id_clases_asignadas } : s,
      ),
    )

  /* ── Clases ── */
  const crearClase = (clase) => setClases((prev) => [...prev, clase])
  const actualizarClase = (clase) =>
    setClases((prev) => prev.map((c) => (c.id_clase === clase.id_clase ? clase : c)))

  /* ── Título del header según la ruta ── */
  const matchSede = useMatch('/admin/sedes/:idSede')
  const sedeActual = matchSede
    ? sedes.find((s) => String(s.id_sede) === matchSede.params.idSede)
    : null
  const ruta = pathname.replace(/\/$/, '') || '/'
  const itemActual = MENU.find((m) => (m.end ? ruta === m.ruta : ruta.startsWith(m.ruta)))
  const titulo = sedeActual?.nombre ?? itemActual?.texto ?? 'Panel de Administración'

  const cerrarSesion = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="d-flex min-vh-100 w-100">
      {/* ── Menú lateral ── */}
      <aside className={`gl-admin-sidebar ${sidebarAbierto ? 'is-open' : ''}`}>
        <div className="gl-admin-sidebar-inner d-flex flex-column h-100">
          <div className="gl-admin-sidebar-header d-flex align-items-center gap-2 p-3">
            <span className="gl-admin-logo">
              <i className="bi bi-lightning-charge-fill"></i>
            </span>
            <span className="fs-5 fw-semibold text-white">GymLocator</span>
          </div>

          <nav className="flex-grow-1 p-2 d-flex flex-column gap-1">
            {MENU.map((item) => (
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
          >
            <i className="bi bi-list fs-4"></i>
          </button>
          <h1 className="h3 text-white fw-semibold text-truncate mb-0">{titulo}</h1>
        </header>

        <Routes>
          <Route
            index
            element={<DashboardView nombre={usuario?.nombre} sedes={sedes} clases={clases} />}
          />
          <Route
            path="sedes"
            element={
              <SedesView
                sedes={sedes}
                onSelectSede={(sede) => navigate(`/admin/sedes/${sede.id_sede}`)}
                onCrearSede={crearSede}
                onActualizarSede={actualizarSede}
              />
            }
          />
          <Route
            path="sedes/:idSede"
            element={
              <SedeDetailRoute
                sedes={sedes}
                clases={clases}
                onGuardar={guardarInfoSede}
                onAsignarClase={asignarClase}
                onQuitarClase={quitarClase}
              />
            }
          />
          <Route
            path="clases"
            element={
              <ClasesAdminView
                clases={clases}
                onCrearClase={crearClase}
                onActualizarClase={actualizarClase}
              />
            }
          />
          <Route path="usuarios" element={<UsuariosView />} />
          <Route
            path="registrar"
            element={
              <RegistrarUsuarioView
                cuentasCreadas={cuentasCreadas}
                onCrearCuenta={(cuenta) => setCuentasCreadas((prev) => [...prev, cuenta])}
              />
            }
          />
          <Route path="configuracion" element={<EnConstruccion />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </div>
    </div>
  )
}