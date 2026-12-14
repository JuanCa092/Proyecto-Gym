import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGymData } from '../../context/GymDataContext';
import SafeImage from '../../components/common/SafeImage';

export default function Home() {
  const navigate = useNavigate();
  const { sedes = [] } = useGymData();
  const [nombre, setNombre] = useState('');
  const [localidad, setLocalidad] = useState('');
  const [especialidad, setEspecialidad] = useState('');

  const localidades = useMemo(
    () => [...new Set(sedes.map((sede) => sede.localidad).filter(Boolean))],
    [sedes]
  );
  const especialidades = useMemo(
    () => [...new Set(sedes.map((sede) => sede.especialidad).filter(Boolean))],
    [sedes]
  );
  const filtradas = useMemo(() => sedes.filter((sede) =>
    (!nombre || sede.nombre?.toLowerCase().includes(nombre.toLowerCase())) &&
    (!localidad || sede.localidad === localidad) &&
    (!especialidad || sede.especialidad === especialidad)
  ), [sedes, nombre, localidad, especialidad]);

  return (
    <main className="gym-page public-sedes-page">
      <section className="public-home-hero">
        <SafeImage
          src="/images/hero-gym.jpg"
          alt="Gimnasio GymLocator"
          className="public-home-hero-image"
        />
        <div className="public-home-hero-overlay"></div>
        <div className="container public-home-hero-content">
          <h1><span>Bienvenido a</span> <strong>GymLocator</strong></h1>
          <p>
            Bienvenido a GymLocator, tu plataforma para descubrir todas nuestras sedes de gimnasios.
            Encuentra la ubicación más cercana a ti y comienza tu viaje hacia una vida más saludable.
          </p>
        </div>
      </section>

      <div className="container py-5">
        <section className="public-filter-box mb-4">
          <h2><i className="bi bi-search me-2"></i>Filtrar Gimnasios</h2>
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <label className="form-label" htmlFor="nombre-sede">Nombre del gimnasio</label>
              <input
                id="nombre-sede"
                className="form-control gym-public-input"
                placeholder="Buscar por nombre..."
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
              />
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label" htmlFor="localidad-sede">Localidad</label>
              <select
                id="localidad-sede"
                className="form-select gym-public-input"
                value={localidad}
                onChange={(event) => setLocalidad(event.target.value)}
              >
                <option value="">Todas las localidades</option>
                {localidades.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label" htmlFor="especialidad-sede">Especialidad</label>
              <select
                id="especialidad-sede"
                className="form-select gym-public-input"
                value={especialidad}
                onChange={(event) => setEspecialidad(event.target.value)}
              >
                <option value="">Todas las especialidades</option>
                {especialidades.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
        </section>

        <p className="text-secondary small mb-3">
          Mostrando {filtradas.length} de {sedes.length} gimnasios
        </p>

        {filtradas.length === 0 ? (
          <div className="card p-5 text-center text-secondary">
            {sedes.length === 0
              ? 'Todavía no hay sedes publicadas.'
              : 'No se encontraron sedes con esos filtros.'}
          </div>
        ) : (
          <div className="row g-4">
            {filtradas.map((sede) => (
              <div className="col-12 col-md-6 col-lg-4" key={sede.id_sede}>
                <article
                  className="public-sede-card card h-100"
                  role="link"
                  tabIndex={0}
                  onClick={() => navigate(`/sedes/${sede.id_sede}`)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') navigate(`/sedes/${sede.id_sede}`);
                  }}
                >
                  {sede.imagen_url && (
                    <SafeImage src={sede.imagen_url} alt={sede.nombre} className="public-sede-image" />
                  )}
                  <div className="card-body">
                    <span className="public-sede-badge">
                      <i className="bi bi-lightning-charge-fill me-1"></i>{sede.especialidad}
                    </span>
                    <h2 className="h5 mt-3 mb-3">{sede.nombre}</h2>
                    <p><i className="bi bi-geo-alt-fill"></i><span>{sede.direccion}</span></p>
                    <p><i className="bi bi-telephone-fill"></i><span>{sede.telefono}</span></p>
                    <p><i className="bi bi-clock-fill"></i><span>{sede.horario}</span></p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
