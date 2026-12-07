import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import { useGymData } from '../../context/GymDataContext';

const TABS = [
  { id: 'favoritas', label: 'Sedes Favoritas', icon: 'bi-geo-alt-fill' },
  { id: 'horarios', label: 'Horarios', icon: 'bi-clock-fill' },
  { id: 'rutinas', label: 'Rutinas de entrenamiento', icon: 'bi-bar-chart-fill' },
  { id: 'clases', label: 'Mis Clases', icon: 'bi-calendar-check-fill' },
];

export default function MiPerfil() {
  const navigate = useNavigate();
  const { usuario, actualizarPerfilActivo } = useAuth();
  const gym = useGymData();
  const [tabActiva, setTabActiva] = useState('favoritas');
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    if (usuario) {
      setForm({
        nombre: usuario.nombre || '',
        apellido: usuario.apellido || '',
        telefono: usuario.telefono || '',
        tipo_doc: usuario.tipo_doc || 'CC',
        num_doc: usuario.num_doc || '',
      });
    }
  }, [usuario?.id_usuario, usuario?.nombre, usuario?.apellido]);

  const usuarioId = usuario?.id_usuario;
  const sedesFavoritas = (gym.sedesFavoritas || [])
    .filter((favorita) => favorita.id_usuario === usuarioId)
    .map((favorita) => (gym.sedes || []).find((sede) => sede.id_sede === favorita.id_sede))
    .filter(Boolean);

  const reservas = (gym.reservasClases || []).filter(
    (reserva) => reserva.id_usuario === usuarioId && reserva.estado !== 'cancelada'
  );

  const rutinas = (gym.rutinasUsuario || gym.rutinas || []).filter((rutina) =>
    rutina.id_usuario == null || rutina.id_usuario === usuarioId || rutina.asignada_por
  );

  const guardarPerfil = () => {
    gym.actualizarPerfilUsuario(usuarioId, form);
    actualizarPerfilActivo(form);
    setEditando(false);
  };

  return (
    <main className="gym-profile-page min-vh-100">
      <header className="gym-profile-topbar">
        <button type="button" className="gym-profile-back" onClick={() => navigate('/')}>
          ← Volver
        </button>
        <h1>Mi Perfil</h1>
      </header>

      <div className="container py-4">
        <section className="gym-profile-header text-center">
          <div className="gym-profile-avatar">
            <i className="bi bi-person-fill"></i>
          </div>
          <h2>{`${usuario?.nombre || ''} ${usuario?.apellido || ''}`.trim()}</h2>
          <p>{usuario?.email || ''}</p>
        </section>

        <section className="gym-profile-data-card card rounded-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h3>Datos personales</h3>
            {!editando && (
              <button type="button" className="gym-profile-edit" onClick={() => setEditando(true)}>
                <i className="bi bi-pencil"></i> Editar
              </button>
            )}
          </div>

          {!editando ? (
            <div className="row g-4">
              <div className="col-12 col-md-6">
                <span className="gym-profile-label">Nombre completo</span>
                <strong>{`${usuario?.nombre || ''} ${usuario?.apellido || ''}`.trim() || 'Sin información'}</strong>
              </div>
              <div className="col-12 col-md-6">
                <span className="gym-profile-label">Correo electrónico</span>
                <strong>{usuario?.email || ''}</strong>
              </div>
              <div className="col-12 col-md-6">
                <span className="gym-profile-label">Teléfono</span>
                {usuario?.telefono ? <strong>{usuario.telefono}</strong> : <em>Sin información</em>}
              </div>
              <div className="col-12 col-md-6">
                <span className="gym-profile-label">Documento</span>
                <strong>{usuario?.tipo_doc || 'CC'} {usuario?.num_doc || ''}</strong>
              </div>
            </div>
          ) : (
            <>
              <div className="row g-3">
                {[
                  ['nombre', 'Nombre', 'text'],
                  ['apellido', 'Apellido', 'text'],
                  ['telefono', 'Teléfono', 'tel'],
                  ['num_doc', 'Número de documento', 'text'],
                ].map(([campo, etiqueta, tipo]) => (
                  <div className="col-12 col-md-6" key={campo}>
                    <label className="form-label" htmlFor={`perfil-${campo}`}>{etiqueta}</label>
                    <input
                      id={`perfil-${campo}`}
                      type={tipo}
                      className="form-control"
                      value={form[campo] || ''}
                      onChange={(event) => setForm((actual) => ({ ...actual, [campo]: event.target.value }))}
                    />
                  </div>
                ))}
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor="perfil-tipo-doc">Tipo de documento</label>
                  <select
                    id="perfil-tipo-doc"
                    className="form-select"
                    value={form.tipo_doc}
                    onChange={(event) => setForm((actual) => ({ ...actual, tipo_doc: event.target.value }))}
                  >
                    {['CC', 'CE', 'TI', 'PAS', 'NIT'].map((tipo) => <option key={tipo}>{tipo}</option>)}
                  </select>
                </div>
              </div>
              <div className="d-flex gap-2 mt-4">
                <button type="button" className="gym-profile-save" onClick={guardarPerfil}>Guardar cambios</button>
                <button type="button" className="gym-profile-edit" onClick={() => setEditando(false)}>Cancelar</button>
              </div>
            </>
          )}
        </section>

        <nav className="gym-profile-tabs" aria-label="Secciones del perfil">
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={tabActiva === tab.id ? 'active' : ''}
              onClick={() => setTabActiva(tab.id)}
            >
              <i className={`bi ${tab.icon}`}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {tabActiva === 'favoritas' && (
          <section className="gym-profile-tab-content">
            {sedesFavoritas.length === 0 ? (
              <div className="gym-profile-empty">
                <span><i className="bi bi-geo-alt-fill"></i></span>
                <h3>Sin sedes favoritas</h3>
                <p>Explora nuestros gimnasios y guarda los que más te gusten</p>
                <button type="button" onClick={() => navigate('/')}>Explorar sedes</button>
              </div>
            ) : (
              <div className="row g-3">
                {sedesFavoritas.map((sede) => (
                  <div className="col-12 col-md-6" key={sede.id_sede}>
                    <article className="gym-profile-list-card">
                      <div>
                        <h3>{sede.nombre}</h3>
                        <p><i className="bi bi-geo-alt me-2"></i>{sede.direccion} · {sede.localidad}</p>
                        <p><i className="bi bi-telephone me-2"></i>{sede.telefono}</p>
                      </div>
                      <button type="button" onClick={() => gym.toggleSedeFavorita(usuarioId, sede.id_sede)}>
                        Quitar
                      </button>
                    </article>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tabActiva === 'horarios' && (
          <section className="gym-profile-tab-content">
            {reservas.length === 0 ? (
              <div className="gym-profile-empty"><span><i className="bi bi-clock-fill"></i></span><h3>Sin horarios inscritos</h3></div>
            ) : (
              reservas.map((reserva) => {
                const horario = (gym.horarios || []).find((item) => item.id_horario === reserva.id_horario);
                const clase = (gym.clases || []).find((item) => item.id_clase === reserva.id_clase);
                const sede = (gym.sedes || []).find((item) => item.id_sede === reserva.id_sede);
                return (
                  <article className="gym-profile-list-card mb-3" key={reserva.id_reserva}>
                    <div>
                      <h3>{clase?.nombre || 'Clase de entrenamiento'}</h3>
                      <p>{reserva.fecha_reserva} · {horario?.horario || 'Hora por confirmar'} · {sede?.nombre || 'Sede GymLocator'}</p>
                      <p>{clase?.nombre_entrenador || 'Entrenador GymLocator'} · <strong>{reserva.estado}</strong></p>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        )}

        {tabActiva === 'rutinas' && (
          <section className="gym-profile-tab-content">
            <div className="row g-3">
              {rutinas.map((rutina) => (
                <div className="col-12 col-md-6" key={rutina.id_rutina}>
                  <details className="gym-profile-routine">
                    <summary>
                      <span>
                        <strong>{rutina.nombre}</strong>
                        <small>{rutina.nivel} · {rutina.duracion_min} min · {rutina.num_ejercicios} ejercicios</small>
                      </span>
                      <i className="bi bi-chevron-down"></i>
                    </summary>
                    <div className="gym-profile-routine-details">
                      {(rutina.ejercicios || []).map((ejercicio, index) => (
                        <p key={`${ejercicio.nombre}-${index}`}>
                          <strong>{ejercicio.nombre}</strong>
                          {ejercicio.series ? ` · ${ejercicio.series} series` : ''}
                          {ejercicio.repeticiones ? ` · ${ejercicio.repeticiones}` : ''}
                        </p>
                      ))}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </section>
        )}

        {tabActiva === 'clases' && (
          <section className="gym-profile-tab-content">
            {reservas.length === 0 ? (
              <div className="gym-profile-empty"><span><i className="bi bi-calendar-check-fill"></i></span><h3>Sin clases inscritas</h3></div>
            ) : (
              reservas.map((reserva) => {
                const clase = (gym.clases || []).find((item) => item.id_clase === reserva.id_clase);
                return (
                  <article className="gym-profile-list-card mb-3" key={reserva.id_reserva}>
                    <div>
                      <h3>{clase?.nombre || 'Clase'}</h3>
                      <span className="gym-profile-status">{reserva.estado === 'asistio' ? 'Asistió' : 'Reservada'}</span>
                    </div>
                    {reserva.estado !== 'cancelada' && (
                      <button type="button" onClick={() => gym.cancelarReservaUsuario(reserva.id_reserva)}>
                        Cancelar inscripción
                      </button>
                    )}
                  </article>
                );
              })
            )}
          </section>
        )}
      </div>
    </main>
  );
}
