import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGymData } from '../../../context/GymDataContext';
import { useAuth } from '../../../context/authContext';

export default function SedesDestacadasSection() {
  const navigate = useNavigate();
  const { usuario, isAuthenticated } = useAuth();
  const {
    sedes,
    clases,
    horarios,
    reservasMock,
    inscribirClase,
    inscribirClaseUsuario,
    cancelarInscripcion,
    sedesFavoritas,
    toggleSedeFavorita,
  } = useGymData();
  const [sedeActiva, setSedeActiva] = useState(null);
  const [mensaje, setMensaje] = useState('');

  const reservasActivas = isAuthenticated
    ? reservasMock.filter((reserva) => reserva.id_usuario === usuario?.id_usuario && reserva.estado === 'activa')
    : [];

  const inscribirse = (idHorario) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const resultado = inscribirClaseUsuario
      ? inscribirClaseUsuario(usuario.id_usuario, idHorario)
      : inscribirClase(usuario.id_usuario, idHorario);
    setMensaje(resultado.mensaje || 'Inscripción realizada.');
  };

  return (
    <section id="locations" className="gym-locations gym-section container py-5">
      <div className="text-center mb-4">
        <h2 className="gym-section-title fw-bold">Sedes disponibles</h2>
        <p className="text-secondary mb-0">
          Encuentra el gimnasio más cercano y revisa sus clases.
        </p>
      </div>

      {sedes.length === 0 ? (
        <div className="card p-4 text-center text-secondary">
          Todavía no hay sedes publicadas.
        </div>
      ) : (
        <div className="row g-4">
          {sedes.map((sede) => (
            <div className="col-12 col-md-6 col-lg-4" key={sede.id_sede}>
              <article className="gym-location-card card h-100 overflow-hidden">
                {sede.imagen_url && (
                  <img src={sede.imagen_url} className="gym-location-image" alt={sede.nombre} />
                )}
                <div className="card-body">
                  <span className="badge mb-2 gym-location-badge">{sede.especialidad}</span>
                  <h3 className="h5 card-title">{sede.nombre}</h3>
                  <p className="small text-secondary mb-2">
                    <i className="bi bi-geo-alt me-2"></i>
                    {sede.direccion}, {sede.localidad}
                  </p>
                  <p className="small text-secondary mb-0">
                    <i className="bi bi-clock me-2"></i>
                    {sede.horario}
                  </p>
                  <button
                    type="button"
                    className="btn btn-brand btn-sm mt-3"
                    onClick={() => setSedeActiva(sedeActiva?.id_sede === sede.id_sede ? null : sede)}
                  >
                    {sedeActiva?.id_sede === sede.id_sede ? 'Ocultar clases' : 'Ver clases'}
                  </button>
                  {isAuthenticated && (
                    <button
                      type="button"
                      className="btn btn-outline-warning btn-sm mt-3 ms-2"
                      onClick={() => toggleSedeFavorita(usuario.id_usuario, sede.id_sede)}
                    >
                      {(sedesFavoritas || []).some(
                        (favorita) => favorita.id_usuario === usuario.id_usuario && favorita.id_sede === sede.id_sede
                      ) ? 'Quitar favorito' : 'Agregar favorito'}
                    </button>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      )}

      {sedeActiva && (
        <div className="gym-location-card card mt-4 p-4">
          <h3 className="h4">{sedeActiva.nombre}</h3>
          <p className="text-secondary">{sedeActiva.descripcion}</p>
          {mensaje && <div className="alert alert-dark border-warning py-2">{mensaje}</div>}
          <div className="row g-3">
            {horarios
              .filter((horario) => horario.id_sede === sedeActiva.id_sede && horario.estado === 'activo')
              .map((horario) => {
                const clase = clases.find((item) => item.id_clase === horario.id_clase);
                const disponible = Math.max(0, horario.num_cupo - horario.inscritos);
                const yaInscrito = reservasActivas.some((reserva) => reserva.id_horario === horario.id_horario);
                return (
                  <div className="col-12 col-md-6" key={horario.id_horario}>
                    <div className="gym-location-card card p-3 h-100">
                      <h4 className="h6">{clase?.nombre || 'Clase disponible'}</h4>
                      <p className="small text-secondary mb-2">
                        {horario.horario} · {clase?.nombre_entrenador || 'Entrenador asignado'}
                      </p>
                      <p className="small mb-3">Cupos disponibles: <strong>{disponible}</strong></p>
                      <button
                        type="button"
                        className="btn btn-brand btn-sm"
                        disabled={yaInscrito || disponible <= 0}
                        onClick={() => inscribirse(horario.id_horario)}
                      >
                        {yaInscrito ? 'Ya inscrito' : disponible <= 0 ? 'Sin cupos' : 'Inscribirme'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {isAuthenticated && (
        <div className="gym-location-card card mt-4 p-4">
          <h3 className="h4">Mis Clases Inscritas</h3>
          {reservasActivas.length === 0 ? (
            <p className="text-secondary mb-0">Aún no tienes clases inscritas.</p>
          ) : (
            <div className="row g-3">
              {reservasActivas.map((reserva) => {
                const horario = horarios.find((item) => item.id_horario === reserva.id_horario);
                const clase = clases.find((item) => item.id_clase === horario?.id_clase);
                const sede = sedes.find((item) => item.id_sede === horario?.id_sede);
                return (
                  <div className="col-12 col-md-6" key={reserva.id_reserva}>
                    <div className="gym-location-card card p-3">
                      <h4 className="h6">{clase?.nombre}</h4>
                      <p className="small text-secondary mb-3">{sede?.nombre} · {horario?.horario}</p>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => {
                          cancelarInscripcion(reserva.id_reserva);
                          setMensaje('Inscripción cancelada.');
                        }}
                      >
                        Cancelar inscripción
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
