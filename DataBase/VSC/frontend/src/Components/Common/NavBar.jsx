import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const GYM_BG =
  'https://images.unsplash.com/photo-1624948465121-96e87ae34a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyaW5raW5nJTIwd2F0ZXIlMjBneW0lMjBmaXRuZXNzfGVufDF8fHx8MTc4OTc2MjA0OHww&ixlib=rb-4.1.0&q=80&w=1080'

// Paneles según el rol (usuario.rol). Todos pueden ver además la vista de cliente.
const PANELES = [
  { rol: 'ADMIN', ruta: '/admin', icono: 'bi-speedometer2', texto: 'Panel Admin' },
  { rol: 'ENTRENADOR', ruta: '/entrenador', icono: 'bi-lightning-charge-fill', texto: 'Panel Entrenador' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const { usuario, logout } = useAuth()

  const [oscuro, setOscuro] = useState(
    document.documentElement.getAttribute('data-bs-theme') === 'dark'
  )
  const [cuentaAbierta, setCuentaAbierta] = useState(false)

  const alternarTema = () => {
    const siguiente = !oscuro
    setOscuro(siguiente)
    document.documentElement.setAttribute('data-bs-theme', siguiente ? 'dark' : 'light')
  }

  const irA = (ruta) => {
    setCuentaAbierta(false)
    navigate(ruta)
  }

  const cerrarSesion = () => {
    logout()
    navigate('/')
  }

  const nombreCompleto = usuario ? `${usuario.nombre} ${usuario.apellido}`.trim() : ''
  const panelesUsuario = usuario ? PANELES.filter((p) => p.rol === usuario.rol) : []

  return (
    <>
      <nav className="navbar fixed-top gl-navbar">
        <div className="container-xl px-4 py-2 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-outline-brand border-0"
              onClick={alternarTema}
              aria-label="Cambiar tema"
            >
              <i className={`bi ${oscuro ? 'bi-moon-fill' : 'bi-sun-fill'} fs-5`}></i>
            </button>
            <h1 className="h3 mb-0 gl-brand" role="button" onClick={() => navigate('/')}>
              GymLocator
            </h1>
          </div>

          {usuario ? (
            /* ── Usuario autenticado: botón de perfil + dropdown ── */
            <div className="dropdown">
              <button
                type="button"
                className="btn btn-brand d-flex align-items-center gap-2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <span className="gl-avatar">
                  <i className="bi bi-person-fill"></i>
                </span>
                <span className="small text-truncate gl-nombre">{nombreCompleto}</span>
                <i className="bi bi-chevron-down small"></i>
              </button>

              <ul className="dropdown-menu dropdown-menu-end shadow gl-dropdown">
                <li className="px-3 py-2 border-bottom">
                  <p className="mb-0 small text-truncate">{nombreCompleto}</p>
                  <p className="mb-0 small text-body-secondary text-truncate">{usuario.email}</p>
                </li>
                <li>
                  <button className="dropdown-item d-flex align-items-center gap-2 py-2" onClick={() => navigate('/perfil')}>
                    <i className="bi bi-person"></i> Ver mi perfil
                  </button>
                </li>
                {panelesUsuario.map((p) => (
                  <li key={p.ruta}>
                    <button className="dropdown-item d-flex align-items-center gap-2 py-2" onClick={() => navigate(p.ruta)}>
                      <i className={`bi ${p.icono}`}></i> {p.texto}
                    </button>
                  </li>
                ))}
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" onClick={cerrarSesion}>
                    <i className="bi bi-box-arrow-right"></i> Cerrar sesión
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            /* ── Invitado: botón que abre el panel lateral ── */
            <button type="button" className="btn btn-brand d-flex align-items-center gap-2" onClick={() => setCuentaAbierta(true)}>
              <i className="bi bi-person-fill"></i> Mi Cuenta
            </button>
          )}
        </div>
      </nav>

      {/* ── Panel lateral (offcanvas) para invitados ── */}
      {!usuario && cuentaAbierta && (
        <>
          <div
            className="offcanvas offcanvas-end show gl-offcanvas"
            style={{ visibility: 'visible', backgroundImage: `url(${GYM_BG})` }}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gl-cuenta-titulo"
          >
            <div className="gl-offcanvas-overlay"></div>

            <div className="offcanvas-header position-relative">
              <div className="d-flex align-items-center gap-2">
                <span className="gl-icon-box"><i className="bi bi-lightning-charge-fill"></i></span>
                <span className="gl-brand fs-5">GymLocator</span>
              </div>
              <button type="button" className="btn-close btn-close-white" aria-label="Cerrar" onClick={() => setCuentaAbierta(false)}></button>
            </div>

            <div className="offcanvas-body position-relative d-flex flex-column px-4 pb-4">
              <h2 id="gl-cuenta-titulo" className="h3 gl-brand">Mi Cuenta</h2>
              <p className="gl-brand-muted mb-4">Accede a tu cuenta o crea una nueva</p>

              <div className="d-grid gap-3">
                <button className="btn gl-offcanvas-item d-flex align-items-center gap-3 text-start" onClick={() => irA('/login')}>
                  <span className="gl-icon-box"><i className="bi bi-person-fill"></i></span>
                  Iniciar Sesión
                </button>
                <button className="btn btn-brand d-flex align-items-center gap-3 text-start py-3" onClick={() => irA('/register')}>
                  <span className="gl-icon-box gl-icon-box-dark"><i className="bi bi-person-plus-fill"></i></span>
                  Registrarse
                </button>
              </div>

              <div className="mt-auto pt-4 border-top gl-border-brand">
                <p className="small text-center gl-brand-muted mb-0">GymLocator · Bogotá, Colombia</p>
              </div>
            </div>
          </div>
          <div className="offcanvas-backdrop fade show" onClick={() => setCuentaAbierta(false)}></div>
        </>
      )}
    </>
  )
}