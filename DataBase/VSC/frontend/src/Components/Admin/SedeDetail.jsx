import { useEffect, useState } from 'react'
import { ESPECIALIDAD_COLORES, COLOR_POR_DEFECTO } from './adminOptions'
import SafeImage from '../../components/common/SafeImage'

/* Fila pequeña de datos de una clase (icono + texto) */
function MetaClase({ icono, children }) {
  return (
    <span className="small text-body-secondary d-flex align-items-center gap-1">
      <i className={`bi ${icono} text-primary`}></i>
      {children}
    </span>
  )
}

/* ── Versión administrador ───────────────────────────────────────────────── */
function SedeDetailAdmin({
  sede,
  clases = [],
  onVolver = null,
  onGuardar = null,
  onAsignarClase = null,
  onQuitarClase = null,
  onEliminar = null,
}) {
  const [editandoNombre, setEditandoNombre] = useState(false)
  const [editandoDesc, setEditandoDesc] = useState(false)
  const [borradorNombre, setBorradorNombre] = useState(sede?.nombre ?? '')
  const [borradorDesc, setBorradorDesc] = useState(sede?.descripcion ?? '')
  const [mostrarSelector, setMostrarSelector] = useState(false)
  const [errorAsignar, setErrorAsignar] = useState('')
  const [errorOperacion, setErrorOperacion] = useState('')

  useEffect(() => {
    setBorradorNombre(sede?.nombre ?? '')
    setBorradorDesc(sede?.descripcion ?? '')
    setEditandoNombre(false)
    setEditandoDesc(false)
  }, [sede?.id_sede, sede?.nombre, sede?.descripcion])

  const colores = ESPECIALIDAD_COLORES[sede?.especialidad] ?? COLOR_POR_DEFECTO

  const clasesAsignadas = (sede?.id_clases_asignadas ?? [])
    .map((id) => clases.find((c) => c.id_clase === id))
    .filter(Boolean)

  /* Clases asignables: misma especialidad y que no estén ya asignadas */
  const clasesAsignables = clases.filter(
    (c) =>
      c.especialidad === sede?.especialidad &&
      !(sede?.id_clases_asignadas ?? []).includes(c.id_clase),
  )

  const guardarNombre = async () => {
    if (!onGuardar) {
      setErrorOperacion('No se configuró la acción para actualizar la sede.')
      return
    }
    if (borradorNombre.trim()) {
      try {
        await onGuardar({ nombre: borradorNombre.trim(), descripcion: borradorDesc })
        setErrorOperacion('')
        setEditandoNombre(false)
      } catch (error) {
        setErrorOperacion(error?.message || 'No se pudo actualizar el nombre de la sede.')
      }
    } else {
      setErrorOperacion('El nombre de la sede es obligatorio.')
    }
  }

  const guardarDesc = async () => {
    if (!onGuardar) {
      setErrorOperacion('No se configuró la acción para actualizar la sede.')
      return
    }
    try {
      await onGuardar({ nombre: borradorNombre, descripcion: borradorDesc.trim() })
      setErrorOperacion('')
      setEditandoDesc(false)
    } catch (error) {
      setErrorOperacion(error?.message || 'No se pudo actualizar la descripción.')
    }
  }

  const asignar = async (idClase) => {
    const clase = clases.find((c) => c.id_clase === idClase)
    if (!clase || !onAsignarClase) {
      setErrorAsignar('No se pudo asignar la clase. Verifica los datos y la acción configurada.')
      return
    }

    /* Validación 1 – la especialidad debe coincidir (ya filtrado, por seguridad) */
    if (clase.especialidad !== sede.especialidad) {
      setErrorAsignar(
        `La clase "${clase.nombre}" es de ${clase.especialidad}, pero esta sede es de ${sede.especialidad}.`,
      )
      return
    }

    /* Validación 2 – no puede haber dos clases en el mismo horario */
    const choqueHorario = clasesAsignadas.find((a) => a.horario === clase.horario)
    if (choqueHorario) {
      setErrorAsignar(
        `Ya existe una clase a las ${clase.horario}: "${choqueHorario.nombre}". Elige un horario diferente.`,
      )
      return
    }

    /* Validación 3 – el mismo entrenador no puede repetirse en la sede */
    const choqueEntrenador = clase.id_empleado
      ? clasesAsignadas.find((a) => a.id_empleado && a.id_empleado === clase.id_empleado)
      : null
    if (choqueEntrenador) {
      setErrorAsignar(
        `${clase.nombre_entrenador} ya está asignado a "${choqueEntrenador.nombre}" en esta sede.`,
      )
      return
    }

    setErrorAsignar('')
    try {
      await onAsignarClase(idClase)
      setErrorAsignar('')
      setMostrarSelector(false)
    } catch (error) {
      setErrorAsignar(error?.message || 'No se pudo asignar la clase.')
    }
  }

  const cerrarSelector = () => {
    setMostrarSelector(false)
    setErrorAsignar('')
  }

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '56rem' }}>
        {/* Volver */}
        <button
          type="button"
          className="gl-back btn btn-link text-body-secondary text-decoration-none p-0 d-inline-flex align-items-center gap-2 mb-4"
          onClick={onVolver}
        >
          <i className="bi bi-arrow-left"></i>
          Volver a Sedes
        </button>

        {onEliminar && (
          <button
            type="button"
            className="btn btn-sm btn-outline-danger float-end"
            onClick={() => {
              if (window.confirm(`¿Eliminar la sede "${sede.nombre}"?`)) onEliminar(sede.id_sede)
            }}
          >
            <i className="bi bi-trash me-2"></i>Eliminar sede
          </button>
        )}

        {/* Imagen principal */}
        <div className="position-relative rounded-4 overflow-hidden mb-4 shadow">
          {sede.imagen_url ? (
            <SafeImage src={sede.imagen_url} alt={sede.nombre} className="w-100 object-fit-cover d-block" style={{ height: 256 }} />
          ) : (
            <div style={{ height: 256, background: '#1e293b' }}></div>
          )}
          <div className="gl-sede-hero-overlay"></div>
          <span
            className="badge rounded-pill fw-medium position-absolute top-0 start-0 m-3 px-3 py-2"
            style={colores}
          >
            {sede.especialidad}
          </span>

          <div className="position-absolute bottom-0 start-0 end-0 p-4">
            {editandoNombre ? (
              <div className="d-flex align-items-center gap-2">
                <input
                  autoFocus
                  className="form-control form-control-lg gl-glass-input flex-grow-1"
                  value={borradorNombre}
                  onChange={(e) => setBorradorNombre(e.target.value)}
                />
                <button type="button" className="btn btn-success rounded-circle gl-circle-btn" onClick={guardarNombre}>
                  <i className="bi bi-check-lg"></i>
                </button>
                <button
                  type="button"
                  className="btn gl-glass-btn rounded-circle gl-circle-btn"
                  onClick={() => { setEditandoNombre(false); setBorradorNombre(sede.nombre) }}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
            ) : (
              <div className="d-flex align-items-end gap-3">
                <h2 className="fs-2 text-white fw-bold flex-grow-1 mb-0">{sede.nombre}</h2>
                <button
                  type="button"
                  className="btn btn-sm gl-glass-btn d-flex align-items-center gap-2"
                  onClick={() => setEditandoNombre(true)}
                >
                  <i className="bi bi-pencil-square"></i>
                  Editar nombre
                </button>
              </div>
            )}
            <p className="mt-1 mb-0" style={{ color: 'rgba(255,255,255,.7)' }}>{sede.localidad}</p>
          </div>
        </div>

        {/* Tarjetas de información */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-4">
            <div className="card p-3 h-100 flex-row gap-3 align-items-start">
              <span className="gl-info-icon gl-info-blue"><i className="bi bi-geo-alt-fill"></i></span>
              <div>
                <p className="gl-label mb-1">Ubicación</p>
                <p className="small fw-medium mb-0">{sede.direccion}</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card p-3 h-100 flex-row gap-3 align-items-start">
              <span className="gl-info-icon gl-info-green"><i className="bi bi-telephone-fill"></i></span>
              <div>
                <p className="gl-label mb-1">Teléfono</p>
                <p className="small fw-medium mb-0">{sede.telefono}</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card p-3 h-100 flex-row gap-3 align-items-start">
              <span className="gl-info-icon gl-info-orange"><i className="bi bi-clock-fill"></i></span>
              <div>
                <p className="gl-label mb-1">Horarios</p>
                <p className="small fw-medium mb-0">{sede.horario}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Descripción (editable) */}
        <div className="card p-4 mb-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <p className="gl-label mb-0">Descripción de la sede</p>
            {!editandoDesc ? (
              <button
                type="button"
                className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1"
                onClick={() => setEditandoDesc(true)}
              >
                <i className="bi bi-pencil-square"></i> Editar
              </button>
            ) : (
              <div className="d-flex gap-2">
                <button type="button" className="btn btn-sm btn-success d-flex align-items-center gap-1" onClick={guardarDesc}>
                  <i className="bi bi-check-lg"></i> Guardar
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => { setEditandoDesc(false); setBorradorDesc(sede.descripcion ?? '') }}
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>

          {editandoDesc ? (
            <textarea
              autoFocus
              className="form-control"
              rows={4}
              style={{ resize: 'none' }}
              value={borradorDesc}
              onChange={(e) => setBorradorDesc(e.target.value)}
            />
          ) : (
            <p className="small text-body-secondary mb-0" style={{ lineHeight: 1.7 }}>
              {sede.descripcion}
            </p>
          )}
          {errorOperacion && (
            <p className="small text-danger mt-3 mb-0" role="alert">{errorOperacion}</p>
          )}
        </div>

        {/* Clases asignadas */}
        <div className="mb-3">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <h3 className="h5 mb-0">Clases asignadas</h3>
              <p className="small text-body-secondary mb-0 mt-1">
                {clasesAsignadas.length} clases en esta sede
              </p>
            </div>
            <button
              type="button"
              className="btn btn-admin d-flex align-items-center gap-2"
              onClick={() => { setMostrarSelector(true); setErrorAsignar('') }}
            >
              <i className="bi bi-plus-lg"></i> Asignar clase
            </button>
          </div>

          {/* Selector de clase */}
          {mostrarSelector && (
            <div className="card gl-form-card p-4 mb-3">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <p className="fw-medium d-flex align-items-center gap-2 mb-0">
                  <i className="bi bi-calendar-check-fill text-primary"></i>
                  Selecciona una clase para asignar
                </p>
                <button type="button" className="btn-close" aria-label="Cerrar" onClick={cerrarSelector}></button>
              </div>

              {errorAsignar && (
                <div className="alert alert-danger d-flex align-items-start gap-2 py-2 mb-3" role="alert">
                  <i className="bi bi-exclamation-circle mt-1"></i>
                  <span className="small">{errorAsignar}</span>
                </div>
              )}

              {clasesAsignables.length === 0 ? (
                <div className="text-center py-4">
                  <i className="bi bi-lightning-charge fs-2 text-body-tertiary"></i>
                  <p className="small text-body-secondary mt-2 mb-0">
                    No hay clases de <strong>{sede.especialidad}</strong> disponibles para asignar.
                  </p>
                  <p className="small text-body-secondary mt-1 mb-0">
                    Crea nuevas clases en la sección "Clases".
                  </p>
                </div>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {clasesAsignables.map((clase) => (
                    <button
                      key={clase.id_clase}
                      type="button"
                      className="gl-class-option d-flex align-items-center gap-3 w-100 p-3 text-start"
                      onClick={() => asignar(clase.id_clase)}
                    >
                      <div className="flex-grow-1 gl-min-w-0">
                        <p className="small fw-medium mb-1">{clase.nombre}</p>
                        <div className="d-flex flex-wrap gap-3">
                          <MetaClase icono="bi-clock">{clase.horario}</MetaClase>
                          <MetaClase icono="bi-person">{clase.nombre_entrenador}</MetaClase>
                          <MetaClase icono="bi-bar-chart-fill">{clase.nivel}</MetaClase>
                        </div>
                      </div>
                      <i className="bi bi-plus-lg text-body-secondary gl-class-option-plus"></i>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tarjetas de clases asignadas */}
          {clasesAsignadas.length === 0 ? (
            <div className="card gl-dashed text-center py-5">
              <i className="bi bi-calendar-check fs-2 text-body-tertiary"></i>
              <p className="small text-body-secondary mt-2 mb-0">Sin clases asignadas aún.</p>
            </div>
          ) : (
            <div className="row g-3">
              {clasesAsignadas.map((clase) => (
                <div className="col-12 col-md-6" key={clase.id_clase}>
                  <div className="card p-3 h-100 flex-row gap-3">
                    <div className="flex-grow-1 gl-min-w-0">
                      <p className="small fw-medium mb-1">{clase.nombre}</p>
                      <div className="d-flex flex-wrap gap-3">
                        <MetaClase icono="bi-clock">{clase.horario} · {clase.duracion}</MetaClase>
                        <MetaClase icono="bi-person">{clase.nombre_entrenador}</MetaClase>
                        <MetaClase icono="bi-bar-chart-fill">{clase.nivel}</MetaClase>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary gl-trash align-self-start flex-shrink-0"
                      title="Quitar clase"
                      onClick={() => onQuitarClase?.(clase.id_clase)}
                      disabled={!onQuitarClase}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Versión solo lectura (mismo aspecto) ────────────────────────────────── */
function SedeDetailReadOnly({ sede, onVolver }) {
  const colores = ESPECIALIDAD_COLORES[sede.especialidad] ?? COLOR_POR_DEFECTO

  const datos = [
    { icono: 'bi-geo-alt-fill',          variante: 'gl-info-blue',   etiqueta: 'Ubicación',       valor: sede.direccion,    sub: `${sede.localidad}, Colombia` },
    { icono: 'bi-telephone-fill',        variante: 'gl-info-green',  etiqueta: 'Teléfono',        valor: sede.telefono,     sub: 'Atención al cliente' },
    { icono: 'bi-clock-fill',            variante: 'gl-info-orange', etiqueta: 'Horarios',        valor: sede.horario,      sub: 'Horario de apertura' },
    { icono: 'bi-lightning-charge-fill', variante: 'gl-info-purple', etiqueta: 'Especialización', valor: sede.especialidad, sub: 'Disciplina principal' },
  ]

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container py-4" style={{ maxWidth: '56rem' }}>
        <button
          type="button"
          className="gl-back btn btn-link text-body-secondary text-decoration-none p-0 d-inline-flex align-items-center gap-2 mb-4"
          onClick={onVolver}
        >
          <i className="bi bi-arrow-left"></i>
          Volver a Sedes
        </button>

        <div className="position-relative rounded-4 overflow-hidden mb-4 shadow">
          {sede.imagen_url ? (
            <SafeImage src={sede.imagen_url} alt={sede.nombre} className="w-100 object-fit-cover d-block" style={{ height: 288 }} />
          ) : (
            <div style={{ height: 288, background: '#1e293b' }}></div>
          )}
          <div className="gl-sede-hero-overlay"></div>
          <span
            className="badge rounded-pill fw-medium position-absolute top-0 start-0 m-3 px-3 py-2"
            style={colores}
          >
            {sede.especialidad}
          </span>
          <div className="position-absolute bottom-0 start-0 end-0 p-4">
            <h2 className="fs-2 text-white fw-bold mb-0">{sede.nombre}</h2>
            <p className="mt-1 mb-0" style={{ color: 'rgba(255,255,255,.8)' }}>{sede.localidad}</p>
          </div>
        </div>

        <div className="row g-3 mb-4">
          {datos.map(({ icono, variante, etiqueta, valor, sub }) => (
            <div className="col-12 col-md-6" key={etiqueta}>
              <div className="card p-4 h-100 flex-row gap-3 align-items-start shadow-sm">
                <span className={`gl-info-icon gl-info-icon-lg ${variante}`}>
                  <i className={`bi ${icono}`}></i>
                </span>
                <div>
                  <p className="gl-label mb-1">{etiqueta}</p>
                  <p className="fw-medium mb-0">{valor}</p>
                  <p className="small text-body-secondary mb-0">{sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Export ── */
export default function SedeDetail({ adminMode = false, sede = null, ...props }) {
  if (!sede) {
    return (
      <div className="flex-grow-1 overflow-auto bg-body">
        <div className="container py-4">
          <p className="text-body-secondary">No se encontró la sede solicitada.</p>
        </div>
      </div>
    )
  }

  if (adminMode) {
    return (
      <SedeDetailAdmin
        sede={sede}
        clases={props.clases}
        onVolver={props.onVolver}
        onGuardar={props.onGuardar}
        onAsignarClase={props.onAsignarClase}
        onQuitarClase={props.onQuitarClase}
        onEliminar={props.onEliminar}
      />
    )
  }
  return <SedeDetailReadOnly sede={sede} onVolver={props.onVolver} />
}