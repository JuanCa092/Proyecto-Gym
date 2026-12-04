import { useEffect, useState } from 'react'
const ROL_ETIQUETA = {
  ENTRENADOR: 'Entrenador',
  ADMIN: 'Administrador',
  ENCARGADO_TI: 'Encargado TIC',
}

const ROL_DESCRIPCION = {
  ENTRENADOR: 'Gestión de clases y rutinas',
  ADMIN: 'Acceso total al panel',
  ENCARGADO_TI: 'Gestión TIC de sedes y usuarios',
}

const TIPO_DOC_ETIQUETA = { CC: 'CC', PAS: 'Pasaporte' }

const formVacio = () => ({
  nombre: '', apellido: '', rol: '',
  email: '', telefono: '', tipo_doc: 'CC', num_doc: '',
  especializaciones: [],
})

const EMPTY_LIST = []

export default function RegistrarUsuarioView({
  cuentasCreadas = EMPTY_LIST,
  especialidades = EMPTY_LIST,
  usuarioActual = null,
  onCrearCuenta = null,
  soloEntrenador = false,
  soloTIC = false,
}) {
  const [cuentasActuales, setCuentasActuales] = useState(cuentasCreadas)
  const [form, setForm] = useState(() => ({
    ...formVacio(),
    rol: soloEntrenador ? 'ENTRENADOR' : soloTIC ? 'ENCARGADO_TI' : '',
  }))
  const [errores, setErrores] = useState({})
  const [errorOperacion, setErrorOperacion] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false)
  const [pestana, setPestana] = useState('form') // 'form' | 'historial'

  useEffect(() => {
    setCuentasActuales(cuentasCreadas)
  }, [cuentasCreadas])

  const alternarEspecialidad = (s) => {
    setForm((f) => {
      const tiene = f.especializaciones.includes(s)
      if (tiene) return { ...f, especializaciones: f.especializaciones.filter((x) => x !== s) }
      if (f.especializaciones.length >= 2) return f // máximo 2
      return { ...f, especializaciones: [...f.especializaciones, s] }
    })
  }

  const validar = () => {
    const e = {}
    if (!form.nombre.trim())   e.nombre = 'El nombre es obligatorio'
    if (!form.apellido.trim()) e.apellido = 'El apellido es obligatorio'
    if (!form.rol)             e.rol = 'Selecciona un tipo de cuenta'
    if (!form.email.trim())    e.email = 'El correo es obligatorio'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Correo inválido'
    if (!form.telefono.trim()) e.telefono = 'El teléfono es obligatorio'
    if (!form.num_doc.trim())  e.num_doc = 'El número de identificación es obligatorio'
    if (form.rol === 'ENTRENADOR' && form.especializaciones.length === 0) {
      e.especializaciones = 'Selecciona al menos una especialidad'
    }
    setErrores(e)
    return Object.keys(e).length === 0
  }

  const enviar = () => {
    if (!validar()) return
    setErrorOperacion('')
    setMostrarConfirmar(true)
  }

  const confirmar = async () => {
    if (!onCrearCuenta) {
      setErrorOperacion('No se configuró la acción para registrar usuarios.')
      return
    }

    const cuenta = {
      nombre: form.nombre,
      apellido: form.apellido,
      rol: form.rol,
      email: form.email,
      telefono: form.telefono,
      tipo_doc: form.tipo_doc,
      num_doc: form.num_doc,
      especializaciones: form.especializaciones,
      creado_por: usuarioActual
        ? `${usuarioActual.nombre} ${usuarioActual.apellido}`.trim()
        : 'Administrador',
    }
    setGuardando(true)
    setErrorOperacion('')
    try {
      await onCrearCuenta(cuenta)
      setForm({
        ...formVacio(),
        rol: soloEntrenador ? 'ENTRENADOR' : soloTIC ? 'ENCARGADO_TI' : '',
      })
      setErrores({})
      setMostrarConfirmar(false)
      setPestana('historial')
    } catch (error) {
      setErrorOperacion(error?.message || 'No se pudo registrar la cuenta.')
    } finally {
      setGuardando(false)
    }
  }

  const limpiar = () => {
    setForm({
      ...formVacio(),
      rol: soloEntrenador ? 'ENTRENADOR' : soloTIC ? 'ENCARGADO_TI' : '',
    })
    setErrores({})
    setErrorOperacion('')
  }

  /* Helpers del formulario */
  const cambiar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  const claseCampo = (campo) => `form-control ${errores[campo] ? 'is-invalid' : ''}`
  const mensajeError = (campo) =>
    errores[campo] ? <div className="invalid-feedback d-block">{errores[campo]}</div> : null

  const claseIconoRol = (rol, activo = true) => {
    if (!activo) return 'gl-info-muted'
    return rol === 'ADMIN' ? 'gl-info-purple' : 'gl-info-brand'
  }

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '56rem' }}>
        {/* Encabezado */}
        <div className="mb-4">
          <h2 className="fs-2 mb-1">
            {soloEntrenador ? 'Registrar Entrenador' : soloTIC ? 'Registrar Encargado TIC' : 'Registrar usuario'}
          </h2>
          <p className="text-body-secondary mb-0">Crea cuentas de entrenadores y administradores</p>
        </div>

        {/* Pestañas */}
        <div className="gl-tabs d-inline-flex gap-1 p-1 mb-4">
          <button
            type="button"
            className={`gl-tab ${pestana === 'form' ? 'is-active' : ''}`}
            onClick={() => setPestana('form')}
          >
            <i className="bi bi-person-plus"></i> Nuevo registro
          </button>
          <button
            type="button"
            className={`gl-tab ${pestana === 'historial' ? 'is-active' : ''}`}
            onClick={() => setPestana('historial')}
          >
            <i className="bi bi-clock-history"></i> Historial ({cuentasActuales.length})
          </button>
        </div>

        {/* ── Pestaña: formulario ── */}
        {pestana === 'form' && (
          <div className="card p-4">
            <div className="d-flex align-items-center gap-2 mb-4">
              <span className="gl-info-icon gl-info-blue">
                <i className="bi bi-person-plus fs-5"></i>
              </span>
              <div>
                <h3 className="h6 fw-medium mb-0">Información de la cuenta</h3>
                <p className="small text-body-secondary mb-0">
                  Todos los campos marcados con * son obligatorios
                </p>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-person"></i> Nombre *
                </label>
                <input
                  className={claseCampo('nombre')}
                  value={form.nombre}
                  onChange={cambiar('nombre')}
                  placeholder="Ej. Carlos"
                />
                {mensajeError('nombre')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-person"></i> Apellido *
                </label>
                <input
                  className={claseCampo('apellido')}
                  value={form.apellido}
                  onChange={cambiar('apellido')}
                  placeholder="Ej. Mendoza"
                />
                {mensajeError('apellido')}
              </div>

              {/* Tipo de cuenta */}
              <div className="col-12">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-shield"></i> Tipo de cuenta *
                </label>
                <div className="row g-3">
                  {(soloEntrenador ? ['ENTRENADOR'] : soloTIC ? ['ENCARGADO_TI'] : ['ENTRENADOR', 'ADMIN']).map((rol) => {
                    const seleccionado = form.rol === rol
                    return (
                      <div className="col-6" key={rol}>
                        <button
                          type="button"
                          className={`gl-type-option ${rol === 'ADMIN' ? 'is-admin' : 'is-entrenador'} ${seleccionado ? 'is-selected' : ''}`}
                          onClick={() => setForm((f) => ({ ...f, rol, especializaciones: [] }))}
                        >
                          <span className={`gl-info-icon gl-info-icon-lg ${claseIconoRol(rol, seleccionado)}`}>
                            <i className={`bi ${rol === 'ADMIN' ? 'bi-shield-fill' : 'bi-lightning-charge-fill'}`}></i>
                          </span>
                          <div className="flex-grow-1 gl-min-w-0">
                            <p className={`small fw-medium mb-0 ${seleccionado ? '' : 'text-body-secondary'}`}>
                              {ROL_ETIQUETA[rol]}
                            </p>
                            <p className="text-body-secondary mb-0" style={{ fontSize: '0.75rem' }}>
                              {ROL_DESCRIPCION[rol]}
                            </p>
                          </div>
                          {seleccionado && (
                            <i className={`bi bi-check-lg ${rol === 'ADMIN' ? 'gl-rol-admin-text' : 'gl-rol-entrenador-text'}`}></i>
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>
                {mensajeError('rol')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-envelope"></i> Correo electrónico *
                </label>
                <input
                  type="email"
                  className={claseCampo('email')}
                  value={form.email}
                  onChange={cambiar('email')}
                  placeholder="correo@gymlocator.com"
                />
                {mensajeError('email')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-telephone"></i> Teléfono *
                </label>
                <input
                  className={claseCampo('telefono')}
                  value={form.telefono}
                  onChange={cambiar('telefono')}
                  placeholder="+57 300 000 0000"
                />
                {mensajeError('telefono')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-card-text"></i> Tipo de identificación *
                </label>
                <div className="d-flex gap-2">
                  {['CC', 'PAS'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`gl-chip-btn flex-fill ${form.tipo_doc === t ? 'is-selected' : ''}`}
                      onClick={() => setForm((f) => ({ ...f, tipo_doc: t }))}
                    >
                      {TIPO_DOC_ETIQUETA[t]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-card-text"></i> Número de identificación *
                </label>
                <input
                  className={claseCampo('num_doc')}
                  value={form.num_doc}
                  onChange={cambiar('num_doc')}
                  placeholder="1234567890"
                />
                {mensajeError('num_doc')}
              </div>

              {/* Especialidades: solo para entrenadores */}
              {form.rol === 'ENTRENADOR' && (
                <div className="col-12">
                  <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                    <i className="bi bi-lightning-charge"></i> Especialidades *
                    <span className="opacity-75">
                      — selecciona hasta 2 ({form.especializaciones.length}/2)
                    </span>
                  </label>
                  <div className="d-flex flex-wrap gap-2">
                    {especialidades.map((s) => {
                      const seleccionada = form.especializaciones.includes(s)
                      const bloqueada = !seleccionada && form.especializaciones.length >= 2
                      return (
                        <button
                          key={s}
                          type="button"
                          className={`gl-esp-chip ${seleccionada ? 'is-selected' : ''}`}
                          disabled={bloqueada}
                          onClick={() => alternarEspecialidad(s)}
                        >
                          {seleccionada && <span className="me-1">✓</span>}
                          {s}
                        </button>
                      )
                    })}
                  </div>
                  {mensajeError('especializaciones')}
                </div>
              )}
            </div>

            {errorOperacion && (
              <p className="text-danger small mt-3 mb-0" role="alert">{errorOperacion}</p>
            )}

            {/* Acciones */}
            <div className="d-flex justify-content-end gap-3 mt-4 pt-4 border-top">
              <button type="button" className="btn btn-outline-secondary" onClick={limpiar}>
                Limpiar
              </button>
              <button type="button" className="btn btn-admin d-flex align-items-center gap-2" onClick={enviar}>
                <i className="bi bi-person-plus"></i>
                Registrar cuenta
              </button>
            </div>
          </div>
        )}

        {/* ── Pestaña: historial ── */}
        {pestana === 'historial' && (
          <div>
            {cuentasActuales.length === 0 ? (
              <div className="card d-flex flex-column align-items-center justify-content-center py-5 text-center">
                <span className="gl-info-icon gl-info-muted mb-3" style={{ width: 56, height: 56, borderRadius: '50%', fontSize: '1.5rem' }}>
                  <i className="bi bi-clock-history"></i>
                </span>
                <p className="mb-1">Sin cuentas registradas</p>
                <p className="small text-body-secondary mb-0">
                  Las cuentas que crees aparecerán aquí con su historial.
                </p>
                <button
                  type="button"
                  className="btn btn-link text-decoration-none small mt-3 d-flex align-items-center gap-2"
                  onClick={() => setPestana('form')}
                >
                  <i className="bi bi-person-plus"></i> Crear primera cuenta
                </button>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {[...cuentasActuales].reverse().map((cuenta) => (
                  <div key={cuenta.id_usuario} className="card p-4">
                    <div className="d-flex align-items-start justify-content-between gap-3">
                      <div className="d-flex align-items-start gap-3 gl-min-w-0">
                        <span className={`gl-info-icon gl-info-icon-lg ${claseIconoRol(cuenta.rol)}`}>
                          <i className={`bi ${cuenta.rol === 'ADMIN' ? 'bi-shield-fill' : 'bi-lightning-charge-fill'}`}></i>
                        </span>
                        <div className="gl-min-w-0">
                          <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                            <p className="fw-medium mb-0">{cuenta.nombre} {cuenta.apellido}</p>
                            <span className={`badge rounded-pill border gl-rol gl-rol-${cuenta.rol.toLowerCase()}`}>
                              {ROL_ETIQUETA[cuenta.rol]}
                            </span>
                          </div>
                          <div className="d-flex flex-wrap column-gap-4 row-gap-1 small text-body-secondary">
                            <span className="d-flex align-items-center gap-1">
                              <i className="bi bi-envelope"></i>{cuenta.email}
                            </span>
                            <span className="d-flex align-items-center gap-1">
                              <i className="bi bi-telephone"></i>{cuenta.telefono}
                            </span>
                            <span className="d-flex align-items-center gap-1">
                              <i className="bi bi-card-text"></i>
                              {TIPO_DOC_ETIQUETA[cuenta.tipo_doc]} {cuenta.num_doc}
                            </span>
                          </div>
                          {cuenta.especializaciones.length > 0 && (
                            <div className="d-flex flex-wrap gap-2 mt-2">
                              {cuenta.especializaciones.map((s) => (
                                <span key={s} className="gl-brand-chip">{s}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-end flex-shrink-0">
                        <p className="small text-body-secondary d-flex align-items-center justify-content-end gap-1 mb-0">
                          <i className="bi bi-calendar3"></i>{cuenta.fecha_creacion}
                        </p>
                        <p className="small text-body-secondary mt-1 mb-0">
                          por <span className="text-body">{cuenta.creado_por}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Modal de confirmación ── */}
      {mostrarConfirmar && (
        <>
          <div className="modal-backdrop fade show gl-modal-backdrop"></div>
          <div
            className="modal d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            onClick={() => setMostrarConfirmar(false)}
          >
            <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content gl-modal-content">
                <div className="modal-header gl-modal-header">
                  <div className="d-flex align-items-center gap-2">
                    <span className="gl-info-icon gl-info-blue" style={{ width: 32, height: 32 }}>
                      <i className="bi bi-person-plus"></i>
                    </span>
                    <div>
                      <p className="small fw-medium mb-0">Confirmar registro</p>
                      <p className="text-body-secondary mb-0" style={{ fontSize: '0.75rem' }}>
                        Revisa la información antes de crear
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={() => setMostrarConfirmar(false)}
                  ></button>
                </div>

                <div className="modal-body px-4 py-4 d-flex flex-column gap-3">
                  <div className="text-center">
                    <span className={`badge rounded-pill border gl-rol gl-rol-${form.rol.toLowerCase()} fs-6 px-3 py-2`}>
                      {ROL_ETIQUETA[form.rol]}
                    </span>
                  </div>

                  {[
                    { etiqueta: 'Nombre completo', valor: `${form.nombre} ${form.apellido}` },
                    { etiqueta: 'Correo',          valor: form.email },
                    { etiqueta: 'Teléfono',        valor: form.telefono },
                    { etiqueta: 'Identificación',  valor: `${TIPO_DOC_ETIQUETA[form.tipo_doc]} ${form.num_doc}` },
                  ].map(({ etiqueta, valor }) => (
                    <div key={etiqueta} className="d-flex align-items-start justify-content-between gap-3">
                      <span className="small text-body-secondary flex-shrink-0">{etiqueta}</span>
                      <span className="small text-end text-truncate" style={{ maxWidth: 220 }}>{valor}</span>
                    </div>
                  ))}

                  {form.especializaciones.length > 0 && (
                    <div className="d-flex align-items-start justify-content-between gap-3">
                      <span className="small text-body-secondary flex-shrink-0">Especialidades</span>
                      <div className="d-flex flex-wrap justify-content-end gap-2">
                        {form.especializaciones.map((s) => (
                          <span key={s} className="gl-brand-chip">{s}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="alert alert-warning d-flex align-items-start gap-2 py-2 mb-0" role="alert">
                    <i className="bi bi-exclamation-circle mt-1"></i>
                    <span className="small">
                      ¿Estás seguro que deseas crear esta cuenta? Una vez creada, el usuario recibirá
                      sus credenciales de acceso.
                    </span>
                  </div>
                  {errorOperacion && (
                    <p className="text-danger small mb-0" role="alert">{errorOperacion}</p>
                  )}
                </div>

                <div className="modal-footer gl-modal-footer gap-3">
                  <button
                    type="button"
                    className="btn btn-outline-secondary flex-fill m-0"
                    onClick={() => setMostrarConfirmar(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    className="btn btn-admin flex-fill m-0 d-flex align-items-center justify-content-center gap-2"
                    onClick={confirmar}
                    disabled={guardando}
                  >
                    <i className="bi bi-check-lg"></i>
                    {guardando ? 'Registrando…' : 'Sí, crear cuenta'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}