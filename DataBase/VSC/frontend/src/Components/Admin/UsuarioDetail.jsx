import { useEffect, useState } from 'react'
import { useGymData } from '../../context/GymDataContext'

const ROLE_LABELS = {
  CLIENTE: 'Cliente',
  ENTRENADOR: 'Entrenador',
  ENCARGADO_TI: 'Encargado TI',
  ADMIN: 'Administrador',
}

export default function UsuarioDetail({ usuario = null, onVolver = null }) {
  const gym = useGymData()
  const [editando, setEditando] = useState(false)
  const [form, setForm] = useState({})
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    if (usuario) {
      setForm({
        nombre: usuario.nombre || '',
        apellido: usuario.apellido || '',
        tipo_doc: usuario.tipo_doc || 'CC',
        num_doc: usuario.num_doc || '',
        email: usuario.email || '',
        telefono: usuario.telefono || '',
        estado: usuario.estado === 1 || usuario.estado === 'activo' ? 1 : 0,
      })
    }
  }, [usuario?.id_usuario])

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
    { label: 'Tipo de documento', value: usuario.tipo_doc || '—', icon: 'bi-card-text' },
    { label: 'Número de documento', value: usuario.num_doc || '—', icon: 'bi-123' },
    { label: 'Rol', value: ROLE_LABELS[usuario.rol] ?? usuario.rol ?? '—', icon: 'bi-shield' },
    { label: 'Estado', value: usuario.estado === 1 || usuario.estado === 'activo' ? 'Activo' : 'Inactivo', icon: 'bi-check-circle' },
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

            {mensaje && <div className="alert alert-dark border-warning py-2">{mensaje}</div>}

            <div className="d-flex gap-2 mb-4">
              <button type="button" className="btn btn-outline-warning" onClick={() => setEditando((actual) => !actual)}>
                <i className="bi bi-pencil me-2"></i>{editando ? 'Cancelar edición' : 'Editar usuario'}
              </button>
              {usuario.id_usuario !== 1 && usuario.rol !== 'ADMIN' && (
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar al usuario ${usuario.nombre} ${usuario.apellido}?`)) {
                      const resultado = gym.eliminarUsuario(usuario.id_usuario)
                      setMensaje(resultado.mensaje || 'Usuario eliminado.')
                      if (resultado.ok) onVolver?.()
                    }
                  }}
                >
                  <i className="bi bi-trash me-2"></i>Eliminar usuario
                </button>
              )}
            </div>

            {editando && (
              <div className="card p-3 mb-4">
                <div className="row g-3">
                  {[
                    ['nombre', 'Nombre', 'text'],
                    ['apellido', 'Apellido', 'text'],
                    ['num_doc', 'Número de documento', 'text'],
                    ['email', 'Correo', 'email'],
                    ['telefono', 'Teléfono', 'tel'],
                  ].map(([campo, etiqueta, tipo]) => (
                    <div className="col-12 col-md-6" key={campo}>
                      <label className="form-label" htmlFor={`editar-${campo}`}>{etiqueta}</label>
                      <input
                        id={`editar-${campo}`}
                        type={tipo}
                        className="form-control"
                        value={form[campo] || ''}
                        onChange={(event) => setForm((actual) => ({ ...actual, [campo]: event.target.value }))}
                      />
                    </div>
                  ))}
                  <div className="col-12 col-md-6">
                    <label className="form-label" htmlFor="editar-tipo-doc">Tipo de documento</label>
                    <select
                      id="editar-tipo-doc"
                      className="form-select"
                      value={form.tipo_doc}
                      onChange={(event) => setForm((actual) => ({ ...actual, tipo_doc: event.target.value }))}
                    >
                      {['CC', 'CE', 'TI', 'PAS', 'NIT'].map((tipo) => <option key={tipo}>{tipo}</option>)}
                    </select>
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label" htmlFor="editar-estado">Estado</label>
                    <select
                      id="editar-estado"
                      className="form-select"
                      value={form.estado}
                      onChange={(event) => setForm((actual) => ({ ...actual, estado: Number(event.target.value) }))}
                    >
                      <option value={1}>Activo</option>
                      <option value={0}>Inactivo</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Rol (solo lectura)</label>
                    <input className="form-control" value={usuario.rol || ''} disabled />
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-brand mt-3"
                  onClick={() => {
                    const resultado = gym.actualizarUsuario(usuario.id_usuario, form)
                    setMensaje(resultado.ok ? 'Usuario actualizado correctamente.' : resultado.mensaje)
                    if (resultado.ok) setEditando(false)
                  }}
                >
                  Guardar cambios
                </button>
              </div>
            )}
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
