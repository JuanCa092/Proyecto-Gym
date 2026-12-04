import { useEffect, useState } from 'react'

const EMPTY_USERS = []
const ROLES = ['CLIENTE', 'ENTRENADOR', 'ENCARGADO_TI', 'ADMIN']
const ROLE_LABELS = {
  CLIENTE: 'Cliente',
  ENTRENADOR: 'Entrenador',
  ENCARGADO_TI: 'Encargado TI',
  ADMIN: 'Administrador',
}
const ROLE_ICONS = {
  CLIENTE: 'bi-person-fill',
  ENTRENADOR: 'bi-lightning-charge-fill',
  ENCARGADO_TI: 'bi-gear-fill',
  ADMIN: 'bi-shield-fill',
}

export default function UsuariosView({ usuarios = EMPTY_USERS, onSelectUsuario = null }) {
  const listaSegura = Array.isArray(usuarios) ? usuarios : EMPTY_USERS
  const [usuariosActuales, setUsuariosActuales] = useState(listaSegura)
  const [filtroRol, setFiltroRol] = useState('TODOS')

  useEffect(() => {
    setUsuariosActuales(listaSegura)
  }, [listaSegura])

  const conteos = ROLES.reduce(
    (resultado, rol) => ({
      ...resultado,
      [rol]: usuariosActuales.filter((usuario) => usuario.rol === rol).length,
    }),
    { TODOS: usuariosActuales.length },
  )
  const filtrados =
    filtroRol === 'TODOS'
      ? usuariosActuales
      : usuariosActuales.filter((usuario) => usuario.rol === filtroRol)

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '72rem' }}>
        <div className="mb-4">
          <h2 className="fs-2 mb-1">Usuarios</h2>
          <p className="text-body-secondary mb-0">
            {usuariosActuales.length} usuarios registrados
          </p>
        </div>

        {usuariosActuales.length === 0 ? (
          <div className="card d-flex flex-column align-items-center justify-content-center py-5 text-center">
            <i className="bi bi-person-check fs-2 text-body-tertiary"></i>
            <p className="mt-2 mb-0">No hay usuarios registrados.</p>
          </div>
        ) : (
          <>
            <div className="row row-cols-2 row-cols-md-5 g-3 mb-4">
              {[
                { key: 'TODOS', label: 'Total', className: '' },
                { key: 'CLIENTE', label: 'Clientes', className: 'gl-rol-cliente-text' },
                { key: 'ENTRENADOR', label: 'Entrenadores', className: 'gl-rol-entrenador-text' },
                { key: 'ENCARGADO_TI', label: 'Encargados TI', className: 'gl-rol-ti-text' },
                { key: 'ADMIN', label: 'Administradores', className: 'gl-rol-admin-text' },
              ].map(({ key, label, className }) => (
                <div className="col" key={key}>
                  <div className="card p-3 h-100">
                    <p className={`fs-3 fw-semibold mb-0 ${className}`}>{conteos[key]}</p>
                    <p className="small text-body-secondary mb-0 mt-1">{label}</p>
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
                  aria-pressed={filtroRol === rol}
                >
                  {rol === 'TODOS' ? 'Todos' : ROLE_LABELS[rol]}
                  <span className="ms-1 small opacity-75">({conteos[rol]})</span>
                </button>
              ))}
            </div>

            <div className="card overflow-hidden">
              <ul className="list-group list-group-flush">
                {filtrados.map((usuario) => (
                  <li key={usuario.id_usuario}>
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-4 py-3 text-left gl-user-row"
                      onClick={() => onSelectUsuario?.(usuario)}
                      disabled={!onSelectUsuario}
                    >
                      <span className="gl-user-avatar">
                        <i className={`bi ${ROLE_ICONS[usuario.rol] ?? ROLE_ICONS.CLIENTE}`}></i>
                      </span>
                      <span className="flex-grow-1 text-start" style={{ minWidth: 0 }}>
                        <span className="d-flex align-items-center flex-wrap gap-2 mb-1">
                          <span className="small fw-medium text-truncate">
                            {`${usuario.nombre ?? ''} ${usuario.apellido ?? ''}`.trim()}
                          </span>
                          <span className={`badge rounded-pill border gl-rol gl-rol-${usuario.rol?.toLowerCase()}`}>
                            {ROLE_LABELS[usuario.rol] ?? usuario.rol}
                          </span>
                          {usuario.especializacion && (
                            <span className="small text-body-secondary d-none d-sm-inline">
                              · {usuario.especializacion}
                            </span>
                          )}
                        </span>
                        <span className="d-flex flex-wrap column-gap-4 row-gap-1 small text-body-secondary">
                          <span className="d-flex align-items-center gap-1">
                            <i className="bi bi-envelope"></i>{usuario.email}
                          </span>
                          {usuario.telefono && (
                            <span className="d-none d-md-flex align-items-center gap-1">
                              <i className="bi bi-telephone"></i>{usuario.telefono}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="text-end d-none d-md-block">
                        <span className="small text-body-secondary">Estado</span>
                        <span className="small text-capitalize">
                          {usuario.estado === 1 || usuario.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              {filtrados.length === 0 && (
                <div className="py-5 text-center">
                  <i className="bi bi-person-check fs-2 text-body-tertiary"></i>
                  <p className="small text-body-secondary mt-2 mb-0">
                    No hay usuarios con este filtro.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
