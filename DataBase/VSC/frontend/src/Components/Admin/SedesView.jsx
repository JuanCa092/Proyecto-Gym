import { useEffect, useState } from 'react'
import { ESPECIALIDAD_COLORES, COLOR_POR_DEFECTO } from './adminOptions'

import SafeImage from '../../components/common/SafeImage'

const IMAGEN_POR_DEFECTO = '/images/sede-default.jpg'
const EMPTY_LIST = []

const formVacio = () => ({
  nombre: '', especialidad: '', localidad: '', direccion: '',
  telefono: '', horario: '', descripcion: '', imagen_url: '',
})

export default function SedesView({
  sedes = EMPTY_LIST,
  especialidades = EMPTY_LIST,
  localidades = EMPTY_LIST,
  onSelectSede = null,
  onCrearSede = null,
  onActualizarSede = null,
  onEliminarSede = null,
}) {
  const [sedesActuales, setSedesActuales] = useState(sedes)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState(formVacio())
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    setSedesActuales(sedes)
  }, [sedes])

  const editando = editandoId !== null
  const totalClases = sedesActuales.reduce(
    (acc, sede) => acc + (sede.id_clases_asignadas?.length ?? 0),
    0,
  )

  const abrirCrear = () => {
    setEditandoId(null)
    setForm(formVacio())
    setErrores({})
    setMostrarForm(true)
  }

  const abrirEditar = (sede) => {
    setEditandoId(sede.id_sede)
    setForm({
      nombre: sede.nombre ?? '',
      especialidad: sede.especialidad ?? '',
      localidad: sede.localidad ?? '',
      direccion: sede.direccion ?? '',
      telefono: sede.telefono ?? '',
      horario: sede.horario ?? '',
      descripcion: sede.descripcion ?? '',
      imagen_url: sede.imagen_url ?? '',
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
    if (!form.nombre.trim())      e.nombre = 'El nombre es obligatorio'
    if (!form.especialidad)       e.especialidad = 'Selecciona una especialidad'
    if (!form.localidad)          e.localidad = 'Selecciona una localidad'
    if (!form.direccion.trim())   e.direccion = 'La dirección es obligatoria'
    if (!form.telefono.trim())    e.telefono = 'El teléfono es obligatorio'
    if (!form.horario.trim())     e.horario = 'El horario es obligatorio'
    if (!form.descripcion.trim()) e.descripcion = 'La descripción es obligatoria'

    /* Unicidad de dirección: no puede repetirse en otra sede */
    const direccionNormalizada = form.direccion.trim().toLowerCase()
    const duplicada = sedesActuales.find(
      (s) => s.id_sede !== editandoId && s.direccion?.toLowerCase() === direccionNormalizada,
    )
    if (duplicada && !e.direccion) {
      e.direccion = `Ya existe la sede "${duplicada.nombre}" en esta dirección.`
    }

    setErrores(e)
    return Object.keys(e).length === 0
  }

  const enviar = async () => {
    if (!validar()) return

    const guardar = editando ? onActualizarSede : onCrearSede
    if (!guardar) {
      setErrores((actuales) => ({
        ...actuales,
        formulario: 'No se configuró la acción para guardar sedes.',
      }))
      return
    }

    const existente = editando ? sedesActuales.find((s) => s.id_sede === editandoId) : null
    const sede = {
      ...existente,
      ...(editando ? { id_sede: editandoId } : {}),
      nombre: form.nombre,
      localidad: form.localidad,
      direccion: form.direccion,
      telefono: form.telefono,
      horario: form.horario,
      descripcion: form.descripcion,
      especialidad: form.especialidad,
      imagen_url: form.imagen_url || IMAGEN_POR_DEFECTO,
      estado: existente?.estado ?? 'activo',
      id_clases_asignadas: existente?.id_clases_asignadas ?? [],
    }

    setGuardando(true)
    try {
      await guardar(sede)
      setForm(formVacio())
      setErrores({})
      setMostrarForm(false)
      setEditandoId(null)
    } catch (error) {
      setErrores((actuales) => ({
        ...actuales,
        formulario: error?.message || 'No se pudo guardar la sede.',
      }))
    } finally {
      setGuardando(false)
    }
  }

  /* Helpers del formulario */
  const cambiar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  const claseCampo = (base, campo, extra = '') =>
    `${base} ${extra} ${errores[campo] ? 'is-invalid' : ''}`
  const mensajeError = (campo) =>
    errores[campo] ? <div className="invalid-feedback d-block">{errores[campo]}</div> : null

  return (
    <div className="flex-grow-1 overflow-auto bg-body">
      <div className="container-xl py-4">
        {/* Encabezado */}
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <div>
            <h2 className="fs-2 mb-1">Sedes</h2>
            <p className="text-body-secondary mb-0">{sedesActuales.length} sedes asignadas</p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <div className="d-flex gap-3">
              <div className="card px-3 py-2 text-center" style={{ minWidth: 80 }}>
                <p className="fs-4 fw-semibold mb-0">{sedesActuales.length}</p>
                <p className="small text-body-secondary mb-0">Sedes</p>
              </div>
              <div className="card px-3 py-2 text-center" style={{ minWidth: 80 }}>
                <p className="fs-4 fw-semibold mb-0">{totalClases}</p>
                <p className="small text-body-secondary mb-0">Clases activas</p>
              </div>
              <div className="card px-3 py-2 text-center" style={{ minWidth: 80 }}>
                <p className="fs-4 fw-semibold mb-0">
                  {new Set(sedesActuales.map((sede) => sede.especialidad)).size}
                </p>
                <p className="small text-body-secondary mb-0">Especialidades</p>
              </div>
            </div>
            <button type="button" className="btn btn-admin d-flex align-items-center gap-2" onClick={abrirCrear}>
              <i className="bi bi-plus-lg"></i> Nueva Sede
            </button>
          </div>
        </div>

        {/* Formulario crear / editar */}
        {mostrarForm && (
          <div className="card gl-form-card p-4 mb-4 shadow">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h3 className="h6 d-flex align-items-center gap-2 mb-0">
                {editando ? (
                  <><i className="bi bi-pencil text-primary fs-5"></i> Editar sede</>
                ) : (
                  <><i className="bi bi-plus-lg text-primary fs-5"></i> Crear nueva sede</>
                )}
              </h3>
              <button type="button" className="btn-close" aria-label="Cerrar" onClick={cancelar}></button>
            </div>

            <div className="row g-3">
              <div className="col-12">
                <label className="form-label small text-body-secondary">Nombre de la sede *</label>
                <input
                  className={claseCampo('form-control', 'nombre')}
                  value={form.nombre}
                  onChange={cambiar('nombre')}
                  placeholder="Ej. FitLife Chapinero"
                />
                {mensajeError('nombre')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Especialidad *</label>
                <select
                  className={claseCampo('form-select', 'especialidad')}
                  value={form.especialidad}
                  onChange={cambiar('especialidad')}
                >
                  <option value="">Seleccionar especialidad</option>
                  {especialidades.map((especialidad) => (
                    <option key={especialidad} value={especialidad}>{especialidad}</option>
                  ))}
                </select>
                {mensajeError('especialidad')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Localidad (Bogotá) *</label>
                <select
                  className={claseCampo('form-select', 'localidad')}
                  value={form.localidad}
                  onChange={cambiar('localidad')}
                >
                  <option value="">Seleccionar localidad</option>
                  {localidades.map((localidad) => (
                    <option key={localidad} value={localidad}>{localidad}</option>
                  ))}
                </select>
                {mensajeError('localidad')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Dirección *</label>
                <input
                  className={claseCampo('form-control', 'direccion')}
                  value={form.direccion}
                  onChange={cambiar('direccion')}
                  placeholder="Ej. Carrera 13 #45-67, Chapinero"
                />
                {mensajeError('direccion')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Teléfono *</label>
                <input
                  className={claseCampo('form-control', 'telefono')}
                  value={form.telefono}
                  onChange={cambiar('telefono')}
                  placeholder="+57 601 234 5678"
                />
                {mensajeError('telefono')}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small text-body-secondary">Horario de atención *</label>
                <input
                  className={claseCampo('form-control', 'horario')}
                  value={form.horario}
                  onChange={cambiar('horario')}
                  placeholder="Ej. Lun - Vie: 6:00 AM - 10:00 PM"
                />
                {mensajeError('horario')}
              </div>

              <div className="col-12">
                <label className="form-label small text-body-secondary">Descripción *</label>
                <textarea
                  className={claseCampo('form-control', 'descripcion')}
                  value={form.descripcion}
                  onChange={cambiar('descripcion')}
                  rows={3}
                  style={{ resize: 'none' }}
                  placeholder="Describe las instalaciones, especialidades y lo que ofrece esta sede..."
                />
                {mensajeError('descripcion')}
              </div>

              <div className="col-12">
                <label className="form-label small text-body-secondary d-flex align-items-center gap-2">
                  <i className="bi bi-image"></i>
                  Imagen de la sede
                  <span className="opacity-50">(opcional — URL de imagen)</span>
                </label>
                <input
                  className="form-control font-monospace"
                  value={form.imagen_url}
                  onChange={cambiar('imagen_url')}
                  placeholder="https://ejemplo.com/imagen-sede.jpg"
                />
                <p className="small text-body-secondary mt-1 mb-0 d-flex align-items-center gap-1" style={{ opacity: 0.7 }}>
                  <i className="bi bi-exclamation-circle"></i>
                  La carga de archivos estará disponible próximamente. Por ahora ingresa la URL de la imagen.
                </p>
              </div>
            </div>

            {errores.formulario && (
              <p className="text-danger small mt-3 mb-0" role="alert">{errores.formulario}</p>
            )}

            <div className="d-flex justify-content-end gap-3 mt-4">
              <button type="button" className="btn btn-outline-secondary" onClick={cancelar}>
                Cancelar
              </button>
              <button type="button" className="btn btn-admin d-flex align-items-center gap-2" onClick={enviar} disabled={guardando}>
                <i className="bi bi-check-lg"></i>
                {guardando ? 'Guardando…' : editando ? 'Guardar cambios' : 'Crear sede'}
              </button>
            </div>
          </div>
        )}

        {/* Tarjetas de sedes */}
        {sedesActuales.length === 0 ? (
          <div className="card p-5 text-center text-body-secondary">
            No hay sedes registradas todavía.
          </div>
        ) : (
        <div className="row g-4">
          {sedesActuales.map((sede) => {
            const colores = ESPECIALIDAD_COLORES[sede.especialidad] ?? COLOR_POR_DEFECTO
            const totalClasesSede = sede.id_clases_asignadas?.length ?? 0
            return (
              <div className="col-12 col-md-6" key={sede.id_sede}>
                <div className="card gl-sede-item overflow-hidden h-100">
                  <button
                    type="button"
                    className="w-full flex flex-col items-stretch text-left gl-sede-img-btn w-100 p-0 border-0 bg-transparent"
                    onClick={() => onSelectSede?.(sede)}
                    disabled={!onSelectSede}
                  >
                    <div className="gl-sede-img gl-sede-img-lg">
                      {sede.imagen_url && <SafeImage src={sede.imagen_url} alt={sede.nombre} />}
                      <div className="gl-sede-img-overlay"></div>
                      <span
                        className="badge rounded-pill fw-medium position-absolute top-0 start-0 m-3"
                        style={colores}
                      >
                        {sede.especialidad}
                      </span>
                      <div className="position-absolute bottom-0 start-0 end-0 p-3">
                        <h3 className="text-lg text-foreground font-semibold mb-0">{sede.nombre}</h3>
                        <p className="small mb-0" style={{ color: 'rgba(255,255,255,.7)' }}>
                          {sede.localidad}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="p-3">
                    <div className="d-flex flex-column gap-2 mb-3 text-body-secondary">
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-geo-alt flex-shrink-0"></i>
                        <span className="small text-truncate gl-min-w-0">{sede.direccion}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-telephone flex-shrink-0"></i>
                        <span className="small">{sede.telefono}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-clock flex-shrink-0"></i>
                        <span className="small text-truncate gl-min-w-0">{sede.horario}</span>
                      </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between border-top pt-3">
                      <span className="small text-body-secondary d-flex align-items-center gap-2">
                        <i className="bi bi-calendar-check-fill text-primary"></i>
                        {totalClasesSede} clase{totalClasesSede !== 1 ? 's' : ''} asignada{totalClasesSede !== 1 ? 's' : ''}
                      </span>
                      <div className="d-flex align-items-center gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          title="Editar sede"
                          onClick={() => abrirEditar(sede)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        {onEliminarSede && (
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title="Eliminar sede"
                            onClick={() => {
                              if (window.confirm(`¿Eliminar la sede "${sede.nombre}"?`)) {
                                onEliminarSede(sede.id_sede)
                              }
                            }}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          title="Ver detalle"
                          onClick={() => onSelectSede?.(sede)}
                          disabled={!onSelectSede}
                        >
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        )}
      </div>
    </div>
  )
}