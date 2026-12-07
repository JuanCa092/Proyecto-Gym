import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';
import SafeImage from '../../../components/common/SafeImage';

export default function DashboardHome({ sedes = [], clases = [], basePath }) {
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const sedesSeguras = Array.isArray(sedes) ? sedes : [];
  const clasesSeguras = Array.isArray(clases) ? clases : [];
  const totalClasesAsignadas = sedesSeguras.reduce(
    (total, sede) => total + (sede.id_clases_asignadas?.length ?? 0),
    0,
  );

  return (
    <main className="gym-dashboard-main flex-grow-1 overflow-auto">
      <div className="container py-4">
        <div className="mb-4">
          <h2 className="fs-2 mb-1">Hola, {usuario?.nombre || 'Usuario'}</h2>
          <p className="text-secondary mb-0">
            Gestiona tus sedes y clases de entrenamiento asignadas.
          </p>
        </div>

        <p className="gl-label mb-3">Tus sedes asignadas</p>
        {sedesSeguras.length === 0 ? (
          <div className="gym-dashboard-card card p-4 mb-5 text-center text-secondary">
            No hay sedes asignadas todavía.
          </div>
        ) : (
          <div className="row g-4 mb-5">
            {sedesSeguras.map((sede) => {
              const total = sede.id_clases_asignadas?.length ?? 0;
              return (
                <div className="col-12 col-md-6" key={sede.id_sede}>
                  <button
                    type="button"
                    className="gym-sede-card gym-dashboard-card card w-100 d-flex flex-column text-start overflow-hidden p-0"
                    onClick={() => navigate(`${basePath}/sedes/${sede.id_sede}`)}
                  >
                    <div className="gl-sede-img">
                      {sede.imagen_url && <SafeImage src={sede.imagen_url} alt={sede.nombre} />}
                      <div className="gl-sede-img-overlay"></div>
                      {sede.especialidad && (
                        <span className="badge rounded-pill gym-location-badge position-absolute top-0 start-0 m-3">
                          {sede.especialidad}
                        </span>
                      )}
                      <div className="position-absolute bottom-0 start-0 end-0 p-3">
                        <h3 className="h5 mb-0">{sede.nombre}</h3>
                        <p className="small text-secondary mb-0">{sede.direccion}</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between px-3 py-3 w-100">
                      <span className="small text-secondary">
                        {total} clase{total !== 1 ? 's' : ''} asignada{total !== 1 ? 's' : ''}
                      </span>
                      <i className="bi bi-chevron-right text-secondary"></i>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <p className="gl-label mb-3">Resumen</p>
        <div className="row g-3">
          {[
            { label: 'Sedes', value: sedesSeguras.length, sub: 'Asignadas a ti' },
            { label: 'Clases', value: clasesSeguras.length, sub: 'Creadas en total' },
            { label: 'Clases activas', value: totalClasesAsignadas, sub: 'En todas tus sedes' },
          ].map((item) => (
            <div className="col-12 col-md-4" key={item.label}>
              <div className="gym-summary-card gym-dashboard-card card p-3 h-100">
                <p className="gl-label mb-1">{item.label}</p>
                <p className="fs-2 fw-semibold mb-0">{item.value}</p>
                <p className="small text-secondary mb-0 mt-1">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
