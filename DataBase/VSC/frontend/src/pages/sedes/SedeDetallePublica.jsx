import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useGymData } from '../../context/GymDataContext';
import { useAuth } from '../../context/authContext';
import SafeImage from '../../components/common/SafeImage';

export default function SedeDetallePublica() {
  const { idSede } = useParams();
  const navigate = useNavigate();
  const gym = useGymData();
  const { usuario, isAuthenticated } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const sede = (gym.sedes || []).find((item) => String(item.id_sede) === String(idSede));

  if (!sede) {
    return (
      <main className="gym-page container py-5">
        <Link to="/" className="public-back-link">← Volver a sedes</Link>
        <div className="gym-location-card card p-5 text-center mt-4">No se encontró la sede.</div>
      </main>
    );
  }

  const horarios = (gym.horarios || []).filter(
    (horario) => horario.id_sede === sede.id_sede && horario.estado === 'activo'
  );

  const inscribirse = (horario) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const resultado = gym.inscribirClaseUsuario
      ? gym.inscribirClaseUsuario(usuario.id_usuario, horario)
      : gym.inscribirClase(usuario.id_usuario, horario.id_horario);
    setMensaje(resultado.ok ? 'Inscripción registrada correctamente.' : resultado.mensaje);
  };

  return (
    <main className="gym-page public-sede-detail">
      <div className="container py-4">
        <Link to="/" className="public-back-link">← Volver a sedes</Link>
        {sede.imagen_url && (
          <SafeImage src={sede.imagen_url} alt={sede.nombre} className="public-sede-hero" />
        )}
        <span className="public-sede-badge mt-3 d-inline-flex">
          <i className="bi bi-lightning-charge-fill me-1"></i>{sede.especialidad}
        </span>
        <h1 className="mt-3 mb-1">{sede.nombre}</h1>
        <p className="text-secondary">{sede.localidad}, Bogotá, Colombia</p>

        <div className="row g-3 my-3">
          {[
            ['DIRECCIÓN', 'bi-geo-alt-fill', sede.direccion, sede.localidad],
            ['TELÉFONO', 'bi-telephone-fill', sede.telefono, 'Atención al cliente'],
            ['HORARIO', 'bi-clock-fill', sede.horario, 'Horario de atención'],
          ].map(([titulo, icono, valor, sub]) => (
            <div className="col-12 col-md-4" key={titulo}>
              <article className="public-detail-info-card">
                <i className={`bi ${icono}`}></i>
                <div><span>{titulo}</span><strong>{valor}</strong><small>{sub}</small></div>
              </article>
            </div>
          ))}
        </div>

        {sede.descripcion && <p className="text-secondary public-sede-description">{sede.descripcion}</p>}

        {mensaje && <div className="alert alert-dark border-warning">{mensaje}</div>}

        <button type="button" className="public-classes-toggle" onClick={() => setAbierto((actual) => !actual)}>
          <span>📅 Ver clases disponibles</span>
          <i className={`bi ${abierto ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
        </button>

        {abierto && (
          <div className="row g-3 mt-1">
            {horarios.map((horario) => {
              const clase = (gym.clases || []).find((item) => item.id_clase === horario.id_clase);
              const disponible = Math.max(0, horario.num_cupo - horario.inscritos);
              return (
                <div className="col-12 col-md-6" key={horario.id_horario}>
                  <article className="public-class-card">
                    <h3>{clase?.nombre || 'Clase disponible'}</h3>
                    <p><i className="bi bi-clock me-2"></i>{horario.horario}</p>
                    <p><i className="bi bi-person me-2"></i>{clase?.nombre_entrenador || 'Entrenador GymLocator'}</p>
                    <p>Cupos disponibles: <strong>{disponible}</strong></p>
                    <button type="button" disabled={disponible <= 0} onClick={() => inscribirse(horario)}>
                      {disponible <= 0 ? 'Sin cupos' : 'Inscribirme'}
                    </button>
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
