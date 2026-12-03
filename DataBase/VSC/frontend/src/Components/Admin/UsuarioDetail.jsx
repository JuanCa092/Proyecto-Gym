const ROLE_LABELS = {
  CLIENTE: 'Cliente',
  ENTRENADOR: 'Entrenador',
  ENCARGADO_TI: 'Encargado TI',
  ADMIN: 'Administrador',
}

export default function UsuarioDetail({ usuario = null, onVolver = null }) {
  if (!usuario) {
    return (
      <section className="flex-grow-1 overflow-auto bg-body">
        <div className="container py-4" style={{ maxWidth: '56rem' }}>
          <button type="button" className="gl-back mb-4" onClick={() => onVolver?.()}>
            <i className="bi bi-arrow-left"></i>
            Volver a Usuarios
          </button>
          <div className="card p-5 text-center">
            <p className="mb-0">No se encontró el usuario solicitado.</p>
          </div>
        </div>
      </section>
    )
  }

  const datos = [
    { label: 'Correo electrónico', value: usuario.email || '—', icon: 'bi-envelope' },
    { label: 'Teléfono', value: usuario.telefono || '—', icon: 'bi-telephone' },
    { label: 'Rol', value: ROLE_LABELS[usuario.rol] ?? usuario.rol ?? '—', icon: 'bi-shield' },
    { label: 'Estado', value: usuario.estado || '—', icon: 'bi-check-circle' },
  ]

  return (
    <section className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '56rem' }}>
        <button type="button" className="gl-back mb-4" onClick={() => onVolver?.()}>
          <i className="bi bi-arrow-left"></i>
          Volver a Usuarios
        </button>

        <div className="card p-4 p-md-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <span className="gl-user-avatar gl-user-avatar-lg">
              <i className="bi bi-person-fill"></i>
            </span>
            <div>
              <h2 className="text-2xl text-foreground font-semibold mb-1">
                {`${usuario.nombre ?? ''} ${usuario.apellido ?? ''}`.trim()}
              </h2>
              <p className="text-body-secondary mb-0">
                {ROLE_LABELS[usuario.rol] ?? usuario.rol ?? 'Usuario'}
              </p>
            </div>
          </div>

          <div className="row g-3">
            {datos.map(({ label, value, icon }) => (
              <div className="col-12 col-md-6" key={label}>
                <div className="card p-3 h-100">
                  <p className="gl-label mb-2">
                    <i className={`bi ${icon} me-2`}></i>{label}
                  </p>
                  <p className="mb-0 break-words">{value}</p>
                </div>
              </div>
            ))}
            {usuario.especializacion && (
              <div className="col-12">
                <div className="card p-3">
                  <p className="gl-label mb-2">Especialización</p>
                  <p className="mb-0">{usuario.especializacion}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
