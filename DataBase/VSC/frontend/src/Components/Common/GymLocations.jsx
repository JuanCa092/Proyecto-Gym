import { SEDES_INICIALES } from '../../mocks/adminData';

export default function GymLocations() {
  return (
    <section id="locations" className="gym-locations container py-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Sedes disponibles</h2>
        <p className="text-secondary mb-0">
          Encuentra el gimnasio más cercano y revisa sus clases.
        </p>
      </div>

      {SEDES_INICIALES.length === 0 ? (
        <div className="card p-4 text-center text-secondary">
          Todavía no hay sedes publicadas.
        </div>
      ) : (
        <div className="row g-4">
          {SEDES_INICIALES.map((sede) => (
            <div className="col-12 col-md-6 col-lg-4" key={sede.id_sede}>
              <article className="gym-location-card card h-100 overflow-hidden">
                {sede.imagen_url && (
                  <img
                    src={sede.imagen_url}
                    className="gym-location-image"
                    alt={sede.nombre}
                  />
                )}
                <div className="card-body">
                  <span className="badge text-dark mb-2 gym-location-badge">
                    {sede.especialidad}
                  </span>
                  <h3 className="h5 card-title">{sede.nombre}</h3>
                  <p className="small text-secondary mb-2">
                    <i className="bi bi-geo-alt me-2"></i>
                    {sede.direccion}, {sede.localidad}
                  </p>
                  <p className="small text-secondary mb-0">
                    <i className="bi bi-clock me-2"></i>
                    {sede.horario}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}