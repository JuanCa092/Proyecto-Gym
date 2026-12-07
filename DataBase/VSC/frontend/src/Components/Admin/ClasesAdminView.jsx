import { useEffect, useState } from 'react'
/* Etiqueta tintada por especialidad: fondo, texto y borde a partir de un color base */
const etiqueta = (r, g, b, texto) => ({
  background: `rgba(${r}, ${g}, ${b}, .1)`,
  color: texto,
  borderColor: `rgba(${r}, ${g}, ${b}, .2)`,
})

const ESPECIALIDAD_ETIQUETAS = {
  'Fitness General': etiqueta(59, 130, 246, '#60a5fa'),
  'CrossFit':        etiqueta(249, 115, 22, '#fb923c'),
  'Yoga':            etiqueta(168, 85, 247, '#c084fc'),
  'Boxeo':           etiqueta(239, 68, 68, '#f87171'),
  'Natación':        etiqueta(6, 182, 212, '#22d3ee'),
  'Musculación':     etiqueta(234, 179, 8, '#facc15'),
  'Pilates':         etiqueta(236, 72, 153, '#f472b6'),
  'Spinning':        etiqueta(34, 197, 94, '#4ade80'),
  'Funcional':       etiqueta(20, 184, 166, '#2dd4bf'),
  'Halterofilia':    etiqueta(99, 102, 241, '#818cf8'),
  'Artes Marciales': etiqueta(100, 116, 139, '#94a3b8'),
  'Calistenia':      etiqueta(132, 204, 22, '#a3e635'),
}
const ETIQUETA_POR_DEFECTO = etiqueta(100, 116, 139, '#94a3b8')

const formVacio = () => ({
  nombre: '', descripcion: '', especialidad: '',
  horario: '', id_empleado: null, duracion: '60 min', nivel: 'Todos los niveles',
})

const EMPTY_LIST = []

