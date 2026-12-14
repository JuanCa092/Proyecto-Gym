import { useState } from 'react'
import {
  Routes, Route, Navigate,
  useLocation, useMatch, useNavigate, useParams,
} from 'react-router-dom'
import { useAuth } from '../../context/authContext'
import { useGymData } from '../../context/GymDataContext'
import SedesView from './SedesView'
import SedeDetail from './SedeDetail'
import ClasesAdminView from './ClasesAdminView'
import RegistrarUsuarioView from './RegistrarUsuariosView'
import UsuariosView from './UsuariosView'
import UsuarioDetail from './UsuarioDetail'
import AdminSidebar from './components/AdminSidebar'
import DashboardHome from './components/DashboardHome'
import {
  SEDES_INICIALES,
  CLASES_INICIALES,
  USUARIOS_INICIALES,
  ESPECIALIDADES,
  LOCALIDADES_BOGOTA,
  HORARIOS,
  DURACIONES,
  NIVELES,
} from '../../mocks/adminData'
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
   Auxiliares de ruta
   ════════════════════════════════════════════════════════════ */
function SedeDetailRoute({
  sedes = EMPTY_LIST,
  clases = EMPTY_LIST,
  onGuardar = null,
  onAsignarClase = null,
  onQuitarClase = null,
  onEliminar = null,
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
      onEliminar={onEliminar ? () => {
        onEliminar(sede.id_sede)
        navigate(`${basePath}/sedes`, { replace: true })
      } : null}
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
  sedes: _sedes = SEDES_INICIALES,
  clases: _clases = CLASES_INICIALES,
  usuarios: _usuarios = USUARIOS_INICIALES,
  cuentasCreadas = EMPTY_LIST,
  especialidades: _especialidades = ESPECIALIDADES,
  localidades: _localidades = LOCALIDADES_BOGOTA,
  horarios: _horarios = HORARIOS,
  duraciones: _duraciones = DURACIONES,
  niveles: _niveles = NIVELES,
  entrenadores: _entrenadores = EMPTY_LIST,
  onCrearSede: _onCrearSede = null,
  onActualizarSede: _onActualizarSede = null,
  onGuardarSede: _onGuardarSede = null,
  onAsignarClase: _onAsignarClase = null,
  onQuitarClase: _onQuitarClase = null,
  onCrearClase: _onCrearClase = null,
  onActualizarClase: _onActualizarClase = null,
  onEliminarSede: _onEliminarSede = null,
  onCrearCuenta: _onCrearCuenta = null,
}) {
  const gym = useGymData()
  const sedes = Array.isArray(gym?.sedes) ? gym.sedes : EMPTY_LIST
  const clases = Array.isArray(gym?.clases) ? gym.clases : EMPTY_LIST
  const usuarios = Array.isArray(gym?.usuarios) ? gym.usuarios : EMPTY_LIST
  const especialidades = ESPECIALIDADES
  const localidades = LOCALIDADES_BOGOTA
  const horarios = HORARIOS
  const duraciones = DURACIONES
  const niveles = NIVELES
  const entrenadores = usuarios
    .filter((usuario) => usuario.rol === 'ENTRENADOR')
    .map((usuario) => ({
      id_empleado: usuario.id_usuario,
      nombre: `${usuario.nombre ?? ''} ${usuario.apellido ?? ''}`.trim(),
      especialidad: usuario.especializacion || usuario.especializaciones?.[0] || '',
      bio: usuario.especializacion || '',
    }))
  const onCrearSede = gym.crearSede
  const onActualizarSede = (sede) => gym.actualizarSede(sede.id_sede, sede)
  const onGuardarSede = (idSede, cambios) => gym.actualizarSede(idSede, cambios)
  const onAsignarClase = gym.asignarClase
  const onQuitarClase = gym.quitarClase
  const onCrearClase = gym.crearClase
  const onActualizarClase = gym.actualizarClase
  const onEliminarSede = gym.eliminarSede
  const onCrearCuenta = (cuenta) => {
    const resultado = gym.registrarCuentaAdmin(cuenta)
    if (!resultado.ok) throw new Error(resultado.mensaje)
    return resultado.usuario
  }
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { usuario } = useAuth()

  const [sidebarAbierto, setSidebarAbierto] = useState(true)

  /* ── Título del header según la ruta ── */
  const matchSede = useMatch(`${basePath}/sedes/:idSede`)
  const sedeActual = matchSede
    ? sedes.find((s) => String(s.id_sede) === matchSede.params.idSede)
    : null
  const ruta = pathname.replace(/\/$/, '') || '/'
  const menuItems = (basePath === '/tic'
    ? [
        { icono: 'bi-speedometer2', texto: 'Dashboard', ruta: '/tic', end: true },
        { icono: 'bi-geo-alt-fill', texto: 'Sedes', ruta: '/tic/sedes' },
        { icono: 'bi-calendar-check-fill', texto: 'Clases', ruta: '/tic/clases' },
        { icono: 'bi-people-fill', texto: 'Usuarios', ruta: '/tic/usuarios' },
        { icono: 'bi-person-plus-fill', texto: 'Registrar entrenador', ruta: '/tic/registrar-entrenador' },
      ]
    : MENU.map((item) => ({ ...item, ruta: item.ruta.replace('/admin', basePath) }))
  )
  const itemActual = menuItems.find((m) => (m.end ? ruta === m.ruta : ruta.startsWith(m.ruta)))
  const titulo = sedeActual?.nombre ?? itemActual?.texto ?? 'Panel de Administración'

  return (
    <div className="admin-dashboard-shell d-flex min-vh-100 w-100">
      <AdminSidebar
        abierto={sidebarAbierto}
        menuItems={menuItems}
        onToggle={() => setSidebarAbierto((abierto) => !abierto)}
        basePath={basePath}
      />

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
            element={<DashboardHome sedes={sedes} clases={clases} basePath={basePath} />}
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
                onEliminarSede={onEliminarSede}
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
                onEliminar={onEliminarSede}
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
          <Route
            path="registrar-entrenador"
            element={
              <RegistrarUsuarioView
                soloEntrenador
                cuentasCreadas={usuarios.filter((usuario) => usuario.rol === 'ENTRENADOR')}
                especialidades={especialidades}
                usuarioActual={usuario}
                onCrearCuenta={(cuenta) => {
                  const resultado = gym.registrarCuentaAdmin({ ...cuenta, rol: 'ENTRENADOR' })
                  if (!resultado.ok) throw new Error(resultado.mensaje)
                  return resultado.usuario
                }}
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