export default function ClasesAdminView({
  clases = EMPTY_LIST,
  especialidades = EMPTY_LIST,
  horarios = EMPTY_LIST,
  duraciones = EMPTY_LIST,
  niveles = EMPTY_LIST,
  entrenadores = EMPTY_LIST,
  onCrearClase = null,
  onActualizarClase = null,
}) {
  const [clasesActuales, setClasesActuales] = useState(clases)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState(formVacio())
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    setClasesActuales(clases)
  }, [clases])

  const editando = editandoId !== null

  const entrenadoresDisponibles = form.especialidad
    ? entrenadores.filter((entrenador) => entrenador.especialidad === form.especialidad)
    : []

  const cambiarEspecialidad = (valor) =>
    setForm((f) => ({ ...f, especialidad: valor, id_empleado: null }))

  const abrirCrear = () => {
    setEditandoId(null)
    setForm(formVacio())
    setErrores({})
    setMostrarForm(true)
  }

  const abrirEditar = (clase) => {
    setEditandoId(clase.id_clase)
    setForm({
      nombre: clase.nombre,
      descripcion: clase.descripcion ?? '',
      especialidad: clase.especialidad,
      horario: clase.horario,
      id_empleado: clase.id_empleado ?? null,
      duracion: clase.duracion,
      nivel: clase.nivel,
    })
    setErrores({})
    setMostrarForm(true)
  }

  const cancelar = () => {
    setMostrarForm(false)
    setEditandoId(null)
    setErrores({})
  }

  const validar = () => {
    const e = {}
    if (!form.nombre.trim())      e.nombre = 'El título es obligatorio'
    if (!form.descripcion.trim()) e.descripcion = 'La descripción es obligatoria'
    if (!form.especialidad)       e.especialidad = 'Selecciona una especialidad'
    if (!form.horario)            e.horario = 'Selecciona un horario'
    if (form.id_empleado && form.horario) {
      const choque = clasesActuales.find(
        (c) =>
          c.id_clase !== editandoId &&
          c.id_empleado === form.id_empleado &&
          c.horario === form.horario,
      )
      if (choque) {
        e.conflict = `El entrenador ya tiene la clase "${choque.nombre}" a las ${form.horario}.`
      }
    }
    setErrores(e)
    return Object.keys(e).length === 0
  }

  const enviar = async () => {
    if (!validar()) return

    const guardar = editando ? onActualizarClase : onCrearClase
    if (!guardar) {
      setErrores((actuales) => ({
        ...actuales,
        submit: 'No se configuró la acción para guardar clases.',
      }))
      return
    }

    const existente = editando
      ? clasesActuales.find((clase) => clase.id_clase === editandoId)
      : null
    const entrenador = form.id_empleado
      ? entrenadores.find((item) => item.id_empleado === form.id_empleado)
      : null

    const clase = {
      ...existente,
      ...(editando ? { id_clase: editandoId } : {}),
      nombre: form.nombre,
      descripcion: form.descripcion,
      especialidad: form.especialidad,
      horario: form.horario,
      id_empleado: form.id_empleado ?? null,
      nombre_entrenador: entrenador?.nombre ?? 'Sin asignar',
      duracion: form.duracion,
      nivel: form.nivel,
      estado: existente?.estado ?? 'activo',
    }

    setGuardando(true)
    try {
      await guardar(clase)
      setForm(formVacio())
      setErrores({})
      setMostrarForm(false)
      setEditandoId(null)
    } catch (error) {
      setErrores((actuales) => ({
        ...actuales,
        submit: error?.message || 'No se pudo guardar la clase.',
      }))
    } finally {
      setGuardando(false)
    }
  }

  /* Helpers del formulario */
  const cambiar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  const claseCampo = (base, campo) => `${base} ${errores[campo] ? 'is-invalid' : ''}`
  const mensajeError = (campo) =>
    errores[campo] ? <div className="invalid-feedback d-block">{errores[campo]}</div> : null

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '72rem' }}>
        {/* Encabezado */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <div>
            <h2 className="fs-2 mb-1">Clases de entrenamiento</h2>
            <p className="text-body-secondary mb-0">{clasesActuales.length} clases creadas</p>
          </div>
          <button type="button" className="btn btn-admin d-flex align-items-center gap-2" onClick={abrirCrear}>
            <i className="bi bi-plus-lg"></i> Nueva Clase
          </button>
        </div>

        {/* Formulario crear / editar */}
        {mostrarForm && (
          <div className="card gl-form-card p-4 mb-4 shadow">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h3 className="h6 d-flex align-items-center gap-2 mb-0">
                {editando ? (
                  <><i className="bi bi-pencil text-primary fs-5"></i> Editar clase</>
                ) : (
                  <><i className="bi bi-plus-lg text-primary fs-5"></i> Crear clase de entrenamiento</>
                )}
              </h3>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={cancelar}></button>
            </div>

            {errores.conflict && (
              <div className="alert alert-danger d-flex align-items-start gap-2 py-2 mb-3" role="alert">
                <i className="bi bi-exclamation-circle mt-1"></i>
                <span className="small">{errores.conflict}</span>
              </div>
            )}

            <div className="row g-3">
              <div className="col-12">
                <label className="form-label small text-body-secondary">Título *</label>
                <input
                  className={claseCampo('form-control', 'nombre')}
                  value={form.nombre}
                  onChange={cambiar('nombre')}
                  placeholder="Ej. Full Body Power"
                />
                {mensajeError('nombre')}
              </div>

              <div className="col-12">
                <label className="form-label small text-body-secondary">Descripción *</label>
                <textarea
                  className={claseCampo('form-control', 'descripcion')}
                  value={form.descripcion}
                  onChange={cambiar('descripcion')}
                  rows={3}
                  style={{ resize: 'none' }}
                  placeholder="Describe de qué trata la clase..."
                />
                {mensajeError('descripcion')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Especialidad *</label>
                <select
                  className={claseCampo('form-select', 'especialidad')}
                  value={form.especialidad}
                  onChange={(e) => cambiarEspecialidad(e.target.value)}
                >
                  <option value="">Seleccionar especialidad</option>
                  {especialidades.map((especialidad) => (
                    <option key={especialidad} value={especialidad}>{especialidad}</option>
                  ))}
                </select>
                {mensajeError('especialidad')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Horario *</label>
                <select
                  className={claseCampo('form-select', 'horario')}
                  value={form.horario}
                  onChange={cambiar('horario')}
                >
                  <option value="">Seleccionar horario</option>
                  {horarios.map((horario) => <option key={horario} value={horario}>{horario}</option>)}
                </select>
                {mensajeError('horario')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Duración</label>
                <select className="form-select" value={form.duracion} onChange={cambiar('duracion')}>
                  {duraciones.map((duracion) => <option key={duracion} value={duracion}>{duracion}</option>)}
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Nivel</label>
                <select className="form-select" value={form.nivel} onChange={cambiar('nivel')}>
                  {niveles.map((nivel) => <option key={nivel} value={nivel}>{nivel}</option>)}
                </select>
              </div>

              {/* Entrenador (opcional) */}
              <div className="col-12">
                <label className="form-label small text-body-secondary">
                  Entrenador{' '}
                  <span className="opacity-50">(opcional — se puede asignar después)</span>
                  {form.especialidad && (
                    <span className="text-primary ms-1">— mostrando entrenadores de {form.especialidad}</span>
                  )}
                </label>

                {!form.especialidad ? (
                  <div className="border rounded-3 px-3 py-2 d-flex align-items-center gap-2 small text-body-secondary">
                    <i className="bi bi-exclamation-circle"></i>
                    Selecciona una especialidad para ver entrenadores disponibles
                  </div>
                ) : (
                  <div className="row g-2">
                    {/* Opción sin entrenador */}
                    <div className="col-12 col-sm-6">
                      <button
                        type="button"
                        className={`gl-trainer-option ${!form.id_empleado ? 'is-selected' : ''}`}
                        onClick={() => setForm((f) => ({ ...f, id_empleado: null }))}
                      >
                        <span className="gl-trainer-avatar gl-trainer-avatar-muted">
                          <i className="bi bi-person"></i>
                        </span>
                        <div className="flex-grow-1 gl-min-w-0">
                          <p className="small fw-medium mb-0">Sin asignar</p>
                          <p className="small text-body-secondary mb-0" style={{ fontSize: '0.75rem' }}>
                            Asignar entrenador después
                          </p>
                        </div>
                        {!form.id_empleado && <i className="bi bi-check-lg text-primary"></i>}
                      </button>
                    </div>

                    {entrenadoresDisponibles.map((t) => (
                      <div className="col-12 col-sm-6" key={t.id_empleado}>
                        <button
                          type="button"
                          className={`gl-trainer-option ${form.id_empleado === t.id_empleado ? 'is-selected' : ''}`}
                          onClick={() => setForm((f) => ({ ...f, id_empleado: t.id_empleado }))}
                        >
                          <span className="gl-trainer-avatar">
                            <i className="bi bi-person-fill"></i>
                          </span>
                          <div className="flex-grow-1 gl-min-w-0">
                            <p className="small fw-medium mb-0">{t.nombre}</p>
                            <p className="small text-body-secondary text-truncate mb-0" style={{ fontSize: '0.75rem' }}>
                              {t.bio ?? t.cargo}
                            </p>
                          </div>
                          {form.id_empleado === t.id_empleado && <i className="bi bi-check-lg text-primary"></i>}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {errores.submit && (
              <p className="text-danger small mt-3 mb-0" role="alert">{errores.submit}</p>
            )}

            <div className="d-flex justify-content-end gap-3 mt-4">
              <button type="button" className="btn btn-outline-secondary" onClick={cancelar}>
                Cancelar
              </button>
              <button type="button" className="btn btn-admin d-flex align-items-center gap-2" onClick={enviar} disabled={guardando}>
                <i className="bi bi-check-lg"></i>
                {guardando ? 'Guardando…' : editando ? 'Guardar cambios' : 'Crear clase'}
              </button>
            </div>
          </div>
        )}

        {/* Listado de clases */}
        {clasesActuales.length === 0 ? (
          <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
            <span className="gl-empty-icon mb-3">
              <i className="bi bi-lightning-charge"></i>
            </span>
            <p className="mb-1">Sin clases creadas</p>
            <p className="small text-body-secondary mb-0">
              Crea la primera clase para empezar a asignarla a tus sedes.
            </p>
          </div>
        ) : (
          <div className="row g-3">
            {clasesActuales.map((clase) => (
              <div className="col-12 col-md-6 col-xl-4" key={clase.id_clase}>
                <div className="card p-4 h-100 d-flex flex-column gap-3">
                  <div className="d-flex align-items-start justify-content-between gap-2">
                    <span
                      className="badge rounded-pill border fw-normal"
                      style={ESPECIALIDAD_ETIQUETAS[clase.especialidad] ?? ETIQUETA_POR_DEFECTO}
                    >
                      {clase.especialidad}
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary flex-shrink-0"
                      title="Editar clase"
                      onClick={() => abrirEditar(clase)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                  </div>

                  <div>
                    <h4 className="h6 fw-medium mb-1">{clase.nombre}</h4>
                    <p className="small text-body-secondary gl-line-clamp-2 mb-0" style={{ lineHeight: 1.6 }}>
                      {clase.descripcion}
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    <span className="gl-pill"><i className="bi bi-clock text-primary"></i>{clase.horario}</span>
                    <span className="gl-pill"><i className="bi bi-clock text-primary"></i>{clase.duracion}</span>
                    <span className="gl-pill"><i className="bi bi-bar-chart-fill text-primary"></i>{clase.nivel}</span>
                  </div>

                  <div className="d-flex align-items-center gap-2 border-top pt-3 mt-1">
                    <span className="gl-trainer-avatar gl-trainer-avatar-sm">
                      <i className="bi bi-person-fill"></i>
                    </span>
                    <span className={`small ${!clase.id_empleado ? 'gl-unassigned' : 'text-body-secondary'}`}>
                      {clase.nombre_entrenador}
                    </span>
                    <i className="bi bi-chevron-right ms-auto flex-shrink-0" style={{ opacity: 0.2 }}></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}